// 3D-Welten "William Marshal": Turnierplatz mit Tribünen, Dorf, Burg, Schmiede, Große Halle. Eigene Designs.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { figur, CW, CH, OL, wappenMalen } from './figur.js';

let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const R = (a, b) => a + rnd() * (b - a);
function ctex(w, h, f, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } t.c = c; return t; }
const std = (o) => new THREE.MeshStandardMaterial({ roughness: .85, metalness: 0, ...o });
const basic = (o) => new THREE.MeshBasicMaterial({ toneMapped: false, ...o });
function box(par, w, h, d, mat, x, y, z, opt = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (opt.ry) m.rotation.y = opt.ry; if (opt.rx) m.rotation.x = opt.rx; if (opt.rz) m.rotation.z = opt.rz; m.castShadow = opt.cast ?? true; m.receiveShadow = true; par.add(m); return m; }
function rbox(par, w, h, d, r, mat, x, y, z) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
function zyl(par, r1, r2, h, mat, x, y, z, rot, seg = 20) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
function kugel(par, r, mat, x, y, z, sx = 1, sy = 1, sz = 1, det = 1) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, det), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
function plane(par, w, h, mat, x, y, z, rx = -Math.PI / 2, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; par.add(m); return m; }
const rauschen = (g, w, h, base, amp, n = 4000) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = (rnd() - .5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const ARENA = V3(0, 0, 0), SCHMIEDE = V3(140, 0, 0), HALLE = V3(220, 0, 0);
export const H = { banner: [], crowd: [], staub: [], glut: [], fackeln: [], funken: [], heer: [] };

// ---------- Materialien
const holzTex = (base, rep, fugen = 64) => ctex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 512 / fugen; i++) { g.fillStyle = `rgba(0,0,0,${.08 + rnd() * .1})`; g.fillRect(0, i * fugen, w, 3); g.fillStyle = `rgba(255,255,255,${rnd() * .05})`; g.fillRect(0, i * fugen + 3, w, fugen - 3); for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(${rnd() < .5 ? '255,255,255' : '0,0,0'},.06)`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); const y = i * fugen + rnd() * fugen; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 5, w * .6, y - 5, w, y + 2); g.stroke(); } for (let k = 0; k < 2; k++) { g.fillStyle = 'rgba(40,20,10,.35)'; g.beginPath(); g.ellipse(rnd() * w, i * fugen + fugen / 2, 6, 3, 0, 0, 7); g.fill(); } } }, rep);
const holz = (base, rep) => std({ map: holzTex(base, rep), roughness: .75 });
const steinTex = (base, rep, fugen = '#3a332c') => ctex(512, 512, (g, w, h) => { g.fillStyle = fugen; g.fillRect(0, 0, w, h); const rh = 64; for (let r = 0; r < 8; r++) { let x = r % 2 ? -48 : 0; while (x < w) { const bw = 80 + rnd() * 50; const l = .85 + rnd() * .3; g.fillStyle = base; g.save(); g.filter = `brightness(${l})`; g.beginPath(); g.roundRect(x + 3, r * rh + 3, bw - 6, rh - 6, 8); g.fill(); g.restore(); for (let k = 0; k < 30; k++) { g.fillStyle = `rgba(0,0,0,${rnd() * .12})`; g.fillRect(x + rnd() * bw, r * rh + rnd() * rh, 3, 3); } x += bw; } } }, rep);
const stein = (base, rep) => std({ map: steinTex(base, rep), roughness: .95 });
const grasTex = ctex(512, 512, (g, w, h) => { rauschen(g, w, h, '#6f9a3c', .14, 9000); for (let i = 0; i < 1600; i++) { g.strokeStyle = rnd() < .5 ? 'rgba(40,80,20,.35)' : 'rgba(170,210,90,.3)'; g.lineWidth = 1.5; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(-3, 3), y - R(5, 12)); g.stroke(); } for (let i = 0; i < 40; i++) { g.fillStyle = ['#f4f0d8', '#ffd84a', '#e86a8a'][i % 3]; g.beginPath(); g.arc(rnd() * w, rnd() * h, 2, 0, 7); g.fill(); } }, [60, 60]);
const erdeTex = ctex(512, 512, (g, w, h) => { rauschen(g, w, h, '#b09468', .12, 14000); for (let i = 0; i < 160; i++) { const x = rnd() * w, y = rnd() * h, r = R(10, 46); const gr = g.createRadialGradient(x, y, 0, x, y, r); const dk = rnd() < .5; gr.addColorStop(0, dk ? 'rgba(90,66,40,.22)' : 'rgba(225,205,165,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } for (let i = 0; i < 60; i++) { const x = rnd() * w, y = rnd() * h; g.fillStyle = 'rgba(70,50,30,.3)'; g.beginPath(); g.ellipse(x, y, 7, 9, rnd(), 0, 7); g.fill(); g.fillStyle = 'rgba(160,140,110,.6)'; g.beginPath(); g.ellipse(x, y, 4, 5, 0, 0, 7); g.fill(); } for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '80,60,40' : '230,215,190'},.45)`; g.beginPath(); g.arc(rnd() * w, rnd() * h, R(1.5, 4), 0, 7); g.fill(); } }, [6, 4]);
const putzTex = ctex(512, 512, (g, w, h) => { rauschen(g, w, h, '#efe4cc', .08, 5000); g.fillStyle = '#5a3a22'; const b = 26; g.fillRect(0, 0, w, b); g.fillRect(0, h - b, w, b); g.fillRect(0, h / 2 - b / 2, w, b); for (const x of [0, w / 3, w * 2 / 3, w - b]) g.fillRect(x, 0, b, h); g.lineWidth = b * .8; g.strokeStyle = '#5a3a22'; for (const [x0, x1] of [[0, w / 3], [w * 2 / 3, w]]) { g.beginPath(); g.moveTo(x0, h / 2); g.lineTo(x1, 0); g.stroke(); g.beginPath(); g.moveTo(x0, h / 2); g.lineTo(x1, h); g.stroke(); } g.fillStyle = '#2a2420'; g.fillRect(w / 3 + 50, h / 2 + 50, 90, 110); g.fillStyle = '#8a6a3a'; g.fillRect(w / 3 + 50, h / 2 + 100, 90, 8); g.fillRect(w / 3 + 91, h / 2 + 50, 8, 110); });
const strohTex = ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#b8924a', .2, 3000); for (let i = 0; i < 1400; i++) { g.strokeStyle = rnd() < .5 ? 'rgba(90,60,20,.35)' : 'rgba(240,210,140,.35)'; g.lineWidth = 1.5; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(-2, 2), y + R(10, 22)); g.stroke(); } for (let r = 0; r < 6; r++) { g.fillStyle = 'rgba(60,40,10,.25)'; g.fillRect(0, r * 43, w, 4); } }, [2, 2]);
const ziegelTex = ctex(256, 256, (g, w, h) => { g.fillStyle = '#7a3a26'; g.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let c = 0; c < 9; c++) { const x = c * 32 - (r % 2) * 16; g.fillStyle = `hsl(${12 + rnd() * 10},${45 + rnd() * 15}%,${32 + rnd() * 10}%)`; g.beginPath(); g.roundRect(x + 2, r * 32 + 2, 28, 30, [0, 0, 12, 12]); g.fill(); } }, [3, 3]);
const streifenTex = (a, b, n = 8, wp) => ctex(512, 512, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * w / n, 0, w / n, h); } rauschen(g, 0, 0, a, 0, 0); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * .07})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } g.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < n; i++) g.fillRect(i * w / n, 0, 3, h); });
const fahneTex = (wp, rand = '#e8c040') => ctex(256, 512, (g, w, h) => { g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h * .8); g.lineTo(w / 2, h); g.lineTo(0, h * .8); g.closePath(); g.clip(); wappenMalen(g, 0, 0, w, h * .9, wp); g.restore(); g.lineWidth = 14; g.strokeStyle = rand; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h * .8); g.lineTo(w / 2, h); g.lineTo(0, h * .8); g.closePath(); g.stroke(); });
export const WAPPEN = [
  { a: '#2a4a9a', b: '#f4efe2', teil: 'sparren' }, { a: '#b3182a', b: '#f0c840', teil: 'balken' }, { a: '#1f6a4a', b: '#f4efe2', teil: 'geviert' },
  { a: '#f4efe2', b: '#a01828', teil: 'kreuz' }, { a: '#5a2a7a', b: '#e8c040', teil: 'pfahl' }, { a: '#e07a1a', b: '#1b1720', teil: 'sparren' },
  { a: '#3a7ac0', b: '#f0c840', teil: 'kreuz' }, { a: '#8a1a2a', b: '#f4efe2', teil: 'pfahl', tier: '#f0c840' }, { a: '#2a2a30', b: '#e8c040', teil: 'balken' },
];
export const WILL = { a: '#e8b830', b: '#2f7a3a', teil: 'pfahl', tier: '#c4142a' };

