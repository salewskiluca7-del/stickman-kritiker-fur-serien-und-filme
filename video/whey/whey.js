// 3D-Welten Erklärvideo: Wie Proteinpulver entsteht – Spielzeug-Werkstatt. Eigene Designs.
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
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const H = {};
export const ST = { topf: V3(0, 0, 0), schwein: V3(6, 0, 0), filter: V3(12, 0, 0), herd: V3(18, 0, 0), turm: V3(24, 0, 0), geschmack: V3(30, 0, 0), liter: V3(37, 0, 0) };
const wand = (base, rep = [3, 2]) => std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, base, .04, 2500), rep), roughness: .95 });
// ---- Gesichts-Sprites
function gesicht(g, cx, cy, s, mund = 1) { g.fillStyle = '#1d1b2e'; for (const dx of [-1, 1]) { g.beginPath(); g.ellipse(cx + dx * 22 * s, cy, 9 * s, 12 * s, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + dx * 22 * s + 3 * s, cy - 4 * s, 3.5 * s, 0, 7); g.fill(); g.fillStyle = '#1d1b2e'; }
  g.lineWidth = 5 * s; g.strokeStyle = '#1d1b2e'; g.lineCap = 'round'; g.beginPath(); if (mund > 0) g.arc(cx, cy + 14 * s, 12 * s, .2, Math.PI - .2); else g.arc(cx, cy + 30 * s, 12 * s, Math.PI + .3, -.3); g.stroke();
  g.fillStyle = 'rgba(255,110,110,.35)'; for (const dx of [-1, 1]) { g.beginPath(); g.ellipse(cx + dx * 40 * s, cy + 16 * s, 10 * s, 6 * s, 0, 0, 7); g.fill(); } }
const OLc = '#1d1b2e';
export const LIMB = new Set(['protein', 'wasser', 'zucker', 'mineral', 'pulver', 'kaese', 'tuete']);
function glieder(g, mund, frame) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const bein = (x0, x1) => { g.lineWidth = 11; g.strokeStyle = OLc; g.beginPath(); g.moveTo(x0, 172); g.lineTo(x1, 228); g.stroke(); g.beginPath(); g.ellipse(x1 + (x1 > 128 ? 8 : -8), 234, 17, 10, 0, 0, 7); g.fillStyle = OLc; g.fill(); };
  bein(112, 104); bein(144, 152);
  for (const sx of [-1, 1]) { const auf = mund > 0 ? (frame && sx > 0 ? -1.25 : -.45) : .9; const x0 = 128 + sx * 66, y0 = 112, x1 = x0 + sx * Math.cos(auf) * 50, y1 = y0 + Math.sin(auf) * 50;
    g.lineWidth = 11; g.strokeStyle = OLc; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + sx * 30, y0 + 6, x1, y1); g.stroke();
    g.beginPath(); g.arc(x1, y1, 13, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 6; g.stroke(); }
  g.restore(); }
