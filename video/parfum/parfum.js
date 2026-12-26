// 3D-Welt "Parfüm-Werbung": Fahrstuhl + Flur, Produktstudio mit drei Flaschen
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function ctex(w, h, f, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } t.c = c; return t; }
const std = (o) => new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, ...o });
function box(par, w, h, d, mat, x, y, z, opt = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = opt.cast ?? true; m.receiveShadow = true; par.add(m); return m; }
function zyl(par, r1, r2, h, mat, x, y, z, rot, seg = 20) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
function plane(par, w, h, mat, x, y, z, rx = -Math.PI / 2, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; par.add(m); return m; }
const rauschen = (g, w, h, base, amp, n = 4000) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = (rnd() - .5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const AUFZUG = V3(0, 0, 0), STUDIO = V3(60, 0, 0);
export const H = {};

// ---------- Flasche (nach dem Produktfoto, eigene 3D-Umsetzung)
function etikett(name, sub, dunkel) {
  return ctex(256, 400, (g, w, h) => {
    g.fillStyle = dunkel ? '#111114' : '#f7f6f2'; g.fillRect(0, 0, w, h);
    const c = dunkel ? '#f2f2f2' : '#1a1a1a'; g.fillStyle = c; g.textAlign = 'center';
    g.font = '600 34px Georgia, serif'; g.fillText('ASSEEK', w / 2, 62); g.font = '16px Georgia, serif'; g.fillText('®', w / 2 + 64, 44);
    g.font = '18px Georgia, serif'; g.fillText('LUXURY', w / 2, 96);
    g.font = name.length > 4 ? '44px Georgia, serif' : '56px Georgia, serif'; g.fillText(name, w / 2, 190);
    if (sub) { g.font = '28px Georgia, serif'; g.fillText(sub, w / 2, 226); }
    g.font = '15px Georgia, serif'; ['SCIENCE', 'ENHANCED', 'COLOGNE'].forEach((s, i) => g.fillText(s, w / 2, 290 + i * 22));
    g.font = '14px Georgia, serif'; g.fillText('℮ 80ml   2.7 fl.oz', w / 2, 372);
  });
}
function flasche(par, o) {
  const g = new THREE.Group(); par.add(g);
  const W = .62, Hh = o.hoch || .8, D = .4;
  const glas = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .04, transmission: 1, thickness: .25, ior: 1.45, transparent: true, opacity: 1, clearcoat: 1, envMapIntensity: 1.4 });
  const huelle = new THREE.Mesh(new RoundedBoxGeometry(W, Hh, D, 5, .07), glas); huelle.position.y = Hh / 2; g.add(huelle);
  const fl = new THREE.MeshStandardMaterial({ color: o.farbe, roughness: .15, metalness: .1, emissive: o.farbe, emissiveIntensity: o.glimm ?? .12 });
  const fh = Hh * .86 - .1; const liq = new THREE.Mesh(new RoundedBoxGeometry(W - .05, fh, D - .05, 4, .05), fl); liq.position.y = .1 + fh / 2; g.add(liq);
  if (o.oben) { const fo = new THREE.MeshStandardMaterial({ color: o.oben, roughness: .15, metalness: .2, emissive: o.oben, emissiveIntensity: .15 }); const l2 = new THREE.Mesh(new RoundedBoxGeometry(W - .05, fh * .45, D - .05, 4, .05), fo); l2.position.y = .1 + fh * .78; g.add(l2); liq.scale.y = .6; liq.position.y = .1 + fh * .3; }
  const boden = new THREE.Mesh(new RoundedBoxGeometry(W - .02, .1, D - .02, 3, .04), new THREE.MeshPhysicalMaterial({ color: '#e8f0f0', roughness: .05, transmission: .9, thickness: .5, transparent: true })); boden.position.y = .05; g.add(boden);
  zyl(g, .09, .1, .08, glas, 0, Hh + .03, 0, null, 20);
  const kappeM = o.kappe === 'blau' ? std({ color: '#1f3fa8', metalness: .85, roughness: .25 }) : std({ color: '#0c0c0e', metalness: .3, roughness: .35 });
  const kH = o.kappeH || .32;
  zyl(g, .2, .2, .05, kappeM, 0, Hh + .08, 0, null, 32);
  const k = zyl(g, .15, .15, kH, kappeM, 0, Hh + .1 + kH / 2, 0, null, o.kappe === 'blau' ? 28 : 32);
  if (o.kappe === 'blau') { k.material = kappeM.clone(); k.material.flatShading = true; }
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(W * .42, Hh * .58), new THREE.MeshStandardMaterial({ map: etikett(o.name, o.sub, o.dunkel), roughness: .6 }));
  lab.position.set(0, Hh * .5, D / 2 + .004); g.add(lab);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  g.userData.hoehe = Hh + .1 + kH;
  return g;
}

