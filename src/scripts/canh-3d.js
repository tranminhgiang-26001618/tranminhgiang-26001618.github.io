// Cảnh hạt sáng dùng chung cho cả trang web. Ba chế độ:
//   cuon: trang chủ, hạt biến hình theo vị trí cuộn (thiên hà, rồi hình của từng bài)
//   don:  trang bài tập, hạt xếp thành hình của bài đó
//   vong: trang tổng kết, thiên hà
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const { lerp, clamp, smoothstep } = THREE.MathUtils;
const SO_HINH = 7; // thiên hà + sáu bài

const DINH = /* glsl */ `
  attribute vec4 hB; // hình kế tiếp; hình hiện tại nằm ở position
  attribute vec4 rnd;
  uniform float uT, uF, uGa, uGb, uVao, uNo, uCo, uDpr, uNgang;
  uniform vec3 uChuot, uA0, uB0, uA1, uB1;
  varying vec3 vMau;
  varying float vSang;

  mat2 xoay(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
  vec3 cuon(vec3 p) { // trường xoáy mềm, rẻ hơn curl noise
    return vec3(
      sin(p.y * 1.3 + uT * 0.35) + sin(p.z * 2.1 - uT * 0.2),
      sin(p.z * 1.2 - uT * 0.3) + sin(p.x * 1.9 + uT * 0.25),
      sin(p.x * 1.4 + uT * 0.28) + sin(p.y * 2.2 - uT * 0.22)) * 0.5;
  }

  vec3 xoayThienHa(vec3 g) {
    g.xz *= xoay(uT * 0.13 + 0.5 / (0.6 + length(g.xz)) * sin(uT * 0.1));
    g.yz *= xoay(-0.62);
    g.xy *= xoay(0.28);
    return g;
  }

  void main() {
    // Mỗi hạt rời đi và đến nơi lệch nhau một chút nên hình tan ra như cát
    float f = smoothstep(0.14 + rnd.x * 0.26, 0.6 + rnd.x * 0.26, uF);
    float bay = sin(f * 3.14159);
    vec3 a0 = position * 6.0, b0 = hB.xyz * 6.0;
    float tam = length(uGa > 0.5 ? a0 : b0);       // khoảng cách tới lõi thiên hà
    float w0 = uGa * (1.0 - f) + uGb * f;           // phần thiên hà trong hình hiện tại
    if (uGa > 0.5) a0 = xoayThienHa(a0);
    if (uGb > 0.5) b0 = xoayThienHa(b0);
    vec3 p = mix(a0, b0, f);

    p += cuon(p + rnd.yzw * 2.0) * (0.022 + bay * 1.15);
    p.xy *= xoay(bay * (rnd.y - 0.5) * 1.6);
    p += (rnd.yzw - 0.5) * (1.0 - uVao) * 22.0;      // mở trang: tụ lại từ khắp nơi
    p += normalize(p + 0.001) * uNo * (2.0 + rnd.z * 9.0); // bấm mở bài: nổ tung về ống kính
    p.z += uNo * rnd.x * 8.0;

    vec4 the = modelMatrix * vec4(p, 1.0);
    vec2 d = the.xy - uChuot.xy;
    float gan = exp(-dot(d, d) * 1.6) * uChuot.z;
    the.xy += normalize(d + 0.0001) * gan * 0.75;
    the.z += gan * 0.7;

    vec4 mv = viewMatrix * the;
    gl_Position = projectionMatrix * mv;

    vec3 a = mix(uA0, uA1, f), b = mix(uB0, uB1, f);
    float loang = mix(clamp(0.5 - p.y * 0.2 + p.x * 0.1, 0.0, 1.0), clamp(tam * 0.24, 0.0, 1.0), w0);
    vMau = mix(a, b, clamp(loang + (rnd.y - 0.5) * 0.3, 0.0, 1.0));
    float hatLon = step(0.972, rnd.w);
    vMau = mix(vMau, vec3(1.0), hatLon * 0.7 + gan * 0.35 + w0 * 0.55 * exp(-tam * 1.3));
    float nhay = 0.72 + 0.28 * sin(uT * (0.8 + rnd.z * 2.4) + rnd.x * 40.0);
    // Phần ở xa mờ đi để hình có chiều sâu
    vSang = nhay * mix(0.28, 1.0, smoothstep(-1.5, 1.4, p.z + w0)) * (1.0 + hatLon) * smoothstep(0.0, 0.35, uVao) * (1.0 - uNo * 0.6);
    // Hạt mờ dần khi trôi vào vùng chữ bên trái
    vSang *= mix(1.0, smoothstep(-0.12, 0.22, gl_Position.x / gl_Position.w), uNgang * (1.0 - uNo));
    gl_PointSize = uDpr * uCo * (0.7 + rnd.z * 0.9 + hatLon * 2.4) * 27.0 / -mv.z;
  }`;

