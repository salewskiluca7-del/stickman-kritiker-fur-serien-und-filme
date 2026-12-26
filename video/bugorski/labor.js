// 3D-Welt: Beschleunigertunnel, Kontrollraum, Institut außen, Moskauer Klinik, Büro
import * as THREE from 'three';

let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function ctex(w, h, f, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } t.c = c; return t; }
const std = (o) => new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, ...o });
function box(par, w, h, d, mat, x, y, z, opt = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = opt.cast ?? true; m.receiveShadow = true; if (opt.ry) m.rotation.y = opt.ry; par.add(m); return m; }
function zyl(par, r1, r2, h, mat, x, y, z, rot, seg = 20) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
// Raum ohne Schattenwurf der Hülle (Licht fällt durch Decke/Wände)
function raum(par, cx, cz, w, d, h, wand, boden, decke, offen = []) {
  const add = (geo, mat, x, y, z, rx = 0, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; m.castShadow = false; par.add(m); return m; };
  add(new THREE.PlaneGeometry(w, d), boden, cx, 0, cz, -Math.PI / 2);
  if (decke) add(new THREE.PlaneGeometry(w, d), decke, cx, h, cz, Math.PI / 2);
  if (!offen.includes('n')) add(new THREE.PlaneGeometry(w, h), wand, cx, h / 2, cz - d / 2, 0, 0);
  if (!offen.includes('s')) add(new THREE.PlaneGeometry(w, h), wand, cx, h / 2, cz + d / 2, 0, Math.PI);
  if (!offen.includes('w')) add(new THREE.PlaneGeometry(d, h), wand, cx - w / 2, h / 2, cz, 0, Math.PI / 2);
  if (!offen.includes('o')) add(new THREE.PlaneGeometry(d, h), wand, cx + w / 2, h / 2, cz, 0, -Math.PI / 2);
}
const rauschen = (g, w, h, base, amp, n = 4000) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = (rnd() - .5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } };

export const TUN = { x0: 0, pipeX: .55, pipeY: 1.42, gapZ: -12, gapL: 1.5 };
export const CR = V3(40, 0, 0), EX = V3(-80, 0, 0), HO = V3(100, 0, 0), OF = V3(140, 0, 0);
function V3(x, y, z) { return new THREE.Vector3(x, y, z); }
export const H = {}; // Handles

export function strahlZeichen(g, x, y, r) { // Strahlenwarnzeichen
  g.save(); g.translate(x, y); g.beginPath(); g.moveTo(0, -r * 1.25); g.lineTo(r * 1.1, r * .75); g.lineTo(-r * 1.1, r * .75); g.closePath(); g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = r * .1; g.strokeStyle = '#1b1720'; g.stroke();
  g.translate(0, r * .12); g.fillStyle = '#1b1720'; for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 3; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r * .55, a - .52, a + .52); g.closePath(); g.fill(); } g.beginPath(); g.arc(0, 0, r * .12, 0, 7); g.fillStyle = '#f2c230'; g.fill(); g.beginPath(); g.arc(0, 0, r * .08, 0, 7); g.fillStyle = '#1b1720'; g.fill(); g.restore();
}

