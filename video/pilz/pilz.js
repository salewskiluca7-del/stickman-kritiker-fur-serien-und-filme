// 3D-Welt "Zombie-Pilz": Regenwaldboden (Makro), Ameisen, Fossil-Labor, überwucherte Stadt, Küche
import * as THREE from 'three';

let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function ctex(w, h, f, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } t.c = c; return t; }
const std = (o) => new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, ...o });
function box(par, w, h, d, mat, x, y, z, opt = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = opt.cast ?? true; m.receiveShadow = true; if (opt.ry) m.rotation.y = opt.ry; par.add(m); return m; }
function zyl(par, r1, r2, h, mat, x, y, z, rot, seg = 20) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
function plane(par, w, h, mat, x, y, z, rx = -Math.PI / 2, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; par.add(m); return m; }
const rauschen = (g, w, h, base, amp, n = 4000) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = (rnd() - .5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const WALD = V3(0, 0, 0), LABOR = V3(80, 0, 0), RUINE = V3(160, 0, 0), KUECHE = V3(240, 0, 0);
export const H = {};

// ---------- Blatt (Geometrie in XZ, Spitze bei +z, Stiel bei z=0)
function blattGeo(L, B, haengen = .15, wellig = .05) {
  const s = new THREE.Shape(); s.moveTo(0, 0);
  s.bezierCurveTo(B * .55, L * .15, B * .6, L * .65, 0, L); s.bezierCurveTo(-B * .6, L * .65, -B * .55, L * .15, 0, 0);
  const g = new THREE.ShapeGeometry(s, 24); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const u = y / L; p.setXYZ(i, x, -haengen * L * u * u + Math.abs(x) * .18 + Math.sin(x * 9 + y * 3) * wellig, y); }
  g.computeVertexNormals(); return g;
}
const blattTex = (col, ader) => ctex(256, 512, (g, w, h) => {
  g.fillStyle = col; g.fillRect(0, 0, w, h); rauschen(g, w, h, 'rgba(0,0,0,0)', .08, 1500);
  g.strokeStyle = ader; g.lineWidth = 5; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, 0); g.stroke(); g.lineWidth = 2;
  for (let i = 1; i < 14; i++) { const y = h - i * h / 14; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w / 2 + s * w * .25, y - 20, w / 2 + s * w * .5, y - 50); g.stroke(); } }
});
function blattUV(g, L, B) { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + p.getX(i) / B, p.getZ(i) / L); uv.needsUpdate = true; }