// ---------- Objekte
function haus(par, x, z, ry = 0, s = 1, dach = 'stroh') {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); par.add(g);
  const w = 3.4, d = 4, h = 2.6;
  const wm = std({ map: putzTex, roughness: .95 });
  box(g, w, h, d, [wm, wm, wm, wm, wm, wm], 0, h / 2, 0);
  box(g, w + .1, .3, d + .1, stein('#8a8478', [2, .3]), 0, .15, 0);
  const sh = new THREE.Shape(); sh.moveTo(-w / 2 - .35, 0); sh.lineTo(w / 2 + .35, 0); sh.lineTo(0, 2); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: d + .6, bevelEnabled: false }); geo.translate(0, 0, -(d + .6) / 2);
  const dm = std({ map: dach === 'stroh' ? strohTex : ziegelTex, roughness: .95 });
  const dachM = new THREE.Mesh(geo, dm); dachM.position.y = h; dachM.castShadow = dachM.receiveShadow = true; g.add(dachM);
  const gm = std({ map: putzTex, roughness: .95 }); const giebel = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, 1.7)]));
  for (const sz of [1, -1]) { const m = new THREE.Mesh(giebel, gm); m.position.set(0, h, sz * (d / 2 + .01)); if (sz < 0) m.rotation.y = Math.PI; g.add(m); }
  if (rnd() < .7) box(g, .45, 1.4, .45, stein('#7a746a', [1, 2]), w * .25, h + 1.3, -d * .2);
  box(g, .9, 1.5, .08, holz('#5a3a22', [1, 1]), -w * .2, .75, d / 2 + .02, { cast: false });
  return g;
}
function baum(par, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); par.add(g);
  zyl(g, .16, .26, 2.2, std({ color: '#5a3e26' }), 0, 1.1, 0, null, 7);
  const farben = ['#3f7a34', '#4a8a3a', '#2f6a30', '#5a9a40'];
  for (let i = 0; i < 5; i++) { const m = kugel(g, R(.8, 1.2), std({ color: farben[i % 4], flatShading: true, roughness: .9 }), R(-.6, .6), R(2.3, 3.4), R(-.6, .6), 1, R(.8, 1), 1, 1); m.rotation.set(rnd(), rnd(), rnd()); }
  return g;
}
function rundzelt(par, x, z, a, b, s = 1, wp) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); par.add(g);
  const tm = std({ map: streifenTex(a, b, 12), roughness: .95, side: THREE.DoubleSide });
  const wand = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 2, 24, 1, true), tm); wand.position.y = 1; wand.castShadow = wand.receiveShadow = true; g.add(wand);
  const dach = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.8, 24, 1, true), tm); dach.position.y = 2.9; dach.castShadow = true; g.add(dach);
  // Zacken-Saum
  const zack = ctex(512, 64, (q, w, h) => { for (let i = 0; i < 16; i++) { q.fillStyle = i % 2 ? b : a; q.beginPath(); q.moveTo(i * 32, 0); q.lineTo(i * 32 + 32, 0); q.lineTo(i * 32 + 16, h); q.closePath(); q.fill(); } });
  const saum = new THREE.Mesh(new THREE.CylinderGeometry(2.12, 2.12, .4, 24, 1, true), std({ map: zack, transparent: true, alphaTest: .5, side: THREE.DoubleSide })); saum.position.y = 1.85; g.add(saum);
  zyl(g, .04, .04, 1.2, std({ color: '#5a3e26' }), 0, 4.2, 0, null, 6);
  const f = fahne(g, 0, 4.5, 0, .9, .5, wp || WAPPEN[Math.floor(rnd() * WAPPEN.length)], true);
  box(g, 1, 1.7, .05, std({ color: '#1b1720' }), 0, .85, 1.79, { cast: false });
  return g;
}
function fahne(par, x, y, z, w, h, wp, wimpel = false) {
  const geo = new THREE.PlaneGeometry(w, h, 12, 6); geo.translate(w / 2, -h / 2, 0);
  const tex = wimpel ? ctex(256, 128, (q, W, Hh) => { q.save(); q.beginPath(); q.moveTo(0, 0); q.lineTo(W, Hh * .5); q.lineTo(0, Hh); q.closePath(); q.clip(); wappenMalen(q, 0, 0, W, Hh, { ...wp, tier: null }); q.restore(); }) : fahneTex(wp);
  const m = new THREE.Mesh(geo, std({ map: tex, transparent: true, alphaTest: .5, side: THREE.DoubleSide, roughness: .9 }));
  m.position.set(x, y, z); m.castShadow = true; par.add(m);
  m.userData = { basis: Float32Array.from(geo.attributes.position.array), w, ph: rnd() * 6 }; H.banner.push(m); return m;
}
function bannerMast(par, x, z, hgt, wp, ry = 0) {
  zyl(par, .06, .08, hgt, std({ color: '#4a3220' }), x, hgt / 2, z, null, 8);
  kugel(par, .1, std({ color: '#d8b040', metalness: .7, roughness: .3 }), x, hgt + .05, z);
  const f = fahne(par, x, hgt - .1, z, 1.1, 1.9, wp); f.rotation.y = ry; return f;
}
function schildForm() { const s = new THREE.Shape(); s.moveTo(-.5, .6); s.lineTo(.5, .6); s.lineTo(.5, .15); s.quadraticCurveTo(.48, -.45, 0, -.75); s.quadraticCurveTo(-.48, -.45, -.5, .15); s.closePath(); return s; }
const SCHILD_GEO = (() => { const g = new THREE.ShapeGeometry(schildForm(), 16); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + .5), (p.getY(i) + .75) / 1.35); return g; })();
const SCHILD_RAND = new THREE.ExtrudeGeometry(schildForm(), { depth: .05, bevelEnabled: true, bevelThickness: .02, bevelSize: .04, bevelSegments: 2 });
const schildTexCache = new Map();
function schildTex(wp) { const k = JSON.stringify(wp); if (!schildTexCache.has(k)) schildTexCache.set(k, ctex(256, 346, (q, w, h) => { wappenMalen(q, 0, 0, w, h, wp); for (let i = 0; i < 1500; i++) { q.fillStyle = `rgba(0,0,0,${rnd() * .08})`; q.fillRect(rnd() * w, rnd() * h, 2, 2); } q.strokeStyle = 'rgba(0,0,0,.25)'; q.lineWidth = 3; for (let i = 0; i < 4; i++) { q.beginPath(); const x = rnd() * w, y = rnd() * h; q.moveTo(x, y); q.lineTo(x + R(-30, 30), y + R(-20, 20)); q.stroke(); } })); return schildTexCache.get(k); }
export function schild3d(par, wp, x, y, z, ry = 0, s = 1, rz = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(0, ry, rz); g.scale.setScalar(s); par.add(g);
  const rand = new THREE.Mesh(SCHILD_RAND, std({ color: '#b08a3a', metalness: .6, roughness: .4 })); rand.position.z = -.06; rand.castShadow = true; g.add(rand);
  const f = new THREE.Mesh(SCHILD_GEO, std({ map: schildTex(wp), roughness: .6 })); f.position.z = .015; f.receiveShadow = true; g.add(f);
  return g;
}
function zaun(par, x0, z0, x1, z1, mat, schilde = 0) {
  const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 2), ry = -Math.atan2(z1 - z0, x1 - x0);
  for (let i = 0; i <= n; i++) { const k = i / n; zyl(par, .07, .08, 1.3, mat, x0 + (x1 - x0) * k, .65, z0 + (z1 - z0) * k, null, 6); }
  for (const y of [.55, 1.1]) box(par, L, .1, .08, mat, (x0 + x1) / 2, y, (z0 + z1) / 2, { ry });
  for (let i = 0; i < schilde; i++) { const k = (i + .5) / schilde; schild3d(par, WAPPEN[(i * 3 + Math.floor(x0)) % WAPPEN.length & 7], x0 + (x1 - x0) * k, .95, z0 + (z1 - z0) * k, ry + Math.PI / 2 * 0, .55); }
}
function stoffBahn(par, x, y, z, w, h, a, b, ry = 0) {   // gezackter Behang an der Tribüne
  const t = ctex(512, 128, (q, W, Hh) => { for (let i = 0; i < 8; i++) { q.fillStyle = i % 2 ? b : a; q.beginPath(); q.moveTo(i * 64, 0); q.lineTo(i * 64 + 64, 0); q.lineTo(i * 64 + 64, Hh * .7); q.lineTo(i * 64 + 32, Hh); q.lineTo(i * 64, Hh * .7); q.closePath(); q.fill(); } });
  t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 4, 1);
  const m = plane(par, w, h, std({ map: t, transparent: true, alphaTest: .5, side: THREE.DoubleSide }), x, y, z, 0, ry); m.castShadow = true; return m;
}

