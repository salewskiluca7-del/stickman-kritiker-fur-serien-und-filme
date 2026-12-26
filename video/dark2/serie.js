// 3D-Welten "Serien-Empfehlung": Wohnzimmer mit TV, Yi-jaes Zimmer, Leere des Todes, Penthouse, Klassenzimmer, Gasse
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function ctex(w, h, f, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } t.c = c; return t; }
const std = (o) => new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, ...o });
const basic = (o) => new THREE.MeshBasicMaterial({ toneMapped: false, ...o });
function box(par, w, h, d, mat, x, y, z, opt = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (opt.ry) m.rotation.y = opt.ry; m.castShadow = opt.cast ?? true; m.receiveShadow = true; par.add(m); return m; }
function rbox(par, w, h, d, r, mat, x, y, z) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
function zyl(par, r1, r2, h, mat, x, y, z, rot, seg = 20) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
function kugel(par, r, mat, x, y, z, sx = 1, sy = 1, sz = 1) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
function plane(par, w, h, mat, x, y, z, rx = -Math.PI / 2, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; par.add(m); return m; }
const rauschen = (g, w, h, base, amp, n = 4000) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = (rnd() - .5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const WOHN = V3(0, 0, 0), ZIMMER = V3(40, 0, 0), LEERE = V3(80, 0, 0), REICH = V3(120, 0, 0), SCHULE = V3(160, 0, 0), GASSE = V3(200, 0, 0);
export const H = {};

const holz = (base, rep) => std({ map: ctex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(0,0,0,${.05 + rnd() * .08})`; g.fillRect(0, i * 64, w, 2); for (let k = 0; k < 3; k++) g.fillRect(rnd() * w, i * 64, 2, 64); for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(${rnd() < .5 ? '255,255,255' : '0,0,0'},.05)`; g.beginPath(); const y = i * 64 + rnd() * 64; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 4, w * .6, y - 4, w, y + 2); g.stroke(); } } }, rep), roughness: .55 });
const wand = (base, flecken, rep = [3, 2]) => std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, base, .06, 2500); if (flecken) for (let i = 0; i < 6; i++) { const gr = g.createRadialGradient(rnd() * w, rnd() * h, 0, rnd() * w, rnd() * h, 60); gr.addColorStop(0, 'rgba(90,70,40,.18)'); gr.addColorStop(1, 'rgba(90,70,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, rep), roughness: .95 });

// ---------- Hilfsobjekte
function pflanze(par, x, z, s = 1) {
  zyl(par, .16 * s, .12 * s, .3 * s, std({ color: '#b8643a' }), x, .15 * s, z);
  const bl = std({ color: '#3f7a3a', roughness: .7 });
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = .12 * s; const m = kugel(par, .16 * s, bl, x + Math.cos(a) * r, (.45 + rnd() * .35) * s, z + Math.sin(a) * r, .6, 1.3, .25); m.rotation.set(rnd() - .5, a, (rnd() - .5) * .8); }
}
function sanduhr(par, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); par.add(g);
  const rahmen = std({ color: '#1a1418', metalness: .6, roughness: .35 });
  zyl(g, .26, .26, .06, rahmen, 0, .03, 0, null, 24); zyl(g, .26, .26, .06, rahmen, 0, .93, 0, null, 24);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; zyl(g, .02, .02, .9, rahmen, Math.cos(a) * .22, .48, Math.sin(a) * .22, null, 8); }
  const glas = new THREE.MeshStandardMaterial({ color: '#cfd8e8', transparent: true, opacity: .25, roughness: .05, metalness: .2, depthWrite: false });
  zyl(g, .2, .03, .42, glas, 0, .27, 0, [Math.PI, 0, 0], 24); zyl(g, .2, .03, .42, glas, 0, .69, 0, null, 24);
  const sand = std({ color: '#d8a04a', emissive: '#ff8a2a', emissiveIntensity: 0, roughness: .6 });
  const unten = zyl(g, .15, .02, .16, sand, 0, .14, 0, [Math.PI, 0, 0], 20);
  const oben = zyl(g, .15, .03, .22, sand, 0, .6, 0, null, 20);
  g.userData = { sand, unten, oben }; return g;
}

