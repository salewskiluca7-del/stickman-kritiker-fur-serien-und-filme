// 3D-Welt "Joker": leere Großstadt-Kreuzung, Klinik, Kartentisch, dunkler Fluss
import * as THREE from 'three';

let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function ctex(w, h, f, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } t.c = c; return t; }
const std = (o) => new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, ...o });
function box(par, w, h, d, mat, x, y, z, opt = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = opt.cast ?? true; m.receiveShadow = true; if (opt.ry) m.rotation.y = opt.ry; par.add(m); return m; }
function zyl(par, r1, r2, h, mat, x, y, z, rot, seg = 20) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; }
function plane(par, w, h, mat, x, y, z, rx = -Math.PI / 2, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; par.add(m); return m; }
const rauschen = (g, w, h, base, amp, n = 4000) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = (rnd() - .5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const STADT = V3(0, 0, 0), TISCH = V3(60, 0, 0), KLINIK = V3(100, 0, 0), FLUSS = V3(-100, 0, 0);
export const H = {};
const OL = '#1b1720';

// ---------- Spielkarten (eigenes Design)
export function karteZeichnen(g, w, h, art, wert = 'A') {
  g.clearRect(0, 0, w, h);
  g.fillStyle = '#fbf8f0'; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, w * .08); g.fill(); g.lineWidth = w * .025; g.strokeStyle = OL; g.stroke();
  const rot = art === 'herz' || art === 'karo';
  const sym = (x, y, s) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = rot ? '#c8262c' : OL; g.beginPath();
    if (art === 'herz') { g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -30, -55, 0, -22); g.bezierCurveTo(30, -55, 60, -10, 0, 30); }
    else if (art === 'karo') { g.moveTo(0, -40); g.lineTo(30, 0); g.lineTo(0, 40); g.lineTo(-30, 0); }
    else if (art === 'pik') { g.moveTo(0, -40); g.bezierCurveTo(50, 0, 30, 35, 4, 16); g.lineTo(12, 40); g.lineTo(-12, 40); g.lineTo(-4, 16); g.bezierCurveTo(-30, 35, -50, 0, 0, -40); }
    else { for (const [cx, cy] of [[0, -18], [-20, 8], [20, 8]]) { g.moveTo(cx + 16, cy); g.arc(cx, cy, 16, 0, 7); } g.moveTo(-6, 10); g.lineTo(-12, 40); g.lineTo(12, 40); g.lineTo(6, 10); }
    g.fill(); g.restore();
  };
  if (art === 'joker') {
    // Rahmen + Narrengesicht (eigene Zeichnung)
    g.strokeStyle = '#5a2a78'; g.lineWidth = w * .02; g.strokeRect(w * .1, h * .08, w * .8, h * .84);
    const cx = w / 2, cy = h * .52, r = w * .22;
    const farben = ['#5a2a78', '#1d1924', '#5a2a78'];
    [[-1, -.9], [0, -1.25], [1, -.9]].forEach(([dx, dy], i) => { g.beginPath(); g.moveTo(cx - r * .7 + dx * r * .5, cy - r * .55); g.quadraticCurveTo(cx + dx * r * 1.1, cy + dy * r * .9, cx + dx * r * 1.45, cy + dy * r * 1.45); g.quadraticCurveTo(cx + dx * r * .4, cy + dy * r * .7, cx + r * .7 + dx * r * .5, cy - r * .55); g.closePath(); g.fillStyle = farben[i]; g.fill(); g.lineWidth = w * .012; g.strokeStyle = OL; g.stroke(); g.beginPath(); g.arc(cx + dx * r * 1.45, cy + dy * r * 1.45, w * .035, 0, 7); g.fillStyle = '#d9b13a'; g.fill(); g.stroke(); });
    g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = '#fbfaf6'; g.fill(); g.lineWidth = w * .016; g.stroke();
    g.fillStyle = '#5a2a78'; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(cx + sx * r * .38, cy - r * .55); g.lineTo(cx + sx * r * .48, cy - r * .2); g.lineTo(cx + sx * r * .38, cy + r * .3); g.lineTo(cx + sx * r * .28, cy - r * .2); g.closePath(); g.fill(); }
    g.fillStyle = OL; for (const sx of [-1, 1]) { g.beginPath(); g.arc(cx + sx * r * .38, cy - r * .15, r * .09, 0, 7); g.fill(); }
    g.beginPath(); g.moveTo(cx - r * .55, cy + r * .35); g.quadraticCurveTo(cx, cy + r * .85, cx + r * .55, cy + r * .35); g.lineWidth = w * .02; g.strokeStyle = '#b3262e'; g.stroke();
    g.fillStyle = '#5a2a78'; g.font = `900 ${w * .13}px Inter`; g.textAlign = 'center'; g.fillText('JOKER', cx, h * .2);
    g.save(); g.translate(cx, h * .86); g.fillText('JOKER', 0, 0); g.restore();
  } else if (art === 'ruecken') {
    g.fillStyle = '#8a1f2a'; g.beginPath(); g.roundRect(w * .08, h * .06, w * .84, h * .88, w * .05); g.fill();
    g.strokeStyle = 'rgba(255,220,200,.35)'; g.lineWidth = w * .01; for (let i = -10; i < 20; i++) { g.beginPath(); g.moveTo(w * .08 + i * w * .08, h * .06); g.lineTo(w * .08 + i * w * .08 + h * .88, h * .94); g.stroke(); g.beginPath(); g.moveTo(w * .92 - i * w * .08, h * .06); g.lineTo(w * .92 - i * w * .08 - h * .88, h * .94); g.stroke(); }
  } else {
    g.fillStyle = rot ? '#c8262c' : OL; g.font = `900 ${w * .16}px Inter`; g.textAlign = 'center'; g.fillText(wert, w * .15, h * .15);
    g.save(); g.translate(w * .85, h * .85); g.rotate(Math.PI); g.fillText(wert, 0, 0); g.restore();
    sym(w * .15, h * .24, w * .0016); sym(w / 2, h / 2, w * .006);
  }
}
function karteMesh(art, wert, w = .63, h = .88) {
  const tf = ctex(256, 356, (g, W, Hh) => karteZeichnen(g, W, Hh, art, wert)), tb = ctex(256, 356, (g, W, Hh) => karteZeichnen(g, W, Hh, 'ruecken'));
  const grp = new THREE.Group();
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tf, roughness: .5, transparent: true, alphaTest: .1 }));
  const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tb, roughness: .5, transparent: true, alphaTest: .1 })); b.rotation.y = Math.PI;
  f.castShadow = b.castShadow = true; grp.add(f, b); grp.front = f; return grp;
}

