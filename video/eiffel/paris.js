// Paris 1925 (eigene Gestaltung): Boulevard mit Café, Hotel, Polizei, Turm am Ende; Hotelsalon; Bahnhof
import * as THREE from 'three';
import { M, rnd } from './meer.js';

const R = (a, b) => a + rnd() * (b - a);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rx = 1, ry = 1, srgb = true) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rausch(g, w, h, n, a) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${a * rnd()})`; g.fillRect(rnd() * w, rnd() * h, R(1, 3), R(1, 3)); } }
function box(par, w, h, d, mat, x, y, z, ry = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; par.add(m); return m; }
function zyl(par, rt, rb, h, mat, x, y, z, seg = 16) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; par.add(m); return m; }
const std = (o) => new THREE.MeshStandardMaterial(o);

// ---------- Texturen
function pflasterTex() {
  const S = 1024, c = cv(S, S), g = c.getContext('2d'); g.fillStyle = '#4a4640'; g.fillRect(0, 0, S, S);
  const k = 32; for (let r = 0; r < S / k; r++) for (let i = -1; i < S / k + 1; i++) {
    const x = i * k + (r % 2) * k / 2 + R(-2, 2), y = r * k + R(-2, 2), v = R(.75, 1.2);
    g.fillStyle = `rgb(${120 * v | 0},${114 * v | 0},${104 * v | 0})`; g.beginPath(); g.roundRect(x + 2, y + 2, k - 4, k - 4, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.roundRect(x + 5, y + 4, k - 12, 8, 4); g.fill();
  }
  rausch(g, S, S, 30000, .08); return c;
}
function gehwegTex() {
  const S = 512, c = cv(S, S), g = c.getContext('2d'); g.fillStyle = '#9a9286'; g.fillRect(0, 0, S, S);
  const k = 128; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = R(.9, 1.08); g.fillStyle = `rgb(${172 * v | 0},${164 * v | 0},${150 * v | 0})`; g.fillRect(i * k + 3, j * k + 3, k - 6, k - 6); }
  rausch(g, S, S, 20000, .07); return c;
}
// Haussmann-Fassade: Steinbänder, Fenster, Balkone, Läden im Erdgeschoss
function fassadeTex(achsen, farbe, laden) {
  const W = 128 * achsen, H = 1024, c = cv(W, H), g = c.getContext('2d');
  g.fillStyle = farbe; g.fillRect(0, 0, W, H); rausch(g, W, H, W * 30, .06);
  g.strokeStyle = 'rgba(90,70,50,.18)'; g.lineWidth = 2; for (let y = 0; y < H; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  const stock = [[40, 150], [210, 150], [380, 150], [550, 150], [720, 130]]; // von oben: y-Start, Höhe
  for (let s = 0; s < 5; s++) {
    const [y0, h] = stock[s];
    g.fillStyle = 'rgba(70,50,30,.22)'; g.fillRect(0, y0 + h + 6, W, 8);
    for (let a = 0; a < achsen; a++) {
      const x = a * 128 + 34, w = 60, wy = y0 + 18, wh = h - 30;
      g.fillStyle = '#d9cbb0'; g.fillRect(x - 8, wy - 14, w + 16, wh + 20);
      g.fillStyle = 'rgba(60,40,20,.35)'; g.fillRect(x - 8, wy - 14, w + 16, 6);
      const lit = rnd() < .18; g.fillStyle = lit ? '#e8b868' : '#2a3442'; g.fillRect(x, wy, w, wh);
      g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x + 4, wy + 4, w / 2 - 6, wh * .4);
      g.fillStyle = '#efe6d2'; g.fillRect(x + w / 2 - 3, wy, 6, wh); g.fillRect(x, wy + wh * .38, w, 5);
      if (rnd() < .5) { g.fillStyle = 'rgba(200,190,170,.85)'; g.fillRect(x, wy, w * .22, wh); g.fillRect(x + w * .78, wy, w * .22, wh); }
    }
    if (s === 1 || s === 4) { // durchgehender Balkon
      g.fillStyle = '#1e2224'; g.fillRect(0, y0 + h - 40, W, 6); g.fillRect(0, y0 + h - 4, W, 8);
      for (let x = 4; x < W; x += 10) { g.fillRect(x, y0 + h - 40, 3, 38); }
      g.strokeStyle = '#1e2224'; g.lineWidth = 2; for (let x = 0; x < W; x += 30) { g.beginPath(); g.arc(x + 15, y0 + h - 22, 9, 0, 7); g.stroke(); }
    } else if (s < 4) for (let a = 0; a < achsen; a++) { const x = a * 128 + 26; g.fillStyle = '#1e2224'; g.fillRect(x, y0 + h - 28, 76, 4); for (let k = 0; k < 9; k++) g.fillRect(x + k * 9, y0 + h - 28, 2, 26); }
  }
  // Erdgeschoss
  const ey = 870; g.fillStyle = '#cdbf9f'; g.fillRect(0, ey, W, H - ey);
  g.strokeStyle = 'rgba(80,60,40,.35)'; g.lineWidth = 3; for (let y = ey; y < H; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  if (laden) for (let a = 0; a < achsen; a += 2) {
    const x = a * 128 + 16, w = Math.min(224, W - x - 16); g.fillStyle = laden; g.fillRect(x, ey + 6, w, H - ey - 6);
    g.fillStyle = '#2a2a2a'; g.fillRect(x + 12, ey + 40, w - 24, H - ey - 46); g.fillStyle = rnd() < .5 ? '#d8a860' : '#c89a50'; g.globalAlpha = .55; g.fillRect(x + 16, ey + 44, w - 32, 50); g.globalAlpha = 1;
    g.fillStyle = '#e8d9b0'; g.font = '700 22px Georgia'; g.textAlign = 'center'; g.fillText(['BOULANGERIE', 'TABAC', 'CHAPEAUX', 'LIBRAIRIE', 'FLEURS', 'PHARMACIE'][Math.floor(rnd() * 6)], x + w / 2, ey + 30);
  }
  else for (let a = 0; a < achsen; a++) { const x = a * 128 + 30; g.fillStyle = '#2a3036'; g.beginPath(); g.moveTo(x, H); g.lineTo(x, ey + 50); g.arc(x + 34, ey + 50, 34, Math.PI, 0); g.lineTo(x + 68, H); g.fill(); }
  // Gesims
  g.fillStyle = '#b8a888'; g.fillRect(0, 0, W, 26); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 26, W, 6);
  return c;
}
function dachTex() {
  const S = 256, c = cv(S, S), g = c.getContext('2d'); g.fillStyle = '#5a6470'; g.fillRect(0, 0, S, S);
  for (let r = 0; r < 16; r++) for (let i = 0; i < 16; i++) { const v = R(.85, 1.1); g.fillStyle = `rgb(${96 * v | 0},${106 * v | 0},${118 * v | 0})`; g.fillRect(i * 16 + (r % 2) * 8, r * 16, 15, 15); }
  rausch(g, S, S, 4000, .1); return c;
}
function tapeteTex() {
  const S = 512, c = cv(S, S), g = c.getContext('2d'); g.fillStyle = '#7a2e34'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#6e2830' : '#842f37'; g.fillRect(i * 64, 0, 64, S); }
  g.fillStyle = 'rgba(230,190,120,.35)';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 128 + 64, y = j * 128 + 64 + (i % 2) * 64; g.beginPath(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; g.ellipse(x + Math.cos(a) * 16, y + Math.sin(a) * 16, 14, 7, a, 0, 7); } g.fill(); g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
  rausch(g, S, S, 12000, .05); return c;
}
function parkettTex() {
  const S = 512, c = cv(S, S), g = c.getContext('2d');
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = R(.85, 1.12); g.fillStyle = `rgb(${150 * v | 0},${96 * v | 0},${56 * v | 0})`; if ((i + j) % 2) g.fillRect(i * 64, j * 64, 64, 64); else for (let k = 0; k < 4; k++) { g.fillStyle = `rgb(${140 * R(.85, 1.1) | 0},${90 * v | 0},${52 * v | 0})`; g.fillRect(i * 64 + k * 16, j * 64, 16, 64); } }
  g.strokeStyle = 'rgba(40,20,10,.4)'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, S); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(S, i * 64); g.stroke(); }
  rausch(g, S, S, 15000, .06); return c;
}
function gitterTex(rost = 0) { // Fachwerk des Turms (alpha)
  const S = 256, c = cv(S, S), g = c.getContext('2d'); g.clearRect(0, 0, S, S);
  const farbe = () => rnd() < rost ? `rgb(${170 + R(0, 40) | 0},${84 + R(0, 30) | 0},${34})` : `rgb(${112 * R(.9, 1.1) | 0},${70 * R(.9, 1.1) | 0},${48 * R(.9, 1.1) | 0})`;
  g.lineCap = 'square';
  const L = (a, b, w) => { g.strokeStyle = farbe(); g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
  L([0, 0], [0, S], 22); L([S, 0], [S, S], 22); L([0, 0], [S, 0], 14); L([0, S], [S, S], 14);
  L([0, 0], [S, S], 9); L([S, 0], [0, S], 9); L([0, S / 2], [S, S / 2], 6);
  L([S / 2, 0], [0, S / 2], 4); L([S / 2, 0], [S, S / 2], 4); L([0, S / 2], [S / 2, S], 4); L([S, S / 2], [S / 2, S], 4);
  if (rost > 0) for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${190 + R(0, 50) | 0},${90 + R(0, 40) | 0},30,${R(.4, .9)})`; const x = rnd() < .5 ? R(0, 14) : R(S - 14, S); g.beginPath(); g.arc(x, R(0, S), R(3, 9), 0, 7); g.fill(); }
  return c;
}
function schildTex(text, bg, fg, w = 512, h = 128, font = '900 70px Georgia') {
  const c = cv(w, h), g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function markiseTex(a = '#b3262e', b = '#f1ead9') { const c = cv(256, 64), g = c.getContext('2d'); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * 32, 0, 32, 64); } rausch(g, 256, 64, 1500, .08); return c; }
