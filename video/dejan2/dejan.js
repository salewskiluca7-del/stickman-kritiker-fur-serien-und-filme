// 3D-Welten Haarpflege-Werbung: Bad + Studio. Eigene Designs.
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
export const BAD = V3(0, 0, 0), STUDIO = V3(100, 0, 0);
export const H = {};
const wand = (base, rep = [3, 2]) => std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, base, .04, 2500), rep), roughness: .95 });
const fliesen = (base, fuge, n, rep) => std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, base, .03, 1500); g.strokeStyle = fuge; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / n); g.lineTo(w, i * h / n); g.stroke(); } }, rep), roughness: .25 });
function etikett(txt, sub, farbe) { return ctex(256, 512, (g, w, h) => { g.fillStyle = farbe; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(0,0,0,.18)'); gr.addColorStop(.35, 'rgba(255,255,255,.12)'); gr.addColorStop(.6, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.22)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.save(); g.translate(w / 2, h * .42); g.rotate(-Math.PI / 2); g.font = '700 44px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,240,240,.92)'; g.fillText(txt, 0, 0); g.restore();
  g.font = '700 17px Inter'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,240,240,.85)'; g.fillText(sub, w / 2, h * .8); g.fillRect(w * .3, h * .76, w * .4, 2); }); }
function flasche(par, x, z, hoch, sub, sockel) {
  const g = new THREE.Group(); g.position.set(x, 0, z); par.add(g);
  const pink = '#c4566a', mat = std({ color: '#ffffff', roughness: .45 });
  let y0 = 0;
  if (sockel) { zyl(g, .2, .2, sockel, std({ color: '#c8627a', roughness: .7 }), 0, sockel / 2, 0, null, 40); y0 = sockel; }
  const hh = hoch ? .46 : .26, r1 = hoch ? .075 : .06, r0 = hoch ? .095 : .06;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, hh, 40), new THREE.MeshStandardMaterial({ map: etikett('DEJAN GARZ', sub, pink), roughness: .45 })); m.position.y = y0 + hh / 2; m.rotation.y = Math.PI; m.castShadow = m.receiveShadow = true; g.add(m);
  if (hoch) { zyl(g, .03, .03, .06, std({ color: pink, roughness: .4 }), 0, y0 + hh + .03, 0, null, 16); zyl(g, .012, .012, .05, std({ color: pink }), 0, y0 + hh + .085, 0, null, 8); box(g, .07, .014, .016, std({ color: pink }), .035, y0 + hh + .105, 0); }
  else zyl(g, r1 + .004, r1 + .004, .05, std({ color: '#d8788a', roughness: .35 }), 0, y0 + hh + .02, 0, null, 40);
  g.userData.basis = y0; return g;
}

