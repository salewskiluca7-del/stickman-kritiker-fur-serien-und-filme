// Werbung: Dejan Garz „The Everything Bundle“ – 2D-Stil, Zeiten aus der Sprachaufnahme
let WORTE = [];
const bz = (a, b, c, d, k) => { const u = 1 - k; return u * u * u * a + 3 * u * u * k * b + 3 * u * k * k * c + k * k * k * d; };
function kamera(cx, cy, z, rot = 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.translate(540, 960); g.rotate(rot); g.scale(z, z); g.translate(-cx, -cy); }
const screen = () => g.setTransform(1, 0, 0, 1, 0, 0);
const punch = (t, ts) => 1 + .06 * (1 - smr(seg(t, ts, ts + .3)));
const SCH = [0, 3.2, 6.5, 12.45, 14.1, 19.0, 23.95, 31.7, 37.9, 44.8, 49.9, 58.5, 65.8, 69.3, 72.9, 79.9, 82.4, 90.3, 95.5, 100.01];
const ENDE = 100.0;
const PINK = '#d4677c', PINK2 = '#b44c62', PINKH = '#ec97a6';

// ---------- Hintergründe ----------
function wohnzimmer(t, o = {}) {
  const gr = g.createLinearGradient(0, 0, 0, 1500); gr.addColorStop(0, '#6b3f4e'); gr.addColorStop(1, '#8a5560'); g.fillStyle = gr; g.fillRect(-600, -400, 2300, 1950);
  for (let x = -600; x < 1700; x += 120) { g.fillStyle = 'rgba(255,230,200,.05)'; g.fillRect(x, -400, 60, 1950); }
  // Fenster mit Schnee
  rrect(80, 330, 330, 420, 14, '#1d2752', 10);
  g.save(); g.beginPath(); g.rect(80, 330, 330, 420); g.clip();
  for (let i = 0; i < 40; i++) ell(80 + (R(i) * 330 + Math.sin(t + i) * 10), 330 + ((R(i + 5) * 420 + t * 60) % 420), 4, 4, '#fff', 0);
  g.fillStyle = '#e8eef8'; g.fillRect(80, 700, 330, 60); g.restore();
  linie([245, 330], [245, 750], 8); linie([80, 540], [410, 540], 8);
  // Lichterkette oben
  for (let i = 0; i < 16; i++) { const x = -40 + i * 75, y = 170 + Math.sin(i * .9) * 18, an = (Math.floor(t * 3) + i) % 3 !== 0; ell(x, y, 13, 18, an ? ['#ffd45a', '#ff6b6b', '#7ee0a1', '#79b8ff'][i % 4] : '#5b4650', 4); }
  g.beginPath(); for (let i = 0; i < 16; i++) g.lineTo(-40 + i * 75, 150 + Math.sin(i * .9) * 18); fs(null, 4);
  // Boden
  g.fillStyle = '#7a4a32'; g.fillRect(-600, 1500, 2300, 900); linie([-600, 1500], [1700, 1500], 8);
  for (let i = 0; i < 18; i++) linie([-600 + i * 140, 1500], [-800 + i * 160, 2400], 4, 'rgba(0,0,0,.15)');
  ell(540, 1640, 520, 90, '#a8424f', 0); ell(540, 1640, 440, 70, '#bf5360', 0);
  if (o.baum !== false) baum(o.bx ?? 860, 1520, t, o.geschenke || 0);
}
function baum(x, y, t, geschenke = 0, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const gl = g.createRadialGradient(0, -450, 50, 0, -450, 600); gl.addColorStop(0, 'rgba(255,220,140,.35)'); gl.addColorStop(1, 'rgba(255,220,140,0)'); g.fillStyle = gl; g.fillRect(-600, -1100, 1200, 1200);
  rrect(-40, -90, 80, 90, 6, '#6e4329', 7);
  for (let i = 0; i < 4; i++) { const w = 330 - i * 70, yy = -80 - i * 200; pfad([[-w, yy], [0, yy - 330], [w, yy]]); fs(i % 2 ? '#2f7d4f' : '#2a7047', 8); }
  for (let i = 0; i < 22; i++) { const yy = -120 - R(i) * 800, w = (330 - (-(yy + 80)) / 200 * 70) * .8, xx = (R(i + 3) - .5) * 2 * w * (1 - (-yy - 80) / 1100); const an = Math.sin(t * 4 + i * 1.7) > -.3; ell(xx, yy, 14, 14, an ? ['#ffd45a', '#ff6b6b', '#79b8ff', '#ffffff'][i % 4] : '#3a5a44', 4); }
  g.save(); g.translate(0, -950); g.rotate(Math.sin(t * 2) * .05); g.beginPath(); for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5 - Math.PI / 2, rr = j % 2 ? 26 : 62; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); fs('#ffd45a', 7); g.restore();
  if (geschenke) for (let i = 0; i < 3; i++) { const gx = -230 + i * 200, s2 = auftauchen(geschenke, i * .1); if (s2 <= 0) continue; g.save(); g.translate(gx, -10); g.scale(s2, s2); rrect(-80, -130, 160, 130, 8, ['#5aa3e8', '#e8c35a', '#9b6be0'][i], 7); g.fillStyle = '#fff'; g.fillRect(-12, -130, 24, 130); rrect(-90, -150, 180, 30, 6, ['#4a8fd0', '#d4ad44', '#8656cc'][i], 7); g.restore(); }
  g.restore();
}
function bad(t) {
  g.fillStyle = '#cfe3e6'; g.fillRect(-600, -400, 2300, 2900);
  for (let x = -600; x < 1700; x += 110) for (let y = -400; y < 1500; y += 110) rrect(x + 3, y + 3, 104, 104, 6, (x / 110 + y / 110) % 2 ? '#d9eced' : '#c6dcdf', 0);
  rrect(260, 260, 560, 640, 40, '#e9f4f6', 10); const gl = g.createLinearGradient(260, 260, 820, 900); gl.addColorStop(0, 'rgba(255,255,255,.7)'); gl.addColorStop(.5, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(270, 270, 540, 620);
  const sonne = g.createRadialGradient(1100, 200, 50, 1100, 200, 900); sonne.addColorStop(0, 'rgba(255,230,160,.6)'); sonne.addColorStop(1, 'rgba(255,230,160,0)'); g.fillStyle = sonne; g.fillRect(-600, -400, 2300, 2900);
  g.fillStyle = '#f4f1ea'; g.fillRect(-600, 1330, 2300, 70); linie([-600, 1330], [1700, 1330], 8); g.fillStyle = '#b9c9cc'; g.fillRect(-600, 1400, 2300, 1000);
}
function studio(t, c1 = '#f6c9d1', c2 = '#e79aaa') {
  const gr = g.createRadialGradient(540, 700, 100, 540, 900, 1300); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(-600, -400, 2300, 2900);
  for (let i = 0; i < 26; i++) { const x = R(i) * 1080, y = (R(i + 9) * 1920 - t * 40 * (1 + R(i))) % 1920; ell(x, y < 0 ? y + 1920 : y, 5, 5, 'rgba(255,255,255,.5)', 0); }
}
function schnee(t, n = 60, a = .8) { screen(); for (let i = 0; i < n; i++) { const x = (R(i) * 1180 + Math.sin(t + i) * 30) % 1180 - 50, y = (R(i + 3) * 2000 + t * (80 + R(i) * 80)) % 2000 - 40; ell(x, y, 5 + R(i) * 5, 5 + R(i) * 5, `rgba(255,255,255,${a})`, 0); } }
function glitzer(x, y, t, n = 8, r = 160) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + t, rr = r * (.6 + .4 * Math.sin(t * 3 + i)), s = 10 + 10 * Math.abs(Math.sin(t * 5 + i * 2)); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; g.beginPath(); for (let j = 0; j < 8; j++) { const aa = j * Math.PI / 4, q = j % 2 ? s * .3 : s; g.lineTo(px + Math.cos(aa) * q, py + Math.sin(aa) * q); } g.closePath(); fs('#fff8d0', 2); } }
function blase(x, y, w, h, schwanz, fn) {
  g.save(); g.translate(x, y);
  for (const [dx, dy, r] of schwanz) ell(dx, dy, r, r, '#fff', 6);
  rrect(-w / 2, -h / 2, w, h, 60, '#fff', 8); g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.save(); g.clip(); fn(); g.restore();
  g.restore();
}
function kreuz(x, y, k, r = 110) { if (k <= 0) return; const a = smr(clamp(k * 2)), b = smr(clamp(k * 2 - 1)); linie([x - r, y - r], [x - r + 2 * r * a, y - r + 2 * r * a], 22, '#e2483d'); if (b > 0) linie([x + r, y - r], [x + r - 2 * r * b, y - r + 2 * r * b], 22, '#e2483d'); }
function haken(x, y, k, s = 1) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 50, 50, '#3dbb6a', 7); const a = smr(clamp(k * 1.6)); g.beginPath(); g.moveTo(-24, 0); g.lineTo(-24 + 16 * clamp(a * 2), 18 * clamp(a * 2)); if (a > .5) g.lineTo(-8 + 34 * (a - .5) * 2, 18 - 44 * (a - .5) * 2); g.lineWidth = 12; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); g.restore(); }
function schild(s, x, y, size, bg = '#fff', fg = OL, rot = 0, k = 1) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  g.font = `900 ${size}px Inter`; const w = g.measureText(s).width + size * 1.1;
  rrect(-w / 2, -size * .85, w, size * 1.7, size * .5, bg, 8); text(s, 0, 2, size, fg, OL, 0); g.restore();
}