// ---------- Ameise (eigenes Cartoon-Design, Länge ~1.2)
const glanz = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .32, clearcoat: .6, clearcoatRoughness: .3, transparent: true, opacity: 1 });
const kugel = (par, mat, sx, sy, sz, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = true; par.add(m); return m; };
export function ameise(scene, farbe = '#5a2414') {
  const A = { g: new THREE.Group(), legs: [], mat: glanz(farbe) }; scene.add(A.g);
  const k = new THREE.Group(); A.g.add(k); A.k = k; const M = A.mat;
  A.gaster = kugel(k, M, .3, .26, .4, 0, .34, -.58); A.gaster.rotation.x = -.25;
  kugel(k, M, .07, .07, .08, 0, .3, -.18);
  A.thorax = kugel(k, M, .15, .13, .27, 0, .3, .02); A.thorax.rotation.x = .15;
  const kopf = new THREE.Group(); kopf.position.set(0, .36, .36); k.add(kopf); A.kopf = kopf;
  kugel(kopf, M, .23, .2, .22, 0, 0, .05);
  const weiss = std({ color: '#fbf8f0', roughness: .3 }), schwarz = std({ color: '#111', roughness: .2 });
  A.augen = [];
  for (const s of [-1, 1]) { const e = kugel(kopf, weiss, .085, .095, .06, s * .11, .06, .22); const p = kugel(kopf, schwarz, .045, .05, .03, s * .11, .06, .27); A.augen.push([e, p]); }
  A.mand = [];
  for (const s of [-1, 1]) { const m = new THREE.Group(); m.position.set(s * .08, -.08, .22); kopf.add(m); const c = new THREE.Mesh(new THREE.ConeGeometry(.035, .16, 8), M); c.rotation.x = Math.PI / 2; c.position.z = .07; c.rotation.z = s * .3; m.add(c); A.mand.push(m); }
  A.fuehler = [];
  for (const s of [-1, 1]) {
    const f = new THREE.Group(); f.position.set(s * .08, .14, .14); kopf.add(f);
    const a = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .32, 6), M); a.position.y = .16; f.add(a);
    const e = new THREE.Group(); e.position.y = .32; f.add(e); const b = new THREE.Mesh(new THREE.CylinderGeometry(.013, .02, .3, 6), M); b.position.y = .15; e.add(b);
    f.rotation.set(-.5, 0, -s * .35); e.rotation.x = 1.4; A.fuehler.push([f, e]);
  }
  for (let i = 0; i < 6; i++) {
    const s = i % 2 ? 1 : -1, row = Math.floor(i / 2);
    const hip = new THREE.Group(); hip.position.set(s * .1, .26, .1 - row * .1); k.add(hip);
    const fem = new THREE.Mesh(new THREE.CylinderGeometry(.022, .026, .34, 6), M); fem.rotation.z = s * -1.0; fem.position.set(s * .14, .1, 0); hip.add(fem);
    const knie = new THREE.Group(); knie.position.set(s * .29, .19, 0); hip.add(knie);
    const tib = new THREE.Mesh(new THREE.CylinderGeometry(.016, .02, .48, 6), M); tib.rotation.z = s * .38; tib.position.set(s * .09, -.22, 0); knie.add(tib);
    A.legs.push({ hip, knie, s, row, base: (row - 1) * -.55 * 1 });
  }
  // Pilzfäden im Inneren
  const fadenM = new THREE.MeshBasicMaterial({ color: '#fff4d8', toneMapped: false, transparent: true, opacity: .95 });
  A.faeden = [];
  for (let i = 0; i < 16; i++) {
    const pts = []; let p = V3((rnd() - .5) * .15, .3 + (rnd() - .5) * .1, -.6 + rnd() * .2);
    for (let j = 0; j < 7; j++) { pts.push(p.clone()); p = p.clone().add(V3((rnd() - .5) * .18, (rnd() - .5) * .1, .1 + rnd() * .12)); p.y = THREE.MathUtils.clamp(p.y, .2, .45); }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .012, 5); const m = new THREE.Mesh(geo, fadenM); k.add(m); m.visible = false; A.faeden.push(m);
  }
  // weißer Pilzflaum an den Gelenken
  const flaumM = std({ color: '#f2ece0', roughness: 1 });
  A.flaum = [];
  for (const [x, y, z, r] of [[0, .22, -.18, .09], [.12, .2, .05, .07], [-.12, .2, .05, .07], [0, .25, .2, .07], [.16, .3, -.55, .1], [-.16, .3, -.55, .1], [0, .52, -.6, .08], [.1, .3, .38, .06], [-.1, .3, .38, .06]]) {
    const g = new THREE.Group(); g.position.set(x, y, z); k.add(g);
    for (let i = 0; i < 6; i++) kugel(g, flaumM, r * (.5 + rnd() * .5), r * (.5 + rnd() * .5), r * (.5 + rnd() * .5), (rnd() - .5) * r, (rnd() - .5) * r, (rnd() - .5) * r);
    g.visible = false; A.flaum.push(g);
  }
  // Fruchtkörper-Stiel aus dem Kopf (Nacken), wächst nach oben/hinten im Körperraum
  const sp = [V3(0, .5, .3), V3(0, .9, .25), V3(.05, 1.4, .1), V3(.12, 1.9, -.05), V3(.1, 2.35, -.1)];
  const stielGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 60, .045, 8);
  A.stiel = new THREE.Mesh(stielGeo, std({ color: '#d9b88a', roughness: .7 })); k.add(A.stiel); A.stiel.castShadow = true; A.stielN = stielGeo.index.count;
  A.knolle = kugel(k, std({ color: '#c98a4a', roughness: .6 }), .09, .16, .09, .1, 2.42, -.1); A.knolle.visible = false;
  A.spitze = sp[4];
  return A;
}
const Q = new THREE.Quaternion(), MB = new THREE.Matrix4();
export function ameiseSetzen(A, o) {
  // o: pos, fwd, up, phase, walk, zuck, infekt, flaum, stiel, beiss, sichtbar, blick
  A.g.visible = o.sichtbar !== false; if (!A.g.visible) return;
  A.g.position.copy(o.pos);
  const f = o.fwd.clone().normalize(), u = (o.up || V3(0, 1, 0)).clone().normalize();
  const x = u.clone().cross(f).normalize(), y = f.clone().cross(x);
  MB.makeBasis(x, y, f); A.g.quaternion.setFromRotationMatrix(MB);
  A.g.scale.setScalar(o.s || 1);
  const ph = o.phase || 0, w = o.walk ?? 0, zk = o.zuck || 0;
  for (const L of A.legs) {
    const tri = (L.row % 2 === 0) === (L.s > 0) ? 0 : Math.PI;
    const sw = Math.sin(ph + tri) * .45 * w + Math.sin(ph * 7.3 + L.row * 2 + L.s) * zk * .5, lift = Math.max(0, Math.cos(ph + tri)) * .5 * w;
    L.hip.rotation.set(0, L.s * (L.row - 1) * .55 + sw, 0); L.knie.rotation.set(0, 0, L.s * (-lift + (o.tot ? .7 : 0) + (o.klammer ? .5 : 0)));
  }
  A.k.position.y = Math.abs(Math.sin(ph * 2)) * .02 * w + Math.sin(ph * 9) * .015 * zk; A.k.rotation.z = Math.sin(ph) * .03 * w + Math.sin(ph * 5.1) * .08 * zk;
  A.kopf.rotation.set(o.kopfX ?? 0, Math.sin(ph * .7) * .1 * (1 - (o.tot ? 1 : 0)) + Math.sin(ph * 6.1) * .25 * zk, 0);
  for (const [fu, e] of A.fuehler) { fu.rotation.x = -.5 + Math.sin(ph * 1.3 + fu.position.x * 20) * .15 * (o.tot ? 0 : 1) - (o.tot ? .6 : 0); e.rotation.x = 1.4 + (o.tot ? .5 : 0); }
  for (const [i, m] of A.mand.entries()) m.rotation.y = (i ? -1 : 1) * (o.beiss ? -.35 : .15 + Math.sin(ph * 2) * .05);
  const inf = o.infekt || 0;
  A.mat.opacity = 1 - .6 * Math.min(1, inf * 1.5); A.mat.depthWrite = A.mat.opacity > .99;
  A.mat.color.set(o.farbe || '#5a2414'); if (o.blass) A.mat.color.lerp(new THREE.Color('#9a8a78'), o.blass);
  A.faeden.forEach((m, i) => { const k = THREE.MathUtils.clamp(inf * 1.6 - i / A.faeden.length * .6, 0, 1); m.visible = k > 0; m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * k / 3) * 3); });
  const fl = o.flaum || 0; A.flaum.forEach((g, i) => { const k = THREE.MathUtils.clamp(fl * 1.5 - i * .06, 0, 1); g.visible = k > 0; g.scale.setScalar(k); });
  const st = o.stiel || 0; A.stiel.visible = st > 0; A.stiel.geometry.setDrawRange(0, Math.floor(A.stielN * st / 3) * 3); A.knolle.visible = st > .97; A.knolle.scale.set(.09, .16, .09).multiplyScalar(THREE.MathUtils.clamp((st - .97) * 33, 0, 1) + .001);
  const tot = o.tot ? 1 : 0;
  for (const [e, p] of A.augen) { e.scale.y = .095 * (1 - (o.blink || 0) * .9) * (1 - tot * .85); p.visible = !tot; p.position.x = p.position.x; }
}
export function spitzeWelt(A) { A.g.updateMatrixWorld(true); return A.knolle.position.clone().applyMatrix4(A.k.matrixWorld); }

