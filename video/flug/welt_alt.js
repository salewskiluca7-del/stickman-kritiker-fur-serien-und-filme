// Welt: Gelände, Himmel, Wolken, Bäume, Strommasten, Texturen
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

// ---------- Zufall & Rauschen ----------
export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const P = new Uint8Array(512); { const r = rng(11); const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const G2 = [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
export function noise(x, y) {
  const F = .5 * (Math.sqrt(3) - 1), Gk = (3 - Math.sqrt(3)) / 6;
  const s = (x + y) * F, i = Math.floor(x + s), j = Math.floor(y + s), t = (i + j) * Gk;
  const x0 = x - (i - t), y0 = y - (j - t), i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1;
  const x1 = x0 - i1 + Gk, y1 = y0 - j1 + Gk, x2 = x0 - 1 + 2 * Gk, y2 = y0 - 1 + 2 * Gk;
  const ii = i & 255, jj = j & 255; let n = 0;
  for (const [xx, yy, gi] of [[x0, y0, P[ii + P[jj]]], [x1, y1, P[ii + i1 + P[jj + j1]]], [x2, y2, P[ii + 1 + P[jj + 1]]]]) {
    let tt = .5 - xx * xx - yy * yy; if (tt > 0) { const g = G2[gi & 7]; tt *= tt; n += tt * tt * (g[0] * xx + g[1] * yy); }
  }
  return 70 * n;
}
export const fbm = (x, y, o = 5) => { let a = 0, f = 1, s = .5; for (let i = 0; i < o; i++) { a += s * noise(x * f, y * f); f *= 2.03; s *= .5; } return a; };
const ridge = (x, y, o = 6) => { let a = 0, f = 1, s = .5, w = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(noise(x * f, y * f)); n *= n; n *= w; w = Math.min(1, n * 1.6); a += n * s; f *= 2.05; s *= .5; } return a; };

// ---------- Landefeld & Höhenfunktion ----------
export const FELD = new THREE.Vector3(0, 0, 0);       // Landefeld (Mitte), Höhe wird unten gesetzt
export const TAL = 700;
export function hoehe(x, z) {
  const dx = x - FELD.x, dz = z - FELD.z, d = Math.sqrt(dx * dx + dz * dz * .45);
  const berg = ridge(x / 5200 + 3.1, z / 5200 - 1.7) * 2300 + fbm(x / 1400, z / 1400, 3) * 160;
  const m = Math.min(1, Math.max(0, (d - 2400) / 3200)); const mm = m * m * (3 - 2 * m);
  const tal = TAL + fbm(x / 900, z / 900, 3) * 35 + Math.max(0, (d - 900) / 1500) * 90;
  let h = tal + mm * berg;
  const f = Math.sqrt((x - FELD.x) ** 2 + (z - FELD.z) ** 2); if (f < 420) { const k = Math.max(0, (f - 260) / 160); h = TAL + (h - TAL) * k * k * (3 - 2 * k) + (1 - k) * 0; }
  return h;
}
FELD.y = hoehe(FELD.x, FELD.z);
export function istFeld(x, z) { // Patchwork-Felder im Talboden
  const f = Math.hypot(x - FELD.x, z - FELD.z); if (f < 300) return 1;
  const n = fbm(x / 700 + 9, z / 700 - 4, 3); return n > .12 ? 1 : 0;
}

function farbe(x, z, h, steil, out) {
  const sn = fbm(x / 600, z / 600, 3) * 180, snow = 1950 + sn;
  if (h > snow + steil * 900) { const v = .86 + fbm(x / 90, z / 90, 2) * .06; out.setRGB(v, v * 1.0, v * 1.04); return; }
  if (steil > .55 || h > 2150 + sn) { const v = .32 + fbm(x / 120, z / 120, 2) * .08; out.setRGB(v * .95, v * .93, v * .92); if (h > snow - 150) out.lerp(new THREE.Color(.8, .82, .86), .35); return; }
  const feld = istFeld(x, z) && h < TAL + 120 && steil < .18;
  if (feld) {
    const cx = Math.floor((x + 50000) / 160 + fbm(x / 400, z / 400, 2) * .7), cz = Math.floor((z + 50000) / 110);
    const r = rng(cx * 7919 + cz * 104729)(); const pal = [[.42, .5, .22], [.55, .55, .28], [.36, .46, .2], [.62, .58, .36], [.47, .53, .26]];
    const c = pal[Math.floor(r * pal.length)]; out.setRGB(c[0], c[1], c[2]);
    const fd = Math.hypot(x - FELD.x, z - FELD.z); if (fd < 260) out.setRGB(.5, .56, .26);
    return;
  }
  const v = fbm(x / 250, z / 250, 3); out.setRGB(.13 + v * .03, .2 + v * .04, .12 + v * .02);  // Nadelwald
  if (h > 1700) out.lerp(new THREE.Color(.3, .3, .29), Math.min(1, (h - 1700) / 400));
}

export function gelaende(size, seg, cx, cz, dy = 0, lin = 1) {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2); geo.translate(cx, 0, cz);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color(), e = size / seg;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), h = hoehe(x, z);
    const st = Math.min(1, Math.hypot(hoehe(x + e, z) - hoehe(x - e, z), hoehe(x, z + e) - hoehe(x, z - e)) / (2 * e) * 1.0);
    pos.setY(i, h + dy); farbe(x, z, h, st, c); col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, metalness: 0, map: detailTex(), });
  mat.map.repeat.set(seg / 6 * lin, seg / 6 * lin);
  const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; return m;
}
let _dt; function detailTex() {
  if (_dt) return _dt.clone();
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); const im = g.createImageData(256, 256);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const n = fbm(x / 22, y / 22, 4) * .5 + noise(x / 3.1, y / 3.1) * .25; const v = 205 + n * 70; const i = (y * 256 + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = Math.max(0, Math.min(255, v)); im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0); _dt = new THREE.CanvasTexture(cv); _dt.wrapS = _dt.wrapT = THREE.RepeatWrapping; _dt.colorSpace = THREE.SRGBColorSpace; _dt.anisotropy = 4; return _dt;
}

