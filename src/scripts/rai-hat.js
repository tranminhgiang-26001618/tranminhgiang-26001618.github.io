// Chạy trong Web Worker: tính vị trí hạt mà không làm đứng trang.
// Nhận { so, can: [số hình theo thứ tự cần trước] }, trả từng hình ngay khi xong.
import * as THREE from 'three';
import { VAT_THE } from './hinh-mau.js';

const TAM = 6; // tọa độ nằm trong [-6, 6], nén về số nguyên 16 bit

/* Rải hạt lên một hình: một phần theo cạnh cho rõ nét, phần còn lại phủ bề mặt */
function raiHat(nhom, so, tyLeCanh = 0.42) {
  nhom.updateMatrixWorld(true);
  const tam = [], canh = [];
  const doc = (thuocTinh, i, m) => new THREE.Vector3().fromBufferAttribute(thuocTinh, i).applyMatrix4(m);
  nhom.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    const v = g.attributes.position;
    for (let i = 0; i < v.count; i += 3) {
      const [a, b, c] = [0, 1, 2].map((k) => doc(v, i + k, o.matrixWorld));
      tam.push([a, b, c, new THREE.Triangle(a, b, c).getArea()]);
    }
    const e = new THREE.EdgesGeometry(o.geometry, 15).attributes.position;
    for (let i = 0; i < e.count; i += 2) {
      const [a, b] = [doc(e, i, o.matrixWorld), doc(e, i + 1, o.matrixWorld)];
      canh.push([a, b, a.distanceTo(b)]);
    }
  });
  const congDon = (ds) => { let t = 0; return ds.map((d) => (t += d[d.length - 1])); };
  const [cTam, cCanh] = [congDon(tam), congDon(canh)];
  const chon = (cd) => {
    const x = Math.random() * cd[cd.length - 1];
    let l = 0, h = cd.length - 1;
    while (l < h) { const m = (l + h) >> 1; if (cd[m] < x) l = m + 1; else h = m; }
    return l;
  };
  const hop = new THREE.Box3().setFromObject(nhom);
  const giua = hop.getCenter(new THREE.Vector3());
  const co = 4.4 / Math.max(hop.max.y - hop.min.y, (hop.max.x - hop.min.x) * 0.9);
  const kq = new Float32Array(so * 3), p = new THREE.Vector3();
  for (let i = 0; i < so; i++) {
    if (canh.length && Math.random() < tyLeCanh) {
      const [a, b] = canh[chon(cCanh)];
      p.lerpVectors(a, b, Math.random());
    } else {
      const [a, b, c] = tam[chon(cTam)];
      let u = Math.random(), v = Math.random();
      if (u + v > 1) { u = 1 - u; v = 1 - v; }
      p.copy(a).multiplyScalar(1 - u - v).addScaledVector(b, u).addScaledVector(c, v);
    }
    p.sub(giua).multiplyScalar(co).toArray(kq, i * 3);
  }
  return kq;
}


function thienHa(so) {
  const kq = new Float32Array(so * 3);
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  for (let i = 0; i < so; i++) {
    if (i % 9 === 0) { // lõi sáng
      const r = Math.pow(Math.random(), 2) * 0.95;
      const v = new THREE.Vector3().randomDirection().multiplyScalar(r);
      kq.set([v.x, v.y * 0.7, v.z], i * 3);
      continue;
    }
    const r = 0.5 + Math.pow(Math.random(), 0.75) * 4.3;
    const a = (i % 3) * ((Math.PI * 2) / 3) + r * 1.05 + gauss() * (0.85 / Math.sqrt(r));
    kq.set([Math.cos(a) * r, gauss() * 0.22 * (1.3 - r / 5), Math.sin(a) * r], i * 3);
  }
  return kq;
}


function nen(toaDo, so) {
  const kq = new Int16Array(so * 4); // 4 số một hạt cho khớp bộ nhớ GPU
  for (let i = 0; i < so; i++) for (let k = 0; k < 3; k++) kq[i * 4 + k] = Math.max(-1, Math.min(1, toaDo[i * 3 + k] / TAM)) * 32767;
  return kq;
}

self.onmessage = ({ data: { so, can } }) => {
  for (const i of can) {
    const hat = nen(i === 0 ? thienHa(so) : raiHat(VAT_THE[i - 1](), so), so);
    self.postMessage({ i, hat }, [hat.buffer]);
  }
};
