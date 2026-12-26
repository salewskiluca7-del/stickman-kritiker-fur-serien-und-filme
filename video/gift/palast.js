// Palast von Pontus auf einer Klippe am Schwarzen Meer: Thronsaal, Giftkammer mit Turm, Klippe (eigene Gestaltung)
import * as THREE from 'three';
import { M, amphore, pinie, zypresse, rnd } from './meer.js';

const R = (a, b) => a + rnd() * (b - a);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rx = 1, ry = 1, srgb = true) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rausch(g, w, h, n, a) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${a * rnd()})`; g.fillRect(rnd() * w, rnd() * h, R(1, 3), R(1, 3)); } }
const sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function box(par, w, h, d, mat, x, y, z, ry = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; par.add(m); return m; }

// ---------- Texturen
function marmorTex() {
  const S = 1024, c = cv(S, S), g = c.getContext('2d'), n = 4, k = S / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const hell = (i + j) % 2 === 0; g.fillStyle = hell ? '#efe6d6' : '#8a3b2e'; g.fillRect(i * k, j * k, k, k);
    for (let v = 0; v < 6; v++) { g.strokeStyle = hell ? `rgba(150,130,110,${R(.15, .4)})` : `rgba(230,180,150,${R(.1, .3)})`; g.lineWidth = R(.8, 2.4); g.beginPath(); let x = i * k + R(0, k), y = j * k; g.moveTo(x, y); for (let s = 0; s < 6; s++) { x += R(-30, 30); y += k / 6; g.lineTo(x, y); } g.stroke(); }
  }
  rausch(g, S, S, 20000, .06);
  g.strokeStyle = 'rgba(60,40,30,.5)'; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * k, 0); g.lineTo(i * k, S); g.stroke(); g.beginPath(); g.moveTo(0, i * k); g.lineTo(S, i * k); g.stroke(); }
  return c;
}
function freskoTex() {
  const W = 1024, H = 1024, c = cv(W, H), g = c.getContext('2d');
  g.fillStyle = '#efe2c4'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#7a2a22'; g.fillRect(0, H * .72, W, H * .28); // Sockel
  g.fillStyle = '#5a1e18'; g.fillRect(0, H * .72, W, 10);
  // Felder
  for (let i = 0; i < 2; i++) { const x = 40 + i * 512; g.fillStyle = i ? '#c98a3a' : '#2f5a6a'; g.fillRect(x, H * .3, 432, H * .38); g.strokeStyle = '#efe2c4'; g.lineWidth = 8; g.strokeRect(x + 16, H * .3 + 16, 400, H * .38 - 32);
    // Ranke / Vase
    g.strokeStyle = 'rgba(240,226,196,.8)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 216, H * .62); g.bezierCurveTo(x + 150, H * .5, x + 280, H * .45, x + 216, H * .36); g.stroke();
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + 216 + (k % 2 ? 30 : -30), H * .6 - k * 30, 16, 8, k % 2 ? .5 : -.5, 0, 7); g.fillStyle = 'rgba(240,226,196,.75)'; g.fill(); } }
  // Mäanderband
  const y0 = H * .14, hh = 70; g.fillStyle = '#7a2a22'; g.fillRect(0, y0, W, hh);
  g.strokeStyle = '#efe2c4'; g.lineWidth = 8;
  for (let x = 0; x < W; x += 64) { g.beginPath(); g.moveTo(x + 4, y0 + hh - 12); g.lineTo(x + 4, y0 + 12); g.lineTo(x + 52, y0 + 12); g.lineTo(x + 52, y0 + hh - 28); g.lineTo(x + 22, y0 + hh - 28); g.lineTo(x + 22, y0 + 30); g.stroke(); }
  g.fillStyle = '#3a1a14'; g.fillRect(0, y0 - 6, W, 6); g.fillRect(0, y0 + hh, W, 6);
  rausch(g, W, H, 30000, .07);
  return c;
}
function steinTex() {
  const S = 512, c = cv(S, S), g = c.getContext('2d'); g.fillStyle = '#5a5048'; g.fillRect(0, 0, S, S);
  const rh = 64; for (let r = 0; r < S / rh; r++) { let x = (r % 2) * -60; while (x < S) { const w = R(90, 160), k = R(.8, 1.15); g.fillStyle = `rgb(${158 * k | 0},${146 * k | 0},${128 * k | 0})`; g.fillRect(x + 3, r * rh + 3, w - 6, rh - 6); x += w; } }
  rausch(g, S, S, 25000, .1); return c;
}
function dachTex() {
  const S = 256, c = cv(S, S), g = c.getContext('2d'); g.fillStyle = '#7a3220'; g.fillRect(0, 0, S, S);
  for (let r = 0; r < 8; r++) for (let i = 0; i < 8; i++) { const k = R(.85, 1.15); g.fillStyle = `rgb(${190 * k | 0},${86 * k | 0},${54 * k | 0})`; g.beginPath(); g.ellipse(i * 32 + (r % 2) * 16 + 16, r * 32 + 20, 15, 18, 0, Math.PI, 0); g.fill(); }
  rausch(g, S, S, 4000, .1); return c;
}
function bannerTex() {
  const c = cv(256, 512), g = c.getContext('2d'); g.fillStyle = '#4e1f62'; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = '#e0b84a'; g.lineWidth = 10; g.strokeRect(14, 14, 228, 484);
  // Stern und Mondsichel (Emblem von Pontus)
  g.fillStyle = '#e0b84a'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 26 : 64; g.lineTo(128 + Math.cos(a) * r, 190 + Math.sin(a) * r); } g.closePath(); g.fill();
  g.beginPath(); g.arc(128, 330, 70, 0, 7); g.fill(); g.fillStyle = '#4e1f62'; g.beginPath(); g.arc(128, 300, 66, 0, 7); g.fill();
  for (let i = 0; i < 7; i++) { g.fillStyle = '#e0b84a'; g.beginPath(); g.moveTo(14 + i * 38, 498); g.lineTo(33 + i * 38, 470); g.lineTo(52 + i * 38, 498); g.fill(); }
  return c;
}
function felsTex() { const S = 512, c = cv(S, S), g = c.getContext('2d'); g.fillStyle = '#9a8c78'; g.fillRect(0, 0, S, S); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '60,50,40' : '220,210,190'},${R(.05, .2)})`; g.beginPath(); g.ellipse(rnd() * S, rnd() * S, R(4, 30), R(2, 10), R(0, 3), 0, 7); g.fill(); } rausch(g, S, S, 20000, .1); return c; }
function streifenTex() { const c = cv(256, 64), g = c.getContext('2d'); g.fillStyle = '#f1ead9'; g.fillRect(0, 0, 256, 64); for (let i = 0; i < 16; i++) { const gr = g.createLinearGradient(i * 16, 0, i * 16 + 16, 0); gr.addColorStop(0, 'rgba(120,100,80,.35)'); gr.addColorStop(.5, 'rgba(255,255,255,.2)'); gr.addColorStop(1, 'rgba(120,100,80,.35)'); g.fillStyle = gr; g.fillRect(i * 16, 0, 16, 64); } return c; }