// ---------- Zuschauer-Sprites
const CROWD_TEX = [];
function crowdTexturen() {
  const tmp = document.createElement('canvas'); tmp.width = CW; tmp.height = CH; const tg = tmp.getContext('2d');
  const kleider = ['#a8402a', '#3a5a8a', '#6a7a3a', '#8a6a3a', '#5a3a6a', '#c88a2a', '#2a6a6a', '#8a2a3a', '#4a4a52', '#b8a888'];
  const haare = ['#2a1a12', '#6a4a2a', '#c8a050', '#8a3a1a', '#3a2418', '#d8d4cc'];
  for (let v = 0; v < 12; v++) {
    const typ = v % 3 === 1 ? 'dame' : 'bauer', paar = [];
    for (let pose = 0; pose < 2; pose++) {
      tg.clearRect(0, 0, CW, CH);
      const arme = pose ? { armV: [2.7 + (v % 3) * .1, -.4], armH: [2.6, -.3], handV: 'fuenf', handH: 'fuenf', mund: { art: 'o', auf: .6 } } : { armV: [.4, -.6], armH: [.35, -.4], mund: { smile: .4 } };
      figur(tg, { typ, t: v, farbe: kleider[v % kleider.length], aermel: kleider[(v + 3) % kleider.length], haar: haare[v % haare.length], hut: v % 4 === 0 ? 'kappe' : undefined, variante: v, ...arme, blink: 0 });
      const c = document.createElement('canvas'); c.width = 240; c.height = 384; c.getContext('2d').drawImage(tmp, 0, 0, 240, 384);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; paar.push(new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: .3, side: THREE.DoubleSide, toneMapped: false, color: new THREE.Color(.82, .8, .78) }));
    }
    CROWD_TEX.push(paar);
  }
}
const CROWD_GEO = (() => { const g = new THREE.PlaneGeometry(1.05, 1.68); g.translate(0, .84, 0); return g; })();
function crowdReihe(par, x0, x1, y, z, ry, dichte = .62) {
  for (let x = x0; x <= x1; x += dichte * R(.85, 1.15)) {
    const v = Math.floor(rnd() * CROWD_TEX.length), m = new THREE.Mesh(CROWD_GEO, CROWD_TEX[v][0]);
    const s = R(.88, 1.05); m.scale.setScalar(s); m.position.set(x, y, z + R(-.08, .08)); m.rotation.y = ry; par.add(m);
    m.userData = { v, y, ph: rnd() * 10, rate: R(5, 9) }; H.crowd.push(m);
  }
}
function tribuene(par, x, z, ry, len, a, b) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; par.add(g);
  const hm = holz('#8a6440', [len / 3, 1]), hd = holz('#5a3e26', [1, 1]);
  for (let i = 0; i < 4; i++) { box(g, len, .5, 1.2, hm, 0, .25 + i * .55, -i * 1.2 - .6); box(g, len, .12, .5, hm, 0, .5 + i * .55 + .3, -i * 1.2 - .95); }
  box(g, len, 2.5, .2, hd, 0, 1.25, -4.9);
  for (let k = 0; k <= len / 3; k++) { const px = -len / 2 + k * 3; zyl(g, .1, .12, 5.2, hd, px, 2.6, -.05, null, 8); zyl(g, .1, .12, 6.4, hd, px, 3.2, -4.9, null, 8); }
  // Dach (gestreifte Plane)
  const dt = streifenTex(a, b, 16); dt.wrapS = THREE.RepeatWrapping; dt.repeat.set(len / 8, 1);
  const dach = plane(g, len + .6, 5.6, std({ map: dt, side: THREE.DoubleSide, roughness: .95 }), 0, 5.75, -2.5, -Math.PI / 2 + .2); dach.castShadow = true;
  stoffBahn(g, 0, 5.05, .3, len + .6, .9, a, b);
  // Behang vorne mit Wappen
  stoffBahn(g, 0, .55, .62, len, 1.1, b, a);
  for (let k = 0; k < len / 2.4; k++) schild3d(g, WAPPEN[(k + Math.floor(x)) % WAPPEN.length], -len / 2 + 1.2 + k * 2.4, .65, .66, 0, .6);
  // Zuschauer
  for (let i = 0; i < 4; i++) crowdReihe(g, -len / 2 + .5, len / 2 - .5, .5 + i * .55, -i * 1.2 - .7, 0);
  // Fahnen auf dem Dach
  for (let k = 0; k <= len / 6; k++) bannerMast(g, -len / 2 + k * 6, -.05, 7.6, WAPPEN[(k * 2 + 1) % WAPPEN.length]);
  return g;
}
function turm(par, x, z, r, h, wand, dachM) {
  zyl(par, r, r * 1.05, h, wand, x, h / 2, z, null, 16);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; box(par, r * .45, .6, .4, wand, x + Math.cos(a) * r * .95, h + .3, z + Math.sin(a) * r * .95, { ry: -a }); }
  const d = new THREE.Mesh(new THREE.ConeGeometry(r * 1.2, r * 2.2, 16), dachM); d.position.set(x, h + r * 1.1 + .2, z); d.castShadow = true; par.add(d);
}
function burg(par, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); par.add(g);
  kugel(g, 30, std({ color: '#5f8a3a', flatShading: true }), 0, -18, 0, 1.4, .9, 1.1, 2);
  const w = stein('#b8ac98', [4, 2]), dm = std({ color: '#3a4a7a', roughness: .7 });
  const y0 = 8.5; const gg = new THREE.Group(); gg.position.y = y0; g.add(gg);
  for (const [ax, az, bx, bz] of [[-12, -8, 12, -8], [12, -8, 12, 8], [12, 8, -12, 8], [-12, 8, -12, -8]]) {
    const L = Math.hypot(bx - ax, bz - az), ry = -Math.atan2(bz - az, bx - ax); box(gg, L, 6, 1.6, w, (ax + bx) / 2, 3, (az + bz) / 2, { ry });
    for (let i = 0; i < L / 1.6; i++) { const k = (i + .5) / (L / 1.6); box(gg, .8, .8, 1.7, w, ax + (bx - ax) * k, 6.4, az + (bz - az) * k, { ry }); }
  }
  for (const [tx, tz] of [[-12, -8], [12, -8], [12, 8], [-12, 8]]) turm(gg, tx, tz, 2.2, 9, w, dm);
  box(gg, 8, 14, 8, w, 0, 7, -1); for (const [tx, tz] of [[-4, -5], [4, -5], [4, 3], [-4, 3]]) turm(gg, tx, tz, 1.3, 16, w, dm);
  box(gg, 3, 3.6, .3, std({ color: '#2a2018' }), 0, 1.8, 8.85, { cast: false });
  for (const [fx, fz, wp] of [[0, -1, WILL], [-12, 8, WAPPEN[0]], [12, 8, WAPPEN[1]]]) { zyl(gg, .1, .1, 4, std({ color: '#4a3220' }), fx, fz === -1 ? 16 : 13, fz, null, 6); fahne(gg, fx, fz === -1 ? 17.8 : 14.8, fz, 2.6, 1.6, wp, true); }
  return g;
}