function rauchTexF() { const c = cv(128, 128), g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }

export const MP = {};
function mats() {
  MP.pflaster = std({ map: tex(pflasterTex(), 6, 30), roughness: .85 });
  MP.gehweg = std({ map: tex(gehwegTex(), 2, 30), roughness: .9 });
  MP.kante = std({ color: '#b8b0a2', roughness: .8 });
  MP.dach = std({ map: tex(dachTex(), 4, 2), roughness: .7, side: THREE.DoubleSide });
  MP.eisen = std({ color: '#1e2a26', roughness: .5, metalness: .4 });
  MP.messing = std({ color: '#d9b45a', metalness: .9, roughness: .3, emissive: '#2a1a00' });
  MP.lampe = std({ color: '#fff2c8', emissive: '#ffd48a', emissiveIntensity: 1.6 });
  MP.turm = std({ map: tex(gitterTex(0), 1, 1), alphaTest: .4, side: THREE.DoubleSide, roughness: .7, metalness: .2 });
  MP.turmRost = std({ map: tex(gitterTex(.35), 1, 1), alphaTest: .4, side: THREE.DoubleSide, roughness: .8, metalness: .1 });
  MP.turmFest = std({ color: '#6e4630', roughness: .7, metalness: .2 });
  MP.laub = std({ color: '#4f7a34', roughness: .9, flatShading: true });
  MP.laub2 = std({ color: '#6a8f3a', roughness: .9, flatShading: true });
  MP.stamm = std({ color: '#7a6a58', roughness: .9 });
  MP.rasen = std({ color: '#6b8f45', roughness: 1 });
  MP.kies = std({ color: '#cbb994', roughness: 1 });
  MP.tapete = std({ map: tex(tapeteTex(), 3, 1.2), roughness: .9 });
  MP.parkett = std({ map: tex(parkettTex(), 4, 4), roughness: .55 });
  MP.taefel = std({ color: '#4a2a1a', roughness: .6 });
  MP.weiss = std({ color: '#efe8da', roughness: .7 });
  MP.tisch = std({ color: '#5a3420', roughness: .45 });
  MP.tuch = std({ color: '#2f5a3a', roughness: .95 });
  MP.polster = std({ color: '#8a2a30', roughness: .9 });
  MP.vorhang = std({ color: '#6a1a22', roughness: .95, side: THREE.DoubleSide });
  MP.cafeTisch = std({ color: '#e8e2d4', roughness: .4, metalness: .1 });
  MP.rattan = std({ color: '#a8743e', roughness: .8 });
  MP.zug = std({ color: '#2a4a38', roughness: .5, metalness: .2 });
  MP.zugDunkel = std({ color: '#151515', roughness: .5, metalness: .4 });
  MP.glasHell = std({ color: '#f6d9a0', emissive: '#f0b860', emissiveIntensity: .9 });
  MP.bahnsteig = std({ color: '#8a8478', roughness: .95 });
  MP.schiene = std({ color: '#5a5a5e', metalness: .8, roughness: .4 });
  MP.schwelle = std({ color: '#4a3424', roughness: 1 });
  MP.rauch = new THREE.SpriteMaterial({ map: rauchTexF(), transparent: true, depthWrite: false, color: '#e8e4dc' });
}