// ---------- Bäume (instanziert) ----------
export function wald(n, radius, seed = 3) {
  const r = rng(seed), grp = new THREE.Group();
  const kegel = new THREE.ConeGeometry(1, 1, 7); kegel.translate(0, .5, 0);
  const stamm = new THREE.CylinderGeometry(.12, .16, 1, 5); stamm.translate(0, .5, 0);
  const mk = new THREE.MeshStandardMaterial({ color: '#2b4a2c', roughness: .9, flatShading: true });
  const ms = new THREE.MeshStandardMaterial({ color: '#4a3526', roughness: 1 });
  const I1 = new THREE.InstancedMesh(kegel, mk, n * 2), I2 = new THREE.InstancedMesh(stamm, ms, n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
  let k = 0, kk = 0;
  for (let i = 0; i < n * 6 && kk < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * radius, x = FELD.x + Math.cos(a) * d, z = FELD.z + Math.sin(a) * d;
    const h = hoehe(x, z); if (istFeld(x, z) && h < TAL + 120) continue; if (h > 1800) continue;
    if (Math.abs(x - LEITUNG.x0 - (z - FELD.z) * LEITUNG.k) < 25) continue;
    const H = 14 + r() * 12, W = H * (.26 + r() * .08); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6);
    p.set(x, h + H * .18, z); s.set(W, H * .85, W); m4.compose(p, q, s); I1.setMatrixAt(k, m4);
    c.setHSL(.3 + r() * .05, .35 + r() * .15, .14 + r() * .08); I1.setColorAt(k++, c);
    p.set(x, h + H * .48, z); s.set(W * .72, H * .55, W * .72); m4.compose(p, q, s); I1.setMatrixAt(k, m4); I1.setColorAt(k++, c.offsetHSL(0, 0, .03));
    p.set(x, h - 1, z); s.set(1, H * .3, 1); m4.compose(p, q, s); I2.setMatrixAt(kk++, m4);
  }
  I1.count = k; I2.count = kk; I1.castShadow = true; I1.receiveShadow = true; grp.add(I1, I2); return grp;
}

