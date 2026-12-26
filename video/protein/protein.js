// 3D-Welten Protein-Werbung: Gym + Produktstudio. Eigene Designs.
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
export const GYM = V3(0, 0, 0), STUDIO = V3(100, 0, 0);
export const H = {};

const holz = (base, rep) => std({ map: ctex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(0,0,0,${.05 + rnd() * .08})`; g.fillRect(0, i * 64, w, 2); for (let k = 0; k < 3; k++) g.fillRect(rnd() * w, i * 64, 2, 64); for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(${rnd() < .5 ? '255,255,255' : '0,0,0'},.05)`; g.beginPath(); const y = i * 64 + rnd() * 64; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 4, w * .6, y - 4, w, y + 2); g.stroke(); } } }, rep), roughness: .55 });
const wand = (base, flecken, rep = [3, 2]) => std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, base, .06, 2500); if (flecken) for (let i = 0; i < 6; i++) { const gr = g.createRadialGradient(rnd() * w, rnd() * h, 0, rnd() * w, rnd() * h, 60); gr.addColorStop(0, 'rgba(90,70,40,.18)'); gr.addColorStop(1, 'rgba(90,70,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, rep), roughness: .95 });

function textTex(txt, w, h, font, col, bg) { return ctex(w, h, (g) => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, w / 2, h / 2); }); }

function hantel(par, x, y, z, s, mat, griff) {   // Kurzhantel entlang x
  zyl(par, .018 * s, .018 * s, .3 * s, griff, x, y, z, [0, 0, Math.PI / 2], 10);
  for (const sx of [-1, 1]) zyl(par, .07 * s, .07 * s, .09 * s, mat, x + sx * .17 * s, y, z, [0, 0, Math.PI / 2], 6);
}
function langhantel(par, x, y, z, mat, chrom) {
  const g = new THREE.Group(); g.position.set(x, y, z); par.add(g);
  zyl(g, .016, .016, 2.2, chrom, 0, 0, 0, [0, 0, Math.PI / 2], 10);
  for (const sx of [-1, 1]) zyl(g, .03, .03, .06, chrom, sx * .7, 0, 0, [0, 0, Math.PI / 2], 10);
  g.userData.platten = [];
  for (let k = 0; k < 4; k++) for (const sx of [-1, 1]) { const r = [.225, .2, .17, .14][k]; const m = zyl(g, r, r, .045, k % 2 ? mat : std({ color: '#7a1c22', roughness: .5 }), sx * (.76 + k * .05), 0, 0, [0, 0, Math.PI / 2], 24); g.userData.platten.push({ m, k }); }
  return g;
}