export function labor(scene) {
  // ---------- Materialien
  const beton = std({ map: ctex(512, 512, (g, w, h) => { rauschen(g, w, h, '#9a9a94', .12, 9000); g.strokeStyle = 'rgba(40,40,40,.25)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); }, [6, 2]), roughness: .95 });
  const betonBoden = std({ map: ctex(512, 512, (g, w, h) => { rauschen(g, w, h, '#7d7f80', .1, 9000); g.strokeStyle = 'rgba(30,30,30,.3)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); }, [3, 30]), roughness: .9 });
  const streifen = std({ map: ctex(256, 64, (g, w, h) => { g.fillStyle = '#f2c230'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b1720'; for (let i = -2; i < 10; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 - 16, h); g.lineTo(i * 32 - 32, h); g.closePath(); g.fill(); } }, [40, 1]) });
  const rohr = std({ color: '#c9ccd0', metalness: .85, roughness: .3 });
  const rohrD = std({ color: '#8a9096', metalness: .8, roughness: .4 });
  const magR = std({ color: '#c2352c', roughness: .5, metalness: .2 }), magB = std({ color: '#2d5ea8', roughness: .5, metalness: .2 }), magG = std({ color: '#e0a92a', roughness: .5, metalness: .2 });
  const kupfer = std({ color: '#b8723a', metalness: .8, roughness: .35 });
  const eisen = std({ color: '#4a4f56', metalness: .6, roughness: .5 });
  const gruen = std({ color: '#5f7a66', roughness: .7 }); // sowjetisches Gerätegrün
  const kabel = [std({ color: '#222' }), std({ color: '#7a2a20' }), std({ color: '#2a3a6a' }), std({ color: '#c9a23a' })];
  const licht = new THREE.MeshBasicMaterial({ color: '#fff6e0', toneMapped: false });
  const warnZ = std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#e8e4da'; g.fillRect(0, 0, w, h); strahlZeichen(g, 128, 110, 70); g.fillStyle = '#c2302a'; g.font = '900 34px Inter'; g.textAlign = 'center'; g.fillText('ОПАСНО', 128, 230); }) });

  // ---------- TUNNEL (x um 0, z von +8 bis -70)
  const tun = new THREE.Group(); scene.add(tun);
  raum(tun, 0, -31, 6.4, 78, 3.8, beton, betonBoden, beton);
  // Bodenstreifen
  for (const x of [-1.2, 1.9]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.18, 78), streifen); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI / 2; m.position.set(x, .005, -31); m.material.map.repeat.set(1, 40); m.receiveShadow = true; tun.add(m); }
  // Deckenlampen
  for (let z = 6; z > -70; z -= 4) { const m = new THREE.Mesh(new THREE.BoxGeometry(.18, .05, 1.6), licht); m.position.set(-.6, 3.76, z); tun.add(m); }
  // Strahlrohr mit Magneten, Lücke bei gapZ
  const P = TUN, gz0 = P.gapZ + P.gapL / 2, gz1 = P.gapZ - P.gapL / 2;
  zyl(tun, .085, .085, 8 - gz0, rohr, P.pipeX, P.pipeY, (8 + gz0) / 2, [Math.PI / 2, 0, 0]);
  zyl(tun, .085, .085, gz1 + 70, rohr, P.pipeX, P.pipeY, (gz1 - 70) / 2, [Math.PI / 2, 0, 0]);
  for (const z of [gz0, gz1]) zyl(tun, .17, .17, .08, rohrD, P.pipeX, P.pipeY, z, [Math.PI / 2, 0, 0]);
  const mags = [magR, magB, magG];
  let k = 0;
  for (let z = 6; z > -70; z -= 3.2) {
    if (Math.abs(z - P.gapZ) < 2.2) continue;
    const m = mags[k++ % 3];
    box(tun, .9, .95, 1.3, m, P.pipeX, P.pipeY, z);
    box(tun, .96, .2, 1.36, eisen, P.pipeX, P.pipeY + .55, z); box(tun, .96, .2, 1.36, eisen, P.pipeX, P.pipeY - .55, z);
    zyl(tun, .2, .2, .3, kupfer, P.pipeX - .5, P.pipeY, z, [0, 0, Math.PI / 2], 16);
    box(tun, .7, P.pipeY - .65, .9, gruen, P.pipeX, (P.pipeY - .65) / 2, z);
  }
  // Ständer unter dem Rohr
  for (let z = 7.5; z > -70; z -= 1.6) { if (Math.abs(z - P.gapZ) < 1.0) continue; zyl(tun, .03, .03, P.pipeY, eisen, P.pipeX, P.pipeY / 2, z, null, 8); }
  // Messgerät an der Lücke (offener Rahmen + Gerätekasten daneben)
  const gr = new THREE.Group(); tun.add(gr); gr.position.set(P.pipeX, P.pipeY, P.gapZ);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.06, .06, P.gapL - .1), eisen); b.position.set(sx * .3, sy * .3, 0); b.castShadow = true; gr.add(b); }
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.06, .66, .06), eisen); b.position.set(sx * .3, 0, sz * (P.gapL / 2 - .08)); b.castShadow = true; gr.add(b); }
  box(tun, .55, 1.0, .9, gruen, P.pipeX + .75, .5, P.gapZ); // Tisch/Gerät
  const geraetC = ctex(256, 192, () => {}); H.geraetTex = geraetC;
  const geraet = box(tun, .5, .38, .55, std({ color: '#5f7a66' }), P.pipeX + .78, 1.19, P.gapZ);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(.5, .36), new THREE.MeshBasicMaterial({ map: geraetC, toneMapped: false })); front.position.set(P.pipeX + .52, 1.19, P.gapZ); front.rotation.y = -Math.PI / 2; tun.add(front);
  H.geraetLampe = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 8), new THREE.MeshBasicMaterial({ color: '#ff3a2a', toneMapped: false })); H.geraetLampe.position.set(P.pipeX + .78, 1.43, P.gapZ + .18); tun.add(H.geraetLampe);
  // Kabeltrassen an beiden Wänden
  for (const [x, s] of [[-3.1, 1], [3.1, -1]]) for (let i = 0; i < 4; i++) zyl(tun, .035, .035, 78, kabel[i], x + s * .05, 2.7 - i * .09, -31, [Math.PI / 2, 0, 0], 6);
  for (const x of [-3.0, 3.0]) box(tun, .3, .03, 78, eisen, x, 2.75, -31, { cast: false });
  // Rohre an der Wand rechts
  zyl(tun, .1, .1, 78, std({ color: '#3f6a8a', roughness: .5 }), 2.95, .45, -31, [Math.PI / 2, 0, 0], 12);
  // Warnzeichen
  for (let z = 4; z > -70; z -= 9) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.7, .7), warnZ); m.position.set(-3.18, 1.8, z); m.rotation.y = Math.PI / 2; tun.add(m); }
  // Rundumleuchten
  H.warn = [];
  for (let z = 2; z > -70; z -= 7) {
    const g = new THREE.Group(); g.position.set(-3.05, 3.15, z); tun.add(g);
    const fuss = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .06, 12), eisen); fuss.rotation.z = Math.PI / 2; g.add(fuss);
    const kap = new THREE.Mesh(new THREE.SphereGeometry(.09, 14, 10), new THREE.MeshBasicMaterial({ color: '#ff8a1a', toneMapped: false, transparent: true, opacity: .95 })); kap.position.x = .1; g.add(kap);
    const kegel = new THREE.Mesh(new THREE.ConeGeometry(.6, 2.6, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#ff7a1a', transparent: true, opacity: .14, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }));
    kegel.geometry.translate(0, -1.3, 0); const rot = new THREE.Group(); rot.position.x = .1; rot.add(kegel); g.add(rot);
    H.warn.push({ kap, rot, kegel });
  }
  // Der Strahl (unsichtbar bis gebraucht) – heller Kern + Halo, entlang z
  const strahlMat = new THREE.MeshBasicMaterial({ color: '#ff5a3a', toneMapped: false, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
  const haloMat = new THREE.MeshBasicMaterial({ color: '#ff2a1a', toneMapped: false, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false });
  const kern = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 1, 10), strahlMat); kern.rotation.x = Math.PI / 2;
  const halo = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 1, 14), haloMat); halo.rotation.x = Math.PI / 2;
  H.strahl = new THREE.Group(); H.strahl.add(kern, halo); H.strahl.position.set(P.pipeX, P.pipeY, 0); tun.add(H.strahl); H.strahl.visible = false;
  H.strahlMat = strahlMat; H.haloMat = haloMat;
  H.setStrahl = (z0, z1, a) => { H.strahl.visible = a > 0; const l = Math.abs(z1 - z0); H.strahl.scale.set(1, 1, 1); kern.scale.set(1, l, 1); halo.scale.set(1 + a * .5, l, 1 + a * .5); H.strahl.position.z = (z0 + z1) / 2; strahlMat.opacity = a; haloMat.opacity = .35 * a; };
  H.strahlLicht = new THREE.PointLight('#ff4a2a', 0, 6, 1.5); H.strahlLicht.position.set(P.pipeX, P.pipeY, P.gapZ); tun.add(H.strahlLicht);

  // ---------- KONTROLLRAUM
  const cr = new THREE.Group(); cr.position.copy(CR); scene.add(cr);
  const wandCR = std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#c9c3a8'; g.fillRect(0, 0, w, h); g.fillStyle = '#6f8a78'; g.fillRect(0, h * .62, w, h * .38); g.fillStyle = '#3d4a40'; g.fillRect(0, h * .6, w, 5); }, [4, 1]) });
  const parkett = std({ map: ctex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { g.fillStyle = `hsl(28,${35 + rnd() * 10}%,${30 + rnd() * 10}%)`; g.fillRect(j * 64, i * 32, 64, 32); g.strokeStyle = 'rgba(0,0,0,.3)'; g.strokeRect(j * 64, i * 32, 64, 32); } }, [6, 6]) });
  raum(cr, 0, 0, 10, 8, 3.2, wandCR, parkett, std({ color: '#e8e4d8' }));
  // Pultreihe an der Rückwand
  const pultM = std({ color: '#8a9a88', roughness: .6 }), pultD = std({ color: '#3a4440', roughness: .6 });
  H.crt = [];
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.7;
    box(cr, 1.6, .8, .8, pultM, x, .4, -3.4);
    const schr = box(cr, 1.6, .06, .7, pultD, x, .9, -3.55); schr.rotation.x = .35;
    box(cr, 1.6, 1.3, .4, pultM, x, 1.55, -3.8);
    // Bildschirm
    const tex = ctex(256, 192, () => {}); const scr = new THREE.Mesh(new THREE.PlaneGeometry(.62, .46), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(x - .35, 1.7, -3.59); cr.add(scr);
    H.crt.push(tex);
    // Lämpchenfelder (Canvas)
    const lt = ctex(256, 128, () => {}); const lp = new THREE.Mesh(new THREE.PlaneGeometry(.6, .3), new THREE.MeshBasicMaterial({ map: lt, toneMapped: false })); lp.position.set(x + .4, 1.72, -3.59); cr.add(lp); (H.lampenTex ||= []).push(lt);
    // Drehknöpfe
    for (let j = 0; j < 5; j++) zyl(cr, .03, .03, .04, std({ color: '#1b1720' }), x - .6 + j * .3, .95, -3.5, [.35 + Math.PI / 2, 0, 0], 10);
  }
  // großes Schaltbild an der Wand oben
  const plan = ctex(1024, 256, (g, w, h) => { g.fillStyle = '#2a3430'; g.fillRect(0, 0, w, h); g.strokeStyle = '#9fd0a8'; g.lineWidth = 6; g.beginPath(); g.ellipse(w / 2, h / 2, 380, 90, 0, 0, 7); g.stroke(); g.fillStyle = '#e8e4d8'; g.font = '700 30px Inter'; g.fillText('У-70', 40, 50); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.fillStyle = i % 3 ? '#4a8a5a' : '#c2352c'; g.fillRect(w / 2 + Math.cos(a) * 380 - 8, h / 2 + Math.sin(a) * 90 - 8, 16, 16); } });
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.15), new THREE.MeshBasicMaterial({ map: plan, toneMapped: false })); pm.position.set(0, 2.75, -3.98); cr.add(pm);
  // Alarmleuchte
  H.alarm = new THREE.Mesh(new THREE.SphereGeometry(.16, 16, 10), new THREE.MeshBasicMaterial({ color: '#552020', toneMapped: false })); H.alarm.position.set(4.2, 2.8, -3.9); cr.add(H.alarm);
  H.alarmLicht = new THREE.PointLight('#ff2a1a', 0, 9, 1.2); H.alarmLicht.position.set(4.0, 2.6, -3.3); cr.add(H.alarmLicht);
  // Stühle + Tisch mit Teeglas
  for (const x of [-1.7, 1.7]) { box(cr, .5, .06, .5, pultD, x, .48, -2.4); zyl(cr, .03, .03, .46, eisen, x, .24, -2.4, null, 8); }
  box(cr, 1.2, .05, .7, std({ color: '#7a5434' }), -3.6, .74, -.5); for (const dx of [-.5, .5]) for (const dz of [-.28, .28]) box(cr, .05, .74, .05, eisen, -3.6 + dx, .37, -.5 + dz);
  zyl(cr, .04, .035, .1, std({ color: '#d0a050', transparent: true, opacity: .8 }), -3.4, .82, -.5, null, 12);
  // Fenster mit Aussicht (Hintergrund)
  const fen = ctex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8ab8e0'); gr.addColorStop(1, '#dce8ef'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#5a7a4a'; g.fillRect(0, h * .7, w, h * .3); for (let i = 0; i < 18; i++) { g.fillStyle = '#3f5f3a'; g.beginPath(); g.ellipse(rnd() * w, h * .7, 20 + rnd() * 20, 50 + rnd() * 30, 0, 0, 7); g.fill(); } g.strokeStyle = '#e8e4d8'; g.lineWidth = 12; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); });
  const fm = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: fen })); fm.position.set(-4.98, 1.8, 1); fm.rotation.y = Math.PI / 2; cr.add(fm);
  for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.4, .05, .2), licht); l.position.set(-3 + i * 3, 3.17, -1); cr.add(l); }

  // ---------- INSTITUT AUSSEN
  const ex = new THREE.Group(); ex.position.copy(EX); scene.add(ex);
  const gras = std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, '#6d8f4a', .18, 6000), [40, 40]) });
  const g0 = new THREE.Mesh(new THREE.PlaneGeometry(110, 200), gras); g0.rotation.x = -Math.PI / 2; g0.receiveShadow = true; ex.add(g0);
  const asph = std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, '#55565a', .15, 6000), [2, 30]) });
  const weg = new THREE.Mesh(new THREE.PlaneGeometry(5, 60), asph); weg.rotation.x = -Math.PI / 2; weg.position.set(0, .01, -2); weg.receiveShadow = true; ex.add(weg);
  const fassade = std({ map: ctex(1024, 256, (g, w, h) => { rauschen(g, w, h, '#d8d2c2', .08, 5000); for (let r = 0; r < 3; r++) for (let i = 0; i < 20; i++) { g.fillStyle = '#3a4a5a'; g.fillRect(14 + i * 50.5, 24 + r * 78, 34, 48); g.fillStyle = 'rgba(200,220,240,.35)'; g.fillRect(14 + i * 50.5, 24 + r * 78, 34, 14); } }) });
  const bau = box(ex, 44, 11, 12, [std({ color: '#cfc9b8' }), std({ color: '#cfc9b8' }), std({ color: '#8a8478' }), std({ color: '#8a8478' }), fassade, std({ color: '#cfc9b8' })], 0, 5.5, -34);
  box(ex, 8, 4, 3, std({ color: '#bdb6a4' }), 0, 2, -26.5); // Eingangsvorbau
  box(ex, 3, 2.6, .1, std({ color: '#3a3430' }), 0, 1.3, -24.95, { cast: false });
  const schild = ctex(1024, 128, (g, w, h) => { g.fillStyle = '#c2302a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2d24a'; g.font = '900 70px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ИНСТИТУТ ФИЗИКИ ВЫСОКИХ ЭНЕРГИЙ', w / 2, h / 2 + 4); });
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(14, 1.75), new THREE.MeshBasicMaterial({ map: schild })); sm.position.set(0, 9.4, -27.95); ex.add(sm);
  // Stern
  const st = ctex(256, 256, (g) => { g.translate(128, 128); g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 48 : 120, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = '#c2302a'; g.fill(); g.lineWidth = 10; g.strokeStyle = '#f2d24a'; g.stroke(); });
  const stm = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: st, transparent: true })); stm.position.set(0, 13, -27.9); ex.add(stm);
  box(ex, .3, 2.4, .3, eisen, 0, 12, -28.2);
  // Birken
  const rinde = std({ map: ctex(64, 256, (g, w, h) => { g.fillStyle = '#eeeae0'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2622'; for (let i = 0; i < 26; i++) g.fillRect(rnd() * w * .7, rnd() * h, 10 + rnd() * 20, 3 + rnd() * 4); }) });
  const laub = [std({ color: '#6f9a3e' }), std({ color: '#86ad4a' }), std({ color: '#5a8434' })];
  const birke = (x, z, s) => { zyl(ex, .12 * s, .17 * s, 7 * s, rinde, x, 3.5 * s, z, null, 10); for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry((1.3 + rnd() * .5) * s, 1), laub[i % 3]); m.position.set(x + (rnd() - .5) * 1.6 * s, (5.5 + rnd() * 2.2) * s, z + (rnd() - .5) * 1.6 * s); m.castShadow = true; ex.add(m); } };
  for (const [x, z, s] of [[-7, -12, 1], [-9, -4, 1.1], [7.5, -14, .95], [9, -3, 1.05], [-14, -20, 1.2], [14, -20, 1.1], [-5, 6, .9], [6, 8, 1], [-18, -8, 1.3], [19, -9, 1.2]]) birke(x, z, s);
  // Fahnenmast
  zyl(ex, .06, .06, 10, eisen, -5, 5, -20, null, 8);
  const fahne = ctex(128, 80, g => { g.fillStyle = '#c2302a'; g.fillRect(0, 0, 128, 80); g.fillStyle = '#f2d24a'; g.font = '900 22px Inter'; g.fillText('☭', 12, 30); });
  H.fahne = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.25, 10, 1), new THREE.MeshStandardMaterial({ map: fahne, side: THREE.DoubleSide })); H.fahne.position.set(-4, 9.3, -20); ex.add(H.fahne); H.fahneBase = H.fahne.geometry.attributes.position.array.slice();

  // ---------- KLINIK MOSKAU
  const ho = new THREE.Group(); ho.position.copy(HO); scene.add(ho);
  const fliese = std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#d9e4e2'; g.fillRect(0, 0, w, h); g.fillStyle = '#9fbcb8'; g.fillRect(0, h * .55, w, h * .45); g.strokeStyle = 'rgba(80,100,100,.25)'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, h * .55); g.lineTo(i * 32, h); g.stroke(); g.beginPath(); g.moveTo(0, h * .55 + i * 14); g.lineTo(w, h * .55 + i * 14); g.stroke(); } }, [4, 1]) });
  const linol = std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#a89a7a', .08, 3000); g.strokeStyle = 'rgba(0,0,0,.15)'; g.strokeRect(0, 0, w, h); }, [5, 5]) });
  raum(ho, 0, 0, 9, 8, 3.2, fliese, linol, std({ color: '#eef0ec' }));
  // Fenster mit Moskauer Skyline (Tag/Nacht)
  H.skyline = ctex(1024, 512, () => {});
  const fw = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.7), new THREE.MeshBasicMaterial({ map: H.skyline, toneMapped: false })); fw.position.set(0, 1.85, -3.98); ho.add(fw);
  // Bett (Sitzfläche bei y .62)
  const bettM = std({ color: '#e8ecef' }), bettG = std({ color: '#9aa4aa', metalness: .5, roughness: .4 });
  box(ho, 1.0, .18, 2.1, bettM, 0, .55, -1.4); box(ho, .9, .14, .35, std({ color: '#ffffff' }), 0, .71, -2.25);
  box(ho, 1.04, .1, 1.3, std({ color: '#a8c4dc' }), 0, .66, -.95);
  for (const z of [-2.5, -.3]) { box(ho, 1.06, z < -1 ? 1.1 : .75, .05, bettG, 0, z < -1 ? .55 : .38, z); }
  for (const dx of [-.48, .48]) for (const z of [-2.4, -.4]) zyl(ho, .025, .025, .5, bettG, dx, .25, z, null, 8);
  // Infusionsständer
  zyl(ho, .02, .02, 1.9, bettG, .95, .95, -2.2, null, 8); box(ho, .3, .02, .02, bettG, .95, 1.9, -2.2);
  box(ho, .14, .22, .06, std({ color: '#d8f0ff', transparent: true, opacity: .7 }), 1.05, 1.75, -2.2);
  zyl(ho, .22, .22, .03, bettG, .95, .02, -2.2, null, 12);
  // Nachttisch + Lampe
  box(ho, .5, .6, .45, std({ color: '#c8c4b8' }), -1.0, .3, -2.2); zyl(ho, .07, .1, .3, std({ color: '#3a6a5a' }), -1.0, .75, -2.2, null, 12);
  for (let i = 0; i < 2; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.4, .05, .2), licht); l.position.set(-1.5 + i * 3, 3.17, -1); ho.add(l); }
  H.HO_SITZ = { y: .74, boden: 0 };

  // ---------- BÜRO / ZUHAUSE
  const of = new THREE.Group(); of.position.copy(OF); scene.add(of);
  const tapete = std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#d6c8a2'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(140,110,60,.25)'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.beginPath(); g.arc(i * 32 + (j % 2) * 16, j * 32, 5, 0, 7); g.fill(); } }, [5, 2]) });
  raum(of, 0, 0, 8, 7, 3.0, tapete, parkett, std({ color: '#efe9dc' }));
  const holz = std({ color: '#7a5434', roughness: .6 });
  box(of, 1.8, .06, .85, holz, 0, .76, -1.8); for (const dx of [-.82, .82]) box(of, .1, .76, .8, holz, dx, .38, -1.8);
  // Papiere, Bücher, Lampe
  const papier = std({ color: '#f4efe2' });
  for (let i = 0; i < 4; i++) { const p = box(of, .3, .006, .42, papier, -.4 + i * .12, .795 + i * .006, -1.75, { ry: (rnd() - .5) * .5 }); }
  for (let i = 0; i < 5; i++) box(of, .2, .05, .28, std({ color: ['#7a2a20', '#2a4a6a', '#3a5a3a', '#6a5a2a', '#4a2a4a'][i] }), .55, .82 + i * .05, -2.0, { ry: (rnd() - .5) * .3 });
  zyl(of, .1, .12, .03, std({ color: '#2a4a3a' }), -.7, .8, -2.05, null, 12); zyl(of, .015, .015, .4, eisen, -.7, 1.0, -2.05, null, 6);
  H.lampenSchirm = zyl(of, .08, .16, .14, std({ color: '#2f6a4a', emissive: '#000' }), -.6, 1.2, -2.0, null, 14);
  H.tischLampe = new THREE.PointLight('#ffd9a0', 0, 5, 1.4); H.tischLampe.position.set(-.55, 1.1, -1.9); of.add(H.tischLampe);
  // Bücherregal
  box(of, 2.2, 2.2, .4, holz, -2.2, 1.1, -3.25);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) box(of, .13, .38 - rnd() * .08, .3, std({ color: `hsl(${rnd() * 360},35%,${30 + rnd() * 20}%)` }), -3.1 + i * .16, .35 + r * .52, -3.15, { cast: false });
  // Fenster (Tag/Nacht wechselbar)
  H.ofFenster = ctex(512, 512, () => {});
  const ofw = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: H.ofFenster, toneMapped: false })); ofw.position.set(1.6, 1.75, -3.48); of.add(ofw);
  // Urkunde an der Wand
  const urk = ctex(256, 192, (g, w, h) => { g.fillStyle = '#f4ecd2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a8862a'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#3a2a1a'; g.font = '900 26px Georgia'; g.textAlign = 'center'; g.fillText('ДИПЛОМ', w / 2, 60); for (let i = 0; i < 4; i++) g.fillRect(50, 90 + i * 18, 156 - i * 20, 5); g.fillStyle = '#c2302a'; g.beginPath(); g.arc(200, 150, 18, 0, 7); g.fill(); });
  H.urkunde = new THREE.Mesh(new THREE.PlaneGeometry(.6, .45), new THREE.MeshBasicMaterial({ map: urk })); H.urkunde.position.set(-.2, 2.0, -3.48); of.add(H.urkunde); H.urkunde.visible = false;
  // Stuhl
  box(of, .5, .06, .5, holz, 0, .47, -1.05); for (const dx of [-.22, .22]) for (const dz of [-.22, .22]) box(of, .04, .47, .04, holz, dx, .235, -1.05 + dz);
  H.OF_SITZ = { y: .5, boden: 0 };
  for (let i = 0; i < 2; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.2, .05, .2), licht); l.position.set(-1.5 + i * 3, 2.97, 0); of.add(l); H.ofDecke = (H.ofDecke || []).concat(l); }

  return H;
}