// ---------- Stromleitung ----------
export const LEITUNG = { x0: FELD.x + 330, k: .25 };
export function stromleitung() {
  const grp = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: '#8c9096', metalness: .6, roughness: .45 });
  const masten = [];
  for (let i = -6; i <= 6; i++) {
    const z = FELD.z + i * 260, x = LEITUNG.x0 + (z - FELD.z) * LEITUNG.k, h = hoehe(x, z);
    const m = new THREE.Group(); m.position.set(x, h, z); m.rotation.y = Math.atan(LEITUNG.k);
    const bein = new THREE.CylinderGeometry(.25, .5, 34, 4);
    for (const sx of [-2.2, 2.2]) { const b = new THREE.Mesh(bein, mat); b.position.set(sx * .6, 17, 0); b.rotation.z = sx * .05; m.add(b); }
    for (const y of [24, 30]) { const a = new THREE.Mesh(new THREE.BoxGeometry(.4, .4, 14), mat); a.position.y = y; a.rotation.y = Math.PI / 2; a.rotation.x = 0; a.scale.set(1, 1, 1); m.add(a); a.rotation.set(0, Math.PI / 2, 0); }
    const spitze = new THREE.Mesh(new THREE.ConeGeometry(1.2, 6, 4), mat); spitze.position.y = 36; m.add(spitze);
    grp.add(m); masten.push(m);
  }
  const lm = new THREE.LineBasicMaterial({ color: '#2a2c30' });
  for (const [dx, y] of [[-6.5, 24], [6.5, 24], [-6.5, 30], [6.5, 30]]) for (let i = 0; i < masten.length - 1; i++) {
    const a = masten[i], b = masten[i + 1], pts = [];
    for (let k = 0; k <= 16; k++) { const u = k / 16; const pa = new THREE.Vector3(dx, y, 0).applyMatrix4(a.matrix.compose(a.position, a.quaternion, a.scale)); const pb = new THREE.Vector3(dx, y, 0).applyMatrix4(b.matrix.compose(b.position, b.quaternion, b.scale)); const p = pa.lerp(pb, u); p.y -= Math.sin(u * Math.PI) * 7; pts.push(p); }
    grp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lm));
  }
  return grp;
}

// ---------- Himmel ----------
export function himmel(scene, renderer, sonne) {
  const sky = new Sky(); sky.scale.setScalar(400000);
  const u = sky.material.uniforms; u.turbidity.value = 2.0; u.rayleigh.value = 1.7; u.mieCoefficient.value = .003; u.mieDirectionalG.value = .75;
  u.sunPosition.value.copy(sonne); scene.add(sky);
  const pm = new THREE.PMREMGenerator(renderer); const sc = new THREE.Scene(); const s2 = new Sky(); s2.scale.setScalar(1000); s2.material.uniforms.sunPosition.value.copy(sonne);
  for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG']) s2.material.uniforms[k].value = u[k].value; sc.add(s2);
  scene.environment = pm.fromScene(sc).texture; return sky;
}

// ---------- Weiche Sprite-Texturen ----------
export function puffTex(seed = 1, hart = .0) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); const im = g.createImageData(128, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
    const dx = (x - 64) / 64, dy = (y - 64) / 64, d = Math.sqrt(dx * dx + dy * dy);
    const n = fbm(x / 26 + seed * 13, y / 26 - seed * 7, 5);
    let a = Math.max(0, 1 - d * (1.05 - n * .55)); a = Math.pow(a, 1.4 - hart);
    const i = (y * 128 + x) * 4; const v = 255 * (.82 + n * .25 + (1 - dy) * .05);
    im.data[i] = im.data[i + 1] = im.data[i + 2] = Math.max(0, Math.min(255, v)); im.data[i + 3] = Math.min(255, a * 255);
  }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function wolken(scene, n = 70) {
  const r = rng(77), texs = [puffTex(1), puffTex(2), puffTex(3)], grp = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = 1500 + r() * 14000, x = FELD.x + Math.cos(a) * d, z = FELD.z + Math.sin(a) * d * 1.3;
    const y = 2300 + r() * 900, cl = new THREE.Group(); cl.position.set(x, y, z);
    const k = 5 + Math.floor(r() * 6);
    for (let j = 0; j < k; j++) {
      const m = new THREE.SpriteMaterial({ map: texs[j % 3], color: new THREE.Color().setHSL(.6, .15, .9 + r() * .08), transparent: true, depthWrite: false, opacity: .85, fog: true });
      const s = new THREE.Sprite(m); const sz = 260 + r() * 420; s.scale.set(sz * 1.6, sz, 1); s.position.set((r() - .5) * 700, (r() - .5) * 90, (r() - .5) * 500); cl.add(s);
    }
    grp.add(cl);
  }
  scene.add(grp); return grp;
}