export const MP = {};
function mats() {
  MP.marmor = new THREE.MeshStandardMaterial({ map: tex(marmorTex(), 3.5, 5), roughness: .25, metalness: 0, envMapIntensity: .8 });
  MP.fresko = new THREE.MeshStandardMaterial({ map: tex(freskoTex()), roughness: .85 });
  MP.stuck = new THREE.MeshStandardMaterial({ color: '#e9dcc0', roughness: .9 });
  MP.stein = new THREE.MeshStandardMaterial({ map: tex(steinTex()), roughness: .95 });
  MP.boden = new THREE.MeshStandardMaterial({ map: tex(steinTex(), 3, 3), color: '#b8aa98', roughness: .9 });
  MP.weiss = new THREE.MeshStandardMaterial({ color: '#f2ece0', roughness: .45 });
  MP.saeule = new THREE.MeshStandardMaterial({ map: tex(streifenTex(), 1, 1), roughness: .45 });
  MP.dach = new THREE.MeshStandardMaterial({ map: tex(dachTex(), 8, 6), roughness: .8 });
  MP.rot = new THREE.MeshStandardMaterial({ color: '#8a1f22', roughness: .8 });
  MP.purpur = new THREE.MeshStandardMaterial({ color: '#5a2470', roughness: .7 });
  MP.bronze = new THREE.MeshStandardMaterial({ color: '#a8743a', metalness: .9, roughness: .35, emissive: '#2a1400' });
  MP.banner = new THREE.MeshStandardMaterial({ map: tex(bannerTex()), roughness: .8, side: THREE.DoubleSide });
  MP.fels = new THREE.MeshStandardMaterial({ map: tex(felsTex(), 30, 30), vertexColors: true, roughness: .95 });
  MP.glas = new THREE.MeshStandardMaterial({ color: '#cfe8ff', roughness: .05, transparent: true, opacity: .45, depthWrite: false });
  MP.giftGlow = new THREE.MeshStandardMaterial({ color: '#6fe04a', emissive: '#3fd02a', emissiveIntensity: 1.6, roughness: .2 });
  MP.brot = new THREE.MeshStandardMaterial({ color: '#c88a42', roughness: .8 });
  MP.traube = new THREE.MeshStandardMaterial({ color: '#5a2a72', roughness: .3 });
  MP.apfel = new THREE.MeshStandardMaterial({ color: '#c2412f', roughness: .4 });
  MP.braten = new THREE.MeshStandardMaterial({ color: '#7a3a1a', roughness: .5 });
  MP.kraut = new THREE.MeshStandardMaterial({ color: '#4a7a32', roughness: .9, flatShading: true });
  MP.vorhang = new THREE.MeshStandardMaterial({ color: '#7a1a26', roughness: .85, side: THREE.DoubleSide });
}

