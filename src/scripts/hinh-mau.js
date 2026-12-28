// Hình mẫu của từng bài. Các hạt sáng bám lên bề mặt và cạnh của những hình này.
import * as THREE from 'three';

const TRANG = '#ffffff';
const MUC = '#1b2050';
const chung = new THREE.MeshBasicMaterial();
const nhua = () => chung;

function luoi(hinh, chatLieu, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(hinh, chatLieu);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}

function khoi(shape, day = 0.06, vat = 0.03) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: day, bevelEnabled: true, bevelSize: vat, bevelThickness: vat, bevelSegments: 4, curveSegments: 20,
  });
  g.translate(0, 0, -day / 2);
  return g;
}

function chuNhat(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export const VAT_THE = [
  // Bài 1: cây thư mục
  () => {
    const g = new THREE.Group();
    const thanh = nhua(MUC);
    const o = (x, y, mau) => g.add(luoi(khoi(chuNhat(0.62, 0.44, 0.08), 0.16, 0.04), nhua(mau), x, y));
    o(0, 0.55, TRANG); o(-0.8, -0.45, '#ff6b5e'); o(0, -0.45, '#38c6a3'); o(0.8, -0.45, '#6cc3ff');
    const que = (w, h, x, y) => g.add(luoi(new THREE.BoxGeometry(w, h, 0.07), thanh, x, y));
    que(0.07, 0.8, 0, 0.1); que(1.67, 0.07, 0, 0.05); que(0.07, 0.35, -0.8, -0.1); que(0.07, 0.35, 0.8, -0.1);
    return g;
  },
  // Bài 2: kính lúp
  () => {
    const g = new THREE.Group();
    g.add(luoi(new THREE.TorusGeometry(0.62, 0.11, 24, 64), nhua(TRANG), -0.15, 0.2));
    const kinh = luoi(new THREE.CylinderGeometry(0.6, 0.6, 0.05, 48), nhua('#d9f1ff', { transparent: true, opacity: 0.35, roughness: 0.05 }), -0.15, 0.2);
    kinh.rotation.x = Math.PI / 2; kinh.castShadow = false; g.add(kinh);
    const can = luoi(new THREE.CapsuleGeometry(0.13, 0.7, 8, 24), nhua('#ff6b5e'), 0.62, -0.57);
    can.rotation.z = Math.PI / 4; g.add(can);
    return g;
  },
  // Bài 3: hai khung hội thoại, Prompt và câu trả lời
  () => {
    const g = new THREE.Group();
    const bong = (w, h, mau, x, y, z, huong) => {
      const b = new THREE.Group();
      b.add(luoi(khoi(chuNhat(w, h, 0.2), 0.16, 0.04), nhua(mau)));
      const d = new THREE.Shape();
      d.moveTo(0, 0); d.lineTo(0.34 * huong, 0); d.lineTo(0, -0.3); d.closePath();
      b.add(luoi(khoi(d, 0.16, 0.03), nhua(mau), -0.3 * w * huong, -h / 2 + 0.02));
      b.position.set(x, y, z); g.add(b); return b;
    };
    const tren = bong(1.35, 0.72, TRANG, -0.25, 0.45, 0, 1);
    [-0.35, 0, 0.35].forEach((x) => tren.add(luoi(new THREE.SphereGeometry(0.09, 24, 16), nhua(MUC), x, 0, 0.14)));
    const duoi = bong(1.25, 0.6, '#ffd23f', 0.35, -0.5, 0.2, -1);
    duoi.add(luoi(new THREE.BoxGeometry(0.8, 0.08, 0.05), nhua(MUC), 0, 0.1, 0.14));
    duoi.add(luoi(new THREE.BoxGeometry(0.5, 0.08, 0.05), nhua(MUC), -0.15, -0.1, 0.14));
    return g;
  },
  // Bài 4: ba người trong nhóm
  () => {
    const g = new THREE.Group();
    [['#ffd23f', -0.72, -0.1, -0.1], ['#ff6b5e', 0.72, -0.1, -0.1], [TRANG, 0, 0.1, 0.25]].forEach(([mau, x, y, z]) => {
      g.add(luoi(new THREE.SphereGeometry(0.29, 32, 24), nhua(mau), x, y + 0.5, z));
      const than = luoi(new THREE.SphereGeometry(0.46, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2), nhua(mau), x, y - 0.4, z);
      than.scale.y = 1.25; g.add(than);
      const day = luoi(new THREE.CircleGeometry(0.46, 32), nhua(mau), x, y - 0.4, z);
      day.rotation.x = Math.PI / 2; g.add(day);
    });
    return g;
  },
  // Bài 5: bức tranh
  () => {
    const g = new THREE.Group();
    g.add(luoi(khoi(chuNhat(1.9, 1.4, 0.12), 0.12, 0.04), nhua(TRANG)));
    g.add(luoi(khoi(chuNhat(1.62, 1.12, 0.05), 0.03, 0.01), nhua('#4f7dff'), 0, 0, 0.12));
    const nui = (w, h, mau, x, z) => {
      const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
      g.add(luoi(khoi(s, 0.06, 0.02), nhua(mau), x, -0.5, z));
    };
    nui(0.95, 0.62, '#38c6a3', 0.25, 0.2); nui(0.7, 0.42, '#1f8f78', -0.36, 0.28);
    g.add(luoi(new THREE.SphereGeometry(0.17, 32, 24), nhua('#ffd23f'), -0.42, 0.28, 0.24));
    return g;
  },
  // Bài 6: tấm khiên có dấu kiểm
  () => {
    const g = new THREE.Group();
    const khien = (k) => {
      const s = new THREE.Shape();
      s.moveTo(0, 0.95 * k); s.bezierCurveTo(0.3 * k, 0.75 * k, 0.55 * k, 0.68 * k, 0.8 * k, 0.66 * k);
      s.bezierCurveTo(0.85 * k, -0.2 * k, 0.5 * k, -0.7 * k, 0, -0.95 * k);
      s.bezierCurveTo(-0.5 * k, -0.7 * k, -0.85 * k, -0.2 * k, -0.8 * k, 0.66 * k);
      s.bezierCurveTo(-0.55 * k, 0.68 * k, -0.3 * k, 0.75 * k, 0, 0.95 * k);
      return s;
    };
    g.add(luoi(khoi(khien(1), 0.16, 0.06), nhua(TRANG)));
    g.add(luoi(khoi(khien(0.78), 0.06, 0.02), nhua('#38c6a3'), 0, 0, 0.15));
    const d = new THREE.Shape();
    [[-0.38, 0.05], [-0.24, 0.19], [-0.08, 0.03], [0.28, 0.4], [0.42, 0.26], [-0.08, -0.25]].forEach(([x, y], i) => (i ? d.lineTo(x, y) : d.moveTo(x, y)));
    d.closePath();
    g.add(luoi(khoi(d, 0.08, 0.02), nhua(TRANG), 0, -0.02, 0.24));
    return g;
  },
];