function spriteTex(art, mund = 1, frame = 0) { return ctex(256, 256, (g, w, h) => { g.lineWidth = 10; g.strokeStyle = OLc; g.lineJoin = 'round';
  if (LIMB.has(art)) { glieder(g, mund, frame); g.translate(128, 108); g.scale(.66, .66); g.translate(-128, -128); g.lineWidth = 13; }
  if (art === 'tuete') { g.beginPath(); g.moveTo(52, 70); g.lineTo(128, 22); g.lineTo(204, 70); g.lineTo(204, 236); g.lineTo(52, 236); g.closePath(); g.fillStyle = '#fbfbfb'; g.fill(); g.stroke(); g.fillStyle = '#3a8ae0'; g.fillRect(58, 150, 140, 80); g.beginPath(); g.moveTo(52, 70); g.lineTo(204, 70); g.stroke(); g.fillStyle = '#fff'; g.font = '900 40px Inter'; g.textAlign = 'center'; g.fillText('MILK', 128, 206); gesicht(g, 128, 112, 1.05, mund); }
  if (art === 'protein') { const gr = g.createRadialGradient(100, 90, 10, 128, 128, 110); gr.addColorStop(0, '#ffd27a'); gr.addColorStop(1, '#f08a2a'); g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 100, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(90, 70, 26, 14, -.5, 0, 7); g.fill(); gesicht(g, 128, 130, 1.4, mund); }
  else if (art === 'wasser') { g.beginPath(); g.moveTo(128, 20); g.bezierCurveTo(200, 120, 220, 230, 128, 232); g.bezierCurveTo(36, 230, 56, 120, 128, 20); g.fillStyle = '#5ab8f0'; g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(100, 130, 12, 26, .3, 0, 7); g.fill(); gesicht(g, 128, 160, 1.1, mund); }
  else if (art === 'zucker') { g.beginPath(); g.roundRect(40, 50, 176, 170, 24); g.fillStyle = '#fbf8f2'; g.fill(); g.stroke(); g.fillStyle = 'rgba(0,0,0,.06)'; for (let i = 0; i < 30; i++) g.fillRect(50 + (i * 37) % 150, 60 + (i * 53) % 150, 8, 8); gesicht(g, 128, 130, 1.2, mund); }
  else if (art === 'mineral') { g.beginPath(); g.moveTo(128, 20); g.lineTo(220, 100); g.lineTo(180, 230); g.lineTo(76, 230); g.lineTo(36, 100); g.closePath(); g.fillStyle = '#b07ae0'; g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(128, 20); g.lineTo(150, 100); g.lineTo(36, 100); g.closePath(); g.fill(); gesicht(g, 128, 150, 1.1, mund); }
  else if (art === 'tropfen') { g.beginPath(); g.arc(128, 128, 90, 0, 7); g.fillStyle = 'rgba(240,230,170,.95)'; g.fill(); g.stroke(); gesicht(g, 128, 130, 1.1, mund); }
  else if (art === 'pulver') { g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, r = 80 + (i % 2) * 18; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.closePath(); g.fillStyle = '#f6ecd6'; g.fill(); g.stroke(); gesicht(g, 128, 130, 1.1, mund); }
  else if (art === 'kakao') { g.beginPath(); g.ellipse(128, 128, 70, 100, .5, 0, 7); g.fillStyle = '#6a3a1e'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(80, 60); g.quadraticCurveTo(140, 130, 170, 200); g.stroke(); }
  else if (art === 'vanille') { g.lineWidth = 34; g.strokeStyle = OLc; g.beginPath(); g.moveTo(40, 210); g.quadraticCurveTo(120, 150, 220, 40); g.stroke(); g.lineWidth = 20; g.strokeStyle = '#3a2416'; g.stroke(); const fl = (x, y) => { for (let k = 0; k < 5; k++) { g.save(); g.translate(x, y); g.rotate(k * 1.256); g.beginPath(); g.ellipse(0, -26, 16, 28, 0, 0, 7); g.fillStyle = '#f6eec0'; g.fill(); g.lineWidth = 5; g.strokeStyle = OLc; g.stroke(); g.restore(); } g.beginPath(); g.arc(x, y, 10, 0, 7); g.fillStyle = '#f0c040'; g.fill(); }; fl(200, 70); }
  else if (art === 'suess') { g.beginPath(); g.roundRect(50, 60, 156, 136, 14); g.fillStyle = '#ff9ac0'; g.fill(); g.stroke(); g.fillStyle = '#fff'; g.font = '900 44px Inter'; g.textAlign = 'center'; g.fillText('SWEET', 128, 142); }
  else if (art === 'kaese') { g.beginPath(); g.moveTo(30, 200); g.lineTo(226, 200); g.lineTo(226, 120); g.lineTo(30, 70); g.closePath(); g.fillStyle = '#f6c840'; g.fill(); g.stroke(); g.fillStyle = '#e0a820'; for (const [x, y, r] of [[80, 150, 14], [150, 170, 10], [190, 140, 12]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } gesicht(g, 128, 150, 1, mund); }
}); }
H.spTex = {}; H.spPool = {};
function spPool(scene, art, n) { H.spTex[art] = [spriteTex(art, 1), spriteTex(art, -1), spriteTex(art, 1, 1)]; H.spPool[art] = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: H.spTex[art][0], transparent: true, alphaTest: .1, toneMapped: false, fog: false })); s.visible = false; scene.add(s); H.spPool[art].push(s); } }
export function spritesAus() { for (const k in H.spPool) for (const s of H.spPool[k]) s.visible = false; }
export function spr(art, i, p, size, traurig, frame) { const s = H.spPool[art][i]; if (!s) return; if (LIMB.has(art) && art !== 'tuete') size *= 1.45; s.visible = true; s.position.copy(p); s.scale.set(size, size, 1); s.material.map = H.spTex[art][traurig ? 1 : frame ? 2 : 0]; s.material.rotation = 0; return s; }

