// Detailreiche Block-Figuren (eigenes Design) für die "Was wäre, wenn…"-Videos.
// person(o) → THREE.Group, gleiche Schnittstelle wie vorher: userData {legL, legR, armL, armR, head, faces, setMood(m)}
// Optionen: skin, eyes, hair, hairStyle ('kurz'|'lang'|'dutt'|'seite'|'glatze'), beard ('stoppeln'|'voll'), old, mood,
//           top ('tshirt'|'hemd'|'pulli'|'kasack'), shirt, pants, shoes, coat (Farbe Kittel/Mantel), arzt (Stethoskop+Schild),
//           glasses, freckles, lipstick, height (Skalierung)
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const geoCache = new Map();
function rgeo(w, h, d, r) {
  r = r ?? Math.min(.04, Math.min(w, h, d) * .22);
  const k = [w, h, d, r].map(v => v.toFixed(3)).join('|');
  if (!geoCache.has(k)) geoCache.set(k, new RoundedBoxGeometry(w, h, d, 2, r));
  return geoCache.get(k);
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// --- Stoffstruktur (weiß, wird per Materialfarbe eingefärbt)
const weave = canvasTex(128, 128, (g, W) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, W);
  for (let i = 0; i < W; i += 2) { g.fillStyle = 'rgba(0,0,0,.045)'; g.fillRect(i, 0, 1, W); g.fillStyle = 'rgba(0,0,0,.03)'; g.fillRect(0, i, W, 1); }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * .05})`; g.fillRect(rnd() * W, rnd() * W, 2, 1); }
});
weave.wrapS = weave.wrapT = THREE.RepeatWrapping; weave.repeat.set(2, 2);
const denim = canvasTex(128, 128, (g, W) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, W);
  for (let i = -W; i < W; i += 3) { g.strokeStyle = 'rgba(0,0,0,.09)'; g.beginPath(); g.moveTo(i, 0); g.lineTo(i + W, W); g.stroke(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * .25})`; g.fillRect(rnd() * W, rnd() * W, 1, 2); }
});
denim.wrapS = denim.wrapT = THREE.RepeatWrapping;
const hairTex = canvasTex(64, 64, (g, W) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, W);
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(0,0,0,${.08 + rnd() * .14})`; g.lineWidth = 1; const x = rnd() * W, y = rnd() * W; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 3, y + 6 + rnd() * 8); g.stroke(); }
});
const mats = new Map();
function M(col, o = {}) {
  const k = col + JSON.stringify(o);
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: col, roughness: .85, ...o }));
  return mats.get(k);
}
const stoffM = col => M(col, { map: weave, roughness: .95 });
const jeansM = col => M(col, { map: denim, roughness: .95 });
const haarM = col => M(col, { map: hairTex, roughness: .7 });

function box(w, h, d, mat, x, y, z, parent, r) {
  const m = new THREE.Mesh(rgeo(w, h, d, r), typeof mat === 'string' ? M(mat) : mat);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
const shade = (hex, f) => { const c = new THREE.Color(hex); return f > 0 ? c.lerp(new THREE.Color('#fff'), f) : c.lerp(new THREE.Color('#000'), -f); };
const css = c => '#' + c.getHexString();

// --- Gesicht (256 px): Schattierung, Augen mit Iris, Lider, Wimpern, Lippen, Falten
function faceTex(o, mood) {
  const skin = o.skin, hair = o.hair || '#3b2a20', eyeCol = o.eyes || '#5a3c22';
  return canvasTex(256, 296, (g, W, H) => {
    g.fillStyle = skin; g.fillRect(0, 0, W, H);
    let gr = g.createRadialGradient(W / 2, H * .5, W * .15, W / 2, H * .5, W * .75);
    gr.addColorStop(0, 'rgba(255,255,255,.07)'); gr.addColorStop(1, 'rgba(60,20,10,.16)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // Augenhöhlen-Schatten
    for (const x of [78, 178]) { gr = g.createRadialGradient(x, 118, 4, x, 118, 42); gr.addColorStop(0, 'rgba(90,40,30,.13)'); gr.addColorStop(1, 'rgba(90,40,30,0)'); g.fillStyle = gr; g.fillRect(0, 60, W, 120); }
    // Wangen
    for (const x of [58, 198]) { gr = g.createRadialGradient(x, 182, 2, x, 182, 34); gr.addColorStop(0, o.old ? 'rgba(210,90,80,.12)' : 'rgba(240,110,100,.22)'); gr.addColorStop(1, 'rgba(240,110,100,0)'); g.fillStyle = gr; g.fillRect(0, 130, W, 110); }
    if (o.freckles) { g.fillStyle = 'rgba(140,70,40,.35)'; for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1; g.fillRect(W / 2 + s * (30 + rnd() * 50), 150 + rnd() * 30, 3, 3); } }
    if (o.beard === 'stoppeln') { for (let i = 0; i < 2600; i++) { const a = rnd() * Math.PI, r = 70 + rnd() * 55; const x = W / 2 + Math.cos(a) * r * 1.0, y = 150 + Math.sin(a) * r * .95; if (y > 175) { g.fillStyle = `rgba(30,20,15,${.12 + rnd() * .2})`; g.fillRect(x, y, 1.3, 1.3); } } }
    // Augen
    const open = mood === 'closed' ? 0 : mood === 'shock' ? 1.35 : mood === 'smile' ? .8 : mood === 'sad' || mood === 'worried' ? .9 : 1;
    const eye = (cx, side) => {
      const cy = 122, w = 27, h = 15 * open;
      if (!open) { g.strokeStyle = '#2a1712'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - w, cy); g.quadraticCurveTo(cx, cy + 9, cx + w, cy); g.stroke();
        g.lineWidth = 2; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 9, cy + 4); g.lineTo(cx + i * 10, cy + 10); g.stroke(); } return; }
      g.save(); g.beginPath(); g.moveTo(cx - w, cy); g.quadraticCurveTo(cx, cy - h * 2, cx + w, cy); g.quadraticCurveTo(cx, cy + h * 1.6, cx - w, cy); g.closePath();
      g.fillStyle = '#f7f3ee'; g.fill(); g.clip();
      const ir = 13; if (!o.eyes3d) { let ig = g.createRadialGradient(cx, cy, 2, cx, cy, ir); ig.addColorStop(0, css(shade(eyeCol, .35))); ig.addColorStop(.7, eyeCol); ig.addColorStop(1, css(shade(eyeCol, -.5)));
      g.fillStyle = ig; g.beginPath(); g.arc(cx, cy - 1, ir, 0, 7); g.fill();
      g.fillStyle = '#0b0705'; g.beginPath(); g.arc(cx, cy - 1, mood === 'shock' ? 4 : 6, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(cx - w, cy - h * 2, w * 2, h * .9);          // Lidschatten auf Augapfel
      g.restore();
      if (!o.eyes3d) { g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(cx + 4, cy - 6, 3.5, 0, 7); g.fill(); }
      g.strokeStyle = '#1e120d'; g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx - w - 1, cy + 1); g.quadraticCurveTo(cx, cy - h * 2 - 1, cx + w + 1, cy - 1); g.stroke();
      g.lineWidth = 2; for (let i = 0; i < 4; i++) { const x = cx + side * (w - 2 - i * 5); g.beginPath(); g.moveTo(x, cy - h * 1.1 + i * .5 - 2); g.lineTo(x + side * 6, cy - h * 1.3 - 6 + i); g.stroke(); }
      g.strokeStyle = 'rgba(90,40,30,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - w + 4, cy + 3); g.quadraticCurveTo(cx, cy + h * 1.5 + 2, cx + w - 2, cy + 2); g.stroke();
      g.strokeStyle = 'rgba(90,40,30,.22)'; g.beginPath(); g.moveTo(cx - w + 2, cy - h * 2 - 7); g.quadraticCurveTo(cx, cy - h * 2.4 - 9, cx + w, cy - h * 1.5 - 7); g.stroke(); // Lidfalte
    };
    eye(80, -1); eye(176, 1);
    // Augenbrauen
    g.fillStyle = css(shade(hair, -.15));
    const brow = (cx, side) => {
      const lift = mood === 'shock' ? -14 : mood === 'worried' ? -6 : mood === 'smile' ? -3 : 0, inner = mood === 'sad' || mood === 'worried' ? -9 : mood === 'angry' ? 8 : 0;
      g.beginPath(); const xi = cx - side * 30, xo = cx + side * 32, y = 88 + lift;
      g.moveTo(xi, y + 2 + inner); g.quadraticCurveTo(cx, y - 9, xo, y + 4); g.lineTo(xo, y + 9); g.quadraticCurveTo(cx, y - 1, xi, y + 12 + inner); g.closePath(); g.fill();
    };
    brow(80, 1); brow(176, -1);
    // Nase (Schatten/Nasenlöcher; Nasenrücken ist 3D)
    g.fillStyle = 'rgba(90,40,30,.25)'; g.beginPath(); g.ellipse(W / 2, 190, 22, 7, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(60,25,20,.55)'; g.beginPath(); g.ellipse(W / 2 - 9, 189, 5, 3, 0, 0, 7); g.ellipse(W / 2 + 9, 189, 5, 3, 0, 0, 7); g.fill();
    // Mund
    const lip = o.lipstick || css(shade(skin, -.28).lerp(new THREE.Color('#c2524a'), .45)), lipD = css(shade(lip, -.25));
    const my = 228;
    if (mood === 'talk') {
      g.fillStyle = lip; g.beginPath(); g.ellipse(W / 2, my + 3, 22, 11, 0, 0, 7); g.fill();
      g.fillStyle = '#3a1410'; g.beginPath(); g.ellipse(W / 2, my + 3, 16, 6.5, 0, 0, 7); g.fill();
      g.fillStyle = '#f4efe8'; g.fillRect(W / 2 - 11, my - 3, 22, 3);
    } else if (mood === 'shock') {
      g.fillStyle = lip; g.beginPath(); g.ellipse(W / 2, my + 4, 20, 22, 0, 0, 7); g.fill();
      g.fillStyle = '#2a0e0b'; g.beginPath(); g.ellipse(W / 2, my + 5, 14, 16, 0, 0, 7); g.fill();
      g.fillStyle = '#f4efe8'; g.fillRect(W / 2 - 12, my - 11, 24, 6);
    } else if (mood === 'smile') {
      g.fillStyle = lip; g.beginPath(); g.moveTo(W / 2 - 34, my - 6); g.quadraticCurveTo(W / 2, my + 30, W / 2 + 34, my - 6); g.quadraticCurveTo(W / 2, my + 4, W / 2 - 34, my - 6); g.fill();
      g.fillStyle = '#f4efe8'; g.beginPath(); g.moveTo(W / 2 - 27, my - 2); g.quadraticCurveTo(W / 2, my + 14, W / 2 + 27, my - 2); g.quadraticCurveTo(W / 2, my + 4, W / 2 - 27, my - 2); g.fill();
      g.strokeStyle = 'rgba(90,40,30,.3)'; g.lineWidth = 2; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(W / 2 + s * 38, my - 14); g.quadraticCurveTo(W / 2 + s * 44, my - 4, W / 2 + s * 38, my + 4); g.stroke(); }
    } else {
      const dn = mood === 'sad' ? 6 : mood === 'worried' ? 3 : 0;
      g.fillStyle = lipD; g.beginPath(); g.moveTo(W / 2 - 26, my + dn); g.quadraticCurveTo(W / 2 - 10, my - 9, W / 2, my - 5); g.quadraticCurveTo(W / 2 + 10, my - 9, W / 2 + 26, my + dn); g.quadraticCurveTo(W / 2, my + 1, W / 2 - 26, my + dn); g.fill();
      g.fillStyle = lip; g.beginPath(); g.moveTo(W / 2 - 24, my + dn); g.quadraticCurveTo(W / 2, my + 3, W / 2 + 24, my + dn); g.quadraticCurveTo(W / 2, my + 17 - dn * .5, W / 2 - 24, my + dn); g.fill();
      g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(W / 2 - 8, my + 6, 16, 3);
    }
    // Alter: Falten
    if (o.old) {
      g.strokeStyle = 'rgba(90,45,35,.38)'; g.lineWidth = 2.5;
      for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(60, 40 + i * 13); g.quadraticCurveTo(W / 2, 32 + i * 13, W - 60, 40 + i * 13); g.stroke(); }
      for (const s of [-1, 1]) { const x = W / 2 + s * 108; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x, 122 + i * 8); g.lineTo(x + s * 14, 118 + i * 12); g.stroke(); }
        g.beginPath(); g.moveTo(W / 2 + s * 30, 182); g.quadraticCurveTo(W / 2 + s * 46, 220, W / 2 + s * 38, 250); g.stroke();
        g.beginPath(); g.moveTo(W / 2 + s * 56, 140); g.quadraticCurveTo(W / 2 + s * 80, 150, W / 2 + s * 92, 140); g.stroke(); }
      g.fillStyle = 'rgba(120,70,50,.25)'; for (let i = 0; i < 6; i++) g.fillRect(40 + rnd() * 176, 30 + rnd() * 60, 5, 4); // Altersflecken
    }
  });
}

export function person(o = {}) {
  o = { eyes3d: true, skin: '#e8b48a', shirt: '#ffffff', pants: '#2d3a5a', shoes: '#2b2b2b', hairStyle: 'kurz', top: 'tshirt', ...o };
  const skin = o.skin, sk = M(skin, { roughness: .7 }), skD = M(css(shade(skin, -.12)), { roughness: .7 });
  const sh = stoffM(o.shirt), pa = (o.jeans ?? true) && o.top !== 'kasack' ? jeansM(o.pants) : stoffM(o.pants);
  const g = new THREE.Group(), s = o.height || 1;

  // ---- Beine (Hüftgelenk y=1.05)
  const legs = [-1, 1].map(side => {
    const L = new THREE.Group(); L.position.set(side * .21, 1.05, 0); g.add(L);
    box(.34, .52, .36, pa, 0, -.26, 0, L);                                         // Oberschenkel
    box(.31, .48, .32, pa, 0, -.72, 0, L);                                         // Unterschenkel
    box(.33, .06, .34, css(shade(o.pants, -.2)), 0, -.94, 0, L, .02);              // Saum
    // Schuh: Sohle, Oberteil, Kappe, Schnürung
    box(.36, .07, .54, o.shoeSole || '#f1f1ee', 0, -1.015, .07, L, .025);
    box(.34, .14, .5, o.shoes, 0, -.92, .07, L, .05);
    box(.3, .08, .14, css(shade(o.shoes, .12)), 0, -.95, .28, L, .035);
    for (let i = 0; i < 3; i++) box(.16, .015, .025, '#f4f4f4', 0, -.84 + -i * .0, .1 + i * .06, L, .006).position.y = -.86;
    if (o.jeans ?? true) box(.012, .95, .012, css(shade(o.pants, .25)), side * .17, -.5, 0, L, .004); // Seitennaht
    return L;
  });

  // ---- Becken, Gürtel, Taschen
  box(.84, .26, .44, pa, 0, 1.08, 0, g);
  if (o.top !== 'kasack') { box(.86, .07, .46, o.belt || '#3a2a20', 0, 1.2, 0, g, .02); box(.1, .07, .02, '#c9b27a', 0, 1.2, .235, g, .01);
    for (const sd of [-1, 1]) box(.16, .02, .01, css(shade(o.pants, -.3)), sd * .27, 1.12, .225, g, .004); }

  // ---- Oberkörper (Taille + Brust, leicht verjüngt)
  const shirtLong = o.top !== 'tshirt';
  box(.78, .42, .42, sh, 0, 1.42, 0, g);
  const chest = box(.9, .55, .47, sh, 0, 1.82, 0, g, .07);
  box(.7, .1, .4, sh, 0, 2.1, 0, g, .05);                                          // Schulterlinie
  if (o.top === 'hemd') {
    for (const sd of [-1, 1]) { const c = box(.18, .1, .03, sh, sd * .1, 2.12, .22, g, .015); c.rotation.z = sd * .5; }
    box(.04, .85, .015, css(shade(o.shirt, -.08)), 0, 1.65, .243, g, .007);
    for (let i = 0; i < 5; i++) box(.025, .025, .012, '#f4f4f0', 0, 1.98 - i * .17, .252, g, .008);
    box(.14, .14, .015, css(shade(o.shirt, -.06)), .2, 1.86, .24, g, .01);      // Brusttasche
  } else if (o.top === 'pulli') {
    box(.82, .09, .44, css(shade(o.shirt, -.1)), 0, 1.24, 0, g, .03);            // Bündchen
    box(.32, .06, .06, css(shade(o.shirt, -.1)), 0, 2.08, .19, g, .02);
    for (let i = 0; i < 6; i++) box(.012, .5, .012, css(shade(o.shirt, -.06)), -.3 + i * .12, 1.75, .238, g, .004); // Strickrippen
  } else if (o.top === 'kasack') {
    for (const sd of [-1, 1]) { const v = box(.2, .03, .02, css(shade(o.shirt, -.18)), sd * .07, 2.0, .24, g, .01); v.rotation.z = sd * -1.05; }
    box(.2, .16, .015, css(shade(o.shirt, -.06)), -.22, 1.8, .24, g, .01);
    box(.07, .015, .02, '#3a6fd8', -.18, 1.89, .245, g, .005);                  // Kuli
  } else { box(.3, .04, .05, css(shade(o.shirt, -.12)), 0, 2.09, .2, g, .02); if (o.print) box(.34, .28, .01, o.print, 0, 1.82, .24, g, .01); }

  // ---- Kittel/Mantel
  if (o.coat) {
    const cm = stoffM(o.coat);
    for (const sd of [-1, 1]) {
      box(.47, 1.32, .52, cm, sd * .235, 1.48, 0, g, .05);                         // zwei Hälften, vorne offen
      const lap = box(.11, .5, .02, cm, sd * .16, 1.9, .27, g, .01); lap.rotation.z = sd * -.25;   // Revers
      box(.2, .2, .02, cm, sd * .25, 1.15, .265, g, .01); box(.2, .012, .02, css(shade(o.coat, -.12)), sd * .25, 1.24, .275, g, .004); // Taschen
    }
    box(.86, .12, .5, cm, 0, 2.1, 0, g, .05);
    if (o.arzt) {
      box(.16, .07, .015, '#f4f4f4', .26, 1.94, .28, g, .01); box(.15, .03, .017, '#3a6fd8', .26, 1.96, .282, g, .006); // Namensschild
      const steth = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(-.16, 1.68, .27), new THREE.Vector3(-.2, 1.95, .25), new THREE.Vector3(-.12, 2.13, .12), new THREE.Vector3(0, 2.16, -.05),
        new THREE.Vector3(.12, 2.13, .12), new THREE.Vector3(.2, 1.95, .25), new THREE.Vector3(.14, 1.72, .27)]), 40, .016, 6), M('#2b2b2e', { roughness: .4 }));
      g.add(steth); const kopf = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .03, 16), M('#c8ced4', { metalness: .8, roughness: .25 }));
      kopf.rotation.x = Math.PI / 2; kopf.position.set(.14, 1.68, .28); g.add(kopf);
    }
  }

  // ---- Arme (Schultergelenk), Ober-/Unterarm, Hand mit Daumen
  const arms = [-1, 1].map(side => {
    const A = new THREE.Group(); A.position.set(side * .58, 2.02, 0); g.add(A);
    const sleeve = o.coat ? stoffM(o.coat) : sh;
    box(.25, .5, .27, sleeve, 0, -.25, 0, A);
    const elbow = new THREE.Group(); elbow.position.y = -.5; elbow.rotation.x = -.12; A.add(elbow);
    const long = shirtLong || !!o.coat;
    box(.22, .45, .24, long ? sleeve : sk, 0, -.22, 0, elbow);
    if (long) box(.235, .06, .255, css(shade(o.coat || o.shirt, -.08)), 0, -.42, 0, elbow, .02);
    else box(.27, .07, .29, sh, 0, -.46, 0, A, .02);                               // T-Shirt-Ärmelsaum
    const hand = new THREE.Group(); hand.position.y = -.47; elbow.add(hand);
    box(.2, .17, .1, sk, 0, -.08, 0, hand, .035);                                 // Handfläche
    box(.19, .12, .09, skD, 0, -.21, .005, hand, .035);                           // Finger
    for (let i = 0; i < 3; i++) box(.004, .07, .07, css(shade(skin, -.22)), -.045 + i * .045, -.215, .006, hand, .001); // Fingerfugen
    const th = box(.07, .12, .07, sk, side * -.1, -.08, .05, hand, .03); th.rotation.z = side * .35; // Daumen
    if (o.watch && side < 0) { box(.24, .05, .26, '#2b2b2b', 0, -.38, 0, elbow, .02); box(.1, .055, .02, '#9fd3ff', 0, -.38, .13, elbow, .01); }
    A.userData = { elbow, hand };
    return A;
  });

  // ---- Hals, Kopf
  box(.24, .2, .24, skD, 0, 2.2, 0, g);
  const head = new THREE.Group(); head.position.y = 2.53; g.add(head);
  const HW = .52, HH = .6, HD = .54;
  const hm = box(HW, HH, HD, sk, 0, 0, 0, head, .08);
  const moods = ['normal', 'smile', 'shock', 'closed', 'sad', 'angry', 'talk', 'worried'];
  const faces = {}; for (const m of moods) faces[m] = new THREE.MeshStandardMaterial({ map: faceTex(o, m), roughness: .75 });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(HW - .07, HH - .08), faces[o.mood || 'normal']);
  face.position.z = HD / 2 + .002; head.add(face);
  box(.055, .11, .05, sk, 0, -.05, HD / 2 + .018, head, .02);                    // Nasenrücken
  box(.085, .035, .04, sk, 0, -.1, HD / 2 + .016, head, .015);                     // Nasenflügel
  for (const sd of [-1, 1]) { box(.05, .14, .09, sk, sd * (HW / 2 + .015), -.02, 0, head, .02); box(.02, .08, .05, skD, sd * (HW / 2 + .035), -.02, .005, head, .008); } // Ohren
  box(.46, .08, .12, sk, 0, -.27, .19, head, .04);                                // Kinn
  // Haare
  const hc = o.hair || '#3b2a20', hmat = haarM(hc);
  if (o.hairStyle !== 'glatze') {
    box(HW + .05, .13, HD + .05, hmat, 0, HH / 2 + .025, -.005, head, .05);       // Oberkopf
    box(HW + .05, .42, .1, hmat, 0, .1, -HD / 2 - .02, head, .04);                // Hinterkopf
    for (const sd of [-1, 1]) box(.06, .25, HD * .55, hmat, sd * (HW / 2 + .02), .18, -.1, head, .02); // Seiten
    for (let i = 0; i < 5; i++) { const f = box(.11, .1 + (i % 2) * .04, .06, hmat, -.2 + i * .1, HH / 2 - .04 - (i % 2) * .02, HD / 2 - .005, head, .025); f.rotation.z = (i - 2) * .08; } // Pony
    if (o.hairStyle === 'lang') { box(HW + .1, .85, .12, hmat, 0, -.2, -HD / 2 - .04, head, .05);
      for (const sd of [-1, 1]) box(.1, .7, .3, hmat, sd * (HW / 2 + .05), -.15, -.05, head, .04); }
    if (o.hairStyle === 'dutt') { const d = new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), hmat); d.position.set(0, .3, -.3); head.add(d); }
    if (o.hairStyle === 'seite') { const sw = box(.3, .1, .3, hmat, .1, HH / 2 + .1, .05, head, .05); sw.rotation.z = -.2; }
  } else { for (const sd of [-1, 1]) box(.05, .18, HD * .6, hmat, sd * (HW / 2 + .015), .02, -.08, head, .02); box(HW, .18, .06, hmat, 0, .02, -HD / 2 - .01, head, .02); }
  if (o.beard === 'voll') { box(HW - .02, .16, .1, stoffM(o.beardCol || hc), 0, -.235, HD / 2 - .01, head, .04); for (const sd of [-1, 1]) box(.07, .3, .25, stoffM(o.beardCol || hc), sd * (HW / 2 - .02), -.15, .15, head, .03);
    box(.2, .04, .03, stoffM(o.beardCol || hc), 0, -.118, HD / 2 + .015, head, .015); }
  if (o.glasses) { const gm = M(o.glasses, { roughness: .3, metalness: .3 });
    for (const sd of [-1, 1]) { box(.17, .015, .015, gm, sd * .11, .05, HD / 2 + .04, head, .005); box(.17, .015, .015, gm, sd * .11, -.06, HD / 2 + .04, head, .005);
      box(.015, .12, .015, gm, sd * .195, 0, HD / 2 + .04, head, .005); box(.015, .12, .015, gm, sd * .025, 0, HD / 2 + .04, head, .005);
      box(.012, .012, HD * .8, gm, sd * (HW / 2 + .01), .04, .05, head, .005); }
    box(.05, .012, .012, gm, 0, .03, HD / 2 + .045, head, .004);
    const glas = new THREE.Mesh(new THREE.PlaneGeometry(.15, .1), M('#cfe8ff', { transparent: true, opacity: .18, roughness: .05 }));
    for (const sd of [-1, 1]) { const gl = glas.clone(); gl.position.set(sd * .11, -.005, HD / 2 + .04); head.add(gl); } }
  if (o.cap) { box(HW + .07, .13, HD + .07, stoffM(o.cap), 0, HH / 2 + .06, 0, head, .05); }

  // ---- bewegliche Augen + Lider
  const FW = HW - .07, FH = HH - .08, fz = HD / 2 + .003;
  const ex = c => (c / 256 - .5) * FW, ey = c => (.5 - c / 296) * FH;
  const irisTex = canvasTex(64, 64, (c, W) => {
    let ig = c.createRadialGradient(32, 32, 3, 32, 32, 31); ig.addColorStop(0, css(shade(o.eyes || '#5a3c22', .4))); ig.addColorStop(.65, o.eyes || '#5a3c22'); ig.addColorStop(1, css(shade(o.eyes || '#5a3c22', -.55)));
    c.fillStyle = ig; c.beginPath(); c.arc(32, 32, 31, 0, 7); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; c.beginPath(); c.moveTo(32 + Math.cos(a) * 11, 32 + Math.sin(a) * 11); c.lineTo(32 + Math.cos(a) * 28, 32 + Math.sin(a) * 28); c.stroke(); }
    c.fillStyle = '#080504'; c.beginPath(); c.arc(32, 32, 12, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.arc(41, 22, 6, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(24, 40, 2.5, 0, 7); c.fill();
  });
  const irisM = new THREE.MeshStandardMaterial({ map: irisTex, transparent: true, roughness: .15, alphaTest: .05 });
  const irisG = new THREE.CircleGeometry(.0185, 24);
  const eyes = [80, 176].map(px => { const e = new THREE.Mesh(irisG, irisM); e.userData.base = new THREE.Vector2(ex(px), ey(121)); e.position.set(ex(px), ey(121), fz + .0008); head.add(e); return e; });
  const lidTex = canvasTex(64, 40, (c, W, H) => { c.fillStyle = css(shade(skin, -.04)); c.fillRect(0, 0, W, H); c.fillStyle = '#1e120d'; c.fillRect(0, H - 6, W, 6); });
  const lidG = new THREE.PlaneGeometry(.11, .062); lidG.translate(0, -.031, 0);
  const lids = [80, 176].map(px => { const l = new THREE.Mesh(lidG, new THREE.MeshStandardMaterial({ map: lidTex, roughness: .7 })); l.position.set(ex(px), ey(121) + .031, fz + .0016); l.scale.y = .001; l.visible = false; head.add(l); return l; });
  let curMood = o.mood || 'normal';
  const irisScale = { normal: 1, smile: .85, sad: .95, worried: .95, shock: 1, angry: 1, talk: 1, closed: 0 };
  const setGaze = (gx, gy) => { for (const e of eyes) { e.position.x = e.userData.base.x + THREE.MathUtils.clamp(gx, -1, 1) * .02; e.position.y = e.userData.base.y + THREE.MathUtils.clamp(gy, -1, 1) * .006 * irisScale[curMood]; } };
  const setBlink = v => { for (const l of lids) { l.visible = v > .02 && curMood !== 'closed'; l.scale.y = Math.max(.001, v); } };
  const setMood = m => { curMood = m; face.material = faces[m]; for (const e of eyes) { const k = irisScale[m] ?? 1; e.visible = k > 0; e.scale.setScalar(k || 1); } setBlink(0); };
  setMood(curMood);

  // ---- Gelenk-Hierarchie: Becken → Oberkörper; Knie
  const pelvis = new THREE.Group(); pelvis.position.y = 1.05;
  const torso = new THREE.Group(); torso.position.y = .2; pelvis.add(torso);
  for (const c of [...g.children]) {
    if (legs.includes(c) || c.position.y < 1.25) { c.position.y -= 1.05; pelvis.add(c); }
    else { c.position.y -= 1.25; torso.add(c); }
  }
  g.add(pelvis);
  const knees = legs.map(L => { const k = new THREE.Group(); k.position.y = -.52; for (const c of [...L.children]) if (c.position.y < -.5) { c.position.y += .52; k.add(c); } L.add(k); return k; });

  g.scale.setScalar(s);
  g.userData = { legL: legs[0], legR: legs[1], armL: arms[0], armR: arms[1], head, hm, face, faces, setMood, setGaze, setBlink, chest,
    pelvis, torso, kneeL: knees[0], kneeR: knees[1], elL: arms[0].userData.elbow, elR: arms[1].userData.elbow, handL: arms[0].userData.hand, handR: arms[1].userData.hand, eyes, lids };
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}


// ================================================================ Bewegung
// Pose = flaches Objekt mit Gelenkwinkeln (Radiant). Fehlende Werte = 0.
export const POSEN = {
  stehen:   { shLz: -.07, shRz: .07, elL: -.15, elR: -.15 },
  sitzen:   { y: -.5, hipL: -1.5, hipR: -1.5, knL: 1.5, knR: 1.5, torX: .08, shLx: -.45, shRx: -.45, elL: -.55, elR: -.55, shLz: -.05, shRz: .05 },
  bodensitz:{ y: -.78, hipL: -1.5, hipR: -1.5, knL: .12, knR: .12, torX: .05, shLx: .25, shRx: .25, shLz: -.25, shRz: .25, elL: -.2, elR: -.2 },
  liegen:   { y: -.78, hipL: -1.5, hipR: -1.5, knL: .05, knR: .05, torX: -1.52, shLz: -.12, shRz: .12, elL: -.1, elR: -.1, headX: -.08 },
  knien:    { y: -.38, hipL: -1.45, knL: 1.45, hipR: -.05, knR: 1.6, torX: .35, shLx: -.55, shRx: -.7, elL: -.7, elR: -.9, headX: .1 },
  telefon:  { shRx: -.35, shRz: .55, elR: -2.45, shRy: -.25 },
  greifen:  { torX: .25, shRx: -.9, shRz: .1, elR: -.3 },
};
const KEYS = ['x','y','z','rotY','pelX','pelZ','torX','torY','torZ','hipL','hipR','hipLz','hipRz','knL','knR','shLx','shLy','shLz','shRx','shRy','shRz','elL','elR','headX','headY','headZ'];
export function mischen(a, b, k) { const o = {}; for (const key of KEYS) o[key] = (a[key] || 0) * (1 - k) + (b[key] || 0) * k; return o; }
export function addieren(a, b, f = 1) { const o = { ...a }; for (const key in b) o[key] = (o[key] || 0) + b[key] * f; return o; }
// weiche Kurven
export const glatt = x => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
export const federnd = x => { x = Math.min(1, Math.max(0, x)); return 1 - Math.exp(-6 * x) * Math.cos(x * 7.5) * (1 - x) - (1 - x) * 0 ; };
export function pose(p, P, basis = { x: 0, y: 0, z: 0 }) {
  const u = p.userData;
  const sc = p.scale.x; p.position.set(basis.x + (P.x || 0) * sc, basis.y + (P.y || 0) * sc, basis.z + (P.z || 0) * sc);
  p.rotation.y = (basis.rotY || 0) + (P.rotY || 0);
  u.pelvis.rotation.set(P.pelX || 0, 0, P.pelZ || 0);
  u.torso.rotation.set(P.torX || 0, P.torY || 0, P.torZ || 0);
  u.legL.rotation.set(P.hipL || 0, 0, P.hipLz || 0); u.legR.rotation.set(P.hipR || 0, 0, P.hipRz || 0);
  u.kneeL.rotation.x = P.knL || 0; u.kneeR.rotation.x = P.knR || 0;
  u.armL.rotation.set(P.shLx || 0, P.shLy || 0, P.shLz || 0); u.armR.rotation.set(P.shRx || 0, P.shRy || 0, P.shRz || 0);
  u.elL.rotation.x = P.elL || 0; u.elR.rotation.x = P.elR || 0;
  u.head.rotation.set(P.headX || 0, P.headY || 0, P.headZ || 0);
}
// Atmen, kleine Gewichtsverlagerung, Mikrobewegungen des Kopfes
export function lebendig(P, t, ph = 0, f = 1) {
  const n = (a, b) => Math.sin(t * a + ph * b) * .6 + Math.sin(t * a * 2.3 + ph * b * 1.7) * .4;
  return addieren(P, { torX: Math.sin(t * 1.5 + ph) * .012, pelZ: n(.45, 1) * .012, headX: n(.7, 2) * .02, headY: n(.53, 3) * .03, headZ: n(.37, 4) * .012,
    shLz: -Math.sin(t * 1.5 + ph) * .01, shRz: Math.sin(t * 1.5 + ph) * .01 }, f);
}
// Blinzeln: alle 2,5–5 s, 0,16 s lang
export function blinzeln(p, t, ph = 0) {
  let b = 0; const T = t + ph * 3.1;
  for (let k = Math.floor(T / 3.4) - 1; k <= Math.floor(T / 3.4) + 1; k++) {
    const j = (Math.sin(k * 12.9898 + ph * 78.233) * 43758.5453) % 1, at = k * 3.4 + Math.abs(j) * 1.8, u = (T - at) / .17;
    if (u > 0 && u < 1) b = Math.max(b, Math.sin(u * Math.PI));
  }
  p.userData.setBlink(b); return b;
}
// Blick: Augen führen, Kopf folgt (Ziel des Kopfes ist das Ziel von vor 0,15 s, vom Aufrufer übergeben)
const _v = new THREE.Vector3(), _q = new THREE.Quaternion();
export function blick(p, P, zielAugen, zielKopf = zielAugen, anteil = .75) {
  const u = p.userData;
  pose(p, P, p.userData._basis || {}); p.updateMatrixWorld(true);
  const winkel = ziel => { const kopfWelt = u.head.getWorldPosition(new THREE.Vector3());
    u.head.parent.getWorldQuaternion(_q); _v.copy(ziel).sub(kopfWelt).applyQuaternion(_q.invert());
    return { yaw: Math.atan2(_v.x, _v.z), pitch: Math.atan2(_v.y, Math.hypot(_v.x, _v.z)) }; };
  const k = winkel(zielKopf), a = winkel(zielAugen);
  const hy = THREE.MathUtils.clamp(k.yaw * anteil, -1.1, 1.1), hx = THREE.MathUtils.clamp(-k.pitch * anteil, -.6, .5);
  const Q = { ...P, headY: (P.headY || 0) + hy, headX: (P.headX || 0) + hx, torY: (P.torY || 0) + THREE.MathUtils.clamp(k.yaw * .18, -.35, .35) };
  u.setGaze((a.yaw - hy) / .45, (a.pitch + hx) / .35);
  return Q;
}

// Zwei-Gelenk-IK für einen Arm: Hand (Handflächenmitte) zum Weltpunkt `ziel`. pol = grobe Ellbogenrichtung im Oberkörper-Raum.
export function armIK(p, seite, ziel, pol) {
  const u = p.userData, arm = seite === 'L' ? u.armL : u.armR, el = seite === 'L' ? u.elL : u.elR, sd = seite === 'L' ? -1 : 1;
  p.updateMatrixWorld(true);
  const L1 = .5, L2 = .57;
  const t = u.torso.worldToLocal(ziel.clone()).sub(arm.position);
  let d = t.length(); const dir = t.clone().normalize(); d = Math.min(Math.max(d, .2), (L1 + L2) * .995);
  const P = (pol || new THREE.Vector3(sd * .6, -1, -.35)).clone().normalize();
  const perp = P.clone().sub(dir.clone().multiplyScalar(P.dot(dir))).normalize();
  const a = Math.acos(THREE.MathUtils.clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const up = dir.clone().multiplyScalar(Math.cos(a)).add(perp.clone().multiplyScalar(Math.sin(a)));   // Oberarm-Richtung
  const bend = Math.PI - Math.acos(THREE.MathUtils.clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  const f = dir.clone().multiplyScalar(d).sub(up.clone().multiplyScalar(L1));
  const Y = up.clone().negate(), Z = f.clone().sub(up.clone().multiplyScalar(f.dot(up))).normalize();
  if (!isFinite(Z.x) || Z.lengthSq() < .5) Z.set(0, 0, 1);
  const X = new THREE.Vector3().crossVectors(Y, Z).normalize(); Z.crossVectors(X, Y);
  arm.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
  el.rotation.set(-bend, 0, 0);
}
// Punkt relativ zum Kopf (z. B. Ohr) in Weltkoordinaten
export function kopfPunkt(p, x, y, z) { p.updateMatrixWorld(true); return p.userData.head.localToWorld(new THREE.Vector3(x, y, z)); }

// Geh-/Laufzyklus als Pose-Zusatz. phase = zurückgelegter Weg / Schrittlänge * 2π (damit die Füße nicht rutschen).
// lauf: 0 = gehen, 1 = rennen. Ergebnis zu einer Grundpose (z. B. POSEN.stehen) addieren.
export function gehen(phase, lauf = 0, staerke = 1) {
  const s = Math.sin(phase), c = Math.cos(phase), s2 = Math.sin(phase + Math.PI), c2 = Math.cos(phase + Math.PI);
  const A = .38 + lauf * .32, K = .55 + lauf * .75, B = .32 + lauf * .5;
  const knie = (cc, ss) => K * Math.pow(Math.max(0, cc), 1.4) + .08 + lauf * .25 * Math.max(0, -ss);
  return {
    hipL: -A * s * staerke, hipR: -A * s2 * staerke,
    knL: knie(c, s) * staerke, knR: knie(c2, s2) * staerke,
    shLx: B * s * staerke, shRx: B * s2 * staerke, elL: (-.25 - lauf * 1.05) * staerke, elR: (-.25 - lauf * 1.05) * staerke,
    y: (Math.abs(c) - 1) * (.035 + lauf * .05) * staerke + (lauf * .03 * staerke),
    torX: (.03 + lauf * .22) * staerke, torY: s * (.06 + lauf * .06) * staerke, pelZ: s * .03 * staerke,
    headX: -lauf * .12 * staerke, headY: -s * .04 * staerke,
  };
}
