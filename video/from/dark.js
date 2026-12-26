// 3D-Welten "Dark-Empfehlung": Wohnzimmer mit TV, Kleinstadt, Wald mit Höhle, Zeittunnel, Pinnwand
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { figur, CW, CH } from './figur.js';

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
export const WOHN = V3(0, 0, 0), STADT = V3(60, 0, 0), WALD = V3(140, 0, 0), TUNNEL = V3(220, 0, 0), BRETT = V3(300, 0, 0);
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
function titelKarte(g, w, h, t) {   // eigene Titelkarte: schwarz, feiner Zeitkreis, Titel
  g.fillStyle = '#050608'; g.fillRect(0, 0, w, h);
  const gr = g.createRadialGradient(w / 2, h * .42, 10, w / 2, h * .42, h * .7); gr.addColorStop(0, 'rgba(90,110,140,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const s = h / 576, cx = w / 2, cy = h * .45;
  g.strokeStyle = 'rgba(220,230,240,.55)'; g.lineWidth = 2 * s; g.beginPath(); g.arc(cx, cy, 150 * s, 0, 7); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * 140 * s, cy + Math.sin(a) * 140 * s); g.lineTo(cx + Math.cos(a) * 150 * s, cy + Math.sin(a) * 150 * s); g.stroke(); }
  const a = -t * .6; g.lineWidth = 3 * s; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 120 * s, cy + Math.sin(a) * 120 * s); g.stroke();
  const maxW = Math.min(w * .9, h * .8);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#eef2f6';
  let fs = h * .24; g.font = `400 ${fs}px Georgia, serif`; const mw = g.measureText('D A R K').width; if (mw > maxW) { fs *= maxW / mw; g.font = `400 ${fs}px Georgia, serif`; }
  g.shadowColor = 'rgba(180,210,255,.6)'; g.shadowBlur = 20 * s; g.fillText('D A R K', cx, cy); g.shadowBlur = 0;
  g.font = `600 ${Math.min(h * .042, maxW / 12)}px Inter`; g.fillStyle = 'rgba(220,230,240,.8)'; g.fillText('1953 · 1986 · 2019', cx, h * .88);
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
    g.fillStyle = '#fff'; g.font = '700 24px Inter'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(`Season ${1 + Math.floor(u * 2.99)}`, 30, h - 44);
    g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(30, h - 18, w - 60, 6); g.fillStyle = '#e8243a'; g.fillRect(30, h - 18, (w - 60) * ((u * 3) % 1), 6);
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