// ---------- Turm (eigenes, vereinfachtes Modell eines Fachwerkturms)
export const TURM = { pos: V(0, 0, -135), H: 84 };
const halb = y => 17 * Math.exp(-.0335 * y) - .25;
function rohr(par, a, ha, b, hb, mat, rep = 1) { // Vierkant-Röhre zwischen zwei Querschnitten (Mittelpunkte a,b, halbe Kantenlänge ha,hb)
  const pos = [], uv = [], idx = []; const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (let s = 0; s < 4; s++) {
    const c0 = C[s], c1 = C[(s + 1) % 4], n = pos.length / 3;
    pos.push(a.x + c0[0] * ha, a.y, a.z + c0[1] * ha, a.x + c1[0] * ha, a.y, a.z + c1[1] * ha, b.x + c1[0] * hb, b.y, b.z + c1[1] * hb, b.x + c0[0] * hb, b.y, b.z + c0[1] * hb);
    uv.push(0, 0, 1, 0, 1, rep, 0, rep); idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; par.add(m); return m;
}
export function turm(par, pos, H, opt = {}) {
  const g = new THREE.Group(); g.position.copy(pos); const k = H / 84; g.scale.setScalar(k); par.add(g);
  const mat = opt.rost ? MP.turmRost : MP.turm;
  // vier Beine bis zur 2. Plattform
  const y2 = 30, y1 = 15.5;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const N = 8;
    for (let i = 0; i < N; i++) {
      const ya = y2 * i / N, yb = y2 * (i + 1) / N, wa = halb(ya), wb = halb(yb);
      const la = 2.6 * Math.exp(-.03 * ya), lb = 2.6 * Math.exp(-.03 * yb);
      rohr(g, V(sx * (wa - la), ya, sz * (wa - la)), la, V(sx * (wb - lb), yb, sz * (wb - lb)), lb, mat, Math.max(1, Math.round((yb - ya) / (la + lb))));
    }
    // Sockel
    box(g, 6, 1.2, 6, MP.kante, sx * (halb(0) - 2.6), .6, sz * (halb(0) - 2.6));
  }
  // Bögen zwischen den Beinen
  for (let s = 0; s < 4; s++) {
    const w = halb(4) - 2, curve = new THREE.QuadraticBezierCurve3(V(-w, 4, 0), V(0, y1 + 2.5, 0), V(w, 4, 0));
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, .45, 6), MP.turmFest); m.rotation.y = s * Math.PI / 2; const off = halb(9) - 1.2;
    m.position.set(s % 2 ? 0 : 0, 0, 0); m.translateZ(off); m.castShadow = true; g.add(m);
  }
  // Plattformen
  for (const [y, ex, h] of [[y1, 1.8, 1.6], [y2, 1.2, 1.2]]) {
    const w = halb(y) * 2 + ex; box(g, w, h, w, MP.turmFest, 0, y, 0);
    const gl = new THREE.Mesh(new THREE.BoxGeometry(w + .2, 1.1, w + .2), mat); gl.position.y = y + 1.3; g.add(gl);
  }
  // Schaft bis oben
  const N = 10, yTop = 76;
  for (let i = 0; i < N; i++) { const ya = y2 + (yTop - y2) * i / N, yb = y2 + (yTop - y2) * (i + 1) / N; rohr(g, V(0, ya, 0), halb(ya), V(0, yb, 0), halb(yb), mat, 2); }
  box(g, 3.4, 1, 3.4, MP.turmFest, 0, yTop, 0); box(g, 2.2, 2.2, 2.2, MP.turmFest, 0, yTop + 1.6, 0);
  zyl(g, .18, .3, 6, MP.turmFest, 0, yTop + 5.5, 0, 6);
  // innere dunkle Kerne (damit er auf Distanz nicht zu transparent wirkt)
  rohr(g, V(0, y2, 0), halb(y2) * .5, V(0, yTop, 0), halb(yTop) * .5, std({ color: '#4a3226', roughness: .9, transparent: true, opacity: .55 }), 1);
  return g;
}