const DIEM = /* glsl */ `
  varying vec3 vMau;
  varying float vSang;
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float a = smoothstep(1.0, 0.0, r);
    gl_FragColor = vec4(vMau * vSang * a * a, 1.0);
  }`;

const NEN = /* glsl */ `
  varying vec2 vUv;
  uniform float uT, uTyLe;
  uniform vec2 uTam;
  uniform vec3 uM1, uM2;
  float bam(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float nhieu(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(bam(i), bam(i + vec2(1, 0)), f.x), mix(bam(i + vec2(0, 1)), bam(i + vec2(1, 1)), f.x), f.y);
  }
  float may(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * nhieu(p); p = p * 2.03 + 7.1; a *= 0.5; } return v; }
  void main() {
    vec2 p = vec2(vUv.x * uTyLe, vUv.y);
    vec2 c = vec2(uTam.x * uTyLe, uTam.y);
    float n = may(p * 1.7 + vec2(uT * 0.03, -uT * 0.02) + may(p * 2.2 - uT * 0.025) * 1.5);
    float quang = exp(-dot(p - c, p - c) * 2.4);
    vec3 mau = vec3(0.0024, 0.0028, 0.0095);
    mau += mix(uM1, uM2, smoothstep(0.3, 0.75, n)) * quang * n * n * 0.36;
    mau += uM2 * pow(n, 5.0) * 0.12;
    gl_FragColor = vec4(max(mau, 0.0), 1.0);
  }`;