// ---------- Produkte ----------
function etikett(name, sub, w, yy) {
  g.save(); g.translate(0, yy); g.rotate(-Math.PI / 2);
  text('DEJAN GARZ', 0, 0, w * .2, '#fbe9ec', OL, 0, 900); g.restore();
}
function pumpe(x, y, s, name, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  const druck = o.druck || 0;
  rrect(-30, -560, 60, 50, 8, PINK2, 6);
  g.save(); g.translate(0, druck * 30);
  rrect(-14, -640, 28, 90, 6, PINK2, 6); rrect(-50, -680, 100, 50, 14, PINK, 7); pfad([[-50, -670], [-110, -672], [-118, -650], [-50, -645]]); fs(PINK, 6);
  g.restore();
  pfad([[-110, 0], [110, 0], [70, -520], [-70, -520]]); g.fillStyle = PINK; g.fill();
  g.save(); pfad([[-110, 0], [110, 0], [70, -520], [-70, -520]]); g.clip(); g.fillStyle = PINK2; g.fillRect(40, -600, 120, 700); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(-70, -500, 26, 480); g.restore();
  pfad([[-110, 0], [110, 0], [70, -520], [-70, -520]]); fs(null, 8);
  ell(0, -20, 110, 16, PINK2, 6);
  g.save(); g.translate(-8, -300); g.rotate(-Math.PI / 2); text('DEJAN GARZ', 0, 0, 44, '#fbe9ec', OL, 0, 900); g.restore();
  rrect(-62, -150, 124, 30, 15, '#fbe9ec', 0); text(name, 0, -134, 20, PINK2, OL, 0, 900);
  g.restore();
}
function dose(x, y, s, name, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  const auf = o.auf || 0;
  g.save(); g.translate(auf * 60, -auf * 180); g.rotate(auf * .5); rrect(-90, -400, 180, 90, 14, PINK2, 7); g.restore();
  rrect(-90, -320, 180, 320, 18, PINK, 0);
  g.save(); g.beginPath(); g.roundRect(-90, -320, 180, 320, 18); g.clip(); g.fillStyle = PINK2; g.fillRect(40, -320, 60, 330); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(-70, -300, 22, 280); g.restore();
  rrect(-90, -320, 180, 320, 18, null, 8);
  if (auf > .3) { ell(0, -322, 80, 14, '#f8eee6', 5); }
  g.save(); g.translate(-10, -170); g.rotate(-Math.PI / 2); text('DEJAN GARZ', 0, 0, 34, '#fbe9ec', OL, 0, 900); g.restore();
  rrect(-70, -60, 140, 28, 14, '#fbe9ec', 0); text(name, 0, -45, 18, PINK2, OL, 0, 900);
  g.restore();
}
function spray(x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  const d = o.druck || 0;
  rrect(-75, -500, 150, 160, 40, 'rgba(255,240,245,.55)', 7);
  g.save(); g.translate(0, d * 18); rrect(-30, -440, 60, 70, 10, PINK2, 6); rrect(-38, -425, 14, 14, 4, OL, 0); g.restore();
  rrect(-80, -360, 160, 360, 24, PINK, 0);
  g.save(); g.beginPath(); g.roundRect(-80, -360, 160, 360, 24); g.clip(); g.fillStyle = PINK2; g.fillRect(36, -360, 60, 370); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(-60, -340, 20, 320); g.restore();
  rrect(-80, -360, 160, 360, 24, null, 8);
  g.save(); g.translate(-8, -200); g.rotate(-Math.PI / 2); text('DEJAN GARZ', 0, 0, 36, '#fbe9ec', OL, 0, 900); g.restore();
  rrect(-66, -70, 132, 28, 14, '#fbe9ec', 0); text('HEAT PROTECT', 0, -55, 16, PINK2, OL, 0, 900);
  g.restore();
}
function sockel(x, y, w, h = 70) { ell(x, y + h, w, w * .18, PINK2, 7); g.fillStyle = PINK; g.fillRect(x - w, y, 2 * w, h); linie([x - w, y], [x - w, y + h], 7); linie([x + w, y], [x + w, y + h], 7); ell(x, y, w, w * .18, PINKH, 7); }
// Das komplette Set (Anordnung wie auf dem Produktfoto, eigene Zeichnung)
function bundle(x, y, s, t, k = [1, 1, 1, 1, 1]) {
  g.save(); g.translate(x, y); g.scale(s, s);
  ell(0, 140, 560, 70, 'rgba(90,20,40,.25)', 0);
  sockel(-200, -40, 140); sockel(180, -20, 140); sockel(-330, 70, 150, 50);
  const P = [[() => dose(0, 0, .95, 'LEAVE-IN CREME'), -340, 80], [() => pumpe(0, 0, 1, 'CONDITIONER'), -190, -30], [() => dose(0, 0, .85, 'LEAVE-IN SERUM'), 0, 130], [() => pumpe(0, 0, .95, 'SHAMPOO'), 190, -10], [() => spray(0, 0, .95), 360, 120]];
  const order = [1, 3, 0, 2, 4];
  for (const i of order) { const kk = k[i]; if (kk <= 0) continue; g.save(); g.translate(P[i][1], P[i][2] - (1 - Math.min(1, kk)) * 80); g.scale(Math.max(kk, .01), Math.max(kk, .01)); P[i][0](); g.restore(); }
  g.restore();
}

