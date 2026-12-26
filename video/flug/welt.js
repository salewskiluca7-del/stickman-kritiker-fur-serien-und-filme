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

// ---------- Echtes Gelände: Copernicus DEM (30 m) + Sentinel-2 (10 m), Inntal bei Inzing (Tirol) ----------
// Weltkoordinaten: x = Osten, z = Süden (Meter), Ursprung = Landefeld (UTM 32N 662676 / 5238979)
const HALF = 20000, N = 2048, HALF_F = 45000, NF = 512;
const H = new Float32Array(await (await fetch('hoehe.bin')).arrayBuffer());
const HFE = new Float32Array(await (await fetch('fern.bin')).arrayBuffer());
const klemm = (v, a, b) => Math.min(b, Math.max(a, v));
function samp(A, n, half, x, z) {
  const c = klemm((x + half) / (2 * half) * n - .5, 0, n - 1.001), r = klemm((z + half) / (2 * half) * n - .5, 0, n - 1.001);
  const c0 = Math.floor(c), r0 = Math.floor(r), fc = c - c0, fr = r - r0, i = r0 * n + c0;
  return A[i] * (1 - fc) * (1 - fr) + A[i + 1] * fc * (1 - fr) + A[i + n] * (1 - fc) * fr + A[i + n + 1] * fc * fr;
}
const H0 = samp(H, N, HALF, 0, 0);
export const FELD = new THREE.Vector3(0, H0, 0);
export const TAL = H0;
export function hoehe(x, z) {
  let h;
  const ax = Math.abs(x), az = Math.abs(z);
  if (ax < HALF - 200 && az < HALF - 200) h = samp(H, N, HALF, x, z);
  else { const f = samp(HFE, NF, HALF_F, x, z); if (ax < HALF && az < HALF) { const k = Math.max(ax, az) - (HALF - 200); h = samp(H, N, HALF, x, z) * (1 - k / 200) + f * k / 200; } else h = f; }
  const d = Math.hypot(x, z); if (d < 220) { const k = klemm((d - 120) / 100, 0, 1); h = H0 + (h - H0) * k * k * (3 - 2 * k); }
  return h;
}
// Farbe aus dem Satellitenbild (für Baumverteilung)
const bild = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'gelaende.jpg'; });
const PIX = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const g = cv.getContext('2d'); g.drawImage(bild, 0, 0, 1024, 1024); return g.getImageData(0, 0, 1024, 1024).data; })();
export function farbeBei(x, z) {
  const c = klemm(Math.floor((x + HALF) / (2 * HALF) * 1024), 0, 1023), r = klemm(Math.floor((z + HALF) / (2 * HALF) * 1024), 0, 1023), i = (r * 1024 + c) * 4;
  return [PIX[i] / 255, PIX[i + 1] / 255, PIX[i + 2] / 255];
}
export function istFeld(x, z) { const [r, g, b] = farbeBei(x, z); return (.3 * r + .59 * g + .11 * b) > .2 ? 1 : 0; }
export function istWald(x, z) { const [r, g, b] = farbeBei(x, z); const l = .3 * r + .59 * g + .11 * b; return l < .17 && g >= r ? 1 : 0; }

const TL = new THREE.TextureLoader();
const satTex = await TL.loadAsync('gelaende.jpg'); satTex.colorSpace = THREE.SRGBColorSpace; satTex.anisotropy = 8;
const fernTex = await TL.loadAsync('fern.jpg'); fernTex.colorSpace = THREE.SRGBColorSpace; fernTex.anisotropy = 8;
const grasTex = await TL.loadAsync('tex/leafy_grass_diff.jpg'); grasTex.colorSpace = THREE.SRGBColorSpace; grasTex.wrapS = grasTex.wrapT = THREE.RepeatWrapping; grasTex.anisotropy = 8;

// art: 'fern' (90 km), 'mittel' (40 km), 'nah' (mit Gras-Detail für die Landung)
export function gelaende(size, seg, cx, cz, dy = 0, art = 'mittel') {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2); geo.translate(cx, 0, cz);
  const pos = geo.attributes.position, uv = geo.attributes.uv, half = art === 'fern' ? HALF_F : HALF;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, (art === 'fern' ? samp(HFE, NF, HALF_F, x, z) : hoehe(x, z)) + dy);
    uv.setXY(i, (x + half) / (2 * half), 1 - (z + half) / (2 * half));
  }
  geo.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({ map: art === 'fern' ? fernTex : satTex });
  if (art === 'fern') { mat.polygonOffset = true; mat.polygonOffsetFactor = 2; mat.polygonOffsetUnits = 8; }
  if (art === 'nah') {
    mat.onBeforeCompile = sh => {
      sh.uniforms.gras = { value: grasTex };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D gras; varying vec3 vWp;')
        .replace('#include <map_fragment>', `#include <map_fragment>
        float dd = length(vWp.xz); float wd = clamp(1.0 - (dd - 250.0) / 350.0, 0.0, 1.0);
        vec3 g1 = texture2D(gras, vWp.xz / 3.0).rgb, g2 = texture2D(gras, vWp.xz / 23.0).rgb;
        vec3 det = (g1 * 0.6 + g2 * 0.4) / vec3(0.32, 0.33, 0.2);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(1.0), det, 0.85) * 1.5, wd);`);
    };
  } else { mat.polygonOffset = true; mat.polygonOffsetFactor = 1; mat.polygonOffsetUnits = 4; }
  const m = new THREE.Mesh(geo, mat); m.receiveShadow = false; return m;
}
export function puffTexDummy() {}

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
    const h = hoehe(x, z); if (!istWald(x, z) || Math.hypot(x, z) < 140) continue;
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

// ---------- Himmel: echtes Panoramafoto (Poly Haven, CC0: kloofendal_48d_partly_cloudy_puresky) ----------
const SONNE_FOTO = { u: .6017, elev: 47.8 };
export const himmelTex = await TL.loadAsync('himmel.jpg'); himmelTex.colorSpace = THREE.SRGBColorSpace; himmelTex.mapping = THREE.EquirectangularReflectionMapping;
// Richtung der Sonne im Foto (Weltachsen ohne Drehung)
export function sonneFoto() { const a = (SONNE_FOTO.u - .5) * Math.PI * 2, e = SONNE_FOTO.elev * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)); }
export function himmel(scene, renderer, drehY = 0, vz = 1) {
  scene.background = himmelTex; scene.backgroundRotation.set(0, drehY * vz, 0); scene.environmentRotation.set(0, drehY * vz, 0);
  scene.backgroundIntensity = 1; scene.environmentIntensity = .9;
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(himmelTex).texture;
  const s = sonneFoto(); return s.applyAxisAngle(new THREE.Vector3(0, 1, 0), drehY);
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
  const leer = new THREE.Group(); scene.add(leer); return leer;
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
