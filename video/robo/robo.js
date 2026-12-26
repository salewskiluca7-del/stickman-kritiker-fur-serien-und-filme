// 3D-Welten Saugroboter-Werbung: Wohnung + Studio. Eigene Designs.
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
export const WOHN = V3(0, 0, 0), STUDIO = V3(100, 0, 0);
export const H = {};
const holz = (base, rep) => std({ map: ctex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(0,0,0,${.06 + rnd() * .08})`; g.fillRect(0, i * 64, w, 2); for (let k = 0; k < 2; k++) g.fillRect(rnd() * w, i * 64, 2, 64); for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(${rnd() < .5 ? '255,255,255' : '0,0,0'},.05)`; g.beginPath(); const y = i * 64 + rnd() * 64; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 4, w * .6, y - 4, w, y + 2); g.stroke(); } } }, rep), roughness: .5 });
const wand = (base, rep = [3, 2]) => std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, base, .04, 2500), rep), roughness: .95 });

// Saugroboter (eigenes generisches Modell)
function roboter(par) {
  const g = new THREE.Group(); par.add(g);
  const weiss = std({ color: '#f4f5f7', roughness: .35 }), grau = std({ color: '#c9cdd2', roughness: .4 }), dunkel = std({ color: '#2a2c30', roughness: .6 }), silber = std({ color: '#e4e8ee', roughness: .25, metalness: .35 });
  zyl(g, .19, .19, .075, weiss, 0, .05, 0, null, 48);
  zyl(g, .192, .192, .02, grau, 0, .022, 0, null, 48);
  const bump = new THREE.Mesh(new THREE.CylinderGeometry(.196, .196, .05, 32, 1, true, -1.1, 2.2), dunkel); bump.position.set(0, .045, 0); g.add(bump);
  zyl(g, .175, .175, .004, std({ color: '#e6e8eb', roughness: .3 }), 0, .089, 0, null, 48);
  zyl(g, .05, .052, .03, silber, 0, .104, -.02, null, 32); zyl(g, .046, .046, .004, std({ color: '#f0f2f6', roughness: .2, metalness: .3 }), 0, .121, -.02, null, 32);
  rbox(g, .07, .008, .028, .004, grau, 0, .093, .1);
  // Seitenbürste vorne links
  const b = new THREE.Group(); b.position.set(-.13, .012, .12); g.add(b);
  for (let i = 0; i < 3; i++) { const s = box(b, .006, .004, .12, std({ color: '#9aa0a8' }), 0, 0, .06, { cast: false }); const p = new THREE.Group(); p.rotation.y = i * 2.09; p.add(s); b.add(p); }
  g.userData.buerste = b;
  // Laser-Strahl (für Scan-Szene)
  const strahl = new THREE.Mesh(new THREE.PlaneGeometry(3.5, .01), basic({ color: '#ff3040', transparent: true, opacity: .9 })); strahl.geometry.translate(1.75, 0, 0); strahl.position.set(0, .11, -.02); strahl.rotation.x = -Math.PI / 2; strahl.visible = false; g.add(strahl); g.userData.strahl = strahl;
  const ring = new THREE.Mesh(new THREE.RingGeometry(.2, .23, 48), basic({ color: '#5ad0ff', transparent: true, opacity: .0, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .005; g.add(ring); g.userData.ring = ring;
  return g;
}
export { roboter };

export function welt(scene) {
  // ================= WOHNUNG
  const wo = new THREE.Group(); wo.position.copy(WOHN); scene.add(wo);
  plane(wo, 12, 10, holz('#b78a5c', [4, 3]), 0, 0, 0);
  const wf = wand('#e9e2d6', [4, 2]);
  box(wo, 12, 3.2, .2, wf, 0, 1.6, -4.1); box(wo, .2, 3.2, 10, wf, -5.5, 1.6, 0); box(wo, .2, 3.2, 10, wf, 5.5, 1.6, 0);
  box(wo, 12, .12, .04, std({ color: '#fbf8f2' }), 0, .06, -3.99, { cast: false }); box(wo, .04, .12, 10, std({ color: '#fbf8f2' }), -5.39, .06, 0, { cast: false });
  box(wo, 12, .2, 10, std({ color: '#f4f1ea' }), 0, 3.2, 0, { cast: false });
  // Fenster links mit Abendhimmel
  const fen = basic({ map: ctex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6a8ac0'); gr.addColorStop(.6, '#f0b080'); gr.addColorStop(1, '#f6d0a0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#4a5a70'; for (let i = 0; i < 9; i++) { const bw = 20 + rnd() * 30, bh = 40 + rnd() * 90; g.fillRect(i * 30 - 10, h - bh, bw, bh); } }) });
  for (const z of [-1.6, 1.4]) { plane(wo, 1.6, 1.7, fen, -5.38, 1.65, z, 0, Math.PI / 2); box(wo, .08, 1.8, .08, std({ color: '#fff' }), -5.36, 1.65, z); box(wo, .08, .08, 1.7, std({ color: '#fff' }), -5.36, 1.65, z); box(wo, .1, 1.9, 1.8, std({ color: '#fff' }), -5.42, 1.65, z).scale.set(1, 1, 1);
    box(wo, .2, .06, 1.8, std({ color: '#fbf8f2' }), -5.3, .78, z); }
  // Vorhänge
  for (const z of [-2.6, -.6, .4, 2.4]) box(wo, .08, 2.6, .35, std({ color: '#8a9a7a', roughness: 1 }), -5.3, 1.75, z);
  // Teppich
  plane(wo, 4.2, 2.8, std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#c8b8a0', .08, 6000); g.strokeStyle = '#8a6a4a'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 3; g.strokeRect(30, 30, w - 60, h - 60); }), roughness: 1 }), -.3, .006, -1.2);
  // Sofa an der Rückwand
  const stoff = std({ color: '#5a6e8a', roughness: .95 }), stoff2 = std({ color: '#4c5e78', roughness: .95 });
  rbox(wo, 2.6, .42, .95, .08, stoff2, -.3, .25, -3.45); rbox(wo, 2.6, .8, .25, .1, stoff, -.3, .7, -3.88);
  for (const sx of [-1, 1]) rbox(wo, .25, .62, .95, .08, stoff, -.3 + sx * 1.35, .36, -3.45);
  for (const sx of [-.62, .62]) rbox(wo, 1.18, .14, .85, .07, stoff, -.3 + sx, .5, -3.42);
  for (const [x, c] of [[-1.2, '#e0a040'], [.7, '#d8d0c0']]) rbox(wo, .45, .42, .14, .08, std({ color: c, roughness: 1 }), x, .78, -3.62).rotation.z = .12;
  H.sofaSitz = .57;
  // Couchtisch
  const ht = holz('#6a4a30', [1, 1]);
  rbox(wo, 1.3, .06, .7, .02, ht, -.3, .42, -1.6); for (const [dx, dz] of [[-.55, -.28], [.55, -.28], [-.55, .28], [.55, .28]]) box(wo, .05, .4, .05, ht, -.3 + dx, .2, -1.6 + dz);
  zyl(wo, .05, .04, .1, std({ color: '#e8e4dc' }), -.05, .5, -1.55, null, 16); rbox(wo, .3, .03, .22, .01, std({ color: '#3a5a8a' }), -.6, .465, -1.7);
  // Regal + Pflanzen + Lampe
  for (let i = 0; i < 4; i++) box(wo, 1.2, .04, .32, ht, 3.6, .3 + i * .5, -3.82);
  for (const sx of [-1, 1]) box(wo, .04, 1.9, .32, ht, 3.6 + sx * .6, .95, -3.82);
  for (let i = 0; i < 9; i++) box(wo, .06, .3 + rnd() * .1, .22, std({ color: ['#a8402a', '#2a5a8a', '#d8b040', '#3a7a4a'][i % 4] }), 3.15 + i * .08, .5 + Math.floor(i / 5) * .5 + .15, -3.82);
  const topf = std({ color: '#d8cfc0', roughness: .7 }), blatt = std({ color: '#3f7a3a', roughness: .8 });
  for (const [x, z, s] of [[-2.2, -3.6, 1], [4.8, -1.0, 1.3], [-4.9, 3.2, 1.1]]) { zyl(wo, .18 * s, .14 * s, .35 * s, topf, x, .175 * s, z, null, 16); for (let k = 0; k < 7; k++) kugel(wo, .2 * s, blatt, x + (rnd() - .5) * .3 * s, (.5 + rnd() * .5) * s, z + (rnd() - .5) * .3 * s, 1, 1.6, .6).rotation.set(rnd(), rnd(), rnd()); }
  zyl(wo, .015, .015, 1.6, std({ color: '#222' }), -2.0, .8, -3.3, null, 8); zyl(wo, .15, .2, .05, std({ color: '#222' }), -2.0, .025, -3.3, null, 16);
  const schirm = zyl(wo, .12, .22, .28, std({ color: '#f4e8d0', emissive: '#f0c080', emissiveIntensity: .6 }), -2.0, 1.62, -3.3, null, 20);
  H.lampe = new THREE.PointLight('#ffd8a0', 4, 6, 1.5); H.lampe.position.set(-2.0, 1.55, -3.3); wo.add(H.lampe);
  // Bilder an der Wand
  for (const [x, c] of [[-1.0, '#c86a4a'], [.4, '#4a7aa0']]) { box(wo, .8, .6, .04, std({ color: '#2a2420' }), x, 1.85, -3.98); plane(wo, .7, .5, basic({ map: ctex(128, 96, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(w * .65, h * .4, 18, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * .4, h * .45); g.lineTo(w, h); g.fill(); }) }), x, 1.85, -3.955, 0); }
  // Küchenzeile rechts hinten
  for (let i = 0; i < 4; i++) { rbox(wo, .6, .88, .6, .01, std({ color: '#f2f0ec', roughness: .4 }), 5.1, .44, 1.0 + i * .62).rotation.y = 0; }
  box(wo, .64, .04, 2.6, std({ color: '#3a3836', roughness: .3 }), 5.1, .9, 1.93);
  // Ladestation
  rbox(wo, .26, .12, .1, .02, std({ color: '#f4f5f7', roughness: .35 }), 2.3, .06, -3.94);
  // Spur (gewischt) als Decal
  H.spurC = document.createElement('canvas'); H.spurC.width = H.spurC.height = 1024;
  H.spurT = new THREE.CanvasTexture(H.spurC); H.spurT.colorSpace = THREE.SRGBColorSpace;
  H.spur = plane(wo, 10, 8, new THREE.MeshStandardMaterial({ map: H.spurT, transparent: true, roughness: .15, metalness: 0, depthWrite: false }), 0, .004, 0);
  // Dreck
  H.dreck = [];
  const krume = std({ color: '#c89a50', roughness: .9 }), krume2 = std({ color: '#8a5a30', roughness: .9 }), fussel = std({ color: '#c4beb6', roughness: 1, transparent: true, opacity: .7 }), haarM = new THREE.MeshStandardMaterial({ color: '#2a1c14', roughness: .6 });
  for (let i = 0; i < 170; i++) {
    const x = -3.2 + rnd() * 6.2, z = -2.4 + rnd() * 4.6, art = i % 5; let m;
    if (art < 2) { m = box(wo, .025 + rnd() * .03, .015, .02 + rnd() * .03, art ? krume : krume2, x, .01, z, { cast: false }); m.rotation.y = rnd() * 3; }
    else if (art < 4) { m = kugel(wo, .014 + rnd() * .016, fussel, x, .008, z, 1.4, .45, 1.1); m.castShadow = false; }
    else { const c = new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(.05 + rnd() * .05, 0, .04 - rnd() * .08), V3(.1 + rnd() * .05, 0, rnd() * .08 - .04), V3(.16, 0, .02)]); m = new THREE.Mesh(new THREE.TubeGeometry(c, 12, .003, 4), haarM); m.position.set(x, .006, z); m.rotation.y = rnd() * 6; wo.add(m); }
    H.dreck.push({ m, x, z, y0: m.position.y });
  }
  H.robo = roboter(wo);

  // ================= STUDIO
  const sd = new THREE.Group(); sd.position.copy(STUDIO); scene.add(sd);
  const hinter = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 10, 48, 1, true, Math.PI * .6, Math.PI * .8), std({ map: ctex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a3a5a'); gr.addColorStop(.6, '#7a9ac8'); gr.addColorStop(1, '#3a4a6a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), side: THREE.BackSide, roughness: 1 }));
  hinter.position.set(0, 5, 2); hinter.rotation.y = Math.PI; sd.add(hinter);
  plane(sd, 30, 30, std({ color: '#2a3448', roughness: .6 }), 0, 0, 0);
  H.sockel = new THREE.Group(); H.sockel.position.set(0, 0, 0); sd.add(H.sockel);
  zyl(H.sockel, .7, .75, .5, std({ color: '#f2f4f8', roughness: .4 }), 0, .25, 0, null, 48);
  { const rg = new THREE.Mesh(new THREE.TorusGeometry(.74, .015, 8, 64), basic({ color: '#5ad0ff' })); rg.rotation.x = Math.PI / 2; rg.position.y = .5; H.sockel.add(rg); }
  H.studioRobo = roboter(H.sockel); H.studioRobo.position.y = .515; H.studioRobo.scale.setScalar(2.2);
  H.studioSpot = new THREE.SpotLight('#ffffff', 14, 12, .45, .5, 1.2); H.studioSpot.position.set(1.5, 4.5, 3); H.studioSpot.target.position.set(0, .6, 0); H.studioSpot.castShadow = true; sd.add(H.studioSpot, H.studioSpot.target);
  const rim = new THREE.PointLight('#7ac8ff', 8, 6, 1.5); rim.position.set(-1.6, 1.8, -1); sd.add(rim);
  return H;
}

let spurPunkte = null;
// o.robo: {x,z,ry,laser,ring}; o.dreck: 0 = weg, 1 = da; o.geputzt(x,z) => bool; o.spur: [[x,z],...]; o.studioRot
export function animWelt(t, o = {}) {
  const r = o.robo; H.robo.visible = !!r;
  if (r) { H.robo.position.set(r.x, 0, r.z); H.robo.rotation.y = r.ry ?? 0; H.robo.userData.buerste.rotation.y = t * (r.fahrt === false ? 2 : 25); H.robo.userData.strahl.visible = !!r.laser; H.robo.userData.strahl.rotation.z = 0; H.robo.userData.strahl.parent.rotation; if (r.laser) H.robo.userData.strahl.rotation.set(-Math.PI / 2, 0, t * 9); H.robo.userData.ring.material.opacity = r.ring ?? 0; }
  for (const d of H.dreck) {
    let v = (o.dreck ?? 0) > 0;
    let k = 1;
    if (v && o.saug) { k = o.saug(d.x, d.z); v = k > 0; }
    d.m.visible = v; if (v) { d.m.scale.setScalar(1); if (k < 1) { d.m.scale.setScalar(Math.max(.05, k)); } }
  }
  const sp = o.spur || null;
  if (sp !== spurPunkte) { spurPunkte = sp; const g = H.spurC.getContext('2d'); g.clearRect(0, 0, 1024, 1024);
    if (sp && sp.length > 1) { g.lineCap = g.lineJoin = 'round'; g.strokeStyle = 'rgba(60,35,12,.42)'; g.lineWidth = .3 / 10 * 1024; g.beginPath(); sp.forEach(([x, z], i) => { const px = (x + 5) / 10 * 1024, py = (z + 4) / 8 * 1024; i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke(); }
    H.spurT.needsUpdate = true; }
  H.studioRobo.rotation.y = o.studioRot ?? t * .5;
  H.studioRobo.userData.buerste.rotation.y = t * 20;
}