export function welt(scene) {
  // ========== REGENWALDBODEN (Makro: Ameise = 1.2)
  const wa = new THREE.Group(); wa.position.copy(WALD); scene.add(wa);
  const erde = std({ map: ctex(512, 512, (g, w, h) => { rauschen(g, w, h, '#4a3424', .25, 9000); for (let i = 0; i < 260; i++) { g.fillStyle = ['#6a4a2a', '#3a2a1a', '#7a5a34', '#5a6a2a'][i % 4]; g.save(); g.translate(rnd() * w, rnd() * h); g.rotate(rnd() * 6); g.beginPath(); g.ellipse(0, 0, 6 + rnd() * 14, 3 + rnd() * 6, 0, 0, 7); g.fill(); g.restore(); } }, [10, 10]), roughness: .95 });
  plane(wa, 260, 260, erde, 0, 0, 0);
  // liegendes Laub
  const laubM = [['#8a5a2a', '#5a3a1a'], ['#a07a3a', '#6a4a20'], ['#5a7a2a', '#3a5a1a'], ['#6a3a1a', '#4a2a10']].map(([c, a]) => std({ map: blattTex(c, a), side: THREE.DoubleSide, roughness: .85 }));
  for (let i = 0; i < 90; i++) {
    const L = 1.5 + rnd() * 3, geo = blattGeo(L, L * .55, -.02, .03); blattUV(geo, L, L * .55);
    const m = new THREE.Mesh(geo, laubM[i % 4]); const r = 2 + rnd() * 30, a = rnd() * 6.28;
    m.position.set(Math.cos(a) * r, .02 + rnd() * .05, Math.sin(a) * r - 3); m.rotation.y = rnd() * 6.28; m.receiveShadow = true; m.castShadow = true; wa.add(m);
    if (m.position.z > -1.5 && m.position.z < 5.5 && Math.abs(m.position.x) < 16) m.position.z -= 7.5;   // Ameisenstraße freihalten
  }
  // Zweige, Steinchen
  const holzM = std({ color: '#5a4030', roughness: .9 });
  for (let i = 0; i < 18; i++) { const z = zyl(wa, .08 + rnd() * .12, .1 + rnd() * .15, 3 + rnd() * 6, holzM, (rnd() - .5) * 40, .15, -4 - rnd() * 20, [Math.PI / 2, 0, rnd() * 3], 8); z.rotation.order = 'YXZ'; z.rotation.y = rnd() * 6; }
  const steinM = std({ color: '#7a7268', roughness: .9 });
  for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.1 + rnd() * .35, 0), steinM); m.position.set((rnd() - .5) * 40, .05, (rnd() - .5) * 30 - 3); if (Math.abs(m.position.z - 1.5) < 1) m.position.z -= 2; m.castShadow = true; wa.add(m); }
  // Ameisenhügel / Nesteingang
  const hu = new THREE.Mesh(new THREE.SphereGeometry(3, 32, 16, 0, 6.28, 0, 1.2), std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, '#6a4a30', .3, 6000), [3, 3]), roughness: 1 }));
  hu.scale.set(1, .5, 1); hu.position.set(-13, -.6, 1.2); hu.receiveShadow = true; wa.add(hu);
  const loch = new THREE.Mesh(new THREE.CircleGeometry(.6, 20), std({ color: '#100a06' })); loch.position.set(-11.2, .55, 1.4); loch.rotation.set(-1.1, .9, 0); wa.add(loch);
  // Pflanze mit Ziel-Blatt über der Ameisenstraße
  const stielM = std({ color: '#4a7a2a', roughness: .6 });
  H.STAMM = V3(5, 0, 0); H.STAMM_R = .22; H.BLATT_Y = 7.0;
  zyl(wa, .2, .26, 10, stielM, 5, 5, 0, null, 14);
  const gruen = std({ map: blattTex('#3f7a2c', '#7aa44a'), side: THREE.DoubleSide, roughness: .55 });
  const zielGeo = blattGeo(5, 2.8, .05, .02); blattUV(zielGeo, 5, 2.8);
  H.zielBlatt = new THREE.Mesh(zielGeo, gruen); H.zielBlatt.position.set(5, H.BLATT_Y + .05, .15); H.zielBlatt.castShadow = H.zielBlatt.receiveShadow = true; wa.add(H.zielBlatt);
  for (const [y, ry, L] of [[3.2, 2.2, 4], [5.0, -1.9, 4.6], [8.6, 3.6, 4.2], [9.6, .8, 3.4]]) { const g = blattGeo(L, L * .55, .25); blattUV(g, L, L * .55); const m = new THREE.Mesh(g, gruen); m.position.set(5, y, 0); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; wa.add(m); }
  // weitere Pflanzen / Farne
  const farnM = [std({ map: blattTex('#2f6a2a', '#5a9a3a'), side: THREE.DoubleSide, roughness: .6 }), std({ map: blattTex('#4a8a34', '#8ab85a'), side: THREE.DoubleSide, roughness: .6 })];
  H.pflanzen = [];
  for (let i = 0; i < 34; i++) {
    const x = (rnd() - .5) * 60, z = -6 - rnd() * 35 + (i % 5 === 0 ? 30 : 0); if (Math.abs(x - 5) < 4 && z > -4) continue;
    const g = new THREE.Group(); g.position.set(x, 0, z); wa.add(g); const hgt = 4 + rnd() * 10;
    zyl(g, .12, .18, hgt, stielM, 0, hgt / 2, 0, null, 8);
    for (let j = 0; j < 5; j++) { const L = 3 + rnd() * 4, geo = blattGeo(L, L * .5, .3); blattUV(geo, L, L * .5); const m = new THREE.Mesh(geo, farnM[(i + j) % 2]); m.position.y = hgt * (.4 + j * .14); m.rotation.y = j * 2.4 + rnd(); m.castShadow = true; g.add(m); }
    H.pflanzen.push(g);
  }
  // riesige Baumstämme im Hintergrund
  const rinde = std({ map: ctex(256, 512, (g, w, h) => { rauschen(g, w, h, '#4a3a2c', .3, 5000); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3; for (let i = 0; i < 30; i++) { g.beginPath(); const x = rnd() * w; g.moveTo(x, 0); g.bezierCurveTo(x + 20, h * .3, x - 20, h * .6, x + 10, h); g.stroke(); } g.fillStyle = 'rgba(80,130,50,.35)'; for (let i = 0; i < 40; i++) g.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 30, 8); }, [2, 3]), roughness: .95 });
  for (const [x, z, r] of [[-30, -45, 5], [18, -60, 7], [45, -35, 4.5], [-60, -25, 6], [0, -90, 9], [-15, -70, 5], [35, -80, 6]]) { zyl(wa, r * .8, r, 120, rinde, x, 60, z, null, 24); for (let k = 0; k < 5; k++) { const b = box(wa, r * .5, r * 1.6, r * 2.4, rinde, x + Math.cos(k * 1.3) * r, r * .6, z + Math.sin(k * 1.3) * r); b.rotation.y = k * 1.3; } }
  // Lichtstrahlen
  const strahlT = ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,240,200,0)'); gr.addColorStop(.5, 'rgba(255,240,200,.5)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const g2 = g.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = g2; g.fillRect(0, 0, w, h); });
  H.strahlen = [];
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2 + rnd() * 3, 60), new THREE.MeshBasicMaterial({ map: strahlT, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); m.position.set(-25 + i * 6 + rnd() * 3, 25, -8 - rnd() * 25); m.rotation.z = .35; wa.add(m); H.strahlen.push(m); }
  // Schwebeteilchen
  const glowT = ctex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  H.glowT = glowT;
  const n = 300, sg = new THREE.BufferGeometry(); H.staubBase = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) H.staubBase.set([(rnd() - .5) * 40, rnd() * 14, -rnd() * 30 + 6], i * 3);
  sg.setAttribute('position', new THREE.BufferAttribute(H.staubBase.slice(), 3));
  H.staub = new THREE.Points(sg, new THREE.PointsMaterial({ map: glowT, size: .045, color: '#fff2c8', opacity: .7, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); wa.add(H.staub);
  // Sporen (Regen)
  const ns = 500, spg = new THREE.BufferGeometry(); spg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ns * 3), 3));
  H.sporen = new THREE.Points(spg, new THREE.PointsMaterial({ map: glowT, size: .14, color: '#ffe0a0', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); wa.add(H.sporen);
  H.sporenSeed = Array.from({ length: ns }, () => [rnd(), rnd(), rnd(), rnd()]);
  // einzelne große Spore (Anfang der Infektion)
  H.spore = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: '#ffd890', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); H.spore.scale.set(.35, .35, 1); wa.add(H.spore);
  H.sporeKern = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff0c0', toneMapped: false })); wa.add(H.sporeKern);

  // ========== FOSSIL-LABOR
  const la = new THREE.Group(); la.position.copy(LABOR); scene.add(la);
  const boden = std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#5a5a60'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a4a50'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, [8, 8]) });
  plane(la, 20, 20, boden, 0, 0, 0);
  const wand = std({ color: '#2e3a44' }); box(la, 20, 8, .3, wand, 0, 4, -4); box(la, .3, 8, 20, wand, -6, 4, 0);
  // Regal mit Gläsern
  for (let r = 0; r < 3; r++) { box(la, 4, .08, .5, std({ color: '#6a5034' }), -3, 1.6 + r * .9, -3.6); for (let k = 0; k < 6; k++) { const gl = zyl(la, .12, .12, .35, new THREE.MeshPhysicalMaterial({ color: '#cfe8e0', transmission: .6, roughness: .1, transparent: true, opacity: .5 }), -4.6 + k * .6, 1.82 + r * .9, -3.6, null, 12); } }
  const tischM = std({ color: '#7a5a3a', roughness: .6 });
  box(la, 3, .1, 1.6, tischM, 0, .95, -1.6); for (const [x, z] of [[-1.4, -2.3], [1.4, -2.3], [-1.4, -.9], [1.4, -.9]]) box(la, .08, .95, .08, tischM, x, .475, z);
  H.TISCH_Y = 1.0;
  // Steinplatte mit Blattabdruck + Bissspuren
  H.fossilTex = ctex(1024, 640, (g, w, h) => {
    rauschen(g, w, h, '#8f8778', .25, 20000);
    g.save(); g.translate(w * .52, h * .52); g.rotate(-.25);
    g.strokeStyle = 'rgba(60,52,40,.55)'; g.fillStyle = 'rgba(70,60,46,.25)'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(-380, 0); g.bezierCurveTo(-200, -190, 220, -200, 400, 0); g.bezierCurveTo(220, 200, -200, 190, -380, 0); g.fill(); g.stroke();
    g.lineWidth = 7; g.beginPath(); g.moveTo(-420, 0); g.lineTo(400, 0); g.stroke(); g.lineWidth = 3;
    for (let i = -6; i <= 6; i++) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(i * 55, 0); g.quadraticCurveTo(i * 55 + 40, s * 80, i * 55 + 90, s * 150); g.stroke(); }
    // Bissspuren (Hantelform) entlang der Mittelader
    H.bissPos = [];
    for (const x of [-120, 30, 170]) { g.fillStyle = 'rgba(30,24,18,.75)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x, s * 22, 13, 9, 0, 0, 7); g.fill(); } g.fillRect(x - 3, -20, 6, 40); H.bissPos.push(x); }
    g.restore();
  });
  H.fossil = box(la, 1.4, .1, .9, [std({ color: '#7d7568' }), std({ color: '#7d7568' }), std({ map: H.fossilTex, roughness: .95, bumpMap: H.fossilTex, bumpScale: 2 }), std({ color: '#7d7568' }), std({ color: '#7d7568' }), std({ color: '#7d7568' })], .1, 1.05, -1.5);
  H.lupe = new THREE.Group(); la.add(H.lupe);
  zyl(H.lupe, .03, .03, .5, std({ color: '#2a2a2a' }), 0, 0, .3, [Math.PI / 2, 0, 0], 8);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.2, .025, 8, 32), std({ color: '#c9a23a', metalness: .8, roughness: .3 })); ring.rotation.x = Math.PI / 2; H.lupe.add(ring);
  H.lupe.position.set(.5, 1.3, -1.2);
  const lampe = new THREE.PointLight('#fff2d8', 6, 6, 1.5); lampe.position.set(.2, 2.2, -1.3); la.add(lampe);
  zyl(la, .03, .03, 1.2, std({ color: '#333' }), -1.1, 1.6, -2.1, [0, 0, .5], 8); const schirm = new THREE.Mesh(new THREE.ConeGeometry(.25, .3, 16, 1, true), std({ color: '#2a4a3a', side: THREE.DoubleSide })); schirm.position.set(-.75, 2.15, -1.8); la.add(schirm);

  // ========== ÜBERWUCHERTE STADT
  const ru = new THREE.Group(); ru.position.copy(RUINE); scene.add(ru);
  const asph = std({ map: ctex(512, 512, (g, w, h) => { rauschen(g, w, h, '#55575a', .18, 8000); g.strokeStyle = 'rgba(20,20,20,.6)'; g.lineWidth = 2; for (let i = 0; i < 14; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (rnd() - .5) * 60; y += (rnd() - .5) * 60; g.lineTo(x, y); } g.stroke(); } g.fillStyle = 'rgba(80,120,40,.5)'; for (let i = 0; i < 60; i++) { g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 30, 5 + rnd() * 14, rnd() * 3, 0, 7); g.fill(); } }, [6, 6]), roughness: .9 });
  plane(ru, 120, 120, asph, 0, 0, 0);
  const rankenTex = (hue) => ctex(256, 512, (g, w, h) => {
    g.fillStyle = `hsl(${hue},8%,${40 + rnd() * 10}%)`; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 14; r++) for (let c = 0; c < 4; c++) { g.fillStyle = rnd() < .3 ? '#1a1e22' : '#2a3440'; g.fillRect(16 + c * 60, 14 + r * 36, 36, 22); }
    for (let i = 0; i < 9; i++) { let x = rnd() * w, y = h; g.strokeStyle = 'rgba(40,80,30,.85)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 20; k++) { x += (rnd() - .5) * 30; y -= 10 + rnd() * 20; g.lineTo(x, y); if (rnd() < .6) { g.save(); g.fillStyle = ['#3f7a2c', '#5a9a3a', '#2f6a2a'][k % 3]; g.beginPath(); g.ellipse(x + (rnd() - .5) * 20, y, 9, 6, rnd() * 3, 0, 7); g.fill(); g.restore(); } if (y < h * (.2 + rnd() * .5)) break; } g.stroke(); }
  });
  const hausM = [0, 1, 2, 3].map(i => std({ map: rankenTex(20 + i * 50), roughness: .9 }));
  for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const w = 6 + rnd() * 4, hgt = 10 + rnd() * 18, d = 7; const b = box(ru, w, hgt, d, hausM[(k + (s > 0 ? 1 : 0)) % 4], s * (9 + w / 2), hgt / 2, 10 - k * 9); b.material.map.repeat.set(1, Math.round(hgt / 10)); b.material.map.wrapS = b.material.map.wrapT = THREE.RepeatWrapping; }
  // Gras-Büschel
  const grasT = ctex(128, 128, (g, w, h) => { for (let i = 0; i < 40; i++) { g.strokeStyle = ['#5a8a2a', '#7aa23a', '#3a6a1a'][i % 3]; g.lineWidth = 3; g.beginPath(); const x = 20 + rnd() * 88; g.moveTo(x, h); g.quadraticCurveTo(x + (rnd() - .5) * 30, h * .5, x + (rnd() - .5) * 50, rnd() * h * .4); g.stroke(); } });
  const grasM = new THREE.MeshStandardMaterial({ map: grasT, transparent: true, alphaTest: .3, side: THREE.DoubleSide });
  for (let i = 0; i < 160; i++) { const s = .3 + rnd() * .6; const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), grasM); m.position.set((rnd() - .5) * 18, s / 2, 12 - rnd() * 60); if (Math.abs(m.position.x) < 2.2 && m.position.z > -6) m.position.x += m.position.x < 0 ? -4 : 4; m.rotation.y = rnd() * 3; ru.add(m); const m2 = m.clone(); m2.rotation.y += 1.57; ru.add(m2); }
  // rostiges Auto, Bäume
  const auto = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; ru.add(g); const k = std({ color: '#7a4a2a', roughness: .8, metalness: .3 }); box(g, 1.8, .7, 4.2, k, 0, .6, 0); box(g, 1.6, .6, 2.2, std({ color: '#2a3238', roughness: .3 }), 0, 1.2, -.2); for (const [a, b] of [[-.9, 1.3], [.9, 1.3], [-.9, -1.3], [.9, -1.3]]) zyl(g, .32, .32, .25, std({ color: '#1a1a1a' }), a, .32, b, [0, 0, Math.PI / 2], 14); };
  auto(-3, -4, .3); auto(4, -20, -.4);
  const laubM2 = [std({ color: '#4a8a3a' }), std({ color: '#5f9a44' })];
  for (const [x, z] of [[-6, -10], [5.5, -2], [-5, -28], [6, -36]]) { zyl(ru, .25, .35, 5, std({ color: '#5a4030' }), x, 2.5, z, null, 10); for (let i = 0; i < 6; i++) kugel(ru, laubM2[i % 2], 1.6, 1.3, 1.6, x + (rnd() - .5) * 2, 5.5 + rnd() * 1.5, z + (rnd() - .5) * 2); }
  // Pilzbefall an der Wand (wächst später)
  H.befall = [];
  const pilzM = std({ color: '#d8b07a', roughness: .7 }), pilzM2 = std({ color: '#e8d8b8', roughness: .9 });
  for (let i = 0; i < 26; i++) {
    const g = new THREE.Group(); g.position.set(-8.9 + (i % 2) * 17.8 * 0, .3 + rnd() * 5, -8 - rnd() * 10); g.position.x = i % 2 ? 8.9 : -8.9; ru.add(g);
    for (let k = 0; k < 7; k++) { const st = zyl(g, .03, .05, .3 + rnd() * .6, pilzM, (i % 2 ? -1 : 1) * (.05 + rnd() * .3), 0, (rnd() - .5) * .8, [0, 0, (i % 2 ? 1 : -1) * (.6 + rnd() * .6)], 6); kugel(g, pilzM2, .25 + rnd() * .2, .12, .25 + rnd() * .2, 0, (rnd() - .5) * .3, (rnd() - .5) * .6); }
    g.userData.k = rnd(); H.befall.push(g);
  }
  H.sonne = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: '#fff0c0', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })); H.sonne.position.set(0, 30, -90); H.sonne.scale.set(30, 30, 1); ru.add(H.sonne);

  // ========== KÜCHE
  const ku = new THREE.Group(); ku.position.copy(KUECHE); scene.add(ku);
  const dielen = std({ map: ctex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(28,40%,${32 + rnd() * 10}%)`; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, i * 32, w, 2); } }, [5, 5]) });
  plane(ku, 14, 14, dielen, 0, 0, 0);
  const wandK = std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#e8dcc4', .08, 2000); }, [3, 2]) });
  box(ku, 14, 6, .2, wandK, 0, 3, -3); box(ku, .2, 6, 14, wandK, -4, 3, 0);
  // Fenster mit Grün draußen
  const aussen = ctex(512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fd0f0'); gr.addColorStop(1, '#e8f4f0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = ['#4a8a3a', '#6aa24a', '#3a7a2a'][i % 3]; g.beginPath(); g.arc(rnd() * w, h * .6 + rnd() * h * .5, 30 + rnd() * 50, 0, 7); g.fill(); } });
  const fe = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.7), new THREE.MeshBasicMaterial({ map: aussen, toneMapped: false })); fe.position.set(.6, 2.4, -2.88); ku.add(fe);
  const rahmenM = std({ color: '#f4f0e8' }); for (const [w, h2, x, y] of [[2.6, .1, .6, 3.3], [2.6, .1, .6, 1.5], [.1, 1.9, -.65, 2.4], [.1, 1.9, 1.85, 2.4], [.08, 1.7, .6, 2.4]]) box(ku, w, h2, .12, rahmenM, x, y, -2.85);
  const tM = std({ color: '#b8875a', roughness: .5 });
  zyl(ku, .9, .9, .06, tM, .3, .78, -1.2, null, 32); zyl(ku, .07, .09, .76, tM, .3, .38, -1.2, null, 10);
  // Stuhl
  box(ku, .5, .06, .5, tM, -.75, .48, -1.1); for (const [x, z] of [[-.97, -1.32], [-.53, -1.32], [-.97, -.88], [-.53, -.88]]) box(ku, .05, .48, .05, tM, x, .24, z); box(ku, .06, .6, .5, tM, -1.0, .8, -1.1);
  H.STUHL = V3(-.75, 0, -1.1); H.STUHL_SITZ = { y: .51, boden: 0 };
  // Schale mit orangen Pilzen (Kordyzeps-Verwandter)
  const schaleM = std({ color: '#f4efe6', roughness: .3 });
  const sch = new THREE.Mesh(new THREE.SphereGeometry(.22, 24, 12, 0, 6.28, Math.PI / 2, Math.PI / 2), schaleM); sch.material.side = THREE.DoubleSide; sch.position.set(.45, 1.03, -1.1); sch.castShadow = true; ku.add(sch);
  H.schale = sch;
  const orange = std({ color: '#f08a2a', roughness: .5 }), orange2 = std({ color: '#e8741a', roughness: .5 });
  for (let i = 0; i < 55; i++) { const a = rnd() * 6.28, r = rnd() * .15; const h2 = .1 + rnd() * .12; const g = new THREE.Group(); g.position.set(.45 + Math.cos(a) * r, .93, -1.1 + Math.sin(a) * r); g.rotation.set((rnd() - .5) * .7, rnd() * 6, (rnd() - .5) * .7); ku.add(g);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(.005, .007, h2, 6), i % 2 ? orange : orange2); c.position.y = h2 / 2; g.add(c);
    const k = new THREE.Mesh(new THREE.CapsuleGeometry(.0095, .03, 3, 8), i % 3 ? orange2 : std({ color: '#d8601a', roughness: .6 })); k.position.y = h2 + .01; g.add(k); }
  // Teekanne + Tasse
  const kanne = kugel(ku, std({ color: '#5a8aa0', roughness: .3 }), .14, .12, .14, .75, .93, -1.45); zyl(ku, .02, .03, .16, std({ color: '#5a8aa0' }), .9, .97, -1.45, [0, 0, -.9], 8);
  const tasseG = zyl(ku, .05, .04, .09, schaleM, .1, .86, -.9, null, 16);
  return H;
}

export function animWelt(t, o = {}) {
  const p = H.staub.geometry.attributes.position, b = H.staubBase;
  for (let i = 0; i < p.count; i++) { p.array[i * 3] = b[i * 3] + Math.sin(t * .3 + i) * .6; p.array[i * 3 + 1] = b[i * 3 + 1] + Math.sin(t * .2 + i * 1.7) * .4; }
  p.needsUpdate = true;
  H.strahlen.forEach((m, i) => m.material.opacity = .16 + .07 * Math.sin(t * .5 + i));
  H.pflanzen.forEach((g, i) => g.rotation.z = Math.sin(t * .8 + i) * .015);
  // Sporenregen: o.regen = {start, quelle(Vector3), boden}
  const sp = H.sporen.geometry.attributes.position; const r = o.regen;
  if (!r) { H.sporen.visible = false; } else {
    H.sporen.visible = true; const d = t - r.start;
    for (let i = 0; i < sp.count; i++) {
      const [a, b2, c, e] = H.sporenSeed[i]; const t0 = a * 3.5; const u = d - t0;
      if (u < 0) { sp.array.set([0, -99, 0], i * 3); continue; }
      const fall = (u * (1.3 + b2)) % 7.5, k = fall / 7.5;
      sp.array.set([r.quelle.x + (c - .5) * (1 + k * 5) + Math.sin(u * 2 + i) * .3 * k, r.quelle.y - fall, r.quelle.z + (e - .5) * (1 + k * 4) + Math.cos(u * 1.7 + i) * .3 * k], i * 3);
    }
    sp.needsUpdate = true;
  }
  const bf = o.befall ?? 0; H.befall.forEach(g => { const k = THREE.MathUtils.clamp(bf * 1.6 - g.userData.k * .6, 0, 1); g.visible = k > 0; g.scale.setScalar(k); });
  H.sonne.scale.setScalar(30 + (o.hitze || 0) * 25); H.sonne.material.color.set('#fff0c0').lerp(new THREE.Color('#ff7a30'), o.hitze || 0);
}
