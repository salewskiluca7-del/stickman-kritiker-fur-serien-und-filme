// Weihnachten bei unserer Familie – 2D-Stil, Zeiten aus der Sprachaufnahme
let WORTE = [];
const bz = (a, b, c, d, k) => { const u = 1 - k; return u * u * u * a + 3 * u * u * k * b + 3 * u * k * k * c + k * k * k * d; };
function kamera(cx, cy, z, rot = 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.translate(540, 960); g.rotate(rot); g.scale(z, z); g.translate(-cx, -cy); }
const screen = () => g.setTransform(1, 0, 0, 1, 0, 0);
const punch = (t, ts) => 1 + .05 * (1 - smr(seg(t, ts, ts + .3)));
const SCH = [0, 3.95, 6.85, 8.45, 11.75, 14.8, 19.45, 22.95, 29.1, 38.4, 41.6, 48.05, 52.0, 65.3, 68.6, 72.95, 77.8, 81.6, 86.6, 90.75, 93.5, 99.0, 101.25,
  103.95, 107.8, 112.8, 114.7, 117.0, 118.95, 121.6, 125.95, 128.6, 132.2, 135.0, 137.25, 141.05, 146.3, 151.1, 155.85, 159.45, 163.95, 167.5, 170.05, 173.65,
  179.4, 182.45, 186.75, 188.9, 192.55, 198.95, 202.0, 211];
const ENDE = 210.0;
// automatisches Blinzeln
const auto = (t, s = 0) => { const p = 3.1 + (s % 3) * .6, k = ((t + s * 1.37) % p) / .16; return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };

// ---------- Hintergründe ----------
function wohnzimmer(t, o = {}) {
  const gr = g.createLinearGradient(0, 0, 0, 1500); gr.addColorStop(0, '#7c4a58'); gr.addColorStop(1, '#9a5f68'); g.fillStyle = gr; g.fillRect(-600, -400, 2300, 1950);
  for (let x = -600; x < 1700; x += 120) { g.fillStyle = 'rgba(255,230,200,.05)'; g.fillRect(x, -400, 60, 1950); }
  rrect(90, 330, 330, 420, 14, '#1d2752', 10);
  g.save(); g.beginPath(); g.rect(90, 330, 330, 420); g.clip();
  for (let i = 0; i < 40; i++) ell(90 + (R(i) * 330 + Math.sin(t + i) * 10), 330 + ((R(i + 5) * 420 + t * 60) % 420), 4, 4, '#fff', 0);
  g.fillStyle = '#e8eef8'; g.fillRect(90, 700, 330, 60); g.restore();
  linie([255, 330], [255, 750], 8); linie([90, 540], [420, 540], 8);
  for (let i = 0; i < 16; i++) { const x = -40 + i * 75, y = 170 + Math.sin(i * .9) * 18, an = (Math.floor(t * 3) + i) % 3 !== 0; ell(x, y, 13, 18, an ? ['#ffd45a', '#ff6b6b', '#7ee0a1', '#79b8ff'][i % 4] : '#5b4650', 4); }
  g.beginPath(); for (let i = 0; i < 16; i++) g.lineTo(-40 + i * 75, 150 + Math.sin(i * .9) * 18); fs(null, 4);
  g.fillStyle = '#7a4a32'; g.fillRect(-600, 1500, 2300, 900); linie([-600, 1500], [1700, 1500], 8);
  for (let i = 0; i < 18; i++) linie([-600 + i * 140, 1500], [-800 + i * 160, 2400], 4, 'rgba(0,0,0,.15)');
  ell(540, 1660, 520, 90, '#a8424f', 0); ell(540, 1660, 440, 70, '#bf5360', 0);
  if (o.baum !== false) baum(o.bx ?? 860, 1520, t, o.geschenke ?? 0, o.bs ?? 1);
}
function baum(x, y, t, geschenke = 0, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const gl = g.createRadialGradient(0, -450, 50, 0, -450, 600); gl.addColorStop(0, 'rgba(255,220,140,.35)'); gl.addColorStop(1, 'rgba(255,220,140,0)'); g.fillStyle = gl; g.fillRect(-600, -1100, 1200, 1200);
  rrect(-40, -90, 80, 90, 6, '#6e4329', 7);
  for (let i = 0; i < 4; i++) { const w = 330 - i * 70, yy = -80 - i * 200; pfad([[-w, yy], [0, yy - 330], [w, yy]]); fs(i % 2 ? '#2f7d4f' : '#2a7047', 8); }
  for (let i = 0; i < 22; i++) { const yy = -120 - R(i) * 800, w = (330 - (-(yy + 80)) / 200 * 70) * .8, xx = (R(i + 3) - .5) * 2 * w * (1 - (-yy - 80) / 1100); const an = Math.sin(t * 4 + i * 1.7) > -.3; ell(xx, yy, 14, 14, an ? ['#ffd45a', '#ff6b6b', '#79b8ff', '#ffffff'][i % 4] : '#3a5a44', 4); }
  g.save(); g.translate(0, -950); g.rotate(Math.sin(t * 2) * .05); stern(0, 0, 62, '#ffd45a'); g.restore();
  for (let i = 0; i < geschenke; i++) { const gx = -260 + (i % 4) * 170 + (i >= 4 ? 85 : 0), gy = i >= 4 ? -90 : 0; paket(gx, gy - 10, .9, i); }
  g.restore();
}
const PFARBEN = [['#5aa3e8', '#4a8fd0'], ['#e8c35a', '#d4ad44'], ['#9b6be0', '#8656cc'], ['#ef6f6f', '#d85454'], ['#5fc28a', '#47a873'], ['#ff9ad5', '#e57dbb']];
function paket(x, y, s, i = 0, o = {}) {
  const [a, b] = PFARBEN[i % PFARBEN.length]; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  rrect(-80, -130, 160, 130, 8, a, 7); g.fillStyle = '#fff'; g.fillRect(-12, -130, 24, 130); linie([-12, -130], [-12, 0], 3); linie([12, -130], [12, 0], 3);
  g.save(); g.translate(0, -(o.deckel || 0) * 120); g.rotate((o.deckel || 0) * .6); rrect(-90, -150, 180, 30, 6, b, 7);
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 30, -168, 30, 18, sd * .4, 0, Math.PI * 2); fs('#fff', 5); } ell(0, -160, 12, 12, '#fff', 5); g.restore();
  g.restore();
}
function studio(t, c1 = '#ffe3e8', c2 = '#f2a7b6') {
  const gr = g.createRadialGradient(540, 700, 100, 540, 900, 1300); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(-600, -400, 2300, 2900);
  for (let i = 0; i < 26; i++) { const x = R(i) * 1080, y = (R(i + 9) * 1920 - t * 40 * (1 + R(i))) % 1920; ell(x, y < 0 ? y + 1920 : y, 5, 5, 'rgba(255,255,255,.5)', 0); }
}
function boden(y = 1500, f = '#e9a3b0') { g.fillStyle = f; g.fillRect(-600, y, 2300, 1200); linie([-600, y], [1700, y], 7); }
function garten(t) {
  const gr = g.createLinearGradient(0, 0, 0, 1500); gr.addColorStop(0, '#0f1a3d'); gr.addColorStop(1, '#2b3c74'); g.fillStyle = gr; g.fillRect(-600, -400, 2300, 2000);
  ell(820, 300, 90, 90, '#fff6d6', 0); ell(850, 280, 80, 80, '#0f1a3d', 0);
  for (let i = 0; i < 30; i++) ell(R(i) * 1080, R(i + 4) * 900, 3, 3, `rgba(255,255,255,${.4 + .4 * Math.sin(t * 3 + i)})`, 0);
  // Haus links
  g.fillStyle = '#c98a6a'; g.fillRect(-400, 500, 620, 1100); linie([220, 500], [220, 1600], 8); pfad([[-450, 520], [-90, 250], [270, 520]]); fs('#7a3b3b', 8);
  rrect(-20, 1100, 170, 400, 10, '#6b3f2a', 8); ell(120, 1310, 10, 10, GOLD, 4);
  rrect(-300, 750, 220, 200, 10, '#ffd77a', 8); linie([-190, 750], [-190, 950], 6); linie([-300, 850], [-80, 850], 6);
  // Schnee-Boden
  g.fillStyle = '#eef3fb'; g.beginPath(); g.moveTo(-600, 1480); for (let x = -600; x <= 1700; x += 60) g.lineTo(x, 1480 + Math.sin(x * .01) * 20); g.lineTo(1700, 2600); g.lineTo(-600, 2600); g.closePath(); fs('#eef3fb', 8);
  // Zaun
  for (let x = 300; x < 1200; x += 70) { pfad([[x, 1480], [x, 1330], [x + 20, 1310], [x + 40, 1330], [x + 40, 1480]]); fs('#9a6a48', 6); }
  linie([300, 1380], [1200, 1380], 10, '#9a6a48');
}
function busch(x, y, s, wackel = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(wackel * 40) * .06 * (wackel > 0 ? 1 : 0));
  for (const [dx, dy, r] of [[-90, -60, 90], [90, -60, 90], [0, -130, 110], [-40, -30, 80], [50, -30, 80]]) ell(dx, dy, r, r * .9, '#2f6e4a', 7);
  for (const [dx, dy] of [[-60, -140], [40, -170], [100, -90], [-110, -90]]) ell(dx, dy, 40, 14, '#fff', 0);
  g.restore();
}
function esstisch(t, y, boom = 0) {
  // Tischplatte mit Tischdecke (verdeckt die Beine der Sitzenden)
  rrect(-200, y, 1480, 70, 14, '#fbf3e8', 8);
  g.fillStyle = '#c7383f'; g.fillRect(-200, y + 70, 1480, 800); linie([-200, y + 70], [1280, y + 70], 8);
  for (let x = -160; x < 1280; x += 140) { g.beginPath(); g.moveTo(x, y + 70); g.lineTo(x + 70, y + 130); g.lineTo(x + 140, y + 70); fs('#fbf3e8', 6); }
  const items = [[180, 'teller'], [420, 'gans'], [700, 'teller'], [900, 'kerze'], [320, 'glas'], [600, 'glas'], [80, 'kerze'], [980, 'teller']];
  items.forEach(([x, typ], i) => {
    const fl = boom > 0 ? boom : 0, ang = (R(i + 3) - .5) * 2.4, sp = 900 + R(i) * 900;
    const px = x + Math.sin(ang) * sp * fl, py = y - 10 - (Math.cos(ang) * sp * fl - 1400 * fl * fl * .6);
    g.save(); g.translate(px, py); g.rotate(fl * (R(i + 9) - .5) * 12);
    if (typ === 'teller') { ell(0, 0, 90, 26, '#fff', 6); ell(0, 0, 60, 16, '#f1ece2', 3); }
    else if (typ === 'gans') { ell(0, 0, 150, 30, '#fff', 6); ell(0, -50, 120, 70, '#c97a3a', 7); ell(-30, -80, 50, 20, 'rgba(255,255,255,.25)', 0); for (const sd of [-1, 1]) { linie([sd * 100, -70], [sd * 150, -110], 16, OL); linie([sd * 100, -70], [sd * 150, -110], 8, '#f3e6cf'); } }
    else if (typ === 'kerze') { rrect(-14, -120, 28, 120, 6, '#fff6e0', 6); g.save(); g.translate(0, -140); flamme(0, 0, .45, t); g.restore(); }
    else { pfad([[-24, -100], [24, -100], [16, 0], [-16, 0]]); fs('rgba(200,230,255,.6)', 6); g.fillStyle = '#b3263a'; g.fillRect(-18, -60, 36, 50); }
    g.restore();
  });
}
function flamme(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s * (1 + .1 * Math.sin(t * 20))); g.beginPath(); g.moveTo(0, -80); g.quadraticCurveTo(50, -10, 30, 30); g.quadraticCurveTo(0, 60, -30, 30); g.quadraticCurveTo(-50, -10, 0, -80); g.closePath(); fs('#ff8a3c', 6); g.beginPath(); g.moveTo(0, -30); g.quadraticCurveTo(22, 5, 12, 25); g.quadraticCurveTo(0, 36, -12, 25); g.quadraticCurveTo(-22, 5, 0, -30); g.closePath(); fs('#ffd45a', 0); g.restore(); }
function schnee(t, n = 60, a = .8) { screen(); for (let i = 0; i < n; i++) { const x = (R(i) * 1180 + Math.sin(t + i) * 30) % 1180 - 50, y = (R(i + 3) * 2000 + t * (80 + R(i) * 80)) % 2000 - 40; ell(x, y, 5 + R(i) * 5, 5 + R(i) * 5, `rgba(255,255,255,${a})`, 0); } }
function glitzer(x, y, t, n = 8, r = 160, col = '#fff8d0') { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + t, rr = r * (.6 + .4 * Math.sin(t * 3 + i)), s = 10 + 10 * Math.abs(Math.sin(t * 5 + i * 2)); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; g.beginPath(); for (let j = 0; j < 8; j++) { const aa = j * Math.PI / 4, q = j % 2 ? s * .3 : s; g.lineTo(px + Math.cos(aa) * q, py + Math.sin(aa) * q); } g.closePath(); fs(col, 2); } }
function blase(x, y, w, h, schwanz, fn, k = 1) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k);
  for (const [dx, dy, r] of schwanz) ell(dx, dy, r, r, '#fff', 6);
  rrect(-w / 2, -h / 2, w, h, Math.min(60, h / 2), '#fff', 8); g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.save(); g.clip(); fn(); g.restore();
  g.restore();
}
function sprech(x, y, s, k, size = 60, spitze = [-1, 1], fg = OL, bg = '#fff') { // Sprechblase mit Spitze
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k);
  const zeilen = s.split('\n'); g.font = `900 ${size}px Inter`; const w = Math.max(...zeilen.map(z => g.measureText(z).width)) + size * 1.2, h = zeilen.length * size * 1.15 + size * .8;
  g.beginPath(); g.moveTo(spitze[0] * 40, h / 2 - 4); g.lineTo(spitze[0] * 90, h / 2 + 70 * spitze[1]); g.lineTo(spitze[0] * 110, h / 2 - 4); g.closePath(); fs(bg, 7);
  rrect(-w / 2, -h / 2, w, h, size * .6, bg, 8); g.fillStyle = bg; g.fillRect(spitze[0] * 42 - (spitze[0] < 0 ? 66 : 0), h / 2 - 12, 66, 10);
  zeilen.forEach((z, i) => text(z, 0, -((zeilen.length - 1) * size * 1.15) / 2 + i * size * 1.15 + 3, size, fg, OL, 0));
  g.restore();
}
function schild(s, x, y, size, bg = '#fff', fg = OL, rot = 0, k = 1, welt = false) {
  if (k <= 0) return; g.save(); if (!welt) screen(); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  g.font = `900 ${size}px Inter`; const w = g.measureText(s).width + size * 1.1;
  rrect(-w / 2, -size * .85, w, size * 1.7, size * .5, bg, 8); text(s, 0, 2, size, fg, OL, 0); g.restore();
}
function stern(x, y, r, fill) { g.beginPath(); for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5 - Math.PI / 2, rr = j % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); fs(fill, 8); }
function uhr(x, y, r, t, tempo = 1) { ell(x, y, r, r, '#fff', 8); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; linie([x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8], [x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9], 5); } const a1 = t * tempo, a2 = t * tempo / 12; linie([x, y], [x + Math.sin(a1) * r * .75, y - Math.cos(a1) * r * .75], 7); linie([x, y], [x + Math.sin(a2) * r * .5, y - Math.cos(a2) * r * .5], 10); ell(x, y, 10, 10, OL, 0); }
function kalender(x, y, s, monat, tag, rot = 0, farbe = '#c7383f') {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rrect(-220, -250, 440, 480, 26, '#fff', 8); g.save(); g.beginPath(); g.roundRect(-220, -250, 440, 130, [26, 26, 0, 0]); g.fillStyle = farbe; g.fill(); g.restore(); g.beginPath(); g.roundRect(-220, -250, 440, 480, 26); fs(null, 8);
  text(monat, 0, -185, 54, '#fff', OL, 0, 900); text(String(tag), 0, 50, 190, OL, OL, 0, 900);
  for (const sd of [-1, 1]) ell(sd * 130, -250, 20, 20, '#555', 6);
  g.restore();
}
function namensKarte(t, t0, name, sub, x = 540, y = 330, col = '#ff6f9f') {
  const k = auftauchen(t, t0, .4); if (k <= 0) return;
  g.save(); screen(); g.translate(x, y); g.rotate(-.04 + Math.sin(t * 2) * .01); g.scale(k, k);
  let fz = 120; g.font = `900 ${fz}px Inter`; while (g.measureText(name).width > 860) { fz -= 4; g.font = `900 ${fz}px Inter`; }
  const w = Math.max(g.measureText(name).width + 120, 420);
  rrect(-w / 2 + 14, -84, w, 168, 40, 'rgba(0,0,0,.25)', 0); rrect(-w / 2, -96, w, 168, 40, col, 8);
  text(name, 0, -8, fz, '#fff', OL, fz * .18);
  if (sub) { const k2 = auftauchen(t, t0 + .35, .3); g.save(); g.translate(0, 120); g.scale(k2, k2); schild(sub, 0, 0, 46, '#fff', OL, .03, 1, true); g.restore(); }
  g.restore();
}
function knochen(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rrect(-90, -18, 180, 36, 16, '#f5ecd6', 6); for (const sx of [-1, 1]) for (const sy of [-1, 1]) ell(sx * 92, sy * 20, 26, 26, '#f5ecd6', 6); rrect(-86, -14, 172, 28, 12, '#f5ecd6', 0); g.restore(); }
function kette(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.arc(0, -40, 70, .1 * Math.PI, .9 * Math.PI); fs(null, 6, '#c9ccd4'); herz(0, 50, .45, '#ff6f9f'); g.restore(); }
function wurst(x, y, s, t) { // ein kleines Häufchen mit Geschenkschleife (comic)
  g.save(); g.translate(x, y); g.scale(s, s);
  ell(0, 0, 90, 34, '#6b4226', 7); ell(0, -36, 66, 30, '#7a4c2c', 7); ell(0, -66, 40, 22, '#8a5733', 7); g.beginPath(); g.moveTo(-8, -86); g.quadraticCurveTo(10, -110, 20, -92); fs('#8a5733', 6);
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 34, -118, 30, 18, sd * .4, 0, Math.PI * 2); fs('#ff3b5c', 6); } ell(0, -112, 12, 12, '#ff3b5c', 5);
  for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; g.globalAlpha = 1 - p; g.beginPath(); g.moveTo(-40 + i * 40, -130 - p * 80); g.quadraticCurveTo(-25 + i * 40, -150 - p * 80, -40 + i * 40, -170 - p * 80); fs(null, 5, '#9aa'); g.globalAlpha = 1; }
  g.restore();
}
function sparschwein(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 170, 130, '#ff9ec0', 8); ell(160, -10, 50, 44, '#ff8ab3', 7); ell(170, -10, 8, 12, OL, 0); ell(150, -10, 8, 12, OL, 0); ell(60, -60, 14, 14, OL, 0); pfad([[30, -120], [70, -170], [90, -110]]); fs('#ff8ab3', 7); rrect(-50, -134, 100, 16, 8, OL, 0); for (const lx of [-90, -30, 40, 100]) rrect(lx - 22, 100, 44, 60, 14, '#ff8ab3', 7); g.restore(); }
function muenze(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(Math.abs(Math.cos(rot * 3)) * s + .1, s); ell(0, 0, 40, 40, '#ffd45a', 6); text('€', 0, 3, 46, '#c9962a', OL, 0); g.restore(); }
function brot(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-160, 40); g.bezierCurveTo(-180, -90, 180, -90, 160, 40); g.closePath(); fs('#d99a4e', 8); for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * 70 - 30, -30); g.quadraticCurveTo(i * 70, -50, i * 70 + 30, -30); fs(null, 6, '#9c6630'); } ell(-50, -20, 20, 6, 'rgba(255,255,255,.3)', 0); g.restore(); }
function wolke(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + t * 2, r = 170 + 30 * Math.sin(t * 9 + i); ell(Math.cos(a) * r, Math.sin(a) * r * .7, 120, 100, '#eee6dc', 7); } ell(0, 0, 230, 170, '#eee6dc', 0); g.restore(); }
function haha(t, x, y, s, rot, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot + Math.sin(t * 12) * .05); g.scale(k * s, k * s); text('HAHA', 0, 0, 80, '#ffe27a', OL, 16); g.restore(); }