export function welt(scene) {
  // ================= GYM
  const gy = new THREE.Group(); gy.position.copy(GYM); scene.add(gy);
  const boden = std({ map: ctex(512, 512, (g, w, h) => { rauschen(g, w, h, '#26282c', .1, 9000); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); } for (let i = 0; i < 900; i++) { g.fillStyle = ['rgba(200,60,60,.25)', 'rgba(80,120,200,.25)', 'rgba(255,255,255,.12)'][i % 3]; g.fillRect(rnd() * w, rnd() * h, 2, 2); } }, [8, 12]), roughness: .9 });
  plane(gy, 18, 26, boden, 0, 0, 0);
  const beton = wand('#5c6068', false, [4, 2]);
  box(gy, 18, 5, .2, beton, 0, 2.5, -10); box(gy, 18, 5, .2, beton, 0, 2.5, 13); box(gy, .2, 5, 26, beton, 8.5, 2.5, 0); box(gy, .2, 5, 26, beton, -8.5, 2.5, 0);
  // Akzentstreifen + Schriftzug
  box(gy, 18, .5, .05, basic({ color: '#e8b020' }), 0, 1.0, -9.88, { cast: false }); box(gy, .05, .5, 26, basic({ color: '#e8b020' }), 8.38, 1.0, 0, { cast: false });
  const logo = plane(gy, 7, 1.4, basic({ map: textTex('IRON CLUB', 1024, 200, '900 170px Inter', '#f2f2f2'), transparent: true }), 0, 3.2, -9.88, 0); logo.material.color.setScalar(.9);
  plane(gy, 3, 1.0, basic({ map: textTex('NO EXCUSES', 768, 256, 'italic 900 120px Inter', '#e8b020', '#1a1c20') }), 8.38, 3.0, -2, 0, -Math.PI / 2);
  // Decke + Lichtleisten
  box(gy, 18, .2, 26, std({ color: '#1a1b1e' }), 0, 4.6, 0, { cast: false });
  H.gymLichter = [];
  for (const z of [-7, -2, 3, 8]) for (const x of [-4, 0, 4]) { box(gy, 2.4, .06, .25, basic({ color: '#fff6e8' }), x, 4.48, z, { cast: false }); }
  for (const [x, z] of [[-3, -5], [3, -5], [-3, 3], [3, 3]]) { const l = new THREE.PointLight('#fff0dc', 11, 16, 1.2); l.position.set(x, 4.1, z); gy.add(l); H.gymLichter.push(l); }
  // Spiegelwand links
  const spiegel = new THREE.MeshStandardMaterial({ map: ctex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#8a96a4'); gr.addColorStop(.45, '#c8d2dc'); gr.addColorStop(.55, '#9aa6b2'); gr.addColorStop(1, '#6a7682'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(i * 60 - 40, h); g.lineTo(i * 60 + 60, 0); g.stroke(); } }), metalness: .3, roughness: .15 });
  for (let i = 0; i < 4; i++) { plane(gy, 2.9, 2.4, spiegel, -8.38, 1.9, -7.5 + i * 3.05, 0, Math.PI / 2); box(gy, .06, 2.5, .06, std({ color: '#222' }), -8.36, 1.9, -9 + i * 3.05); }
  // Kurzhantel-Ablage hinten
  const eisen = std({ color: '#2a2c32', roughness: .45, metalness: .5 }), chrom = std({ color: '#c8ccd2', roughness: .2, metalness: 1 }), gummi = std({ color: '#1c1d20', roughness: .7 });
  for (const yy of [.45, .85]) { box(gy, 5.2, .05, .45, eisen, -2.5, yy, -9.4); }
  for (const x of [-5, 0]) for (const zz of [-9.6, -9.2]) box(gy, .06, .9, .06, eisen, x, .45, zz);
  for (let i = 0; i < 10; i++) { const s = .75 + i * .06; hantel(gy, -4.7 + (i % 5) * 1.0 + .25, (i < 5 ? .52 : .92) + .05 * s, -9.4, s, gummi, chrom); }
  // Bankdrücken
  const polster = std({ color: '#1e2024', roughness: .6 });
  rbox(gy, .32, .1, 1.25, .03, polster, 2.5, .45, -4); box(gy, .08, .42, .08, eisen, 2.5, .21, -4.5); box(gy, .08, .42, .08, eisen, 2.5, .21, -3.5);
  for (const sx of [-1, 1]) { box(gy, .07, 1.25, .07, eisen, 2.5 + sx * .55, .62, -4.55); box(gy, .12, .04, .12, eisen, 2.5 + sx * .55, 1.12, -4.5); }
  H.bankStange = langhantel(gy, 2.5, 1.16, -4.5, gummi, chrom);
  // Power-Rack
  for (const [dx, dz] of [[-.65, -.65], [.65, -.65], [-.65, .65], [.65, .65]]) box(gy, .09, 2.5, .09, eisen, 5.6 + dx, 1.25, -6.6 + dz);
  for (const dz of [-.65, .65]) box(gy, 1.4, .09, .09, eisen, 5.6, 2.45, -6.6 + dz); for (const dx of [-.65, .65]) box(gy, .09, .09, 1.4, eisen, 5.6 + dx, 2.45, -6.6);
  langhantel(gy, 5.6, 1.45, -6.95, gummi, chrom).rotation.y = 0;
  rbox(gy, 2, .03, 2, .01, std({ color: '#3a2c20', roughness: .8 }), 5.6, .015, -6.6);
  // Hantelbank für Curls
  rbox(gy, .32, .1, 1.2, .03, polster, -5.2, .45, -1.5); box(gy, .3, .4, .1, eisen, -5.2, .2, -2); box(gy, .3, .4, .1, eisen, -5.2, .2, -1);
  // Kettlebells
  for (let i = 0; i < 6; i++) { const r = .1 + i * .015, x = -7.6, z = -6 + i * .5; kugel(gy, r, gummi, x, r, z); const ring = new THREE.Mesh(new THREE.TorusGeometry(r * .55, r * .14, 6, 16, Math.PI), gummi); ring.position.set(x, r * 1.85, z); ring.rotation.y = Math.PI / 2; gy.add(ring); }
  // Laufbänder rechts
  for (let i = 0; i < 3; i++) { const z = 2 + i * 1.8; rbox(gy, .8, .2, 1.8, .05, gummi, 7, .1, z); box(gy, .7, .02, 1.5, std({ color: '#111' }), 7, .21, z); for (const sx of [-1, 1]) box(gy, .05, 1.2, .05, eisen, 7 + sx * .35, .7, z - .75); rbox(gy, .8, .35, .12, .03, eisen, 7, 1.35, z - .8); box(gy, .4, .22, .02, basic({ color: '#3a8aff' }), 7, 1.4, z - .73, { cast: false }); }
  // Kabelzug-Station
  box(gy, 1.6, 2.4, .5, eisen, -2, 1.2, -9.5 + .1).position.z = -7.0; for (let i = 0; i < 12; i++) box(gy, .3, .05, .2, gummi, -2, .3 + i * .07, -6.7);
  // Spinde + Uhr + Wasserspender
  for (let i = 0; i < 6; i++) { box(gy, .5, 2, .5, std({ color: ['#3a5a8a', '#34507a'][i % 2], roughness: .5, metalness: .3 }), 8.1, 1, 7.5 + i * .52 - 1); }
  zyl(gy, .3, .3, .05, std({ color: '#f2f2f2' }), 3.5, 3.4, -9.86, [Math.PI / 2, 0, 0], 32);
  H.uhrZeiger = box(gy, .02, .22, .01, std({ color: '#111' }), 3.5, 3.48, -9.82, { cast: false });
  rbox(gy, .35, 1.1, .35, .04, std({ color: '#e8e8ea' }), -7.9, .55, 4); zyl(gy, .14, .14, .4, std({ color: '#6ab0e8', transparent: true, opacity: .7 }), -7.9, 1.3, 4, null, 16);
  // Hantelscheiben-Ständer
  for (let i = 0; i < 5; i++) zyl(gy, .22 - i * .02, .22 - i * .02, .05, i % 2 ? gummi : std({ color: '#7a1c22' }), -0.5 + i * .08, .25, -8.9, [0, 0, Math.PI / 2], 24);

  // ================= PRODUKT-STUDIO
  const sd = new THREE.Group(); sd.position.copy(STUDIO); scene.add(sd);
  const hinter = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 10, 48, 1, true, Math.PI * .6, Math.PI * .8), std({ map: ctex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a1a12'); gr.addColorStop(.6, '#6a4630'); gr.addColorStop(1, '#3a2418'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), side: THREE.BackSide, roughness: 1 }));
  hinter.position.set(0, 5, 2); hinter.rotation.y = Math.PI; sd.add(hinter);
  plane(sd, 30, 30, std({ color: '#3a2418', roughness: .9 }), 0, 0, 0);
  zyl(sd, .9, .95, 1.0, std({ color: '#e8dccb', roughness: .5 }), 0, .5, 0, null, 48);
  zyl(sd, .96, .96, .04, std({ color: '#c9a070', metalness: .6, roughness: .3 }), 0, 1.0, 0, null, 48);
  const tex = new THREE.TextureLoader().load('produkt.png'); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  H.pouch = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.17), new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: .5, roughness: .45, side: THREE.DoubleSide }));
  H.pouch.geometry.translate(0, .585, 0); H.pouch.position.set(0, 1.02, -.1); H.pouch.castShadow = true; H.pouch.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .5 }); sd.add(H.pouch);
  // Bohnen + Eiswürfel + Eiskaffee-Glas
  const bohne = std({ color: '#3a2214', roughness: .4 });
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = .45 + rnd() * .4; kugel(sd, .03, bohne, Math.cos(a) * r, 1.04, Math.sin(a) * r * .8 + .15, 1.3, .7, .9).rotation.y = rnd() * 3; }
  const eis = new THREE.MeshStandardMaterial({ color: '#e8f4ff', transparent: true, opacity: .55, roughness: .05, metalness: .1 });
  for (let i = 0; i < 5; i++) { const m = rbox(sd, .09, .09, .09, .015, eis, -.55 + rnd() * .2 + (i > 2 ? 1 : 0), 1.07, .35 + rnd() * .2); m.rotation.set(rnd(), rnd(), rnd()); }
  zyl(sd, .13, .11, .36, new THREE.MeshStandardMaterial({ color: '#f0f6ff', transparent: true, opacity: .3, roughness: .05 }), .62, 1.2, .1, null, 24);
  zyl(sd, .12, .1, .28, std({ color: '#b07a4a', roughness: .3 }), .62, 1.16, .1, null, 24);
  H.studioSpot = new THREE.SpotLight('#fff0dc', 12, 12, .45, .5, 1.2); H.studioSpot.position.set(1.5, 4.5, 3); H.studioSpot.target.position.set(0, 1.4, 0); H.studioSpot.castShadow = true; sd.add(H.studioSpot, H.studioSpot.target);
  const rim = new THREE.PointLight('#ffb070', 6, 6, 1.5); rim.position.set(-1.6, 2.2, -1); sd.add(rim);
  return H;
}

export function animWelt(t, o = {}) {
  const n = o.platten ?? 1;
  for (const { m, k } of H.bankStange.userData.platten) m.visible = k < n;
  H.uhrZeiger.rotation.z = -t * .6;
  H.pouch.rotation.y = o.pouchRot ?? Math.sin(t * .8) * .18;
}