export function welt(scene) {
  // ================= BAD
  const bd = new THREE.Group(); bd.position.copy(BAD); scene.add(bd);
  plane(bd, 6, 6, fliesen('#d8d4cc', '#a8a49c', 4, [4, 4]), 0, 0, 0);
  const wf = fliesen('#e8eef0', '#b8c4c8', 8, [3, 1.5]), wo = wand('#f0e6dc', [3, 1]);
  box(bd, 6, 1.4, .2, wf, 0, .7, -2.1); box(bd, 6, 1.6, .2, wo, 0, 2.2, -2.1); box(bd, .2, 3, 6, wf, -3, 1.5, 0); box(bd, .2, 3, 6, wf, 3, 1.5, 0);
  box(bd, 6, .2, 6, std({ color: '#f6f2ec' }), 0, 3.0, 0, { cast: false });
  // Waschtisch + Spiegel + Lichter
  rbox(bd, 1.6, .8, .55, .03, std({ color: '#7a5a40', roughness: .6 }), 0, .4, -1.72); box(bd, 1.7, .06, .6, std({ color: '#f4f4f2', roughness: .2 }), 0, .83, -1.72);
  zyl(bd, .22, .18, .1, std({ color: '#ffffff', roughness: .15 }), 0, .87, -1.72, null, 32); zyl(bd, .015, .015, .2, std({ color: '#c8ccd2', metalness: .9, roughness: .2 }), 0, .96, -1.93, null, 10);
  plane(bd, 1.3, 1.0, new THREE.MeshStandardMaterial({ color: '#cfdde4', metalness: .6, roughness: .08 }), 0, 1.65, -1.99, 0);
  box(bd, 1.4, .06, .04, std({ color: '#2a2a2a' }), 0, 2.18, -1.98); for (let i = 0; i < 4; i++) kugel(bd, .045, basic({ color: '#fff4dc' }), -.5 + i * .33, 2.25, -1.95);
  H.badLicht = new THREE.PointLight('#fff0dc', 6, 6, 1.5); H.badLicht.position.set(0, 2.2, -1.4); bd.add(H.badLicht);
  // Ablage mit Fläschchen, Handtücher, Pflanze, Duschvorhang
  box(bd, .8, .04, .2, std({ color: '#f4f4f2' }), -1.6, 1.5, -1.95); for (let i = 0; i < 4; i++) zyl(bd, .04, .04, .14 + i % 2 * .05, std({ color: ['#8ac8d8', '#f0c8a0', '#c8a8d8', '#a8d8a8'][i] }), -1.9 + i * .2, 1.6, -1.95, null, 12);
  box(bd, .05, .05, .7, std({ color: '#c8ccd2', metalness: .8 }), 2.88, 1.4, -.6); for (const [z, c] of [[-.8, '#e8a0a8'], [-.45, '#f2f0ea']]) rbox(bd, .08, .8, .32, .03, std({ color: c, roughness: 1 }), 2.84, 1.05, z);
  zyl(bd, .16, .12, .32, std({ color: '#f2efe8' }), 1.2, .16, -1.75, null, 16); for (let k = 0; k < 6; k++) kugel(bd, .16, std({ color: '#4a8a4a' }), 1.2 + (rnd() - .5) * .25, .5 + rnd() * .4, -1.75 + (rnd() - .5) * .2, 1, 1.8, .5).rotation.set(rnd(), rnd(), rnd());
  for (let i = 0; i < 8; i++) box(bd, .02, 2.2, .3, std({ color: i % 2 ? '#c8d8e0' : '#b8ccd8', roughness: 1 }), -2.85, 1.7, -1.6 + i * .28);
  plane(bd, 1.2, .8, std({ color: '#c8a8b0', roughness: 1 }), 0, .005, -.6);

  // ================= STUDIO (rosa)
  const sd = new THREE.Group(); sd.position.copy(STUDIO); scene.add(sd);
  const hinter = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 10, 48, 1, true, Math.PI * .55, Math.PI * .9), std({ map: ctex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8a3a4a'); gr.addColorStop(.6, '#c86a7c'); gr.addColorStop(1, '#a04a5c'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), side: THREE.BackSide, roughness: 1 }));
  hinter.position.set(0, 5, 2); hinter.rotation.y = Math.PI; sd.add(hinter);
  plane(sd, 30, 30, std({ color: '#c46a7a', roughness: .8 }), 0, 0, 0);
  H.podest = new THREE.Group(); sd.add(H.podest);
  zyl(H.podest, 1.55, 1.6, .8, std({ color: '#d27a8a', roughness: .6 }), 0, .4, 0, null, 64);
  const top = new THREE.Group(); top.position.y = .8; H.podest.add(top);
  // Reihenfolge links→rechts: Creme, Conditioner, Serum, Shampoo, Spray
  H.fl = [flasche(top, -1.0, .25, false, 'LEAVE-IN CREAM'), flasche(top, -.5, -.25, true, 'CONDITIONER', .18), flasche(top, 0, .3, false, 'LEAVE-IN SERUM'), flasche(top, .5, -.2, true, 'SHAMPOO', .12), flasche(top, 1.0, .25, false, 'HEAT PROTECT')];
  H.spot = new THREE.SpotLight('#fff2f0', 16, 14, .5, .5, 1.2); H.spot.position.set(1.5, 5, 4); H.spot.target.position.set(0, 1, 0); H.spot.castShadow = true; sd.add(H.spot, H.spot.target);
  const rim = new THREE.PointLight('#ffc0d0', 8, 7, 1.5); rim.position.set(-1.8, 2.2, -1); sd.add(rim);
  return H;
}
// o.fokus: Index der hervorgehobenen Flasche, o.fk: 0..1
export function animWelt(t, o = {}) {
  H.fl.forEach((f, i) => { const k = o.fokus === i ? (o.fk ?? 1) : 0; f.position.y = k * .12 + Math.sin(t * 1.4 + i) * .004 * k; f.rotation.y = Math.sin(t * .6 + i) * .15 + k * Math.sin(t * 1.2) * .25; f.scale.setScalar(1 + k * .08); });
  H.podest.rotation.y = o.podestRot ?? 0;
}