// ---------- Klippe
export const SEE = -14;
export function plateauH(x, z) {
  // Plateau mit gerundeten Ecken; außerhalb fällt es als Klippe ins Meer
  const dx = Math.max(Math.abs(x) - 17, 0), dz = Math.max(z - 26, 0) + Math.max(-70 - z, 0);
  const n = 1.6 * Math.sin(x * .31 + 1.3) * Math.cos(z * .23) + .9 * Math.sin(z * .57 + x * .2) + .5 * Math.sin(x * 1.3 + z * 1.1);
  const d = Math.hypot(dx, dz) + n;
  let h = .06 * Math.sin(x * .9 + z * .7);
  h -= sst(0, 3.5, d) * 5 + sst(2, 9, d) * 10 + sst(8, 26, d) * 9 - .6 * Math.sin(d * 2.2 + x * .4) * sst(1, 4, d) * (1 - sst(9, 14, d));
  h += Math.sin(x * .17) * Math.cos(z * .21) * .8 * sst(2, 10, d);
  if (z < -40 && Math.abs(x) < 17) h += (-40 - z) * .12; // Hügel landeinwärts
  return h;
}
function klippe(scene) {
  const geo = new THREE.PlaneGeometry(240, 260, 240, 260); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, -20);
  const pos = geo.attributes.position, col = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = plateauH(x, z); pos.setY(i, y);
    const e = .4, sl = Math.hypot(plateauH(x + e, z) - plateauH(x - e, z), plateauH(x, z + e) - plateauH(x, z - e)) / (2 * e);
    const gras = [.48, .55, .3], fels = [.62, .56, .48], sand = [.85, .76, .55];
    const band = .5 + .5 * Math.sin(y * 2.3 + Math.sin(x * .7) * .6);
    const fels2 = [fels[0] * (.8 + .25 * band), fels[1] * (.78 + .25 * band), fels[2] * (.75 + .25 * band)];
    let c = sl > .65 ? fels2 : gras; if (y < SEE + 1.2) c = sand; if (y < -1.2 && sl <= .65) c = [.55, .52, .4];
    const k = .9 + .2 * Math.sin(x * 2.1) * Math.cos(z * 1.7); col.push(c[0] * k, c[1] * k, c[2] * k);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, MP.fels); m.receiveShadow = true; m.castShadow = true; scene.add(m);
  // Felsbrocken am Fuß
  for (let i = 0; i < 40; i++) { const a = R(0, Math.PI * 2), r = R(22, 34), x = Math.cos(a) * r * .8, z = 10 + Math.sin(a) * r; if (plateauH(x, z) > SEE + 1) continue; const s = R(.8, 2.6); const b = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), M.stein); b.position.set(x, SEE + s * .2, z); b.rotation.set(R(0, 3), R(0, 3), 0); b.castShadow = true; scene.add(b); }
}