// ---------- Schmiede-Teile
function amboss(par, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); par.add(g);
  zyl(g, .36, .42, .38, holz('#6a4a2e', [1, 1]), 0, .19, 0, null, 14);
  const ei = std({ color: '#3a3c42', metalness: .85, roughness: .38 });
  box(g, .34, .1, .26, ei, 0, .43, 0); box(g, .2, .12, .18, ei, 0, .53, 0);
  rbox(g, .62, .12, .26, .02, ei, -.04, .64, 0);
  const horn = new THREE.Mesh(new THREE.ConeGeometry(.12, .4, 12), ei); horn.rotation.z = -Math.PI / 2; horn.position.set(.46, .64, 0); horn.scale.set(1, 1, .9); horn.castShadow = true; g.add(horn);
  H.ambossTop = V3(x, .7, z);
  return g;
}
function glutPartikel(par, x, y, z, n, farbe = '#ffb050') {
  const c = document.createElement('canvas'); c.width = c.height = 32; const q = c.getContext('2d'); const gr = q.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(.3, 'rgba(255,170,60,.9)'); gr.addColorStop(1, 'rgba(255,100,20,0)'); q.fillStyle = gr; q.fillRect(0, 0, 32, 32);
  const mat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, color: farbe });
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(mat); s.userData = { x, y, z, ph: rnd(), dx: R(-.5, .5), dz: R(-.4, .4), sp: R(.25, .6) }; s.scale.setScalar(.06); par.add(s); H.glut.push(s); }
}
function fackel(par, x, y, z, licht = true) {
  zyl(par, .04, .03, .5, std({ color: '#4a3220' }), x, y, z, null, 6);
  zyl(par, .07, .05, .12, std({ color: '#3a3a40', metalness: .7 }), x, y + .28, z, null, 8);
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const q = c.getContext('2d'); const gr = q.createRadialGradient(32, 90, 2, 32, 80, 60); gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(.25, 'rgba(255,190,80,.95)'); gr.addColorStop(.6, 'rgba(255,90,20,.5)'); gr.addColorStop(1, 'rgba(255,60,0,0)'); q.fillStyle = gr; q.beginPath(); q.ellipse(32, 80, 26, 48, 0, 0, 7); q.fill();
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  sp.position.set(x, y + .5, z); sp.scale.set(.35, .7, 1); par.add(sp);
  let L = null; if (licht) { L = new THREE.PointLight('#ff9a40', 4, 9, 1.6); L.position.set(x, y + .6, z); par.add(L); }
  H.fackeln.push({ sp, L, ph: rnd() * 10, base: 4 });
}

// ---------- Heer (Ritter-Sprites für die Massenschlacht)
function heerTexturen() {
  const tmp = document.createElement('canvas'); tmp.width = CW; tmp.height = CH; const tg = tmp.getContext('2d'); const out = [];
  for (let v = 0; v < 10; v++) { const paar = [];
    for (let pose = 0; pose < 2; pose++) { tg.clearRect(0, 0, CW, CH);
      figur(tg, { typ: 'ritter', t: v, wappen: WAPPEN[v % WAPPEN.length], helm: v % 3 ? 'topf' : 'nasal', kette: true, helmFarbe: ['#2a4a9a', '#e8e0d0', '#c4142a', '#e8c040'][v % 4], haar: '#3a2418', flip: v % 2 === 1, armV: pose ? [2.9, -.6] : [1.4, -.2], itemV: 'schwert', armH: [1.1, -1.2], itemH: 'wschild', mund: { art: 'o', auf: .5 }, augen: 'boese', blink: 0 });
      const c = document.createElement('canvas'); c.width = 200; c.height = 320; c.getContext('2d').drawImage(tmp, 0, 0, 200, 320);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; paar.push(new THREE.SpriteMaterial({ map: tx, alphaTest: .3, toneMapped: false, color: new THREE.Color(.95, .93, .9) })); }
    out.push(paar); }
  return out;
}
function heer(scene, gebiete) {
  const tex = heerTexturen(); const grp = new THREE.Group(); grp.visible = false; scene.add(grp); H.heerGruppe = grp;
  for (const [cx, cz, n, r] of gebiete) for (let i = 0; i < n; i++) {
    const v = Math.floor(rnd() * tex.length), s = new THREE.Sprite(tex[v][0]); s.center.set(.5, .03);
    const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * r; s.position.set(cx + Math.cos(a) * rr, 0, cz + Math.sin(a) * rr * .7); const k = R(1.0, 1.15); s.scale.set(1.12 * k, 1.8 * k, 1);
    s.userData = { v, tex, ph: rnd() * 10, rate: R(6, 10), x: s.position.x }; grp.add(s); H.heer.push(s);
  }
}