// ---------- Straßenmöbel
function laterne(par, x, z, y0 = 0) {
  zyl(par, .07, .12, 3.6, MP.eisen, x, y0 + 1.8, z, 8); zyl(par, .2, .2, .25, MP.eisen, x, y0 + .12, z, 10);
  const l = box(par, .34, .5, .34, MP.lampe, x, y0 + 3.85, z); l.castShadow = false;
  const d = new THREE.Mesh(new THREE.ConeGeometry(.32, .3, 4), MP.eisen); d.position.set(x, y0 + 4.25, z); d.rotation.y = Math.PI / 4; par.add(d);
}
function baum(par, x, z, s = 1) {
  zyl(par, .14 * s, .22 * s, 3.4 * s, MP.stamm, x, 1.7 * s, z, 8);
  for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(R(1.0, 1.6) * s, 1), i % 2 ? MP.laub : MP.laub2); m.position.set(x + R(-1.1, 1.1) * s, (3.8 + R(-.3, 1.4)) * s, z + R(-1.1, 1.1) * s); m.castShadow = true; par.add(m); }
}
export function hocker(par, x, y0, z, h = .34, r = .24, mat = MP.polster) { // Hocker ohne Lehne
  const g = new THREE.Group(); g.position.set(x, y0, z); par.add(g);
  zyl(g, r, r * .95, .09, mat, 0, h - .045, 0, 20);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + .3, b = new THREE.Mesh(new THREE.CylinderGeometry(.022, .03, h - .08, 6), MP.tisch); b.position.set(Math.cos(a) * r * .65, (h - .08) / 2, Math.sin(a) * r * .65); b.rotation.set(Math.sin(a) * .12, 0, -Math.cos(a) * .12); b.castShadow = true; g.add(b); }
  return g;
}
function cafeTisch(par, x, z) { zyl(par, .38, .38, .04, MP.cafeTisch, x, .62, z, 20); zyl(par, .03, .03, .6, MP.eisen, x, .31, z, 8); zyl(par, .2, .22, .03, MP.eisen, x, .015, z, 12);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(.05, .04, .07, 12), MP.weiss); t.position.set(x + .1, .675, z + .05); par.add(t); }