//WELTEN
  // ================= KLEINSTADT (Nacht, Nieselregen, Kühltürme)
  const st = new THREE.Group(); st.position.copy(STADT); scene.add(st);
  plane(st, 60, 80, std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, '#2e3238', .1, 4000), [10, 14]), roughness: .4, metalness: .1 }), 0, 0, -20);
  plane(st, 5, 80, std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#26282c', .12, 5000); g.fillStyle = 'rgba(230,230,220,.6)'; for (let y = 0; y < h; y += 64) g.fillRect(w / 2 - 3, y, 6, 34); }, [1, 16]), roughness: .3, metalness: .15 }), 0, .005, -20);
  for (const sx of [-1, 1]) box(st, 1.6, .12, 80, std({ color: '#6a6c70', roughness: .8 }), sx * 3.3, .06, -20);
  const dachM = std({ color: '#5a2a24', roughness: .7 }), dachM2 = std({ color: '#3a3a42', roughness: .7 });
  const fensterM = basic({ color: '#ffcf8a' }), fensterAus = std({ color: '#1a1c22', roughness: .2, metalness: .3 });
  H.fensterHell = [];
  for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) {
    const z = 2 - i * 6.5, x = sx * (7 + rnd() * .8), b = 5 + rnd() * 1.5, hh = 3.2 + rnd() * 1.2, tief = 5;
    const wandF = std({ color: ['#d8d0c0', '#c8b89a', '#a8b0b0', '#e0d8c8', '#b8a080'][(i + (sx > 0 ? 2 : 0)) % 5], roughness: .9 });
    box(st, tief, hh, b, wandF, x, hh / 2, z);
    const dg = new THREE.CylinderGeometry(1, 1, b + .5, 3); dg.rotateX(Math.PI / 2); const dach = new THREE.Mesh(dg, i % 2 ? dachM : dachM2); dach.scale.set(3.0, 1.3, 1); dach.position.set(x, hh + .65, z); dach.castShadow = true; dach.receiveShadow = true; st.add(dach);
    const fx = x - sx * (tief / 2 + .01);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { const hell = rnd() < .45; const f = plane(st, .8, .9, hell ? fensterM : fensterAus, fx, 1.2 + r * 1.5, z - 1.2 + k * 2.4, 0, -sx * Math.PI / 2); if (hell) H.fensterHell.push(f); }
    box(st, .06, 2, 1.0, std({ color: '#4a3020' }), fx, 1.0, z, { cast: false });
    for (let k = 0; k < 3; k++) kugel(st, .5, std({ color: '#2a3a26' }), x - sx * 3.2, .4, z - 1.5 + k * 1.4, 1, .8, 1);
  }
  // Laternen
  H.laternen = [];
  for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) { const z = -1 - i * 8 - (sx > 0 ? 4 : 0); zyl(st, .06, .08, 4.2, std({ color: '#2a2a2e' }), sx * 3.6, 2.1, z); box(st, .8, .06, .1, std({ color: '#2a2a2e' }), sx * 3.25, 4.2, z); kugel(st, .14, basic({ color: '#ffe0a8' }), sx * 2.9, 4.1, z); if (i < 3) { const l = new THREE.PointLight('#ffc880', 7, 11, 1.5); l.position.set(sx * 2.9, 3.9, z); st.add(l); } }
  // Vermisst-Plakat an der vordersten Laterne
  H.plakatC = document.createElement('canvas'); H.plakatC.width = 256; H.plakatC.height = 360;
  { const g = H.plakatC.getContext('2d'); g.fillStyle = '#f4f0e4'; g.fillRect(0, 0, 256, 360); g.fillStyle = '#111'; g.font = '900 54px Inter'; g.textAlign = 'center'; g.fillText('MISSING', 128, 62); g.fillStyle = '#ddd8cc'; g.fillRect(48, 86, 160, 170);
    const fc = document.createElement('canvas'); fc.width = CW; fc.height = CH; figur(fc.getContext('2d'), { typ: 'kind', haar: '#5a3a1e', mund: { smile: .4 }, armV: [.3, -.2], armH: [.3, -.2] });
    g.drawImage(fc, CW * .2, CH * .02, CW * .6, CH * .42, 48, 86, 160, 170);
    g.fillStyle = '#222'; g.font = '700 22px Inter'; g.fillText('Have you seen him?', 128, 292); g.font = '600 18px Inter'; g.fillText('Last seen: forest', 128, 322); g.fillStyle = '#999'; for (let i = 0; i < 3; i++) g.fillRect(60, 334 + i * 8, 136, 3); }
  const plakatT = new THREE.CanvasTexture(H.plakatC); plakatT.colorSpace = THREE.SRGBColorSpace;
  H.plakat = plane(st, .42, .59, std({ map: plakatT, roughness: .7 }), -3.6 + .075, 1.6, -1, 0, Math.PI / 2);
  // Kühltürme mit Dampf
  const prof = []; for (let i = 0; i <= 20; i++) { const y = i / 20; prof.push(new THREE.Vector2(1 - .45 * Math.sin(y * Math.PI * .85) + .1 * y, y)); }
  const turmGeo = new THREE.LatheGeometry(prof, 40); const turmM = std({ color: '#8a8e94', roughness: .9 });
  for (const [x, z] of [[-6, -62], [6, -66]]) { const m = new THREE.Mesh(turmGeo, turmM); m.scale.set(7, 18, 7); m.position.set(x, 0, z); st.add(m); }
  const dampfTex = ctex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(230,232,236,.8)'); gr.addColorStop(1, 'rgba(230,232,236,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  H.dampf = []; for (const [x, z] of [[-6, -62], [6, -66]]) for (let i = 0; i < 14; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dampfTex, transparent: true, depthWrite: false, fog: true, color: '#9aa0aa' })); sp.userData = { x, z, ph: i / 14 }; st.add(sp); H.dampf.push(sp); }
  // Waldrand hinten
  const tanneM = std({ color: '#1a2a20', roughness: .9 });
  for (let i = 0; i < 70; i++) { const x = (rnd() - .5) * 50, z = -46 - rnd() * 8; if (Math.abs(x) < 2.5) continue; const hh = 5 + rnd() * 5; const m = new THREE.Mesh(new THREE.ConeGeometry(1.3, hh, 7), tanneM); m.position.set(x, hh / 2, z); st.add(m); }
  H.stadtRegen = regenPunkte(st, 0, -8, 18, 30);

  // ================= WALD mit Höhle
  const wa = new THREE.Group(); wa.position.copy(WALD); scene.add(wa);
  plane(wa, 60, 60, std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#2a2a1e', .15, 3000); for (let i = 0; i < 260; i++) { g.fillStyle = ['#5a3a1a', '#6a4a20', '#3a3018', '#7a5a2a'][i % 4]; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 5, 2 + rnd() * 3, rnd() * 3, 0, 7); g.fill(); } }, [8, 8]), roughness: 1 }), 0, 0, -10);
  const rindeM = std({ map: ctex(64, 256, (g, w, h) => { g.fillStyle = '#3a2e24'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${.2 + rnd() * .3})`; g.fillRect(rnd() * w, 0, 2 + rnd() * 3, h); } }), roughness: 1 });
  const nadelM = std({ color: '#1e3024', roughness: .9 });
  H.baeume = [];
  for (let i = 0; i < 120; i++) {
    const x = (rnd() - .5) * 34, z = 4 - rnd() * 34; if (Math.abs(x) < 1.8 && z > -14) continue; if (Math.abs(x) < 4 && z < -14 && z > -22) continue;
    const hh = 9 + rnd() * 6, r = .18 + rnd() * .18;
    zyl(wa, r * .8, r, hh, rindeM, x, hh / 2, z, null, 8);
    for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.6 - k * .35, 2.6, 8), nadelM); c.position.set(x, hh - 3.2 + k * 1.4, z); c.castShadow = true; wa.add(c); }
  }
  for (let i = 0; i < 60; i++) { const x = (rnd() - .5) * 20, z = 3 - rnd() * 24; if (Math.abs(x) < 1.2) continue; kugel(wa, .3 + rnd() * .3, std({ color: '#2a3a22' }), x, .15, z, 1.4, .6, 1.2); }
  // Felswand + Höhle bei z=-18
  const felsM = std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, '#4a4844', .25, 6000), [2, 2]), roughness: .95, flatShading: true });
  for (let i = 0; i < 26; i++) { const g = new THREE.IcosahedronGeometry(1, 1); const p = g.attributes.position; for (let k = 0; k < p.count; k++) p.setXYZ(k, p.getX(k) * (1 + (rnd() - .5) * .35), p.getY(k) * (1 + (rnd() - .5) * .35), p.getZ(k) * (1 + (rnd() - .5) * .35)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, felsM); const a = i / 26; const x = (a - .5) * 14, y = 1.2 + (i % 3) * 1.8 + (Math.abs(x) < 1.5 ? 2.6 : 0); m.position.set(x, y, -18.5 - (i % 2) * .6); m.scale.set(1.6 + rnd(), 1.4 + rnd(), 1.2); m.castShadow = true; m.receiveShadow = true; wa.add(m); }
  const loch = new THREE.Mesh(new THREE.CircleGeometry(1.3, 24), basic({ color: '#000000' })); loch.scale.set(1, 1.35, 1); loch.position.set(0, 1.4, -17.6); wa.add(loch);
  H.hoehlenGlut = new THREE.PointLight('#8ab0ff', 0, 6, 1.6); H.hoehlenGlut.position.set(0, 1.3, -17.2); wa.add(H.hoehlenGlut);
  H.lochGlow = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), basic({ color: '#6a9aff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); H.lochGlow.scale.set(1, 1.35, 1); H.lochGlow.position.set(0, 1.4, -17.55); wa.add(H.lochGlow);
  H.waldRegen = regenPunkte(wa, 0, -4, 14, 26);
  // Lichtkegel der Taschenlampen
  H.kegel = []; const kegelTex = ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,248,220,.0)'); gr.addColorStop(.15, 'rgba(255,248,220,.5)'); gr.addColorStop(1, 'rgba(255,248,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  for (let i = 0; i < 4; i++) { const geo = new THREE.ConeGeometry(.9, 6, 20, 1, true); geo.translate(0, -3, 0); geo.rotateX(-Math.PI / 2); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: kegelTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false })); m.visible = false; wa.add(m);
    const sl = new THREE.SpotLight('#fff4d8', 0, 14, .35, .6, 1.2); wa.add(sl, sl.target); H.kegel.push({ m, sl }); }

  // ================= ZEITTUNNEL
  const tu = new THREE.Group(); tu.position.copy(TUNNEL); scene.add(tu);
  const tunnelM = std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, '#3a3632', .3, 6000), [6, 30]), roughness: .95, side: THREE.BackSide, flatShading: true });
  { const g = new THREE.CylinderGeometry(2.4, 2.4, 120, 18, 60, true); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const f = 1 + (Math.sin(p.getY(k) * 1.7 + k) * .08) + (rnd() - .5) * .12; p.setX(k, p.getX(k) * f); p.setZ(k, p.getZ(k) * f); } g.computeVertexNormals(); g.rotateX(Math.PI / 2); const m = new THREE.Mesh(g, tunnelM); m.position.z = -55; tu.add(m); }
  H.ringe = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(2.0, .035, 8, 48), basic({ color: '#7ab0ff' })); m.position.z = -4 - i * 4.5; tu.add(m); H.ringe.push(m); }
  H.tunnelLicht = new THREE.PointLight('#7ab0ff', 8, 16, 1.4); tu.add(H.tunnelLicht);

  // ================= PINNWAND (Familien + rote Fäden)
  const br = new THREE.Group(); br.position.copy(BRETT); scene.add(br);
  box(br, 12, 5, .1, wand('#5a5650', true), 0, 2.5, -.2);
  plane(br, 12, 6, holz('#4a3a2a', [3, 3]), 0, 0, 2.5);
  const korkC = ctex(512, 320, (g, w, h) => { rauschen(g, w, h, '#a8784a', .3, 9000); for (let i = 0; i < 2000; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '90,50,20' : '220,170,110'},.25)`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } });
  box(br, 4.4, 2.8, .06, std({ color: '#3a2a1a' }), 0, 1.75, -.12); plane(br, 4.2, 2.6, std({ map: korkC, roughness: 1 }), 0, 1.75, -.085, 0);
  // Fotos: 4 Familien × 3 Personen
  const FAM = [['#2a1a12', '#8a8070', '#5a3a1e'], ['#c9a24a', '#3a2418', '#1a1410'], ['#6a3a1a', '#14121a', '#9a7a5a'], ['#1a1a1a', '#b88a4a', '#4a2a1a']];
  const TY = [['buero', 'buero2', 'kind'], ['mensch', 'buero2', 'buero'], ['buero', 'buero2', 'mensch'], ['mensch', 'buero', 'buero2']];
  H.fotos = []; H.pins = [];
  const fc = document.createElement('canvas'); fc.width = CW; fc.height = CH;
  for (let f = 0; f < 4; f++) for (let k = 0; k < 3; k++) {
    const c = ctex(160, 190, (g, w, h) => { g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, w, h); g.fillStyle = ['#8aa0b0', '#a8a090', '#9aa890', '#b09a8a'][f]; g.fillRect(10, 10, w - 20, h - 50);
      const fg = fc.getContext('2d'); fg.clearRect(0, 0, CW, CH); figur(fg, { typ: TY[f][k], haar: FAM[f][k], variante: f + k, mund: { smile: .3 + (k % 2) * .3 }, armV: [.3, -.2], armH: [.3, -.2], look: [k - 1, 0] });
      g.drawImage(fc, CW * .16, CH * .13, CW * .68, CH * .42, 10, 10, w - 20, h - 50); g.fillStyle = '#333'; g.font = '600 15px Inter'; g.textAlign = 'center'; g.fillText(['A', 'B', 'C', 'D'][f] + '.' + (k + 1), w / 2, h - 18); });
    const x = -1.6 + k * .55 + (f % 2) * 1.75 - (f % 2 ? 0 : 0), y = 2.55 - Math.floor(f / 2) * 1.25 - (k % 2) * .12;
    const xx = (f % 2 ? .35 : -1.95) + k * .55, foto = plane(br, .42, .5, std({ map: c, roughness: .6 }), xx, y, -.07, 0); foto.rotation.z = (rnd() - .5) * .14; H.fotos.push(foto);
    kugel(br, .03, std({ color: '#d4272f', roughness: .3 }), xx, y + .22, -.05); H.pins.push(V3(xx, y + .22, -.04));
  }
  // Fäden zwischen Pins (werden nach und nach sichtbar)
  H.faeden = []; const fadenM = new THREE.LineBasicMaterial({ color: '#e0202a' });
  const paare = [[2, 3], [0, 7], [5, 9], [1, 10], [4, 11], [6, 2], [8, 0], [3, 10], [7, 11], [9, 1], [11, 0], [5, 6], [2, 9], [4, 8]];
  for (const [a, b] of paare) { const pa = H.pins[a], pb = H.pins[b]; const mid = pa.clone().lerp(pb, .5); mid.y -= .08; mid.z += .02; const curve = new THREE.QuadraticBezierCurve3(pa, mid, pb); const l = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, .008, 6), new THREE.MeshStandardMaterial({ color: '#d0101a', roughness: .6 })); l.visible = false; br.add(l); H.faeden.push(l); }
  zyl(br, .1, .12, .04, std({ color: '#222' }), 2.6, .02, .4); 
  H.brettLicht = new THREE.SpotLight('#ffd8a0', 14, 8, .5, .5, 1.2); H.brettLicht.position.set(0, 4.4, 2.2); H.brettLicht.target.position.set(0, 1.75, 0); br.add(H.brettLicht, H.brettLicht.target);
  return H;
}

