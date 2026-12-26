// Detaillierter Innenraum (Menschenmassstab) für die vergrösserte Hülle aus flugzeug.js
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TL = new THREE.TextureLoader();
function tex(name, rep = 1, srgb = true) {
  const t = TL.load(name); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}
const PROFIL = [[.05, -4.9], [.16, -4.4], [.3, -3.4], [.48, -2.2], [.68, -1.0], [.78, -.1], [.8, .6], [.78, 1.3], [.7, 2.0], [.6, 2.6], [.5, 3.05], [.34, 3.45], [.12, 3.65]];
export function radius(z) { const y = z / 1.2; for (let i = 0; i < PROFIL.length - 1; i++) { const [ra, a] = PROFIL[i], [rb, b] = PROFIL[i + 1]; if (y >= a && y <= b) return 1.25 * (ra + (rb - ra) * (y - a) / (b - a)); } return .1; }

// ---------- Instrumententafel (Canvas) ----------
function panelTex() {
  const W = 2048, H = 640, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#2a2c30'); grd.addColorStop(1, '#1b1c1f'); g.fillStyle = grd; g.fillRect(0, 0, W, H);
  // Struktur-Lack
  const im = g.getImageData(0, 0, W, H); for (let i = 0; i < im.data.length; i += 4) { const n = (Math.random() - .5) * 10; im.data[i] += n; im.data[i + 1] += n; im.data[i + 2] += n; } g.putImageData(im, 0, 0);
  const schraube = (x, y) => { g.fillStyle = '#6b6e74'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.strokeStyle = '#2a2a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x + 4, y); g.stroke(); };
  const uhrRahmen = (x, y, r) => {
    g.fillStyle = '#0c0d0f'; g.fillRect(x - r - 14, y - r - 14, 2 * r + 28, 2 * r + 28);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => schraube(x + a * (r + 4), y + b * (r + 4)));
    const gg = g.createRadialGradient(x, y - r * .3, r * .1, x, y, r); gg.addColorStop(0, '#1a1b1e'); gg.addColorStop(1, '#050506');
    g.fillStyle = gg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#3a3c40'; g.lineWidth = 5; g.stroke();
  };
  const skala = (x, y, r, n, lang = 5, a0 = -Math.PI * .75, a1 = Math.PI * .75, zahlen = null) => {
    g.strokeStyle = '#eee'; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n - Math.PI / 2, L = i % lang ? .1 : .18; g.lineWidth = i % lang ? 2 : 4; g.beginPath(); g.moveTo(x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9); g.lineTo(x + Math.cos(a) * r * (.9 - L), y + Math.sin(a) * r * (.9 - L)); g.stroke(); }
    if (zahlen) { g.fillStyle = '#eee'; g.font = `700 ${r * .2}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; zahlen.forEach((z, i) => { const a = a0 + (a1 - a0) * i / (zahlen.length - 1) - Math.PI / 2; g.fillText(z, x + Math.cos(a) * r * .58, y + Math.sin(a) * r * .58); }); }
  };
  const bogen = (x, y, r, a0, a1, col) => { g.strokeStyle = col; g.lineWidth = r * .07; g.beginPath(); g.arc(x, y, r * .86, a0 - Math.PI / 2, a1 - Math.PI / 2); g.stroke(); };
  const titel = (x, y, r, t) => { g.fillStyle = '#bbb'; g.font = `600 ${r * .13}px Inter`; g.textAlign = 'center'; g.fillText(t, x, y + r * .38); };
  const R = 118, X0 = 520, DX = 290, Y1 = 175, Y2 = 455;
  // Fahrtmesser
  uhrRahmen(X0, Y1, R); bogen(X0, Y1, R, -2.0, -.3, '#2a9d3c'); bogen(X0, Y1, R, -.3, .9, '#e5c21b'); bogen(X0, Y1, R, -2.4, -1.3, '#ddd'); skala(X0, Y1, R, 32, 4, -2.36, 2.36, ['40', '60', '80', '100', '120', '140', '160', '180', '200']); titel(X0, Y1, R, 'AIRSPEED KNOTS');
  // Künstlicher Horizont
  uhrRahmen(X0 + DX, Y1, R); g.save(); g.beginPath(); g.arc(X0 + DX, Y1, R * .92, 0, 7); g.clip(); g.translate(X0 + DX, Y1); g.rotate(.22);
  g.fillStyle = '#2f6db5'; g.fillRect(-R, -R, 2 * R, R + 12); g.fillStyle = '#7a4b25'; g.fillRect(-R, 12, 2 * R, R); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(-R, 12); g.lineTo(R, 12); g.stroke();
  for (let i = -2; i <= 2; i++) if (i) { g.beginPath(); g.moveTo(-25 + Math.abs(i) * 3, 12 - i * 22); g.lineTo(25 - Math.abs(i) * 3, 12 - i * 22); g.stroke(); }
  g.restore(); g.strokeStyle = '#ffb01a'; g.lineWidth = 7; g.beginPath(); g.moveTo(X0 + DX - 60, Y1); g.lineTo(X0 + DX - 18, Y1); g.lineTo(X0 + DX, Y1 + 14); g.lineTo(X0 + DX + 18, Y1); g.lineTo(X0 + DX + 60, Y1); g.stroke();
  // Höhenmesser
  uhrRahmen(X0 + 2 * DX, Y1, R); skala(X0 + 2 * DX, Y1, R, 50, 5, 0, Math.PI * 2 * .98, ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']); titel(X0 + 2 * DX, Y1, R, 'ALT');
  g.fillStyle = '#000'; g.fillRect(X0 + 2 * DX + 30, Y1 - 12, 54, 24); g.fillStyle = '#ddd'; g.font = '600 18px Inter'; g.fillText('29.92', X0 + 2 * DX + 57, Y1 + 6);
  // Wendezeiger
  uhrRahmen(X0, Y2, R); g.fillStyle = '#ddd'; g.beginPath(); g.moveTo(X0 - 70, Y2 + 8); g.lineTo(X0 + 70, Y2 - 14); g.lineTo(X0 + 70, Y2 - 6); g.lineTo(X0 - 70, Y2 + 16); g.fill(); g.beginPath(); g.arc(X0, Y2, 14, 0, 7); g.fill();
  g.strokeStyle = '#ddd'; g.lineWidth = 3; g.strokeRect(X0 - 40, Y2 + 42, 80, 22); g.beginPath(); g.arc(X0 + 9, Y2 + 53, 9, 0, 7); g.fillStyle = '#111'; g.fill(); titel(X0, Y2, R, 'TURN COORDINATOR');
  // Kurskreisel
  uhrRahmen(X0 + DX, Y2, R); skala(X0 + DX, Y2, R, 72, 6, 0, Math.PI * 2 * .986, ['N', '3', '6', 'E', '12', '15', 'S', '21', '24', 'W', '30', '33']);
  g.strokeStyle = '#ffb01a'; g.lineWidth = 5; g.beginPath(); g.moveTo(X0 + DX, Y2 - 50); g.lineTo(X0 + DX, Y2 + 50); g.moveTo(X0 + DX - 30, Y2 - 10); g.lineTo(X0 + DX + 30, Y2 - 10); g.stroke();
  // Variometer
  uhrRahmen(X0 + 2 * DX, Y2, R); skala(X0 + 2 * DX, Y2, R, 40, 5, -Math.PI * .95 + Math.PI / 2, Math.PI * .95 + Math.PI / 2, ['0', '5', '10', '15', '20', '15', '10', '5', '0']); titel(X0 + 2 * DX, Y2, R, 'VERTICAL SPEED');
  // Motorinstrumente links
  for (let i = 0; i < 4; i++) { const x = 175, y = 95 + i * 140, r = 56; uhrRahmen(x, y, r); bogen(x, y, r, -1.6, .6, '#2a9d3c'); bogen(x, y, r, .6, 1.6, i === 1 ? '#d52b2b' : '#e5c21b'); skala(x, y, r, 12, 3, -2.2, 2.2);
    g.fillStyle = '#bbb'; g.font = '600 13px Inter'; g.textAlign = 'center'; g.fillText(['RPM', 'OIL TEMP', 'OIL PRESS', 'FUEL'][i], x, y + 36); }
  // Funk-/Navi-Stapel rechts
  for (let i = 0; i < 4; i++) { const x = 1420, y = 40 + i * 120; g.fillStyle = '#0d0e10'; g.fillRect(x, y, 430, 100); g.fillStyle = '#26282c'; g.fillRect(x + 6, y + 6, 418, 88);
    g.fillStyle = '#071a0d'; g.fillRect(x + 80, y + 24, 250, 52); g.fillStyle = i === 0 ? '#ff5a3a' : '#5dff8a'; g.font = '600 38px monospace'; g.textAlign = 'left'; g.fillText(['121.50', '124.85', '7700', '118.10'][i], x + 96, y + 64);
    for (const k of [0, 1]) { g.fillStyle = '#111'; g.beginPath(); g.arc(x + 30 + k * 370, y + 50, 22, 0, 7); g.fill(); g.strokeStyle = '#555'; g.lineWidth = 3; g.stroke(); } }
  // Warnleuchten
  const warn = [['ENGINE FIRE', '#ff2a1a'], ['OIL PRESS', '#ff2a1a'], ['VOLTS', '#ffb01a'], ['VAC', '#ffb01a']];
  warn.forEach(([t, c], i) => { const x = 1420 + i * 108, y = 545; g.fillStyle = '#111'; g.fillRect(x, y, 100, 44); g.fillStyle = i < 2 ? c : '#3a2a12'; g.globalAlpha = i < 2 ? .9 : .6; g.fillRect(x + 4, y + 4, 92, 36); g.globalAlpha = 1; g.fillStyle = '#000'; g.font = '800 13px Inter'; g.textAlign = 'center'; g.fillText(t, x + 50, y + 27); });
  // Kippschalter
  ['MASTER', 'FUEL PUMP', 'BEACON', 'LAND', 'TAXI', 'NAV', 'STROBE', 'PITOT'].forEach((t, i) => { const x = 80 + i * 70, y = 600; g.fillStyle = '#ddd'; g.font = '600 12px Inter'; g.textAlign = 'center'; g.fillText(t, x, y + 26); g.fillStyle = '#0a0a0a'; g.fillRect(x - 10, y - 30, 20, 40); g.fillStyle = i % 3 ? '#cfd2d6' : '#d33'; g.fillRect(x - 6, y - 30, 12, 22); });
  // Zündschloss + Typenschild
  g.fillStyle = '#9aa0a6'; g.beginPath(); g.arc(1300, 590, 28, 0, 7); g.fill(); g.fillStyle = '#222'; g.fillRect(1296, 572, 8, 36);
  g.fillStyle = '#bbb'; g.font = '700 16px Inter'; g.textAlign = 'center'; g.fillText('MAX 2400 RPM · NO SMOKING · OCCUPANTS FASTEN SEAT BELTS', 1000, 625);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function stoffTex(farbe, rauh = 18) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.fillStyle = farbe; g.fillRect(0, 0, 256, 256);
  const im = g.getImageData(0, 0, 256, 256); for (let i = 0; i < im.data.length; i += 4) { const n = (Math.random() - .5) * rauh; im.data[i] += n; im.data[i + 1] += n; im.data[i + 2] += n; } g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function baueKabine() {
  const K = new THREE.Group(); K.name = 'kabine';
  const leder = new THREE.MeshStandardMaterial({ map: tex('tex/fabric_leather_02_diff.jpg', 1.5), normalMap: tex('tex/fabric_leather_02_nor_gl.jpg', 1.5, false), color: '#e2d2c2', roughness: .55 });
  const teppich = new THREE.MeshStandardMaterial({ map: tex('tex/dirty_carpet_diff.jpg', 3), normalMap: tex('tex/dirty_carpet_nor_gl.jpg', 3, false), roughness: 1 });
  const plastik = new THREE.MeshStandardMaterial({ map: stoffTex('#a9a59c', 10), roughness: .7 });
  const plastikD = new THREE.MeshStandardMaterial({ map: stoffTex('#3a3b3e', 12), roughness: .65 });
  const schwarz = new THREE.MeshStandardMaterial({ color: '#141416', roughness: .45 });
  const chrom = new THREE.MeshStandardMaterial({ color: '#c9ccd1', roughness: .18, metalness: 1 });
  const gurtM = new THREE.MeshStandardMaterial({ map: stoffTex('#2c3036', 22), roughness: .9 });
  const rotM = new THREE.MeshStandardMaterial({ color: '#b3181c', roughness: .35 });
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, par = K) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = m.receiveShadow = true; par.add(m); return m; };

  // Boden mit Teppich + Sitzschienen
  add(new THREE.BoxGeometry(1.5, .04, 3.9), teppich, 0, -.72, .15);
  for (const x of [-.55, -.25, .25, .55]) add(new THREE.BoxGeometry(.03, .025, 1.3), chrom, x, -.69, .7);
  // Seitenverkleidungen (untere Wände) mit Armlehne, Kartentasche, Griff
  for (const s of [-1, 1]) {
    const x = s * .86;
    add(new THREE.BoxGeometry(.06, .5, 2.6), plastik, x, -.44, .3);
    add(new RoundedBoxGeometry(.12, .07, .55, 3, .03), leder, s * .8, -.13, .85);                // Armlehne
    add(new THREE.BoxGeometry(.03, .22, .42), plastikD, s * .82, -.42, .85);                      // Kartentasche
    add(new THREE.BoxGeometry(.035, .03, .16), chrom, s * .81, -.05, 1.12, 0, 0, 0);               // Türgriff
  }
  // Mittelkonsole mit Gas/Gemisch, Trimmrad, Brandhahn, Feuerlöscher
  add(new RoundedBoxGeometry(.24, .3, .7, 3, .03), plastikD, 0, -.55, 1.25);
  const hebel = (x, col, z) => { add(new THREE.CylinderGeometry(.008, .008, .14, 8), chrom, x, -.12, z, Math.PI / 2 - .2); add(new THREE.SphereGeometry(.026, 14, 10), col, x, -.12, z - .08); };
  hebel(-.04, schwarz, 1.5); hebel(.04, rotM, 1.5);
  add(new THREE.CylinderGeometry(.09, .09, .025, 24), schwarz, .0, -.38, 1.12, 0, 0, Math.PI / 2);   // Trimmrad
  add(new THREE.CylinderGeometry(.05, .05, .02, 20), rotM, 0, -.395, .88);                          // Brandhahn
  const loescher = new THREE.Group(); loescher.position.set(.0, -.5, .55); K.add(loescher);
  add(new THREE.CylinderGeometry(.045, .045, .3, 16), rotM, 0, 0, 0, 0, 0, Math.PI / 2, loescher); add(new THREE.BoxGeometry(.04, .06, .05), schwarz, .17, .02, 0, 0, 0, 0, loescher);

  // Instrumententafel + Blendschutz
  const pt = panelTex();
  const panel = add(new RoundedBoxGeometry(1.66, .55, .1, 3, .02), new THREE.MeshStandardMaterial({ color: '#2a2c30', roughness: .7 }), 0, .02, 1.66);
  const face = add(new THREE.PlaneGeometry(1.6, .5), new THREE.MeshStandardMaterial({ map: pt, roughness: .55, emissive: '#ffffff', emissiveMap: pt, emissiveIntensity: .12 }), 0, .02, 1.605, 0, Math.PI, 0);
  const blende = add(new RoundedBoxGeometry(1.7, .07, .32, 3, .03), new THREE.MeshStandardMaterial({ map: stoffTex('#202124', 26), roughness: 1 }), 0, .32, 1.58);
  // Glas der Instrumente (Spiegelung)
  const glas = new THREE.MeshStandardMaterial({ color: '#000', roughness: .05, metalness: 1, transparent: true, opacity: .16 });
  for (const [u, v, r] of [[520, 175, 118], [810, 175, 118], [1100, 175, 118], [520, 455, 118], [810, 455, 118], [1100, 455, 118]]) add(new THREE.CircleGeometry(r / 2048 * 1.6, 32), glas, (1024 - u) / 2048 * 1.6, .02 + (320 - v) / 640 * .5, 1.6, 0, Math.PI, 0);
  // Bewegliche Zeiger (Fahrt, Höhe, Variometer)
  const zeiger = {};
  for (const [name, u, v] of [['fahrt', 520, 175], ['hoehe', 1100, 175], ['hoehe2', 1100, 175], ['vario', 1100, 455]]) {
    const piv = new THREE.Group(); piv.position.set((1024 - u) / 2048 * 1.6, .02 + (320 - v) / 640 * .5, 1.598); piv.rotation.y = Math.PI; K.add(piv);
    const L = name === 'hoehe2' ? .045 : .075; const n = new THREE.Mesh(new THREE.BoxGeometry(name === 'hoehe2' ? .01 : .006, L, .002), new THREE.MeshBasicMaterial({ color: '#f4f4f4' })); n.position.y = L / 2 - .008; piv.add(n); zeiger[name] = piv;
  }
  // Warnlicht
  const warnL = add(new THREE.PlaneGeometry(.075, .034), new THREE.MeshBasicMaterial({ color: '#ff2a1a' }), (1024 - 1470) / 2048 * 1.6, .02 + (320 - 567) / 640 * .5, 1.599, 0, Math.PI, 0);
  // Kompass auf dem Blendschutz
  add(new RoundedBoxGeometry(.09, .07, .08, 2, .015), schwarz, 0, .39, 1.52); add(new THREE.CylinderGeometry(.03, .03, .05, 16), new THREE.MeshStandardMaterial({ color: '#e9e2c8', roughness: .4 }), 0, .39, 1.475, 0, 0, Math.PI / 2);
  // Steuerhörner
  for (const s of [-1, 1]) {
    const x = s * .4;
    add(new THREE.CylinderGeometry(.018, .018, .36, 10), chrom, x, -.02, 1.42, Math.PI / 2);
    add(new RoundedBoxGeometry(.06, .08, .05, 2, .015), schwarz, x, -.02, 1.24);
    const horn = new THREE.Shape(); horn.moveTo(-.17, .04); horn.quadraticCurveTo(-.2, -.07, -.13, -.09); horn.lineTo(.13, -.09); horn.quadraticCurveTo(.2, -.07, .17, .04); horn.lineTo(.14, .05); horn.quadraticCurveTo(.15, -.05, .1, -.055); horn.lineTo(-.1, -.055); horn.quadraticCurveTo(-.15, -.05, -.14, .05);
    const hg = new THREE.ExtrudeGeometry(horn, { depth: .035, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2 });
    add(hg, schwarz, x, -.0, 1.22, 0, 0, 0);
    // Pedale
    for (const p of [-.09, .09]) add(new RoundedBoxGeometry(.08, .13, .02, 2, .008), chrom, x + p, -.6, 1.5, -.5);
  }
  // Sitze (Leder, abgerundet) vorne + hinten
  const sitz = (x, z) => {
    const S = new THREE.Group(); S.position.set(x, 0, z); K.add(S);
    add(new RoundedBoxGeometry(.5, .13, .52, 4, .05), leder, 0, -.44, .02, -.06, 0, 0, S);
    add(new RoundedBoxGeometry(.5, .72, .12, 4, .05), leder, 0, -.02, -.28, -.16, 0, 0, S);
    add(new RoundedBoxGeometry(.3, .18, .1, 4, .04), leder, 0, .44, -.36, -.16, 0, 0, S);           // Kopfstütze
    for (const k of [-1, 1]) add(new THREE.CylinderGeometry(.012, .012, .12, 8), chrom, k * .1, .33, -.35, -.16, 0, 0, S);
    for (const k of [-.18, .18]) add(new THREE.BoxGeometry(.04, .2, .04), chrom, k, -.6, 0, 0, 0, 0, S);
    // Beckengurt (offen, hängt herunter)
    for (const k of [-1, 1]) { add(new THREE.BoxGeometry(.05, .006, .28), gurtM, k * .24, -.38, .02, .3, 0, k * 1.2, S); }
    add(new THREE.BoxGeometry(.05, .02, .06), chrom, .27, -.47, .14, 0, 0, 0, S);
    return S;
  };
  sitz(-.4, .95); sitz(.4, .95); sitz(-.4, -.15); sitz(.4, -.15);
  // Schultergurte von der Decke
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(.05, .55, .006), gurtM, s * .72, .45, .78, -.2, 0, s * .35);
  // Dachkonsole: Lüftungsdüsen, Leselicht, Sonnenblenden
  add(new RoundedBoxGeometry(.3, .04, .5, 2, .015), plastik, 0, .93, 1.05);
  for (const s of [-1, 1]) { add(new THREE.SphereGeometry(.03, 14, 10), plastikD, s * .5, .82, 1.3); add(new THREE.CylinderGeometry(.018, .018, .02, 12), schwarz, s * .5, .8, 1.33, .6);
    add(new RoundedBoxGeometry(.4, .012, .17, 2, .005), plastikD, s * .38, .83, 1.5, .15); }
  add(new THREE.CircleGeometry(.04, 20), new THREE.MeshBasicMaterial({ color: '#fff6dd' }), 0, .909, 1.0, Math.PI / 2);
  // Headsets an Haken
  const headset = (x, y, z, ry) => { const h = new THREE.Group(); h.position.set(x, y, z); h.rotation.y = ry; K.add(h);
    add(new THREE.TorusGeometry(.09, .01, 8, 24, Math.PI), schwarz, 0, 0, 0, 0, 0, 0, h); for (const k of [-1, 1]) add(new THREE.CylinderGeometry(.045, .045, .035, 18), new THREE.MeshStandardMaterial({ color: '#4a4f55', roughness: .5 }), k * .09, -.03, 0, 0, 0, Math.PI / 2, h); };
  headset(-.8, .45, .2, Math.PI / 2); headset(.8, .45, .2, -Math.PI / 2);
  // Rückbank: Fallschirmtaschen + Gepäcknetz
  const taschenM = new THREE.MeshStandardMaterial({ map: stoffTex('#2f3a2a', 30), roughness: .95 });
  const tasche = add(new RoundedBoxGeometry(.42, .34, .55, 4, .06), taschenM, -.38, -.22, -.1, 0, .15, 0); add(new RoundedBoxGeometry(.42, .34, .55, 4, .06), taschenM, .36, -.22, -.12, 0, -.1, 0);
  for (let i = 0; i < 5; i++) add(new THREE.BoxGeometry(1.3, .006, .006), gurtM, 0, -.3 + i * .14, -.95);
  K.userData = { warn: warnL, zeiger, tasche, panel: face };
  return K;
}