// ---------- Canvas-Zeichnungen pro Bild
export function zeichneSkyline(nacht) {
  const g = H.skyline.c.getContext('2d'), w = 1024, h = 512;
  const gr = g.createLinearGradient(0, 0, 0, h); if (nacht) { gr.addColorStop(0, '#0e1430'); gr.addColorStop(1, '#2a3460'); } else { gr.addColorStop(0, '#9cc4e4'); gr.addColorStop(1, '#e8eef0'); }
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const sil = nacht ? '#141a2e' : '#7a8496';
  g.fillStyle = sil; for (let i = 0; i < 14; i++) { const x = i * 80, hh = 120 + (i * 37 % 90); g.fillRect(x, h - hh, 70, hh); }
  // Kirche mit Zwiebeltürmen
  const zw = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - r, y); g.bezierCurveTo(x - r * 1.3, y - r * 1.2, x - r * .2, y - r * 1.5, x, y - r * 2.4); g.bezierCurveTo(x + r * .2, y - r * 1.5, x + r * 1.3, y - r * 1.2, x + r, y); g.closePath(); g.fill(); g.fillRect(x - r * .8, y, r * 1.6, h - y); g.fillStyle = nacht ? '#7a6a3a' : '#c9a23a'; g.fillRect(x - 3, y - r * 2.9, 6, r * .6); };
  zw(560, 300, 50, nacht ? '#3a2a4a' : '#c2352c'); zw(480, 340, 34, nacht ? '#2a3a4a' : '#2d7a5a'); zw(640, 340, 34, nacht ? '#4a3a2a' : '#e0a92a'); zw(520, 360, 26, nacht ? '#2a2a4a' : '#2d5ea8'); zw(600, 360, 26, nacht ? '#3a2a2a' : '#c2352c');
  if (nacht) { g.fillStyle = '#ffd880'; for (let i = 0; i < 70; i++) g.fillRect((i * 151) % w, h - 30 - (i * 53) % 120, 8, 10); g.fillStyle = '#f4f0d8'; g.beginPath(); g.arc(850, 90, 40, 0, 7); g.fill(); }
  g.strokeStyle = '#e8eef0'; g.lineWidth = 22; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h * .45); g.lineTo(w, h * .45); g.stroke();
  H.skyline.needsUpdate = true;
}
export function zeichneOfFenster(nacht) {
  const g = H.ofFenster.c.getContext('2d'), w = 512, h = 512;
  const gr = g.createLinearGradient(0, 0, 0, h); if (nacht) { gr.addColorStop(0, '#080c22'); gr.addColorStop(1, '#1c2448'); } else { gr.addColorStop(0, '#8ab8e0'); gr.addColorStop(1, '#dce8ef'); }
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (nacht) { g.fillStyle = '#f4f0d8'; g.beginPath(); g.arc(360, 130, 46, 0, 7); g.fill(); g.fillStyle = '#fff'; for (let i = 0; i < 30; i++) g.fillRect((i * 97) % w, (i * 61) % 280, 3, 3); }
  g.fillStyle = nacht ? '#0a0e18' : '#4f7a3f'; for (let i = 0; i < 8; i++) { g.beginPath(); g.ellipse(i * 70 + 20, h - 60, 50, 110, 0, 0, 7); g.fill(); }
  g.strokeStyle = '#efe9dc'; g.lineWidth = 26; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  H.ofFenster.needsUpdate = true;
}
// Oszilloskop: modus 'sinus' | 'fehler' | 'alarm' | 'flach'
export function zeichneCRT(tex, t, modus, i = 0) {
  const g = tex.c.getContext('2d'), w = 256, h = 192;
  g.fillStyle = '#06140c'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(80,200,120,.18)'; g.lineWidth = 1; for (let x = 0; x <= w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  const col = modus === 'alarm' ? '#ff5a4a' : '#6dff9a';
  g.strokeStyle = col; g.lineWidth = 3; g.shadowColor = col; g.shadowBlur = 10; g.beginPath();
  for (let x = 0; x <= w; x += 2) {
    let y = h / 2;
    if (modus === 'sinus') y += Math.sin(x * .06 + t * 6 + i) * 40 * Math.sin(x * .011 + i);
    else if (modus === 'fehler') y += (Math.sin(x * .3 + t * 40) * 30 + (Math.sin(x * 7.3 + t * 91) * 20)) * (Math.sin(t * 9 + x * .02) > .2 ? 1 : .1);
    else if (modus === 'alarm') y += (x > 100 && x < 140 ? -70 * Math.sin((x - 100) / 40 * Math.PI) : 0) + Math.sin(x * .5 + t * 30) * 4;
    x ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.stroke(); g.shadowBlur = 0;
  if (modus === 'alarm' || modus === 'fehler') { if (Math.sin(t * 12) > 0) { g.fillStyle = col; g.font = '900 30px Inter'; g.textAlign = 'center'; g.fillText(modus === 'alarm' ? 'ПУЧОК' : 'ОШИБКА', w / 2, 34); } }
  tex.needsUpdate = true;
}
export function zeichneLampen(tex, t, rot, i = 0) {
  const g = tex.c.getContext('2d'), w = 256, h = 128; g.fillStyle = '#2a3430'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const k = r * 7 + c + i * 5; const an = Math.sin(k * 12.9 + Math.floor(t * 2 + k * .3)) > -.2; let f = an ? (k % 4 ? '#6dff9a' : '#ffd23f') : '#203028'; if (rot > 0 && (k % 3 === 0 || rot > .6)) f = Math.sin(t * 14 + k) > -.3 ? '#ff3a2a' : '#401010'; g.fillStyle = f; g.beginPath(); g.arc(22 + c * 35, 24 + r * 40, 11, 0, 7); g.fill(); }
  tex.needsUpdate = true;
}
export function zeichneGeraet(t, stoerung) {
  const tex = H.geraetTex, g = tex.c.getContext('2d'), w = 256, h = 192; g.fillStyle = '#4a5f52'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8e4d8'; g.beginPath(); g.arc(80, 90, 52, Math.PI, 0); g.fill(); g.strokeStyle = '#1b1720'; g.lineWidth = 4; g.stroke();
  const a = Math.PI + (stoerung ? (.5 + .45 * Math.sin(t * 13) + .3 * Math.sin(t * 31)) : .6) * Math.PI; g.beginPath(); g.moveTo(80, 90); g.lineTo(80 + Math.cos(a) * 46, 90 + Math.sin(a) * 46); g.strokeStyle = '#c2302a'; g.lineWidth = 4; g.stroke();
  for (let i = 0; i < 3; i++) { g.fillStyle = stoerung && i === 2 && Math.sin(t * 10) > 0 ? '#ff3a2a' : '#203028'; g.beginPath(); g.arc(170 + i * 0, 50 + i * 40, 12, 0, 7); g.fill(); }
  g.fillStyle = '#1b1720'; g.fillRect(30, 140, 190, 30); g.fillStyle = stoerung ? '#ff6a4a' : '#6dff9a'; g.font = '700 22px monospace'; g.fillText(stoerung ? 'ERR ' + ((t * 7 | 0) % 99) : '00.42', 40, 163);
  tex.needsUpdate = true;
  H.geraetLampe.material.color.set(stoerung && Math.sin(t * 10) > 0 ? '#ff3a2a' : '#401010');
}