// ---------- Welt bauen
export function welt(scene) {
  crowdTexturen();
  // ================= TURNIERPLATZ
  const ar = new THREE.Group(); ar.position.copy(ARENA); scene.add(ar);
  plane(ar, 600, 600, std({ map: grasTex, roughness: 1 }), 0, 0, 0);
  const listen = plane(ar, 36, 22, std({ map: erdeTex, roughness: 1, transparent: false }), 0, .01, 0);
  // weiche Ränder: zweite Erdschicht, größer, leicht transparent
  const fade = ctex(256, 256, (q, w, h) => { const gr = q.createRadialGradient(w / 2, h / 2, w * .25, w / 2, h / 2, w * .5); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, h); });
  plane(ar, 52, 34, std({ map: erdeTex, alphaMap: fade, transparent: true, depthWrite: false, roughness: 1 }), 0, .005, 0);
  const zm = holz('#7a5636', [1, 1]);
  zaun(ar, -17, -10, 17, -10, zm); zaun(ar, -17, 10, -6, 10, zm, 3); zaun(ar, 6, 10, 17, 10, zm, 3); zaun(ar, -17, -10, -17, 10, zm); zaun(ar, 17, -10, 17, 10, zm);
  tribuene(ar, 0, -11.2, 0, 30, '#b3182a', '#f0e4c8');
  tribuene(ar, -18.5, 0, Math.PI / 2, 18, '#2a4a9a', '#f0e4c8');
  // Königsloge
  const lg = new THREE.Group(); lg.position.set(0, 0, -11.2); ar.add(lg);
  const lt = streifenTex('#5a2a7a', '#e8c040', 10); const lo = new THREE.Mesh(new THREE.ConeGeometry(3.4, 2.2, 4, 1, true), std({ map: lt, side: THREE.DoubleSide })); lo.position.set(0, 7.4, -2.4); lo.rotation.y = Math.PI / 4; lo.castShadow = true; lg.add(lo);
  fahne(lg, 0, 10.4, -2.4, 2.2, 1.2, WILL, true); zyl(lg, .06, .06, 2, std({ color: '#4a3220' }), 0, 9.6, -2.4, null, 6);
  // Fahnenmasten am Platz
  for (let i = 0; i < 6; i++) bannerMast(ar, -15 + i * 6, 11.5, 5.5, WAPPEN[(i + 4) % WAPPEN.length]);
  for (const z of [-6, 0, 6]) bannerMast(ar, 18.5, z, 5.5, WAPPEN[(z / 6 + 7) % WAPPEN.length | 0]);
  // Zelte rechts
  const zf = [['#b3182a', '#f4efe2'], ['#2a4a9a', '#f0c840'], ['#1f6a4a', '#f4efe2'], ['#e8b830', '#2f7a3a'], ['#5a2a7a', '#f4efe2'], ['#e07a1a', '#f4efe2']];
  [[23, -6], [27, 1], [22.5, 6], [29, -9], [31, 8], [26, 14], [21, 18]].forEach(([x, z], i) => rundzelt(ar, x, z, zf[i % zf.length][0], zf[i % zf.length][1], R(.9, 1.15)));
  // Waffenständer, Fässer, Heu
  const hb = std({ map: strohTex, roughness: 1 });
  for (const [x, z] of [[14, 12.5], [-14, 12.5], [19.5, 11]]) { const m = zyl(ar, .55, .55, 1.2, hb, x, .55, z, [Math.PI / 2, 0, rnd()], 14); }
  for (let i = 0; i < 4; i++) schild3d(ar, WAPPEN[i + 2], 20.2, .8, -2 + i * 1.3, Math.PI / 2 + .3, .7, .08);
  // Dorf (links) + Felder
  const hausPos = [[-34, -4, .3], [-40, 4, -.2], [-33, 10, 1.6], [-46, -8, .1], [-48, 10, .5], [-41, 18, -.4], [-55, 2, .2], [-52, -16, 1.2], [-36, -18, .8], [-60, 14, -.3], [-44, 26, .2], [-30, 22, -1.3], [-58, -6, .9], [-66, 6, .4]];
  hausPos.forEach(([x, z, r], i) => haus(ar, x, z, r, R(.9, 1.1), i % 3 === 0 ? 'ziegel' : 'stroh'));
  // Kirchturm
  box(ar, 4, 9, 4, stein('#c8bca4', [2, 4]), -50, 4.5, -26); { const d = new THREE.Mesh(new THREE.ConeGeometry(3.2, 6, 4), std({ color: '#5a3a2a' })); d.position.set(-50, 12, -26); d.rotation.y = Math.PI / 4; d.castShadow = true; ar.add(d); }
  // Felder
  for (const [x, z, w, d, c] of [[-80, -30, 30, 18, '#c8a848'], [-80, 0, 26, 20, '#8aa848'], [-30, 45, 40, 14, '#b89838'], [40, 40, 30, 20, '#a8b048'], [50, -30, 30, 26, '#c8b058']]) {
    const ft = ctex(256, 256, (q, w2, h2) => { rauschen(q, w2, h2, c, .16, 4000); for (let i = 0; i < 16; i++) { q.fillStyle = 'rgba(80,60,20,.25)'; q.fillRect(0, i * 16, w2, 4); } }, [2, 2]);
    plane(ar, w, d, std({ map: ft, roughness: 1 }), x, .02, z);
  }
  // Bäume
  for (let i = 0; i < 70; i++) { let x, z; do { x = R(-110, 110); z = R(-90, 60); } while ((Math.abs(x) < 34 && z > -24 && z < 24) || (x < -26 && x > -70 && z > -30 && z < 32 && rnd() < .7)); baum(ar, x, z, R(.9, 1.5)); }
  for (const [x, z] of [[-28, 2], [-38, -12], [-44, 14], [-31, 15], [-52, 20], [-62, -2]]) baum(ar, x, z, R(1, 1.3));
  // Hügel + Burg
  for (const [x, z, s] of [[-80, -140, 50], [40, -160, 70], [160, -120, 60], [-180, -60, 60]]) kugel(ar, s, std({ color: '#6a8a48', flatShading: true }), x, -s * .72, z, 1.6, 1, 1, 2);
  burg(ar, 34, -95, 1.1);
  H.burgPos = V3(34, 18, -95);
  heer(scene, [[-14, 30, 26, 4], [-24, 30, 24, 4], [-30, 24, 18, 3.5], [-20, 14, 16, 3], [-42, 20, 22, 4], [-48, 4, 16, 3.5], [-8, 32, 18, 3.5], [-36, 30, 18, 3.5], [-26, 17, 20, 3.5], [-34, 13, 16, 3], [-17, 22, 12, 2.5]]);
  // Staub-Sprites (Pool)
  const sc = document.createElement('canvas'); sc.width = sc.height = 64; const sq = sc.getContext('2d'); const sg = sq.createRadialGradient(32, 32, 0, 32, 32, 32); sg.addColorStop(0, 'rgba(225,205,170,.85)'); sg.addColorStop(.5, 'rgba(210,185,150,.4)'); sg.addColorStop(1, 'rgba(200,180,140,0)'); sq.fillStyle = sg; sq.fillRect(0, 0, 64, 64);
  const stTex = new THREE.CanvasTexture(sc);
  for (let i = 0; i < 60; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: stTex, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scene.add(s); H.staub.push(s); }

  // ================= SCHMIEDE
  const sm = new THREE.Group(); sm.position.copy(SCHMIEDE); scene.add(sm);
  const boden = std({ map: ctex(512, 512, (q, w, h) => { rauschen(q, w, h, '#4a3c30', .14, 9000); for (let i = 0; i < 60; i++) { q.fillStyle = `rgba(${rnd() < .5 ? '20,15,10' : '120,100,80'},.25)`; q.beginPath(); q.ellipse(rnd() * w, rnd() * h, R(6, 26), R(4, 14), rnd() * 3, 0, 7); q.fill(); } }, [3, 3]), roughness: 1 });
  plane(sm, 12, 10, boden, 0, .012, 0);
  const sw = stein('#7a6a5a', [3, 1.5]);
  box(sm, 12, 4.4, .3, sw, 0, 2.2, -4.2); box(sm, .3, 4.4, 10, sw, -5.5, 2.2, 0); box(sm, .3, 4.4, 10, sw, 5.5, 2.2, 0); box(sm, 12, 4.4, .3, sw, 0, 2.2, 5.2);
  box(sm, 12, .2, 10, holz('#3a2a1e', [3, 3]), 0, 4.4, 0, { cast: false });
  const bm = holz('#4a3220', [2, 1]);
  for (const z of [-3, -.5, 2, 4.5]) box(sm, 11.4, .3, .3, bm, 0, 3.9, z);
  for (const [x, z] of [[-3.5, 2], [3.5, 2]]) box(sm, .3, 3.9, .3, bm, x, 1.95, z);
  // Esse
  const ew = stein('#6a5e52', [1.5, 1]);
  box(sm, 2.4, 1.0, 1.4, ew, -2.4, .5, -3.3);
  const glutM = basic({ map: ctex(256, 128, (q, w, h) => { q.fillStyle = '#3a0a00'; q.fillRect(0, 0, w, h); for (let i = 0; i < 140; i++) { const gr = q.createRadialGradient(0, 0, 0, 0, 0, 16); const x = rnd() * w, y = rnd() * h; q.save(); q.translate(x, y); gr.addColorStop(0, rnd() < .4 ? '#fff0a0' : '#ff8a20'); gr.addColorStop(1, 'rgba(160,30,0,0)'); q.fillStyle = gr; q.fillRect(-16, -16, 32, 32); q.restore(); } }), color: new THREE.Color(2.2, 1.6, 1.2) });
  H.glutPlatte = plane(sm, 1.6, .8, glutM, -2.4, 1.02, -3.3);
  const haube = new THREE.Mesh(new THREE.CylinderGeometry(.5, 1.6, 1.4, 4, 1, true), std({ map: steinTex('#5a5048', [1, 1]), side: THREE.DoubleSide })); haube.position.set(-2.4, 2.6, -3.4); haube.rotation.y = Math.PI / 4; haube.castShadow = true; sm.add(haube);
  box(sm, .9, 1.2, .9, ew, -2.4, 3.8, -3.6);
  H.esseLicht = new THREE.PointLight('#ff7a2a', 14, 10, 1.4); H.esseLicht.position.set(-2.4, 1.5, -2.7); H.esseLicht.castShadow = false; sm.add(H.esseLicht);
  glutPartikel(sm, -2.4, 1.05, -3.3, 26);
  // Blasebalg
  { const b = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 10), std({ color: '#6a3a22', roughness: .8 })); b.scale.set(1, .35, .7); b.position.set(-4.1, 1.0, -3.0); b.castShadow = true; sm.add(b); box(sm, .1, .1, .7, bm, -3.6, 1.0, -3.0, { ry: Math.PI / 2 }); }
  // Amboss in der Mitte
  amboss(sm, 0, 0); H.ambossTop.add(SCHMIEDE);
  // Wasserbottich, Fässer
  zyl(sm, .5, .45, .6, holz('#5a3e26', [2, 1]), -1.1, .3, -2.4, null, 16); plane(sm, .9, .9, std({ color: '#2a3a44', roughness: .1, metalness: .4 }), -1.1, .55, -2.4);
  for (const [x, z] of [[4.4, -3.3], [4.8, -2.4], [4.3, 3.8]]) { const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(new THREE.Vector2(.34 + Math.sin(u * Math.PI) * .07, u * .95)); } const f = new THREE.Mesh(new THREE.LatheGeometry(pts, 16), holz('#6a4a2e', [2, 1])); f.position.set(x, 0, z); f.castShadow = true; sm.add(f); for (const y of [.15, .8]) zyl(sm, .37, .37, .04, std({ color: '#3a3a40', metalness: .6 }), x, y, z, null, 16); }
  // Werkzeugwand (rechts hinten) + Schilde (linke Wand)
  const wz = holz('#5a3e26', [1, 1]); box(sm, 3, 1.6, .08, wz, 2.4, 2.2, -4.0);
  const ei = std({ color: '#4a4c52', metalness: .8, roughness: .4 });
  for (let i = 0; i < 5; i++) { const x = 1.2 + i * .6; box(sm, .05, .7, .05, holz('#7a5a3a', [1, 1]), x, 2.1, -3.92); box(sm, .22, .12, .12, ei, x, 2.48, -3.92); }
  for (let i = 0; i < 3; i++) { const x = 1.5 + i * .9; box(sm, .04, .8, .03, ei, x - .05, 1.7, -3.9, { rz: .1 }); box(sm, .04, .8, .03, ei, x + .05, 1.7, -3.9, { rz: -.1 }); }
  [WAPPEN[0], WAPPEN[1], WAPPEN[2], WAPPEN[6]].forEach((wp, i) => schild3d(sm, wp, -5.33, 2.4, -2.4 + i * 1.5, Math.PI / 2, .8));
  // Schwertständer
  for (let i = 0; i < 4; i++) { const x = 3.6 + i * .35; box(sm, .05, 1.1, .02, std({ color: '#c8ccd4', metalness: .9, roughness: .25 }), x, .9, 1.2, { rz: .05 }); box(sm, .26, .04, .05, std({ color: '#8a6a2a', metalness: .6 }), x, 1.45, 1.2); }
  box(sm, 1.6, .1, .3, wz, 4.1, .4, 1.2);
  // Fenster mit Lichtstrahl
  plane(sm, 1.2, 1.4, basic({ color: new THREE.Color(1.6, 1.5, 1.2) }), 5.33, 2.8, -1, 0, -Math.PI / 2);
  { const st = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 5), new THREE.MeshBasicMaterial({ color: '#ffe6b0', transparent: true, opacity: .08, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); st.position.set(3.6, 1.6, -1); st.rotation.set(0, -Math.PI / 2, .8); sm.add(st); }
  H.fensterLicht = new THREE.SpotLight('#ffe0b0', 30, 16, .6, .6, 1.2); H.fensterLicht.position.set(6.5, 3.6, -1); H.fensterLicht.target.position.set(0, 0, 0); H.fensterLicht.castShadow = true; sm.add(H.fensterLicht, H.fensterLicht.target);
  fackel(sm, 5.2, 2.2, 3.4, true);
  H.fill = new THREE.PointLight('#ffd8b0', 9, 9, 1.3); H.fill.position.set(.6, 2.4, 3.0); sm.add(H.fill);
  H.ambossLicht = new THREE.PointLight('#ffb070', 0, 3, 1.5); H.ambossLicht.position.set(0, 1.0, .5); sm.add(H.ambossLicht);

  // ================= GROSSE HALLE
  const ha = new THREE.Group(); ha.position.copy(HALLE); scene.add(ha);
  const fliese = std({ map: ctex(512, 512, (q, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { q.fillStyle = (r + c) % 2 ? '#8a7a66' : '#a8987e'; q.fillRect(c * 64, r * 64, 64, 64); for (let k = 0; k < 40; k++) { q.fillStyle = `rgba(0,0,0,${rnd() * .1})`; q.fillRect(c * 64 + rnd() * 64, r * 64 + rnd() * 64, 3, 3); } } q.strokeStyle = 'rgba(40,30,20,.5)'; q.lineWidth = 3; for (let i = 0; i <= 8; i++) { q.beginPath(); q.moveTo(i * 64, 0); q.lineTo(i * 64, h); q.moveTo(0, i * 64); q.lineTo(w, i * 64); q.stroke(); } }, [5, 14]), roughness: .7 });
  plane(ha, 14, 36, fliese, 0, .012, -6);
  const hw = stein('#a89880', [6, 3]);
  box(ha, .4, 9, 36, hw, -7, 4.5, -6); box(ha, .4, 9, 36, hw, 7, 4.5, -6); box(ha, 14, 9, .4, hw, 0, 4.5, -24); box(ha, 14, 9, .4, hw, 0, 4.5, 12);
  box(ha, 14, .3, 36, holz('#3a2a1e', [4, 8]), 0, 9, -6, { cast: false });
  for (let z = 10; z > -22; z -= 4) box(ha, 14, .5, .5, holz('#4a3220', [3, 1]), 0, 8.4, z);
  const tep = std({ map: ctex(128, 512, (q, w, h) => { q.fillStyle = '#9a1a24'; q.fillRect(0, 0, w, h); q.fillStyle = '#e8c040'; q.fillRect(6, 0, 8, h); q.fillRect(w - 14, 0, 8, h); for (let i = 0; i < 1500; i++) { q.fillStyle = `rgba(0,0,0,${rnd() * .12})`; q.fillRect(rnd() * w, rnd() * h, 2, 2); } }, [1, 4]), roughness: 1 });
  plane(ha, 2.8, 30, tep, 0, .025, -5);
  for (let z = 8; z > -20; z -= 5) for (const x of [-4, 4]) {
    zyl(ha, .45, .5, 8.4, stein('#b8a890', [2, 4]), x, 4.2, z, null, 16); box(ha, 1.2, .4, 1.2, stein('#9a8a74', [1, 1]), x, .2, z); box(ha, 1.2, .4, 1.2, stein('#9a8a74', [1, 1]), x, 8.2, z);
    const wp = WAPPEN[(Math.abs(z) + (x > 0 ? 3 : 0)) % WAPPEN.length | 0];
    const b = fahne(ha, x + (x < 0 ? -.7 : .7) - .6, 7.6, z - 2.5, 1.2, 3.2, wp); b.rotation.y = 0;
    fackel(ha, x + (x < 0 ? .5 : -.5), 2.6, z + .5, z > -12);
  }
  // Fenster
  for (let z = 6; z > -20; z -= 5) for (const x of [-6.78, 6.78]) { const f = plane(ha, 1.4, 3.4, basic({ color: new THREE.Color(1.4, 1.5, 1.7) }), x, 5.4, z, 0, x < 0 ? Math.PI / 2 : -Math.PI / 2); }
  // Podest + Thron
  box(ha, 10, .4, 4, stein('#9a8a74', [3, 1]), 0, .2, -21.5); box(ha, 8, .4, 3, stein('#9a8a74', [3, 1]), 0, .6, -22);
  const tg = holz('#5a2e1a', [1, 1]), gold = std({ color: '#d8b040', metalness: .8, roughness: .3 });
  box(ha, 1.6, .7, 1.2, tg, 0, 1.15, -22.4); box(ha, 1.6, 2.6, .25, tg, 0, 2.1, -23.0); box(ha, 1.2, .3, .9, std({ color: '#8a1a24' }), 0, 1.55, -22.3);
  for (const x of [-.85, .85]) { box(ha, .2, .9, 1.2, tg, x, 1.5, -22.4); kugel(ha, .14, gold, x, 2.05, -21.85); }
  kugel(ha, .2, gold, 0, 3.5, -23.0);
  fahne(ha, -2.4, 7.4, -23.6, 1.8, 4.4, WAPPEN[7]); fahne(ha, .9, 7.4, -23.6, 1.8, 4.4, WAPPEN[4]);
  H.thronSitz = { y: 1.72, boden: .8 };
  // Lichtstrahlen
  for (let z = 6; z > -20; z -= 5) { const st = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 12), new THREE.MeshBasicMaterial({ color: '#ffeccc', transparent: true, opacity: .035, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); st.position.set(-3.5, 3.2, z); st.rotation.set(0, Math.PI / 2, -.9); ha.add(st); }
  return H;
}