// ---------- TV-Bildschirm (Canvas, wird pro Bild neu gezeichnet)
const tvC = document.createElement('canvas'); tvC.width = 1024; tvC.height = 576; const tv = tvC.getContext('2d');
const tvTex = new THREE.CanvasTexture(tvC); tvTex.colorSpace = THREE.SRGBColorSpace; tvTex.anisotropy = 8;
const KACHELN = [['#2a5a8a', 'OCEAN'], ['#8a3a2a', 'CHEF'], ['#3a6a3a', 'WILD'], ['#6a2a6a', 'ROYAL'], ['#7a6a2a', 'HEIST'], ['#2a6a6a', 'SPACE'], ['#5a2a2a', 'BLOOD'], ['#2a2a6a', 'NIGHT'], ['#6a4a2a', 'WEST'], ['#3a3a3a', 'NOIR'], ['#8a5a2a', 'DESERT'], ['#2a4a2a', 'JUNGLE']];
function titelKarte(g, w, h, t) {   // eigene Titelkarte: schwarz, rote Sanduhr, Titel (schmal, auch im Zoom lesbar)
  g.fillStyle = '#050406'; g.fillRect(0, 0, w, h);
  const gr = g.createRadialGradient(w / 2, h * .4, 10, w / 2, h * .4, h * .7); gr.addColorStop(0, 'rgba(170,20,40,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const s = h / 576;
  g.save(); g.translate(w / 2, h * .26); g.scale(.8, .8);
  g.strokeStyle = '#e8243a'; g.lineWidth = 7 * s; g.beginPath(); g.moveTo(-60 * s, -95 * s); g.lineTo(60 * s, -95 * s); g.lineTo(6 * s, 0); g.lineTo(60 * s, 95 * s); g.lineTo(-60 * s, 95 * s); g.lineTo(-6 * s, 0); g.closePath(); g.stroke();
  const f = (t * .15) % 1; g.fillStyle = '#ff4a5a'; g.beginPath(); g.moveTo(-48 * s * (1 - f), (-82 + f * 70) * s); g.lineTo(48 * s * (1 - f), (-82 + f * 70) * s); g.lineTo(0, -6 * s); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-48 * s * Math.min(1, f + .2), 82 * s); g.lineTo(48 * s * Math.min(1, f + .2), 82 * s); g.lineTo(0, (82 - 60 * (f + .2)) * s); g.closePath(); g.fill(); g.fillRect(-2 * s, 0, 4 * s, 80 * s);
  g.restore();
  const maxW = Math.min(w * .9, h * .78);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f4efe6';
  let fs = h * .17; g.font = `700 ${fs}px Georgia, serif`; const mw = g.measureText("DEATH'S").width; if (mw > maxW) { fs *= maxW / mw; g.font = `700 ${fs}px Georgia, serif`; }
  g.fillText("DEATH'S", w / 2, h * .56); g.fillText('GAME', w / 2, h * .56 + fs * 1.02);
  g.font = `600 ${Math.min(h * .042, maxW / 12)}px Inter`; g.fillStyle = '#e8243a'; g.fillText('12 LIVES · 12 DEATHS', w / 2, h * .93);
}
export function tvZeichnen(modus, t, u = 0, sel = 4) {
  const g = tv, w = 1024, h = 576;
  if (modus === 'aus') { g.fillStyle = '#060608'; g.fillRect(0, 0, w, h); }
  else if (modus === 'menue') {
    g.fillStyle = '#0d1018'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#e8eaf0'; g.font = '800 34px Inter'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('STREAM', 40, 46);
    g.fillStyle = 'rgba(255,255,255,.5)'; g.font = '600 22px Inter'; ['Home', 'Series', 'Movies', 'My List'].forEach((s, i) => g.fillText(s, 230 + i * 120, 48));
    g.fillStyle = 'rgba(255,255,255,.8)'; g.font = '700 26px Inter'; g.fillText('Trending', 40, 120); g.fillText('New for you', 40, 350);
    const sc = u * 420;
    for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) {
      const k = KACHELN[(i + r * 5) % KACHELN.length], x = 40 + i * 210 - sc * (r ? .7 : 1), y = r ? 380 : 150, ww = 190, hh = r ? 150 : 180;
      if (x > w || x + ww < 0) continue;
      const aktiv = r === 0 && i === sel && sel >= 0;
      g.save(); if (aktiv) { g.translate(x + ww / 2, y + hh / 2); g.scale(1.08, 1.08); g.translate(-x - ww / 2, -y - hh / 2); }
      const gg = g.createLinearGradient(x, y, x, y + hh); gg.addColorStop(0, k[0]); gg.addColorStop(1, '#0a0a10'); g.fillStyle = gg; g.beginPath(); g.roundRect(x, y, ww, hh, 12); g.fill();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '800 26px Inter'; g.textAlign = 'center'; g.fillText(k[1], x + ww / 2, y + hh - 30);
      if (aktiv) { g.lineWidth = 6; g.strokeStyle = '#fff'; g.stroke(); }
      g.restore(); g.textAlign = 'left';
    }
  } else if (modus === 'auswahl') {   // gewählte Kachel = Titelkarte, wächst (u 0..1)
    tvZeichnen('menue', t, .45, -1);
    const x0 = 40 + 4 * 210 - .45 * 420, k = 1 - Math.pow(1 - u, 3);
    const x = x0 + (0 - x0) * k, y = 150 * (1 - k), ww = 190 + (w - 190) * k, hh = 180 + (h - 180) * k;
    g.save(); g.beginPath(); g.roundRect(x, y, ww, hh, 12 * (1 - k)); g.clip(); g.translate(x, y); titelKarte(g, ww, hh, t); g.restore();
    if (u < .3) { g.lineWidth = 6; g.strokeStyle = '#fff'; g.beginPath(); g.roundRect(x, y, ww, hh, 12); g.stroke(); }
  } else if (modus === 'titel') titelKarte(g, w, h, t);
  else if (modus === 'folge') {   // läuft: dunkle Szene mit Fortschrittsbalken (Binge)
    titelKarte(g, w, h, t); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, h - 70, w, 70);
    g.fillStyle = '#fff'; g.font = '700 24px Inter'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(`Episode ${1 + Math.floor(u * 7.99)} of 8`, 30, h - 44);
    g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(30, h - 18, w - 60, 6); g.fillStyle = '#e8243a'; g.fillRect(30, h - 18, (w - 60) * ((u * 8) % 1), 6);
  }
  tvTex.needsUpdate = true;
}