// ---------- Boulevard
export const BLV = { cafe: V(6.2, 0, 1.5), hotel: V(-7.9, 0, -14), polizei: V(7.9, 0, -34) };
function haus(par, x0, z0, z1, seite, farbe, laden, hoehe = 16) {
  const len = z1 - z0, achsen = Math.max(3, Math.round(len / 2.4)), d = 10;
  const t = tex(fassadeTex(achsen, farbe, laden));
  const fm = std({ map: t, roughness: .85 });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(len, hoehe), fm); pl.position.set(x0, hoehe / 2, (z0 + z1) / 2); pl.rotation.y = seite > 0 ? -Math.PI / 2 : Math.PI / 2; pl.receiveShadow = true; par.add(pl);
  box(par, d, hoehe, len, std({ color: farbe, roughness: .9 }), x0 + seite * (d / 2 + .02), hoehe / 2, (z0 + z1) / 2);
  // Mansarddach
  const geo = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(d, 0), new THREE.Vector2(d - 2, 3.6), new THREE.Vector2(1.2, 3.6)]), { depth: len, bevelEnabled: false });
  const dm = new THREE.Mesh(geo, MP.dach); dm.castShadow = true; dm.receiveShadow = true;
  dm.position.set(seite > 0 ? x0 : x0, hoehe, z0); if (seite < 0) { dm.scale.x = -1; } par.add(dm);
  // Gesims-Leiste
  box(par, .5, .35, len, MP.kante, x0 - seite * .2, hoehe - .1, (z0 + z1) / 2);
  box(par, .25, .2, len, MP.kante, x0 - seite * .1, 2.95, (z0 + z1) / 2);
  // Gauben
  for (let i = 0; i < achsen; i++) { const z = z0 + (i + .5) * len / achsen; box(par, .9, 1.3, .9, MP.weiss, x0 + seite * 1.2, hoehe + 1.4, z); box(par, .05, .8, .5, std({ color: '#2a3442' }), x0 + seite * .73, hoehe + 1.3, z); }
  // Schornsteine
  for (let i = 0; i < 2; i++) box(par, .7, 1.6, 1.4, std({ color: '#b07a5a', roughness: .9 }), x0 + seite * R(3, 7), hoehe + 3.8, z0 + R(.2, .8) * len);
}
function boulevard(scene) {
  const g = new THREE.Group(); scene.add(g);
  const strasse = new THREE.Mesh(new THREE.PlaneGeometry(10, 200), MP.pflaster); strasse.rotation.x = -Math.PI / 2; strasse.position.set(0, 0, -50); strasse.receiveShadow = true; g.add(strasse);
  for (const s of [-1, 1]) {
    const gw = new THREE.Mesh(new THREE.BoxGeometry(3, .16, 82), MP.gehweg); gw.position.set(s * 6.5, .08, -21); gw.receiveShadow = true; g.add(gw);
    MP.gehweg.map.repeat.set(1, 25);
    box(g, .22, .18, 82, MP.kante, s * 5.05, .09, -21);
  }
  const farben = ['#e7dcc3', '#e2d5b8', '#ecdfc6', '#dccfb2', '#e9ddc0'];
  const ladenF = ['#3a4a3a', '#5a2a26', '#2a3a5a', '#4a3a2a', null];
  for (const s of [-1, 1]) { let z = 20; let i = s > 0 ? 0 : 2; while (z > -62) { const len = R(9, 14); haus(g, s * 8, z - len, z, s, farben[i % 5], ladenF[(i * 3) % 5], R(15, 17.5)); z -= len; i++; } }
  for (let z = 14; z > -60; z -= 9) { if (Math.abs(z - BLV.hotel.z) > 2.5) laterne(g, -5.4, z); if (Math.abs(z - 4.5 - BLV.polizei.z) > 2.5) laterne(g, 5.4, z - 4.5); }
  for (let z = 10; z > -58; z -= 12) { if (Math.abs(z - 1.5) > 5) baum(g, 5.6, z); baum(g, -5.6, z - 6); }
  // Café-Terrasse
  const c = BLV.cafe;
  const mk = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.2), std({ map: tex(markiseTex(), 4, 1), roughness: .9, side: THREE.DoubleSide })); mk.position.set(7.0, 3.0, c.z); mk.rotation.set(0, -Math.PI / 2, 0); mk.rotateX(-.6); mk.castShadow = true; g.add(mk);
  const cs = new THREE.Mesh(new THREE.PlaneGeometry(3.2, .7), new THREE.MeshStandardMaterial({ map: schildTex('CAFÉ DE LA PAIX', '#1e3a2e', '#e8d9b0', 768, 160, '900 64px Georgia'), roughness: .6 })); cs.position.set(7.94, 4.05, c.z); cs.rotation.y = -Math.PI / 2; g.add(cs);
  cafeTisch(g, 6.2, c.z - 1.6); cafeTisch(g, 6.6, c.z + 2.4);
  hocker(g, 6.2, .16, c.z - 2.3, .38, .2, MP.rattan); hocker(g, 6.6, .16, c.z + 1.7, .38, .2, MP.rattan); hocker(g, 7.2, .16, c.z + 3.0, .38, .2, MP.rattan);
  // Hotel-Eingang
  const h = BLV.hotel;
  for (const dz of [-1.6, 1.6]) { zyl(g, .26, .3, 3.2, MP.kante, h.x + .4, 1.76, h.z + dz, 14); }
  box(g, .8, .35, 4.4, MP.kante, h.x + .4, 3.45, h.z);
  const hs = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .7), std({ map: schildTex('GRAND HÔTEL', '#1b1720', '#e0b84a', 768, 150, '900 66px Georgia'), roughness: .5 })); hs.position.set(h.x + .82, 3.45, h.z); hs.rotation.y = Math.PI / 2; g.add(hs);
  box(g, 1.6, .08, 2.4, std({ color: '#8a1a22', roughness: .9 }), h.x + 1.6, .2, h.z);
  box(g, .06, 2.6, 2.4, std({ color: '#3a2a1a', roughness: .5 }), h.x + .03, 1.45, h.z);
  // Polizei
  const p = BLV.polizei;
  const ps = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .6), std({ map: schildTex('POLICE', '#1e3a7a', '#f4f1ea', 512, 120, '900 74px Georgia'), roughness: .5 })); ps.position.set(p.x - .05, 3.4, p.z); ps.rotation.y = -Math.PI / 2; g.add(ps);
  box(g, .06, 2.6, 1.8, std({ color: '#2a3442', roughness: .5 }), p.x - .03, 1.45, p.z);
  const bl = box(g, .3, .4, .3, std({ color: '#5a8aff', emissive: '#3a6aff', emissiveIntensity: 1.4 }), p.x - .5, 3.0, p.z - 1.6); bl.castShadow = false;
  // Platz am Ende + Turm
  const platz = new THREE.Mesh(new THREE.PlaneGeometry(200, 160), MP.rasen); platz.rotation.x = -Math.PI / 2; platz.position.set(0, -.01, -140); platz.receiveShadow = true; g.add(platz);
  const weg = new THREE.Mesh(new THREE.PlaneGeometry(24, 120), MP.kies); weg.rotation.x = -Math.PI / 2; weg.position.set(0, .005, -100); weg.receiveShadow = true; g.add(weg);
  for (let z = -66; z > -98; z -= 7) for (const s of [-1, 1]) baum(g, s * 15, z, 1.2);
  // Ferne Stadt
  for (let i = 0; i < 40; i++) { const a = R(-1, 1), x = a * 120, z = R(-210, -170); box(g, R(10, 25), R(10, 22), R(8, 14), std({ color: '#c8bca8', roughness: 1 }), x, 6, z); }
  turm(g, TURM.pos, TURM.H);
}