// ---------- Pferd (eigenes Cartoon-Design, Seitenansicht, schaut nach rechts)
// Einheiten: 1000 x 1100, Hufe bei y≈1060
export const PW = 1000, PHH = 1100;
function pl(g, pts, w, col = OL) { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function pf(g, fill, lw = 8) { if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.lineJoin = 'round'; g.stroke(); } }
export function pferdMalen(g, o = {}) {
  const t = o.t || 0, gang = o.gang ?? 0, ph = o.phase ?? t * 9, fell = o.fell || '#8a5530', mahne = o.mahne || '#2a1a14', wp = o.decke;
  const bob = gang > 0 ? Math.sin(ph * 2) * 14 * gang : Math.sin(t * 1.6) * 3;
  g.save(); g.translate(0, 300 + bob);
  const kopfW = (o.kopf ?? 0) + (gang > 0 ? Math.sin(ph * 2 + 1) * .08 * gang : Math.sin(t * 1.1) * .03);
  // Beine: [hüftX, Phasenversatz, nah?]
  const beine = [[650, 0, false], [320, 2.2, false], [690, .7, true], [360, 2.9, true]];
  const bein = ([hx, off, nah]) => {
    const p = ph + off, hy = 470;
    let a1, a2;
    if (gang > 0) { a1 = Math.sin(p) * .55 * gang; a2 = (Math.max(0, Math.cos(p)) * 1.2) * gang * (hx > 500 ? -1 : 1) * -1; }
    else { a1 = (nah ? .04 : -.04); a2 = 0; }
    if (o.steigen) { if (hx > 500) { a1 = -.9 - Math.sin(t * 12 + off) * .3; a2 = 1.4; } }
    const k = [hx + Math.sin(a1) * 150, hy + Math.cos(a1) * 150];
    const f = [k[0] + Math.sin(a1 + a2) * 150, k[1] + Math.cos(a1 + a2) * 150];
    const c = nah ? fell : dunkler(fell, .78);
    pl(g, [[hx, hy - 40], k, f], 60, OL); pl(g, [[hx, hy - 40], k, f], 44, c);
    g.save(); g.translate(f[0], f[1]); g.rotate(a1 + a2); g.beginPath(); g.roundRect(-30, -10, 60, 34, 8); pf(g, '#2a2228', 7); pl(g, [[-26, -16], [26, -16]], 12, nah ? '#f4efe2' : '#c8c0b4'); g.restore();
  };
  for (const b of beine.filter(b => !b[2])) bein(b);
  // Schweif
  const sw = Math.sin(t * 3 + (gang > 0 ? ph : 0)) * .15 + (gang > 0 ? .5 * gang : 0);
  g.save(); g.translate(260, 360); g.rotate(sw); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-90, 60, -70, 250); g.quadraticCurveTo(-30, 220, -10, 260); g.quadraticCurveTo(10, 120, 30, 20); g.closePath(); pf(g, mahne, 8); g.restore();
  // Hals + Kopf
  g.save(); g.translate(660, 360); g.rotate(kopfW);
  g.beginPath(); g.moveTo(-40, 30); g.quadraticCurveTo(10, -120, 90, -200); g.lineTo(180, -150); g.quadraticCurveTo(110, -60, 90, 60); g.closePath(); pf(g, fell, 9);
  // Mähne
  g.beginPath(); g.moveTo(-30, 0); for (let i = 0; i <= 6; i++) { const u = i / 6, x = -30 + u * 120, y = -u * 200; g.quadraticCurveTo(x - 40, y - 10, x - 6, y - 32); } g.lineTo(96, -196); g.quadraticCurveTo(30, -90, -10, 30); g.closePath(); pf(g, mahne, 8);
  // Kopf
  g.save(); g.translate(130, -190); g.rotate(.9);
  g.beginPath(); g.moveTo(-50, -40); g.quadraticCurveTo(30, -70, 150, -40); g.quadraticCurveTo(200, -20, 190, 30); g.quadraticCurveTo(170, 60, 120, 50); g.quadraticCurveTo(40, 60, -40, 50); g.closePath(); pf(g, fell, 9);
  g.beginPath(); g.moveTo(30, -50); g.quadraticCurveTo(100, -46, 170, -24); g.lineTo(168, -8); g.quadraticCurveTo(100, -30, 30, -36); g.closePath(); g.fillStyle = '#f4efe2'; g.fill();
  el2(g, 170, 14, 9, 7, '#2a1a14', 0); // Nüster
  el2(g, 20, -12, 15, 17, '#fff', 6); el2(g, 25, -10, 8, 10, OL, 0); el2(g, 28, -14, 3, 3, '#fff', 0);
  if (o.blink > .5) { g.beginPath(); g.ellipse(20, -12, 17, 19, 0, 0, 7); g.fillStyle = fell; g.fill(); pl(g, [[4, -12], [36, -12]], 6); }
  pl(g, [[150, 40], [180, 30]], 6); // Maul
  // Ohren
  g.beginPath(); g.moveTo(-40, -36); g.lineTo(-70, -100 + Math.sin(t * 2) * 6); g.lineTo(-16, -50); g.closePath(); pf(g, fell, 8);
  // Zaumzeug
  pl(g, [[-20, -48], [-10, 50]], 10, '#3a2214'); pl(g, [[-10, 10], [150, 0]], 10, '#3a2214'); el2(g, 140, 30, 10, 10, null, 6);
  g.restore(); g.restore();
  // Rumpf
  g.beginPath(); g.ellipse(490, 410, 250, 110, 0, 0, 7); pf(g, fell, 10);
  // Schabracke (Decke) in Wappenfarben
  if (wp) {
    g.save(); g.beginPath(); g.moveTo(250, 330); g.quadraticCurveTo(480, 280, 730, 330); g.lineTo(760, 600);
    for (let i = 0; i <= 10; i++) { const x = 760 - i * 53; g.quadraticCurveTo(x - 26, 640, x - 53, 600); }
    g.lineTo(230, 600); g.closePath(); const pfad = new Path2D(); g.clip(); wappenMalen(g, 200, 280, 580, 380, { ...wp, tier: null }); if (wp.tier) { g.save(); g.translate(480, 470); g.scale(1.6, 1.6); g.translate(-480, -470); g.restore(); }
    g.restore();
    g.beginPath(); g.moveTo(250, 330); g.quadraticCurveTo(480, 280, 730, 330); g.lineTo(760, 600);
    for (let i = 0; i <= 10; i++) { const x = 760 - i * 53; g.quadraticCurveTo(x - 26, 640, x - 53, 600); }
    g.lineTo(230, 600); g.closePath(); g.lineWidth = 9; g.strokeStyle = OL; g.lineJoin = 'round'; g.stroke();
    pl(g, [[262, 590], [750, 590]], 8, '#e8c040');
    if (wp.tier) { g.save(); g.translate(500, 440); g.scale(1.3, 1.3); g.translate(-500, -440); g.restore(); }
  }
  // Sattel
  g.beginPath(); g.moveTo(400, 310); g.quadraticCurveTo(460, 340, 540, 312); g.quadraticCurveTo(570, 290, 560, 270); g.lineTo(540, 300); g.quadraticCurveTo(470, 318, 410, 290); g.closePath(); pf(g, '#6a3a1e', 8);
  for (const b of beine.filter(b => b[2])) bein(b);
  g.restore();
  return { sattel: [470, 300 + 300 + bob], zuegel: [760, 300 + 240 + bob] };
}
function el2(g, x, y, rx, ry, fill, lw = 7) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.stroke(); } }
function dunkler(hex, f) { const c = new THREE.Color(hex); c.multiplyScalar(f); return '#' + c.getHexString(); }