function schwein(par, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); par.add(g); const rosa = std({ color: '#f4a0b0', roughness: .7 }), dunkel = std({ color: '#d87890' });
  kugel(g, .5, rosa, 0, .62, 0, 1.35, 1, 1); for (const [dx, dz] of [[-.4, -.25], [.4, -.25], [-.4, .25], [.4, .25]]) zyl(g, .1, .1, .4, rosa, dx, .2, dz, null, 12);
  const kopf = new THREE.Group(); kopf.position.set(.68, .82, 0); g.add(kopf); kugel(kopf, .34, rosa, 0, 0, 0); zyl(kopf, .14, .14, .14, dunkel, .32, -.04, 0, [0, 0, Math.PI / 2], 16);
  for (const dz of [-.05, .05]) kugel(kopf, .025, std({ color: '#4a2030' }), .4, -.04, dz);
  for (const dz of [-.18, .18]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.1, .18, 8), rosa); e.position.set(-.05, .3, dz); e.rotation.x = dz > 0 ? .4 : -.4; kopf.add(e); }
  for (const dz of [-.14, .14]) { kugel(kopf, .055, std({ color: '#fff' }), .26, .1, dz); kugel(kopf, .03, std({ color: '#1d1b2e' }), .3, .1, dz); }
  const schw = new THREE.Mesh(new THREE.TorusGeometry(.08, .025, 6, 12, 4.5), rosa); schw.position.set(-.7, .75, 0); g.add(schw);
  g.userData.kopf = kopf; return g;
}