// ---------- Fenster-/Hintergrundtexturen
const stadtNacht = (warm) => ctex(1024, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, warm ? '#1a1430' : '#0a1020'); gr.addColorStop(1, warm ? '#4a2a4a' : '#1a2a40'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * .7})`; g.fillRect(rnd() * w, rnd() * h * .4, 2, 2); }
  for (let L = 0; L < 3; L++) for (let x = -20; x < w;) {
    const bw = 40 + rnd() * 90, bh = (.25 + rnd() * .5) * h * (1 - L * .2); const y = h - bh;
    g.fillStyle = ['#141a2a', '#0e1220', '#080a12'][L]; g.fillRect(x, y, bw, bh);
    for (let wy = y + 10; wy < h - 8; wy += 14) for (let wx = x + 6; wx < x + bw - 8; wx += 12) if (rnd() < .4) { g.fillStyle = rnd() < .8 ? `rgba(255,${200 + rnd() * 40 | 0},120,${.5 + rnd() * .5})` : 'rgba(160,200,255,.7)'; g.fillRect(wx, wy, 6, 8); }
    x += bw + rnd() * 10;
  }
});
const regenC = document.createElement('canvas'); regenC.width = 256; regenC.height = 256; const regenTex = new THREE.CanvasTexture(regenC); regenTex.colorSpace = THREE.SRGBColorSpace;
const regenBG = ctex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0c1420'); gr.addColorStop(1, '#1c2a3a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 25; i++) { g.fillStyle = `rgba(255,220,150,${.2 + rnd() * .5})`; g.fillRect(rnd() * w, h * .5 + rnd() * h * .5, 4, 5); } });
function regenZeichnen(t) {
  const g = regenC.getContext('2d'); g.drawImage(regenBG.c, 0, 0);
  g.strokeStyle = 'rgba(180,200,230,.45)'; g.lineWidth = 1.5;
  for (let i = 0; i < 70; i++) { const x = (i * 37.3) % 256, y = ((i * 91.7) % 256 + t * 420) % 280 - 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 18); g.stroke(); }
  for (let i = 0; i < 14; i++) { const x = (i * 53.1) % 256, y = ((i * 71.3) % 256 + t * 30 * (1 + i % 3)) % 256; g.fillStyle = 'rgba(200,220,255,.35)'; g.beginPath(); g.ellipse(x, y, 3, 4, 0, 0, 7); g.fill(); }
  regenTex.needsUpdate = true;
}
const laptopC = document.createElement('canvas'); laptopC.width = 256; laptopC.height = 160;
{ const g = laptopC.getContext('2d'); g.fillStyle = '#e8ecf2'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#3a4a6a'; g.fillRect(0, 0, 256, 22); g.fillStyle = '#fff'; g.font = '700 12px Inter'; g.fillText('Inbox (47)', 8, 15);
  for (let i = 0; i < 5; i++) { g.fillStyle = '#c4142a'; g.font = '800 15px Inter'; g.fillText('REJECTED', 12, 46 + i * 24); g.fillStyle = '#888'; g.fillRect(100, 38 + i * 24, 130, 6); } }

export function welt(scene) {
  // ================= WOHNZIMMER
  const wz = new THREE.Group(); wz.position.copy(WOHN); scene.add(wz);
  plane(wz, 9, 8, holz('#8a5e3c', [3, 3]), 0, 0, .4);
  const wandW = wand('#c9b8a0', false);
  box(wz, 9, 3.2, .1, wandW, 0, 1.6, -3.25); box(wz, .1, 3.2, 8, wandW, -4.25, 1.6, .4); box(wz, .1, 3.2, 8, wandW, 4.25, 1.6, .4); box(wz, 9, 3.2, .1, wandW, 0, 1.6, 4.4); box(wz, 9, .06, 8, std({ color: '#e8e0d4' }), 0, 3.23, .4, { cast: false });
  box(wz, 9, .14, .04, std({ color: '#f2ece2' }), 0, .07, -3.18, { cast: false });
  // Lowboard + TV
  rbox(wz, 2.8, .5, .5, .03, std({ color: '#2a2420', roughness: .5 }), 0, .25, -2.9);
  for (const x of [-.7, .7]) box(wz, 1.2, .3, .01, std({ color: '#3a322c' }), x, .26, -2.645, { cast: false });
  const tvM = std({ color: '#0c0c0e', roughness: .3, metalness: .4 });
  box(wz, 2.36, 1.38, .07, tvM, 0, 1.42, -3.1); box(wz, .5, .04, .25, tvM, 0, .52, -2.95); box(wz, .08, .2, .05, tvM, 0, .62, -3.05);
  H.tvScreen = plane(wz, 2.26, 1.27, basic({ map: tvTex }), 0, 1.42, -3.062, 0); H.tvScreen.receiveShadow = false;
  H.tvLicht = new THREE.PointLight('#8ab4ff', 3, 7, 1.6); H.tvLicht.position.set(0, 1.4, -2.3); wz.add(H.tvLicht);
  // Sofa (Sitzfläche Oberkante y=.55)
  const stoff = std({ color: '#3d5a7a', roughness: .95 });
  rbox(wz, 2.6, .36, 1.0, .08, stoff, 0, .26, 1.3);
  for (const x of [-.62, .62]) rbox(wz, 1.18, .16, .86, .07, std({ color: '#47668a', roughness: .95 }), x, .5, 1.24);
  rbox(wz, 2.6, .8, .26, .1, stoff, 0, .72, 1.78); rbox(wz, .26, .62, 1.0, .1, stoff, -1.35, .44, 1.3); rbox(wz, .26, .62, 1.0, .1, stoff, 1.35, .44, 1.3);
  for (const x of [-.8, .8]) { const k = rbox(wz, .5, .45, .14, .07, std({ color: x < 0 ? '#e0a84a' : '#c8d0d8' }), x, .82, 1.6); k.rotation.x = -.2; }
  H.SOFA = { y: .58, boden: 0 };
  // Teppich, Couchtisch, Popcorn, Fernbedienung
  plane(wz, 3.4, 2.2, std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#d8cbb4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a8946e'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28); for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * .06})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } }), roughness: 1 }), 0, .006, 0);
  rbox(wz, 1.3, .08, .7, .02, holz('#6a4a30'), 0, .42, .05); for (const [x, z] of [[-.58, -.25], [.58, -.25], [-.58, .35], [.58, .35]]) box(wz, .05, .38, .05, std({ color: '#3a2a1e' }), x, .19, z);
  zyl(wz, .2, .14, .14, std({ color: '#f4f1ea' }), -.25, .53, .05, null, 24);
  for (let i = 0; i < 14; i++) kugel(wz, .045, std({ color: '#fff2c0' }), -.25 + (rnd() - .5) * .26, .6 + rnd() * .05, .05 + (rnd() - .5) * .26);
  box(wz, .06, .025, .2, std({ color: '#1a1a1e' }), .3, .475, .1, { ry: .4 });
  // Stehlampe, Pflanze, Regal, Fenster, Bilder
  zyl(wz, .2, .2, .03, std({ color: '#222' }), -3.4, .015, -2.4); zyl(wz, .02, .02, 1.6, std({ color: '#222', metalness: .6 }), -3.4, .8, -2.4);
  zyl(wz, .18, .3, .35, std({ color: '#f4e4c4', emissive: '#ffcf8a', emissiveIntensity: .8, side: THREE.DoubleSide }), -3.4, 1.72, -2.4, null, 24);
  H.lampe = new THREE.PointLight('#ffb870', 4, 8, 1.4); H.lampe.position.set(-3.4, 1.6, -2.4); H.lampe.castShadow = false; wz.add(H.lampe);
  pflanze(wz, 3.6, -2.6, 1.3); pflanze(wz, -3.7, 1.9, 1.0);
  const regalM = holz('#5a3e28');
  box(wz, .4, 2.2, 1.6, regalM, -4.0, 1.1, -.6);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const hgt = .2 + rnd() * .12; box(wz, .26, hgt, .08, std({ color: ['#a83a2a', '#2a5a8a', '#3a7a4a', '#d8b04a', '#6a3a7a', '#e8e0d0'][(r * 9 + i) % 6] }), -3.92, .3 + r * .5 + hgt / 2, -1.2 + i * .13, { cast: false }); }
  H.fensterW = plane(wz, 1.8, 1.4, basic({ map: stadtNacht(false), color: '#9ab' }), 4.19, 1.7, -.4, 0, -Math.PI / 2);
  box(wz, .08, 1.5, .08, std({ color: '#f2ece2' }), 4.17, 1.7, -.4, { cast: false }); box(wz, .1, .08, 1.9, std({ color: '#f2ece2' }), 4.17, 2.45, -.4); box(wz, .14, .06, 1.9, std({ color: '#f2ece2' }), 4.15, .98, -.4);
  for (const [x, c] of [[-2.2, '#c86a4a'], [2.2, '#4a8ac8']]) { box(wz, .7, .9, .04, std({ color: '#2a2420' }), x, 1.75, -3.18); plane(wz, .58, .78, std({ map: ctex(64, 80, (g) => { g.fillStyle = c; g.fillRect(0, 0, 64, 80); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(32, 34, 16, 0, 7); g.fill(); }) }), x, 1.75, -3.155, 0); }

  // ================= YI-JAES ZIMMER
  const zi = new THREE.Group(); zi.position.copy(ZIMMER); scene.add(zi);
  plane(zi, 5, 5, holz('#6e5a48', [2, 2]), 0, 0, 0);
  const wandZ = wand('#8e9a8a', true);
  box(zi, 5, 3, .1, wandZ, 0, 1.5, -1.6); box(zi, .1, 3, 4, wandZ, -2.0, 1.5, .4); box(zi, .1, 3, 4, wandZ, 2.0, 1.5, .4);
  // Bett (Matratze Oberkante y=.5)
  box(zi, 2.1, .25, 1.0, std({ color: '#4a3a2e' }), -.6, .125, -1.0); rbox(zi, 2.0, .24, .95, .06, std({ color: '#d8d4c8', roughness: 1 }), -.6, .37, -1.0);
  const decke = rbox(zi, 1.2, .1, .98, .05, std({ color: '#5a6a8a', roughness: 1 }), -.95, .52, -1.0); decke.rotation.z = .03;
  rbox(zi, .5, .14, .35, .06, std({ color: '#ecebe4' }), -1.35, .56, -1.25);
  H.BETT = { y: .5, boden: 0 };
  // Schreibtisch mit Laptop, Papieren, Ramen
  box(zi, 1.1, .05, .6, holz('#7a5a3a'), 1.3, .75, -1.2); for (const [x, z] of [[.8, -1.45], [1.8, -1.45], [.8, -.95], [1.8, -.95]]) box(zi, .04, .75, .04, std({ color: '#333' }), x, .375, z);
  box(zi, .46, .02, .32, std({ color: '#2a2a2e', metalness: .5 }), 1.25, .785, -1.15);
  const lap = plane(zi, .44, .28, basic({ map: new THREE.CanvasTexture(laptopC) }), 1.25, .93, -1.32, -.25); lap.material.map.colorSpace = THREE.SRGBColorSpace;
  H.laptopLicht = new THREE.PointLight('#cfe0ff', 1.2, 2.5, 2); H.laptopLicht.position.set(1.25, 1.0, -1.0); zi.add(H.laptopLicht);
  for (let i = 0; i < 6; i++) { const p = box(zi, .21, .005, .29, std({ color: '#f4f2ea' }), 1.6 + (rnd() - .5) * .1, .78 + i * .006, -1.1 + (rnd() - .5) * .1, { cast: false }); p.rotation.y = rnd() - .5; }
  for (const [x, z] of [[1.0, -1.0], [.92, -1.25]]) { zyl(zi, .06, .05, .12, std({ color: '#f4f0e6' }), x, .835, z, null, 16); zyl(zi, .062, .062, .025, std({ color: '#d42a2a' }), x, .88, z, null, 16); }
  // Boden-Kram
  for (let i = 0; i < 5; i++) { const p = box(zi, .21, .004, .29, std({ color: '#f4f2ea' }), (rnd() - .3) * 2.6, .003, (rnd() - .2) * 1.6, { cast: false }); p.rotation.y = rnd() * 3; }
  kugel(zi, .35, std({ color: '#2a2a2e', roughness: .5 }), 1.7, .3, .2, 1, .85, 1);
  kugel(zi, .3, std({ color: '#7a5a4a', roughness: 1 }), -1.6, .12, .3, 1.4, .4, 1);
  // Zettel mit X an der Wand
  for (let i = 0; i < 5; i++) plane(zi, .24, .32, std({ map: ctex(48, 64, (g) => { g.fillStyle = '#f4f0e0'; g.fillRect(0, 0, 48, 64); g.fillStyle = '#999'; for (let k = 0; k < 6; k++) g.fillRect(6, 8 + k * 7, 30, 2); g.strokeStyle = '#c4142a'; g.lineWidth = 5; g.beginPath(); g.moveTo(8, 34); g.lineTo(40, 60); g.moveTo(40, 34); g.lineTo(8, 60); g.stroke(); }) }), .7 + i * .3, 1.5 + (i % 2) * .3, -1.545, 0, (rnd() - .5) * .3);
  // Fenster mit Regen
  H.regenFenster = plane(zi, 1.0, .8, basic({ map: regenTex }), -.6, 1.75, -1.54, 0);
  box(zi, 1.1, .06, .08, std({ color: '#ddd' }), -.6, 2.18, -1.53); box(zi, 1.1, .06, .1, std({ color: '#ddd' }), -.6, 1.33, -1.52); box(zi, .05, .86, .06, std({ color: '#ddd' }), -.6, 1.75, -1.52, { cast: false });
  // Glühbirne
  zyl(zi, .006, .006, .7, std({ color: '#111' }), .2, 2.65, -.3);
  H.birneM = std({ color: '#fff2c8', emissive: '#ffcf7a', emissiveIntensity: 2 }); kugel(zi, .06, H.birneM, .2, 2.27, -.3);
  H.birne = new THREE.PointLight('#ffc070', 5, 7, 1.5); H.birne.position.set(.2, 2.2, -.3); H.birne.castShadow = true; H.birne.shadow.mapSize.set(512, 512); H.birne.shadow.bias = -.002; zi.add(H.birne);

  // ================= LEERE DES TODES
  const le = new THREE.Group(); le.position.copy(LEERE); scene.add(le);
  plane(le, 60, 60, std({ color: '#0a080c', roughness: .25, metalness: .6 }), 0, 0, 0);
  H.uhren = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + Math.PI / 12; H.uhren.push(sanduhr(le, Math.sin(a) * 3.6, Math.cos(a) * 3.6 - .3, 1.1)); }
  // Tor hinter dem Tod
  H.torM = basic({ color: '#ff2a3a' });
  const tor = new THREE.Group(); tor.position.set(0, 0, -3.2); le.add(tor);
  box(tor, .12, 4.2, .12, H.torM, -1.4, 2.1, 0, { cast: false }); box(tor, .12, 4.2, .12, H.torM, 1.4, 2.1, 0, { cast: false });
  const bogen = new THREE.Mesh(new THREE.TorusGeometry(1.4, .06, 8, 40, Math.PI), H.torM); bogen.position.y = 4.2; tor.add(bogen);
  H.tor = tor;
  H.todLicht = new THREE.SpotLight('#ff3040', 30, 14, .5, .6, 1.2); H.todLicht.position.set(0, 6, -1); H.todLicht.target.position.set(0, 0, -1.4); le.add(H.todLicht, H.todLicht.target);
  H.leereRand = new THREE.PointLight('#6a5aff', 6, 12, 1.4); H.leereRand.position.set(0, 2.5, 3); le.add(H.leereRand);
  { const n = 400, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() - .5) * 16; pos[i * 3 + 1] = rnd() * 6; pos[i * 3 + 2] = (rnd() - .5) * 14 - 2; }
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const sp = ctex(32, 32, (g) => { const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); });
    H.glut = new THREE.Points(gg, new THREE.PointsMaterial({ size: .07, map: sp, color: '#ff6a5a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); H.glut.userData.basis = pos.slice(); le.add(H.glut); }

  // ================= PENTHOUSE (reich)
  const re = new THREE.Group(); re.position.copy(REICH); scene.add(re);
  plane(re, 10, 8, std({ map: ctex(512, 512, (g, w, h) => { g.fillStyle = '#ece8e0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { g.strokeStyle = `rgba(120,110,100,${.1 + rnd() * .15})`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rnd() - .3) * 120; y += (rnd() - .5) * 80; g.lineTo(x, y); } g.stroke(); } g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); } }, [3, 3]), roughness: .15, metalness: .1 }), 0, 0, 0);
  H.skyline = plane(re, 10, 4, basic({ map: stadtNacht(true) }), 0, 2, -3.2, 0);
  for (let i = -2; i <= 2; i++) box(re, .08, 4, .08, std({ color: '#c9a24a', metalness: .9, roughness: .25 }), i * 2.2, 2, -3.1);
  box(re, 10, .1, .1, std({ color: '#c9a24a', metalness: .9, roughness: .25 }), 0, 3.95, -3.1); box(re, .1, 4, 8, wand('#2a2430', false), -5, 2, 0); box(re, .1, 4, 8, wand('#2a2430', false), 5, 2, 0);
  rbox(re, 2.6, .4, .95, .1, std({ color: '#f4f0e8', roughness: .9 }), -1.8, .3, -1.6); rbox(re, 2.6, .7, .25, .1, std({ color: '#f4f0e8', roughness: .9 }), -1.8, .6, -2.0);
  zyl(re, .55, .55, .04, new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: .9, roughness: .05, thickness: .1 }), -1.8, .4, -.6, null, 32); zyl(re, .05, .05, .4, std({ color: '#c9a24a', metalness: .9 }), -1.8, .2, -.6);
  zyl(re, .05, .06, .3, std({ color: '#1a3a1a', roughness: .2 }), -1.7, .57, -.6); zyl(re, .02, .02, .1, std({ color: '#c9a24a', metalness: .9 }), -1.7, .77, -.6);
  H.kronM = std({ color: '#fff6e0', emissive: '#ffd890', emissiveIntensity: 1.5 });
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; kugel(re, .07, H.kronM, .8 + Math.cos(a) * .45, 3.2 - (i % 2) * .15, -.8 + Math.sin(a) * .45); }
  zyl(re, .5, .5, .03, std({ color: '#c9a24a', metalness: .9, roughness: .2 }), .8, 3.35, -.8, null, 32);
  H.kronLicht = new THREE.PointLight('#ffd8a0', 6, 10, 1.3); H.kronLicht.position.set(.8, 3, -.8); re.add(H.kronLicht);
  zyl(re, .3, .3, 1.0, std({ color: '#f4f0e8' }), 3.4, .5, -2.2, null, 32); kugel(re, .32, std({ color: '#c9a24a', metalness: .95, roughness: .15 }), 3.4, 1.3, -2.2, 1, 1.3, 1);
  pflanze(re, -4.2, -2.4, 1.6);

  // ================= KLASSENZIMMER
  const sc = new THREE.Group(); sc.position.copy(SCHULE); scene.add(sc);
  plane(sc, 10, 9, std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#b8a888'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } }, [4, 4]), roughness: .6 }), 0, 0, 0);
  const wandS = wand('#e8e0c8', false);
  box(sc, 10, 3.4, .1, wandS, 0, 1.7, -3.5); box(sc, .1, 3.4, 9, wandS, 4.5, 1.7, 0);
  box(sc, .1, .9, 9, wandS, -4.5, .45, 0); box(sc, .1, .5, 9, wandS, -4.5, 3.15, 0);
  for (let i = -3; i <= 3; i++) box(sc, .14, 2, .1, std({ color: '#f2ece2' }), -4.48, 1.9, i * 1.3, { cast: true });
  H.tafelC = document.createElement('canvas'); H.tafelC.width = 512; H.tafelC.height = 200;
  { const g = H.tafelC.getContext('2d'); g.fillStyle = '#2a4a3a'; g.fillRect(0, 0, 512, 200); g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '700 46px Georgia, serif'; g.fillText('EXAM TODAY', 40, 70); g.font = '30px Georgia, serif'; g.fillText('x² + 4x = 12', 60, 130); g.fillText('≈ ?', 330, 170); }
  const tafelT = new THREE.CanvasTexture(H.tafelC); tafelT.colorSpace = THREE.SRGBColorSpace;
  box(sc, 4.2, 1.6, .06, std({ color: '#6a4a30' }), 0, 1.75, -3.42); plane(sc, 4.0, 1.4, std({ map: tafelT, roughness: .9 }), 0, 1.75, -3.385, 0);
  const tischM = holz('#c89a5a'), metall = std({ color: '#5a5e66', metalness: .5, roughness: .4 });
  H.STUHL = { y: .46, boden: 0 }; H.plaetze = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = (c - 1) * 1.9 - .3, z = -1.6 + r * 1.6;
    box(sc, 1.0, .04, .55, tischM, x, .74, z); for (const [dx, dz] of [[-.45, -.22], [.45, -.22], [-.45, .22], [.45, .22]]) box(sc, .03, .72, .03, metall, x + dx, .36, z + dz);
    box(sc, .42, .04, .4, tischM, x, .44, z + .55); box(sc, .42, .42, .03, tischM, x, .72, z + .76); for (const [dx, dz] of [[-.18, -.17], [.18, -.17], [-.18, .17], [.18, .17]]) box(sc, .025, .44, .025, metall, x + dx, .22, z + .55 + dz);
    H.plaetze.push(V3(x, 0, z + .5));
    for (let k = 0; k < 2; k++) box(sc, .2, .005, .28, std({ color: '#f8f6f0' }), x + (k - .5) * .3, .763, z, { cast: false });
  }
  H.sonneS = new THREE.PointLight('#fff4dc', 4, 12, 1.2); H.sonneS.position.set(-3.5, 2.5, 0); sc.add(H.sonneS);

  // ================= GASSE (Nacht)
  const ga = new THREE.Group(); ga.position.copy(GASSE); scene.add(ga);
  plane(ga, 8, 40, std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, '#2a2a30', .12, 5000), [3, 12]), roughness: .35, metalness: .1 }), 0, 0, -8);
  const ziegel = std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#4a2a24'; g.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = 0; c < 9; c++) { g.fillStyle = `rgb(${110 + rnd() * 40 | 0},${50 + rnd() * 20 | 0},${40 + rnd() * 15 | 0})`; g.fillRect(c * 32 - (r % 2) * 16 + 2, r * 16 + 2, 28, 12); } }, [10, 2]), roughness: .9 });
  box(ga, .3, 6, 40, ziegel, -3, 3, -8); box(ga, .3, 6, 40, ziegel, 3, 3, -8);
  for (const [x, z, r] of [[-.8, -1, .5], [1.1, -4, .7], [-.5, -7, .4]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), std({ color: '#1a1e2a', roughness: .02, metalness: .9 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .004, z); m.scale.set(1.6, 1, 1); ga.add(m); }
  rbox(ga, 1.6, 1.2, .9, .05, std({ color: '#2a4a3a', roughness: .6 }), -2.2, .6, -3);
  for (const z of [-2, -12]) { zyl(ga, .05, .06, 4, std({ color: '#222' }), 2.6, 2, z); box(ga, .9, .05, .1, std({ color: '#222' }), 2.2, 4, z); kugel(ga, .12, std({ color: '#fff', emissive: '#ffcf7a', emissiveIntensity: 3 }), 1.8, 3.9, z); const l = new THREE.PointLight('#ffb860', 6, 9, 1.4); l.position.set(1.8, 3.7, z); ga.add(l); }
  const neon = plane(ga, 1.4, .5, basic({ map: ctex(256, 96, (g) => { g.fillStyle = '#100810'; g.fillRect(0, 0, 256, 96); g.shadowColor = '#ff3ab0'; g.shadowBlur = 16; g.fillStyle = '#ff6ac8'; g.font = '800 54px Inter'; g.textAlign = 'center'; g.fillText('OPEN 24', 128, 66); }) }), -2.84, 3, -6, 0, Math.PI / 2);
  H.neonL = new THREE.PointLight('#ff3ab0', 3, 5, 1.5); H.neonL.position.set(-2.4, 3, -6); ga.add(H.neonL);
  // Auto-Scheinwerfer (bewegt)
  H.auto = new THREE.Group(); ga.add(H.auto);
  const lampM = basic({ color: '#fff8e8' });
  for (const x of [-.65, .65]) kugel(H.auto, .16, lampM, x, .7, 0);
  rbox(H.auto, 1.9, .8, 1.0, .15, std({ color: '#141418', metalness: .5, roughness: .4 }), 0, .7, -.55);
  H.autoSpot = new THREE.SpotLight('#fff4e0', 0, 30, .45, .5, 1); H.autoSpot.position.set(0, .8, .1); H.autoSpot.target.position.set(0, 0, 10); H.auto.add(H.autoSpot, H.autoSpot.target);
  return H;
}

export function animWelt(t, o = {}) {
  regenZeichnen(t);
  // Glühbirne flackert / aus
  const b = o.birne ?? 1; H.birne.intensity = 5 * b; H.birneM.emissiveIntensity = 2 * b;
  H.laptopLicht.intensity = 1.2 * (o.laptop ?? 1);
  // Glut in der Leere steigt auf
  const p = H.glut.geometry.attributes.position, bs = H.glut.userData.basis;
  for (let i = 0; i < p.count; i++) { p.array[i * 3 + 1] = (bs[i * 3 + 1] + t * (.25 + (i % 5) * .06)) % 6; p.array[i * 3] = bs[i * 3] + Math.sin(t * .7 + i) * .2; }
  p.needsUpdate = true; H.glut.material.color.set(o.glutFarbe || '#ff6a5a');
  // Sanduhren: an[i] 0..1 leuchten, gold = Index der "überlebten"
  H.uhren.forEach((u, i) => { const a = o.uhrenAn ? o.uhrenAn[i] : 0; u.userData.sand.emissiveIntensity = a * 2.2; u.userData.sand.emissive.set(o.gold === i ? '#ffd23a' : '#ff3a2a'); u.rotation.y = t * .2 + i; });
  H.torM.color.setScalar(1).multiply(new THREE.Color(o.torFarbe || '#ff2a3a')).multiplyScalar(o.tor ?? 1);
  H.todLicht.intensity = 30 * (o.todLicht ?? 1);
  // Auto fährt auf die Kamera zu
  const az = o.auto ?? -1; H.auto.visible = az >= 0; H.autoSpot.intensity = az >= 0 ? 60 : 0; H.auto.position.set(0, 0, -16 + az * 13.5);
}