// ---------- Animation
export function animWelt(t, o = {}) {
  for (const m of H.banner) { const p = m.geometry.attributes.position.array, b = m.userData.basis, w = m.userData.w; for (let i = 0; i < p.length; i += 3) { const u = b[i] / w; p[i + 2] = Math.sin(b[i] * 3.2 - t * 5 + m.userData.ph + b[i + 1] * .8) * .12 * u + Math.sin(t * 2.1 + m.userData.ph) * .05 * u; } m.geometry.attributes.position.needsUpdate = true; m.geometry.computeVertexNormals(); }
  if (H.heerGruppe) { H.heerGruppe.visible = !!o.heer; if (o.heer) for (const sp of H.heer) { const d = sp.userData, z = Math.sin(t * d.rate + d.ph); sp.material = d.tex[d.v][z > .3 ? 1 : 0]; sp.position.x = d.x + Math.sin(t * 1.3 + d.ph) * .25; sp.position.y = Math.max(0, Math.sin(t * d.rate * .5 + d.ph)) * .06; } }
  const jubel = o.jubel ?? .3;
  for (const m of H.crowd) { const d = m.userData; const z = Math.sin(t * d.rate * .5 + d.ph); const auf = z > 1 - jubel * 1.4; m.material = CROWD_TEX[d.v][auf ? 1 : 0]; m.position.y = d.y + (auf ? Math.abs(Math.sin(t * d.rate + d.ph)) * .12 : 0); }
  for (const s of H.glut) { const d = s.userData, k = (t * d.sp + d.ph) % 1; s.position.set(d.x + d.dx * k + Math.sin(t * 3 + d.ph * 9) * .08, d.y + k * 2.2, d.z + d.dz * k); s.material.opacity = Math.sin(k * Math.PI); s.scale.setScalar(.05 + (1 - k) * .04); }
  for (const f of H.fackeln) { const fl = .85 + .15 * Math.sin(t * 17 + f.ph) * Math.sin(t * 7.3 + f.ph * 2); f.sp.scale.set(.35 * fl, .7 * (.9 + .2 * Math.sin(t * 11 + f.ph)), 1); if (f.L) f.L.intensity = f.base * fl * (o.fackel ?? 1); }
  if (H.ambossLicht) H.ambossLicht.intensity = (o.ambossBlitz ?? 0) * 12;
  if (H.esseLicht) { H.esseLicht.intensity = (11 + Math.sin(t * 13) * 1.5 + Math.sin(t * 5.1) * 2) * (o.esse ?? 1); }
  // Staubwolken: o.staub = [{p:Vector3, t0, n, s}]
  let si = 0;
  for (const st of (o.staub || [])) { const d = t - st.t0; if (d < 0 || d > 1.6) continue; const n = st.n || 6; for (let k = 0; k < n && si < H.staub.length; k++, si++) { const s = H.staub[si], a = k / n * Math.PI * 2 + st.t0; const r = (.3 + d * 1.2) * (st.s || 1); s.visible = true; s.position.set(st.p.x + Math.cos(a) * r, st.p.y + .2 + d * .5 + Math.sin(k * 3) * .1, st.p.z + Math.sin(a) * r * .6); s.scale.setScalar((.6 + d * 1.6) * (st.s || 1)); s.material.opacity = .75 * (1 - d / 1.6); } }
  for (; si < H.staub.length; si++) H.staub[si].visible = false;
}