// ---------- Hotelsalon (bei x=80)
export const SALON = { o: V(80, 0, 0), tisch: V(80, 0, -.4), tischY: .66, sitzY: .34, fenster: V(80, 2.3, -5.9), pult: V(84.6, 0, 3.4) };
function salon(scene) {
  const g = new THREE.Group(); scene.add(g); const o = SALON.o;
  const W = 12, D = 12, H = 5;
  const boden = new THREE.Mesh(new THREE.PlaneGeometry(W, D), MP.parkett); boden.rotation.x = -Math.PI / 2; boden.position.set(o.x, 0, o.z); boden.receiveShadow = true; g.add(boden);
  const decke = new THREE.Mesh(new THREE.PlaneGeometry(W, D), MP.weiss); decke.rotation.x = Math.PI / 2; decke.position.set(o.x, H, o.z); g.add(decke);
  const wand = (x, z, ry, w) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), MP.tapete); m.position.set(x, H / 2, z); m.rotation.y = ry; m.receiveShadow = true; g.add(m); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.0), MP.taefel); p.position.set(x, .5, z); p.rotation.y = ry; p.translateZ(.02); g.add(p); const l = new THREE.Mesh(new THREE.PlaneGeometry(w, .12), MP.messing); l.position.set(x, 1.02, z); l.rotation.y = ry; l.translateZ(.03); g.add(l); };
  wand(o.x - W / 2, o.z, Math.PI / 2, D); wand(o.x + W / 2, o.z, -Math.PI / 2, D); wand(o.x, o.z + D / 2, Math.PI, W);
  // Rückwand mit Fenster (Loch)
  const rz = o.z - D / 2;
  for (const [x, w] of [[o.x - 3.6, 4.8], [o.x + 3.6, 4.8]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), MP.tapete); m.position.set(x, H / 2, rz); g.add(m); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 1), MP.taefel); p.position.set(x, .5, rz + .02); g.add(p); }
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.0), MP.tapete); m.position.set(o.x, .5, rz); g.add(m); const m2 = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.0), MP.tapete); m2.position.set(o.x, 4.5, rz); g.add(m2); }
  box(g, 2.6, .14, .3, MP.weiss, o.x, 1.0, rz + .1); box(g, 2.6, .14, .3, MP.weiss, o.x, 4.0, rz + .1);
  box(g, .08, 3, .06, MP.weiss, o.x, 2.5, rz); box(g, 2.4, .06, .06, MP.weiss, o.x, 2.6, rz);
  // Aussicht durchs Fenster: gemalter Himmel mit Turm
  const ac = cv(512, 512), ag = ac.getContext('2d'); const gr = ag.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#6aa6e6'); gr.addColorStop(.7, '#d6e8f2'); gr.addColorStop(1, '#c8bca8'); ag.fillStyle = gr; ag.fillRect(0, 0, 512, 512);
  ag.fillStyle = '#b8ac98'; for (let i = 0; i < 14; i++) ag.fillRect(i * 40 - 10, 400 - (i * 37 % 60), 44, 140);
  ag.fillStyle = '#6e4a36'; ag.beginPath(); ag.moveTo(170, 512); ag.quadraticCurveTo(230, 330, 248, 120); ag.lineTo(256, 40); ag.lineTo(264, 120); ag.quadraticCurveTo(282, 330, 342, 512); ag.lineTo(310, 512); ag.quadraticCurveTo(256, 420, 202, 512); ag.closePath(); ag.fill(); ag.fillRect(205, 400, 102, 10); ag.fillRect(228, 300, 56, 8);
  const aus = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: (() => { const t = new THREE.CanvasTexture(ac); t.colorSpace = THREE.SRGBColorSpace; return t; })(), toneMapped: false, fog: false })); aus.position.set(o.x, 2.5, rz - 2); g.add(aus);
  // Vorhänge
  for (const s of [-1, 1]) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.35, .5, 4.6, 12, 1, true, 0, Math.PI), MP.vorhang); v.position.set(o.x + s * 1.55, 2.4, rz + .3); v.rotation.y = Math.PI; v.castShadow = true; g.add(v); }
  box(g, 4.4, .1, .1, MP.messing, o.x, 4.72, rz + .3);
  // Kronleuchter
  const kl = new THREE.Group(); kl.position.set(o.x, 4.1, o.z - .4); g.add(kl);
  zyl(kl, .02, .02, .9, MP.messing, 0, .45, 0, 6); const ring = new THREE.Mesh(new THREE.TorusGeometry(.6, .04, 8, 24), MP.messing); ring.rotation.x = Math.PI / 2; kl.add(ring);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const b = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), MP.lampe); b.position.set(Math.cos(a) * .6, .1, Math.sin(a) * .6); kl.add(b); }
  const kristall = new THREE.Mesh(new THREE.ConeGeometry(.3, .6, 8), std({ color: '#fff', emissive: '#fff0d0', emissiveIntensity: .5, transparent: true, opacity: .7 })); kristall.position.y = -.25; kristall.rotation.x = Math.PI; kl.add(kristall);
  const kll = new THREE.PointLight('#ffd9a0', 9, 14, 1.4); kll.position.set(o.x, 3.7, o.z - .4); g.add(kll);
  // Tisch (lang, entlang x)
  const t = SALON.tisch, ty = SALON.tischY;
  box(g, 4.4, .08, 1.5, MP.tisch, t.x, ty, t.z); box(g, 4.3, .02, 1.42, MP.tuch, t.x, ty + .05, t.z);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, .1, ty, .1, MP.tisch, t.x + sx * 2.0, ty / 2, t.z + sz * .6);
  // Papiere, Gläser auf dem Tisch
  for (let i = 0; i < 5; i++) { const p = box(g, .32, .005, .42, MP.weiss, t.x - 1.6 + i * .8, ty + .065, t.z + R(-.2, .2), R(-.3, .3)); p.castShadow = false; }
  // Kamin rechts
  box(g, .6, 1.4, 2.4, std({ color: '#d9d0c0', roughness: .5 }), o.x + W / 2 - .3, .7, o.z + 1); box(g, .3, .9, 1.2, MP.zugDunkel, o.x + W / 2 - .45, .45, o.z + 1);
  const spiegel = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.4), std({ color: '#cfd8e0', metalness: 1, roughness: .1 })); spiegel.position.set(o.x + W / 2 - .02, 2.5, o.z + 1); spiegel.rotation.y = -Math.PI / 2; g.add(spiegel);
  // Gemälde links
  const bild = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.4), std({ color: '#6a7a5a', roughness: .8 })); bild.position.set(o.x - W / 2 + .03, 2.6, o.z - .5); bild.rotation.y = Math.PI / 2; g.add(bild);
  box(g, .06, 1.6, 2.2, MP.messing, o.x - W / 2 + .01, 2.6, o.z - .5);
  // Schreibpult (Fälscherecke) hinten rechts
  const pu = SALON.pult; box(g, 1.6, .06, .9, MP.tisch, pu.x, .78, pu.z); for (const sx of [-1, 1]) box(g, .08, .78, .8, MP.tisch, pu.x + sx * .7, .39, pu.z);
  const lampe = zyl(g, .18, .26, .22, std({ color: '#2f6a3a', emissive: '#1a3a1a', emissiveIntensity: .3 }), pu.x + .5, 1.2, pu.z - .2, 16); zyl(g, .02, .02, .4, MP.messing, pu.x + .5, .98, pu.z - .2, 6);
  const pl = new THREE.PointLight('#ffd08a', 3, 4, 1.6); pl.position.set(pu.x + .4, 1.1, pu.z); g.add(pl);
  return g;
}