// Phóng nền lên cả màn hình, thêm hạt nhiễu để không thấy vệt sọc màu
const PHONG = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uAnh;
  uniform float uT;
  void main() {
    vec3 m = texture2D(uAnh, vUv).rgb;
    m += (fract(sin(dot(gl_FragCoord.xy + fract(uT) * 60.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.0022;
    gl_FragColor = vec4(max(m, 0.0), 1.0);
  }`;

export async function taoCanh(khung) {
  const canvas = khung.querySelector('canvas');
  const { cheDo } = khung.dataset;
  const mauBai = JSON.parse(khung.dataset.bai);
  const thu = Number(khung.dataset.thu) || 0;
  const tinh = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const manRong = matchMedia('(min-width: 52rem), (min-width: 36rem) and (orientation: landscape)');

  let ve;
  try { ve = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); }
  catch { throw new Error('trình duyệt không bật được WebGL'); } // Chữ và màu nền vẫn hiển thị bình thường
  const netToiDa = Math.min(devicePixelRatio, 1.5);
  let net = netToiDa;
  ve.setPixelRatio(net);

  const canh = new THREE.Scene();
  const mayQuay = new THREE.PerspectiveCamera(35, 1, 0.1, 80);
  const SO = manRong.matches ? 42000 : 20000;

  let rongKhung = 1, caoKhung = 1, dinh = 0, caoCanh = khung.offsetHeight; // đo sẵn, khỏi hỏi trình duyệt mỗi khung hình
  function cuonDen() {
    if (cheDo !== 'cuon') return thu;
    return clamp((scrollY - dinh) / (caoCanh / SO_HINH), 0, SO_HINH - 1);
  }

  const mau = [['#a8dcff', '#7a5cff'], ...mauBai];
  const [mA, mB] = [0, 1].map((k) => mau.map((m) => new THREE.Color(m[k])));
  const dung = {
    uT: { value: 0 }, uF: { value: 0 }, uGa: { value: 1 }, uGb: { value: 0 }, uVao: { value: tinh ? 1 : 0 }, uNo: { value: 0 }, uCo: { value: 1 }, uDpr: { value: net }, uNgang: { value: 0 },
    uChuot: { value: new THREE.Vector3(99, 99, 0) }, uA0: { value: mA[0] }, uB0: { value: mB[0] }, uA1: { value: mA[1] }, uB1: { value: mB[1] },
  };

  // Vị trí hạt tính trong Web Worker; hình nào cần trước thì xin trước
  const ngauNhien = new THREE.BufferAttribute(Uint16Array.from({ length: SO * 4 }, () => Math.random() * 65535), 4, true);
  const thuocTinh = [], cap = [];
  let phanHat = 1; // máy yếu thì vẽ ít hạt hơn
  const can = cheDo === 'cuon'
    ? [...Array(SO_HINH).keys()].sort((a, b) => Math.abs(a - cuonDen()) - Math.abs(b - cuonDen()))
    : [thu];
  const tho = new Worker(new URL('./rai-hat.js', import.meta.url), { type: 'module' });
  let coHinhDau, loiTho;
  const hinhDau = new Promise((ok, loi) => { coHinhDau = ok; loiTho = loi; });
  tho.onerror = (e) => loiTho(new Error(`không tính được hạt: ${e.message ?? ''}`));
  let conLai = can.length;
  tho.onmessage = ({ data }) => {
    thuocTinh[data.i] = new THREE.BufferAttribute(data.hat, 4, true);
    cap.length = 0;
    coHinhDau();
    if (--conLai === 0) tho.terminate();
    if (tinh && xuLy) requestAnimationFrame(khungHinh);
  };
  tho.postMessage({ so: SO, can });

  // Mỗi cặp hình liền nhau là một hình học riêng, GPU chỉ phải đọc đúng hai hình đang dùng
  function layCap(k) {
    if (cap[k]) return cap[k];
    const coSan = (i) => thuocTinh[i] ?? thuocTinh.find(Boolean);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', coSan(k));
    g.setAttribute('hB', coSan(Math.min(k + 1, SO_HINH - 1)));
    g.setAttribute('rnd', ngauNhien);
    return (cap[k] = g);
  }

  const hat = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
    vertexShader: DINH, fragmentShader: DIEM, uniforms: dung,
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
  }));
  hat.frustumCulled = false;
  canh.add(hat);

  const dungNen = { uT: dung.uT, uTyLe: { value: 1 }, uTam: { value: new THREE.Vector2(0.72, 0.5) }, uM1: { value: new THREE.Color() }, uM2: { value: new THREE.Color() } };
  const TAM_PHU = new THREE.PlaneGeometry(2, 2);
  const VE_PHU = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }';
  const tamPhu = (fragmentShader, uniforms) => {
    const m = new THREE.Mesh(TAM_PHU, new THREE.ShaderMaterial({ vertexShader: VE_PHU, fragmentShader, uniforms, depthTest: false, depthWrite: false }));
    m.frustumCulled = false;
    return m;
  };
  // Mây màu vốn đã mờ nên chỉ cần vẽ ở cỡ nhỏ
  const nenNho = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, depthBuffer: false });
  const canhNen = new THREE.Scene();
  canhNen.add(tamPhu(NEN, dungNen));
  const nen = tamPhu(PHONG, { uAnh: { value: nenNho.texture }, uT: dung.uT });
  nen.renderOrder = -1;
  canh.add(nen);

  const xuLy = new EffectComposer(ve, new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, depthBuffer: false }));
  xuLy.addPass(new RenderPass(canh, mayQuay));
  const loa = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.34, 0.6, 0.3);
  xuLy.addPass(loa);
  xuLy.addPass(new OutputPass());

  let lech = 0, cao = 0, co = 1, nuaRong = 1;
  const doCo = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    ve.setPixelRatio(net); xuLy.setPixelRatio(net);
    ve.setSize(w, h, false); xuLy.setSize(w, h);
    loa.setSize((w * net) / 2, (h * net) / 2); // quầng sáng mờ sẵn, tính ở nửa cỡ là đủ
    nenNho.setSize(Math.ceil(w / 8), Math.ceil(h / 8));
    rongKhung = w; caoKhung = h;
    dinh = khung.getBoundingClientRect().top + scrollY; caoCanh = khung.offsetHeight;
    dung.uDpr.value = net * (h / 800);
    mayQuay.aspect = dungNen.uTyLe.value = w / h;
    mayQuay.updateProjectionMatrix();
    nuaRong = 3.78 * mayQuay.aspect;
    const ngang = manRong.matches;
    const day = !ngang && cheDo === 'cuon';
    co = ngang ? clamp(nuaRong / 6, 0.45, 1.12) : day ? 0.56 : clamp(nuaRong / 3.4, 0.6, 1.2);
    dung.uNgang.value = ngang ? 1 : 0;
    lech = ngang ? nuaRong * 0.46 : 0;
    cao = day ? 1.55 : 0;
    dungNen.uTam.value.set(ngang ? 0.73 : 0.5, day ? 0.7 : 0.5);
    dung.uCo.value = lerp(0.8, 1, co);
  };


  const chuot = { x: 0, y: 0, mx: 0, my: 0, luc: 0, dich: 0 };
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    chuot.mx = (e.clientX / rongKhung) * 2 - 1;
    chuot.my = 1 - ((e.clientY + (cheDo === 'cuon' ? 0 : scrollY)) / caoKhung) * 2;
    chuot.dich = 1;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { chuot.dich = 0; });

  const chang = [...khung.querySelectorAll('.chang')];
  const loiTat = [...khung.querySelectorAll('.loi-tat a')];
  let bat = performance.now();
  const dem = { tong: 0, so: 0, tot: 0, tran: netToiDa };
  let truoc = bat, p = cuonDen(), no = 0, xem = -1;

  function danhDau() {
    if (Math.round(p) === xem) return;
    xem = Math.round(p);
    chang.forEach((c, i) => c.toggleAttribute('data-hien', i === xem));
    loiTat.forEach((a, i) => a.toggleAttribute('data-dang-xem', i + 1 === xem));
  }

  // Giữ nhịp khung hình: chậm thì hạ độ nét từng nấc, ổn định lâu thì nâng lại
  function giuNhip(dt) {
    dem.tong += dt; dem.so += 1;
    if (dem.so < 40) return;
    const tb = dem.tong / dem.so;
    dem.tong = dem.so = 0;
    if (tb > 0.0205) {
      dem.tot = 0;
      if (net > 0.7) { dem.tran = net * 0.9; net = Math.max(0.7, net * 0.8); doCo(); }
      else if (loa.enabled) loa.enabled = false;
      else phanHat = 0.5;
    } else if (++dem.tot >= 12 && net < dem.tran - 0.01) {
      dem.tot = 0; net = Math.min(dem.tran, net * 1.12); doCo();
    }
  }

  function khungHinh(luc) {
    const dt = clamp((luc - truoc) / 1000, 0, 0.05); // khung đầu có thể ra số âm
    truoc = luc;
    const t = tinh ? 8 : Math.max(0, luc - bat) / 1000;
    const muot = (v, d, k) => (tinh ? d : lerp(v, d, 1 - Math.exp(-k * dt)));

    p = clamp(muot(p, cuonDen(), 9), 0, SO_HINH - 1);
    dung.uT.value = t;
    if (!tinh) dung.uVao.value = 1 - Math.pow(1 - clamp(t / 2.4, 0, 1), 4);
    dung.uNo.value = muot(dung.uNo.value, no, 4);
    chuot.x = muot(chuot.x, chuot.mx, 5);
    chuot.y = muot(chuot.y, chuot.my, 5);
    chuot.luc = tinh ? 0 : muot(chuot.luc, chuot.dich, 4);
    dung.uChuot.value.set(chuot.x * nuaRong, chuot.y * 3.78, chuot.luc);

    const laThienHa = 1 - smoothstep(p, 0.2, 0.7);
    hat.position.set(lech * lerp(1, 1.12, laThienHa), cao + (tinh ? 0 : Math.sin(t * 0.7) * 0.07), 0);
    hat.scale.setScalar(co * lerp(1, manRong.matches ? 1.08 : 1, laThienHa));
    hat.rotation.set(-chuot.y * 0.16 * chuot.luc, (Math.sin(t * 0.42) * 0.42 - 0.12) * (1 - laThienHa) + chuot.x * 0.28 * chuot.luc, 0);
    mayQuay.position.set(chuot.x * 0.25 * chuot.luc, chuot.y * 0.15 * chuot.luc, 12);
    mayQuay.lookAt(0, 0, 0);

    const k = Math.min(Math.floor(p), SO_HINH - 2);
    hat.geometry = layCap(k);
    if (phanHat < 1) hat.geometry.setDrawRange(0, Math.floor(SO * phanHat));
    dung.uF.value = p - k;
    dung.uGa.value = k === 0 && thuocTinh[0] ? 1 : 0;
    dung.uA0.value = mA[k]; dung.uB0.value = mB[k]; dung.uA1.value = mA[k + 1]; dung.uB1.value = mB[k + 1];
    const f = smoothstep(p - k, 0.25, 0.75);
    dungNen.uM1.value.lerpColors(mA[k], mA[k + 1], f);
    dungNen.uM2.value.lerpColors(mB[k], mB[k + 1], f);

    danhDau();
    ve.setRenderTarget(nenNho);
    ve.render(canhNen, mayQuay);
    ve.setRenderTarget(null);
    xuLy.render();

    if (!tinh && t > 3) giuNhip(dt);
  }

  doCo();
  p = cuonDen();
  await hinhDau;
  // Dịch shader trước để khung hình đầu không bị khựng
  hat.geometry = layCap(Math.min(Math.floor(p), SO_HINH - 2));
  await Promise.all([ve.compileAsync(canh, mayQuay), ve.compileAsync(canhNen, mayQuay)]);
  bat = truoc = performance.now();
  danhDau(); // đánh dấu trước để chữ không chớp khi bật 3D
  new ResizeObserver(() => { doCo(); if (tinh) khungHinh(performance.now()); }).observe(canvas);
  document.documentElement.classList.add('co-3d');
  sessionStorage.removeItem('thu-lai-3d');

  if (tinh) {
    khungHinh(performance.now());
    addEventListener('scroll', () => requestAnimationFrame(khungHinh), { passive: true });
    return;
  }
  // Chỉ vẽ khi cảnh đang nằm trong màn hình
  new IntersectionObserver(([e]) => {
    truoc = performance.now();
    ve.setAnimationLoop(e.isIntersecting ? khungHinh : null);
  }).observe(khung);

  khung.querySelectorAll('a[data-mo]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    no = 1;
    setTimeout(() => { location.href = a.href; }, 520);
  }));
  addEventListener('pageshow', (e) => { if (e.persisted) no = dung.uNo.value = 0; });
}