// ---------- Bauteile
function saeule(par, x, z, h = 6.6, r = .38, y0 = 0) {
  const g = new THREE.Group(); g.position.set(x, y0, z); par.add(g);
  box(g, r * 2.6, .25, r * 2.6, MP.weiss, 0, .125, 0); box(g, r * 2.3, .15, r * 2.3, MP.weiss, 0, .32, 0);
  const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(new THREE.Vector2(r * (1 - .12 * u + .05 * Math.sin(u * Math.PI)), .4 + u * (h - 1.0))); }
  const sh = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), MP.saeule); sh.material.map.repeat.set(1.5, 1); sh.castShadow = sh.receiveShadow = true; g.add(sh);
  const kap = box(g, r * 2.7, .3, r * 2.0, MP.weiss, 0, h - .45, 0);
  for (const s of [-1, 1]) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, r * 2.1, 14), MP.weiss); v.rotation.x = Math.PI / 2; v.position.set(s * r * 1.25, h - .5, 0); v.castShadow = true; g.add(v); }
  box(g, r * 3.0, .18, r * 2.6, MP.weiss, 0, h - .2, 0);
  return g;
}
function innenFlaeche(par, ax, az, bx, bz, y0, y1, mat, nx, nz, tile = 7) {
  const L = Math.hypot(bx - ax, bz - az), geo = new THREE.PlaneGeometry(L, y1 - y0);
  const uv = geo.attributes.uv, p = geo.attributes.position, start = ax * Math.abs(nz) + az * Math.abs(nx);
  for (let i = 0; i < uv.count; i++) { uv.setXY(i, (start + (p.getX(i) + L / 2)) / tile, (y0 + p.getY(i) + (y1 - y0) / 2) / tile); }
  const m = new THREE.Mesh(geo, mat); m.position.set((ax + bx) / 2 + nx * .01, (y0 + y1) / 2, (az + bz) / 2 + nz * .01); m.lookAt(m.position.x + nx, m.position.y, m.position.z + nz); m.receiveShadow = true; par.add(m); return m;
}
const flammTex = (() => { const c = cv(64, 128), g = c.getContext('2d'); const gr = g.createRadialGradient(32, 90, 2, 32, 80, 60); gr.addColorStop(0, 'rgba(255,250,200,1)'); gr.addColorStop(.3, 'rgba(255,170,60,.9)'); gr.addColorStop(.7, 'rgba(230,70,20,.4)'); gr.addColorStop(1, 'rgba(200,40,10,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(32, 0); g.bezierCurveTo(70, 60, 64, 128, 32, 128); g.bezierCurveTo(0, 128, -6, 60, 32, 0); g.fill(); return new THREE.CanvasTexture(c); })();
const rauchTex = (() => { const c = cv(128, 128), g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
export const FEUER = [];
function feuer(par, x, y, z, s = 1, farbe = '#ff9a40', licht = 10) {
  const f = { x, y, z, s, sprites: [], licht: new THREE.PointLight(farbe, 0, 9 * s + 4, 1.7), basis: licht };
  f.licht.position.set(x, y + .5 * s, z); par.add(f.licht);
  for (let i = 0; i < 6; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flammTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); par.add(sp); f.sprites.push(sp); }
  FEUER.push(f); return f;
}
function kohlebecken(par, x, z, h = 1.1) {
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const l = new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, h, 6), MP.bronze); l.position.set(x + Math.cos(a) * .18, h / 2, z + Math.sin(a) * .18); l.rotation.set(Math.sin(a) * .2, 0, -Math.cos(a) * .2); l.castShadow = true; par.add(l); }
  const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push(new THREE.Vector2(.08 + .32 * Math.sin(u * Math.PI / 2), u * .28)); }
  const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 16), MP.bronze); b.position.set(x, h, z); b.castShadow = true; par.add(b);
  for (let i = 0; i < 6; i++) { const k = new THREE.Mesh(new THREE.DodecahedronGeometry(.08, 0), new THREE.MeshStandardMaterial({ color: '#2a1a12', emissive: '#ff5a1a', emissiveIntensity: .8 })); k.position.set(x + R(-.15, .15), h + .24, z + R(-.15, .15)); par.add(k); }
  return feuer(par, x, h + .25, z, .8, '#ff9440', 9);
}
function becher(par, x, y, z, mat = M.gold, s = 1) { const pts = [V(0, 0, 0), V(.05, 0, 0), V(.02, .02, 0), V(.015, .08, 0), V(.06, .11, 0), V(.065, .18, 0)].map(p => new THREE.Vector2(p.x * s, p.y * s)); const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 14), mat); m.position.set(x, y, z); m.castShadow = true; par.add(m); return m; }
function flasche(par, x, y, z, farbe, s = 1, glow = false) {
  const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(new THREE.Vector2((u < .6 ? .06 + .03 * Math.sin(u / .6 * Math.PI) : .025) * s, u * .26 * s)); }
  const mat = glow ? new THREE.MeshStandardMaterial({ color: farbe, emissive: farbe, emissiveIntensity: 1.2, roughness: .15, transparent: true, opacity: .85 }) : new THREE.MeshStandardMaterial({ color: farbe, roughness: .15, transparent: true, opacity: .8 });
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 12), mat); m.position.set(x, y, z); m.castShadow = true; par.add(m);
  const k = new THREE.Mesh(new THREE.CylinderGeometry(.022 * s, .022 * s, .04 * s, 8), M.holz); k.position.set(x, y + .28 * s, z); par.add(k); return m;
}
function teller(par, x, y, z, r = .16) { const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r * .8, .03, 18), M.silber); t.position.set(x, y + .015, z); t.receiveShadow = true; par.add(t); return t; }
function traube(par, x, y, z) { for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), MP.traube); const r = Math.floor(i / 4); b.position.set(x + R(-.06, .06) * (1 - r * .2), y + .14 - r * .035, z + R(-.04, .04)); par.add(b); } }
function vorhang(par, x, y, z, w, h, ry) {
  const geo = new THREE.PlaneGeometry(w, h, 24, 4), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) / w * Math.PI * 7) * .07);
  geo.computeVertexNormals(); const m = new THREE.Mesh(geo, MP.vorhang); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; par.add(m); return m;
}