export function welt(scene) {
  const w = new THREE.Group(); scene.add(w);
  // Tisch (Holz + Schneidematten) + Rückwand mit Lochplatte & Regalen
  plane(w, 70, 14, std({ map: ctex(512, 512, (g, ww, hh) => { g.fillStyle = '#d89a5a'; g.fillRect(0, 0, ww, hh); for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(0,0,0,${.05 + rnd() * .06})`; g.fillRect(0, i * 64, ww, 2); for (let k = 0; k < 30; k++) { g.strokeStyle = `rgba(${rnd() < .5 ? '255,255,255' : '0,0,0'},.05)`; g.beginPath(); const y = i * 64 + rnd() * 64; g.moveTo(0, y); g.bezierCurveTo(ww * .3, y + 4, ww * .6, y - 4, ww, y + 2); g.stroke(); } } }, [10, 2]), roughness: .6 }), 18, 0, 2);
  for (const [x, c] of [[0, '#2f9a7a'], [12, '#3a4aa8'], [24, '#2f9a7a'], [37, '#3a4aa8']]) plane(w, 6.5, 4.5, std({ map: ctex(256, 256, (g, ww, hh) => { g.fillStyle = c; g.fillRect(0, 0, ww, hh); g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2; for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, hh); g.stroke(); g.beginPath(); g.moveTo(0, i * 16); g.lineTo(ww, i * 16); g.stroke(); } }), roughness: .8 }), x, .004, .6);
  const loch = std({ map: ctex(256, 256, (g, ww, hh) => { g.fillStyle = '#e8b060'; g.fillRect(0, 0, ww, hh); g.fillStyle = 'rgba(80,40,10,.45)'; for (let y = 8; y < hh; y += 21) for (let x = 8; x < ww; x += 21) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } }, [20, 3]), roughness: .9 });
  box(w, 70, 8, .2, loch, 18, 4, -3.2);
  const farben = ['#e0453a', '#2f6ad8', '#f0c030', '#3aa860', '#8a4ad0', '#ff8a3a', '#2ab0c8'];
  for (let r = 0; r < 2; r++) { box(w, 70, .08, .6, std({ color: '#c0703a' }), 18, 2.6 + r * 1.6, -2.85);
    for (let x = -14; x < 52; x += .55 + rnd() * .5) { const c = farben[Math.floor(rnd() * farben.length)], tp = rnd();
      if (tp < .45) { const hh = .4 + rnd() * .3; zyl(w, .2, .2, hh, std({ color: c, roughness: .5 }), x, 2.64 + r * 1.6 + hh / 2, -2.85, null, 16); zyl(w, .21, .21, .08, std({ color: '#f4f0e8' }), x, 2.64 + r * 1.6 + hh + .04, -2.85, null, 16); }
      else if (tp < .8) { for (let k = 0; k < 4; k++) box(w, .09, .5 + rnd() * .15, .36, std({ color: farben[(k + Math.floor(x * 3)) % 7] }), x + k * .1, 2.64 + r * 1.6 + .28, -2.85); x += .3; }
      else { zyl(w, .16, .12, .3, std({ color: '#e08a50' }), x, 2.79 + r * 1.6, -2.85, null, 12); for (let k = 0; k < 4; k++) kugel(w, .12, std({ color: '#3a9a4a' }), x + (rnd() - .5) * .15, 3.05 + r * 1.6 + rnd() * .15, -2.85, 1, 1.6, .5); } } }
  // Deko: Stiftebecher, Tassen, Klebeband, Garnrollen, Kisten, Pflanzen, Werkzeug an der Lochwand
  const F7 = farben;
  for (let x = -7; x < 46; x += 1.1 + rnd() * .9) { const z = -2.0 + rnd() * .5, tp = rnd(), c = F7[Math.floor(rnd() * 7)];
    if (tp < .2) { zyl(w, .17, .15, .38, std({ color: c }), x, .19, z, null, 16); for (let k = 0; k < 5; k++) { const pc = F7[(k + 2) % 7], a = k / 5 * 6.28; const m = zyl(w, .022, .022, .55, std({ color: pc }), x + Math.cos(a) * .07, .55, z + Math.sin(a) * .07, [Math.sin(a) * .2, 0, Math.cos(a) * .2], 6); } }
    else if (tp < .36) { zyl(w, .19, .17, .34, std({ color: c }), x, .17, z, null, 20); const hd = new THREE.Mesh(new THREE.TorusGeometry(.1, .03, 8, 16), std({ color: c })); hd.position.set(x + .2, .18, z); w.add(hd); zyl(w, .16, .16, .02, std({ color: '#5a3018' }), x, .33, z, null, 20); }
    else if (tp < .48) { const tr = new THREE.Mesh(new THREE.TorusGeometry(.14, .06, 10, 24), std({ color: rnd() < .5 ? '#e8d8a8' : '#9ad0f0' })); tr.rotation.x = Math.PI / 2; tr.position.set(x, .06, z); tr.castShadow = true; w.add(tr); }
    else if (tp < .6) { zyl(w, .14, .14, .04, std({ color: '#d8b080' }), x, .02, z, null, 16); zyl(w, .1, .1, .22, std({ color: c }), x, .15, z, null, 16); zyl(w, .14, .14, .04, std({ color: '#d8b080' }), x, .28, z, null, 16); }
    else if (tp < .74) { rbox(w, .5, .3, .35, .04, std({ color: c }), x, .15, z); rbox(w, .36, .22, .28, .03, std({ color: F7[(Math.floor(x * 7) % 7 + 7) % 7] }), x + .04, .41, z); }
    else if (tp < .88) { zyl(w, .2, .15, .32, std({ color: '#e07a48' }), x, .16, z, null, 14); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; const bl = kugel(w, .1, std({ color: k % 2 ? '#3aa860' : '#2f8a4a' }), x + Math.cos(a) * .1, .45 + rnd() * .12, z + Math.sin(a) * .1, .7, 1.8, .7); bl.rotation.set(Math.sin(a) * .5, 0, Math.cos(a) * .5); } }
    else { box(w, .7, .02, .1, std({ color: '#f0c030' }), x, .01, z + .4, { ry: rnd() }); }
  }
  const werkzeug = std({ color: '#7a8090' }), griff = std({ color: '#e0453a' });
  for (let x = -7; x < 46; x += 1.3 + rnd() * 1.2) { const tp = rnd(), y = .9 + rnd() * .9, z = -3.06;
    zyl(w, .025, .025, .14, std({ color: '#5a5e66' }), x, y + .3, z + .07, [Math.PI / 2, 0, 0], 6);
    if (tp < .3) { box(w, .07, .55, .04, werkzeug, x, y, z + .05); box(w, .2, .1, .04, werkzeug, x, y + .3, z + .05); box(w, .09, .25, .05, griff, x, y - .2, z + .06); }
    else if (tp < .55) { box(w, .12, .7, .03, std({ color: '#f0c030' }), x, y, z + .05); }
    else if (tp < .75) { const r = new THREE.Mesh(new THREE.TorusGeometry(.12, .03, 8, 20), std({ color: F7[Math.floor(rnd() * 7)] })); r.position.set(x, y + .1, z + .05); w.add(r); box(w, .04, .4, .03, werkzeug, x, y - .2, z + .05); }
    else { box(w, .14, .2, .05, std({ color: '#c88a4a' }), x, y - .15, z + .05); box(w, .05, .35, .04, std({ color: '#3a6ad8' }), x, y + .12, z + .05); }
  }
  // Fenster
  for (const x of [-6, 20, 44]) { plane(w, 3, 2, basic({ map: ctex(256, 170, (g, ww, hh) => { const gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#6ac0f0'); gr.addColorStop(1, '#c8eaff'); g.fillStyle = gr; g.fillRect(0, 0, ww, hh); g.fillStyle = '#5ab060'; g.beginPath(); g.ellipse(60, hh, 90, 50, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(200, hh, 100, 40, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(170, 40, 40, 14, 0, 0, 7); g.fill(); }) }), x, 6.2, -3.08, 0); box(w, 3.2, .12, .1, std({ color: '#fff' }), x, 5.15, -3.05); box(w, 3.2, .12, .1, std({ color: '#fff' }), x, 7.25, -3.05); }

  // === A: Milchtopf
  const A = new THREE.Group(); A.position.copy(ST.topf); w.add(A);
  const stahl = std({ color: '#c8ccd4', roughness: .3, metalness: .7 });
  const topf = new THREE.Mesh(new THREE.CylinderGeometry(.95, .9, 1.1, 48, 1, true), new THREE.MeshStandardMaterial({ color: '#c8ccd4', roughness: .3, metalness: .7, side: THREE.DoubleSide })); topf.position.y = .55; topf.castShadow = true; A.add(topf);
  zyl(A, .9, .9, .04, stahl, 0, .02, 0, null, 48); const rand = new THREE.Mesh(new THREE.TorusGeometry(.95, .04, 8, 48), stahl); rand.rotation.x = Math.PI / 2; rand.position.y = 1.1; A.add(rand);
  for (const sx of [-1, 1]) { const gr = new THREE.Mesh(new THREE.TorusGeometry(.14, .035, 8, 16, Math.PI), stahl); gr.position.set(sx * 1.0, .95, 0); gr.rotation.set(0, sx > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI / 2); A.add(gr); }
  H.milch = new THREE.Mesh(new THREE.CircleGeometry(.92, 48), std({ color: '#fbf8f0', roughness: .3 })); H.milch.rotation.x = -Math.PI / 2; H.milch.position.y = .95; A.add(H.milch);
  H.quark = []; for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .7; const m = kugel(A, .13 + rnd() * .08, std({ color: '#ffffff', roughness: .9 }), Math.cos(a) * r, .98, Math.sin(a) * r, 1.3, .55, 1.1); m.visible = false; H.quark.push(m); }
  // Pipette mit Enzym
  H.pipette = new THREE.Group(); A.add(H.pipette); zyl(H.pipette, .05, .03, .6, new THREE.MeshStandardMaterial({ color: '#e8f6ff', transparent: true, opacity: .55, roughness: .05 }), 0, 0, 0, null, 12); kugel(H.pipette, .11, std({ color: '#e0453a', roughness: .5 }), 0, .38, 0, 1, 1.3, 1);
  H.tropfen = kugel(A, .05, std({ color: '#ff7a5a', roughness: .2 }), 0, 0, 0, 1, 1.3, 1);
  H.kaeserad = new THREE.Group(); H.kaeserad.position.set(1.6, 0, .9); A.add(H.kaeserad); zyl(H.kaeserad, .55, .55, .4, std({ color: '#f6c840', roughness: .6 }), 0, .2, 0, null, 40); zyl(H.kaeserad, .5, .5, .405, std({ color: '#f0b830', roughness: .6 }), 0, .2, 0, null, 40).scale.set(1, 1, 1);
  H.eimer = new THREE.Group(); H.eimer.position.set(-1.6, 0, .9); A.add(H.eimer);
  zyl(H.eimer, .42, .34, .7, std({ color: '#3a8ae0', roughness: .5 }), 0, .35, 0, null, 32); zyl(H.eimer, .39, .39, .02, std({ color: '#f0e090', roughness: .2 }), 0, .66, 0, null, 32);
  plane(H.eimer, .5, .2, basic({ map: ctex(256, 100, (g, ww, hh) => { g.fillStyle = '#fff'; g.fillRect(0, 0, ww, hh); g.fillStyle = '#1d1b2e'; g.font = '900 70px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WHEY', ww / 2, hh / 2 + 4); }) }), 0, .38, .41, 0);

  // === B: Schwein + Trog + Ausguss
  const B = new THREE.Group(); B.position.copy(ST.schwein); w.add(B);
  H.schwein = schwein(B, -.9, -.2);
  box(B, .5, .25, 1.0, std({ color: '#8a5a32' }), .25, .125, -.2); plane(B, .42, .9, std({ color: '#f0e090', roughness: .2 }), .25, .24, -.2);
  H.kippEimer = new THREE.Group(); H.kippEimer.position.set(1.7, .9, .4); B.add(H.kippEimer); zyl(H.kippEimer, .35, .28, .55, std({ color: '#3a8ae0' }), 0, 0, 0, null, 24);
  H.strahl = zyl(B, .06, .1, 1, std({ color: '#f0e090', roughness: .2, transparent: true, opacity: .9 }), 2.1, .45, .4, null, 12);
  H.pfuetze = new THREE.Mesh(new THREE.CircleGeometry(1, 32), std({ color: '#f0e090', roughness: .1 })); H.pfuetze.rotation.x = -Math.PI / 2; H.pfuetze.position.set(2.2, .006, .5); B.add(H.pfuetze);

  // === C: Filter-Tank
  const C = new THREE.Group(); C.position.copy(ST.filter); w.add(C);
  const glas = new THREE.MeshStandardMaterial({ color: '#dff2ff', transparent: true, opacity: .22, roughness: .05, depthWrite: false });
  box(C, 3.2, 2.0, 1.0, glas, 0, 1.0, 0, { cast: false }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(C, .06, 2.0, .06, std({ color: '#4a5060' }), sx * 1.6, 1.0, sz * .5);
  box(C, 3.3, .08, 1.1, std({ color: '#4a5060' }), 0, 0.04, 0); box(C, 3.3, .08, 1.1, std({ color: '#4a5060' }), 0, 2.0, 0);
  H.links = box(C, 1.56, 1.5, .94, new THREE.MeshStandardMaterial({ color: '#f0e090', transparent: true, opacity: .4, roughness: .1, depthWrite: false }), -.8, .79, 0, { cast: false });
  H.rechts = box(C, 1.56, 1.2, .94, new THREE.MeshStandardMaterial({ color: '#9ad8ff', transparent: true, opacity: .3, roughness: .1, depthWrite: false }), .8, .64, 0, { cast: false });
  const membran = new THREE.MeshStandardMaterial({ map: ctex(256, 256, (g, ww, hh) => { g.fillStyle = '#e8eef4'; g.fillRect(0, 0, ww, hh); g.fillStyle = '#5a6a7a'; for (let y = 6; y < hh; y += 12) for (let x = 6; x < ww; x += 12) { g.beginPath(); g.arc(x + (y % 24 ? 6 : 0), y, 3, 0, 7); g.fill(); } }, [3, 3]), transparent: true, opacity: .85, side: THREE.DoubleSide, roughness: .4 });
  plane(C, .94, 1.9, membran, 0, 1.0, 0, 0, Math.PI / 2);
  
  // === D: Herd + Pfanne mit Eiweiß
  const Dg = new THREE.Group(); Dg.position.copy(ST.herd); w.add(Dg);
  rbox(Dg, 1.8, .5, 1.4, .05, std({ color: '#f4f0e8', roughness: .4 }), 0, .25, 0); for (const sx of [-1, 1]) zyl(Dg, .09, .09, .06, std({ color: '#2a2a30' }), sx * .6, .3, .72, [Math.PI / 2, 0, 0], 16);
  zyl(Dg, .42, .42, .02, std({ color: '#2a2a30' }), 0, .51, 0, null, 32);
  H.flammen = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; const f = new THREE.Mesh(new THREE.ConeGeometry(.06, .22, 8), basic({ color: i % 2 ? '#ff8a20' : '#ffd040' })); f.position.set(Math.cos(a) * .3, .62, Math.sin(a) * .3); Dg.add(f); H.flammen.push(f); }
  zyl(Dg, .55, .48, .12, std({ color: '#2a2c32', roughness: .4, metalness: .4 }), 0, .78, 0, null, 40); box(Dg, .9, .06, .1, std({ color: '#2a2c32' }), -.95, .8, 0);
  H.suppe = new THREE.Mesh(new THREE.CircleGeometry(.48, 40), std({ color: '#f0e090', roughness: .2 })); H.suppe.rotation.x = -Math.PI / 2; H.suppe.position.y = .85; Dg.add(H.suppe);
  H.eiweiss = new THREE.Group(); H.eiweiss.position.y = .86; Dg.add(H.eiweiss); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; kugel(H.eiweiss, .2, std({ color: '#ffffff', roughness: .6 }), Math.cos(a) * .22, 0, Math.sin(a) * .22, 1, .25, 1); } kugel(H.eiweiss, .26, std({ color: '#ffffff', roughness: .6 }), 0, .01, 0, 1, .3, 1);

  // === E: Sprühturm
  const E = new THREE.Group(); E.position.copy(ST.turm); w.add(E);
  const turmGlas = new THREE.MeshStandardMaterial({ color: '#f0f4f8', transparent: true, opacity: .28, roughness: .1, side: THREE.DoubleSide, depthWrite: false });
  const zylT = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 2.6, 48, 1, true), turmGlas); zylT.position.y = 3.0; E.add(zylT);
  const konus = new THREE.Mesh(new THREE.CylinderGeometry(1.0, .18, 1.0, 48, 1, true), turmGlas); konus.position.y = 1.2; E.add(konus);
  for (const y of [1.7, 4.3]) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.0, .05, 8, 48), stahl); r.rotation.x = Math.PI / 2; r.position.y = y; E.add(r); }
  zyl(E, 1.02, 1.02, .12, stahl, 0, 4.36, 0, null, 48); zyl(E, .1, .06, .4, stahl, 0, 4.2, 0, null, 12);
  for (const [sx, sz] of [[-.8, -.5], [.8, -.5], [-.8, .5], [.8, .5]]) box(E, .08, 1.7, .08, std({ color: '#4a5060' }), sx, .85, sz);
  zyl(E, .18, .18, .3, stahl, 0, .62, 0, null, 16);
  H.heissLuft = []; for (let i = 0; i < 3; i++) { const l = zyl(E, .12, .12, 1.4, std({ color: '#e0453a', roughness: .4 }), -1.6, 3.6 - i * .02, 0, [0, 0, Math.PI / 2], 16); l.visible = i === 0; }
  H.bin = new THREE.Group(); H.bin.position.set(0, 0, 0); E.add(H.bin); zyl(H.bin, .55, .5, .45, std({ color: '#3a8ae0' }), 0, .225, 0, null, 32);
  H.haufen = new THREE.Mesh(new THREE.ConeGeometry(.5, .35, 32), std({ color: '#f6ecd6', roughness: 1 })); H.haufen.position.y = .6; E.add(H.haufen);

  // === F: Geschmack + Dose + Waage
  const F = new THREE.Group(); F.position.copy(ST.geschmack); w.add(F);
  H.dose = new THREE.Group(); F.add(H.dose);
  const doseTex = ctex(512, 256, (g, ww, hh) => { g.fillStyle = '#1d1b2e'; g.fillRect(0, 0, ww, hh); g.fillStyle = '#f08a2a'; g.fillRect(0, hh * .3, ww, hh * .4); g.fillStyle = '#fff'; g.font = '900 54px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WHEY', ww * .5, hh * .43); g.font = '700 26px Inter'; g.fillText('PROTEIN POWDER', ww * .5, hh * .6); g.fillStyle = '#f08a2a'; g.fillText('1 KG', ww * .5, hh * .85); });
  const dm = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 1.1, 48), new THREE.MeshStandardMaterial({ map: doseTex, roughness: .4 })); dm.position.y = .55; dm.rotation.y = Math.PI; dm.castShadow = true; H.dose.add(dm);
  H.deckel = zyl(H.dose, .53, .53, .14, std({ color: '#f08a2a', roughness: .4 }), 0, 1.17, 0, null, 48);
  H.doseInhalt = zyl(H.dose, .47, .47, .02, std({ color: '#c89a6a', roughness: 1 }), 0, 1.0, 0, null, 32);
  // Waage
  H.waage = new THREE.Group(); H.waage.position.set(3.2, 0, 0); F.add(H.waage);
  zyl(H.waage, .5, .6, .12, std({ color: '#c8a040', metalness: .6, roughness: .3 }), 0, .06, 0, null, 32); zyl(H.waage, .06, .06, 1.7, std({ color: '#c8a040', metalness: .6, roughness: .3 }), 0, .9, 0, null, 12);
  H.balken = new THREE.Group(); H.balken.position.y = 1.75; H.waage.add(H.balken); box(H.balken, 2.4, .07, .07, std({ color: '#c8a040', metalness: .6, roughness: .3 }), 0, 0, 0);
  H.schalen = [];
  for (const sx of [-1, 1]) { const s = new THREE.Group(); H.balken.add(s); s.position.x = sx * 1.15; box(s, .02, .7, .02, std({ color: '#8a7040' }), 0, -.35, 0); zyl(s, .42, .32, .06, std({ color: '#c8a040', metalness: .6, roughness: .3 }), 0, -.72, 0, null, 32); H.schalen.push(s); }
  const k = zyl(H.schalen[0], .3, .3, .25, std({ color: '#f6c840' }), 0, -.56, 0, null, 32);
  const mini = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .45, 32), new THREE.MeshStandardMaterial({ map: doseTex, roughness: .4 })); mini.position.y = -.46; mini.rotation.y = Math.PI; H.schalen[1].add(mini);

  // === G: 100 Liter
  const G = new THREE.Group(); G.position.copy(ST.liter); w.add(G);
  const flaschGeo = new THREE.CylinderGeometry(.12, .12, .4, 12), flaschMat = std({ color: '#f0e090', roughness: .2 });
  H.flaschen = new THREE.InstancedMesh(flaschGeo, flaschMat, 110); const mtx = new THREE.Matrix4(); let n = 0;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 11; c++) { mtx.makeTranslation(-2.2 + c * .4, .2, -2.2 + r * .4); H.flaschen.setMatrixAt(n++, mtx); }
  H.flaschen.castShadow = true; G.add(H.flaschen); H.flaschenN = 110;
  const sack = new THREE.Group(); sack.position.set(2.9, 0, .3); G.add(sack); rbox(sack, .7, .9, .4, .12, std({ color: '#1d1b2e' }), 0, .45, 0); plane(sack, .6, .35, basic({ map: ctex(256, 150, (g, ww, hh) => { g.fillStyle = '#f08a2a'; g.fillRect(0, 0, ww, hh); g.fillStyle = '#fff'; g.font = '900 72px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1 KG', ww / 2, hh / 2 + 4); }) }), 0, .5, .21, 0);

  for (const [a, n] of [['protein', 14], ['wasser', 14], ['zucker', 8], ['mineral', 8], ['tropfen', 40], ['pulver', 12], ['kakao', 6], ['vanille', 3], ['suess', 4], ['kaese', 1], ['tuete', 1]]) spPool(scene, a, n);
  return H;
}

export function animWelt(t, o = {}) {
  // Topf
  const sp = o.split ?? 0; H.milch.material.color.set('#e8d870').lerp(new THREE.Color('#fbf8f0'), 1 - sp);
  H.quark.forEach((q, i) => { const k = cl(sp * 1.6 - i / 26 * .6); q.visible = k > 0; q.scale.set(1.3 * k, .55 * k, 1.1 * k); });
  H.pipette.visible = !!o.pipette; if (o.pipette) H.pipette.position.set(o.pipette[0], o.pipette[1], o.pipette[2]);
  H.tropfen.visible = !!o.tropfen; if (o.tropfen) H.tropfen.position.set(...o.tropfen);
  H.kaeserad.scale.setScalar(Math.max(.001, o.kaese ?? 0)); H.eimer.scale.setScalar(Math.max(.001, o.eimer ?? 0));
  // Schwein
  H.schwein.userData.kopf.rotation.z = -.25 + Math.sin(t * 8) * .08 * (o.schmatz ?? 1);
  H.kippEimer.rotation.z = o.kipp ?? 0; H.strahl.visible = (o.kipp ?? 0) > 1; H.pfuetze.scale.setScalar(Math.max(.001, o.pfuetze ?? 0));
  // Herd
  H.flammen.forEach((f, i) => f.scale.set(1, .8 + Math.sin(t * 20 + i * 2) * .3, 1));
  H.eiweiss.scale.setScalar(Math.max(.001, o.ei ?? 0)); H.suppe.visible = (o.ei ?? 0) < .95;
  // Turm
  H.haufen.scale.setScalar(Math.max(.001, o.haufen ?? .1));
  // Dose / Waage
  H.deckel.position.y = 1.17 + (o.deckelAuf ?? 0) * .9; H.deckel.rotation.z = (o.deckelAuf ?? 0) * .6;
  H.balken.rotation.z = o.kipp2 ?? 0; H.schalen.forEach(s => s.rotation.z = -(o.kipp2 ?? 0));
  H.flaschen.count = Math.round(o.flaschen ?? 110);
}