// ---------- Haar-Makro ----------
function strang(x, y, len, t, o = {}) {
  // o: frizz 0..1, glanz 0..1, dreck 0..1, nass 0..1, dicke
  g.save(); g.translate(x, y);
  const n = 9, fr = o.frizz || 0, farbe = o.farbe || '#6b4330';
  for (let j = 0; j < n; j++) {
    g.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40, xx = -len / 2 + u * len, yy = (j - n / 2) * 16 + Math.sin(u * 6 + t * 1.5 + j * .3) * 18 + fr * Math.sin(u * 40 + j * 7) * 22 * u + fr * (R(j * 50 + i) - .5) * 30 * u; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
    g.lineWidth = 22; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); g.lineWidth = 12; g.strokeStyle = j % 2 ? farbe : '#7d5139'; g.stroke();
  }
  if (o.glanz) { g.save(); g.globalAlpha = o.glanz; const p = ((t * .5) % 1.6) - .3; g.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, xx = -len / 2 + u * len, yy = -40 + Math.sin(u * 6 + t * 1.5) * 18; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.lineWidth = 16; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke();
    ell(-len / 2 + p * len, -40, 60, 30, 'rgba(255,255,255,.6)', 0); g.restore(); }
  if (o.dreck) for (let i = 0; i < 18; i++) { const a = o.dreck; ell(-len / 2 + R(i) * len + (1 - a) * (R(i + 2) - .5) * 600, (R(i + 5) - .5) * 120 - (1 - a) * 500 * R(i + 9), 12 * a + 1, 10 * a + 1, `rgba(120,100,60,${a})`, 0); }
  g.restore();
}
function tropfen(x, y, s, col = '#7cc8ff') { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(30, 0, 26, 16); g.arc(0, 16, 26, 0, Math.PI); g.quadraticCurveTo(-30, 0, 0, -40); g.closePath(); fs(col, 6); ell(-8, 10, 6, 9, 'rgba(255,255,255,.7)', 0); g.restore(); }
function schuppen(x, y, len, t, offen, wasser = 0) {
  g.save(); g.translate(x, y);
  rrect(-len / 2, -120, len, 240, 120, '#8a5a40', 9);
  if (wasser) for (let i = 0; i < 6; i++) tropfen(-len / 2 + 120 + i * (len - 240) / 5, 0, .9 * wasser);
  for (let i = 0; i < 9; i++) {
    const sx = -len / 2 + 60 + i * (len - 120) / 8, a = offen * (.6 + .3 * Math.sin(i * 2.3));
    for (const sd of [-1, 1]) {
      g.save(); g.translate(sx, sd * 120); g.rotate(-sd * a);
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(70, -sd * 6, 120, sd * 14); g.lineTo(110, sd * 34); g.quadraticCurveTo(60, sd * 30, 0, sd * 20); g.closePath(); fs('#a26e50', 6); g.restore();
    }
  }
  g.restore();
}
function feder(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.moveTo(0, -120); g.quadraticCurveTo(60, -40, 10, 120); g.quadraticCurveTo(-60, -40, 0, -120); g.closePath(); fs('#ffffff', 6); linie([0, -110], [6, 150], 5); for (let i = 0; i < 6; i++) linie([3, -70 + i * 30], [i % 2 ? 30 : -24, -84 + i * 30], 3, '#c9c9d6'); g.restore(); }
function foehn(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rrect(-40, 0, 80, 190, 20, '#3a3f58', 7); ell(0, 0, 110, 90, '#5b6386', 7); rrect(90, -55, 130, 110, 16, '#5b6386', 7); ell(0, 0, 50, 40, '#2a2d40', 5); g.restore(); }
function glaetter(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rrect(-30, -230, 60, 300, 20, '#3a3f58', 7); rrect(10, -230, 60, 300, 20, '#5b6386', 7); rrect(-24, -230, 90, 120, 12, '#e8e8f0', 5); g.restore(); }
function lockenstab(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rrect(-26, -40, 52, 160, 18, '#3a3f58', 7); rrect(-16, -280, 32, 250, 16, '#e8e8f0', 6); for (let i = 0; i < 5; i++) linie([-22, -260 + i * 46], [22, -240 + i * 46], 5, '#b9b9c6'); g.restore(); }
function flamme(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s * (1 + .1 * Math.sin(t * 20))); g.beginPath(); g.moveTo(0, -80); g.quadraticCurveTo(50, -10, 30, 30); g.quadraticCurveTo(0, 60, -30, 30); g.quadraticCurveTo(-50, -10, 0, -80); g.closePath(); fs('#ff8a3c', 6); g.beginPath(); g.moveTo(0, -30); g.quadraticCurveTo(22, 5, 12, 25); g.quadraticCurveTo(0, 36, -12, 25); g.quadraticCurveTo(-22, 5, 0, -30); g.closePath(); fs('#ffd45a', 0); g.restore(); }
function uhr(x, y, r, t, tempo = 1) { ell(x, y, r, r, '#fff', 8); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; linie([x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8], [x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9], 5); } const a1 = t * tempo, a2 = t * tempo / 12; linie([x, y], [x + Math.sin(a1) * r * .75, y - Math.cos(a1) * r * .75], 7); linie([x, y], [x + Math.sin(a2) * r * .5, y - Math.cos(a2) * r * .5], 10); ell(x, y, 10, 10, OL, 0); }
function stern(x, y, r, fill) { g.beginPath(); for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5 - Math.PI / 2, rr = j % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); fs(fill, 8); }
function herz(x, y, s, col = '#ff5a7a') { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-70, -20, -40, -80, 0, -40); g.bezierCurveTo(40, -80, 70, -20, 0, 30); g.closePath(); fs(col, 6); g.restore(); }

// Figuren
const held = (o) => figur({ kleid: 'weihnacht', h: 200, ...o });
const sie = (o) => figur({ kleid: 'freundin', haar: 'lang', haarFarbe: '#7a4a2a', h: 200, ...o });