// ---------- Thronsaal  (innen x -7..7, z -10..10, Höhe 7)
export const SAAL = { thron: V(0, .5, -8.4), tischX: -3.3, tisch: { z0: -3, z1: 4.6, y: .82 } };
function thronsaal(scene) {
  const g = new THREE.Group(); scene.add(g); SAAL.g = g;
  const H = 7, D = .5;
  const boden = new THREE.Mesh(new THREE.PlaneGeometry(14, 20), MP.marmor); boden.rotation.x = -Math.PI / 2; boden.position.y = .01; boden.receiveShadow = true; g.add(boden);
  // Seitenwände mit Fenstern (z = -5, 0, 5)
  const fz = [-5, 0, 5], fw = 2.2, fy0 = 1.4, fy1 = 5.0;
  for (const sx of [-1, 1]) {
    const x = sx * (7 + D / 2); let z = -10.5;
    for (const c of [...fz, 10.5 + fw / 2]) { const z1 = c - fw / 2; if (z1 > z) { box(g, D, H, z1 - z, MP.stuck, x, H / 2, (z + z1) / 2); innenFlaeche(g, sx * 7, z, sx * 7, z1, 0, H, MP.fresko, -sx, 0); } z = c + fw / 2; }
    for (const c of fz) { box(g, D, fy0, fw, MP.stuck, x, fy0 / 2, c); box(g, D, H - fy1, fw, MP.stuck, x, (H + fy1) / 2, c); innenFlaeche(g, sx * 7, c - fw / 2, sx * 7, c + fw / 2, 0, fy0, MP.fresko, -sx, 0); innenFlaeche(g, sx * 7, c - fw / 2, sx * 7, c + fw / 2, fy1, H, MP.fresko, -sx, 0);
      box(g, D + .2, .2, fw + .3, MP.weiss, x, fy1 + .1, c); box(g, D + .3, .12, fw + .3, MP.weiss, x, fy0 - .06, c);
      vorhang(g, sx * 6.85, 3.3, c - fw / 2 - .25, .7, 4.2, sx > 0 ? -Math.PI / 2 : Math.PI / 2); vorhang(g, sx * 6.85, 3.3, c + fw / 2 + .25, .7, 4.2, sx > 0 ? -Math.PI / 2 : Math.PI / 2); }
  }
  // Rückwand, Vorderwand mit Tor
  box(g, 15, H, D, MP.stuck, 0, H / 2, -10 - D / 2); innenFlaeche(g, -7, -10, 7, -10, 0, H, MP.fresko, 0, 1);
  for (const sx of [-1, 1]) { box(g, 5.5, H, D, MP.stuck, sx * 4.75, H / 2, 10 + D / 2); innenFlaeche(g, sx * 2, 10, sx * 7, 10, 0, H, MP.fresko, 0, -1); }
  box(g, 4, H - 5, D, MP.stuck, 0, 6, 10 + D / 2); innenFlaeche(g, -2, 10, 2, 10, 5, H, MP.fresko, 0, -1);
  // Decke mit Balken
  box(g, 15, .4, 21, MP.stuck, 0, H + .2, 0); const dk = new THREE.Mesh(new THREE.PlaneGeometry(14, 20), M.holzD); dk.rotation.x = Math.PI / 2; dk.position.y = H - .01; g.add(dk);
  for (let z = -9; z <= 9; z += 2) box(g, 14, .3, .3, M.holzD, 0, H - .2, z);
  box(g, .4, .35, 20, M.holzD, -3, H - .35, 0); box(g, .4, .35, 20, M.holzD, 3, H - .35, 0);
  // Säulen
  for (const sx of [-1, 1]) for (const z of [-6.5, -2.5, 1.5, 5.5]) saeule(g, sx * 5.2, z, H - .2);
  // Teppich
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 17), MP.rot); tp.rotation.x = -Math.PI / 2; tp.position.set(0, .02, 1.2); tp.receiveShadow = true; g.add(tp);
  for (const sx of [-1, 1]) { const r = new THREE.Mesh(new THREE.PlaneGeometry(.12, 17), M.gold); r.rotation.x = -Math.PI / 2; r.position.set(sx * 1.0, .025, 1.2); g.add(r); }
  // Podest + Thron
  box(g, 5.6, .25, 3.2, MP.weiss, 0, .125, -8.4); box(g, 4.4, .25, 2.4, MP.weiss, 0, .375, -8.6);
  const th = new THREE.Group(); th.position.set(0, .5, -8.9); th.scale.setScalar(.78); g.add(th);
  box(th, 1.3, .12, .9, M.gold, 0, .5, 0); box(th, 1.2, .14, .8, MP.purpur, 0, .62, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(th, .1, .5, .1, M.gold, sx * .55, .25, sz * .35);
  box(th, 1.3, 1.9, .14, M.holzD, 0, 1.45, -.4); box(th, 1.1, 1.5, .05, MP.purpur, 0, 1.4, -.32);
  box(th, 1.5, .2, .2, M.gold, 0, 2.45, -.4);
  const ku = new THREE.Mesh(new THREE.SphereGeometry(.16, 14, 10), M.gold); ku.position.set(0, 2.7, -.4); th.add(ku);
  for (const sx of [-1, 1]) { box(th, .12, .45, .85, M.gold, sx * .66, .8, 0); const k = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), M.gold); k.position.set(sx * .66, 1.05, .42); th.add(k); }
  // Banner hinter dem Thron
  for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 3.6), MP.banner); b.position.set(sx * 2.6, 4.1, -9.95); g.add(b); }
  const bm = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 4.2), MP.banner); bm.position.set(0, 4.5, -9.94); g.add(bm);
  // Kohlebecken
  SAAL.feuer = [kohlebecken(g, -2.6, -7.6), kohlebecken(g, 2.6, -7.6), kohlebecken(g, -5.9, 7.8), kohlebecken(g, 1.0, 7.8)];
  // Banketttisch (entlang z) mit Bänken
  const tx = SAAL.tischX, T = SAAL.tisch, len = T.z1 - T.z0, zc = (T.z0 + T.z1) / 2;
  box(g, 1.4, .08, len, M.holzH, tx, T.y, zc); const tuch = box(g, 1.46, .02, len + .06, new THREE.MeshStandardMaterial({ color: '#efe6d2', roughness: .9 }), tx, T.y + .05, zc);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, .1, T.y, .1, M.holzD, tx + sx * .6, T.y / 2, zc + sz * (len / 2 - .2));
  for (const sx of [-1, 1]) { box(g, .5, .45, len, M.holzD, tx + sx * 1.15, .225, zc); box(g, .55, .08, len, MP.purpur, tx + sx * 1.15, .49, zc); }
  const ty = T.y + .06;
  for (let z = T.z0 + .5; z < T.z1 - .3; z += .9) { for (const sx of [-1, 1]) { teller(g, tx + sx * .42, ty, z); becher(g, tx + sx * .55, ty, z + .25); } }
  for (let z = T.z0 + .9; z < T.z1 - .5; z += 1.8) { traube(g, tx, ty, z); const br = new THREE.Mesh(new THREE.CapsuleGeometry(.08, .2, 4, 8), MP.brot); br.rotation.z = Math.PI / 2; br.position.set(tx + .1, ty + .08, z + .5); g.add(br); for (let k = 0; k < 3; k++) { const a = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), MP.apfel); a.position.set(tx - .12 + k * .06, ty + .05, z + .9); g.add(a); } }
  const bt = new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), MP.braten); bt.scale.set(1.4, .7, 1); bt.position.set(tx, ty + .1, zc); g.add(bt); teller(g, tx, ty, zc, .34);
  for (const z of [T.z0 + .2, T.z1 - .2]) amphore(g, tx + 1.75, 0, z, .8);
  for (let z = T.z0 + 1.2; z < T.z1; z += 2.6) { const l = new THREE.PointLight('#ffb060', 1.2, 4, 2); l.position.set(tx, ty + .35, z); g.add(l); const fl = new THREE.Mesh(new THREE.SphereGeometry(.025, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff0b0' })); fl.position.set(tx, ty + .18, z); g.add(fl); const lp = new THREE.Mesh(new THREE.SphereGeometry(.06, 10, 6), MP.bronze); lp.scale.set(1.6, .5, 1); lp.position.set(tx, ty + .1, z); g.add(lp); }
  // Lichtschächte durch die Fenster (rechte Seite, Sonne aus +x)
  const sm = new THREE.MeshBasicMaterial({ color: '#ffe9b8', transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  SAAL.schaechte = [];
  for (const z of fz) { const geo = new THREE.BufferGeometry(); const a = [7, fy1, z - fw / 2, 7, fy1, z + fw / 2, 7, fy0, z + fw / 2, 7, fy0, z - fw / 2], b = a.map((v, i) => i % 3 === 0 ? v - 5.4 : i % 3 === 1 ? Math.max(0.02, v - 4.6) : v + .6);
    geo.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b], 3)); geo.setIndex([0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7]);
    const m = new THREE.Mesh(geo, sm); g.add(m); SAAL.schaechte.push(m); }
  // Außen: Dach, Giebel, Säulenhalle
  const dach = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 22, 3, 1), MP.dach); dach.rotation.x = Math.PI / 2; dach.rotation.y = 0; dach.scale.set(9.2, 2.6, 1); dach.rotation.z = Math.PI / 6 * 3; dach.position.set(0, H + .4 + 2.6 * .5, -.2); dach.castShadow = true; g.add(dach);
  dach.rotation.set(Math.PI / 2, 0, Math.PI / 2); dach.scale.set(2.6, 1, 9.2 / Math.cos(Math.PI / 6) * .5 * 1.1);
  for (const z of [11.6, 12.6]) { }
  for (let i = 0; i < 6; i++) saeule(g, -6 + i * 2.4, 13.2, H - .2);
  box(g, 15, .7, 3.6, MP.weiss, 0, H + .05, 12.0); box(g, 15.4, .35, 4.0, MP.weiss, 0, .175, 12.4);
  // Giebeldreieck vorne
  const gs = new THREE.Shape(); gs.moveTo(-7.6, 0); gs.lineTo(7.6, 0); gs.lineTo(0, 2.4); gs.closePath();
  const gb = new THREE.Mesh(new THREE.ExtrudeGeometry(gs, { depth: .4, bevelEnabled: false }), MP.weiss); gb.position.set(0, H + .4, 13.6); gb.castShadow = true; g.add(gb);
  const gb2 = gb.clone(); gb2.position.z = -10.9; g.add(gb2);
  const dg = new THREE.Mesh(new THREE.ExtrudeGeometry((() => { const s = new THREE.Shape(); s.moveTo(-8, 0); s.lineTo(8, 0); s.lineTo(0, 2.6); s.closePath(); return s; })(), { depth: 25, bevelEnabled: false }), MP.dach); dg.position.set(0, H + .45, -11.2); dg.castShadow = true; g.add(dg);
  dach.visible = false;
}