function regenPunkte(par, x, z, b, t) {
  const n = 2500, pos = new Float32Array(n * 6); const basis = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { basis[i * 3] = x + (rnd() - .5) * b; basis[i * 3 + 1] = rnd() * 8; basis[i * 3 + 2] = z + (rnd() - .5) * t; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#a8b8d0', transparent: true, opacity: .35, depthWrite: false }));
  m.userData.basis = basis; m.frustumCulled = false; par.add(m); return m;
}
function regenAnim(m, t) {
  const p = m.geometry.attributes.position.array, b = m.userData.basis, n = b.length / 3;
  for (let i = 0; i < n; i++) { const y = ((b[i * 3 + 1] - t * 9) % 8 + 8) % 8; p[i * 6] = b[i * 3]; p[i * 6 + 1] = y; p[i * 6 + 2] = b[i * 3 + 2]; p[i * 6 + 3] = b[i * 3] - .02; p[i * 6 + 4] = y + .28; p[i * 6 + 5] = b[i * 3 + 2]; }
  m.geometry.attributes.position.needsUpdate = true;
}

export function animWelt(t, o = {}) {
  regenAnim(H.stadtRegen, t); regenAnim(H.waldRegen, t);
  H.dampf.forEach(sp => { const k = (t * .05 + sp.userData.ph) % 1; sp.position.set(sp.userData.x + Math.sin(k * 5 + sp.userData.ph * 9) * 2 + k * 4, 17 + k * 14, sp.userData.z); sp.scale.setScalar(5 + k * 12); sp.material.opacity = Math.sin(k * Math.PI) * .7; });
  // Taschenlampen
  const kl = o.lampen || [];
  H.kegel.forEach((k, i) => { const l = kl[i]; k.m.visible = !!l; k.sl.intensity = l ? 25 : 0; if (!l) return; k.m.position.copy(l.p).sub(WALD); k.m.lookAt(l.ziel); k.sl.position.copy(k.m.position); k.sl.target.position.copy(l.ziel).sub(WALD); k.sl.target.updateMatrixWorld(); });
  H.hoehlenGlut.intensity = 6 * (o.hoehle ?? 0); H.lochGlow.material.opacity = .18 * (o.hoehle ?? 0);
  // Tunnelringe pulsieren
  const fc = new THREE.Color(o.tunnelFarbe || '#7ab0ff');
  H.ringe.forEach((r, i) => { r.material.color.copy(fc).multiplyScalar(1.2 + .8 * Math.sin(t * 6 - i * .7)); });
  H.tunnelLicht.color.copy(fc); if (o.tunnelZ !== undefined) H.tunnelLicht.position.set(0, 0, o.tunnelZ - 3);
  // Fäden
  const nf = o.faeden ?? 0; H.faeden.forEach((l, i) => { l.visible = i < nf; });
}