// ---------- Bahnhof (bei x=-80)
export const BHF = { o: V(-80, 0, 0), steig: .9, fenster: V(-80, 2.1, -1.6), zugX: -80 };
export const DAMPF = [];
function bahnhof(scene) {
  const g = new THREE.Group(); scene.add(g); const o = BHF.o;
  const boden = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), std({ color: '#5a5048', roughness: 1 })); boden.rotation.x = -Math.PI / 2; boden.position.set(o.x, 0, o.z); boden.receiveShadow = true; g.add(boden);
  box(g, 60, BHF.steig, 6, MP.bahnsteig, o.x, BHF.steig / 2, o.z + 3.8); box(g, 60, .06, .3, std({ color: '#e0c060' }), o.x, BHF.steig + .02, o.z + 1.1);
  for (const dz of [-1.5, -.1]) box(g, 60, .14, .12, MP.schiene, o.x, .2, o.z + dz);
  for (let x = -30; x < 30; x += .9) box(g, .3, .12, 2.4, MP.schwelle, o.x + x, .06, o.z - .8);
  // Waggon
  const wz = o.z - .8, wy = .55, wh = 2.9;
  const wag = new THREE.Group(); wag.position.set(o.x, 0, wz); g.add(wag); BHF.wagen = wag;
  const L = 14;
  box(wag, L, .8, 2.6, MP.zug, 0, wy + .4, 0); box(wag, L, .5, 2.6, MP.zug, 0, wy + wh - .25, 0);
  for (let i = 0; i <= 6; i++) box(wag, i === 0 || i === 6 ? .5 : .35, wh - 1.3, 2.6, MP.zug, -L / 2 + .25 + i * (L - .5) / 6, wy + .8 + (wh - 1.3) / 2, 0);
  box(wag, L - .2, wh - 1.3, .05, MP.glasHell, 0, wy + .8 + (wh - 1.3) / 2, -.9); // Innenrückwand leuchtend
  const dach = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, L + .2, 20, 1, false, Math.PI / 2 - .8, 1.6), std({ color: '#1a1a1a', roughness: .6, side: THREE.DoubleSide })); dach.rotation.z = Math.PI / 2; dach.position.set(0, wy + wh - 1.75, 0); dach.castShadow = true; wag.add(dach);
  box(wag, L, .08, 2.7, MP.messing, 0, wy + .82, 0);
  box(wag, L - .6, .1, .55, MP.polster, 0, wy + .8 + .31, .28); box(wag, L - .6, .32, .5, std({ color: '#5a3a2a', roughness: .8 }), 0, wy + .8 + .1, .28); box(wag, L - .6, .9, .14, MP.polster, 0, wy + .8 + .75, -.2);
  for (const x of [-5, 5]) for (const z of [-.9, .9]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .12, 16), MP.zugDunkel); r.rotation.x = Math.PI / 2; r.position.set(x, .42, z); wag.add(r); }
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .45), std({ map: schildTex('PARIS — VIENNE', '#1b2a20', '#e0b84a', 768, 130, '900 60px Georgia'), roughness: .5 })); ws.position.set(0, wy + .4, 1.31); wag.add(ws);
  // Lok vorne (+x)
  const lok = new THREE.Group(); lok.position.set(L / 2 + 5.4, 0, 0); wag.add(lok);
  const kessel = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 6, 20), MP.zugDunkel); kessel.rotation.z = Math.PI / 2; kessel.position.set(.6, 2.0, 0); kessel.castShadow = true; lok.add(kessel);
  box(lok, 2.4, 2.6, 2.6, MP.zugDunkel, -2.6, 2.2, 0); zyl(lok, .3, .4, 1.4, MP.zugDunkel, 2.6, 3.4, 0, 12); box(lok, 6.5, .4, 2.4, std({ color: '#7a1a1a' }), 0, .9, 0);
  for (const x of [-1.6, .2, 2]) for (const z of [-1, 1]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .14, 20), std({ color: '#7a1a1a', roughness: .5 })); r.rotation.x = Math.PI / 2; r.position.set(x, .75, z * 1.0); lok.add(r); }
  BHF.schlot = V(L / 2 + 5.4 + 2.6, 4.3, wz);
  for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(MP.rauch.clone()); g.add(s); DAMPF.push(s); }
  // Bahnhofshalle: Säulen + Bögen
  for (let x = -24; x <= 24; x += 8) {
    zyl(g, .18, .22, 6, MP.eisen, o.x + x, BHF.steig + 3, o.z + 6.4, 10);
    const c = new THREE.QuadraticBezierCurve3(V(0, BHF.steig + 6, 6.4), V(0, 13, 0), V(0, BHF.steig + 6, -6.4));
    const b = new THREE.Mesh(new THREE.TubeGeometry(c, 20, .12, 6), MP.eisen); b.position.set(o.x + x, 0, o.z); g.add(b);
  }
  const rueck = new THREE.Mesh(new THREE.PlaneGeometry(60, 14), std({ color: '#8a7a68', roughness: 1 })); rueck.position.set(o.x, 7, o.z + 6.8); rueck.rotation.y = Math.PI; g.add(rueck);
  const uhr = new THREE.Mesh(new THREE.CircleGeometry(.7, 24), std({ color: '#f4f1ea' })); uhr.position.set(o.x - 3, 5.6, o.z + 6.7); uhr.rotation.y = Math.PI; g.add(uhr);
  const bs = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .7), std({ map: schildTex('GARE DE L\'EST', '#1b1720', '#f4f1ea', 768, 150, '900 64px Georgia'), roughness: .5 })); bs.position.set(o.x + 4, 5.6, o.z + 6.7); bs.rotation.y = Math.PI; g.add(bs);
  for (let x = -20; x <= 20; x += 10) laterne(g, o.x + x, o.z + 5.2, BHF.steig);
}
export function updateDampf(t, an = 1) {
  DAMPF.forEach((s, i) => { const ph = (t * .35 + i / DAMPF.length) % 1; const p = BHF.schlot; s.position.set(p.x - ph * 6 + Math.sin(i * 3 + t) * .3, p.y + ph * 5, p.z + Math.sin(i * 7.1) * ph * 1.5); const sc = .8 + ph * 4; s.scale.set(sc, sc, 1); s.material.opacity = an * (1 - ph) * .75; });
}

export function paris(scene) {
  mats();
  boulevard(scene); salon(scene); bahnhof(scene);
}