// ---------- Giftkammer (x -4.5..4.5, z -23..-13, Höhe 4.5) + Turm
export const LAB = { kessel: V(0, 0, -18.2), fenster: V(4.5, 2.4, -17.5), tisch: V(0, .9, -22.2), pfosten: V(2.9, 0, -15.0), pult: V(-2.6, 0, -16.6) };
function giftkammer(scene) {
  const g = new THREE.Group(); scene.add(g); LAB.g = g;
  const x0 = -4.5, x1 = 4.5, z0 = -23, z1 = -13, H = 4.5, D = .5;
  const b = new THREE.Mesh(new THREE.PlaneGeometry(9, 10), MP.boden); b.rotation.x = -Math.PI / 2; b.position.set(0, .015, -18); b.receiveShadow = true; g.add(b);
  box(g, 9 + 2 * D, H, D, MP.stuck, 0, H / 2, z0 - D / 2); innenFlaeche(g, x0, z0, x1, z0, 0, H, MP.stein, 0, 1, 3);
  box(g, 9 + 2 * D, H, D, MP.stuck, 0, H / 2, z1 + D / 2); innenFlaeche(g, x0, z1, x1, z1, 0, H, MP.stein, 0, -1, 3);
  box(g, D, H, 10, MP.stuck, x0 - D / 2, H / 2, -18); innenFlaeche(g, x0, z0, x0, z1, 0, H, MP.stein, 1, 0, 3);
  // rechte Wand mit Fenster (z -18.3..-16.7, y 1.4..3.4)
  const fz0 = -18.3, fz1 = -16.7, fy0 = 1.4, fy1 = 3.4;
  box(g, D, H, fz0 - z0, MP.stuck, x1 + D / 2, H / 2, (z0 + fz0) / 2); innenFlaeche(g, x1, z0, x1, fz0, 0, H, MP.stein, -1, 0, 3);
  box(g, D, H, z1 - fz1, MP.stuck, x1 + D / 2, H / 2, (fz1 + z1) / 2); innenFlaeche(g, x1, fz1, x1, z1, 0, H, MP.stein, -1, 0, 3);
  box(g, D, fy0, fz1 - fz0, MP.stuck, x1 + D / 2, fy0 / 2, -17.5); box(g, D, H - fy1, fz1 - fz0, MP.stuck, x1 + D / 2, (H + fy1) / 2, -17.5);
  innenFlaeche(g, x1, fz0, x1, fz1, 0, fy0, MP.stein, -1, 0, 3); innenFlaeche(g, x1, fz0, x1, fz1, fy1, H, MP.stein, -1, 0, 3);
  for (let i = 0; i < 3; i++) box(g, .06, fy1 - fy0, .06, M.dunkel, x1 + .1, (fy0 + fy1) / 2, fz0 + .4 + i * .4);
  box(g, 10, .4, 11, MP.stuck, 0, H + .2, -18); const dk = new THREE.Mesh(new THREE.PlaneGeometry(9, 10), M.holzD); dk.rotation.x = Math.PI / 2; dk.position.set(0, H - .01, -18); g.add(dk);
  for (let z = -22; z <= -14; z += 2) box(g, 9, .25, .25, M.holzD, 0, H - .15, z);
  // Werktisch hinten mit Flaschen
  box(g, 5, .1, 1.0, M.holz, 0, .9, -22.4); for (const sx of [-1, 1]) box(g, .1, .9, .9, M.holzD, sx * 2.3, .45, -22.4);
  const farben = ['#6fe04a', '#3a8adf', '#c23a3a', '#e0b84a', '#9a4ad0', '#6fe04a', '#2fb09a'];
  for (let i = 0; i < 12; i++) flasche(g, -2.2 + i * .38 + R(-.05, .05), .95, -22.5 + R(-.2, .25), farben[i % farben.length], R(.8, 1.4), i % 4 === 0);
  const mo = new THREE.Mesh(new THREE.CylinderGeometry(.14, .1, .16, 14), M.stein); mo.position.set(1.6, 1.03, -22.0); g.add(mo);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, .3, 8), M.holz); st.position.set(1.65, 1.15, -22.0); st.rotation.z = .5; g.add(st);
  for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .5, 10), new THREE.MeshStandardMaterial({ color: '#efe0b8', roughness: .9 })); r.rotation.z = Math.PI / 2; r.position.set(-1.6 + i * .2, 1.0, -22.0 + i * .1); g.add(r); }
  // Regale links
  for (let k = 0; k < 3; k++) { box(g, .5, .06, 4.5, M.holz, -4.2, 1.2 + k * .8, -19); for (let i = 0; i < 9; i++) flasche(g, -4.2 + R(-.1, .1), 1.23 + k * .8, -21 + i * .48, farben[(i + k) % farben.length], R(.9, 1.5), (i + k) % 5 === 0); }
  for (let i = 0; i < 4; i++) amphore(g, -3.9 + (i % 2) * .4, 0, -15.0 - i * .6, .7);
  // Kräuterbündel unter dem Balken
  for (let i = 0; i < 9; i++) { const k = new THREE.Mesh(new THREE.ConeGeometry(.12, .45, 6), MP.kraut); k.rotation.x = Math.PI; k.position.set(-3 + i * .75, H - .55, -20 + (i % 2) * .3); g.add(k); const f = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .3), M.seil); f.position.set(-3 + i * .75, H - .2, -20 + (i % 2) * .3); g.add(f); }
  // Kessel auf Dreibein mit Feuer
  const K = LAB.kessel;
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + .3; const l = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 1.2, 6), M.dunkel); l.position.set(K.x + Math.cos(a) * .5, .55, K.z + Math.sin(a) * .5); l.rotation.set(Math.sin(a) * .35, 0, -Math.cos(a) * .35); g.add(l); }
  const kp = []; for (let i = 0; i <= 12; i++) { const u = i / 12; kp.push(new THREE.Vector2(.12 + .5 * Math.sin(Math.min(1, u * 1.15) * Math.PI * .6), u * .6)); }
  const ke = new THREE.Mesh(new THREE.LatheGeometry(kp, 22), new THREE.MeshStandardMaterial({ color: '#2a2a2e', metalness: .7, roughness: .45, side: THREE.DoubleSide })); ke.position.set(K.x, .6, K.z); ke.castShadow = true; g.add(ke);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(.5, 24), MP.giftGlow); fl.rotation.x = -Math.PI / 2; fl.position.set(K.x, 1.12, K.z); g.add(fl); LAB.fluessig = fl;
  for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.DodecahedronGeometry(.1, 0), M.holzD); s.position.set(K.x + R(-.3, .3), .08, K.z + R(-.3, .3)); g.add(s); }
  LAB.feuer = feuer(g, K.x, .15, K.z, .7, '#ff8a3a', 8);
  LAB.giftLicht = new THREE.PointLight('#6fe04a', 4, 5, 1.6); LAB.giftLicht.position.set(K.x, 1.6, K.z); g.add(LAB.giftLicht);
  LAB.blasen = []; for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: rauchTex, color: '#8aff6a', transparent: true, depthWrite: false, opacity: .5 })); g.add(s); LAB.blasen.push(s); }
  // Pfosten für den Gefangenen
  box(g, .22, 2.2, .22, M.holzD, LAB.pfosten.x + .35, 1.1, LAB.pfosten.z - .2);
  // Schreibpult
  box(g, 1.3, .08, .75, M.holz, LAB.pult.x, .78, LAB.pult.z); for (const sx of [-1, 1]) box(g, .1, .78, .6, M.holzD, LAB.pult.x + sx * .55, .39, LAB.pult.z);
  const rl = new THREE.Mesh(new THREE.PlaneGeometry(.8, .5), new THREE.MeshStandardMaterial({ color: '#efe0b8', roughness: .9 })); rl.rotation.x = -Math.PI / 2; rl.position.set(LAB.pult.x - .1, .83, LAB.pult.z); g.add(rl);
  LAB.kerze = feuer(g, LAB.pult.x - .5, .98, LAB.pult.z + .15, .18, '#ffb050', 3.5);
  const kz = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .16, 10), new THREE.MeshStandardMaterial({ color: '#f1e6c8' })); kz.position.set(LAB.pult.x - .5, .9, LAB.pult.z + .15); g.add(kz);
  LAB.kerze2 = feuer(g, 1.8, 1.07, -22.1, .18, '#ffb050', 2.5);
  // Turm an der Ecke
  const tu = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 14, 18), MP.stuck); tu.position.set(5.8, 7, -24.5); tu.castShadow = tu.receiveShadow = true; g.add(tu);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; box(g, .6, .7, .5, MP.stuck, 5.8 + Math.cos(a) * 2.35, 14.35, -24.5 + Math.sin(a) * 2.35, -a); }
  for (const y of [5, 8.5, 11.5]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(.5, .9), new THREE.MeshBasicMaterial({ color: '#1a1410' })); f.position.set(5.8 + 2.45 * Math.cos(.5), y, -24.5 + 2.45 * Math.sin(.5)); f.lookAt(5.8 + 10 * Math.cos(.5), y, -24.5 + 10 * Math.sin(.5)); g.add(f); LAB.turmFenster = (LAB.turmFenster || []).concat(f); }
  // Dach der Kammer
  box(g, 10.4, .3, 11.4, MP.weiss, 0, H + .55, -18);
}

