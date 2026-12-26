// 3D-Welten "From-Empfehlung": Wohnzimmer, Waldstadt, Wald, Haus innen, Pinnwand. Eigene Designs.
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
export const WOHN = V3(0, 0, 0), STADT = V3(100, 0, 0), WALD = V3(220, 0, 0), HAUS = V3(300, 0, 0), BRETT = V3(380, 0, 0);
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
export function symbol(g, cx, cy, r, col, lw) {   // eigenes Talisman-Zeichen: Kreis, Ast-Linien, Punkt
  g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round';
  g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(cx, cy + r * .75); g.lineTo(cx, cy - r * .75); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx, cy + r * .1); g.lineTo(cx + s * r * .5, cy - r * .35); g.lineTo(cx + s * r * .5, cy - r * .62); g.stroke(); g.beginPath(); g.moveTo(cx, cy + r * .45); g.lineTo(cx + s * r * .42, cy + r * .2); g.stroke(); }
  g.beginPath(); g.arc(cx, cy - r * .75, lw * .9, 0, 7); g.fillStyle = col; g.fill(); g.restore();
}
function titelKarte(g, w, h, t) {   // eigene Titelkarte: dunkler Wald, Zeichen, Titel
  g.fillStyle = '#060807'; g.fillRect(0, 0, w, h);
  const gr = g.createRadialGradient(w / 2, h * .42, 10, w / 2, h * .42, h * .7); gr.addColorStop(0, 'rgba(120,90,50,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const s = h / 576, cx = w / 2, cy = h * .45;
  g.fillStyle = '#0c120e'; for (let i = 0; i < 24; i++) { const x = (i / 23) * w, hh = h * (.25 + ((i * 37) % 11) / 30); g.beginPath(); g.moveTo(x - 30 * s, h); g.lineTo(x, h - hh); g.lineTo(x + 30 * s, h); g.fill(); }
  symbol(g, cx, cy, 120 * s, `rgba(230,200,140,${.35 + .1 * Math.sin(t * 2)})`, 4 * s);
  const maxW = Math.min(w * .9, h * .8);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f2ead8';
  let fs = h * .24; g.font = `700 ${fs}px Georgia, serif`; const mw = g.measureText('F R O M').width; if (mw > maxW) { fs *= maxW / mw; g.font = `700 ${fs}px Georgia, serif`; }
  g.shadowColor = 'rgba(255,190,110,.6)'; g.shadowBlur = 20 * s; g.fillText('F R O M', cx, cy); g.shadowBlur = 0;
  g.font = `600 ${Math.min(h * .042, maxW / 12)}px Inter`; g.fillStyle = 'rgba(230,220,200,.8)'; g.fillText('THERE IS NO WAY OUT', cx, h * .88);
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
    g.fillStyle = '#fff'; g.font = '700 24px Inter'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(`Episode ${1 + Math.floor(u * 9.99)}`, 30, h - 44);
    g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(30, h - 18, w - 60, 6); g.fillStyle = '#e8243a'; g.fillRect(30, h - 18, (w - 60) * ((u * 10) % 1), 6);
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
  // ================= WALDSTADT (eine Straße, Holzhäuser, ringsum Wald)
  const st = new THREE.Group(); st.position.copy(STADT); scene.add(st);
  plane(st, 160, 160, std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#4e6a32', .16, 6000); for (let i = 0; i < 500; i++) { g.strokeStyle = rnd() < .5 ? 'rgba(30,50,15,.4)' : 'rgba(150,180,80,.3)'; g.lineWidth = 1.5; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 4, y - 6 - rnd() * 6); g.stroke(); } }, [40, 40]), roughness: 1 }), 0, 0, -20);
  plane(st, 6, 160, std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#3a3a3c', .14, 6000); g.fillStyle = 'rgba(220,200,120,.7)'; for (let y = 0; y < h; y += 64) g.fillRect(w / 2 - 3, y, 6, 34); for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(20,20,20,.4)'; g.lineWidth = 2; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 30, y + rnd() * 30); g.stroke(); } }, [1, 26]), roughness: .7 }), 0, .01, -20);
  const holzWand = ['#8a6a4a', '#a8957a', '#6a5a4a', '#b8a888', '#7a4a3a', '#9aa0a0'];
  const dachMs = [std({ color: '#3a2a24', roughness: .8 }), std({ color: '#2a3036', roughness: .8 }), std({ color: '#4a3a2a', roughness: .8 })];
  const planke = (base) => std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 21) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(0, y + 3, w, 6); } for (let i = 0; i < 800; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * .1})`; g.fillRect(rnd() * w, rnd() * h, 3, 1); } }, [2, 2]), roughness: .9 });
  H.fensterHell = [];
  const fensterM = basic({ color: '#ffcf8a' }), fensterAus = std({ color: '#1a1c22', roughness: .2, metalness: .3 });
  for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 4 - i * 8.5 - (sx > 0 ? 3 : 0), x = sx * (8 + rnd() * 1.5), b = 5 + rnd() * 1.5, hh = 3 + rnd() * 1, tief = 5;
    const wm = planke(holzWand[(i + (sx > 0 ? 3 : 0)) % holzWand.length]);
    box(st, tief, hh, b, wm, x, hh / 2, z);
    const dg = new THREE.CylinderGeometry(1, 1, b + .6, 3); dg.rotateX(Math.PI / 2); const dach = new THREE.Mesh(dg, dachMs[i % 3]); dach.scale.set(3.1, 1.4, 1); dach.position.set(x, hh + .7, z); dach.castShadow = true; dach.receiveShadow = true; st.add(dach);
    const fx = x - sx * (tief / 2 + .01);
    // Veranda
    box(st, 1.6, .2, b, planke('#5a4634'), fx - sx * .8, .1, z); for (const dz of [-b / 2 + .2, b / 2 - .2]) zyl(st, .07, .07, 2.4, std({ color: '#e8e0d0' }), fx - sx * 1.5, 1.2, z + dz, null, 8); box(st, 1.8, .1, b + .2, dachMs[0], fx - sx * .8, 2.45, z);
    for (let k = 0; k < 2; k++) { const hell = rnd() < .6; const f = plane(st, .9, 1.0, hell ? fensterM : fensterAus, fx, 1.4, z - 1.4 + k * 2.8, 0, -sx * Math.PI / 2); if (hell) H.fensterHell.push(f); box(st, .05, 1.1, 1.0, std({ color: '#e8e0d0' }), fx - sx * .01, 1.4, z - 1.4 + k * 2.8, { cast: false }); }
    box(st, .06, 2, 1.0, std({ color: '#3a2a1e' }), fx, 1.0, z, { cast: false });
    // Zaun
    for (let k = 0; k < 6; k++) box(st, .08, .9, .12, std({ color: '#e8e0d0' }), sx * 4.6, .45, z - 2.5 + k * 1.0);
    box(st, .05, .08, 5.2, std({ color: '#e8e0d0' }), sx * 4.6, .7, z);
  }
  // Diner mit Schild
  box(st, 6, 3.4, 7, planke('#c8c0b0'), -9.5, 1.7, -50); box(st, 6.6, .3, 7.6, std({ color: '#7a2a24' }), -9.5, 3.5, -50);
  const dinerT = ctex(512, 128, (g, w, h) => { g.fillStyle = '#7a2a24'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffe6b0'; g.font = '900 86px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DINER', w / 2, h / 2 + 4); });
  const dS = plane(st, 3.4, .85, basic({ map: dinerT }), -6.4, 4.2, -50, 0, Math.PI / 2);
  for (let k = 0; k < 3; k++) plane(st, 1.3, 1.1, fensterM, -6.48, 1.6, -52.3 + k * 2.3, 0, Math.PI / 2);
  // Laternen
  H.laternen = [];
  for (let i = 0; i < 5; i++) { const sx = i % 2 ? 1 : -1, z = 2 - i * 11; zyl(st, .06, .08, 4.2, std({ color: '#2a2a2e' }), sx * 3.8, 2.1, z); box(st, .8, .06, .1, std({ color: '#2a2a2e' }), sx * 3.45, 4.2, z); kugel(st, .14, basic({ color: '#ffe0a8' }), sx * 3.1, 4.1, z); const l = new THREE.PointLight('#ffc880', 0, 12, 1.5); l.position.set(sx * 3.1, 3.9, z); st.add(l); H.laternen.push(l); }
  // Kreuzung-Schild / Ortsschild
  zyl(st, .05, .05, 2.4, std({ color: '#5a5a5e' }), 3.6, 1.2, 10); box(st, 1.5, .5, .05, std({ color: '#2a5a3a' }), 3.6, 2.3, 10);
  // Wald ringsum: dichte Tannen
  const tanneM = std({ color: '#1f3a26', roughness: .9 }), tanneM2 = std({ color: '#2a4a2e', roughness: .9 }), stammM = std({ color: '#3a2a20' });
  const tanne = (x, z, hh) => { zyl(st, .2, .28, hh * .3, stammM, x, hh * .15, z, null, 6); for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.ConeGeometry(1.7 - k * .4, hh * .42, 8), k % 2 ? tanneM2 : tanneM); m.position.set(x, hh * (.32 + k * .22), z); m.castShadow = true; st.add(m); } };
  for (let i = 0; i < 380; i++) { const x = (rnd() - .5) * 120, z = 30 - rnd() * 140; const inStadt = Math.abs(x) < 14 && z > -60 && z < 14; const strasse = Math.abs(x) < 3.6; if (inStadt || strasse) continue; tanne(x, z, 8 + rnd() * 7); }
  for (let i = 0; i < 260; i++) { const sx = rnd() < .5 ? -1 : 1, x = sx * (7.5 + rnd() * 24), z = 14 + rnd() * 70; tanne(x, z, 8 + rnd() * 8); }
  // Wohnmobil
  H.wm = wohnmobil(); st.add(H.wm);
  H.stadtRegen = regenPunkte(st, 0, -8, 18, 30); H.stadtRegen.visible = false;
  // Nebel-Sprites für die Nacht
  const nebelTex = ctex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(200,210,220,.5)'); gr.addColorStop(1, 'rgba(200,210,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  H.nebel = []; for (let i = 0; i < 30; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: nebelTex, transparent: true, depthWrite: false, opacity: 0, color: '#8a9aa8' })); sp.position.set((rnd() - .5) * 24, .8 + rnd() * .6, 10 - rnd() * 60); sp.scale.setScalar(6 + rnd() * 5); sp.userData = { x: sp.position.x, ph: rnd() * 6 }; st.add(sp); H.nebel.push(sp); }

  // ================= WALD mit Höhle
  const wa = new THREE.Group(); wa.position.copy(WALD); scene.add(wa);
  plane(wa, 60, 60, std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#2a2a1e', .15, 3000); for (let i = 0; i < 260; i++) { g.fillStyle = ['#5a3a1a', '#6a4a20', '#3a3018', '#7a5a2a'][i % 4]; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 5, 2 + rnd() * 3, rnd() * 3, 0, 7); g.fill(); } }, [8, 8]), roughness: 1 }), 0, 0, -10);
  const rindeM = std({ map: ctex(64, 256, (g, w, h) => { g.fillStyle = '#3a2e24'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${.2 + rnd() * .3})`; g.fillRect(rnd() * w, 0, 2 + rnd() * 3, h); } }), roughness: 1 });
  const nadelM = std({ color: '#1e3024', roughness: .9 });
  H.baeume = [];
  for (let i = 0; i < 120; i++) {
    const x = (rnd() - .5) * 34, z = 4 - rnd() * 34; if (Math.abs(x) < 1.8 && z > -14) continue; if (rnd() < .06) continue; if (Math.abs(x) < 4 && z < -14 && z > -22) continue;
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
  H.waldRegen = regenPunkte(wa, 0, -4, 14, 26); H.waldRegen.visible = false;
  const symT = ctex(128, 128, (g, w, h) => { symbol(g, 64, 64, 44, 'rgba(240,225,190,.9)', 6); });
  for (const [x, z, y] of [[-1.6, -3, 1.6], [2.1, -5.5, 1.9], [-2.4, -8, 1.5], [1.9, -10.5, 1.7], [-1.9, -13, 1.8]]) { const p = plane(wa, .7, .7, basic({ map: symT, transparent: true, color: new THREE.Color(1.3, 1.2, 1.0) }), x + (x < 0 ? .38 : -.38), y, z, 0, x < 0 ? .3 : -.3); }
  // Lichtkegel der Taschenlampen
  H.kegel = []; const kegelTex = ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,248,220,.0)'); gr.addColorStop(.15, 'rgba(255,248,220,.5)'); gr.addColorStop(1, 'rgba(255,248,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  for (let i = 0; i < 4; i++) { const geo = new THREE.ConeGeometry(.9, 6, 20, 1, true); geo.translate(0, -3, 0); geo.rotateX(-Math.PI / 2); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: kegelTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false })); m.visible = false; wa.add(m);
    const sl = new THREE.SpotLight('#fff4d8', 0, 14, .35, .6, 1.2); wa.add(sl, sl.target); H.kegel.push({ m, sl }); }

  // ================= HAUS innen (Fenster mit Stein, Tür, Kerze)
  const hs = new THREE.Group(); hs.position.copy(HAUS); scene.add(hs);
  plane(hs, 8, 8, holz('#5a3e28', [3, 3]), 0, 0, 0);
  const hw = wand('#7a6a58', true);
  box(hs, 1.9, 3, .1, hw, -3.05, 1.5, -2.5); box(hs, 4.3, 3, .1, hw, 1.85, 1.5, -2.5); box(hs, 1.8, .95, .1, hw, -1.2, .475, -2.5); box(hs, 1.8, .65, .1, hw, -1.2, 2.675, -2.5); box(hs, .1, 3, 8, hw, -3.5, 1.5, 0); box(hs, .1, 3, 8, hw, 3.5, 1.5, 0); box(hs, 8, .1, 8, std({ color: '#3a2a20' }), 0, 3, 0, { cast: false });
  // Fenster (Loch in Rückwand simuliert: dunkler Außenraum dahinter)
  const fx0 = -1.2;
  box(hs, 1.8, .1, .3, std({ color: '#e8e0d0' }), fx0, .95, -2.38); box(hs, 1.8, .1, .2, std({ color: '#e8e0d0' }), fx0, 2.35, -2.42); for (const dx of [-.9, 0, .9]) box(hs, .08, 1.4, .12, std({ color: '#e8e0d0' }), fx0 + dx, 1.65, -2.42); box(hs, 1.8, .06, .1, std({ color: '#e8e0d0' }), fx0, 1.65, -2.42);
  H.fensterAussen = plane(hs, 1.72, 1.32, basic({ map: ctex(256, 200, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1424'); gr.addColorStop(1, '#1a2a2a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#060a0c'; for (let i = 0; i < 9; i++) { const x = i * 32 + rnd() * 10; g.beginPath(); g.moveTo(x - 16, h); g.lineTo(x, h * (.2 + rnd() * .3)); g.lineTo(x + 16, h); g.fill(); } }), color: '#8a9aaa' }), fx0, 1.65, -4.2, 0); H.fensterAussen.scale.set(3, 3, 1);
  // Glas (leichter Schimmer)
  plane(hs, 1.72, 1.32, new THREE.MeshStandardMaterial({ color: '#a8c0d8', transparent: true, opacity: .08, roughness: .05, metalness: .5 }), fx0, 1.65, -2.45, 0);
  // Talisman-Stein auf der Fensterbank
  const steinG = new THREE.DodecahedronGeometry(.13, 1); steinG.scale(1.2, .55, .9);
  H.stein = new THREE.Mesh(steinG, std({ color: '#7a7670', roughness: .9, flatShading: true })); H.stein.position.set(fx0, 1.05, -2.3); H.stein.castShadow = true; hs.add(H.stein);
  const symT2 = ctex(128, 128, (g) => symbol(g, 64, 64, 40, '#ffe0a0', 9));
  H.steinSym = plane(hs, .16, .16, basic({ map: symT2, transparent: true, color: new THREE.Color(1, 1, 1), depthWrite: false }), fx0, 1.08, -2.18, 0); H.steinSym.material.opacity = .9;
  H.steinLicht = new THREE.PointLight('#ffc070', 0, 2.5, 1.5); H.steinLicht.position.set(fx0 + .15, 1.25, -1.75); hs.add(H.steinLicht);
  H.FENSTER_AUSSEN = V3(HAUS.x + fx0, 0, HAUS.z - 2.95);
  // Tür rechts
  box(hs, 1.1, 2.1, .08, holz('#4a3020'), 1.6, 1.05, -2.42); kugel(hs, .04, std({ color: '#c8a050', metalness: .8 }), 1.95, 1.0, -2.36);
  H.tuer = { x: 1.6 };
  // Tisch, Kerze, Stühle, Regal
  rbox(hs, 1.4, .08, .8, .02, holz('#6a4a30'), -.4, .78, -.6); for (const [x, z] of [[-1, -.9], [.2, -.9], [-1, -.3], [.2, -.3]]) box(hs, .06, .76, .06, std({ color: '#3a2a1e' }), x, .38, z);
  zyl(hs, .035, .035, .2, std({ color: '#f4eedc' }), -.2, .92, -.55, null, 10);
  H.flamme = new THREE.Mesh(new THREE.SphereGeometry(.025, 8, 8), basic({ color: '#ffd080' })); H.flamme.scale.set(1, 1.8, 1); H.flamme.position.set(-.2, 1.06, -.55); hs.add(H.flamme);
  H.kerze = new THREE.PointLight('#ffb060', 3, 7, 1.4); H.kerze.position.set(-.2, 1.15, -.55); hs.add(H.kerze);
  box(hs, 1.4, 2, .4, holz('#4a3020'), -3.1, 1, 1);
  box(hs, 2.2, .5, .9, std({ color: '#5a3a3a', roughness: 1 }), 1.8, .25, 1.2); box(hs, 2.2, .7, .2, std({ color: '#5a3a3a', roughness: 1 }), 1.8, .7, 1.6);
  H.HAUS_SOFA = { y: .5, boden: 0 };
  // Mondlicht durchs Fenster
  H.mond = new THREE.SpotLight('#8aa8d8', 12, 9, .5, .6, 1.2); H.mond.position.set(fx0, 2.2, -4.5); H.mond.target.position.set(fx0 + .2, 0, 1); hs.add(H.mond, H.mond.target);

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
    const idx = f * 3 + k;
    const c = ctex(160, 190, (g, w, h) => { g.fillStyle = ['#f4f2ea', '#efe6cc', '#e8e8e0'][idx % 3]; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#2a2420'; g.fillStyle = '#2a2420'; g.lineCap = 'round';
      if (idx % 4 === 0) symbol(g, w / 2, 80, 48, '#2a2420', 5);
      else if (idx % 4 === 1) { g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(20 + i * 28, 150); g.lineTo(30 + i * 28, 40); g.lineTo(40 + i * 28, 150); g.stroke(); } g.beginPath(); g.arc(120, 50, 14, 0, 7); g.stroke(); }
      else if (idx % 4 === 2) { g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(w / 2, 85, 16 + i * 18, 0, 7); g.stroke(); } g.font = '900 40px Georgia'; g.textAlign = 'center'; g.fillText('?', w / 2, 98); }
      else { g.lineWidth = 3; g.beginPath(); g.arc(80, 70, 30, 0, 7); g.stroke(); g.beginPath(); g.moveTo(66, 66); g.lineTo(70, 62); g.moveTo(90, 66); g.lineTo(94, 62); g.stroke(); g.beginPath(); g.arc(80, 76, 20, .2, Math.PI - .2); g.stroke(); g.beginPath(); g.moveTo(80, 100); g.lineTo(80, 150); g.moveTo(80, 115); g.lineTo(55, 135); g.moveTo(80, 115); g.lineTo(105, 135); g.stroke(); }
      g.font = 'italic 600 15px Georgia'; g.textAlign = 'center'; g.fillStyle = '#7a1a1a'; g.fillText(['WHY?', 'the tower', 'don\'t go out', 'who are they?', 'the song', 'NO EXIT', 'day 3', 'trees move?', 'the bottles', 'the kids saw it', 'map is wrong', 'stay inside'][idx], w / 2, h - 18); });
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

export function wohnmobil() {
  const g = new THREE.Group();
  const weiss = std({ color: '#ece6da', roughness: .5 }), streifen = std({ color: '#8a3a2a' }), glas = std({ color: '#1a2430', roughness: .1, metalness: .6 }), reifen = std({ color: '#1a1a1c' });
  rbox(g, 2.3, 2.3, 6.2, .18, weiss, 0, 1.55, 0); rbox(g, 2.3, 1.3, 1.6, .2, weiss, 0, 1.05, 3.6); rbox(g, 2.1, .7, 1.4, .2, weiss, 0, 2.6, 2.6);
  box(g, 2.34, .22, 6.0, streifen, 0, 1.25, 0, { cast: false }); box(g, 2.34, .1, 6.0, std({ color: '#c8a050' }), 0, 1.45, 0, { cast: false });
  box(g, 2.0, .7, .05, glas, 0, 1.45, 4.42, { rx: -.35 }); for (const sx of [-1, 1]) { box(g, .05, .6, 1.4, glas, sx * 1.16, 1.95, -.8); box(g, .05, .6, .9, glas, sx * 1.16, 1.95, 1.6); box(g, .05, .5, .7, glas, sx * 1.16, 1.4, 3.6); }
  for (const z of [-2, 2.8]) for (const sx of [-1, 1]) zyl(g, .45, .45, .3, reifen, sx * 1.1, .45, z, [0, 0, Math.PI / 2], 16);
  for (const sx of [-1, 1]) { kugel(g, .12, basic({ color: '#fff6d8' }), sx * .8, .95, 4.4); }
  g.userData.licht = new THREE.SpotLight('#fff4d8', 0, 30, .5, .5, 1.3); g.userData.licht.position.set(0, 1.0, 4.5); g.userData.licht.target.position.set(0, 0, 14); g.add(g.userData.licht, g.userData.licht.target);
  return g;
}
export function animWelt(t, o = {}) {
  // Wohnmobil
  if (o.wm) { H.wm.visible = true; H.wm.position.copy(o.wm.p).sub(STADT); H.wm.rotation.y = o.wm.ry ?? Math.PI; H.wm.position.y += Math.sin(t * 14) * .015 * (o.wm.fahrt ?? 1); H.wm.userData.licht.intensity = o.wm.licht ?? 0; } else H.wm.visible = false;
  const nacht = o.nacht ?? 0;
  H.laternen.forEach((l, i) => l.intensity = nacht * (6 + Math.sin(t * 9 + i) * .3 * (i === 2 ? 6 : 0)));
  H.nebel.forEach(sp => { sp.material.opacity = nacht * .35; sp.position.x = sp.userData.x + Math.sin(t * .2 + sp.userData.ph) * 1.5; });
  // Taschenlampen
  const kl = o.lampen || [];
  H.kegel.forEach((k, i) => { const l = kl[i]; k.m.visible = !!l; k.sl.intensity = l ? 25 : 0; if (!l) return; k.m.position.copy(l.p).sub(WALD); k.m.lookAt(l.ziel); k.sl.position.copy(k.m.position); k.sl.target.position.copy(l.ziel).sub(WALD); k.sl.target.updateMatrixWorld(); });
  H.hoehlenGlut.intensity = 6 * (o.hoehle ?? 0); H.lochGlow.material.opacity = .18 * (o.hoehle ?? 0);
  // Haus: Kerze, Stein
  const fl = .85 + .15 * Math.sin(t * 17) * Math.sin(t * 7.3); H.kerze.intensity = 3 * fl * (o.kerze ?? 1); H.flamme.scale.set(1, 1.6 + .4 * Math.sin(t * 13), 1);
  const sg = o.stein ?? 0; H.steinLicht.intensity = sg * 1.3; H.steinSym.material.color.setScalar(.5 + sg * .55); H.stein.material.emissive.set('#ff9a40'); H.stein.material.emissiveIntensity = sg * .35;
  const nf = o.faeden ?? 0; H.faeden.forEach((l, i) => { l.visible = i < nf; });
}