export function welt(scene) {
  // ========== STADT (leere Kreuzung in der Dämmerung)
  const st = new THREE.Group(); st.position.copy(STADT); scene.add(st);
  const asph = std({ map: ctex(512, 512, (g, w, h) => rauschen(g, w, h, '#3d3f45', .06, 2500), [8, 8]), roughness: .85 });
  plane(st, 160, 160, asph, 0, 0, 0); asph.map.anisotropy = 16; asph.map.minFilter = THREE.LinearMipmapLinearFilter; asph.map.generateMipmaps = true;
  // Zebrastreifen (Scramble)
  const zebra = new THREE.MeshStandardMaterial({ color: '#e8e6e0', roughness: .7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const zebraD = zebra.clone(); zebraD.polygonOffsetFactor = -4; zebraD.polygonOffsetUnits = -4;
  const streifen = (cx, cz, rot, n = 10) => { for (let i = 0; i < n; i++) { const m = plane(st, .6, 4, zebra, 0, .03, 0); const o = (i - (n - 1) / 2) * 1.1; if (rot) { m.position.set(cx + o, .03, cz); } else { m.position.set(cx, .03, cz + o); m.rotation.z = Math.PI / 2; } } };
  streifen(0, -3, true); streifen(0, -17, true); streifen(-7, -10, false); streifen(7, -10, false);
  for (const s of [-1, 1]) { const d = plane(st, .6, 14, zebraD, 0, .05, -10); d.rotation.z = s * Math.PI / 4; d.scale.set(1, 1.2, 1); }
  // Bürgersteige
  const geh = std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#8a8680', .1, 3000); g.strokeStyle = 'rgba(40,40,40,.3)'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, [8, 8]) });
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(st, 40, .16, 40, geh, sx * 29, .08, -10 + sz * 29, { cast: false });
  // Gebäude
  const fensterTex = (hue, licht) => ctex(256, 512, (g, w, h) => { g.fillStyle = `hsl(${hue},12%,${26 + rnd() * 10}%)`; g.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++) { const an = rnd() < licht; g.fillStyle = an ? `hsl(${40 + rnd() * 20},70%,${60 + rnd() * 15}%)` : `hsl(215,25%,${14 + rnd() * 10}%)`; g.fillRect(10 + c * 41, 10 + r * 31, 30, 22); } });
  const mats = [0, 1, 2, 3, 4, 5].map(i => std({ map: fensterTex(200 + i * 20, .06 + (i % 3) * .04), roughness: .6, emissive: '#ffffff', emissiveIntensity: .0 }));
  H.fensterMats = mats; mats.forEach(m => { m.emissiveMap = m.map; m.emissive.set('#ffd9a0'); m.emissiveIntensity = .5; });
  const schilder = ['ボーダー', 'トウキョウ', 'カード', 'ゲーム', 'ネオン', 'ホテル'];
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    for (let k = 0; k < 5; k++) {
      const w = 7 + rnd() * 6, d = 7 + rnd() * 6, hgt = 14 + rnd() * 30;
      const x = sx * (13 + (k % 3) * 9 + rnd() * 2), z = -10 + sz * (13 + Math.floor(k / 3) * 11 + rnd() * 2) + (k === 4 ? sz * 6 : 0);
      const b = box(st, w, hgt, d, mats[(k + (sx > 0 ? 2 : 0)) % 6], x, hgt / 2, z); b.material.map.repeat.set(Math.round(w / 4), Math.round(hgt / 8)); b.material.map.wrapS = b.material.map.wrapT = THREE.RepeatWrapping;
      if (k < 3) { // Leuchtschild
        const txt = schilder[(k + (sx + 1) + (sz + 1) * 2) % 6], col = ['#ff3a7a', '#3ad8ff', '#ffd23a', '#9a5aff'][(k + sx + 2) % 4];
        const t = ctex(512, 128, (g, W, Hh) => { g.fillStyle = '#101018'; g.fillRect(0, 0, W, Hh); g.shadowColor = col; g.shadowBlur = 20; g.fillStyle = col; g.font = '900 80px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, Hh / 2 + 4); });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
        const fz = z - sz * (d / 2 + .05); m.position.set(x, 6 + k * 3, fz); m.rotation.y = sz > 0 ? Math.PI : 0; st.add(m);
      }
    }
  }
  // Großbildschirm (aus) an einem Gebäude
  H.screenTex = ctex(512, 288, () => {});
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshBasicMaterial({ map: H.screenTex, toneMapped: false })); scr.position.set(-13, 14, -27.9); st.add(scr);
  // verlassene Autos
  const auto = (x, z, ry, col) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; st.add(g); const k = std({ color: col, roughness: .35, metalness: .4 }); box(g, 1.8, .7, 4.2, k, 0, .6, 0); box(g, 1.6, .6, 2.2, std({ color: '#1a2230', roughness: .1, metalness: .6 }), 0, 1.2, -.2); for (const [a, b] of [[-.85, 1.3], [.85, 1.3], [-.85, -1.3], [.85, -1.3]]) zyl(g, .34, .34, .25, std({ color: '#111' }), a, .34, b, [0, 0, Math.PI / 2], 14); };
  auto(-4.5, 4, .1, '#b8bcc4'); auto(4.2, -26, -.2, '#8a1f2a'); auto(10, -6, 1.5, '#2a3a5a');
  // Ampeln
  for (const [x, z] of [[-7.5, -2.5], [7.5, -17.5], [7.5, -2.5], [-7.5, -17.5]]) { zyl(st, .06, .06, 4, std({ color: '#555' }), x, 2, z, null, 8); const l = box(st, .35, .9, .3, std({ color: '#222' }), x, 3.8, z); }
  // Riesige Joker-Karte über der Kreuzung
  H.riesenKarte = karteMesh('joker', '', 3.2, 4.5); H.riesenKarte.position.set(0, 7, -10); st.add(H.riesenKarte); H.riesenKarte.traverse(c => { c.castShadow = false; });
  H.riesenKarte.children.forEach(c => { c.material.emissive = new THREE.Color('#ffffff'); c.material.emissiveMap = c.material.map; c.material.emissiveIntensity = .35; });
  H.karteLicht = new THREE.PointLight('#c88aff', 30, 25, 1.6); H.karteLicht.position.set(0, 6, -8); st.add(H.karteLicht);

  // ========== KLINIK
  const ho = new THREE.Group(); ho.position.copy(KLINIK); scene.add(ho);
  const fliese = std({ map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#dfe8e6'; g.fillRect(0, 0, w, h); g.fillStyle = '#a9c4c0'; g.fillRect(0, h * .55, w, h * .45); g.strokeStyle = 'rgba(80,100,100,.25)'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, h * .55); g.lineTo(i * 32, h); g.stroke(); g.beginPath(); g.moveTo(0, h * .55 + i * 14); g.lineTo(w, h * .55 + i * 14); g.stroke(); } }, [4, 1]) });
  const linol = std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#b8b2a2', .07, 3000); g.strokeStyle = 'rgba(0,0,0,.12)'; g.strokeRect(0, 0, w, h); }, [5, 5]) });
  const raum = (cx, cz, w, d, hh) => { const add = (geo, mat, x, y, z, rx = 0, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; ho.add(m); };
    add(new THREE.PlaneGeometry(w, d), linol, cx, 0, cz, -Math.PI / 2); add(new THREE.PlaneGeometry(w, d), std({ color: '#f0f2ee' }), cx, hh, cz, Math.PI / 2);
    add(new THREE.PlaneGeometry(w, hh), fliese, cx, hh / 2, cz - d / 2); add(new THREE.PlaneGeometry(w, hh), fliese, cx, hh / 2, cz + d / 2, 0, Math.PI);
    add(new THREE.PlaneGeometry(d, hh), fliese, cx - w / 2, hh / 2, cz, 0, Math.PI / 2); add(new THREE.PlaneGeometry(d, hh), fliese, cx + w / 2, hh / 2, cz, 0, -Math.PI / 2); };
  raum(0, 0, 10, 8, 3.2);
  H.skyline = ctex(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fc4e2'); gr.addColorStop(1, '#f1e6d8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const x = i * 42 - 10, hh = 90 + (i * 53 % 200); g.fillStyle = `hsl(215,12%,${52 + (i % 4) * 5}%)`; g.fillRect(x, h - hh, 38, hh); g.fillStyle = 'rgba(255,255,255,.35)'; for (let r = 0; r < hh / 18; r++) g.fillRect(x + 6, h - hh + 8 + r * 18, 26, 6); }
    g.fillStyle = '#c8462c'; g.beginPath(); g.moveTo(700, h - 380); g.lineTo(730, h); g.lineTo(670, h); g.closePath(); g.fill(); g.fillRect(696, h - 400, 8, 30); // Funkturm
    g.strokeStyle = '#f0f2ee'; g.lineWidth = 22; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
  });
  const fw = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.8), new THREE.MeshBasicMaterial({ map: H.skyline, toneMapped: false })); fw.position.set(0, 1.85, -3.98); ho.add(fw);
  const bettM = std({ color: '#eef1f3' }), bettG = std({ color: '#9aa4aa', metalness: .5, roughness: .4 });
  const bett = (x) => { box(ho, 1.0, .18, 2.1, bettM, x, .55, -1.4); box(ho, .9, .14, .35, std({ color: '#ffffff' }), x, .71, -2.25); box(ho, 1.04, .1, 1.3, std({ color: '#b9d0e2' }), x, .66, -.95);
    box(ho, 1.06, 1.1, .05, bettG, x, .55, -2.5); box(ho, 1.06, .75, .05, bettG, x, .38, -.3); for (const dx of [-.48, .48]) for (const z of [-2.4, -.4]) zyl(ho, .025, .025, .5, bettG, x + dx, .25, z, null, 8); };
  bett(0); bett(-2.6);
  zyl(ho, .02, .02, 1.9, bettG, .95, .95, -2.2, null, 8); box(ho, .3, .02, .02, bettG, .95, 1.9, -2.2); box(ho, .14, .22, .06, std({ color: '#d8f0ff', transparent: true, opacity: .7 }), 1.05, 1.75, -2.2);
  // EKG-Monitor
  zyl(ho, .03, .03, 1.3, bettG, 1.35, .65, -1.9, null, 8); zyl(ho, .25, .25, .03, bettG, 1.35, .02, -1.9, null, 12);
  box(ho, .62, .46, .14, std({ color: '#2a2e34' }), 1.35, 1.45, -1.9);
  H.ekgTex = ctex(256, 192, () => {});
  H.ekg = new THREE.Mesh(new THREE.PlaneGeometry(.54, .38), new THREE.MeshBasicMaterial({ map: H.ekgTex, toneMapped: false })); H.ekg.position.set(1.35, 1.45, -1.82); ho.add(H.ekg);
  for (let i = 0; i < 2; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.4, .05, .2), new THREE.MeshBasicMaterial({ color: '#fff6e0', toneMapped: false })); l.position.set(-1.5 + i * 3, 3.17, -1); ho.add(l); }
  box(ho, .5, .6, .45, std({ color: '#c8c4b8' }), -1.3, .3, -2.2);
  H.HO_SITZ = { y: .74, boden: 0 };

  // ========== KARTENTISCH vor der Klinik
  const ti = new THREE.Group(); ti.position.copy(TISCH); scene.add(ti);
  const pflaster = std({ map: ctex(256, 256, (g, w, h) => { rauschen(g, w, h, '#a8a296', .1, 4000); g.strokeStyle = 'rgba(50,40,30,.3)'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } }, [20, 20]) });
  plane(ti, 80, 80, pflaster, 0, 0, 0);
  const fass = ctex(1024, 512, (g, w, h) => { rauschen(g, w, h, '#e8e6e0', .05, 5000); for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { g.fillStyle = '#4a6a86'; g.fillRect(20 + i * 84, 30 + r * 118, 60, 80); g.fillStyle = 'rgba(220,235,250,.5)'; g.fillRect(20 + i * 84, 30 + r * 118, 60, 24); } });
  box(ti, 40, 14, 10, [std({ color: '#ddd' }), std({ color: '#ddd' }), std({ color: '#ccc' }), std({ color: '#ccc' }), std({ map: fass }), std({ color: '#ddd' })], 0, 7, -14);
  const kreuz = ctex(256, 256, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#d4272f'; g.fillRect(96, 30, 64, 196); g.fillRect(30, 96, 196, 64); });
  const kr = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: kreuz })); kr.position.set(0, 11, -8.95); ti.add(kr);
  box(ti, 6, 3.2, .3, std({ color: '#2a3a4a', roughness: .1, metalness: .5 }), 0, 1.6, -9.0);
  // Tisch
  const holz = std({ color: '#7a5434', roughness: .6 });
  zyl(ti, .75, .75, .05, holz, 0, .76, 0, null, 32); zyl(ti, .06, .08, .74, holz, 0, .37, 0, null, 10); zyl(ti, .35, .4, .04, holz, 0, .02, 0, null, 16);
  // Karten auf dem Tisch
  H.karten = []; const arten = ['herz', 'pik', 'karo', 'kreuz']; const werte = ['A', 'K', 'Q', 'J', '10', '7', '3', '9', '5', '2', '8', '4'];
  for (let i = 0; i < 13; i++) {
    const joker = i === 6;
    const m = karteMesh(joker ? 'joker' : arten[i % 4], werte[i % 12], .2, .28);
    const a = rnd() * Math.PI * 2, r = joker ? .05 : .15 + rnd() * .5;
    const p = V3(Math.cos(a) * r, .79 + i * .0015, Math.sin(a) * r);
    m.position.copy(p); m.rotation.set(-Math.PI / 2, 0, rnd() * Math.PI * 2); ti.add(m);
    H.karten.push({ m, p, rz: m.rotation.z, joker, v: V3(1.5 + rnd() * 2, .8 + rnd() * 1.5, -.5 + rnd()), spin: V3(rnd() * 6, rnd() * 6, rnd() * 6), d: rnd() * .6 });
  }
  // Bäume, Bank, Blätter
  const laub = [std({ color: '#5f8a3e' }), std({ color: '#7aa24a' })];
  H.baeume = [];
  for (const [x, z, s] of [[-6, -6, 1], [6.5, -6.5, 1.1], [-9, 3, .9], [9, 4, 1]]) { zyl(ti, .15 * s, .22 * s, 4 * s, std({ color: '#5a4030' }), x, 2 * s, z, null, 10); const g = new THREE.Group(); g.position.set(x, 4.2 * s, z); ti.add(g); for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry((1.2 + rnd() * .5) * s, 1), laub[i % 2]); m.position.set((rnd() - .5) * 1.5 * s, (rnd() - .2) * 1.4 * s, (rnd() - .5) * 1.5 * s); m.castShadow = true; g.add(m); } H.baeume.push(g); }
  H.blaetter = []; const blattM = new THREE.MeshStandardMaterial({ color: '#8aa23a', side: THREE.DoubleSide });
  for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.08, .05), blattM); ti.add(m); H.blaetter.push({ m, o: V3((rnd() - .5) * 8, rnd() * 3, (rnd() - .5) * 6), k: rnd() }); }

  // ========== DUNKLER FLUSS (Grenze zwischen Leben und Tod)
  const fl = new THREE.Group(); fl.position.copy(FLUSS); scene.add(fl);
  H.wasser = new THREE.Mesh(new THREE.PlaneGeometry(300, 300, 120, 120), new THREE.MeshStandardMaterial({ color: '#0c1020', roughness: .18, metalness: .7 }));
  H.wasser.rotation.x = -Math.PI / 2; H.wasser.receiveShadow = true; fl.add(H.wasser); H.wasserBase = H.wasser.geometry.attributes.position.array.slice();
  // Ufer (Steininsel) wo Arisu steht
  const stein = std({ map: ctex(256, 256, (g, w, h) => rauschen(g, w, h, '#3a3a42', .2, 5000), [3, 3]), roughness: .95 });
  const ufer = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5.2, .6, 28), stein); ufer.position.set(0, .0, 4); ufer.receiveShadow = true; fl.add(ufer);
  for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.3 + rnd() * .5, 0), stein); const a = rnd() * Math.PI * 2; r.position.set(Math.cos(a) * (4 + rnd()), .1, 4 + Math.sin(a) * (4 + rnd())); r.castShadow = true; fl.add(r); }
  H.UFER_Y = .3;
  // Steg
  const stegM = std({ color: '#4a3a2c' });
  for (let i = 0; i < 8; i++) box(fl, 1.6, .08, .3, stegM, 0, .36, -.6 - i * .36);
  for (const x of [-.7, .7]) for (let i = 0; i < 3; i++) zyl(fl, .06, .06, 1.2, stegM, x, -.1, -.8 - i * 1.1, null, 8);
  // Boot
  H.boot = new THREE.Group(); fl.add(H.boot);
  const bootM = std({ color: '#3a2a20', roughness: .7 });
  const rumpf = new THREE.Mesh(new THREE.CylinderGeometry(.8, .5, 4, 16, 1, true, 0, Math.PI), bootM); rumpf.rotation.set(0, 0, Math.PI / 2); rumpf.rotation.order = 'ZYX'; rumpf.geometry.rotateX(Math.PI / 2); rumpf.geometry.rotateY(Math.PI / 2); rumpf.material.side = THREE.DoubleSide;
  const hull = new THREE.Group(); H.boot.add(hull);
  box(hull, 1.3, .1, 3.6, bootM, 0, .1, 0); for (const sx of [-1, 1]) { const s = box(hull, .1, .45, 3.6, bootM, sx * .65, .3, 0); }
  for (const sz of [-1, 1]) { const b = box(hull, 1.4, .45, .1, bootM, 0, .3, sz * 1.8); }
  box(hull, .3, .55, .5, bootM, 0, .38, 2.05); box(hull, .3, .55, .5, bootM, 0, .38, -2.05);
  box(hull, 1.2, .06, .35, std({ color: '#5a4a3a' }), 0, .5, .2); // Sitzbank
  H.BOOT_SITZ_Y = .53;
  // Laterne am Bug
  zyl(H.boot, .03, .03, 1.8, std({ color: '#222' }), 0, 1.2, -1.9, null, 8);
  H.laterne = new THREE.Mesh(new THREE.SphereGeometry(.12, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffcf70', toneMapped: false })); H.laterne.position.set(0, 2.1, -1.9); H.boot.add(H.laterne);
  H.laternenLicht = new THREE.PointLight('#ffb050', 8, 9, 1.4); H.laternenLicht.position.set(0, 2.0, -1.9); H.boot.add(H.laternenLicht);
  // Stab-Laterne für den wartenden Joker (separat)
  H.stab = new THREE.Group(); fl.add(H.stab);
  zyl(H.stab, .025, .025, 2.2, std({ color: '#2a2230' }), 0, 1.1, 0, null, 8);
  H.stabLampe = new THREE.Mesh(new THREE.SphereGeometry(.11, 14, 10), new THREE.MeshBasicMaterial({ color: '#d8a8ff', toneMapped: false })); H.stabLampe.position.set(0, 2.25, 0); H.stab.add(H.stabLampe);
  H.stabLicht = new THREE.PointLight('#c08aff', 6, 8, 1.4); H.stabLicht.position.set(0, 2.2, 0); H.stab.add(H.stabLicht);
  // Licht am fernen Ufer (= das echte Leben)
  const glow = ctex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,250,230,1)'); gr.addColorStop(.2, 'rgba(255,230,180,.8)'); gr.addColorStop(1, 'rgba(255,200,140,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
  H.lebenLicht = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: '#ffffff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })); H.lebenLicht.scale.set(30, 30, 1); H.lebenLicht.position.set(0, 4, -80); fl.add(H.lebenLicht);
  // Nebelschwaden
  const nebelT = ctex(256, 128, (g) => { for (let i = 0; i < 30; i++) { const gr = g.createRadialGradient(20 + rnd() * 216, 40 + rnd() * 48, 0, 20 + rnd() * 216, 40 + rnd() * 48, 30 + rnd() * 30); gr.addColorStop(0, 'rgba(200,190,230,.25)'); gr.addColorStop(1, 'rgba(200,190,230,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 128); } });
  H.nebel = [];
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.5), new THREE.MeshBasicMaterial({ map: nebelT, transparent: true, depthWrite: false, opacity: .55, fog: false })); m.position.set((rnd() - .5) * 40, .6 + rnd() * 1.2, -rnd() * 60 + 6); fl.add(m); H.nebel.push({ m, x0: m.position.x, s: .2 + rnd() * .4 }); }
  // schwebende Karten über dem Wasser
  H.schwebKarten = [];
  for (let i = 0; i < 12; i++) { const k = karteMesh(['herz', 'pik', 'karo', 'kreuz'][i % 4], ['A', 'K', 'Q', 'J', '10', '7'][i % 6], .5, .7); k.position.set((rnd() - .5) * 18, 1 + rnd() * 3, -4 - rnd() * 30); fl.add(k); k.children.forEach(c => { c.material.emissive = new THREE.Color('#ffffff'); c.material.emissiveMap = c.material.map; c.material.emissiveIntensity = .25; }); H.schwebKarten.push({ k, p: k.position.clone(), ph: rnd() * 6 }); }
  return H;
}

export function zeichneEKG(t, modus) { // 'flach' | 'puls'
  const g = H.ekgTex.c.getContext('2d'), w = 256, h = 192;
  g.fillStyle = '#05120c'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(80,200,120,.15)'; for (let x = 0; x <= w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  g.strokeStyle = modus === 'flach' ? '#ff5a4a' : '#6dff9a'; g.lineWidth = 3; g.shadowColor = g.strokeStyle; g.shadowBlur = 10; g.beginPath();
  for (let x = 0; x <= w; x += 2) {
    let y = h * .55;
    if (modus === 'puls') { const ph = ((x / w) * 2.2 - t * 1.4) % 1, q = ph < 0 ? ph + 1 : ph; if (q > .4 && q < .44) y -= 70 * Math.sin((q - .4) / .04 * Math.PI); else if (q > .44 && q < .47) y += 22 * Math.sin((q - .44) / .03 * Math.PI); }
    x ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.stroke(); g.shadowBlur = 0;
  g.fillStyle = modus === 'flach' ? '#ff5a4a' : '#6dff9a'; g.font = '700 30px monospace'; g.fillText(modus === 'flach' ? '0' : '72', 200, 40);
  H.ekgTex.needsUpdate = true;
}
export function zeichneScreen(t, an) {
  const g = H.screenTex.c.getContext('2d'), w = 512, h = 288;
  g.fillStyle = '#08080c'; g.fillRect(0, 0, w, h);
  if (an > 0) { g.globalAlpha = an; for (let y = 0; y < h; y += 4) { g.fillStyle = `rgba(${120 + 100 * Math.random()},40,${160 + 80 * Math.random()},.25)`; g.fillRect(0, y, w, 2); } g.fillStyle = '#d8a8ff'; g.font = '900 90px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(Math.sin(t * 9) > -.6 ? 'GAME CLEAR' : '', w / 2, h / 2); g.globalAlpha = 1; }
  H.screenTex.needsUpdate = true;
}
export function animWelt(t, wind) {
  // Wasser-Wellen
  const p = H.wasser.geometry.attributes.position, b = H.wasserBase;
  for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1]; p.array[i * 3 + 2] = Math.sin(x * .35 + t * 1.1) * .06 + Math.sin(y * .5 - t * .8) * .05; }
  p.needsUpdate = true; H.wasser.geometry.computeVertexNormals();
  for (const n of H.nebel) n.m.position.x = n.x0 + Math.sin(t * n.s) * 3;
  for (const s of H.schwebKarten) { s.k.position.y = s.p.y + Math.sin(t * .8 + s.ph) * .25; s.k.rotation.y = t * .3 + s.ph; s.k.rotation.z = Math.sin(t * .5 + s.ph) * .2; }
  H.riesenKarte.rotation.y = Math.sin(t * .6) * .5; H.riesenKarte.position.y = 7 + Math.sin(t * 1.1) * .25;
  for (const [i, g] of H.baeume.entries()) g.rotation.z = Math.sin(t * 2.2 + i) * .02 * (1 + wind * 3);
}
// Karten wegwehen: k = 0 (liegen) … Zeit seit Windstoß
export function wind(dt) {
  for (const c of H.karten) {
    if (c.joker || dt <= c.d) { c.m.position.copy(c.p); c.m.rotation.set(-Math.PI / 2, 0, c.rz + (c.joker ? 0 : Math.sin(Math.max(0, dt) * 30) * .02 * (dt > 0))); continue; }
    const u = dt - c.d; c.m.position.set(c.p.x + c.v.x * u + .8 * u * u, c.p.y + c.v.y * u - .15 * u * u + .4 * Math.sin(u * 4), c.p.z + c.v.z * u);
    c.m.rotation.set(-Math.PI / 2 + c.spin.x * u, c.spin.y * u, c.rz + c.spin.z * u);
  }
  for (const b of H.blaetter) { const u = Math.max(0, dt); b.m.position.set(b.o.x + ((u * (3 + b.k * 3) + b.k * 10) % 16) - 8, b.o.y + Math.sin(u * 3 + b.k * 9) * .4 + .2, b.o.z); b.m.rotation.set(u * 5 + b.k, u * 3, u * 4); b.m.visible = dt > 0; }
}