// ---------- Hauptschleife ----------
window.renderAt = t => {
  screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const atem = Math.sin(t * 2.3);
  let i = 0; while (t >= SCH[i + 1]) i++;
  const ts = SCH[i], te = SCH[i + 1], k = smr(seg(t, ts, te)), P = punch(t, ts);
  let flash = 0, sn = 0;

  if (i === 0) {                                              // HOOK: Bogen vom Baum (leer darunter) zum panischen Gesicht
    const u = smr(seg(t, 0, 1.9));
    kamera(bz(860, 820, 640, 520, u), bz(1250, 1050, 900, 880, u), bz(1.05, 1.2, 1.5, 1.62, u) + seg(t, 1.9, 3.2) * .05);
    wohnzimmer(t);
    held({ x: 470, y: 1640, atem, laune: t < 1.2 ? 'oh' : 'wow', braue: 'wow', blick: stp(t, .9, [[1.0, -.1, .3]]), blickY: stp(t, .3, [[1.0, -.15, .3]]), zu: blinzel(t, [.6]),
      haende: { '-1': [-170 - 20 * Math.sin(t * 9), -720], '1': [170 + 20 * Math.sin(t * 9), -720] }, sq: .1 * Math.sin(t * 9) });
    for (let j = 0; j < 3; j++) { const d = ((t * 1.3 + j * .33) % 1); tropfen(320 + j * 40, 820 + d * 160, .5, '#9fdcff'); }
    if (t > 2.4) { const s = auftauchen(t, 2.4); g.save(); g.translate(700, 560); g.scale(s, s); blase(0, 0, 300, 300, [[-130, 170, 16], [-160, 220, 10]], () => { sie({ x: 0, y: 330, s: .42, laune: 'laecheln', keinSchatten: true }); herz(95, -90, .8); }); g.restore(); }
  } else if (i === 1) {                                       // Heiligabend: Kalender + Uhr
    kamera(540, 960, P);
    studio(t, '#ffe3d9', '#e8a59a');
    const blatt = Math.floor(clamp((t - 3.3) / 1.2) * 4);
    g.save(); g.translate(540, 700); g.rotate(-.04);
    rrect(-300, -340, 600, 640, 30, '#fff', 9); g.save(); g.beginPath(); g.roundRect(-300, -340, 600, 170, [30, 30, 0, 0]); g.fillStyle = '#c7383f'; g.fill(); g.restore(); g.beginPath(); g.roundRect(-300, -340, 600, 640, 30); fs(null, 9);
    text('DEZEMBER', 0, -255, 66, '#fff', OL, 0, 900);
    const tag = Math.min(24, 20 + blatt + (t > 4.36 ? 4 : 0));
    text(String(tag), 0, 40, 260, tag === 24 ? '#c7383f' : OL, OL, 0, 900);
    if (t < 4.36) { const f = (t * 3) % 1; g.save(); g.globalAlpha = 1 - f; g.translate(0, -170); g.rotate(-f * .6); rrect(-300, 0, 600, 300 * (1 - f), 10, '#f4f1ea', 6); g.restore(); }
    for (let r = 0; r < 2; r++) ell(-180 + r * 360, -340, 26, 26, '#555', 6);
    g.restore();
    if (t > 4.36) popText(t, 4.4, 'HEILIGABEND!', 540, 1120, 90, '#ff6b5e', -.04);
    uhr(880, 260, 110, t * 6, 3);
    held({ x: 190, y: 1900, s: .7, atem, laune: 'oh', braue: 'traurig', blick: .6, blickY: -.4, zu: blinzel(t, [5.6]) });
    sn = 1;
  } else if (i === 2) {                                       // Parfüm, Schmuck, Gutschein …
    kamera(540, 960, P);
    wohnzimmer(t, { bx: 1000 });
    const nix = t > 11.34;
    held({ x: 300, y: 1760, atem, laune: nix ? 'traurig' : 'normal', braue: nix ? 'traurig' : 'boese', blick: .5, blickY: -.5, zu: blinzel(t, [7.8, 10.9]), haende: nix ? { '1': [80, -820] } : { '1': [110, -690] } });
    if (t < 11.3) blase(640, 540, 620, 560, [[-240, 330, 26], [-300, 410, 16]], () => {
      const p1 = auftauchen(t, 6.54), p2 = auftauchen(t, 8.42), p3 = auftauchen(t, 10.32);
      if (p1) { g.save(); g.translate(-160, -60); g.scale(p1, p1); rrect(-70, -60, 140, 160, 30, '#d6b3ff', 7); rrect(-24, -100, 48, 42, 8, '#e8c35a', 6); rrect(-12, -130, 24, 30, 6, '#c9a34a', 5); g.restore(); kreuz(-160, -40, seg(t, 7.6, 8.2), 100); }
      if (p2) { g.save(); g.translate(130, -60); g.scale(p2, p2); g.beginPath(); g.arc(0, -40, 90, .1 * Math.PI, .9 * Math.PI); fs(null, 8, '#e8c35a'); for (let j = 0; j < 7; j++) ell(Math.cos(.1 * Math.PI + j * .8 * Math.PI / 6) * 90, -40 + Math.sin(.1 * Math.PI + j * .8 * Math.PI / 6) * 90, 10, 10, '#fff', 4); herz(0, 70, .55, '#ff5a7a'); g.restore(); kreuz(130, -30, seg(t, 9.3, 9.8), 100); }
      if (p3) { g.save(); g.translate(0, 170); g.scale(p3, p3); g.rotate(-.05); rrect(-170, -80, 340, 160, 18, '#9fe3b4', 7); text('GUTSCHEIN', 0, -20, 40, OL, OL, 0, 900); text('10 €', 0, 35, 34, '#2f6b45', OL, 0, 900); g.restore(); }
    });
    if (nix) { const s = auftauchen(t, 11.34); g.save(); g.translate(760, 1760); g.scale(s, s); sie({ x: 0, y: 0, atem, laune: 'normal', braue: 'boese', blick: -.7, zu: blinzel(t, [11.9]) * .5 + .35, haende: { '-1': [-160, -560] } });
      g.save(); g.translate(-160, -580); g.rotate(-.2); rrect(-100, -50, 200, 100, 12, '#9fe3b4', 6); text('GUTSCHEIN', 0, 0, 24, OL, OL, 0, 900); g.restore(); g.restore();
      popText(t, 11.4, '…ehrlich?', 760, 600, 72, '#fff', .05); }
  } else if (i === 3) {                                       // „Dann hör kurz zu“
    kamera(540, lerp(1000, 900, k), lerp(1.3, 1.55, k));
    wohnzimmer(t, { bx: 980 });
    held({ x: 540, y: 1700, atem, laune: t > 13.3 ? 'grinsen' : 'reden', t, braue: 'hoch', blick: 0, blickY: 0, kipp: -.12 * smr(seg(t, 12.5, 13.2)), zu: blinzel(t, [13.6]),
      haende: { '1': [170, -820 + 20 * Math.sin(t * 6)] } });
    g.save(); const hp = [540 + 170 * 1, 1700 - 820 + 20 * Math.sin(t * 6)]; rrect(hp[0] - 10, hp[1] - 90, 20, 70, 10, '#f2d6b6', 5); g.restore();
  } else if (i === 4) {                                       // Das Bundle!
    kamera(540, 960, 1.0 + .04 * k);
    studio(t);
    const ks = [0, 1, 2, 3, 4].map(j => auftauchen(t, 14.6 + [2, 0, 3, 1, 4][j] * .14));
    strahlen(540, 980, t, 1400, 16, 'rgba(255,255,255,.22)', 'rgba(255,255,255,.08)');
    bundle(540, 1080, .9, t, ks);
    if (t > 15.38) popText(t, 15.38, 'DEJAN GARZ', 540, 210, 100, '#fff', -.03);
    if (t > 15.38) popText(t, 15.8, 'THE EVERYTHING BUNDLE', 540, 310, 46, PINK2, 0);
    if (t > 16.76) { const s = auftauchen(t, 16.76); g.save(); g.translate(170, 1900); g.scale(s * .62, s * .62); sie({ x: 0, y: 0, atem, laune: 'wow', braue: 'wow', blick: .8, blickY: -.2 }); g.restore();
      for (let j = 0; j < 5; j++) { const d = ((t - 16.76) * .6 + j * .2) % 1; g.globalAlpha = 1 - d; herz(140 + Math.sin(j * 2 + t * 2) * 60, 1260 - d * 400, .7); g.globalAlpha = 1; } }
    glitzer(540, 850, t, 10, 420);
  } else if (i === 5) {                                       // 5 Produkte, komplette Routine, jeder Haartyp
    kamera(540, 960, P);
    studio(t, '#fde4e8', '#f0b4c0');
    const xs = [150, 345, 540, 735, 930], art = [0, 1, 2, 3, 4];
    for (let j = 0; j < 5; j++) {
      const s = auftauchen(t, 19.14 + j * .2); if (s <= 0) continue;
      g.save(); g.translate(xs[j], 760); g.scale(s, s);
      if (j === 0) pumpe(0, 0, .52, 'SHAMPOO'); else if (j === 1) pumpe(0, 0, .52, 'CONDITIONER'); else if (j === 2) dose(0, 0, .62, 'LEAVE-IN CREME'); else if (j === 3) dose(0, 0, .58, 'LEAVE-IN SERUM'); else spray(0, 0, .6);
      ell(0, 70, 34, 34, '#fff', 6); text(String(j + 1), 0, 72, 40, PINK2, OL, 0, 900);
      g.restore();
    }
    if (t > 20.6) { const d = smr(seg(t, 20.6, 21.8)); g.beginPath(); g.moveTo(150, 880); g.lineTo(150 + 780 * d, 880); fs(null, 10, PINK2); if (d > .98) { pfad([[930, 880], [900, 860], [900, 900]]); fs(PINK2, 0); } popText(t, 21.2, 'KOMPLETTE ROUTINE', 540, 400, 64, '#fff', -.03); }
    if (t > 22.78) for (let j = 0; j < 3; j++) { const s = auftauchen(t, 22.78 + j * .18); if (s <= 0) continue; g.save(); g.translate(220 + j * 320, 1700); g.scale(s * .5, s * .5);
      figur({ x: 0, y: 0, kleid: 'freundin', haar: 'lang', haarFarbe: ['#2a1d18', '#c48a3a', '#7a2f22'][j], frizz: j === 2 ? .8 : j === 1 ? .3 : 0, laune: 'laecheln', keinSchatten: true, blick: 0 }); g.restore(); haken(320 + j * 320, 1500, seg(t, 23.1 + j * .15, 23.6 + j * .15), .9); }
  } else if (i === 6) {                                       // Shampoo
    kamera(540, 960, P);
    studio(t, '#e3f3f8', '#a9d7e6');
    const dr = Math.max(0, Math.sin(seg(t, 24.66, 25.2) * Math.PI));
    pumpe(250, 1150, .95, 'SHAMPOO', { druck: dr, rot: -.05 });
    popText(t, 24.66, 'SHAMPOO', 250, 330, 70, '#fff', -.04);
    const sauber = smr(seg(t, 25.82, 28.0));
    strang(700, 760, 560, t, { dreck: 1 - sauber, frizz: .25 * (1 - sauber) });
    for (let j = 0; j < 16; j++) { const d = ((t - 25.3) * .5 + R(j)) % 1; if (t < 25.3) break; ell(520 + R(j + 1) * 400, 760 + (R(j + 2) - .5) * 200 - d * 120, 20 + R(j) * 25, 20 + R(j) * 25, `rgba(255,255,255,${.8 * (1 - d)})`, 4); }
    if (t > 27.28) { const d = seg(t, 27.28, 31.7); feder(700 + Math.sin(t * 2) * 120, 450 + d * 200, .8, Math.sin(t * 2.5) * .5); popText(t, 27.3, 'SCHWERELOS', 700, 1110, 62, '#fff', .03); }
    if (t > 28.98) glitzer(700, 760, t, 8, 300);
    if (t > 30.1) { haken(880, 1560, seg(t, 30.2, 30.7)); text('trocknet nicht aus', 560, 1560, 44, OL, OL, 0, 900); }
  } else if (i === 7) {                                       // Conditioner
    kamera(540, 960, P);
    studio(t, '#fff0e3', '#f4c7a8');
    pumpe(250, 1150, .95, 'CONDITIONER', { druck: Math.max(0, Math.sin(seg(t, 32.22, 32.8) * Math.PI)) });
    popText(t, 32.22, 'CONDITIONER', 250, 330, 64, '#fff', -.04);
    const weich = smr(seg(t, 35.0, 36.6));
    strang(700, 760, 560, t, { frizz: .9 * (1 - weich), glanz: weich * .6 });
    if (t > 34.18) for (let j = 0; j < 7; j++) { const d = clamp((t - 34.18 - j * .12) / .7); if (d > 0 && d < 1) tropfen(480 + j * 70, 420 + d * 330, .8 * (1 - d * .4)); }
    if (t > 34.58) popText(t, 34.6, 'FEUCHTIGKEIT', 700, 1110, 62, '#7cc8ff', .03);
    if (t > 36.9) { const d = smr(seg(t, 36.9, 37.85)); g.save(); g.translate(440 + d * 520, 700); g.rotate(.1); rrect(-30, -150, 60, 300, 10, '#f2a8b8', 7); for (let j = 0; j < 10; j++) linie([-30, -130 + j * 28], [-70, -130 + j * 28], 8); g.restore(); }
  } else if (i === 8) {                                       // Leave-in-Creme: Schuppenschicht schließen
    kamera(540, 960, P);
    studio(t, '#f6ecff', '#cdb5ea');
    dose(230, 650, .95, 'LEAVE-IN CREME', { auf: smr(seg(t, 38.5, 39.2)) });
    popText(t, 38.76, 'LEAVE-IN CREME', 540, 240, 68, '#fff', -.03);
    const zu = smr(seg(t, 40.2, 41.5));
    schuppen(620, 960, 820, t, .7 * (1 - zu), smr(seg(t, 40.6, 41.4)));
    if (t < 40.2) for (let j = 0; j < 6; j++) { const d = ((t * .9 + j / 6) % 1); tropfen(420 + j * 80, 960 - d * 260, .6 * (1 - d)); }
    if (t > 41.44) { haken(980, 700, seg(t, 41.44, 41.9), .8); }
    if (t > 42.88) { uhr(840, 1600, 120, t * 8, 4); const sx = 600 + 0, s = auftauchen(t, 42.88); g.save(); g.translate(560, 1600); g.scale(s, s); text('DEN GANZEN TAG', 0, 0, 48, '#fff', OL, 10, 900, 'right'); g.restore(); }
  } else if (i === 9) {                                       // Serum: Glanz, extra leicht
    kamera(540, 960, P);
    studio(t, '#fff7dc', '#f1d48a');
    dose(240, 820, .95, 'LEAVE-IN SERUM');
    g.save(); g.translate(250, 420 + Math.sin(t * 2) * 10); rrect(-18, -40, 36, 160, 12, 'rgba(255,255,255,.7)', 6); ell(0, -60, 34, 30, PINK2, 6); g.restore();
    if (t > 45.9 && t < 46.8) { const d = seg(t, 45.9, 46.7); tropfen(250 + d * 300, 600 + d * 80, .7, '#ffe27a'); }
    const gl = smr(seg(t, 46.5, 47.2));
    strang(690, 1000, 600, t, { glanz: gl });
    if (gl > .5) glitzer(690, 1000, t, 8, 320);
    popText(t, 45.22, 'GLANZ', 690, 600, 92, '#ffe27a', .04);
    if (t > 47.6) { const s = auftauchen(t, 47.6); g.save(); g.translate(540, 1610); g.scale(s, s); linie([-260, 0], [260, 0], 12); pfad([[-20, 0], [20, 0], [0, 80]]); fs(OL, 0); feder(-200, -50 + Math.sin(t * 3) * 6, .45, 1.3); g.restore(); popText(t, 47.7, 'EXTRA LEICHT', 540, 1800, 52, '#fff', 0); }
  } else if (i === 10) {                                      // Hitzeschutzspray
    kamera(540, 960, P);
    studio(t, '#ffe9df', '#f2a98e');
    const dr = t > 52.04 && t < 52.9 ? Math.abs(Math.sin((t - 52.04) * 12)) : 0;
    spray(220, 1200, .95, { druck: dr, rot: .15 });
    popText(t, 52.04, 'HITZESCHUTZ', 540, 260, 84, '#fff', -.03);
    if (t > 52.1 && t < 53.4) for (let j = 0; j < 30; j++) { const d = ((t - 52.1) * 1.6 + R(j)) % 1; ell(300 + d * 420 + R(j + 1) * 40, 770 + (R(j + 2) - .5) * 260 * d, 6 + 8 * d, 6 + 8 * d, `rgba(255,255,255,${.7 * (1 - d)})`, 0); }
    const sch = smr(seg(t, 56.08, 56.9));
    strang(700, 860, 520, t, { glanz: .3 + sch * .4 });
    if (sch > 0) { g.save(); g.globalAlpha = .35 + .15 * Math.sin(t * 6); ell(700, 860, 330 * sch, 160 * sch, '#9fdcff', 0); g.globalAlpha = 1; ell(700, 860, 330 * sch, 160 * sch, null, 8, 0); g.restore(); g.beginPath(); g.ellipse(700, 860, 330 * sch, 160 * sch, 0, 0, Math.PI * 2); g.lineWidth = 10; g.strokeStyle = '#4aa8e8'; g.stroke(); }
    if (t > 56.84) for (let j = 0; j < 4; j++) { const d = ((t - 56.84) * 1.3 + j * .25) % 1, ang = j * 1.6 + .3, r0 = 520 - d * 200 * (d < .5 ? 2 : 0); const rr = d < .5 ? 520 - d * 2 * 190 : 330 + (d - .5) * 2 * 260; flamme(700 + Math.cos(ang) * rr * 1.0, 860 + Math.sin(ang) * rr * .55, .9, t); }
    const tools = [[53.88, 'FÖHNEN', foehn], [54.52, 'GLÄTTEN', glaetter], [55.1, 'LOCKEN', lockenstab]];
    tools.forEach(([t0, nm, fn], j) => { const s = auftauchen(t, t0); if (s <= 0) return; g.save(); g.translate(230 + j * 310, 1720); g.scale(s, s); fn(0, -60, .62, t); text(nm, 0, 120, 40, '#fff', OL, 9); g.restore(); });
  } else if (i === 11) {                                      // Ergebnis: weiche, glänzende Haare
    kamera(540, lerp(1050, 950, k), lerp(1.25, 1.4, k));
    wohnzimmer(t, { bx: 950 });
    const flip = Math.sin(clamp((t - 59.6) / .7) * Math.PI);
    sie({ x: 540, y: 1720, atem, laune: 'grinsen', braue: 'hoch', glanz: .5 + .5 * Math.abs(Math.sin(t * 2)), schwung: flip * .8, kipp: flip * .18, blick: .1, zu: blinzel(t, [61.2, 64.0]), haende: { '1': [190, -880 + flip * 60] } });
    glitzer(540, 760, t, 10, 330);
    if (t > 61.9) { const s = auftauchen(t, 61.9); g.save(); g.translate(250, 620); g.scale(s, s); ell(0, 0, 90, 90, '#fff', 7); linie([-40, -40], [40, 40], 10); linie([40, -40], [-40, 40], 10); ell(-46, 46, 18, 18, '#fff', 7); ell(46, 46, 18, 18, '#fff', 7); g.restore(); popText(t, 62.0, 'WIE VOM FRISEUR', 540, 380, 62, '#fff', -.03); }
    if (t > 63.68) { const s = auftauchen(t, 64.26); g.save(); g.translate(830, 640); g.scale(s, s); pfad([[-90, 0], [0, -80], [90, 0]]); fs('#e8c35a', 7); rrect(-70, 0, 140, 100, 4, '#fff', 7); rrect(-20, 40, 40, 60, 4, '#8a5a40', 5); g.restore(); }
  } else if (i === 12) {                                      // Bescherung
    kamera(540, 1000, 1.18 * P);
    wohnzimmer(t, { bx: 920 });
    const auf = smr(seg(t, 66.2, 66.9)), umarm = smr(seg(t, 67.6, 68.4));
    held({ x: lerp(220, 360, umarm), y: 1760, atem, laune: 'grinsen', braue: 'hoch', blick: .8, zu: blinzel(t, [66.0]), haende: umarm ? { '1': [180, -640] } : null });
    sie({ x: lerp(760, 640, umarm), y: 1760, atem, laune: auf > .5 ? 'wow' : 'laecheln', braue: auf > .5 ? 'wow' : 'normal', blick: auf > .5 && umarm < .5 ? .2 : -.8, blickY: auf > .5 && umarm < .5 ? .5 : 0, glanz: .5,
      haende: umarm ? { '-1': [-200, -640] } : { '-1': [-160, -420 - auf * 200], '1': [160, -420 - auf * 200] } });
    if (umarm < .5) { g.save(); g.translate(560, 1660); rrect(-140, -110, 280, 200, 10, '#c7383f', 8); g.fillStyle = '#ffd45a'; g.fillRect(-18, -110, 36, 200); g.save(); g.translate(-auf * 260, -auf * 120); g.rotate(-auf * .9); rrect(-160, -150, 320, 50, 10, '#a52a33', 8); g.restore();
      if (auf > 0) { g.save(); g.beginPath(); g.rect(-160, -800, 320, 700); g.clip(); bundle(0, -60 - auf * 80, .3, t); g.restore(); } g.restore(); }
    if (umarm > 0) for (let j = 0; j < 6; j++) { const d = ((t - 67.6) * .6 + j / 6) % 1; g.globalAlpha = 1 - d; herz(500 + Math.sin(j * 3 + t) * 140, 900 - d * 400, .7); g.globalAlpha = 1; }
    sn = .6;
  } else if (i === 13) {                                      // jeden Morgen denkt sie an dich
    kamera(540, 1000, 1.1 + .06 * k);
    bad(t);
    sie({ x: 540, y: 1840, atem, laune: 'laecheln', braue: 'normal', glanz: .6, blick: 0, blickY: -.1, zu: blinzel(t, [70.2]), haende: { '1': [210, -760] } });
    g.save(); g.translate(540 + 210, 1840 - 760); pumpe(0, 80, .28, 'SHAMPOO'); g.restore();
    bundle(170, 1330, .2, t);
    if (t > 70.5) { const s = auftauchen(t, 70.5); g.save(); g.translate(760, 520); g.scale(s, s); blase(0, 0, 280, 280, [[-110, 170, 18], [-140, 220, 11]], () => { held({ x: 0, y: 330, s: .42, laune: 'grinsen', keinSchatten: true }); herz(95, -90, .8); }); g.restore(); }
    const sonne = (t - 69.3) * 40; g.fillStyle = 'rgba(255,230,160,.12)'; g.fillRect(-600, -400, 2300, 2900);
  } else if (i === 14) {                                      // 5 Sterne, über 250 gekauft
    kamera(540, 960, P);
    studio(t, '#fff1c9', '#f2c76a');
    rrect(110, 380, 860, 360, 40, '#fff', 9);
    for (let j = 0; j < 5; j++) { const s = auftauchen(t, 74.42 + j * .17); g.save(); g.translate(230 + j * 155, 520); g.scale(s || .001, s || .001); stern(0, 0, 66, s ? '#ffcf3a' : '#eee'); g.restore(); }
    if (t > 75.34) popText(t, 75.4, '5,0', 540, 660, 70, OL, 0);
    if (t > 76.9) { const n = Math.floor(lerp(0, 250, smr(seg(t, 76.9, 78.7)))); rrect(140, 860, 800, 280, 40, PINK, 9); text((t > 77.92 ? 'ÜBER ' : '') + n, 540, 960, 120, '#fff', OL, 14); text('MAL GEKAUFT', 540, 1070, 50, '#fbe9ec', OL, 0, 900);
      for (let j = 0; j < 6; j++) { const d = ((t - 76.9) * 1.2 + j / 6) % 1; g.save(); g.translate(180 + j * 140, 1250 + d * 300); g.globalAlpha = 1 - d; rrect(-40, -30, 80, 60, 10, '#fff', 5); g.restore(); } }
    bundle(540, 1700, .38, t);
  } else if (i === 15) {                                      // „Das Verrückteste ist der Preis“
    kamera(540, 980, 1.25 + .1 * k);
    wohnzimmer(t, { bx: 960 });
    held({ x: 430, y: 1720, atem, laune: 'oh', braue: 'hoch', blick: .8, blickY: -.4, zu: blinzel(t, [81.0]) });
    g.save(); g.translate(780, 640 + Math.sin(t * 3) * 10); g.rotate(Math.sin(t * 2.5) * .25); linie([0, -200], [0, -60], 5); pfad([[-110, -60], [110, -60], [110, 120], [0, 200], [-110, 120]]); fs('#ffe27a', 8); ell(0, -30, 16, 16, '#fff', 5); text('?', 0, 70, 130, OL, OL, 0, 900); g.restore();
    popText(t, 81.96, 'DER PREIS!', 600, 360, 84, '#fff', -.04);
  } else if (i === 16) {                                      // TikTok Shop Rabatte
    kamera(540, 960, P);
    studio(t, '#ffe0e8', '#f59ab0');
    handy(540, 860, 560, 1100, -.03 + .02 * Math.sin(t), (w, h) => {
      g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#f2d5db'; g.fillRect(0, 0, w, 520); bundle(w / 2, 400, .38, t);
      rrect(20, 560, w - 40, 60, 14, '#f4f4f4', 0); text('Everything Bundle', 40, 590, 34, OL, OL, 0, 900, 'left');
      for (let j = 0; j < 5; j++) stern(50 + j * 46, 660, 18, '#ffcf3a');
      const c = smr(seg(t, 83.48, 84.2));
      rrect(20, 710, w - 40, 110, 20, c > .5 ? '#ff3b5c' : '#ddd', 0); text(c > .5 ? '✓ RABATT AKTIV' : 'RABATTE', w / 2, 765, 42, '#fff', OL, 0, 900);
      rrect(20, h - 150, w - 40, 110, 55, '#ff3b5c', 0); text('Kasse', w / 2, h - 95, 46, '#fff', OL, 0, 900);
    });
    if (t > 83.48) for (let j = 0; j < 7; j++) { const d = ((t - 83.48) * .55 + j / 7) % 1; g.save(); g.translate(120 + R(j) * 840, 200 + d * 1500); g.rotate(d * 4 + j); rrect(-70, -40, 140, 80, 12, '#ffe27a', 6); text('%', 0, 3, 54, '#ff3b5c', OL, 0, 900); g.restore(); }
    popText(t, 84.08, 'TIKTOK SHOP', 540, 230, 82, '#fff', -.03);
    if (t > 88.1) { const s = auftauchen(t, 88.1); g.save(); g.translate(540, 1500); g.scale(s, s); text('WAHNSINNIG GÜNSTIG', 0, 0, 72, '#ffe27a', OL, 14); g.restore(); flash = .18 * (1 - seg(t, 88.1, 88.4)); glitzer(540, 1500, t, 10, 420); }
  } else if (i === 17) {                                      // Link klicken, sichern, Rabatt läuft
    kamera(540, 960, P);
    studio(t, '#e8f1ff', '#9fbdf2');
    handy(540, 860, 520, 1000, 0, (w, h) => {
      g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2d5db'; g.fillRect(0, 0, w, 480); bundle(w / 2, 370, .35, t);
      const tap = t > 90.82 && t < 91.4; rrect(40, 560, w - 80, 120, 60, tap ? '#d12a48' : '#ff3b5c', 6); text('JETZT SICHERN', w / 2, 620, 44, '#fff', OL, 0, 900);
      if (t > 92.78) { text('Im Warenkorb ✓', w / 2, 760, 40, '#2f9e5a', OL, 0, 900); }
      if (t > 93.7) { uhr(w / 2, 900, 70, t * 6, 2); }
    });
    if (t < 92.6) { const ty = 640 + Math.abs(Math.sin(t * 4)) * 40 * (t < 90.82 ? 1 : 0); g.save(); g.translate(560, 860 - 500 + 620 + 20 + ty - 640 + 60); ell(0, 0, 50, 50, HAUT, 7); rrect(-18, -100, 36, 90, 18, HAUT, 7); g.restore();
      if (t > 90.82) { const d = seg(t, 90.82, 91.3); g.beginPath(); g.arc(560, 1040, 40 + 80 * d, 0, Math.PI * 2); g.globalAlpha = 1 - d; fs(null, 8, '#fff'); g.globalAlpha = 1; } }
    if (t > 90.82) popText(t, 90.9, 'LINK UNTEN ↓', 540, 220, 76, '#fff', -.03);
    if (t > 92.78) popText(t, 92.8, '+1', 860, 600, 90, '#3dbb6a', .1);
  } else {                                                    // Held unterm Weihnachtsbaum
    kamera(540, lerp(1000, 930, k), lerp(1.15, 1.28, k));
    wohnzimmer(t, { bx: 540, geschenke: t - 95.5 });
    const umarm = smr(seg(t, 96.5, 97.2));
    held({ x: 360, y: 1760, atem, laune: 'grinsen', braue: 'hoch', blick: t < 97 ? 0 : .7, zu: blinzel(t, [96.0, 98.6]), haende: umarm ? { '1': [190, -660] } : { '-1': [-180, -800 + Math.abs(Math.sin(t * 5)) * 30], '1': [180, -800 + Math.abs(Math.sin(t * 5 + 1)) * 30] } });
    // Krone
    g.save(); g.translate(360, 1760 - 880 + Math.sin(t * 4) * 6); pfad([[-90, 40], [-90, -40], [-45, 0], [0, -60], [45, 0], [90, -40], [90, 40]]); fs('#ffd45a', 8); ell(0, -60, 12, 12, '#ff6b6b', 4); g.restore();
    if (umarm) sie({ x: lerp(1000, 640, umarm), y: 1760, atem, laune: 'grinsen', braue: 'hoch', glanz: .7, blick: -.8, haende: { '-1': [-200, -660] } });
    if (t > 96.0) popText(t, 96.2, 'HELD DES JAHRES', 540, 330, 78, '#ffe27a', -.04);
    if (t > 97.2) for (let j = 0; j < 30; j++) { const d = ((t - 97.2) * .5 + R(j)) % 1; g.save(); g.translate(R(j + 1) * 1080, 300 + d * 1500); g.rotate(t * 3 + j); g.fillStyle = ['#ffd45a', '#ff6b6b', '#7ee0a1', '#79b8ff', '#ff9ad5'][j % 5]; g.fillRect(-10, -6, 20, 12); g.restore(); }
    sn = 1;
    if (t > 98.6) { screen(); popText(t, 98.6, 'LINK UNTEN ↓', 540, 1580, 80, '#fff', 0); }
  }

  if (sn) schnee(t, 50, .7 * sn);
  screen();
  if (flash) { g.fillStyle = `rgba(255,255,255,${flash})`; g.fillRect(0, 0, W, H); }
  const vg = g.createRadialGradient(540, 940, 520, 540, 960, 1300); vg.addColorStop(0, 'rgba(20,5,15,0)'); vg.addColorStop(1, 'rgba(20,5,15,.35)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  untertitel(t);
  g.fillStyle = `rgba(0,0,0,${seg(t, 99.4, 100)})`; g.fillRect(0, 0, W, H);
};

// ---------- Untertitel ----------
const BETONT = /weihnacht|heiligabend|dejan|garz|bundle|fünf|^5$|shampoo|conditioner|leave|serum|hitzeschutz|glanz|schutzschild|friseur|sterne|250|preis|rabatt|tiktok|link|held/i;
function untertitel(t) {
  let akt = null;
  for (const w of WORTE) if (t >= w.s - .03 && t < w.bis) akt = w;
  if (!akt) return;
  const k = clamp((t - akt.s + .03) / .14), sc = k < 1 ? lerp(.72, 1.1, sm(k)) : 1 + .1 * Math.max(0, 1 - (t - akt.s - .11) / .08);
  g.save(); g.translate(540, 1330); g.scale(sc, sc);
  let size = 104; g.font = `900 ${size}px Inter`; while (g.measureText(akt.txt).width > 960 && size > 50) { size -= 4; g.font = `900 ${size}px Inter`; }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 8;
  g.lineWidth = 20; g.strokeStyle = '#111'; g.lineJoin = 'round'; g.strokeText(akt.txt, 0, 0);
  g.shadowColor = 'transparent'; g.fillStyle = BETONT.test(akt.txt) ? '#ffb02e' : '#fff'; g.fillText(akt.txt, 0, 0);
  g.restore();
}

(async () => {
  const Z = await (await fetch('zeiten.json')).json();
  const alle = [];
  for (const z of Z) z.woerter.forEach((w, i) => alle.push({ s: w.s, e: w.e, txt: w.w.replace(/[,.?:!"“”]/g, '').replace(/^-/, '').replace(/^5$/, 'Fünf'), ende: i === z.woerter.length - 1 ? z.ende : null }));
  for (let i = 0; i < alle.length; i++) {
    let w = { ...alle[i] };
    while (i + 1 < alle.length && w.txt.length <= 4 && alle[i + 1].txt.length <= 6 && !w.ende && alle[i + 1].s - w.s < .45) { i++; w.txt += ' ' + alle[i].txt; w.e = alle[i].e; w.ende = alle[i].ende; }
    WORTE.push(w);
  }
  WORTE.forEach((w, i) => { const n = WORTE[i + 1]; w.bis = w.ende ? w.ende + .25 : n ? n.s - .03 : w.e + .3; if (n && w.bis > n.s - .03) w.bis = n.s - .03; });
  await document.fonts.load('900 104px Inter'); await document.fonts.load('900 30px Inter');
  window.ready = true;
})();