// ---------- Hauptschleife ----------
window.renderAt = t => {
  screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const atem = Math.sin(t * 2.3);
  let i = 0; while (t >= SCH[i + 1]) i++;
  const ts = SCH[i], te = SCH[i + 1], k = smr(seg(t, ts, te)), P = punch(t, ts);
  let flash = 0, sn = 0, wack = 0;
  const A = (x) => auftauchen(t, x);

  if (i === 0) {                                              // HOOK: Kamerafahrt vom Stern runter zur ganzen Familie
    const u = smr(seg(t, 0, 2.2));
    kamera(bz(860, 860, 600, 540, u), bz(540, 700, 1150, 1250, u), bz(2.2, 1.8, 1.0, .9, u) + seg(t, 2.2, 3.95) * .03);
    wohnzimmer(t, { geschenke: 6 });
    const wink = s => ({ '1': [170, -760 + 30 * Math.sin(t * 8 + s)] });
    EDEL({ x: 140, y: 1600, s: .5, t, atem, laune: 'laecheln', zu: auto(t, 1), haende: wink(1) });
    FLO({ x: 340, y: 1640, s: .58, t, atem, laune: 'laecheln', zu: auto(t, 2), haende: wink(2) });
    LEA({ x: 560, y: 1660, s: .56, t, atem, laune: 'grinsen', zu: auto(t, 3), haende: wink(3) });
    LARA({ x: 760, y: 1660, s: .56, t, atem, laune: 'grinsen', zu: auto(t, 4), haende: wink(4) });
    MAMA({ x: 950, y: 1640, s: .56, t, atem, laune: 'grinsen', zu: auto(t, 5), haende: wink(5) });
    MINA({ x: 450, y: 1760, s: .56, t, atem, laune: 'wow', zu: auto(t, 6), haende: wink(6) });
    hund({ x: 700, y: 1790, s: .38, t, laune: 'normal', maul: .4 });
    if (t > 1.0) { screen(); namensKarte(t, 1.1, 'WEIHNACHTEN', 'bei unserer Familie', 540, 300, '#d8283c'); }
    sn = .7;
  } else if (i === 1) {                                       // Chaos garantiert
    const sh = Math.sin(t * 40) * 6;
    kamera(540 + sh, 1000, 1.0 * P);
    wohnzimmer(t, { geschenke: 4 });
    for (let j = 0; j < 14; j++) { const p = ((t - ts) * .7 + R(j)) % 1; g.save(); g.translate(R(j + 2) * 1080, 1500 - Math.sin(p * Math.PI) * (700 + R(j) * 500)); g.rotate(t * 5 + j); g.fillStyle = PFARBEN[j % 6][0]; g.fillRect(-40, -30, 80, 60); linie([-40, -30], [40, 30], 4); g.restore(); }
    const lauf = t * 14;
    hund({ x: 200 + ((t - ts) * 400) % 900, y: 1750, s: .4, t, gehen: lauf, maul: .5 });
    LEA({ x: 330, y: 1640, s: .55, t, atem, laune: 'lachen', kipp: .15 * Math.sin(t * 9), zu: 0 });
    LARA({ x: 560, y: 1640, s: .55, t, atem, laune: 'lachen', kipp: -.15 * Math.sin(t * 9) });
    MINA({ x: 780, y: 1720, s: .55, t, atem, laune: 'wow', hops: Math.abs(Math.sin(t * 8)) * 60, haende: { '-1': [-170, -700], '1': [170, -700] } });
    schild('CHAOS GARANTIERT', 540, 420, 80, '#ffe27a', OL, -.06, A(5.3));
    sn = .5;
  } else if (i === 2) {                                       // Darf ich vorstellen? – Vorhang auf
    kamera(540, 960, 1);
    studio(t, '#ffd7a8', '#d88a5a');
    const auf = smr(seg(t, 7.3, 8.3));
    g.fillStyle = 'rgba(255,250,220,.25)'; pfad([[440, -100], [640, -100], [900, 1700], [180, 1700]]); g.fill();
    boden(1550, '#8a4b3a');
    for (const sd of [-1, 1]) { g.save(); g.translate(540 + sd * (270 + auf * 400), 0); for (let j = 0; j < 5; j++) { rrect(-270 + j * 108, -50, 108, 1660, 40, j % 2 ? '#b3263a' : '#c7383f', 7); } g.restore(); }
    rrect(-60, -40, 1200, 140, 20, '#8a1f2c', 8); for (let j = 0; j < 12; j++) ell(j * 100, 100, 50, 30, '#8a1f2c', 7);
    schild('DARF ICH VORSTELLEN?', 540, 960, 66, '#fff', OL, -.03, A(6.95) * (1 - seg(t, 8.0, 8.4)));
  } else if (i === 3) {                                       // Paula
    kamera(lerp(560, 540, k), lerp(1300, 1250, k), lerp(1.25, 1.12, k) * P);
    wohnzimmer(t, { bx: 900, geschenke: 3 });
    hund({ x: 480, y: 1660, s: .9, t, laune: 'normal', maul: .5 + .2 * Math.sin(t * 6), blick: .5, zu: auto(t, 2) });
    screen(); namensKarte(t, 8.6, 'PAULA', 'Labrador · frisst alles', 540, 340, '#2b2b36');
    if (t > 11.1) sprech(820, 760, 'Wuff!', A(11.13), 54, [-1, 1]);
  } else if (i === 4) {                                       // frisst alles, was sie sehen kann
    kamera(540, 1150, 1.05 * P);
    studio(t, '#fff0d8', '#f5c38f'); boden(1500, '#e0a66e');
    const items = [[12.75, 'keks'], [13.13, 'socke'], [13.57, 'kugel'], [13.97, 'schuh'], [14.33, 'keks']];
    const mx = 700, my = 1240;
    items.forEach(([t0, typ], j) => {
      const p = seg(t, t0 - .25, t0 + .15); if (p >= 1 || t < t0 - .6) return;
      const sx = [150, 900, 300, 1000, 540][j], sy = [500, 450, 700, 650, 380][j];
      const x = lerp(sx, mx, sm(p)), y = lerp(sy, my, sm(p)) - Math.sin(p * Math.PI) * 200, sc = 1 - p * .7;
      g.save(); g.translate(x, y); g.rotate(t * 6 + j); g.scale(sc, sc);
      if (typ === 'keks') { ell(0, 0, 60, 60, '#d9a05b', 6); for (let q = 0; q < 5; q++) ell(Math.cos(q * 1.3) * 30, Math.sin(q * 1.3) * 30, 8, 8, '#5a3420', 0); }
      else if (typ === 'socke') { pfad([[-30, -80], [30, -80], [30, 20], [70, 40], [60, 80], [-30, 60]]); fs('#ef6f6f', 6); g.fillStyle = '#fff'; g.fillRect(-30, -80, 60, 26); }
      else if (typ === 'kugel') { ell(0, 0, 56, 56, '#5aa3e8', 6); rrect(-16, -74, 32, 22, 4, GOLD, 4); ell(-20, -20, 14, 10, 'rgba(255,255,255,.6)', 0); }
      else { ell(0, 0, 90, 44, '#8a5a40', 6); ell(-40, -10, 40, 30, '#f3e6cf', 0); }
      g.restore();
    });
    const schluck = items.some(([t0]) => t > t0 && t < t0 + .25);
    hund({ x: 430, y: 1560, s: 1.05, t, maul: schluck ? .2 : .9, kauen: false, blick: .5, laune: 'normal', dick: seg(t, 12.7, 14.8) * .4 });
    schild('FRISST ALLES', 540, 330, 82, '#ffe27a', OL, -.05, A(12.75));
  } else if (i === 5) {                                       // Geschenke mit den Zähnen auspacken
    kamera(lerp(540, 620, k), lerp(1150, 1250, k), lerp(1.0, 1.2, k) * P);
    wohnzimmer(t, { bx: 950, geschenke: 2 });
    const riss = seg(t, 18.0, 18.6);
    if (riss < 1) paket(720, 1660, 1.3, 3, { rot: Math.sin(t * 20) * .08 * seg(t, 16, 16.4), deckel: riss });
    else { g.save(); g.translate(720, 1640); knochen(0, -40, .9, -.2); g.restore(); glitzer(720, 1560, t, 8, 140); }
    for (let j = 0; j < 18; j++) { const p = seg(t, 18.0 + R(j) * .3, 19.4); if (p <= 0 || p >= 1) continue; g.save(); g.translate(720 + (R(j + 5) - .5) * 900 * p, 1560 - Math.sin(p * Math.PI) * 600 * (.5 + R(j))); g.rotate(p * 9 + j); g.fillStyle = PFARBEN[3][0]; g.fillRect(-30, -20, 60, 40); linie([-30, -20], [30, 20], 3); g.restore(); }
    hund({ x: 380, y: 1700, s: .85, t, maul: t > 16 && t < 18.6 ? .3 + .3 * Math.abs(Math.sin(t * 14)) : .6, blick: .5, laune: riss > .5 ? 'normal' : 'normal', kopfKipp: t > 16 && t < 18.6 ? Math.sin(t * 14) * .12 : 0 });
    schild('MIT DEN ZÄHNEN!', 540, 360, 78, '#fff', OL, .04, A(18.0));
  } else if (i === 6) {                                       // sitzt den ganzen Abend da und frisst
    kamera(540, 1150, lerp(1.0, 1.1, k) * P);
    wohnzimmer(t, { bx: 950, geschenke: 0 });
    g.save(); g.translate(660, 1690); ell(0, 0, 130, 40, '#d8283c', 7); ell(0, -10, 100, 26, '#7a4a32', 0); g.restore();
    hund({ x: 420, y: 1720, s: .9, t, sitzen: true, kauen: true, dick: seg(t, 19.5, 22.9), blick: .3, zu: .35 + .3 * auto(t, 1) });
    uhr(860, 600, 130, t * 30, 2); text('18 UHR → 23 UHR', 860, 800, 40, '#fff', OL, 8);
    if (t > 21.9) sprech(400, 900, 'mampf…', A(22.0), 50, [1, 1]);
  } else if (i === 7) {                                       // Mama – stolz auf Paula, wie ihr Kind
    kamera(540, lerp(1220, 1180, k), 1.1 * P);
    wohnzimmer(t, { bx: 950, geschenke: 2 });
    const baby = t > 24.85;
    const m = MAMA({ x: 520, y: 1700, s: .8, t, atem, laune: baby ? 'grinsen' : 'laecheln', braue: 'hoch', blick: baby ? .4 : 0, blickY: baby ? .3 : 0, zu: auto(t, 2), haende: baby ? { '-1': [-60, -470], '1': [190, -520] } : null, kipp: baby ? Math.sin(t * 2) * .06 : 0 });
    if (baby) { hund({ x: 590 + Math.sin(t * 2) * 20, y: 1340, s: .45, t, laune: 'normal', haube: true, zu: .3, kopfKipp: -.2 }); for (let j = 0; j < 5; j++) { const p = ((t - 24.85) * .6 + j / 5) % 1; g.globalAlpha = 1 - p; herz(380 + j * 90, 1000 - p * 300, .5 + .2 * j % 2, '#ff6f9f'); g.globalAlpha = 1; } }
    screen(); namensKarte(t, 23.1, 'MAMA', 'mächtig stolz', 540, 330, '#f27aa6');
    if (t > 27.4) schild('IHR BABY', 540, 600, 66, '#ffe27a', OL, -.05, A(27.45));
  } else if (i === 8) {                                       // „Oh nein, das war doch viel zu teuer!“
    kamera(540, 1150, 1.05 * P);
    wohnzimmer(t, { bx: 960, geschenke: 3 });
    const n = t < 35.8 ? 1 : 1 + Math.floor((t - 35.8) / .45);
    const offen = seg(t, 30.0, 30.6);
    const m = MAMA({ x: 400, y: 1720, s: .8, t, atem, laune: t > 32.9 ? 'wow' : 'laecheln', braue: t > 32.9 ? 'wow' : 'hoch', blick: .4, blickY: .4, zu: auto(t, 4), haende: { '-1': [-120, -560], '1': [200, -560] } });
    paket(560, 1310, .9, (n - 1) % 6, { deckel: n === 1 ? offen : seg(t, 35.8 + (n - 1) * .45 - .45, 35.8 + (n - 1) * .45 - .1) });
    if (t > 32.9 && t < 35.8) sprech(620, 600, 'Oh nein,\ndas war doch\nVIEL ZU TEUER!', A(32.95), 62, [-1, 1]);
    if (t > 35.8) { for (let j = 0; j < Math.min(n, 7); j++) { const kk = A(35.8 + j * .45); sprech(300 + (j % 2) * 480, 420 + j * 120, 'VIEL ZU TEUER!', kk, 44, [j % 2 ? 1 : -1, 1]); } schild(`×${n}`, 900, 1050, 90, '#ff6f9f', '#fff', .1, A(35.85), true); }
  } else if (i === 9) {                                       // trotzdem strahlt sie
    kamera(540, 1150, lerp(1.05, 1.15, k) * P);
    studio(t, '#fff5c8', '#ffcf6e');
    for (let j = 0; j < 16; j++) { const a = j / 16 * Math.PI * 2 + t * .3; g.beginPath(); g.moveTo(540, 900); g.lineTo(540 + Math.cos(a) * 1500, 900 + Math.sin(a) * 1500); g.lineTo(540 + Math.cos(a + .12) * 1500, 900 + Math.sin(a + .12) * 1500); g.closePath(); g.fillStyle = j % 2 ? 'rgba(255,255,255,.35)' : 'rgba(255,230,140,.35)'; g.fill(); }
    boden(1560, '#f0b860');
    MAMA({ x: 540, y: 1640, s: .95, t, atem, laune: 'grinsen', braue: 'hoch', zu: auto(t, 1), glanz: .6, haende: { '-1': [-190, -760 + 20 * Math.sin(t * 6)], '1': [190, -760 + 20 * Math.sin(t * 6 + 1)] } });
    glitzer(540, 700, t, 10, 380);
    schild('STRAHLT DEN GANZEN ABEND', 540, 300, 58, '#fff', OL, -.03, A(39.1));
  } else if (i === 10) {                                      // Geschenke unterm Baum – noch 2 Wochen
    kamera(lerp(700, 640, k), 1150, 1.0 * P);
    wohnzimmer(t, { bx: 720, geschenke: 7, bs: 1.05 });
    MAMA({ x: 260, y: 1760, s: .7, t, atem, laune: 'laecheln', braue: 'hoch', blick: .7, blickY: .2, zu: auto(t, 3), herzAugen: t > 46.2 });
    const tag = Math.floor(lerp(24, 38, smr(seg(t, 44.8, 47.3))));
    kalender(820, 520, .6, tag > 31 ? 'JANUAR' : 'DEZEMBER', tag > 31 ? tag - 31 : tag, .05);
    schild('NOCH 2 WOCHEN', 820, 820, 56, '#ffe27a', OL, .03, A(45.89), true);
  } else if (i === 11) {                                      // alle zusammen
    kamera(540, 1150, lerp(1.1, 1.0, k) * P);
    wohnzimmer(t, { bx: 900, geschenke: 4 });
    const zus = { laune: 'grinsen', atem, t };
    LEA({ x: 230, y: 1660, s: .55, ...zus, zu: auto(t, 1), haende: { '1': [200, -620] } }); LARA({ x: 840, y: 1660, s: .55, ...zus, zu: auto(t, 2), haende: { '-1': [-200, -620] } });
    FLO({ x: 380, y: 1620, s: .52, ...zus, zu: auto(t, 4) }); EDEL({ x: 700, y: 1620, s: .5, ...zus, zu: auto(t, 5) });
    MAMA({ x: 540, y: 1700, s: .62, ...zus, braue: 'hoch', zu: auto(t, 3), haende: { '-1': [-220, -650], '1': [220, -650] } });
    MINA({ x: 540, y: 1820, s: .55, ...zus, zu: auto(t, 6) }); hund({ x: 300, y: 1830, s: .32, t, maul: .4 });
    for (let j = 0; j < 6; j++) { const p = ((t - ts) * .5 + j / 6) % 1; g.globalAlpha = 1 - p; herz(200 + j * 140, 900 - p * 400, .7, '#ff5a8c'); g.globalAlpha = 1; }
    schild('ALLE ZUSAMMEN', 540, 360, 74, '#fff', OL, -.03, A(50.4));
  } else if (i === 12) {                                      // Die Tierärztin-Geschichte zum 10. Mal
    kamera(540, 1180, 1.05 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 2 });
    const mal = Math.min(10, 1 + Math.floor(seg(t, 54.4, 59.5) * 9.99));
    const gaehn = smr(seg(t, 57, 60));
    FLO({ x: 760, y: 1720, s: .72, t, atem, laune: gaehn > .5 ? 'oh' : 'normal', braue: 'traurig', blick: -.6, zu: .2 + gaehn * .5 + auto(t, 2) * .4, kipp: -.12 * gaehn });
    MAMA({ x: 320, y: 1720, s: .72, t, atem, laune: 'reden', braue: 'hoch', blick: .6, zu: auto(t, 1), haende: { '1': [200, -700 + 40 * Math.sin(t * 7)], '-1': [-200, -640 + 40 * Math.sin(t * 6)] } });
    blase(380, 620, 440, 330, [[-40, 230, 24], [-80, 290, 14]], () => {
      hund({ x: -90, y: 120, s: .32, t, laune: 'normal', zu: .2 }); ell(110, 0, 70, 70, '#fff', 6); rrect(90, -50, 40, 100, 8, '#ef4b5a', 0); rrect(60, -20, 100, 40, 8, '#ef4b5a', 0);
      text('TIERÄRZTIN', 0, -120, 34, OL, OL, 0, 900);
    }, A(54.6));
    // Strichliste an der Wand
    g.save(); g.translate(820, 560); rrect(-150, -110, 300, 220, 16, '#fff', 7); for (let j = 0; j < mal; j++) { const gx = -110 + (j % 5) * 40 + Math.floor(j / 5) * 0, gy = Math.floor(j / 5) * 90 - 40; if (j % 5 === 4) linie([gx - 170, gy + 30], [gx + 10, gy - 30], 7, '#d8283c'); else linie([gx, gy - 34], [gx, gy + 34], 7); } g.restore();
    schild(`${mal}. MAL`, 820, 760, 66, mal === 10 ? '#ff6f9f' : '#ffe27a', mal === 10 ? '#fff' : OL, .05, A(54.5), true);
    if (t > 60.8) { glitzer(320, 1000, t, 8, 200); schild('…mit genau derselben Begeisterung', 540, 1180, 40, '#fff', OL, -.02, A(60.9)); }
  } else if (i === 13) {                                      // Lea – der Grinch
    kamera(540, lerp(1220, 1180, k), 1.1 * P);
    wohnzimmer(t, { bx: 950, geschenke: 2 });
    g.save(); g.globalAlpha = .25 * seg(t, 67.0, 67.4); g.fillStyle = '#5fd06a'; g.fillRect(-600, -400, 2300, 2900); g.restore();
    LEA({ x: 540, y: 1700, s: .85, t, atem, laune: t > 67.2 ? 'grinsen' : 'laecheln', braue: t > 67.2 ? 'boese' : 'normal', blick: .2, zu: auto(t, 2) });
    screen(); namensKarte(t, 65.5, 'LEA', 'der Grinch der Familie', 540, 330, '#4caf61');
  } else if (i === 14) {                                      // Weihnachten? naja. Geschenke? Oh ja bitte!
    kamera(540, 1150, (t > 70.5 ? 1.18 : 1.05) * P * punch(t, 70.55));
    wohnzimmer(t, { bx: 950, geschenke: t > 70.5 ? 6 : 0 });
    const gier = t > 70.55;
    LEA({ x: 480, y: 1720, s: .85, t, atem, laune: gier ? 'grinsen' : 'normal', braue: gier ? 'wow' : 'traurig', zu: gier ? 0 : .55, herzAugen: t > 71.3, blick: gier ? .7 : -.3,
      haende: gier ? { '-1': [-200, -700 + 30 * Math.sin(t * 10)], '1': [220, -700 + 30 * Math.sin(t * 10 + 2)] } : null });
    if (!gier) { schild('WEIHNACHTEN?', 540, 420, 70, '#fff', OL, -.04, A(68.8)); schild('naja…', 820, 620, 58, '#c9c9d6', OL, .06, A(69.85)); }
    else { schild('GESCHENKE?', 540, 420, 76, '#ffe27a', OL, -.04, A(70.6)); schild('OH JA, BITTE!', 540, 620, 76, '#ff6f9f', '#fff', .04, A(71.35)); glitzer(860, 1250, t, 8, 220); }
  } else if (i === 15) {                                      // kichert – großes Mundwerk
    kamera(540, lerp(1150, 1050, k), lerp(1.05, 1.3, k) * P);
    studio(t, '#e3fbe6', '#9ad9a6'); boden(1560, '#7cc38c');
    LEA({ x: 540, y: 1700, s: .95, t, atem, laune: 'lachen', braue: 'hoch', zu: .55 + .3 * Math.sin(t * 16), kipp: .08 * Math.sin(t * 16), sq: .08 * Math.sin(t * 16) });
    for (let j = 0; j < 6; j++) { const t0 = 73.4 + j * .35; const kk = A(t0); if (kk <= 0) continue; g.save(); g.translate([220, 860, 180, 900, 300, 780][j], [500, 560, 780, 820, 330, 330][j]); g.rotate((R(j) - .5) * .6); g.scale(kk, kk); text('hihi', 0, 0, 70, '#fff', OL, 14); g.restore(); }
    if (t > 75.4) schild('GROSSES MUNDWERK', 540, 1180, 62, '#ffe27a', OL, .03, A(75.45));
  } else if (i === 16) {                                      // Ein Satz – der Tisch explodiert
    const boom = Math.max(0, (t - 80.44) * .9);
    wack = t > 80.44 ? 30 * Math.exp(-(t - 80.44) * 3) : 0;
    kamera(540 + Math.sin(t * 50) * wack, 1280 + Math.cos(t * 43) * wack, (t < 80.44 ? lerp(1.12, 1.2, seg(t, 77.8, 80.4)) : 1.12) * P);
    wohnzimmer(t, { bx: 1000, geschenke: 0 });
    const sch = t > 80.44;
    const L = { t, atem, s: .62 };
    EDEL({ x: 120, y: 1600, ...L, laune: sch ? 'wow' : 'normal', braue: sch ? 'wow' : 'normal', zu: auto(t, 1) });
    FLO({ x: 300, y: 1600, ...L, laune: sch ? 'wow' : 'laecheln', braue: sch ? 'wow' : 'normal', zu: auto(t, 2) });
    LEA({ x: 500, y: 1600, ...L, laune: t > 77.9 && t < 80.4 ? 'reden' : 'grinsen', braue: 'hoch', zu: auto(t, 3), haende: { '1': [200, -700] } });
    LARA({ x: 690, y: 1600, ...L, laune: sch ? 'lachen' : 'laecheln', zu: auto(t, 4) });
    MAMA({ x: 880, y: 1600, ...L, laune: sch ? 'lachen' : 'laecheln', zu: auto(t, 5) });
    esstisch(t, 1400, boom);
    if (t > 77.9 && t < 80.4) sprech(500, 760, '…', A(78.0), 70, [-1, 1]);
    if (sch) { const kb = A(80.44); g.save(); g.translate(540, 900); g.scale(kb * 1.3, kb * 1.3); g.beginPath(); for (let j = 0; j < 24; j++) { const a = j / 24 * Math.PI * 2, rr = j % 2 ? 160 : 300; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); fs('#ffd45a', 9); text('BOOM!', 0, 0, 110, '#ff3b3b', OL, 18); g.restore(); flash = .8 * (1 - seg(t, 80.44, 80.8)); }
  } else if (i === 17) {                                      // Großtante Edel weist zurecht
    kamera(540, 1150, 1.05 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 1 });
    const schimpf = t > 83.6;
    LEA({ x: 760, y: 1740, s: lerp(.72, .6, smr(seg(t, 84.5, 85.2))), t, atem, laune: schimpf ? 'traurig' : 'grinsen', braue: schimpf ? 'traurig' : 'hoch', blick: -.6, zu: auto(t, 2) });
    EDEL({ x: 330, y: 1740, s: .8, t, atem, laune: schimpf ? 'reden' : 'normal', braue: 'boese', blick: .6, zu: auto(t, 1), haende: schimpf ? { '1': [190, -820 + 0], '-1': [-150, -560] } : null });
    if (schimpf) { const wf = Math.sin(t * 14) * 20; g.save(); g.translate(330 + 190 * .72 + wf, 1740 - 820 * .72 - 40); rrect(-10, -60, 20, 60, 10, HAUT, 5); g.restore(); }
    namensKarte(t, 83.96, 'GROSSTANTE EDEL', null, 540, 330, '#8a6aa0');
    if (schimpf) sprech(380, 700, 'LEA!!', A(84.6), 90, [-1, 1], '#d8283c');
  } else if (i === 18) {                                      // eine Woche vorher vorbereiten
    kamera(540, 1150, lerp(1.0, 1.08, k) * P);
    studio(t, '#eef0ff', '#b8bff0'); boden(1560, '#9aa3e0');
    kalender(820, 540, .62, 'DEZEMBER', 17, .05, '#4caf61');
    schild('noch 7 Tage', 820, 820, 46, '#fff', OL, -.03, A(88.9), true);
    LEA({ x: 380, y: 1720, s: .8, t, atem, laune: 'reden', braue: 'boese', blick: .5, blickY: .3, zu: auto(t, 4), haende: { '1': [210, -560] } });
    g.save(); g.translate(380 + 210 * .8 + 70, 1720 - 560 * .8 - 40); g.rotate(.08); rrect(-90, -130, 180, 240, 10, '#fffbe6', 6); text('PLAN', 0, -95, 30, OL, OL, 0, 900); for (let j = 0; j < 4; j++) { if (t > 87.4 + j * .5) { haken2(-60, -40 + j * 46, .35); linie([-30, -40 + j * 46], [60, -40 + j * 46], 5); } } g.restore();
    schild('TRAINING FÜR EDEL', 540, 300, 60, '#ffe27a', OL, -.03, A(86.7));
  } else if (i === 19) {                                      // Leas Geschenk für Paula?
    kamera(540, 1150, 1.08 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 2 });
    hund({ x: 300, y: 1730, s: .65, t, laune: 'normal', maul: .4, blick: .6 });
    LEA({ x: 760, y: 1720, s: .75, t, atem, laune: 'grinsen', braue: 'boese', blick: -.6, zu: auto(t, 2) });
    schild('?', 430, 1150, 120, '#fff', OL, .1, A(92.6), true);
    schild('LEAS GESCHENK FÜR PAULA', 540, 360, 56, '#ffe27a', OL, -.03, A(91.1));
  } else if (i === 20) {                                      // raus in den Garten …
    kamera(lerp(520, 640, k), 1180, 1.0 * P);
    garten(t);
    const geht = seg(t, 95.0, 96.6), zurueck = seg(t, 97.9, 98.9);
    const lx = t < 97.9 ? lerp(90, 760, geht) : lerp(760, 300, zurueck), versteckt = t > 96.6 && t < 97.9;
    const pile = t > 97.6;
    busch(830, 1600, 1.2, versteckt ? t - 96.6 : 0);
    if (pile) wurst(620, 1640, .9, t);
    if (!versteckt) LEA({ x: lx, y: 1650, s: .6, t, atem, laune: t > 97.9 ? 'grinsen' : 'normal', braue: t > 97.9 ? 'hoch' : 'normal', gehen: (geht > 0 && geht < 1) || (zurueck > 0 && zurueck < 1) ? t * 9 : null, spiegeln: t > 97.9, zu: auto(t, 3) });
    if (versteckt) { for (let j = 0; j < 3; j++) { g.globalAlpha = .9; text('…', 830 + j * 10, 1200 - j * 30, 60, '#fff', OL, 10); g.globalAlpha = 1; } }
    hund({ x: 150, y: 1780, s: .45, t, laune: t > 97.9 ? 'schock' : 'normal', zu: 0, blick: 1 });
    if (pile) schild('EINE WURST', 620, 1300, 60, '#ffe27a', OL, -.05, A(98.13), true);
    sn = .7;
  } else if (i === 21) {                                      // Frohe Weihnachten, Paula!
    kamera(540, 1150, lerp(1.1, 1.25, k) * P);
    garten(t);
    wurst(700, 1640, 1.1, t);
    hund({ x: 300, y: 1700, s: .9, t, laune: 'schock', maul: .7, blick: 1, ohr: .4 });
    namensKarte(t, 99.2, 'FROHE WEIHNACHTEN,', 'PAULA!', 540, 360, '#d8283c');
    sn = .8;
  } else if (i === 22) {                                      // Lara – Zwillingsschwester
    kamera(540, lerp(1220, 1150, k), lerp(1.12, 1.0, k) * P);
    wohnzimmer(t, { bx: 960, geschenke: 2 });
    const zw = smr(seg(t, 102.5, 103.2));
    if (zw > 0) LEA({ x: lerp(1300, 760, zw), y: 1720, s: .72, t, atem, laune: 'grinsen', blick: -.6, zu: auto(t, 4) });
    LARA({ x: lerp(540, 360, zw), y: 1720, s: .78, t, atem, laune: 'grinsen', braue: 'hoch', blick: zw * .6, zu: auto(t, 2), glanz: .4 });
    screen(); namensKarte(t, 101.4, 'LARA', 'Leas Zwillingsschwester', 540, 330, '#ff6fa6');
  } else if (i === 23) {                                      // 7 Monate vorher
    kamera(540, 1150, 1.05 * P);
    studio(t, '#e8ffd8', '#9fd67e'); boden(1560, '#7cbf5c');
    ell(880, 300, 90, 90, '#ffe27a', 7);
    kalender(760, 620, .7, 'MAI', 24, .06, '#5fa84a');
    LARA({ x: 330, y: 1720, s: .82, t, atem, laune: 'grinsen', braue: 'hoch', herzAugen: t > 105.3, blick: .6, haende: { '-1': [-190, -720 + 30 * Math.sin(t * 8)], '1': [190, -720 + 30 * Math.sin(t * 8 + 1)] }, hops: Math.abs(Math.sin(t * 6)) * 30 });
    schild('NOCH 7 MONATE BIS WEIHNACHTEN', 540, 1050, 44, '#fff', OL, -.03, A(105.4));
  } else if (i === 24) {                                      // spart – alles doppelt
    kamera(540, 1150, 1.05 * P);
    studio(t, '#fff0f6', '#f7b3cf'); boden(1560, '#e98fb4');
    sparschwein(300, 1450, .9, t);
    for (let j = 0; j < 6; j++) { const p = ((t - 108.1) * 1.4 + j / 6) % 1; if (t < 108.1) break; muenze(300 + Math.sin(j) * 30, 900 + p * 420, 1, t * 4 + j); }
    const dop = Math.floor(seg(t, 109.6, 112.3) * 4.99);
    for (let j = 0; j < dop; j++) for (const d of [0, 1]) paket(620 + d * 220, 1540 - j * 150, .75 * A(109.6 + j * .55 + d * .15), j + d * 2);
    if (t > 111.3) schild('ALLES DOPPELT', 760, 520, 64, '#ffe27a', OL, .05, A(111.33));
    schild('SPAREN', 300, 760, 60, '#fff', OL, -.05, A(108.1), true);
  } else if (i === 25) {                                      // Mama wünscht sich eine Kette
    kamera(540, 1150, 1.08 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 1 });
    MAMA({ x: 420, y: 1720, s: .8, t, atem, laune: 'laecheln', braue: 'hoch', blick: .5, blickY: -.5, zu: auto(t, 2) });
    blase(760, 700, 360, 300, [[-180, 210, 26], [-230, 270, 16]], () => { kette(0, 10, 1.1, Math.sin(t * 2) * .1); glitzer(0, 0, t, 6, 120); }, A(113.6));
  } else if (i === 26) {                                      // bestellt aus Versehen fünfmal
    kamera(540, 1050, 1.0 * P);
    studio(t, '#eaf3ff', '#a9c8f2');
    const tap = Math.min(5, Math.floor(seg(t, 115.0, 116.6) * 5.99));
    g.save(); g.translate(540, 980); g.rotate(-.04);
    rrect(-270, -500, 540, 1000, 70, '#1f2230', 10); rrect(-240, -460, 480, 920, 46, '#fff', 0);
    kette(0, -230, 1.2); text('Silberkette ♥', 0, -60, 40, OL, OL, 0, 900);
    text('Menge:', -60, 60, 46, OL, OL, 0, 800); schild(String(Math.max(1, tap)), 120, 60, 60, tap >= 5 ? '#ff6f9f' : '#eee', tap >= 5 ? '#fff' : OL, 0, 1 + .3 * (1 - smr(clamp((t - 115 - tap * .27) * 5))), true);
    rrect(-200, 180, 400, 110, 55, '#ff3b5c', 6); text('BESTELLEN', 0, 235, 46, '#fff', OL, 0, 900);
    for (let j = 0; j < tap; j++) text('✓ bestellt', -150 + (j % 2) * 200, 340 + Math.floor(j / 2) * 46, 32, '#2f9e5a', OL, 0, 900);
    g.restore();
    const fy = 980 + 235 + Math.abs(Math.sin(t * 14)) * 40; ell(560, fy + 40, 46, 46, HAUT, 7); rrect(542, fy + 40, 36, 120, 18, HAUT, 7);
    schild('5×', 860, 320, 110, '#ff6f9f', '#fff', .1, A(116.37));
  } else if (i === 27) {                                      // packt sie fünfmal ein
    kamera(540, 1150, 1.05 * P);
    wohnzimmer(t, { baum: false });
    LARA({ x: 300, y: 1760, s: .75, t, atem, laune: 'grinsen', braue: 'hoch', blick: .7, zu: auto(t, 1), haende: { '1': [220, -560 + 30 * Math.sin(t * 12)] } });
    const ts5 = [117.09, 117.5, 117.85, 118.15, 118.45];
    ts5.forEach((t0, j) => paket(560 + (j % 3) * 170 + (j >= 3 ? 85 : 0), 1700 - (j >= 3 ? 170 : 0), .9 * A(t0), j));
    schild('5× EINGEPACKT', 540, 360, 70, '#ffe27a', OL, -.03, A(117.1));
  } else if (i === 28) {                                      // merkt es erst an Heiligabend
    kamera(540, 1150, lerp(1.05, 1.2, k) * P);
    wohnzimmer(t, { bx: 960, geschenke: 0 });
    for (let j = 0; j < 5; j++) kette(560 + (j % 3) * 160 - 80, 1300 + Math.floor(j / 3) * 180, .7 * A(119.4 + j * .12), Math.sin(t * 2 + j) * .2);
    LARA({ x: 300, y: 1760, s: .78, t, atem, laune: t > 119.4 ? 'wow' : 'laecheln', braue: t > 119.4 ? 'wow' : 'normal', blick: .7, zu: auto(t, 2) });
    schild('HEILIGABEND: OH!', 540, 360, 68, '#ff6f9f', '#fff', -.03, A(120.35));
  } else if (i === 29) {                                      // dumm wie Brot, aber mit Herz
    kamera(540, 1150, 1.05 * P);
    studio(t, '#fff1e6', '#f5c6a8'); boden(1560, '#e9a88a');
    LARA({ x: 540, y: 1720, s: .9, t, atem, laune: t > 123.8 ? 'grinsen' : 'laecheln', braue: 'hoch', blickY: -.4, zu: auto(t, 3), kipp: -.08 });
    const b = A(123.05) * (1 - seg(t, 123.8, 124.1));
    if (b > 0) { g.save(); g.translate(540, 560); g.scale(b, b); brot(0, 0, 1.1); g.restore(); schild('DUMM WIE BROT', 540, 340, 66, '#fff', OL, -.03, b); }
    if (t > 123.85) { const hz = A(123.9) * (1 + .06 * Math.sin(t * 8)); herz(540, 560, 3.2 * hz, '#ff4d7d'); glitzer(540, 520, t, 10, 260); schild('ABER MIT GANZ VIEL HERZ', 540, 300, 54, '#ffe27a', OL, -.03, A(124.0)); }
  } else if (i === 30) {                                      // Lea + Lara = Team
    kamera(540, 1150, lerp(1.0, 1.08, k) * P);
    wohnzimmer(t, { bx: 1000, geschenke: 2 });
    LEA({ x: 330, y: 1720, s: .75, t, atem, laune: 'grinsen', braue: 'hoch', zu: auto(t, 1), haende: { '1': [210, -760] } });
    LARA({ x: 750, y: 1720, s: .75, t, atem, laune: 'grinsen', braue: 'hoch', zu: auto(t, 2), haende: { '-1': [-210, -760] } });
    stern(540, 950, 70 * A(127.9), '#ffd45a');
    schild('TEAM', 540, 380, 110, '#ff6f9f', '#fff', -.04, A(127.75));
  } else if (i === 31) {                                      // ein Blick reicht – lachen bis eine umfällt
    kamera(540, 1150, 1.05 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 2 });
    const lach = t > 129.6, fall = smr(seg(t, 131.3, 131.9));
    LEA({ x: 330, y: 1720, s: .75, t, atem, laune: lach ? 'lachen' : 'normal', blick: .9, braue: 'hoch', zu: lach ? .6 : 0, kipp: lach ? .1 * Math.sin(t * 15) : 0 });
    g.save(); g.translate(750, 1720); g.rotate(fall * 1.45); g.translate(-750, -1720);
    LARA({ x: 750, y: 1720, s: .75, t, atem, laune: lach ? 'lachen' : 'normal', blick: -.9, braue: 'hoch', zu: lach ? .6 : 0, kipp: lach ? -.1 * Math.sin(t * 15) : 0, keinSchatten: fall > .1 });
    g.restore();
    if (t > 128.9 && t < 129.7) { for (const sd of [-1, 1]) linie([540 + sd * 60, 1100], [540 + sd * 10, 1100], 8, '#fff'); schild('BLICK', 540, 1000, 60, '#fff', OL, 0, A(128.9), true); }
    for (let j = 0; j < 4; j++) haha(t, [200, 880, 300, 800][j], [600, 640, 860, 900][j], 1, (R(j) - .5) * .5, lach ? A(129.8 + j * .25) : 0);
    if (fall > .9) { schild('UMGEFALLEN', 860, 1200, 50, '#fff', OL, .1, A(131.9), true); sterne2(1100, 1600, t); }
  } else if (i === 32) {                                      // … bis die eine die andere kaputt gehauen hat
    wack = 10; kamera(540 + Math.sin(t * 37) * wack, 1150 + Math.cos(t * 31) * wack, 1.05 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 2 });
    wolke(540, 1400, 1.0, t);
    for (let j = 0; j < 6; j++) { const a = t * 6 + j * 1.05; g.save(); g.translate(540 + Math.cos(a) * 260, 1400 + Math.sin(a) * 170); g.rotate(a); rrect(-60, -16, 120, 32, 16, j % 2 ? '#f8f5ef' : '#f6a8cb', 6); ell(66, 0, 22, 22, HAUT, 6); g.restore(); }
    for (let j = 0; j < 4; j++) schild(['POW!', 'BAM!', 'ZACK!', 'AUA!'][j], [220, 860, 260, 840][j], [900, 960, 1750, 1720][j], 64, ['#ffe27a', '#ff6f9f', '#7ee0ff', '#fff'][j], OL, (R(j) - .5) * .5, A(132.4 + j * .45));
    for (let j = 0; j < 3; j++) stern(400 + j * 140 + Math.sin(t * 9 + j) * 30, 1100 + Math.cos(t * 7 + j) * 30, 30, '#ffd45a');
  } else if (i === 33) {                                      // Böse meinen sie es nie
    kamera(540, 1150, lerp(1.05, 1.15, k) * P);
    wohnzimmer(t, { bx: 1000, geschenke: 2 });
    LEA({ x: 420, y: 1720, s: .75, t, atem, laune: 'grinsen', braue: 'hoch', zu: .7, kipp: .12, haende: { '1': [260, -620] } });
    LARA({ x: 660, y: 1720, s: .75, t, atem, laune: 'grinsen', braue: 'hoch', zu: .7, kipp: -.12, haende: { '-1': [-260, -620] } });
    g.save(); g.translate(560, 1090); rrect(-40, -20, 80, 40, 20, '#fff', 5); g.restore();   // Pflaster
    for (let j = 0; j < 6; j++) { const p = ((t - ts) * .6 + j / 6) % 1; g.globalAlpha = 1 - p; herz(300 + j * 100, 950 - p * 350, .6, '#ff5a8c'); g.globalAlpha = 1; }
    schild('NIE BÖSE GEMEINT', 540, 360, 66, '#fff', OL, -.03, A(135.2));
  } else if (i === 34) {                                      // Mina – zehn Adventskalender
    kamera(540, lerp(1200, 1150, k), 1.05 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 1 });
    if (t > 139.5) for (let j = 0; j < 10; j++) { const kk = A(139.55 + j * .1); if (kk <= 0) continue; g.save(); g.translate(170 + (j % 5) * 185, 560 + Math.floor(j / 5) * 250); g.scale(kk * .9, kk * .9); g.rotate((R(j) - .5) * .2); rrect(-80, -110, 160, 220, 10, PFARBEN[j % 6][0], 6); for (let q = 0; q < 9; q++) rrect(-62 + (q % 3) * 44, -90 + Math.floor(q / 3) * 60, 36, 48, 4, PFARBEN[j % 6][1], 3); g.restore(); }
    MINA({ x: 540, y: 1760, s: .95, t, atem, laune: 'grinsen', braue: 'hoch', zu: auto(t, 2), haende: { '-1': [-190, -720 + 30 * Math.sin(t * 8)], '1': [190, -720 + 30 * Math.sin(t * 8 + 1)] } });
    screen(); if (t < 139.5) namensKarte(t, 137.4, 'MINA', '6 Jahre', 540, 330, '#ffb6d2'); else schild('10 ADVENTSKALENDER', 540, 300, 62, '#ffe27a', OL, -.03, A(139.55));
  } else if (i === 35) {                                      // 24 Tage Bescherung – merkt man nicht
    kamera(540, 1150, 1.05 * P);
    studio(t, '#fff0f8', '#f7b6d8'); boden(1560, '#ec9ac2');
    const n = Math.floor(lerp(1, 24, smr(seg(t, 141.3, 143.4))));
    g.save(); g.translate(540, 620); ell(0, 0, 220, 220, '#d8283c', 9); text(String(n), 0, -10, 200, '#fff', OL, 20); text('TAGE', 0, 120, 50, '#fff', OL, 8); g.restore();
    schild('BESCHERUNG', 540, 950, 62, '#ffe27a', OL, .03, A(143.6));
    MINA({ x: 540, y: 1760, s: .8, t, atem, laune: t > 144.4 ? 'wow' : 'grinsen', braue: 'hoch', zu: auto(t, 1) });
  } else if (i === 36) {                                      // packt jedes Geschenk aus, als wäre es ihr erstes
    kamera(540, lerp(1150, 1100, k), lerp(1.05, 1.2, k) * P);
    wohnzimmer(t, { bx: 1000, geschenke: 2 });
    const auf = seg(t, 147.6, 148.2);
    MINA({ x: 380, y: 1760, s: .95, t, atem, laune: 'wow', braue: 'wow', blick: .6, zu: 0, hops: auf > 0 ? Math.abs(Math.sin(t * 9)) * 50 : 0, haende: { '-1': [-200, -680], '1': [230, -680] } });
    paket(720, 1720, 1.1, 5, { deckel: auf });
    if (auf > .5) { glitzer(720, 1450, t, 12, 260); for (let j = 0; j < 14; j++) { const p = seg(t, 147.8 + R(j) * .3, 149.5); if (p <= 0 || p >= 1) continue; g.save(); g.translate(720 + (R(j + 5) - .5) * 800 * p, 1550 - Math.sin(p * Math.PI) * 600); g.rotate(p * 9 + j); g.fillStyle = PFARBEN[5][0]; g.fillRect(-30, -20, 60, 40); g.restore(); } }
    schild('WOOOW!', 540, 400, 110, '#ffe27a', OL, -.05, A(148.2)); if (t > 149.6) schild('ihr allererstes!', 540, 600, 54, '#fff', OL, .04, A(149.7));
  } else if (i === 37) {                                      // spielt – beachtet niemanden, nicht mal Paula
    kamera(540, 1150, 1.05 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 0 });
    g.save(); g.globalAlpha = .55; LEA({ x: 160, y: 1560, s: .5, t, laune: 'normal', haende: { '1': [170, -760 + 30 * Math.sin(t * 8)] } }); MAMA({ x: 920, y: 1560, s: .5, t, laune: 'normal', haende: { '-1': [-170, -760 + 30 * Math.sin(t * 8)] } }); g.restore();
    MINA({ x: 540, y: 1760, s: .9, t, atem, laune: 'grinsen', blick: .3, blickY: .6, zu: auto(t, 2), haende: { '-1': [-120, -330], '1': [140, -330] } });
    g.save(); g.translate(540 + 10, 1760 - 300 * .648); g.rotate(Math.sin(t * 4) * .2); g.scale(.7, .7); rrect(-50, -80, 100, 140, 30, '#ffd1e3', 6); ell(0, -100, 40, 40, HAUT, 6); ell(0, -130, 46, 22, '#f1cf72', 5); g.restore();
    if (t > 152.9) schild('PSST, SIE SPIELT', 540, 380, 60, '#fff', OL, -.03, A(153.2));
    if (t > 154.7) { hund({ x: 230, y: 1800, s: .5, t, laune: 'traurig', maul: 0, blick: 1, wedeln: 2 }); schild('nicht mal Paula', 300, 1250, 44, '#c9c9d6', OL, .05, A(154.75)); }
  } else if (i === 38) {                                      // nimmt Paula den Knochen weg und kaut selbst
    kamera(540, 1150, lerp(1.05, 1.15, k) * P);
    wohnzimmer(t, { bx: 1000, geschenke: 0 });
    const weg = smr(seg(t, 156.6, 157.2));
    const hk = hund({ x: 260, y: 1760, s: .65, t, laune: weg > .5 ? 'schock' : 'normal', maul: weg > .5 ? .8 : .25, blick: 1 });
    const m = MINA({ x: 760, y: 1760, s: .9, t, atem, laune: weg > .9 ? 'kauen' : 'grinsen', braue: 'hoch', blick: -.8, zu: auto(t, 1), haende: { '-1': weg < .9 ? [lerp(-340, -60, weg), lerp(-300, -540, weg)] : [-40, -500] } });
    const kx = weg < 1 ? lerp(hk.maul[0] - 30, m.hand(-1)[0], weg) : m.hand(-1)[0], ky = weg < 1 ? lerp(hk.maul[1] + 10, m.hand(-1)[1], weg) : m.hand(-1)[1];
    knochen(kx, ky, .5, -.5 + Math.sin(t * 10) * .1 * (weg > .9 ? 1 : 0));
    if (weg > .9) { schild('KAU KAU', 860, 800, 56, '#ffe27a', OL, .08, A(157.6), true); }
  } else if (i === 39) {                                      // Flo – einziger Mann im Haus
    kamera(540, lerp(1220, 1150, k), 1.05 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 1 });
    const fr = smr(seg(t, 162.2, 162.9));
    if (fr > 0) { const L = { t, atem, laune: 'lachen', s: .55 }; LEA({ x: lerp(-200, 140, fr), y: 1700, ...L }); LARA({ x: lerp(-300, 290, fr), y: 1640, ...L }); MAMA({ x: lerp(1300, 800, fr), y: 1640, ...L }); MINA({ x: lerp(1400, 950, fr), y: 1760, ...L }); }
    FLO({ x: 540, y: 1740, s: .85, t, atem, laune: fr > .5 ? 'gezwungen' : 'laecheln', braue: fr > .5 ? 'traurig' : 'normal', zu: auto(t, 2), schweiss: fr > .5 ? t : 0 });
    screen(); namensKarte(t, 160.9, 'FLO', 'der einzige Mann im Haus', 540, 330, '#4a8fd6');
  } else if (i === 40) {                                      // zählt die Minuten – nein, die Sekunden
    kamera(540, 1150, 1.05 * P * punch(t, 165.6));
    studio(t, '#eaf1ff', '#9fb6e8'); boden(1560, '#8aa2d6');
    const sek = t > 165.6;
    g.save(); g.translate(540, 600); rrect(-360, -150, 720, 300, 40, '#1f2230', 10);
    const rest = Math.max(0, 6 * 3600 - (t - 164) * (sek ? 60 : 4));
    const hh = Math.floor(rest / 3600), mm = Math.floor(rest / 60) % 60, ss = Math.floor(rest) % 60;
    text(`${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, 0, 0, 140, '#ff5a5a', OL, 0, 900); g.restore();
    schild(sek ? 'NEIN – SEKUNDEN!' : 'MINUTEN …', 540, 900, 62, sek ? '#ff6f9f' : '#fff', sek ? '#fff' : OL, -.03, sek ? A(165.65) : A(164.3));
    FLO({ x: 540, y: 1760, s: .8, t, atem, laune: 'gezwungen', braue: 'traurig', blickY: -.6, zu: auto(t, 3), schweiss: t * 1.5 });
  } else if (i === 41) {                                      // ganzer Tag Frauengelächter
    kamera(540, 1150, lerp(1.0, 1.12, k) * P);
    wohnzimmer(t, { bx: 1000, geschenke: 1 });
    const L = { t, atem, laune: 'lachen', s: .55, zu: .5 };
    LEA({ x: 140, y: 1640, ...L, kipp: .1 * Math.sin(t * 14) }); LARA({ x: 330, y: 1600, ...L, kipp: -.1 * Math.sin(t * 14) }); MAMA({ x: 760, y: 1600, ...L }); EDEL({ x: 950, y: 1640, ...L, laune: 'laecheln' }); MINA({ x: 900, y: 1780, ...L });
    FLO({ x: 540, y: 1760, s: .72, t, atem, laune: 'gezwungen', braue: 'traurig', zu: auto(t, 4), schweiss: t });
    for (let j = 0; j < 8; j++) haha(t, 140 + (j % 4) * 270, 550 + Math.floor(j / 4) * 230 + (j % 2) * 50, .9, (R(j) - .5) * .5, A(167.6 + j * .18));
  } else if (i === 42) {                                      // bleibt stark
    kamera(540, lerp(1150, 1080, k), lerp(1.05, 1.25, k) * P);
    studio(t, '#eaf1ff', '#9fb6e8'); boden(1560, '#8aa2d6');
    FLO({ x: 540, y: 1740, s: .95, t, atem, laune: 'gezwungen', braue: 'boese', zu: auto(t, 2), schweiss: t * 2, haende: { '1': [230, -780] } });
    g.save(); g.translate(540 + 230 * .95, 1740 - 780 * .95 - 30); rrect(-12, -70, 24, 70, 12, HAUT, 5); g.restore();
    schild('STARK BLEIBEN', 540, 380, 78, '#ffe27a', OL, -.04, A(170.5)); if (t > 172.4) schild('alles gut…', 540, 560, 48, '#fff', OL, .03, A(172.45));
  } else if (i === 43) {                                      // Geschenke + Essen = endlich Ruhe
    kamera(540, 1280, 1.15 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 0 });
    const essen = t > 175.5, ruhe = t > 176.8;
    const L = { t, atem, s: .62 };
    LEA({ x: 140, y: 1600, ...L, laune: essen ? 'kauen' : 'lachen', zu: ruhe ? .4 : auto(t, 1) });
    LARA({ x: 320, y: 1600, ...L, laune: essen ? 'kauen' : 'lachen', zu: ruhe ? .4 : auto(t, 2) });
    FLO({ x: 540, y: 1600, ...L, laune: essen ? (ruhe ? 'laecheln' : 'kauen') : 'grinsen', braue: 'hoch', zu: ruhe ? .85 : auto(t, 3), glanz: ruhe ? .5 : 0 });
    MAMA({ x: 760, y: 1600, ...L, laune: essen ? 'kauen' : 'reden', zu: auto(t, 4) });
    MINA({ x: 940, y: 1640, ...L, laune: essen ? 'kauen' : 'wow', zu: auto(t, 5) });
    esstisch(t, 1400, 0);
    if (!essen) paket(540, 1360, .6 * A(174.0), 1);
    if (ruhe) { schild('ENDLICH RUHE', 540, 380, 78, '#fff', OL, -.03, A(177.0)); for (let j = 0; j < 3; j++) { const p = ((t - 177) * .6 + j / 3) % 1; g.globalAlpha = 1 - p; text('z', 620 + j * 30 + p * 60, 980 - p * 200, 50 + j * 10, '#fff', OL, 8); g.globalAlpha = 1; } }
    else if (essen) schild('MMH, ESSEN', 540, 380, 70, '#ffe27a', OL, -.03, A(175.8));
  } else if (i === 44) {                                      // vermisst er den restlichen Abend
    wack = 6; kamera(540 + Math.sin(t * 37) * wack, 1150, 1.05 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 3 });
    const L = { t, atem, laune: 'lachen', s: .55 };
    LEA({ x: 160, y: 1640, ...L, kipp: .1 * Math.sin(t * 14) }); LARA({ x: 340, y: 1600, ...L, kipp: -.1 * Math.sin(t * 14) }); MAMA({ x: 760, y: 1600, ...L, laune: 'reden' }); MINA({ x: 940, y: 1760, ...L, hops: Math.abs(Math.sin(t * 8)) * 50 });
    hund({ x: 220, y: 1830, s: .38, t, gehen: t * 14, maul: .6 });
    FLO({ x: 540, y: 1760, s: .75, t, atem, laune: 'traurig', braue: 'traurig', blickY: -.5, zu: auto(t, 3) });
    for (let j = 0; j < 4; j++) haha(t, [180, 900, 260, 820][j], [600, 640, 860, 900][j], .8, (R(j) - .5) * .5, A(179.6 + j * .2));
    schild('VORBEI MIT DER RUHE', 540, 380, 62, '#fff', OL, -.03, A(180.2));
  } else if (i === 45) {                                      // Fazit 1: Lea & Lara gehen gerne in den Garten
    kamera(540, 1180, lerp(1.0, 1.06, k) * P);
    garten(t);
    LEA({ x: 560, y: 1660, s: .6, t, atem, laune: 'grinsen', braue: 'hoch', blick: .5, zu: auto(t, 1) });
    LARA({ x: 800, y: 1660, s: .6, t, atem, laune: 'grinsen', braue: 'hoch', blick: -.5, zu: auto(t, 2) });
    busch(1000, 1620, .9, 0);
    schild('EINS STEHT FEST:', 540, 300, 70, '#fff', OL, -.03, A(182.6));
    schild('✔ LEA & LARA LIEBEN DEN GARTEN', 540, 480, 44, '#ffe27a', OL, .02, A(184.0));
    sn = .6;
  } else if (i === 46) {                                      // Fazit 2: Mina isst gerne Hundeknochen
    kamera(540, 1150, 1.08 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 1 });
    const m = MINA({ x: 600, y: 1760, s: .95, t, atem, laune: 'kauen', braue: 'hoch', zu: auto(t, 2), haende: { '-1': [-40, -500] } });
    knochen(m.hand(-1)[0], m.hand(-1)[1], .5, -.5 + Math.sin(t * 10) * .1);
    hund({ x: 220, y: 1800, s: .5, t, laune: 'traurig', blick: 1 });
    schild('✔ MINA: HUNDEKNOCHEN-FAN', 540, 400, 52, '#ffe27a', OL, .02, A(186.85));
  } else if (i === 47) {                                      // Fazit 3: Flo ist 100 % eine von uns Mädels
    kamera(540, 1150, lerp(1.05, 1.15, k) * P);
    studio(t, '#ffe3ee', '#f59bbf'); boden(1560, '#ee86b0');
    const L = { t, atem, laune: 'lachen', s: .5 };
    LEA({ x: 150, y: 1660, ...L }); LARA({ x: 930, y: 1660, ...L });
    FLO({ x: 540, y: 1740, s: .9, t, atem, laune: 'grinsen', braue: 'hoch', zu: auto(t, 1), schleife: t > 189.4, glanz: .3, haende: { '-1': [-210, -720 + 20 * Math.sin(t * 8)], '1': [210, -720 + 20 * Math.sin(t * 8 + 1)] } });
    glitzer(540, 900, t, 10, 380, '#ffd6ea');
    const st = A(190.1); if (st > 0) { g.save(); g.translate(540, 420); g.rotate(-.12); g.scale(st * (1 + 1.5 * (1 - seg(t, 190.1, 190.35))), st * (1 + 1.5 * (1 - seg(t, 190.1, 190.35)))); rrect(-330, -90, 660, 180, 20, null, 12); g.strokeStyle = '#d8283c'; g.lineWidth = 12; g.stroke(); text('100% MÄDEL', 0, 4, 96, '#d8283c', OL, 0, 900); g.restore(); }
  } else if (i === 48) {                                      // Fazit 4: Mama erzählt zum 10. Mal, wen sie getroffen hat
    kamera(540, 1180, 1.05 * P);
    wohnzimmer(t, { bx: 1000, geschenke: 2 });
    MAMA({ x: 330, y: 1720, s: .75, t, atem, laune: 'reden', braue: 'hoch', blick: .6, zu: auto(t, 1), haende: { '1': [200, -700 + 40 * Math.sin(t * 7)] } });
    const z = smr(seg(t, 194, 196.5));
    FLO({ x: 800, y: 1720, s: .66, t, atem, laune: 'normal', braue: 'traurig', blick: -.6, zu: .3 + .6 * z, kipp: -.1 * z });
    blase(400, 640, 420, 300, [[-40, 200, 22], [-80, 250, 13]], () => { rrect(-160, -60, 120, 140, 10, '#f5d7a0', 6); g.save(); g.translate(80, 10); pfad([[-60,-40],[60,-40],[45,30],[-45,30]]); fs('#cfd6e6', 6); ell(-30, 50, 12, 12, OL, 0); ell(30, 50, 12, 12, OL, 0); g.restore(); text('„…und dann treff ich…“', 0, -110, 26, OL, OL, 0, 800); }, A(193.3));
    schild('10. MAL', 800, 980, 74, '#ff6f9f', '#fff', .06, A(194.95), true);
    if (z > .7) { for (let j = 0; j < 3; j++) { const p = ((t - 196) * .6 + j / 3) % 1; g.globalAlpha = 1 - p; text('z', 860 + j * 30 + p * 60, 1150 - p * 200, 50 + j * 10, '#fff', OL, 8); g.globalAlpha = 1; } }
  } else if (i === 49) {                                      // Chaotisch? Ja. Laut? Sehr.
    wack = 8; kamera(540 + Math.sin(t * 41) * wack, 1150, 1.05 * P);
    wohnzimmer(t, { bx: 900, geschenke: 5 });
    const L = { t, atem, laune: 'lachen', s: .55 };
    LEA({ x: 180, y: 1640, ...L, kipp: .1 * Math.sin(t * 14) }); LARA({ x: 380, y: 1640, ...L, kipp: -.1 * Math.sin(t * 14) }); MAMA({ x: 760, y: 1620, ...L, laune: 'reden' }); FLO({ x: 950, y: 1640, ...L, laune: 'gezwungen' }); MINA({ x: 560, y: 1760, ...L, hops: Math.abs(Math.sin(t * 8)) * 50 });
    hund({ x: 250 + ((t - ts) * 300) % 700, y: 1840, s: .36, t, gehen: t * 14, maul: .6 });
    schild('CHAOTISCH?', 360, 420, 72, '#fff', OL, -.06, A(199.05)); schild('JA.', 800, 520, 80, '#ffe27a', OL, .08, A(200.16));
    schild('LAUT?', 330, 700, 72, '#fff', OL, -.04, A(200.65)); schild('SEHR.', 790, 800, 80, '#ff6f9f', '#fff', .06, A(201.48));
  } else {                                                    // Finale: alle vor dem Baum – Frohe Weihnachten!
    kamera(540, lerp(1150, 1080, k), lerp(1.12, 1.0, smr(seg(t, 202, 206))) * P);
    wohnzimmer(t, { bx: 540, geschenke: 8, bs: 1.0 });
    const zus = { laune: 'grinsen', atem, t };
    EDEL({ x: 110, y: 1640, s: .5, ...zus, zu: auto(t, 1) });
    FLO({ x: 290, y: 1650, s: .56, ...zus, zu: auto(t, 2), haende: { '1': [200, -640] } });
    LEA({ x: 460, y: 1680, s: .56, ...zus, zu: auto(t, 3), haende: { '1': [200, -640], '-1': [-200, -640] } });
    LARA({ x: 640, y: 1680, s: .56, ...zus, zu: auto(t, 4), haende: { '-1': [-200, -640], '1': [200, -640] } });
    MAMA({ x: 830, y: 1650, s: .58, ...zus, zu: auto(t, 5), haende: { '-1': [-200, -640] } });
    MINA({ x: 990, y: 1760, s: .55, ...zus, zu: auto(t, 6), haende: { '-1': [-170, -760 + 30 * Math.sin(t * 8)] } });
    hund({ x: 520, y: 1850, s: .42, t, maul: .5, muetze: true });
    for (let j = 0; j < 6; j++) { const p = ((t - ts) * .4 + j / 6) % 1; g.globalAlpha = (1 - p) * .9; herz(150 + j * 160, 1100 - p * 400, .55, '#ff5a8c'); g.globalAlpha = 1; }
    screen();
    if (t > 204.4) schild('weil wir alle zusammen sind', 540, 560, 50, '#fff', OL, .02, A(204.5) * (1 - seg(t, 205.8, 206)));
    if (t > 205.9) { namensKarte(t, 205.96, 'FROHE', null, 540, 330, '#d8283c'); namensKarte(t, 206.5, 'WEIHNACHTEN', 'ihr Lieben! ♥', 540, 540, '#2f7d4f'); }
    if (t > 207.2) for (let j = 0; j < 30; j++) { const d = ((t - 207.2) * .5 + R(j)) % 1; g.save(); g.translate(R(j + 1) * 1080, 100 + d * 1700); g.rotate(t * 3 + j); g.fillStyle = ['#ffd45a', '#ff6b6b', '#7ee0a1', '#79b8ff', '#ff9ad5'][j % 5]; g.fillRect(-10, -6, 20, 12); g.restore(); }
    sn = 1;
  }

  if (sn) schnee(t, 50, .7 * sn);
  screen();
  if (flash) { g.fillStyle = `rgba(255,255,255,${flash})`; g.fillRect(0, 0, W, H); }
  const vg = g.createRadialGradient(540, 940, 520, 540, 960, 1300); vg.addColorStop(0, 'rgba(20,5,15,0)'); vg.addColorStop(1, 'rgba(20,5,15,.3)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  untertitel(t);
  g.fillStyle = `rgba(0,0,0,${seg(t, ENDE - .8, ENDE)})`; g.fillRect(0, 0, W, H);
};
function haken2(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 50, 50, '#3dbb6a', 7); g.beginPath(); g.moveTo(-24, 0); g.lineTo(-8, 18); g.lineTo(26, -26); g.lineWidth = 12; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.stroke(); g.restore(); }
function sterne2(x, y, t) { for (let j = 0; j < 4; j++) { const a = t * 5 + j * Math.PI / 2; stern(x + Math.cos(a) * 90, y - 200 + Math.sin(a) * 30, 22, '#ffd45a'); } }

// ---------- Untertitel ----------
const BETONT = /weihnacht|paula|mama|lea|lara|mina|flo|edel|grinch|teuer|zehnten|wurst|fünfmal|brot|herz|team|knochen|sekunden|ruhe|mädels|chaotisch|laut|lieben|explodiert|zähnen/i;
const UT_Y = 1770;
function untertitel(t) {
  let akt = null;
  for (const w of WORTE) if (t >= w.s - .03 && t < w.bis) akt = w;
  if (!akt) return;
  const k = clamp((t - akt.s + .03) / .14), sc = k < 1 ? lerp(.72, 1.1, sm(k)) : 1 + .1 * Math.max(0, 1 - (t - akt.s - .11) / .08);
  g.save(); g.translate(540, UT_Y); g.scale(sc, sc);
  let size = 100; g.font = `900 ${size}px Inter`; while (g.measureText(akt.txt).width > 960 && size > 50) { size -= 4; g.font = `900 ${size}px Inter`; }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 8;
  g.lineWidth = 20; g.strokeStyle = '#111'; g.lineJoin = 'round'; g.strokeText(akt.txt, 0, 0);
  g.shadowColor = 'transparent'; g.fillStyle = BETONT.test(akt.txt) ? '#ffb02e' : '#fff'; g.fillText(akt.txt, 0, 0);
  g.restore();
}

(async () => {
  const roh = await (await fetch('woerter.json')).json();
  const FIX = { 'Ternenbaum,': 'Tannenbaum', 'Zwilling': 'Zwillingsschwester', '-Schwester.': '', 'wenn@196.21': 'wen', '100': '100%', '%': '' };
  const alle = [];
  roh.forEach(([w, s, e], idx) => {
    let txt = FIX[w + '@' + s.toFixed(2)] ?? FIX[w] ?? w;
    if (txt === '') { if (alle.length) { alle[alle.length - 1].e = e; alle[alle.length - 1].ende = /[.?!]$/.test(w); } return; }
    const ende = /[.?!]$/.test(w) ? e : null;
    alle.push({ s, e, txt: txt.replace(/[,.?:!"“”]/g, ''), ende });
  });
  for (let i = 0; i < alle.length; i++) {
    let w = { ...alle[i] };
    while (i + 1 < alle.length && w.txt.length <= 4 && alle[i + 1].txt.length <= 6 && !w.ende && alle[i + 1].s - w.s < .45) { i++; w.txt += ' ' + alle[i].txt; w.e = alle[i].e; w.ende = alle[i].ende; }
    WORTE.push(w);
  }
  WORTE.forEach((w, i) => { const n = WORTE[i + 1]; w.bis = w.ende ? w.e + .25 : n ? n.s - .03 : w.e + .3; if (n && w.bis > n.s - .03) w.bis = n.s - .03; });
  await document.fonts.load('900 104px Inter'); await document.fonts.load('900 30px Inter');
  window.ready = true;
})();