// ---------- Garten & Umgebung
function garten(scene) {
  const g = new THREE.Group(); scene.add(g);
  for (const [x, z] of [[-10, 14], [10, 14], [-11, 4], [11, -2], [-11, -8], [10.5, -14], [-10, -30], [9, -32], [-6, -40], [12, 22], [-12, 22]]) zypresse(g, x, plateauH(x, z), z, R(.8, 1.1));
  for (const [x, z] of [[-14, 0], [14, 8], [-13, -20], [13, -26], [0, -48], [-8, -55], [9, -58]]) pinie(g, x, plateauH(x, z), z, R(.8, 1.1));
  // Weg vom Tor
  const w = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 12), MP.boden); w.rotation.x = -Math.PI / 2; w.position.set(0, .03, 20); w.receiveShadow = true; g.add(w);
  // Mauer am Klippenrand
  for (let z = -30; z < 24; z += 3) for (const sx of [-1, 1]) { const x = sx * 15.6; box(g, .6, .9, 2.8, MP.stein, x, plateauH(x, z) + .3, z); }
}

export function updateFeuer(t, an = () => 1) {
  for (const f of FEUER) {
    const k = an(f); f.licht.intensity = k * f.basis * (1 + Math.sin(t * 23 + f.x) * .15 + Math.sin(t * 37 + f.z) * .1);
    f.sprites.forEach((s, i) => { s.visible = k > 0; const ph = (t * 1.7 + i / f.sprites.length) % 1; s.position.set(f.x + Math.sin(i * 2.3) * .12 * f.s, f.y + ph * .7 * f.s, f.z + Math.cos(i * 1.7) * .12 * f.s); const q = Math.sin(ph * Math.PI); s.scale.set((.45 * q + .1) * f.s, (.9 * q + .2) * f.s, 1); s.material.opacity = q * .9; });
  }
}
export function updateKessel(t, staerke = 1) {
  const K = LAB.kessel;
  LAB.blasen.forEach((s, i) => { const ph = (t * .35 + i / LAB.blasen.length) % 1; s.position.set(K.x + Math.sin(i * 2.1 + t * .4) * (.2 + ph * .5), 1.15 + ph * 2.2, K.z + Math.cos(i * 1.3) * (.2 + ph * .4)); s.scale.setScalar(.25 + ph * 1.1); s.material.opacity = Math.sin(ph * Math.PI) * .35 * staerke; s.visible = staerke > 0; });
  LAB.giftLicht.intensity = staerke * (4 + Math.sin(t * 7) * .8);
  LAB.fluessig.material.emissiveIntensity = 1.3 + Math.sin(t * 5) * .3;
}

export function palast(scene) {
  mats(); klippe(scene); thronsaal(scene); giftkammer(scene); garten(scene);
}