export function welt(scene) {
  // ========== FAHRSTUHL + FLUR
  const az = new THREE.Group(); az.position.copy(AUFZUG); scene.add(az);
  const metall = std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#9aa0a6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.strokeStyle = `rgba(${rnd() < .5 ? '255,255,255' : '0,0,0'},.08)`; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.lineTo(w, y + (rnd() - .5) * 4); g.stroke(); } }, [2, 2]), metalness: .7, roughness: .35 });
  const bodenA = std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, '#2a2a2e', .15, 3000), [2, 2]), roughness: .5 });
  // Kabine 2.2 x 2.6 x 2.0 (offen nach +z)
  plane(az, 2.2, 2.0, bodenA, 0, .005, -1);
  box(az, 2.2, 2.6, .06, metall, 0, 1.3, -2.03); box(az, .06, 2.6, 2.0, metall, -1.13, 1.3, -1); box(az, .06, 2.6, 2.0, metall, 1.13, 1.3, -1);
  box(az, 2.2, .06, 2.0, std({ color: '#e8e8e8' }), 0, 2.63, -1);
  const licht = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshBasicMaterial({ color: '#fffaf0', toneMapped: false })); licht.rotation.x = Math.PI / 2; licht.position.set(0, 2.595, -1); az.add(licht);
  const kl = new THREE.PointLight('#fff6e8', 6, 6, 1.4); kl.position.set(0, 2.3, -1); az.add(kl);
  zyl(az, .025, .025, 2.0, std({ color: '#c9c9c9', metalness: .9, roughness: .2 }), 0, .95, -1.95, [0, 0, Math.PI / 2], 10);
  const panel = box(az, .25, .6, .03, std({ color: '#2a2a2a', metalness: .5 }), 1.08, 1.3, .3); panel.rotation.y = -Math.PI / 2;
  for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.CircleGeometry(.025, 12), new THREE.MeshBasicMaterial({ color: i === 2 ? '#ffb040' : '#d0d0d0', toneMapped: false })); b.position.set(1.06, 1.15 + i * .07, .3); b.rotation.y = -Math.PI / 2; az.add(b); }
  // Türen
  H.tueren = [];
  for (const s of [-1, 1]) { const t = box(az, 1.1, 2.4, .05, metall, s * .55, 1.2, .02); H.tueren.push([t, s]); }
  box(az, 2.6, .25, .2, metall, 0, 2.55, .05); box(az, .2, 2.6, .2, metall, -1.2, 1.3, .05); box(az, .2, 2.6, .2, metall, 1.2, 1.3, .05);
  // Flur
  const flurBoden = std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#d8d2c6'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, [8, 8]), roughness: .35 });
  plane(az, 30, 16, flurBoden, 0, 0, 8);
  const wandF = std({ color: '#3e4a5a', roughness: .8 });
  box(az, 13.7, 3.2, .2, wandF, -8.15, 1.6, .22); box(az, 13.7, 3.2, .2, wandF, 8.15, 1.6, .22); box(az, 2.6, .6, .2, wandF, 0, 2.9, .22);
  for (const x of [-4, 4]) { box(az, .8, 2.2, .06, std({ color: '#c8a46a' }), x, 1.1, .35); }
  const pf = new THREE.Group(); pf.position.set(-2.4, 0, 1.2); az.add(pf); zyl(pf, .22, .18, .45, std({ color: '#f2efe8' }), 0, .22, 0, null, 16); for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), std({ color: i % 2 ? '#3f7a3a' : '#5a9a4a' })); b.position.set((rnd() - .5) * .4, .6 + rnd() * .5, (rnd() - .5) * .4); pf.add(b); }
  for (const x of [-6, 0, 6]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .3), new THREE.MeshBasicMaterial({ color: '#fff8ec', toneMapped: false })); l.rotation.x = Math.PI / 2; l.position.set(x, 3.19, 3); az.add(l); }
  box(az, 30, .1, 16, std({ color: '#ecebe6' }), 0, 3.25, 8);
  // Rampenlicht für den "Main Character"-Auftritt
  H.spot = new THREE.SpotLight('#ffe0a0', 0, 12, .35, .5, 1); H.spot.position.set(0, 3.1, 3.5); H.spot.target.position.set(0, 0, 2); az.add(H.spot, H.spot.target);

  // ========== STUDIO
  const st = new THREE.Group(); st.position.copy(STUDIO); scene.add(st); H.st = st;
  H.bodenSt = std({ color: '#141218', roughness: .18, metalness: .4 });
  plane(st, 60, 60, H.bodenSt, 0, 0, 0);
  H.hinterTex = ctex(512, 1024, () => {});
  H.hinter = new THREE.Mesh(new THREE.PlaneGeometry(30, 22), new THREE.MeshBasicMaterial({ map: H.hinterTex, toneMapped: false, fog: false })); H.hinter.position.set(0, 9, -7); st.add(H.hinter);
  const sockel = std({ color: '#e9e8ec', roughness: .5 });
  box(st, 1.0, .9, 1.0, sockel, 0, .45, -.4); box(st, 1.0, .55, 1.0, sockel, -1.05, .275, .1); box(st, 1.0, .55, 1.0, sockel, 1.05, .275, .1);
  H.oud = flasche(st, { name: 'OUD', sub: 'MAN', farbe: '#d9780e', glimm: .35 }); H.oud.position.set(-1.05, .55, .15);
  H.goat = flasche(st, { name: 'g.o.a.t', farbe: '#18181c', oben: '#9a9aa2', dunkel: true, hoch: .9, trans: .2, glimm: 0 }); H.goat.position.set(0, .9, -.35);
  H.sky = flasche(st, { name: 'SKY', sub: 'MAN', farbe: '#8fc0ea', kappe: 'blau', glimm: .3, trans: .7 }); H.sky.position.set(1.05, .55, .15);
  H.flaschen = { oud: H.oud, goat: H.goat, sky: H.sky };
  for (const f of Object.values(H.flaschen)) f.userData.basis = f.position.clone();
  H.spots = [];
  for (const [x, c] of [[-3, '#ffffff'], [0, '#ffffff'], [3, '#ffffff']]) { const s = new THREE.SpotLight(c, 10, 14, .45, .6, 1.2); s.position.set(x, 6, 4); s.target.position.set(x * .4, .8, 0); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); st.add(s, s.target); H.spots.push(s); }
  H.rand = new THREE.PointLight('#ffffff', 6, 10, 1.5); H.rand.position.set(0, 2.5, -2.5); st.add(H.rand);
  for (const [x, c] of [[-1.05, '#ffa040'], [1.05, '#80c0ff']]) { const l = new THREE.PointLight(c, 3, 3, 1.5); l.position.set(x, 1.0, -.6); st.add(l); }
  // Geschenk
  H.geschenk = new THREE.Group(); st.add(H.geschenk);
  const rot = std({ color: '#b3182a', roughness: .4 }), gold = std({ color: '#e0b040', metalness: .8, roughness: .25 });
  box(H.geschenk, .9, .7, .9, rot, 0, .35, 0); box(H.geschenk, .95, .14, .95, rot, 0, .74, 0);
  box(H.geschenk, .12, .82, .97, gold, 0, .41, 0); box(H.geschenk, .97, .82, .12, gold, 0, .41, 0);
  for (const s of [-1, 1]) { const sch = new THREE.Mesh(new THREE.TorusGeometry(.14, .04, 8, 20), gold); sch.position.set(s * .12, .9, 0); sch.rotation.set(0, Math.PI / 2, s * .5); H.geschenk.add(sch); }
  H.geschenk.position.set(1.95, 0, 1.45); H.geschenk.rotation.y = -.4;
  // Schnee / Glitzer
  const glowT = ctex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  const n = 400, sg = new THREE.BufferGeometry(); H.flockBase = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) H.flockBase.set([(rnd() - .5) * 12, rnd() * 8, (rnd() - .5) * 8], i * 3);
  sg.setAttribute('position', new THREE.BufferAttribute(H.flockBase.slice(), 3));
  H.flocken = new THREE.Points(sg, new THREE.PointsMaterial({ map: glowT, size: .07, color: '#ffffff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); st.add(H.flocken);
  return H;
}

// Hintergrund-Stimmung des Studios
export function hintergrund(art, t) {
  const g = H.hinterTex.c.getContext('2d'), w = 512, h = 1024;
  const P = { dunkel: ['#2a2234', '#08070c'], oud: ['#ff9a3a', '#3a1404'], sky: ['#cfe8ff', '#4a86c8'], goat: ['#3a3a40', '#050506'], xmas: ['#3a0e18', '#0a0406'] }[art] || ['#2a2234', '#08070c'];
  const gr = g.createRadialGradient(w / 2, h * .55, 20, w / 2, h * .55, h * .7); gr.addColorStop(0, P[0]); gr.addColorStop(1, P[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (art === 'sky') { g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 9; i++) { const x = ((i * 97 + t * 14) % 700) - 100, y = 200 + (i * 53) % 400; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + k * 26, y + Math.sin(k) * 10, 30 + (k % 2) * 12, 0, 7); g.fill(); } } }
  if (art === 'oud') { for (let i = 0; i < 40; i++) { const x = (i * 131) % w, y = (h - ((i * 71 + t * 30) % h)); g.fillStyle = `rgba(255,${180 + (i % 5) * 10},90,${.15 + (i % 3) * .1})`; g.beginPath(); g.arc(x, y, 4 + (i % 4) * 3, 0, 7); g.fill(); } }
  if (art === 'goat') { const k = g.createRadialGradient(w / 2, h * .3, 0, w / 2, h * .3, 300); k.addColorStop(0, 'rgba(255,220,140,.5)'); k.addColorStop(1, 'rgba(255,220,140,0)'); g.fillStyle = k; g.fillRect(0, 0, w, h); }
  if (art === 'xmas') { for (let i = 0; i < 30; i++) { g.fillStyle = ['#ffd27a', '#ff6a6a', '#ffe0b0'][i % 3]; g.globalAlpha = .35 + .3 * Math.sin(t * 3 + i); g.beginPath(); g.arc((i * 113) % w, 120 + (i * 67) % 700, 4, 0, 7); g.fill(); } g.globalAlpha = 1; }
  H.hinterTex.needsUpdate = true;
}
export function animWelt(t, o = {}) {
  const tu = o.tuer ?? 1; for (const [m, s] of H.tueren) m.position.x = s * (.55 + 1.05 * tu);
  const p = H.flocken.geometry.attributes.position, b = H.flockBase;
  H.flocken.visible = !!o.flocken; H.flocken.material.size = o.flocken === 'glitzer' ? .05 : .08;
  for (let i = 0; i < p.count; i++) { p.array[i * 3] = b[i * 3] + Math.sin(t * .7 + i) * .3; p.array[i * 3 + 1] = (b[i * 3 + 1] - t * (o.flocken === 'glitzer' ? .15 : .6)) % 8; if (p.array[i * 3 + 1] < 0) p.array[i * 3 + 1] += 8; }
  p.needsUpdate = true;
  H.geschenk.visible = !!o.geschenk;
  H.spot.intensity = o.rampe ? 40 * o.rampe : 0;
}
