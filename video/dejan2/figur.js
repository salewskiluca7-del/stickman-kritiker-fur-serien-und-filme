// 2D-Cartoon-Figuren (eigene Designs) für "Der König und das Gift".
// Auf Canvas gezeichnet, als Billboard in die 3D-Welt gesetzt.
export const OL = '#1b1720';
const K = 1.5;
export const CW = 640 * K, CH = 1024 * K;

function ln(g, pts, w, col = OL) { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function el(g, x, y, rx, ry, fill, lw = 7, r = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), r, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.stroke(); } }
function fs(g, fill, lw = 8) { if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }

const TYP = {
  caesar: { hemd: '#f7f3e8', aermel: '#f7f3e8', hose: null, schuh: '#8a5a2b', sandale: true },
  begleiter: { hemd: '#d8c49a', aermel: '#d8c49a', schuh: '#7a4e28', sandale: true },
  pirat: { hemd: '#3f6fa8', aermel: '#f1ebe0', schuh: '#4a3426' },
  kapitaen: { hemd: '#7a2f2a', aermel: '#7a2f2a', schuh: '#2e2018' },
  soldat: { hemd: '#b3332b', aermel: '#b3332b', schuh: '#6b4423', sandale: true },
  koenig: { hemd: '#5e2a72', aermel: '#5e2a72', schuh: '#8a5a2b', sandale: true },
  prinz: { hemd: '#2f5a8a', aermel: '#2f5a8a', schuh: '#8a5a2b', sandale: true },
  vater: { hemd: '#8a2a3a', aermel: '#8a2a3a', schuh: '#8a5a2b', sandale: true },
  hoefling: { hemd: '#c9a26a', aermel: '#c9a26a', schuh: '#7a4e28', sandale: true },
  diener: { hemd: '#e3d6b8', aermel: '#e3d6b8', schuh: '#7a4e28', sandale: true },
  gefangener: { hemd: '#8f877a', aermel: '#8f877a', schuh: '#d9c9b0' },
  waechter: { hemd: '#3d6b3a', aermel: '#3d6b3a', schuh: '#4a3426' },
  schreiber: { hemd: '#ece4d0', aermel: '#ece4d0', schuh: '#8a5a2b', sandale: true },
  lustig: { hemd: '#2e3039', aermel: '#2e3039', schuh: '#16141a' },
  poisson: { hemd: '#6e4c33', aermel: '#6e4c33', schuh: '#3a2418' },
  haendler: { hemd: '#d9cfb8', aermel: '#d9cfb8', schuh: '#3a2a20' },
  frau: { hemd: '#7a3a5a', aermel: '#7a3a5a', schuh: '#2a1a1e' },
  gendarme: { hemd: '#26324f', aermel: '#26324f', schuh: '#121216' },
  pariser: { hemd: '#8a6a4a', aermel: '#8a6a4a', schuh: '#2a2020' },
  kellner: { hemd: '#f4f1ea', aermel: '#f4f1ea', schuh: '#121216' },
  bugorski: { hemd: '#f3f2ec', aermel: '#f3f2ec', schuh: '#2a2420' },
  kollege: { hemd: '#eeede6', aermel: '#eeede6', schuh: '#2a2420' },
  arzt: { hemd: '#f6f6f2', aermel: '#f6f6f2', schuh: '#e8e6e0' },
  schwester: { hemd: '#f6f6f2', aermel: '#f6f6f2', schuh: '#e8e6e0' },
  patient: { hemd: '#9fb8c9', aermel: '#9fb8c9', schuh: '#5a4a40' },
  arisu: { hemd: '#3b4252', aermel: '#3b4252', schuh: '#ecebe6' },
  joker: { hemd: '#1d1924', aermel: '#1d1924', schuh: '#0d0b10' },
  buero: { hemd: '#6a8ab8', aermel: '#6a8ab8', schuh: '#2a2420' },
  buero2: { hemd: '#c86a7a', aermel: '#c86a7a', schuh: '#3a2026' },
  held: { hemd: '#1e1e26', aermel: '#1e1e26', schuh: '#121216' },
  yijae: { hemd: '#5e7052', aermel: '#5e7052', schuh: '#ecebe6' },
  tod: { hemd: '#18151d', aermel: '#18151d', schuh: '#0b0a0d' },
  reich: { hemd: '#202636', aermel: '#202636', schuh: '#121216' },
  schueler: { hemd: '#25335a', aermel: '#25335a', schuh: '#1a1a1e' },
  ritter: { hemd: '#e8d8a8', aermel: '#8d939c', schuh: '#5a5e66' },
  schmied: { hemd: '#8a6a4a', aermel: '#f0d8c0', schuh: '#3a2a20' },
  bauer: { hemd: '#7a5a3a', aermel: '#7a5a3a', schuh: '#4a3426' },
  dame: { hemd: '#6a2a4a', aermel: '#6a2a4a', schuh: '#2a1a1e' },
  kind: { hemd: '#c8402a', aermel: '#c8402a', schuh: '#3a3a40' },
  zuschauer: { hemd: '#c0563a', aermel: '#c0563a', schuh: '#ecebe6' },
  sportler: { hemd: '#2e3440', aermel: null, schuh: '#eef0f2' },
  mensch: { hemd: '#4f6f52', aermel: '#4f6f52', schuh: '#3a2a20' },
  forscher: { hemd: '#f6f6f2', aermel: '#f6f6f2', schuh: '#2a2420' },
};
const HUT = { joker: 'narr', arzt: 'haube', schwester: 'haeubchen', lustig: 'melone', poisson: 'melone', haendler: 'kappe', frau: 'cloche', gendarme: 'kepi', pariser: 'barett' };
const BART = { lustig: 'duenn', poisson: 'walross', gendarme: 'schnurr' };
const LANG = new Set(['ritter', 'dame', 'bauer', 'schmied', 'tod', 'joker', 'caesar', 'koenig', 'vater', 'schreiber', 'frau', 'bugorski', 'kollege', 'arzt', 'schwester']);
const KITTEL = new Set(['bugorski', 'kollege', 'arzt', 'schwester']);

// ---------- Gegenstände
export function rolle(g, x, y, s = 1, r = 0, text) {
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s);
  g.beginPath(); g.rect(-70, -52, 140, 104); fs(g, '#efe0b8', 6);
  g.strokeStyle = 'rgba(90,60,30,.55)'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-52, -32 + i * 16); g.lineTo(40 - (i % 2) * 22, -32 + i * 16); g.stroke(); }
  if (text) { g.fillStyle = '#5a2a12'; g.font = '900 44px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 2); }
  for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 74, 0, 14, 60, 0, 0, 7); fs(g, '#d9c38e', 6); el(g, sx * 74, -62, 8, 6, '#8a5a2b', 4); el(g, sx * 74, 62, 8, 6, '#8a5a2b', 4); }
  g.restore();
}
function saebel(g, x, y, r) {
  g.save(); g.translate(x, y); g.rotate(r);
  g.beginPath(); g.moveTo(-10, -10); g.quadraticCurveTo(50, -120, -20, -240); g.quadraticCurveTo(20, -120, 12, -10); g.closePath(); fs(g, '#dfe6ee', 6);
  ln(g, [[-26, -8], [26, -8]], 12); ln(g, [[-24, -8], [24, -8]], 6, '#c9a23a');
  g.restore();
}
function becher(g, x, y) { g.beginPath(); g.moveTo(x - 22, y - 40); g.lineTo(x + 22, y - 40); g.lineTo(x + 14, y + 6); g.lineTo(x - 14, y + 6); g.closePath(); fs(g, '#c9a23a', 6); el(g, x, y - 40, 22, 6, '#7a1f2e', 5); }
function traube(g, x, y) { for (let i = 0; i < 9; i++) { const r = Math.floor(Math.sqrt(i * 2)); el(g, x - 10 + (i % 3) * 14 - r * 2, y + r * 14 + 10, 10, 10, '#6b3a8a', 4); } ln(g, [[x, y - 4], [x + 6, y - 22]], 5, '#4a6a2a'); }
function wedel(g, x, y, t) {
  g.save(); g.translate(x, y); g.rotate(-.6 + Math.sin(t * 6) * .35);
  ln(g, [[0, 0], [0, -200]], 8, '#6b4a2a');
  for (let i = 0; i < 12; i++) { const yy = -90 - i * 10, l = 70 - Math.abs(i - 6) * 6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, yy); g.quadraticCurveTo(s * l * .6, yy - 20, s * l, yy - 4); g.lineWidth = 9; g.strokeStyle = '#3f7a32'; g.stroke(); } }
  g.restore();
}
function schild(g, x, y) {
  g.save(); g.translate(x, y);
  g.beginPath(); g.roundRect(-60, -95, 120, 190, 16); fs(g, '#b3332b', 7);
  g.strokeStyle = '#e0b84a'; g.lineWidth = 6; g.strokeRect(-48, -83, 96, 166); el(g, 0, 0, 20, 20, '#e0b84a', 5);
  ln(g, [[-30, -55], [30, 55]], 5, '#e0b84a'); ln(g, [[30, -55], [-30, 55]], 5, '#e0b84a');
  g.restore();
}
function beutel(g, x, y) { g.beginPath(); g.moveTo(x - 10, y - 6); g.bezierCurveTo(x - 60, y + 10, x - 40, y + 80, x, y + 80); g.bezierCurveTo(x + 40, y + 80, x + 60, y + 10, x + 10, y - 6); g.closePath(); fs(g, '#9a7a4a', 6); ln(g, [[x - 14, y], [x + 14, y]], 6, '#5a3a1a'); }

function giftbecher(g, x, y, t, farbe = '#7ad64a') {
  g.save(); g.translate(x, y); g.scale(1.35, 1.35); g.translate(-x, -y);
  g.beginPath(); g.moveTo(x - 30, y - 50); g.quadraticCurveTo(x - 30, y - 4, x, y - 2); g.quadraticCurveTo(x + 30, y - 4, x + 30, y - 50); g.closePath(); fs(g, '#c9a23a', 6);
  ln(g, [[x, y - 2], [x, y + 22]], 9, OL); ln(g, [[x, y - 2], [x, y + 22]], 4, '#c9a23a'); g.beginPath(); g.ellipse(x, y + 24, 20, 6, 0, 0, 7); fs(g, '#c9a23a', 5);
  el(g, x, y - 50, 30, 8, farbe, 5);
  g.save(); g.globalAlpha = .8; for (let i = 0; i < 3; i++) { const ph = (t * .8 + i / 3) % 1; g.beginPath(); g.arc(x - 12 + i * 12 + Math.sin(ph * 6 + i) * 6, y - 60 - ph * 70, 7 * (1 - ph) + 2, 0, 7); g.fillStyle = farbe; g.fill(); } g.restore();
  g.restore();
}
function phiole(g, x, y, r, farbe = '#7ad64a', schaedel = true) {
  g.save(); g.translate(x, y); g.rotate(r);
  g.beginPath(); g.moveTo(-10, -70); g.lineTo(10, -70); g.lineTo(10, -40); g.quadraticCurveTo(34, -30, 34, 0); g.quadraticCurveTo(34, 30, 0, 30); g.quadraticCurveTo(-34, 30, -34, 0); g.quadraticCurveTo(-34, -30, -10, -40); g.closePath(); fs(g, 'rgba(220,240,255,.85)', 6);
  g.beginPath(); g.moveTo(-31, -4); g.quadraticCurveTo(0, -12, 31, -4); g.quadraticCurveTo(32, 28, 0, 28); g.quadraticCurveTo(-32, 28, -31, -4); g.fillStyle = farbe; g.fill();
  g.beginPath(); g.rect(-13, -84, 26, 16); fs(g, '#8a5a2b', 5);
  if (schaedel) { el(g, 0, 6, 11, 10, '#fff', 3); g.fillStyle = OL; g.fillRect(-6, 4, 4, 4); g.fillRect(2, 4, 4, 4); }
  g.restore();
}
function tropfer(g, x, y) { g.beginPath(); g.roundRect(x - 9, y - 90, 18, 70, 6); fs(g, 'rgba(220,240,255,.9)', 5); g.beginPath(); g.ellipse(x, y - 98, 16, 14, 0, 0, 7); fs(g, '#3a2a2a', 5); g.beginPath(); g.moveTo(x - 6, y - 20); g.lineTo(x, y + 4); g.lineTo(x + 6, y - 20); fs(g, 'rgba(220,240,255,.9)', 4); g.fillStyle = '#7ad64a'; g.fillRect(x - 6, y - 52, 12, 30); }
function schwert(g, x, y, r) { g.save(); g.translate(x, y); g.rotate(r); g.beginPath(); g.moveTo(-11, -14); g.lineTo(-9, -250); g.lineTo(0, -280); g.lineTo(9, -250); g.lineTo(11, -14); g.closePath(); fs(g, '#d8dee6', 6); ln(g, [[0, -24], [0, -240]], 3, 'rgba(0,0,0,.25)'); ln(g, [[-34, -12], [34, -12]], 13); ln(g, [[-32, -12], [32, -12]], 7, '#a8763e'); ln(g, [[0, -6], [0, 34]], 15); el(g, 0, 40, 10, 10, '#c9a23a', 5); g.restore(); }
function fackel(g, x, y, t) { ln(g, [[x, y + 30], [x + 10, y - 150]], 16); ln(g, [[x, y + 30], [x + 10, y - 150]], 9, '#7a4e28');
  for (let i = 0; i < 3; i++) { const f = 1 + Math.sin(t * 17 + i * 2) * .12; g.beginPath(); g.moveTo(x + 10 - 26 * f, y - 150); g.quadraticCurveTo(x + 10 - 30, y - 200 * f, x + 14 + Math.sin(t * 9) * 8, y - 250 * f + i * 30); g.quadraticCurveTo(x + 40, y - 190, x + 10 + 26 * f, y - 150); g.closePath(); g.fillStyle = ['#e8501e', '#ffa53a', '#fff2a0'][i]; g.fill(); } }
function schale(g, x, y) { g.beginPath(); g.ellipse(x, y, 80, 18, 0, 0, 7); fs(g, '#c9a23a', 6); for (let i = 0; i < 7; i++) el(g, x - 40 + (i % 4) * 26, y - 14 - Math.floor(i / 4) * 16, 12, 12, ['#6b3a8a', '#c2412f', '#e0b84a'][i % 3], 4); }
function wachstafel(g, x, y) { g.save(); g.translate(x, y); g.rotate(-.25); g.beginPath(); g.rect(-60, -45, 120, 90); fs(g, '#a8763e', 6); g.fillStyle = '#3a2e22'; g.fillRect(-48, -34, 96, 68); g.strokeStyle = 'rgba(240,220,180,.7)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-40, -22 + i * 15); g.lineTo(30 - (i % 2) * 20, -22 + i * 15); g.stroke(); } g.restore(); }
function zeitung(g, x, y, r = -.06) {
  g.save(); g.translate(x, y); g.rotate(r);
  g.beginPath(); g.moveTo(-150, -120); g.lineTo(150, -128); g.lineTo(146, 120); g.lineTo(-146, 126); g.closePath(); fs(g, '#efe8d6', 7);
  ln(g, [[0, -124], [0, 122]], 3, 'rgba(60,50,40,.4)');
  g.fillStyle = '#1b1720'; g.font = '900 34px Inter'; g.textAlign = 'center'; g.fillText('JOURNAL', -70, -82);
  g.strokeStyle = 'rgba(60,50,40,.5)'; g.lineWidth = 4;
  for (const cx of [-118, -40, 30, 100]) for (let i = 0; i < 8; i++) { if (cx === 30 && i > 3) continue; g.beginPath(); g.moveTo(cx - 28, -50 + i * 20); g.lineTo(cx + 28 - (i % 3) * 8, -50 + i * 20); g.stroke(); }
  g.beginPath(); g.rect(4, 26, 92, 62); fs(g, 'rgba(220,120,60,.25)', 4); g.fillStyle = '#5a3a2a'; g.font = '900 15px Inter'; g.fillText('TOUR', 50, 50); g.fillRect(16, 60, 68, 4); g.fillRect(16, 72, 52, 4);
  g.restore();
}
function geld(g, x, y, r = 0, n = 3) {
  g.save(); g.translate(x, y); g.rotate(r);
  for (let i = 0; i < n; i++) { g.beginPath(); g.roundRect(-56 + i * 4, -30 - i * 9, 112, 54, 6); fs(g, i % 2 ? '#a9cf8f' : '#8dbb74', 5); el(g, i * 4, -3 - i * 9, 14, 14, null, 3); }
  g.beginPath(); g.rect(-8 + n * 4 - 4, -34 - n * 9 + 9, 20, 58); fs(g, '#f4efe0', 4);
  g.restore();
}
function koffer(g, x, y, voll = true) {
  g.save(); g.translate(x, y);
  g.beginPath(); g.arc(0, 18, 26, Math.PI, 0); g.lineWidth = 12; g.strokeStyle = OL; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#5a3a22'; g.stroke();
  if (voll) { for (let i = 0; i < 5; i++) { g.save(); g.translate(-70 + i * 34, 30); g.rotate(-.3 + i * .16); g.beginPath(); g.roundRect(-18, -34, 36, 50, 4); fs(g, i % 2 ? '#a9cf8f' : '#8dbb74', 4); g.restore(); } }
  g.beginPath(); g.roundRect(-100, 22, 200, 130, 14); fs(g, '#8a5a2e', 8);
  ln(g, [[-100, 60], [100, 60]], 4, 'rgba(40,20,10,.5)');
  for (const sx of [-60, 60]) { g.beginPath(); g.rect(sx - 10, 22, 20, 130); fs(g, '#5a3a22', 4); el(g, sx, 64, 8, 8, '#e0b84a', 3); }
  g.restore();
}
function dokument(g, x, y, r = -.12, siegel = true) {
  g.save(); g.translate(x, y); g.rotate(r);
  g.beginPath(); g.rect(-62, -84, 124, 168); fs(g, '#f7f1e0', 6);
  g.fillStyle = '#2a2430'; g.font = '900 16px Inter'; g.textAlign = 'center'; g.fillText('RÉPUBLIQUE', 0, -58);
  g.strokeStyle = 'rgba(60,50,40,.5)'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-44, -34 + i * 18); g.lineTo(44 - (i % 2) * 18, -34 + i * 18); g.stroke(); }
  if (siegel) { g.beginPath(); g.moveTo(26, 56); g.lineTo(18, 96); g.lineTo(30, 88); g.lineTo(40, 98); g.lineTo(38, 56); fs(g, '#2f5aa8', 3); el(g, 32, 56, 22, 22, '#c2302a', 5); el(g, 32, 56, 11, 11, null, 3); }
  g.restore();
}
function stempel(g, x, y) { g.beginPath(); g.roundRect(x - 34, y + 30, 68, 30, 5); fs(g, '#6b4423', 6); g.beginPath(); g.rect(x - 38, y + 58, 76, 12); fs(g, '#c2302a', 5); ln(g, [[x, y + 30], [x, y - 6]], 16); ln(g, [[x, y + 30], [x, y - 6]], 9, '#8a5a2e'); el(g, x, y - 18, 22, 20, '#8a5a2e', 6); }
function tasse(g, x, y) { g.beginPath(); g.ellipse(x, y + 14, 44, 10, 0, 0, 7); fs(g, '#f4f1ea', 5); g.beginPath(); g.moveTo(x - 28, y - 30); g.lineTo(x + 28, y - 30); g.quadraticCurveTo(x + 26, y + 8, x, y + 10); g.quadraticCurveTo(x - 26, y + 8, x - 28, y - 30); fs(g, '#f4f1ea', 6); el(g, x, y - 30, 28, 7, '#5a3420', 4); g.beginPath(); g.arc(x + 32, y - 12, 12, -1.4, 1.4); g.lineWidth = 6; g.strokeStyle = OL; g.stroke(); }
function umschlag(g, x, y, r = -.1) { g.save(); g.translate(x, y); g.rotate(r); g.beginPath(); g.roundRect(-36, -64, 72, 50, 4); fs(g, '#8dbb74', 4); g.beginPath(); g.rect(-70, -40, 140, 86); fs(g, '#efe3c4', 6); ln(g, [[-70, -40], [0, 8], [70, -40]], 5); g.restore(); }
function pfeife(g, x, y) { g.save(); g.translate(x, y); g.beginPath(); g.roundRect(-8, -40, 50, 26, 10); fs(g, '#cfd6de', 5); el(g, 34, -20, 14, 14, '#cfd6de', 5); ln(g, [[-8, -27], [-30, -20]], 4, '#8a8f96'); g.restore(); }
export function turmModell(g, x, y, s = 1, rost = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const c = rost > 0 ? '#9a5a32' : '#6a5a4a';
  g.beginPath(); g.moveTo(-90, 0); g.quadraticCurveTo(-40, -90, -14, -230); g.lineTo(-4, -320); g.lineTo(4, -320); g.lineTo(14, -230); g.quadraticCurveTo(40, -90, 90, 0); g.lineTo(54, 0); g.quadraticCurveTo(0, -70, -54, 0); g.closePath(); fs(g, c, 6);
  ln(g, [[-60, -70], [60, -70]], 8); ln(g, [[-24, -170], [24, -170]], 7); ln(g, [[0, -320], [0, -350]], 5);
  g.strokeStyle = 'rgba(30,20,20,.55)'; g.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = -10 - i * 24, w = 80 - i * 8; g.beginPath(); g.moveTo(-w, yy); g.lineTo(w * .7, yy - 22); g.moveTo(w, yy); g.lineTo(-w * .7, yy - 22); g.stroke(); }
  g.restore();
}
function hut(g, hc, art, col) {
  const x = hc[0], y = hc[1];
  if (art === 'narr') {
    const t = performance.now() / 1000;
    const zipfel = [[-150, -250, '#5a2a78'], [0, -330, '#1d1924'], [150, -250, '#5a2a78']];
    for (const [dx, dy, c] of zipfel) {
      const tx = x + dx * 1.2 + Math.sin(t * 2 + dx) * 6, ty = y + dy + 40;
      g.beginPath(); g.moveTo(x - 60 + dx * .55, y - 110); g.quadraticCurveTo(x + dx * .9, y + dy * .6, tx, ty); g.quadraticCurveTo(x + dx * .4, y + dy * .45, x + 60 + dx * .55, y - 110); g.closePath(); fs(g, c, 8);
      el(g, tx, ty, 22, 22, '#d9b13a', 6); el(g, tx - 4, ty + 4, 4, 4, OL, 0);
    }
    g.beginPath(); g.moveTo(x - 140, y - 74); g.quadraticCurveTo(x, y - 150, x + 140, y - 74); g.lineTo(x + 132, y - 112); g.quadraticCurveTo(x, y - 186, x - 132, y - 112); g.closePath(); fs(g, '#efeae0', 7);
    for (let i = 0; i < 5; i++) { const px = x - 100 + i * 50, py = y - 108 - Math.sin((i + .5) / 5 * Math.PI) * 34; g.beginPath(); g.moveTo(px, py - 12); g.lineTo(px + 10, py); g.lineTo(px, py + 12); g.lineTo(px - 10, py); g.closePath(); g.fillStyle = i % 2 ? '#1d1924' : '#b3262e'; g.fill(); }
    return;
  }
  if (art === 'melone' || art === 'zylinder') {
    col = col || '#1d1b20';
    if (art === 'melone') { g.beginPath(); g.moveTo(x - 118, y - 96); g.bezierCurveTo(x - 124, y - 262, x + 128, y - 262, x + 122, y - 98); g.closePath(); fs(g, col, 8); }
    else { g.beginPath(); g.moveTo(x - 108, y - 96); g.lineTo(x - 98, y - 320); g.quadraticCurveTo(x + 4, y - 336, x + 112, y - 322); g.lineTo(x + 112, y - 98); g.closePath(); fs(g, col, 8); }
    ln(g, [[x - 116, y - 122], [x + 120, y - 124]], 26, OL); ln(g, [[x - 112, y - 122], [x + 116, y - 124]], 16, art === 'melone' ? '#3a3540' : '#5a1e24');
    g.beginPath(); g.ellipse(x + 4, y - 98, 172, 26, -.02, 0, 7); fs(g, col, 8);
    g.save(); g.globalAlpha = .18; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x + 50, y - 200, 26, 40, .4, 0, 7); g.fill(); g.restore();
  } else if (art === 'kappe') {
    col = col || '#5a5048';
    g.beginPath(); g.ellipse(x + 150, y - 92, 74, 20, .08, 0, 7); fs(g, col, 7);
    g.beginPath(); g.moveTo(x - 140, y - 70); g.bezierCurveTo(x - 160, y - 210, x + 150, y - 220, x + 160, y - 96); g.quadraticCurveTo(x, y - 70, x - 140, y - 70); fs(g, col, 8);
    ln(g, [[x - 60, y - 160], [x + 110, y - 110]], 3, 'rgba(0,0,0,.3)'); el(g, x + 10, y - 186, 12, 8, col, 4);
  } else if (art === 'barett') {
    col = col || '#2a2a44';
    g.beginPath(); g.ellipse(x - 14, y - 130, 168, 58, -.18, 0, 7); fs(g, col, 8); ln(g, [[x - 10, y - 188], [x - 4, y - 206]], 10);
  } else if (art === 'kepi') {
    g.beginPath(); g.ellipse(x + 132, y - 86, 70, 18, .16, 0, 7); fs(g, '#141418', 7);
    g.beginPath(); g.moveTo(x - 112, y - 86); g.lineTo(x - 96, y - 236); g.quadraticCurveTo(x + 10, y - 260, x + 104, y - 248); g.lineTo(x + 118, y - 92); g.quadraticCurveTo(x, y - 74, x - 112, y - 86); fs(g, '#26324f', 8);
    ln(g, [[x - 108, y - 112], [x + 116, y - 116]], 22, OL); ln(g, [[x - 106, y - 112], [x + 114, y - 116]], 14, '#c9a23a');
    g.beginPath(); g.ellipse(x + 4, y - 246, 100, 16, -.1, 0, 7); fs(g, '#1e2840', 6); el(g, x + 30, y - 160, 16, 18, '#c9a23a', 4);
  } else if (art === 'haube') {
    g.beginPath(); g.moveTo(x - 130, y - 92); g.lineTo(x - 118, y - 210); g.quadraticCurveTo(x + 6, y - 236, x + 126, y - 214); g.lineTo(x + 134, y - 96); g.quadraticCurveTo(x, y - 80, x - 130, y - 92); fs(g, '#fbfbf8', 8);
    ln(g, [[x - 126, y - 118], [x + 132, y - 122]], 4, 'rgba(0,0,0,.15)');
  } else if (art === 'haeubchen') {
    g.beginPath(); g.moveTo(x - 120, y - 100); g.lineTo(x - 100, y - 190); g.lineTo(x + 110, y - 196); g.lineTo(x + 126, y - 106); g.quadraticCurveTo(x, y - 90, x - 120, y - 100); fs(g, '#fbfbf8', 8);
    ln(g, [[x - 18, y - 150], [x + 18, y - 150]], 9, '#d4272f'); ln(g, [[x, y - 168], [x, y - 132]], 9, '#d4272f');
  } else if (art === 'cloche') {
    col = col || '#4a2a3a';
    g.beginPath(); g.moveTo(x - 170, y - 40); g.bezierCurveTo(x - 190, y - 260, x + 180, y - 280, x + 170, y - 60); g.quadraticCurveTo(x + 150, y - 40, x + 120, y - 66); g.quadraticCurveTo(x, y - 90, x - 120, y - 50); g.quadraticCurveTo(x - 150, y - 26, x - 170, y - 40); fs(g, col, 8);
    g.beginPath(); g.moveTo(x - 152, y - 92); g.quadraticCurveTo(x, y - 140, x + 156, y - 104); g.lineWidth = 22; g.strokeStyle = OL; g.stroke(); g.lineWidth = 13; g.strokeStyle = '#c9a07a'; g.stroke();
    for (let i = 0; i < 5; i++) el(g, x - 90 + Math.cos(i * 1.26) * 22, y - 118 + Math.sin(i * 1.26) * 22, 14, 14, '#e8b8c0', 4); el(g, x - 90, y - 118, 9, 9, '#e0b84a', 3);
  }
}
function hand(g, H, a, art, back) {
  const col = back ? '#e6e1d6' : '#f6f3ec';
  if (art === 'faust' || !art) { el(g, H[0], H[1], 20, 19, col, 6); return; }
  if (art === 'thumb') { el(g, H[0], H[1], 20, 19, col, 6); g.beginPath(); g.ellipse(H[0] + 4, H[1] - 26, 8, 16, .2, 0, 7); fs(g, col, 5); return; }
  if (art === 'finger') { const d = [Math.sin(a), Math.cos(a)]; g.beginPath(); g.ellipse(H[0] + d[0] * 26, H[1] + d[1] * 26, 7, 18, -a, 0, 7); fs(g, col, 5); el(g, H[0], H[1], 20, 19, col, 6); return; }
  if (art === 'fuenf') {
    for (let i = 0; i < 5; i++) { const fa = a - .9 + i * .45, d = [Math.sin(fa), Math.cos(fa)]; g.beginPath(); g.ellipse(H[0] + d[0] * 30, H[1] + d[1] * 30, 7, 17, -fa, 0, 7); fs(g, col, 5); }
    el(g, H[0], H[1], 23, 22, col, 6); return;
  }
  el(g, H[0], H[1], 20, 19, col, 6);
}

let o2sL = 380, KETTE = false, WAPPEN = null, o2t = 0, MUSKEL = -1;
// ---------- Heraldik (eigene Wappen)
const MESH = (() => { const c = document.createElement('canvas'); c.width = c.height = 16; const g = c.getContext('2d'); g.fillStyle = '#9aa0a8'; g.fillRect(0, 0, 16, 16); g.strokeStyle = '#5a5e66'; g.lineWidth = 2; for (const [x, y] of [[4, 4], [12, 4], [0, 12], [8, 12], [16, 12]]) { g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.stroke(); } return c; })();
let MESHPAT = null;
function loewe(g, x, y, s, col) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.strokeStyle = OL; g.lineWidth = 5; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-20, 40); g.quadraticCurveTo(-34, 0, -14, -26); g.quadraticCurveTo(0, -40, 16, -30); g.lineTo(22, -44); g.lineTo(30, -28); g.quadraticCurveTo(38, -18, 26, -12); g.lineTo(34, 0); g.lineTo(22, 2); g.quadraticCurveTo(26, 20, 14, 30); g.lineTo(24, 54); g.lineTo(10, 54); g.lineTo(0, 34); g.lineTo(-8, 56); g.lineTo(-22, 56); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-20, 30); g.quadraticCurveTo(-50, 20, -44, -10); g.quadraticCurveTo(-40, -20, -34, -12); g.lineWidth = 6; g.stroke();
  g.beginPath(); g.moveTo(-6, -14); g.lineTo(-30, -22); g.lineTo(-24, -8); g.lineWidth = 5; g.stroke(); g.restore();
}
export function wappenMalen(g, x, y, w, h, wp) {   // füllt Rechteck x,y,w,h (vorher clippen)
  if (!wp) return;
  g.fillStyle = wp.a; g.fillRect(x, y, w, h); g.fillStyle = wp.b;
  if (wp.teil === 'pfahl') g.fillRect(x + w / 2, y, w / 2, h);
  else if (wp.teil === 'sparren') { g.beginPath(); g.moveTo(x, y + h * .85); g.lineTo(x + w / 2, y + h * .3); g.lineTo(x + w, y + h * .85); g.lineTo(x + w, y + h * .62); g.lineTo(x + w / 2, y + h * .08); g.lineTo(x, y + h * .62); g.closePath(); g.fill(); }
  else if (wp.teil === 'balken') { g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(.6); g.fillRect(-w, -h * .12, w * 2, h * .24); g.restore(); }
  else if (wp.teil === 'geviert') { g.fillRect(x + w / 2, y, w / 2, h / 2); g.fillRect(x, y + h / 2, w / 2, h / 2); }
  else if (wp.teil === 'kreuz') { g.fillRect(x + w * .4, y, w * .2, h); g.fillRect(x, y + h * .35, w, h * .2); }
  if (wp.tier) loewe(g, x + w / 2, y + h * .45, Math.min(w, h) / 150, wp.tier);
}
function arm(g, S, a1, a2, col, item, handArt, t, back) {
  const E = [S[0] + Math.sin(a1) * 118, S[1] + Math.cos(a1) * 118];
  const H = [E[0] + Math.sin(a1 + a2) * 112, E[1] + Math.cos(a1 + a2) * 112];
  if (MUSKEL >= 0) {
    const M = MUSKEL, hc = back ? '#e6e1d6' : '#f6f3ec', wo = 24 + M * 40, wu = 19 + M * 20;
    ln(g, [E, H], wu + 12, OL); ln(g, [S, E], wo + 12, OL);
    const mid = [(S[0] + E[0]) / 2, (S[1] + E[1]) / 2], nx = Math.cos(a1), ny = -Math.sin(a1), bz = (4 + M * 24) * (Math.sin(a2) < 0 ? -1 : 1);
    el(g, mid[0] + nx * bz, mid[1] + ny * bz, 13 + M * 30, 26 + M * 26, hc, 6, -a1);
    ln(g, [E, H], wu, hc); ln(g, [S, E], wo, hc); el(g, mid[0] + nx * bz, mid[1] + ny * bz, 12 + M * 30, 25 + M * 26, hc, 0, -a1);
    el(g, S[0], S[1] + 6, 20 + M * 18, 22 + M * 14, col || hc, 6);
  } else {
  g.beginPath(); g.moveTo(...S); g.quadraticCurveTo(E[0] * 1.15 - (S[0] + H[0]) * .075, E[1] * 1.15 - (S[1] + H[1]) * .075, ...H);
  g.lineWidth = 15; g.strokeStyle = back ? '#2c2734' : OL; g.lineCap = 'round'; g.stroke();
  const sl = [S[0] + Math.sin(a1) * 46, S[1] + Math.cos(a1) * 46];
  ln(g, [S, sl], 42, OL); ln(g, [S, sl], 30, col);
  }
  const ha = a1 + a2;
  if (item === 'rolle') rolle(g, H[0] + 40, H[1] - 30, .9, -.1);
  if (item === 'note20') rolle(g, H[0] + 30, H[1] - 60, 1.1, -.08, 'XX');
  if (item === 'saebel') saebel(g, H[0], H[1], ha - Math.PI + .2);
  if (item === 'becher') becher(g, H[0] + 4, H[1] - 6);
  if (item === 'traube') traube(g, H[0], H[1] + 14);
  if (item === 'wedel') wedel(g, H[0], H[1], t);
  if (item === 'beutel') beutel(g, H[0], H[1] + 10);
  if (item === 'schild') { schild(g, H[0] + 10, H[1] - 20); return H; }
  if (item === 'gift') giftbecher(g, H[0] + 4, H[1] - 14, t);
  if (item === 'goldbecher') giftbecher(g, H[0] + 4, H[1] - 14, t, '#8a1f3a');
  if (item === 'phiole') phiole(g, H[0] + 6, H[1] - 30, -.15);
  if (item === 'goldtrank') { g.save(); g.globalAlpha = .45; const gg = g.createRadialGradient(H[0], H[1] - 40, 5, H[0], H[1] - 40, 120); gg.addColorStop(0, '#fff3a0'); gg.addColorStop(1, 'rgba(255,200,60,0)'); g.fillStyle = gg; g.fillRect(H[0] - 130, H[1] - 170, 260, 260); g.restore(); phiole(g, H[0] + 6, H[1] - 30, -.1, '#ffcf3a', false); }
  if (item === 'tropfer') tropfer(g, H[0], H[1] + 40);
  if (item === 'schwert') schwert(g, H[0], H[1], ha - Math.PI + .1);
  if (item === 'fackel') fackel(g, H[0], H[1], t);
  if (item === 'schale') schale(g, H[0] + 10, H[1] - 26);
  if (item === 'wachstafel') wachstafel(g, H[0] + 30, H[1] - 30);
  if (item === 'zeitung') zeitung(g, H[0] + 60, H[1] - 70);
  if (item === 'geld') geld(g, H[0] + 20, H[1] - 20, -.1);
  if (item === 'koffer') koffer(g, H[0], H[1] - 10, true);
  if (item === 'kofferZu') koffer(g, H[0], H[1] - 10, false);
  if (item === 'dokument') dokument(g, H[0] + 40, H[1] - 60);
  if (item === 'stempel') stempel(g, H[0], H[1]);
  if (item === 'tasse') tasse(g, H[0] + 6, H[1] - 26);
  if (item === 'wschild') { g.save(); g.translate(H[0] + (back ? -10 : 20), H[1] - 10); g.rotate(back ? .15 : -.08); const sc = 1.35; g.scale(sc, sc);
    const pfad = () => { g.beginPath(); g.moveTo(-80, -100); g.lineTo(80, -100); g.lineTo(80, -10); g.quadraticCurveTo(76, 80, 0, 130); g.quadraticCurveTo(-76, 80, -80, -10); g.closePath(); };
    g.save(); pfad(); g.clip(); wappenMalen(g, -80, -100, 160, 230, WAPPEN || { a: '#8a8e96', b: '#6a6e76', teil: 'kreuz' }); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(-80, -100, 60, 230); g.restore();
    pfad(); g.lineWidth = 12; g.strokeStyle = OL; g.stroke(); pfad(); g.lineWidth = 5; g.strokeStyle = '#c9a23a'; g.stroke(); g.restore(); }
  if (item === 'lanze') { g.save(); g.translate(H[0], H[1]); g.rotate(ha - Math.PI + .05); ln(g, [[0, 60], [0, -520]], 18); ln(g, [[0, 58], [0, -518]], 10, '#c8a070'); for (let i = 0; i < 6; i++) ln(g, [[0, -60 - i * 70], [0, -90 - i * 70]], 10, WAPPEN ? WAPPEN.a : '#c4142a'); g.beginPath(); g.moveTo(-6, -520); g.lineTo(0, -570); g.lineTo(6, -520); fs(g, '#d8dee6', 5);
    g.beginPath(); g.moveTo(0, -500); g.lineTo(90, -470 + Math.sin((o2t) * 8) * 8); g.lineTo(0, -440); g.closePath(); fs(g, WAPPEN ? WAPPEN.b : '#f4efe2', 5); g.restore(); }
  if (item === 'hammer') { g.save(); g.translate(H[0], H[1]); g.rotate(ha - Math.PI); ln(g, [[0, 30], [0, -130]], 16); ln(g, [[0, 28], [0, -128]], 9, '#8a5a2b'); g.beginPath(); g.rect(-36, -170, 72, 44); fs(g, '#5a5e66', 6); g.restore(); }
  if (item === 'lampe') { g.save(); g.translate(H[0] + 20, H[1] - 6); g.rotate(-1.25); g.beginPath(); g.roundRect(-12, -20, 64, 26, 6); fs(g, '#2a2a30', 5); g.beginPath(); g.moveTo(52, -26); g.lineTo(72, -32); g.lineTo(72, 12); g.lineTo(52, 6); g.closePath(); fs(g, '#4a4a52', 5); el(g, 72, -10, 6, 20, '#fff6d0', 3); g.restore(); }
  if (item === 'fb') { g.save(); g.translate(H[0] + 14, H[1] - 30); g.rotate(-.35); g.beginPath(); g.roundRect(-16, -56, 32, 112, 10); fs(g, '#26262c', 5); el(g, 0, -36, 7, 7, '#e0303a', 0); for (let i = 0; i < 3; i++) el(g, 0, -10 + i * 18, 6, 4, '#8a8a94', 0); g.restore(); }
  if (item === 'popcorn') { g.save(); g.translate(H[0] + 10, H[1] - 40); g.beginPath(); g.moveTo(-48, -40); g.lineTo(48, -40); g.lineTo(34, 60); g.lineTo(-34, 60); g.closePath(); fs(g, '#f4f1ea', 6); for (const x of [-30, -8, 14, 34]) ln(g, [[x, -36], [x * .72, 56]], 12, '#d6262e'); for (let i = 0; i < 7; i++) el(g, -38 + i * 13, -48 - (i % 2) * 14, 16, 14, '#fff4c8', 4); g.restore(); }
  if (item === 'weinglas') { g.save(); g.translate(H[0] + 10, H[1] - 50); g.beginPath(); g.moveTo(-26, -40); g.quadraticCurveTo(-28, 10, 0, 18); g.quadraticCurveTo(28, 10, 26, -40); g.closePath(); fs(g, 'rgba(230,240,250,.6)', 5); g.beginPath(); g.moveTo(-24, -14); g.quadraticCurveTo(-22, 12, 0, 16); g.quadraticCurveTo(22, 12, 24, -14); g.closePath(); g.fillStyle = '#8a1430'; g.fill(); ln(g, [[0, 18], [0, 56]], 6); ln(g, [[-18, 58], [18, 58]], 6); g.restore(); }
  if (item === 'hantel') { g.save(); g.translate(H[0], H[1]); g.rotate(ha - Math.PI / 2); ln(g, [[-70, 0], [70, 0]], 20); ln(g, [[-70, 0], [70, 0]], 10, '#a8adb4'); for (const sx of [-1, 1]) { g.beginPath(); g.roundRect(sx * 58 - 18, -42, 36, 84, 8); fs(g, '#2a2c32', 6); g.beginPath(); g.roundRect(sx * 82 - 10, -32, 20, 64, 6); fs(g, '#3a3d44', 5); } g.restore(); }
  if (item === 'shaker' || item === 'shakerW') { g.save(); g.translate(H[0] + 8, H[1] - 60); g.beginPath(); g.moveTo(-34, -70); g.lineTo(34, -70); g.lineTo(28, 70); g.lineTo(-28, 70); g.closePath(); fs(g, 'rgba(235,240,245,.85)', 6); g.beginPath(); g.moveTo(-31, -20); g.lineTo(31, -20); g.lineTo(28, 66); g.lineTo(-28, 66); g.closePath(); g.fillStyle = item === 'shakerW' ? '#d6d2c8' : '#b08458'; g.fill(); g.beginPath(); g.roundRect(-38, -98, 76, 30, 8); fs(g, '#1e2228', 6); g.beginPath(); g.roundRect(-12, -118, 24, 22, 5); fs(g, '#1e2228', 5); ln(g, [[-20, -50], [-18, 50]], 5, 'rgba(255,255,255,.5)'); g.restore(); }
  if (item === 'handy') { g.save(); g.translate(H[0] + 12, H[1] - 44); g.rotate(-.12); g.beginPath(); g.roundRect(-30, -58, 60, 112, 10); fs(g, '#16181e', 6); g.fillStyle = '#5ab0ff'; g.fillRect(-23, -48, 46, 90); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(-18, -40, 36, 8); g.fillRect(-18, -26, 28, 6); g.restore(); }
  if (item === 'sauger') { g.save(); g.translate(H[0], H[1]);
    const L = o2sL; const ex = 150, ey = L;
    g.beginPath(); g.moveTo(-6, 0); g.bezierCurveTo(-90, 60, -150, ey * .6, -190, ey - 40); g.lineWidth = 26; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); g.lineWidth = 14; g.strokeStyle = '#4a4e58'; g.stroke();
    ln(g, [[-4, -16], [ex, ey - 30]], 22); ln(g, [[-4, -16], [ex, ey - 30]], 11, '#b8bec8');
    g.beginPath(); g.roundRect(ex - 70, ey - 40, 150, 40, 10); fs(g, '#3a3d44', 6);
    g.beginPath(); g.roundRect(-14, -34, 28, 48, 8); fs(g, '#c0302a', 5);
    g.beginPath(); g.roundRect(-300, ey - 130, 170, 120, 40); fs(g, '#c0302a', 7); el(g, -270, ey - 14, 22, 22, '#2a2c30', 5); el(g, -160, ey - 14, 22, 22, '#2a2c30', 5); g.beginPath(); g.roundRect(-270, ey - 112, 70, 30, 10); fs(g, '#ffd2c8', 4);
    g.restore(); }
  if (item === 'glaetter') { g.save(); g.translate(H[0] + 6, H[1] - 20); g.rotate(-.5); g.beginPath(); g.roundRect(-14, -150, 26, 170, 10); fs(g, '#2a2a30', 6); g.beginPath(); g.roundRect(10, -150, 20, 120, 8); fs(g, '#3a3a42', 6); g.beginPath(); g.roundRect(-10, -146, 34, 70, 6); fs(g, '#d8a0a8', 4); g.beginPath(); g.moveTo(0, 20); g.quadraticCurveTo(-20, 70, 10, 110); g.lineWidth = 8; g.strokeStyle = OL; g.stroke(); g.restore(); }
  if (item === 'flasche') { g.save(); g.translate(H[0] + 8, H[1] - 40); g.rotate(-.1); g.beginPath(); g.roundRect(-30, -70, 60, 130, 14); fs(g, '#c4566a', 6); g.beginPath(); g.roundRect(-16, -96, 32, 30, 6); fs(g, '#d8788a', 5); g.fillStyle = 'rgba(255,240,240,.9)'; g.fillRect(-4, -50, 8, 80); g.restore(); }
  if (item === 'umschlag') umschlag(g, H[0] + 30, H[1] - 20);
  if (item === 'pfeife') pfeife(g, H[0], H[1]);
  if (item === 'modell') turmModell(g, H[0] + 10, H[1] - 10, .55);
  if (item === 'hut') hut(g, [H[0] + 10, H[1] + 150], 'melone');
  if (item === 'griffel') ln(g, [[H[0] - 10, H[1] + 20], [H[0] + 30, H[1] - 70]], 8, '#c9a23a');
  hand(g, H, ha, handArt, back);
  if (KETTE) { g.beginPath(); g.ellipse(H[0] - Math.sin(ha) * 18, H[1] - Math.cos(ha) * 18, 24, 12, -ha, 0, 7); g.lineWidth = 12; g.strokeStyle = OL; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#8a8f96'; g.stroke(); }
  if (item === 'tafel') { g.save(); g.translate(H[0] + 30, H[1] - 20); g.rotate(-.2); g.beginPath(); g.rect(-50, -36, 100, 72); fs(g, '#a8763e', 6); g.fillStyle = '#3a2a1a'; g.fillRect(-40, -26, 80, 52); g.restore(); }
  return H;
}

// o: {typ, farbe, flip, bob, lean, tilt, look, blink, halb, augen:'zu'|'gross'|'schlaf'|'boese', mund:{art,auf,smile}, brauen, brauenHoch,
//     armV:[a1,a2], armH, itemV, itemH, handV, handH, walk, phase, sitz, schweiss, traenen, rot (rotes Gesicht), t, variante, silhouette}
export function figur(g, o) {
  const t = o.t || 0, T = TYP[o.typ] || TYP.pirat, v = o.variante || 0; KETTE = !!o.ketten; WAPPEN = o.wappen || null; o2t = t; o2sL = o.saugerL ?? 380; MUSKEL = o.typ === 'sportler' ? (o.muskel ?? 0) : -1;
  const hemd = o.farbe || T.hemd, aermel = o.aermel || T.aermel;
  g.save(); g.scale(K, K);
  if (o.flip) { g.translate(640, 0); g.scale(-1, 1); }
  g.translate(64, 0); g.translate(256, 1000); g.scale(.86, .86); g.translate(-256, -1000);
  const sitz = !!o.sitz;
  const hip = [256, (sitz ? 770 : 645) + (o.bob || 0)];
  const lean = o.lean || 0;

  // --- Beine
  const schuh = (f, i) => {
    g.beginPath(); g.ellipse(f[0] + 18, f[1] + 4, 34, 17, 0, 0, 7); fs(g, T.schuh, 7);
    if (T.sandale) { ln(g, [[f[0] - 2, f[1] - 30], [f[0] + 12, f[1] - 4]], 5, '#8a5a2b'); ln(g, [[f[0] - 4, f[1] - 52], [f[0] + 8, f[1] - 40]], 5, '#8a5a2b'); }
  };
  if (!sitz) {
    for (const i of [1, 0]) {
      const ph = (o.phase || 0) + i * Math.PI, w = o.walk || 0;
      const sw = Math.sin(ph) * .42 * w, lift = Math.max(0, Math.cos(ph)) * .55 * w;
      const hp2 = [hip[0] + (i ? 14 : -14) + (o.spreiz || 0) * (i ? 1 : -1), hip[1]];
      const knee = [hp2[0] + Math.sin(sw + lift * .5 + (o.spreiz || 0) * .004 * (i ? 1 : -1)) * 165, hp2[1] + Math.cos(sw + lift * .5) * 165];
      const foot = [knee[0] + Math.sin(sw - lift * .6) * 170, knee[1] + Math.cos(sw - lift * .6) * 170];
      ln(g, [hp2, knee, foot], 15, i ? OL : '#2c2734');
      schuh(foot, i);
    }
  } else if (o.reiten) {   // Reiter: nahes Bein hängt am Pferdebauch, mit Steigbügel
    const lh = [256, 770], k = [lh[0] + 78, lh[1] + 110 + (o.bob || 0) * .3], f = [k[0] - 6, k[1] + 150];
    ln(g, [lh, k, f], 15, OL);
    ln(g, [[f[0] - 26, f[1] + 18], [f[0] + 40, f[1] + 18]], 9, '#3a3a40'); ln(g, [[f[0] + 6, f[1] - 60], [f[0] + 6, f[1] + 18]], 6, '#5a3a20');
    schuh(f, 0);
  } else {
    for (const i of [1, 0]) {
      const lh = [256, 770], L = o.bein || 150;
      const k = [lh[0] + 150, lh[1] - 10 + i * 12], f = [k[0] + 40 + (o.zappeln ? Math.sin(t * 20 + i) * 10 : 0) + (o.beinVor || 0) * (i ? 1 : .6), k[1] + L];
      ln(g, [[lh[0], lh[1] + i * 10], k, f], 15, i ? OL : '#2c2734');
      schuh(f, i);
    }
  }

  g.save(); g.translate(hip[0], hip[1]); g.rotate(lean); g.translate(-hip[0], -hip[1]);
  const neck = [256, hip[1] - 245];
  const shV = MUSKEL >= 0 ? [neck[0] + 46 + MUSKEL * 30, neck[1] + 40] : [neck[0] + 26, neck[1] + 36], shH = MUSKEL >= 0 ? [neck[0] - 46 - MUSKEL * 30, neck[1] + 40] : [neck[0] - 26, neck[1] + 36];
  if (o.armH) arm(g, shH, o.armH[0], o.armH[1], aermel, o.itemH, o.handH, t, true);

  // --- Rumpf
  const dick = o.typ === 'poisson' ? 34 : 0, BRT = MUSKEL > 0 ? MUSKEL * 34 : 0;
  const rumpf = () => {
    g.beginPath();
    g.moveTo(neck[0] - 62 - BRT, neck[1] + 20);
    g.bezierCurveTo(neck[0] - 70 - BRT, neck[1] + 120 - BRT, hip[0] - 92 - dick * .6, hip[1] - 60, hip[0] - 78 - dick * .3, hip[1] + 8 + (LANG.has(o.typ) ? 40 : 0));
    g.quadraticCurveTo(hip[0], hip[1] + 34 + (LANG.has(o.typ) ? 50 : 0), hip[0] + 82, hip[1] + 8 + (LANG.has(o.typ) ? 40 : 0));
    g.bezierCurveTo(hip[0] + 96 + dick * 1.8, hip[1] - 70, neck[0] + 74 + dick * .5 + BRT, neck[1] + 120 - BRT, neck[0] + 62 + BRT, neck[1] + 20);
    g.quadraticCurveTo(neck[0], neck[1] - 6, neck[0] - 62 - BRT, neck[1] + 20);
  };
  rumpf(); fs(g, hemd, 9);
  g.save(); rumpf(); g.clip();
  const sg = g.createLinearGradient(neck[0] - 90, 0, neck[0] + 90, 0); sg.addColorStop(0, 'rgba(40,20,30,.22)'); sg.addColorStop(.5, 'rgba(0,0,0,0)'); g.fillStyle = sg; g.fillRect(0, 0, 512, 1024);
  if (o.typ === 'caesar') {
    // Toga: diagonale Bahn mit Purpurstreifen und Falten
    g.beginPath(); g.moveTo(neck[0] - 70, neck[1] + 10); g.lineTo(neck[0] - 10, neck[1] + 0); g.lineTo(hip[0] + 110, hip[1] + 20); g.lineTo(hip[0] + 40, hip[1] + 90); g.closePath(); fs(g, '#fdfbf4', 6);
    ln(g, [[neck[0] - 40, neck[1] + 6], [hip[0] + 90, hip[1] + 40]], 18, '#6b2a6e');
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(neck[0] - 30 + i * 18, neck[1] + 60 + i * 30); g.quadraticCurveTo(neck[0] + 10 + i * 18, neck[1] + 110 + i * 30, neck[0] + 40 + i * 14, neck[1] + 120 + i * 34); g.lineWidth = 4; g.strokeStyle = 'rgba(120,110,100,.45)'; g.stroke(); }
  } else if (o.typ === 'pirat') {
    g.fillStyle = '#f1ebe0'; for (let y = neck[1] + 10; y < hip[1] + 40; y += 44) g.fillRect(0, y, 512, 22);
    // Weste
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(neck[0] + s * 20, neck[1] + 8); g.lineTo(neck[0] + s * 80, neck[1] + 20); g.lineTo(hip[0] + s * 100, hip[1] + 20); g.lineTo(hip[0] + s * 34, hip[1] + 20); g.closePath(); fs(g, ['#5a3a22', '#3a3a3a', '#6b2a2a'][v % 3], 6); }
    ln(g, [[hip[0] - 100, hip[1] - 50], [hip[0] + 100, hip[1] - 56]], 30, OL); ln(g, [[hip[0] - 100, hip[1] - 50], [hip[0] + 100, hip[1] - 56]], 20, '#c2412f');
  } else if (o.typ === 'kapitaen') {
    g.beginPath(); g.moveTo(neck[0] - 20, neck[1] + 10); g.lineTo(neck[0] + 26, neck[1] + 10); g.lineTo(neck[0] + 10, hip[1] + 30); g.lineTo(neck[0] - 6, hip[1] + 30); g.closePath(); fs(g, '#efe6d2', 5);
    for (let i = 0; i < 4; i++) el(g, neck[0] + 36, neck[1] + 50 + i * 40, 7, 7, '#e0b84a', 3);
    ln(g, [[hip[0] - 100, hip[1] - 60], [hip[0] + 100, hip[1] - 66]], 34, OL); ln(g, [[hip[0] - 100, hip[1] - 60], [hip[0] + 100, hip[1] - 66]], 24, '#2a2a2a');
    g.beginPath(); g.rect(hip[0] - 18, hip[1] - 80, 40, 30); fs(g, '#e0b84a', 5);
  } else if (o.typ === 'soldat') {
    for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(neck[0] - 90, neck[1] + 30 + i * 34, 180, 30, 6); fs(g, '#a9b0b8', 5); }
    ln(g, [[neck[0] - 10, neck[1] + 4], [neck[0] - 10, neck[1] + 40]], 10, '#a9b0b8');
    ln(g, [[hip[0] - 90, hip[1] - 50], [hip[0] + 90, hip[1] - 54]], 22, '#6b4423');
    for (let i = -2; i <= 2; i++) ln(g, [[hip[0] + i * 18, hip[1] - 44], [hip[0] + i * 18, hip[1] + 10]], 7, '#6b4423');
  } else if (o.typ === 'begleiter') {
    ln(g, [[hip[0] - 100, hip[1] - 50], [hip[0] + 100, hip[1] - 54]], 14, '#6b4423');
  } else if (o.typ === 'koenig' || o.typ === 'vater') {
    const dunkel = o.typ === 'koenig' ? '#3f1a4f' : '#5a1626';
    g.beginPath(); g.moveTo(neck[0] - 74, neck[1] + 12); g.lineTo(neck[0] - 4, neck[1] - 2); g.lineTo(hip[0] + 120, hip[1] + 30); g.lineTo(hip[0] + 30, hip[1] + 100); g.closePath(); fs(g, dunkel, 6);
    ln(g, [[neck[0] - 4, neck[1]], [hip[0] + 118, hip[1] + 30]], 10, '#e0b84a'); ln(g, [[neck[0] - 70, neck[1] + 14], [hip[0] + 28, hip[1] + 98]], 10, '#e0b84a');
    for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(neck[0] - 40 + i * 22, neck[1] + 70 + i * 34); g.quadraticCurveTo(neck[0] + i * 22, neck[1] + 120 + i * 34, neck[0] + 26 + i * 16, neck[1] + 140 + i * 34); g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.25)'; g.stroke(); }
    ln(g, [[hip[0] - 110, hip[1] + 70], [hip[0] + 110, hip[1] + 70]], 12, '#e0b84a');
    g.strokeStyle = 'rgba(120,70,10,.8)'; g.lineWidth = 3; for (let x = hip[0] - 100; x < hip[0] + 100; x += 22) { g.beginPath(); g.moveTo(x, hip[1] + 74); g.lineTo(x, hip[1] + 66); g.lineTo(x + 11, hip[1] + 66); g.lineTo(x + 11, hip[1] + 72); g.stroke(); }
    el(g, neck[0] - 50, neck[1] + 30, 15, 15, '#e0b84a', 5); el(g, neck[0] - 50, neck[1] + 30, 6, 6, '#c2412f', 0);
  } else if (o.typ === 'prinz' || o.typ === 'hoefling') {
    ln(g, [[hip[0] - 100, hip[1] - 40], [hip[0] + 100, hip[1] - 44]], 16, o.typ === 'prinz' ? '#e0b84a' : '#6b4423');
    if (o.typ === 'hoefling') { g.beginPath(); g.moveTo(neck[0] + 40, neck[1] + 10); g.lineTo(neck[0] + 80, neck[1] + 30); g.lineTo(hip[0] + 60, hip[1] + 30); g.lineTo(hip[0] + 20, hip[1] + 30); g.closePath(); fs(g, ['#7a3a5a', '#2f6a6a', '#8a5a2a'][v % 3], 5); }
  } else if (o.typ === 'diener') {
    g.beginPath(); g.roundRect(hip[0] - 70, hip[1] - 70, 140, 120, 14); fs(g, '#f6f0e2', 5); ln(g, [[hip[0] - 96, hip[1] - 70], [hip[0] + 96, hip[1] - 74]], 12, '#8a5a2b');
  } else if (o.typ === 'gefangener') {
    g.fillStyle = 'rgba(60,50,40,.35)'; g.fillRect(neck[0] - 50, neck[1] + 70, 40, 36); g.fillRect(neck[0] + 20, neck[1] + 150, 46, 30);
    g.strokeStyle = 'rgba(40,30,20,.7)'; g.lineWidth = 3; g.strokeRect(neck[0] - 50, neck[1] + 70, 40, 36); g.strokeRect(neck[0] + 20, neck[1] + 150, 46, 30);
    ln(g, [[hip[0] - 96, hip[1] - 40], [hip[0] + 96, hip[1] - 36]], 10, '#a08a5a');
  } else if (o.typ === 'waechter') {
    g.strokeStyle = 'rgba(160,40,30,.55)'; g.lineWidth = 9; for (let x = -200; x < 600; x += 46) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1024); g.stroke(); } for (let y = neck[1]; y < hip[1] + 60; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
    g.strokeStyle = 'rgba(240,220,120,.35)'; g.lineWidth = 3; for (let x = -177; x < 600; x += 46) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1024); g.stroke(); }
    ln(g, [[hip[0] - 110, hip[1] - 50], [hip[0] + 110, hip[1] - 54]], 26, OL); ln(g, [[hip[0] - 110, hip[1] - 50], [hip[0] + 110, hip[1] - 54]], 16, '#5a3a22'); g.beginPath(); g.rect(hip[0] - 20, hip[1] - 72, 40, 40); fs(g, '#c9a23a', 5);
    g.beginPath(); g.moveTo(neck[0] - 80, neck[1] + 14); g.lineTo(neck[0] + 70, neck[1] + 10); g.lineTo(neck[0] + 30, neck[1] + 60); g.closePath(); fs(g, '#7a2a1f', 5);
  } else if (o.typ === 'schreiber') {
    g.beginPath(); g.moveTo(neck[0] - 70, neck[1] + 10); g.lineTo(neck[0] - 10, neck[1] + 0); g.lineTo(hip[0] + 110, hip[1] + 20); g.lineTo(hip[0] + 40, hip[1] + 90); g.closePath(); fs(g, '#fdfbf4', 6);
    ln(g, [[neck[0] - 40, neck[1] + 6], [hip[0] + 90, hip[1] + 40]], 12, '#2f5a8a');
  } else if (o.typ === 'lustig' || o.typ === 'poisson') {
    const L = o.typ === 'lustig';
    if (!L) { g.beginPath(); g.moveTo(neck[0] - 30, neck[1] + 10); g.lineTo(neck[0] + 50, neck[1] + 10); g.quadraticCurveTo(hip[0] + 130, hip[1] - 80, hip[0] + 60, hip[1] + 20); g.lineTo(hip[0] - 20, hip[1] + 20); g.closePath(); fs(g, '#8a6a3c', 5);
      g.beginPath(); g.moveTo(hip[0] - 4, hip[1] - 90); g.quadraticCurveTo(hip[0] + 60, hip[1] - 50, hip[0] + 96, hip[1] - 96); g.lineWidth = 5; g.strokeStyle = '#e0b84a'; g.stroke(); el(g, hip[0] + 96, hip[1] - 96, 9, 9, '#e0b84a', 3);
      for (let i = 0; i < 3; i++) el(g, neck[0] + 34 + i * 14, neck[1] + 90 + i * 50, 6, 6, '#3a2418', 0); }
    g.beginPath(); g.moveTo(neck[0] - 22, neck[1] + 4); g.lineTo(neck[0] + 36, neck[1] + 4); g.lineTo(neck[0] + 10, neck[1] + (L ? 150 : 90)); g.closePath(); fs(g, '#f6f3ec', 4);
    g.beginPath(); g.moveTo(neck[0] + 2, neck[1] + 12); g.lineTo(neck[0] + 16, neck[1] + 12); g.lineTo(neck[0] + 22, neck[1] + 110); g.lineTo(neck[0] + 9, neck[1] + 128); g.lineTo(neck[0] - 2, neck[1] + 110); g.closePath(); fs(g, L ? '#b3262e' : '#3d6b3a', 4);
    const rv = L ? '#22232a' : '#5a3a26';
    g.beginPath(); g.moveTo(neck[0] + 40, neck[1] + 6); g.lineTo(neck[0] + 76, neck[1] + 40); g.lineTo(neck[0] + 56, neck[1] + 62); g.lineTo(neck[0] + 70, neck[1] + 80); g.lineTo(neck[0] + 16, neck[1] + (L ? 170 : 110)); g.closePath(); fs(g, rv, 5);
    g.beginPath(); g.moveTo(neck[0] - 24, neck[1] + 6); g.lineTo(neck[0] - 66, neck[1] + 40); g.lineTo(neck[0] + 6, neck[1] + (L ? 170 : 110)); g.closePath(); fs(g, rv, 5);
    if (L) { g.beginPath(); g.moveTo(neck[0] + 46, neck[1] + 118); g.lineTo(neck[0] + 76, neck[1] + 112); g.lineTo(neck[0] + 70, neck[1] + 128); g.closePath(); fs(g, '#f6f3ec', 3); for (let i = 0; i < 2; i++) el(g, neck[0] + 22, neck[1] + 190 + i * 36, 6, 6, '#111', 0); }
  } else if (o.typ === 'haendler' || o.typ === 'pariser' || o.typ === 'kellner') {
    const wc = o.typ === 'kellner' ? '#1b1a20' : ['#4a3a2e', '#3a3f48', '#5a4a2a', '#2f4a3a'][v % 4];
    if (o.typ !== 'pariser') for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(neck[0] + sd * 22, neck[1] + 8); g.lineTo(neck[0] + sd * 80, neck[1] + 24); g.lineTo(hip[0] + sd * 100, hip[1] + 20); g.lineTo(hip[0] + sd * 22, hip[1] + 20); g.closePath(); fs(g, wc, 6); }
    if (o.typ === 'haendler') { for (let i = 0; i < 3; i++) el(g, neck[0] + 30, neck[1] + 60 + i * 44, 6, 6, '#c9a23a', 0); ln(g, [[neck[0] - 20, neck[1] + 6], [neck[0] + 30, neck[1] + 8]], 12, ['#7a2a2a', '#2a4a7a', '#4a4a4a', '#7a5a2a'][v % 4]); }
    if (o.typ === 'kellner') { ln(g, [[neck[0] - 10, neck[1] + 10], [neck[0] + 26, neck[1] + 10]], 14); g.beginPath(); g.rect(hip[0] - 60, hip[1] - 40, 140, 150); fs(g, '#fbfaf6', 5); }
    if (o.typ === 'pariser') { ln(g, [[neck[0] - 50, neck[1] + 14], [neck[0] + 50, neck[1] + 12]], 26, OL); ln(g, [[neck[0] - 48, neck[1] + 14], [neck[0] + 48, neck[1] + 12]], 16, ['#c2412f', '#2f6a9a', '#e0b84a', '#3f7a3a'][v % 4]); }
  } else if (o.typ === 'frau') {
    g.beginPath(); g.moveTo(hip[0] - 120, hip[1] - 40); g.lineTo(hip[0] + 120, hip[1] - 46); g.lineTo(hip[0] + 120, hip[1] - 14); g.lineTo(hip[0] - 120, hip[1] - 8); g.closePath(); fs(g, '#4a1f36', 5);
    el(g, hip[0] + 60, hip[1] - 26, 20, 16, '#4a1f36', 5);
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(hip[0] - 50 + i * 36, hip[1]); g.lineTo(hip[0] - 60 + i * 44, hip[1] + 80); g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.22)'; g.stroke(); }
    for (let i = 0; i < 11; i++) { const a = Math.PI * (.12 + i / 10 * .76); el(g, neck[0] + Math.cos(a) * 56, neck[1] + 6 + Math.sin(a) * 46, 8, 8, '#fbf6ea', 3); }
  } else if (KITTEL.has(o.typ)) {
    const pulli = o.typ === 'bugorski' ? '#6a5a48' : o.typ === 'kollege' ? ['#4a5a6e', '#6e4a3a', '#55604a'][v % 3] : o.typ === 'arzt' ? '#9ab0c4' : '#c9d8e4';
    g.beginPath(); g.moveTo(neck[0] - 30, neck[1] + 6); g.lineTo(neck[0] + 46, neck[1] + 6); g.lineTo(neck[0] + 22, neck[1] + 150); g.lineTo(neck[0] + 2, neck[1] + 150); g.closePath(); fs(g, pulli, 5);
    if (o.typ === 'bugorski' || (o.typ === 'kollege' && v % 2 === 0)) { g.beginPath(); g.moveTo(neck[0] - 8, neck[1] + 8); g.lineTo(neck[0] + 24, neck[1] + 8); g.lineTo(neck[0] + 18, neck[1] + 30); g.lineTo(neck[0] - 2, neck[1] + 30); g.closePath(); fs(g, '#f2efe6', 4);
      g.beginPath(); g.moveTo(neck[0] + 2, neck[1] + 28); g.lineTo(neck[0] + 16, neck[1] + 28); g.lineTo(neck[0] + 20, neck[1] + 120); g.lineTo(neck[0] + 9, neck[1] + 136); g.lineTo(neck[0] - 2, neck[1] + 120); g.closePath(); fs(g, o.typ === 'bugorski' ? '#7a2a2e' : '#2a3a5a', 4); }
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(neck[0] + (sd > 0 ? 46 : -30), neck[1] + 6); g.lineTo(neck[0] + sd * 78 + 8, neck[1] + 46); g.lineTo(neck[0] + sd * 52 + 8, neck[1] + 70); g.lineTo(neck[0] + (sd > 0 ? 22 : 2), neck[1] + 150); g.closePath(); fs(g, '#e4e2da', 5); }
    ln(g, [[neck[0] + 12, neck[1] + 150], [hip[0] + 12, hip[1] + 70]], 5, 'rgba(0,0,0,.25)');
    for (let i = 0; i < 3; i++) el(g, neck[0] + 30, neck[1] + 170 + i * 46, 6, 6, '#d8d6ce', 3);
    g.beginPath(); g.rect(neck[0] - 70, neck[1] + 70, 46, 54); fs(g, '#eceae2', 4);
    if (o.typ !== 'schwester') { ln(g, [[neck[0] - 60, neck[1] + 72], [neck[0] - 58, neck[1] + 48]], 7, '#2a4a8a'); ln(g, [[neck[0] - 44, neck[1] + 72], [neck[0] - 42, neck[1] + 54]], 7, '#b3262e'); }
    if (o.typ === 'arzt') { g.beginPath(); g.moveTo(neck[0] - 40, neck[1] + 10); g.quadraticCurveTo(neck[0] - 60, neck[1] + 140, neck[0] - 10, neck[1] + 170); g.moveTo(neck[0] + 50, neck[1] + 10); g.quadraticCurveTo(neck[0] + 70, neck[1] + 120, neck[0] + 20, neck[1] + 170); g.lineWidth = 8; g.strokeStyle = '#3a3a44'; g.stroke(); el(g, neck[0] + 4, neck[1] + 182, 18, 18, '#c9ccd4', 5); }
    if (o.typ === 'schwester') { g.beginPath(); g.rect(neck[0] - 70, neck[1] + 70, 46, 54); fs(g, '#eceae2', 4); ln(g, [[neck[0] - 56, neck[1] + 97], [neck[0] - 38, neck[1] + 97]], 7, '#d4272f'); ln(g, [[neck[0] - 47, neck[1] + 86], [neck[0] - 47, neck[1] + 108]], 7, '#d4272f'); }
    if (o.ausweis) { g.beginPath(); g.rect(neck[0] + 46, neck[1] + 80, 50, 34); fs(g, '#f4e9c0', 4); ln(g, [[neck[0] + 54, neck[1] + 92], [neck[0] + 88, neck[1] + 92]], 4, '#555'); }
  } else if (o.typ === 'sportler') {
    const M = Math.max(0, MUSKEL);
    g.beginPath(); g.moveTo(neck[0] - 34, neck[1] + 4); g.quadraticCurveTo(neck[0] + 4, neck[1] + 62, neck[0] + 40, neck[1] + 4); g.closePath(); fs(g, '#f6f3ec', 5);
    for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(neck[0] + sx * (70 + BRT), neck[1] + 40, 24 + BRT * .4, 46, 0, 0, 7); fs(g, '#f6f3ec', 5); }
    if (M > .35) { g.globalAlpha = Math.min(1, (M - .35) * 2.5); for (const sx of [-1, 1]) { g.beginPath(); g.arc(neck[0] + sx * 34, neck[1] + 70, 34 + M * 10, sx < 0 ? .3 : Math.PI - 1.3, sx < 0 ? 1.3 : Math.PI - .3); g.lineWidth = 5; g.strokeStyle = 'rgba(0,0,0,.45)'; g.stroke(); } g.globalAlpha = 1; }
    g.beginPath(); g.rect(hip[0] - 80, hip[1] - 22, 166, 40); fs(g, '#1c2026', 0);
    g.save(); g.translate(neck[0] + 6, neck[1] + 150); if (o.flip) g.scale(-1, 1); g.font = '900 30px Inter'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.75)'; g.fillText('GYM', 0, 0); g.restore();
  } else if (o.typ === 'yijae' || o.typ === 'zuschauer') {
    const dk = o.typ === 'yijae' ? '#45543c' : '#93402a';
    g.beginPath(); g.ellipse(neck[0] - 14, neck[1] + 6, 78, 32, -.05, 0, 7); fs(g, dk, 6);
    ln(g, [[neck[0] + 2, neck[1] + 22], [neck[0] - 2, neck[1] + 92]], 5, '#ecebe6'); ln(g, [[neck[0] + 24, neck[1] + 22], [neck[0] + 28, neck[1] + 86]], 5, '#ecebe6');
    g.beginPath(); g.moveTo(hip[0] - 66, hip[1] - 80); g.lineTo(hip[0] + 76, hip[1] - 80); g.lineTo(hip[0] + 62, hip[1] - 24); g.lineTo(hip[0] - 52, hip[1] - 24); g.closePath(); fs(g, dk, 5);
    if (o.typ === 'yijae') { g.beginPath(); g.rect(neck[0] - 56, neck[1] + 120, 30, 26); fs(g, '#8a7a5a', 4); }
  } else if (o.typ === 'ritter') {
    g.save(); rumpf(); g.clip(); wappenMalen(g, neck[0] - 120, neck[1], 240, hip[1] - neck[1] + 110, WAPPEN || { a: '#e8d8a8', b: '#c8b888' });
    const sg2 = g.createLinearGradient(neck[0] - 90, 0, neck[0] + 90, 0); sg2.addColorStop(0, 'rgba(40,20,30,.25)'); sg2.addColorStop(.5, 'rgba(0,0,0,0)'); g.fillStyle = sg2; g.fillRect(0, 0, 512, 1024); g.restore();
    rumpf(); g.lineWidth = 9; g.strokeStyle = OL; g.stroke();
    if (!MESHPAT) MESHPAT = g.createPattern(MESH, 'repeat'); g.save(); g.beginPath(); g.ellipse(neck[0] + 8, neck[1] + 14, 72, 30, 0, 0, 7); g.fillStyle = MESHPAT; g.fill(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke(); g.restore();
    ln(g, [[hip[0] - 92, hip[1] - 30], [hip[0] + 94, hip[1] - 34]], 22); ln(g, [[hip[0] - 90, hip[1] - 30], [hip[0] + 92, hip[1] - 34]], 13, '#6a4a2a'); g.beginPath(); g.rect(hip[0] - 4, hip[1] - 46, 26, 28); fs(g, '#c9a23a', 5);
  } else if (o.typ === 'schmied') {
    g.beginPath(); g.moveTo(neck[0] - 50, neck[1] + 60); g.lineTo(neck[0] + 66, neck[1] + 56); g.lineTo(hip[0] + 90, hip[1] + 60); g.lineTo(hip[0] - 80, hip[1] + 64); g.closePath(); fs(g, '#4a3424', 6);
    ln(g, [[neck[0] - 50, neck[1] + 60], [neck[0] - 30, neck[1] + 6]], 8, '#2a1a10'); ln(g, [[neck[0] + 66, neck[1] + 56], [neck[0] + 46, neck[1] + 6]], 8, '#2a1a10');
    for (let i = 0; i < 6; i++) el(g, neck[0] - 20 + (i * 37 % 90), neck[1] + 110 + (i * 53 % 160), 7, 5, 'rgba(0,0,0,.25)', 0);
  } else if (o.typ === 'bauer' || o.typ === 'dame') {
    const gurt = o.typ === 'dame' ? '#c9a23a' : '#3a2a1a';
    ln(g, [[hip[0] - 92, hip[1] - 26], [hip[0] + 94, hip[1] - 30]], 18); ln(g, [[hip[0] - 90, hip[1] - 26], [hip[0] + 92, hip[1] - 30]], 10, gurt);
    if (o.typ === 'bauer') { g.beginPath(); g.moveTo(neck[0] - 40, neck[1] + 8); g.lineTo(neck[0] + 56, neck[1] + 8); g.lineTo(neck[0] + 8, neck[1] + 60); g.closePath(); fs(g, 'rgba(0,0,0,.18)', 0); }
    else { for (let i = 0; i < 9; i++) { const a = Math.PI * (.12 + i / 8 * .76); el(g, neck[0] + 8 + Math.cos(a) * 58, neck[1] + 8 + Math.sin(a) * 42, 7, 7, '#e8c86a', 3); } }
  } else if (o.typ === 'kind') {
    g.save(); rumpf(); g.clip(); for (let i = 0; i < 6; i++) { g.fillStyle = '#f2ece0'; g.fillRect(0, neck[1] + 40 + i * 42, 512, 16); } g.restore(); rumpf(); g.lineWidth = 9; g.strokeStyle = OL; g.stroke();
  } else if (o.typ === 'tod') {
    g.beginPath(); g.moveTo(hip[0] - 78, hip[1] + 20); g.quadraticCurveTo(hip[0] - 150, hip[1] + 220, hip[0] - 150, hip[1] + 310); g.quadraticCurveTo(hip[0] + 10, hip[1] + 340, hip[0] + 170, hip[1] + 305); g.quadraticCurveTo(hip[0] + 150, hip[1] + 200, hip[0] + 82, hip[1] + 20); g.closePath(); fs(g, '#18151d', 8);
    for (let i = 0; i < 4; i++) ln(g, [[hip[0] - 40 + i * 30, hip[1] + 60], [hip[0] - 90 + i * 60, hip[1] + 300]], 4, 'rgba(255,255,255,.07)');
    g.beginPath(); g.moveTo(neck[0] - 30, neck[1] + 8); g.lineTo(neck[0] + 44, neck[1] + 8); g.lineTo(neck[0] + 8, neck[1] + 70); g.closePath(); fs(g, '#f1eee8', 4);
    el(g, neck[0] + 8, neck[1] + 76, 13, 13, '#c4142a', 5);
  } else if (o.typ === 'reich' || o.typ === 'schueler') {
    const R2 = o.typ === 'reich', krawatte = R2 ? '#a8182a' : '#7a1f2a';
    g.beginPath(); g.moveTo(neck[0] - 30, neck[1] + 8); g.lineTo(neck[0] + 44, neck[1] + 8); g.lineTo(neck[0] + 8, neck[1] + 150); g.closePath(); fs(g, '#f4f2ec', 4);
    g.beginPath(); g.moveTo(neck[0] + 2, neck[1] + 24); g.lineTo(neck[0] + 16, neck[1] + 24); g.lineTo(neck[0] + 20, neck[1] + 120); g.lineTo(neck[0] + 9, neck[1] + 136); g.lineTo(neck[0] - 2, neck[1] + 120); g.closePath(); fs(g, krawatte, 4);
    if (!R2) for (let i = 0; i < 4; i++) ln(g, [[neck[0], neck[1] + 44 + i * 22], [neck[0] + 18, neck[1] + 34 + i * 22]], 4, '#e0c25a');
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(neck[0] + (sd > 0 ? 44 : -30), neck[1] + 8); g.lineTo(neck[0] + sd * 60 + 8, neck[1] + 50); g.lineTo(neck[0] + sd * 40 + 8, neck[1] + 70); g.lineTo(neck[0] + 8 + sd * 12, neck[1] + 160); g.closePath(); fs(g, R2 ? '#2a3146' : '#2e3d68', 5); }
    if (R2) { g.beginPath(); g.moveTo(neck[0] - 62, neck[1] + 80); g.lineTo(neck[0] - 30, neck[1] + 80); g.lineTo(neck[0] - 40, neck[1] + 96); g.closePath(); fs(g, '#e8c24a', 3); }
    else { g.beginPath(); g.rect(neck[0] - 70, neck[1] + 80, 40, 44); fs(g, '#2e3d68', 4); el(g, neck[0] - 50, neck[1] + 100, 11, 11, '#e0c25a', 3); }
    for (let i = 0; i < 2; i++) el(g, neck[0] + 30, neck[1] + 180 + i * 40, 6, 6, '#11141c', 3);
  } else if (o.typ === 'arisu') {
    g.beginPath(); g.ellipse(neck[0] - 18, neck[1] + 4, 74, 30, -.05, 0, 7); fs(g, '#4a5264', 6);
    ln(g, [[neck[0] + 4, neck[1] + 20], [neck[0] + 0, neck[1] + 96]], 5, '#ecebe6'); ln(g, [[neck[0] + 26, neck[1] + 20], [neck[0] + 30, neck[1] + 90]], 5, '#ecebe6');
    g.beginPath(); g.moveTo(hip[0] - 70, hip[1] - 70); g.lineTo(hip[0] + 80, hip[1] - 70); g.lineTo(hip[0] + 64, hip[1] - 10); g.lineTo(hip[0] - 54, hip[1] - 10); g.closePath(); fs(g, '#343a49', 5);
    ln(g, [[hip[0] - 96, hip[1] + 10], [hip[0] + 100, hip[1] + 6]], 14, '#2c3140');
  } else if (o.typ === 'joker') {
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(neck[0] + sd * 20, neck[1] + 8); g.lineTo(neck[0] + sd * 84, neck[1] + 30); g.lineTo(neck[0] + sd * 40, neck[1] + 140); g.lineTo(neck[0] + sd * 6, neck[1] + 150); g.closePath(); fs(g, '#5a2a78', 5); }
    for (let i = 0; i < 4; i++) { const y = neck[1] + 70 + i * 50; g.beginPath(); g.moveTo(neck[0] + 12, y - 14); g.lineTo(neck[0] + 24, y); g.lineTo(neck[0] + 12, y + 14); g.lineTo(neck[0], y); g.closePath(); fs(g, '#c9a23a', 3); }
    for (let i = 0; i < 9; i++) { const a = Math.PI * (.05 + i / 8 * .9); el(g, neck[0] + 10 + Math.cos(a) * 92, neck[1] - 4 + Math.sin(a) * 30, 24, 18, i % 2 ? '#5a2a78' : '#efeae0', 5); }
  } else if (o.typ === 'patient') {
    g.beginPath(); g.moveTo(neck[0] - 26, neck[1] + 6); g.lineTo(neck[0] + 40, neck[1] + 6); g.lineTo(neck[0] + 8, neck[1] + 90); g.closePath(); fs(g, '#f6f3ec', 4);
    for (let i = 0; i < 6; i++) ln(g, [[neck[0] - 90 + i * 34, neck[1] + 20], [neck[0] - 90 + i * 34, hip[1] + 20]], 5, 'rgba(60,80,110,.35)');
  } else if (o.typ === 'gendarme') {
    for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) el(g, neck[0] + 12 + sd * 30, neck[1] + 50 + i * 40, 7, 7, '#d9b45a', 3);
    ln(g, [[hip[0] - 100, hip[1] - 50], [hip[0] + 100, hip[1] - 54]], 28, OL); ln(g, [[hip[0] - 98, hip[1] - 50], [hip[0] + 98, hip[1] - 54]], 18, '#efeae0');
    g.beginPath(); g.rect(hip[0] - 4, hip[1] - 68, 34, 30); fs(g, '#d9b45a', 5);
    g.beginPath(); g.moveTo(neck[0] - 60, neck[1] + 14); g.lineTo(neck[0] + 66, neck[1] + 10); g.lineTo(neck[0] + 60, neck[1] + 34); g.lineTo(neck[0] - 56, neck[1] + 38); g.closePath(); fs(g, '#1b2440', 5);
  }
  g.restore();

  // --- Kopf
  const tilt = o.tilt || 0;
  const hc = [256, neck[1] - 138];
  g.save(); g.translate(neck[0], neck[1]); g.rotate(tilt); g.translate(-neck[0], -neck[1]);
  const R = 152;
  // Bandana-Zipfel hinten
  if (o.typ === 'pirat' || o.typ === 'kapitaen') {
    const bc = o.typ === 'kapitaen' ? '#1f1f24' : ['#c2412f', '#2f6a9a', '#3f7a3a'][v % 3];
    for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(hc[0] - R + 20, hc[1] - 40); g.quadraticCurveTo(hc[0] - R - 50, hc[1] - 10 + k * 40 + Math.sin(t * 5 + k) * 10, hc[0] - R - 70, hc[1] + 50 + k * 30); g.lineTo(hc[0] - R - 30, hc[1] + 40 + k * 20); g.closePath(); fs(g, bc, 6); }
  }
  if (o.typ === 'soldat') { // Helmbusch hinten
    g.beginPath(); g.moveTo(hc[0] - 120, hc[1] - 120); g.quadraticCurveTo(hc[0], hc[1] - 290, hc[0] + 120, hc[1] - 120); g.lineTo(hc[0] + 80, hc[1] - 140); g.quadraticCurveTo(hc[0], hc[1] - 220, hc[0] - 80, hc[1] - 140); g.closePath(); fs(g, '#c2302a', 7);
    g.strokeStyle = 'rgba(80,10,10,.5)'; g.lineWidth = 4; for (let i = -5; i <= 5; i++) { g.beginPath(); g.moveTo(hc[0] + i * 18, hc[1] - 150); g.lineTo(hc[0] + i * 22, hc[1] - 220 + Math.abs(i) * 12); g.stroke(); }
  }
  if (o.typ === 'tod') { g.beginPath(); g.moveTo(hc[0] - R - 20, hc[1] - 20); g.bezierCurveTo(hc[0] - R - 40, hc[1] - 230, hc[0] + R + 40, hc[1] - 230, hc[0] + R + 20, hc[1] - 20); g.quadraticCurveTo(hc[0] + R + 60, hc[1] + 200, hc[0] + R + 10, hc[1] + 330); g.lineTo(hc[0] - R - 10, hc[1] + 330); g.quadraticCurveTo(hc[0] - R - 60, hc[1] + 200, hc[0] - R - 20, hc[1] - 20); fs(g, o.haar || '#0d0b10', 8); }
  if (o.typ === 'frau' && o.lang) {   // lange Haare hinten, optional kraus (frizz) oder glänzend
    const hcol = o.haar || '#2a1c18', fz = o.frizz || 0;
    const umriss = () => { g.beginPath(); g.moveTo(hc[0] - R - 30, hc[1] - 30); g.bezierCurveTo(hc[0] - R - 40, hc[1] - 240, hc[0] + R + 40, hc[1] - 240, hc[0] + R + 30, hc[1] - 30);
      g.quadraticCurveTo(hc[0] + R + 60 + fz * 40, hc[1] + 160, hc[0] + R + 20 + fz * 50, hc[1] + 300); g.quadraticCurveTo(hc[0], hc[1] + 250, hc[0] - R - 20 - fz * 50, hc[1] + 300); g.quadraticCurveTo(hc[0] - R - 60 - fz * 40, hc[1] + 160, hc[0] - R - 30, hc[1] - 30); g.closePath(); };
    if (fz > 0) { g.save(); g.strokeStyle = hcol; g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const a = -Math.PI * .1 + i / 46 * Math.PI * 1.2 + Math.PI * -.05, side = i % 2 ? 1 : -1;
        const yy = hc[1] - 200 + (i / 46) * 480, xx = hc[0] + side * (R + 30 + Math.sin(i * 3.7) * 20 + (yy > hc[1] ? (yy - hc[1]) * .25 : 0) * fz);
        g.lineWidth = 7; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + side * (30 + (i % 4) * 14) * fz, yy - 20 + Math.sin(i * 5.1) * 30); g.lineTo(xx + side * (55 + (i % 3) * 16) * fz, yy + Math.cos(i * 2.3) * 36); g.stroke(); }
      for (let i = 0; i < 14; i++) { const a = Math.PI + i / 13 * Math.PI, rr = R + 60; g.lineWidth = 7; g.beginPath(); g.moveTo(hc[0] + Math.cos(a) * rr * .9, hc[1] - 40 + Math.sin(a) * rr * .9); g.lineTo(hc[0] + Math.cos(a + .08) * (rr + 50 * fz), hc[1] - 40 + Math.sin(a + .08) * (rr + 50 * fz)); g.stroke(); } g.restore(); }
    umriss(); fs(g, hcol, 10);
    if (o.glanzHaar > 0) { g.save(); umriss(); g.clip(); g.globalAlpha = o.glanzHaar; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineCap = 'round';
      for (const [dx, w] of [[-R - 5, 14], [R - 5, 12], [-R + 25, 6]]) { g.lineWidth = w; g.beginPath(); g.moveTo(hc[0] + dx, hc[1] - 60); g.quadraticCurveTo(hc[0] + dx + (dx < 0 ? -20 : 20), hc[1] + 100, hc[0] + dx + (dx < 0 ? -10 : 10), hc[1] + 240); g.stroke(); } g.restore(); }
    else if (fz > 0) { g.save(); umriss(); g.clip(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 4; for (let i = 0; i < 16; i++) { const xx = hc[0] - R - 30 + (i * 23) % (2 * R + 60); g.beginPath(); g.moveTo(xx, hc[1] + 20); for (let k = 0; k < 6; k++) g.lineTo(xx + (k % 2 ? 14 : -14), hc[1] + 40 + k * 45); g.stroke(); } g.restore(); }
  }
  if (o.typ === 'frau') { g.beginPath(); g.moveTo(hc[0] - R - 24, hc[1] - 20); g.bezierCurveTo(hc[0] - R - 30, hc[1] - 220, hc[0] + R + 30, hc[1] - 220, hc[0] + R + 10, hc[1] - 30); g.lineTo(hc[0] + R - 20, hc[1] + 70); g.lineTo(hc[0] - R + 10, hc[1] + 104); g.quadraticCurveTo(hc[0] - R - 30, hc[1] + 80, hc[0] - R - 24, hc[1] - 20); fs(g, '#2a1c18', 8); }
  let kopfFarbe = o.rot ? `rgb(255,${250 - o.rot * 120},${246 - o.rot * 140})` : '#fbfaf6';
  if (o.gruen > 0) { const k = Math.min(1, o.gruen); kopfFarbe = `rgb(${251 - k * 80},${250 - k * 25},${246 - k * 120})`; }
  el(g, hc[0], hc[1], R, R * .93, kopfFarbe, 10);
  g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R, R * .93, 0, 0, 7); g.clip();
  const hg = g.createRadialGradient(hc[0] + 40, hc[1] - 60, 30, hc[0], hc[1], R * 1.1); hg.addColorStop(0, 'rgba(255,255,255,0)'); hg.addColorStop(.75, 'rgba(0,0,0,0)'); hg.addColorStop(1, 'rgba(120,90,80,.28)');
  g.fillStyle = hg; g.fillRect(0, 0, 512, 1024);
  // Bartschatten (Piraten)
  if (o.typ === 'pirat' || o.typ === 'kapitaen' || o.typ === 'soldat' && v === 1) {
    g.fillStyle = 'rgba(70,80,110,.22)'; g.beginPath(); g.ellipse(hc[0] + 30, hc[1] + 105, 125, 70, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(40,40,60,.35)'; for (let i = 0; i < 40; i++) { const a = i * 2.4, r = (i * 37 % 100) / 100; g.beginPath(); g.arc(hc[0] + 30 + Math.cos(a) * 110 * r, hc[1] + 110 + Math.sin(a) * 50 * r, 2.2, 0, 7); g.fill(); }
  }
  g.restore();

  const lk = o.look || [0, 0];
  const fx = hc[0] + 42 + lk[0] * 16, fy = hc[1] + 14 + lk[1] * 12;
  // Haare / Kopfbedeckung hinten am Kopf
  if (o.typ === 'caesar') {
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R - 3, R * .93 - 3, 0, 0, 7); g.clip();
    g.beginPath(); g.ellipse(hc[0] - 30, hc[1] - 150, R + 30, 78, -.08, 0, 7); g.fillStyle = '#4a3020'; g.fill();
    g.beginPath(); g.ellipse(hc[0] - 120, hc[1] - 40, 50, 80, .2, 0, 7); g.fill();
    for (let i = 0; i < 6; i++) { const x = hc[0] - 40 + i * 30; g.beginPath(); g.moveTo(x - 16, hc[1] - 92); g.quadraticCurveTo(x, hc[1] - 66, x + 16, hc[1] - 92); g.closePath(); g.fill(); }
    g.restore();
    g.strokeStyle = 'rgba(30,18,10,.6)'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { const x = hc[0] - 40 + i * 30; g.beginPath(); g.moveTo(x - 6, hc[1] - 110); g.quadraticCurveTo(x + 2, hc[1] - 90, x + 4, hc[1] - 76); g.stroke(); }
    el(g, hc[0], hc[1], R, R * .93, null, 10);
  }
  if (o.typ === 'begleiter') {
    for (let i = 0; i < 9; i++) el(g, hc[0] - 110 + i * 26, hc[1] - 112 + Math.abs(i - 4) * 9, 24, 22, '#2e2018', 5);
  }
  if (o.typ === 'koenig' || o.typ === 'prinz') {
    const hcol = o.alt ? '#6e6258' : '#5a3a22', hl = o.alt ? '#b8b0a6' : '#7a5232';
    // Locken: Kappe, Seitenlocken bis in den Nacken
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R - 3, R * .93 - 3, 0, 0, 7); g.clip();
    g.beginPath(); g.ellipse(hc[0] - 24, hc[1] - 140, R + 34, 82, -.1, 0, 7); g.fillStyle = hcol; g.fill();
    g.beginPath(); g.ellipse(hc[0] - 118, hc[1] - 10, 56, 110, .12, 0, 7); g.fill(); g.restore();
    const n = o.typ === 'prinz' ? 9 : 11;
    for (let i = 0; i < n; i++) { const a = Math.PI * (.62 + i / (n - 1) * 1.05), r = R + 6; el(g, hc[0] + Math.cos(a) * r - 6, hc[1] + Math.sin(a) * r * .93 - 4, 30, 28, hcol, 6); }
    if (o.typ === 'koenig') for (let i = 0; i < 4; i++) el(g, hc[0] - R + 6 + Math.sin(t * 1.3 + i) * 2, hc[1] + 40 + i * 34, 26, 24, hcol, 6);
    g.strokeStyle = hl; g.lineWidth = 4; for (let i = 0; i < 7; i++) { const x = hc[0] - 90 + i * 30; g.beginPath(); g.arc(x, hc[1] - 118 + Math.abs(i - 3) * 6, 10, 3.6, 5.8); g.stroke(); }
    for (let i = 0; i < 6; i++) { const x = hc[0] - 50 + i * 28; g.beginPath(); g.ellipse(x, hc[1] - 96, 18, 15, 0, 0, 7); g.fillStyle = hcol; g.fill(); }
    el(g, hc[0], hc[1], R, R * .93, null, 10);
  }
  if (o.typ === 'vater' || o.typ === 'schreiber') {
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R - 3, R * .93 - 3, 0, 0, 7); g.clip();
    g.fillStyle = '#d9d4cc'; g.beginPath(); g.ellipse(hc[0] - 128, hc[1] - 10, 50, 96, .15, 0, 7); g.fill();
    if (o.typ === 'vater') { g.beginPath(); g.ellipse(hc[0] - 20, hc[1] - 150, R + 20, 70, -.1, 0, 7); g.fill(); }
    g.restore(); el(g, hc[0], hc[1], R, R * .93, null, 10);
  }
  if (o.typ === 'hoefling' || o.typ === 'diener') {
    const hc2 = ['#2e2018', '#1a1a1a', '#6b4a2a'][v % 3];
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R - 3, R * .93 - 3, 0, 0, 7); g.clip();
    if (o.typ === 'hoefling' && v % 3 === 0) { g.fillStyle = hc2; g.beginPath(); g.ellipse(hc[0] - 130, hc[1] - 20, 40, 70, .1, 0, 7); g.fill(); }
    else { g.fillStyle = hc2; g.beginPath(); g.ellipse(hc[0] - 20, hc[1] - 140, R + 26, 74, -.08, 0, 7); g.fill(); g.beginPath(); g.ellipse(hc[0] - 120, hc[1] - 30, 46, 70, .2, 0, 7); g.fill(); }
    g.restore(); el(g, hc[0], hc[1], R, R * .93, null, 10);
    if (o.typ === 'hoefling' && v % 3 === 1) for (let i = 0; i < 9; i++) el(g, hc[0] - 110 + i * 26, hc[1] - 112 + Math.abs(i - 4) * 9, 22, 20, hc2, 5);
  }
  if (o.typ === 'gefangener') {
    g.fillStyle = '#3a2e26'; for (let i = 0; i < 12; i++) { const a = Math.PI * (.95 + i / 11 * 1.1), x = hc[0] + Math.cos(a) * (R - 8), y = hc[1] + Math.sin(a) * (R * .9 - 8);
      g.beginPath(); g.moveTo(x - 18, y + 10); g.lineTo(x + Math.cos(a) * 46 + (i % 2) * 10, y + Math.sin(a) * 46); g.lineTo(x + 18, y + 6); g.closePath(); fs(g, '#3a2e26', 5); }
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R - 3, R * .93 - 3, 0, 0, 7); g.clip(); g.fillStyle = '#3a2e26'; g.beginPath(); g.ellipse(hc[0] - 30, hc[1] - 140, R + 10, 60, -.1, 0, 7); g.fill();
    g.fillStyle = 'rgba(70,60,60,.25)'; g.beginPath(); g.ellipse(hc[0] + 30, hc[1] + 105, 125, 70, 0, 0, 7); g.fill(); g.restore(); el(g, hc[0], hc[1], R, R * .93, null, 10);
  }
  if (o.typ === 'waechter') { // rote Zöpfe hinten
    for (const s of [0, 1]) { g.beginPath(); g.moveTo(hc[0] - 110 + s * 20, hc[1] + 20); g.quadraticCurveTo(hc[0] - 150 + s * 20, hc[1] + 120, hc[0] - 120 + s * 20, hc[1] + 200); g.lineWidth = 34; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); g.lineWidth = 24; g.strokeStyle = '#c4622a'; g.stroke(); }
  }
  if (o.typ === 'arisu' || o.typ === 'yijae' || (o.typ === 'patient' && o.strubbel)) {
    const hcol = o.haar || '#15131a';
    for (let i = 0; i < 7; i++) { const a = Math.PI * (1.08 + i / 6 * .7), x = hc[0] + Math.cos(a) * (R - 16), y = hc[1] + Math.sin(a) * (R * .9 - 16);
      g.beginPath(); g.moveTo(x - 30, y + 14); g.quadraticCurveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20, x + Math.cos(a) * 34 + 16, y + Math.sin(a) * 32 - 4); g.lineTo(x + 30, y + 8); g.closePath(); fs(g, hcol, 5); }
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R - 3, R * .93 - 3, 0, 0, 7); g.clip(); g.fillStyle = hcol;
    g.beginPath(); g.ellipse(hc[0] - 22, hc[1] - 140, R + 30, 76, -.1, 0, 7); g.fill(); g.beginPath(); g.ellipse(hc[0] - 120, hc[1] - 30, 48, 74, .2, 0, 7); g.fill();
    g.beginPath(); g.moveTo(hc[0] - 60, hc[1] - 90); g.quadraticCurveTo(hc[0] + 10, hc[1] - 40, hc[0] + 40, hc[1] - 56); g.quadraticCurveTo(hc[0] + 70, hc[1] - 70, hc[0] + 100, hc[1] - 50); g.lineTo(hc[0] + 110, hc[1] - 100); g.closePath(); g.fill();
    g.restore(); el(g, hc[0], hc[1], R, R * .93, null, 10);
  }
  if (['lustig', 'poisson', 'haendler', 'gendarme', 'pariser', 'kellner', 'frau', 'bugorski', 'kollege', 'arzt', 'schwester', 'patient', 'mensch', 'buero', 'buero2', 'held', 'tod', 'reich', 'schueler', 'zuschauer', 'kind', 'ritter', 'schmied', 'bauer', 'dame'].includes(o.typ) && !o.strubbel) {
    const hcol = o.haar || { bugorski: o.alt ? '#8c8680' : '#3a2a22', patient: '#3a2a22', schwester: '#5a3a26', arzt: '#6a6a6a', kollege: ['#2e2018', '#6b4a2a', '#1a1a1a'][v % 3], lustig: '#1c1a1e', poisson: '#7a6a5e', frau: '#2a1c18', kellner: '#3a2a20', gendarme: '#2a2220' }[o.typ] || ['#2e2018', '#1a1a1a', '#6b4a2a', '#8a8070'][v % 4];
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R - 3, R * .93 - 3, 0, 0, 7); g.clip(); g.fillStyle = hcol;
    if (o.typ === 'poisson') { g.beginPath(); g.ellipse(hc[0] - 130, hc[1] - 6, 50, 80, .15, 0, 7); g.fill(); }
    else if (o.typ === 'frau' || o.typ === 'schwester' || o.typ === 'tod' || o.typ === 'dame') { g.beginPath(); g.moveTo(hc[0] - R, hc[1] - 10); g.bezierCurveTo(hc[0] - R, hc[1] - 170, hc[0] + 80, hc[1] - 190, hc[0] + R, hc[1] - 80); g.quadraticCurveTo(hc[0] + 60, hc[1] - 120, hc[0] + 10, hc[1] - 70); g.quadraticCurveTo(hc[0] - 40, hc[1] - 40, hc[0] - 90, hc[1] + 40); g.closePath(); g.fill(); }
    else { g.beginPath(); g.ellipse(hc[0] - 22, hc[1] - 146, R + 28, 72, -.1, 0, 7); g.fill(); g.beginPath(); g.ellipse(hc[0] - 124, hc[1] - 34, 44, 66, .2, 0, 7); g.fill(); }
    if (o.typ === 'lustig') { g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(hc[0] - 100 + i * 20, hc[1] - 110 + i * 6); g.quadraticCurveTo(hc[0], hc[1] - 150 + i * 6, hc[0] + 90, hc[1] - 116 + i * 8); g.stroke(); } }
    if (o.typ === 'poisson') { g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(hc[0] + 10, hc[1] - 110, 40, 16, -.2, 0, 7); g.fill(); }
    g.restore(); el(g, hc[0], hc[1], R, R * .93, null, 10);
  }
  // Wangen, Sommersprossen
  g.fillStyle = 'rgba(240,120,120,.28)'; g.beginPath(); g.ellipse(fx - 66, fy + 52, 26, 15, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(fx + 74, fy + 50, 18, 13, 0, 0, 7); g.fill();
  // Augen
  const bl = Math.min(1, o.blink || 0), halb = o.halb || 0, aug = o.augen || 'normal';
  const augeY = fy - 18;
  if (aug === 'spirale') {
    for (const [ex, s] of [[fx - 40, 1], [fx + 40, .88]]) { el(g, ex, augeY, 30 * s, 34 * s, '#fff', 6); g.beginPath(); for (let k = 0; k < 40; k++) { const a = k * .45 + t * 9 * (ex < fx ? 1 : -1), r = k * .6 * s; g.lineTo(ex + Math.cos(a) * r, augeY + Math.sin(a) * r); } g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); }
  } else if (aug === 'zu' || aug === 'schlaf') {
    for (const [ex, s] of [[fx - 40, 1], [fx + 40, .88]]) {
      g.beginPath(); if (aug === 'zu') g.arc(ex, augeY + 8, 22 * s, Math.PI * 1.1, Math.PI * 1.9); else { g.moveTo(ex - 22 * s, augeY + 4); g.quadraticCurveTo(ex, augeY + 14, ex + 22 * s, augeY + 4); }
      g.lineWidth = 8; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke();
    }
  } else {
    const gross = aug === 'gross';
    for (const [ex, s] of [[fx - 40, 1], [fx + 40, .88]]) {
      const ry = (gross ? 42 : 33) * s, rx = (gross ? 34 : 26) * s;
      el(g, ex, augeY, rx, ry, '#ffffff', 6);
      g.save(); g.beginPath(); g.ellipse(ex, augeY, rx, ry, 0, 0, 7); g.clip();
      const pr = gross ? 8 : 13;
      el(g, ex + 6 + lk[0] * 9, augeY + 4 + lk[1] * 10, pr * s, (pr + 2) * s, OL, 0);
      el(g, ex + 9 + lk[0] * 9, augeY - 1 + lk[1] * 10, 4, 4, '#fff', 0);
      let lid = Math.max(bl, halb, ex < fx ? (o.gelaehmt || 0) * .45 : 0);
      if (aug === 'boese') lid = Math.max(lid, .35);
      if (lid > 0) {
        g.fillStyle = kopfFarbe === '#fbfaf6' ? '#efe9df' : kopfFarbe;
        if (aug === 'boese') { g.beginPath(); const inn = ex < fx ? 1 : -1; g.moveTo(ex - rx - 2, augeY - ry - 2); g.lineTo(ex + rx + 2, augeY - ry - 2); g.lineTo(ex + rx + 2, augeY - ry + ry * 2 * lid * (inn > 0 ? 1.6 : .6)); g.lineTo(ex - rx - 2, augeY - ry + ry * 2 * lid * (inn > 0 ? .6 : 1.6)); g.closePath(); g.fill(); }
        else g.fillRect(ex - 40, augeY - ry - 2, 80, (ry * 2 + 4) * lid);
      }
      g.restore();
      if (lid > .02 && aug !== 'boese') ln(g, [[ex - rx, augeY - ry + (ry * 2) * lid], [ex + rx, augeY - ry + (ry * 2) * lid]], 6);
      el(g, ex, augeY, rx, ry, null, 6);
    }
  }
  if (o.typ === 'kapitaen' && v === 0) { // Augenklappe
    ln(g, [[fx - 150, fy - 90], [fx + 90, fy - 10]], 6); el(g, fx + 40, augeY, 30, 28, OL, 0);
  }
  // Brauen
  const br = o.brauen || 0, bh = o.brauenHoch || 0;
  const bcol = o.typ === 'caesar' || o.typ === 'koenig' || o.typ === 'prinz' ? (o.alt ? '#6e6258' : '#3a2416') : o.typ === 'vater' || o.typ === 'schreiber' ? '#bdb6ac' : o.typ === 'waechter' ? '#a8501e' : OL, bw = o.typ === 'kapitaen' ? 15 : 10;
  ln(g, [[fx - 70, fy - 66 - bh + br * 4], [fx - 16, fy - 66 - bh - br * 16]], bw, bcol);
  ln(g, [[fx + 18, fy - 64 - bh - br * 16 - (o.brauePlus || 0)], [fx + 64, fy - 62 - bh + br * 4 - (o.brauePlus || 0) * 1.4]], bw, bcol);
  // Nase (Caesar: markante Römernase)
  g.beginPath();
  if (o.typ === 'caesar' || o.typ === 'koenig' || o.typ === 'waechter') { g.moveTo(fx + 4, fy + 2); g.quadraticCurveTo(fx + 46, fy + 30, fx + 12, fy + 44); }
  else { g.moveTo(fx + 4, fy + 16); g.quadraticCurveTo(fx + 30, fy + 26, fx + 8, fy + 40); }
  g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  // Mund
  const m = o.mund || { art: 'smile', auf: 0, smile: .5 };
  const mx = fx + 6, my = fy + 76;
  if (m.art === 'o') { el(g, mx, my, 16 + m.auf * 6, 18 + m.auf * 18, '#5a1e24', 6); }
  else if (m.art === 'grimasse') {
    g.beginPath(); g.roundRect(mx - 50, my - 22, 100, 44, 14); fs(g, '#fffef8', 7);
    for (let i = -2; i <= 2; i++) ln(g, [[mx + i * 18, my - 22], [mx + i * 18, my + 22]], 4);
    ln(g, [[mx - 50, my], [mx + 50, my]], 4);
  } else if (m.art === 'schrei') {
    g.beginPath(); g.moveTo(mx - 50, my - 18); g.lineTo(mx + 50, my - 18); g.quadraticCurveTo(mx + 46, my + 60 * (m.auf || 1), mx, my + 64 * (m.auf || 1)); g.quadraticCurveTo(mx - 46, my + 60 * (m.auf || 1), mx - 50, my - 18); fs(g, '#5a1e24', 7);
    g.save(); g.clip(); g.fillStyle = '#fff'; g.fillRect(mx - 50, my - 20, 100, 18); g.fillStyle = '#e0626e'; g.beginPath(); g.ellipse(mx, my + 56 * (m.auf || 1), 28, 18, 0, 0, 7); g.fill(); g.restore();
    g.beginPath(); g.moveTo(mx - 50, my - 18); g.lineTo(mx + 50, my - 18); g.quadraticCurveTo(mx + 46, my + 60 * (m.auf || 1), mx, my + 64 * (m.auf || 1)); g.quadraticCurveTo(mx - 46, my + 60 * (m.auf || 1), mx - 50, my - 18); fs(g, null, 7);
  } else if (m.art === 'fratze') { // unheimliches, viel zu breites Lächeln
    const w = 74, b = 16 + (m.auf || 0) * 26;
    if (o.ringe) for (const sx of [-1, 1]) { g.save(); g.globalAlpha = .45; g.beginPath(); g.ellipse(fx + 6 + sx * 44, fy + 12, 34, 16, 0, 0, Math.PI); g.lineWidth = 9; g.strokeStyle = '#5a5060'; g.stroke(); g.restore(); }
    g.beginPath(); g.moveTo(mx - w, my - 22); g.quadraticCurveTo(mx, my + 34, mx + w, my - 22); g.quadraticCurveTo(mx, my + 34 + b, mx - w, my - 22); fs(g, '#fffef4', 7);
    g.save(); g.clip(); for (let i = -5; i <= 5; i++) ln(g, [[mx + i * 13, my - 30], [mx + i * 13, my + 60]], 3); ln(g, [[mx - w, my + 6 + b * .3], [mx + w, my + 6 + b * .3]], 3); g.restore();
    for (const sx of [-1, 1]) ln(g, [[mx + sx * (w - 6), my - 30], [mx + sx * (w + 8), my - 14]], 6);
  } else if (m.art === 'grinsen') { // schiefes, gefährliches Grinsen
    g.beginPath(); g.moveTo(mx - 40, my + 4); g.quadraticCurveTo(mx + 6, my + 22, mx + 48, my - 16); g.lineWidth = 7; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke();
    ln(g, [[mx + 44, my - 24], [mx + 52, my - 8]], 6);
  } else {
    const s = m.smile ?? .5, w = 44, a = m.auf || 0;
    g.beginPath(); g.moveTo(mx - w, my - s * 14); g.quadraticCurveTo(mx, my + s * 30, mx + w, my - s * 14);
    if (a > .05) {
      g.quadraticCurveTo(mx, my + s * 30 + a * 50, mx - w, my - s * 14); fs(g, '#5a1e24', 7);
      g.save(); g.clip(); g.fillStyle = '#e0626e'; g.beginPath(); g.ellipse(mx, my + s * 30 + a * 40, 24, 14, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.fillRect(mx - w, my - s * 14 - 4, w * 2, 14 + s * 8);
      if (o.goldzahn) { g.fillStyle = '#e0b84a'; g.fillRect(mx + 8, my - s * 14 - 4, 14, 14 + s * 8); }
      g.restore();
      g.beginPath(); g.moveTo(mx - w, my - s * 14); g.quadraticCurveTo(mx, my + s * 30, mx + w, my - s * 14); g.quadraticCurveTo(mx, my + s * 30 + a * 50, mx - w, my - s * 14); fs(g, null, 7);
    } else { g.lineWidth = 7; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); }
  }
  if (o.typ === 'joker') {
    for (const [ex, s2] of [[fx - 40, 1], [fx + 40, .88]]) { g.beginPath(); g.moveTo(ex, augeY - 70 * s2); g.lineTo(ex + 14 * s2, augeY - 40 * s2); g.lineTo(ex, augeY - 14); g.lineTo(ex - 14 * s2, augeY - 40 * s2); g.closePath(); g.fillStyle = '#5a2a78'; g.fill();
      g.beginPath(); g.moveTo(ex, augeY + 30); g.lineTo(ex + 12 * s2, augeY + 58); g.lineTo(ex, augeY + 90 * s2); g.lineTo(ex - 12 * s2, augeY + 58); g.closePath(); g.fill(); }
    if (o.gluehen) { g.save(); g.globalAlpha = Math.min(1, o.gluehen); g.shadowColor = '#c88aff'; g.shadowBlur = 40; for (const [ex, s2] of [[fx - 40, 1], [fx + 40, .88]]) el(g, ex + 6, augeY + 2, 12 * s2, 14 * s2, '#f0dcff', 0); g.restore(); }
  }
  if (o.brille) { for (const [ex, s] of [[fx - 40, 1], [fx + 40, .88]]) { g.beginPath(); g.roundRect(ex - 36 * s, augeY - 32, 72 * s, 60, 14); g.lineWidth = 8; g.strokeStyle = OL; g.stroke(); g.fillStyle = 'rgba(200,225,255,.15)'; g.fill(); } ln(g, [[fx - 4, augeY - 8], [fx + 8, augeY - 8]], 7); ln(g, [[fx - 76, augeY - 12], [hc[0] - R + 14, augeY - 22]], 7); }
  if (o.schwellung > 0) { const k = Math.min(1, o.schwellung); g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R, R * .93, 0, 0, 7); g.clip(); g.globalAlpha = .55 * k; const sg2 = g.createRadialGradient(fx - 70, fy + 30, 10, fx - 70, fy + 30, 120); sg2.addColorStop(0, '#e2504a'); sg2.addColorStop(1, 'rgba(226,80,74,0)'); g.fillStyle = sg2; g.fillRect(0, 0, 512, 1024); g.restore();
    g.beginPath(); g.moveTo(hc[0] - R + 6, hc[1] - 40); g.quadraticCurveTo(hc[0] - R - 30 * k, hc[1] + 40, hc[0] - R + 30, hc[1] + 110); g.lineWidth = 9; g.strokeStyle = OL; g.stroke(); }
  if (o.gelaehmt > 0) { ln(g, [[fx - 70, fy + 70], [fx - 40, fy + 92]], 6, `rgba(27,23,32,${o.gelaehmt})`); }
  // Kapitänsbart
  if (o.typ === 'kapitaen') {
    g.beginPath(); g.moveTo(fx - 60, fy + 50); g.bezierCurveTo(fx - 80, fy + 150, fx + 20, fy + 190, fx + 40, fy + 175); g.bezierCurveTo(fx + 80, fy + 170, fx + 100, fy + 110, fx + 86, fy + 50);
    g.quadraticCurveTo(fx + 50, fy + 120 + (m.auf || 0) * 30, fx + 6, fy + 118 + (m.auf || 0) * 30); g.quadraticCurveTo(fx - 30, fy + 120, fx - 60, fy + 50); fs(g, '#1f1a1a', 6);
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(fx + 8, fy + 48); g.bezierCurveTo(fx + 8 + s * 30, fy + 34, fx + 8 + s * 70, fy + 46, fx + 8 + s * 84, fy + 72); g.bezierCurveTo(fx + 8 + s * 60, fy + 64, fx + 8 + s * 40, fy + 74, fx + 8, fy + 60); fs(g, '#1f1a1a', 5); }
  }
  const bart = o.bart ?? (BART[o.typ] || (o.typ === 'haendler' && v % 2 ? 'schnurr' : null));
  if (bart) {
    const bc2 = bart === 'walross' ? '#6a5a4e' : o.typ === 'lustig' ? '#1c1a1e' : '#3a2a22', my2 = fy + 56 + (m.auf || 0) * 4;
    if (bart === 'duenn') for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(fx + 8, my2); g.quadraticCurveTo(fx + 8 + sd * 30, my2 - 6, fx + 8 + sd * 54, my2 + 4); g.lineWidth = 9; g.strokeStyle = bc2; g.lineCap = 'round'; g.stroke(); }
    else { const w = bart === 'walross' ? 1.3 : 1; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(fx + 8, my2 - 10); g.bezierCurveTo(fx + 8 + sd * 34 * w, my2 - 22, fx + 8 + sd * 70 * w, my2 - 6, fx + 8 + sd * 80 * w, my2 + 26 * w); g.bezierCurveTo(fx + 8 + sd * 50 * w, my2 + 14, fx + 8 + sd * 30, my2 + 12, fx + 8, my2 + 6); fs(g, bc2, 5); } }
  }
  if (o.typ === 'vater' || o.typ === 'schreiber') {
    g.beginPath(); g.moveTo(fx - 80, fy + 30); g.bezierCurveTo(fx - 90, fy + 170, fx - 10, fy + 220, fx + 20, fy + 215); g.bezierCurveTo(fx + 80, fy + 200, fx + 110, fy + 130, fx + 96, fy + 30);
    g.quadraticCurveTo(fx + 56, fy + 110 + (m.auf || 0) * 30, fx + 6, fy + 108 + (m.auf || 0) * 30); g.quadraticCurveTo(fx - 36, fy + 110, fx - 80, fy + 30); fs(g, '#e4ded4', 6);
    g.strokeStyle = 'rgba(120,110,100,.5)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(fx - 40 + i * 25, fy + 120); g.quadraticCurveTo(fx - 36 + i * 25, fy + 160, fx - 30 + i * 22, fy + 195); g.stroke(); }
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(fx + 8, fy + 50); g.bezierCurveTo(fx + 8 + s * 30, fy + 38, fx + 8 + s * 66, fy + 52, fx + 8 + s * 76, fy + 78); g.bezierCurveTo(fx + 8 + s * 50, fy + 66, fx + 8 + s * 34, fy + 74, fx + 8, fy + 62); fs(g, '#e4ded4', 5); }
  }
  if (o.typ === 'waechter') {
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(fx + 8, fy + 46); g.bezierCurveTo(fx + 8 + s * 40, fy + 30, fx + 8 + s * 80, fy + 60, fx + 8 + s * 82, fy + 130); g.bezierCurveTo(fx + 8 + s * 60, fy + 90, fx + 8 + s * 36, fy + 72, fx + 8, fy + 64); fs(g, '#c4622a', 6); }
  }
  if (o.alt) { g.strokeStyle = 'rgba(60,50,50,.45)'; g.lineWidth = 3; for (const ex of [fx - 40, fx + 40]) { g.beginPath(); g.arc(ex, augeY + 30, 18, .3, 2.8); g.stroke(); } g.beginPath(); g.moveTo(fx - 50, fy - 96); g.lineTo(fx + 40, fy - 98); g.stroke();
    g.fillStyle = 'rgba(150,140,130,.5)'; for (let i = 0; i < 50; i++) { const a = i * 2.4, r = (i * 37 % 100) / 100; g.beginPath(); g.arc(fx + 10 + Math.cos(a) * 100 * r, fy + 95 + Math.sin(a) * 45 * r, 2.4, 0, 7); g.fill(); } }
  // Ohrring
  if (o.typ === 'pirat' || o.typ === 'kapitaen') { g.beginPath(); g.arc(hc[0] - 92, hc[1] + 62, 13, 0, 7); g.lineWidth = 6; g.strokeStyle = '#e0b84a'; g.stroke(); }
  // Schweiß / Tränen / Lachtränen
  if (o.schweiss > 0) {
    for (let i = 0; i < 3; i++) {
      const ph = (t * 1.4 + i / 3) % 1, a = o.schweiss * Math.sin(ph * Math.PI); if (a < .05) continue;
      g.save(); g.globalAlpha = a; const sx = hc[0] - 120 + i * 20 + (i === 2 ? 230 : 0), sy = hc[1] - 70 + ph * 90;
      g.beginPath(); g.moveTo(sx, sy - 22); g.quadraticCurveTo(sx + 16, sy, sx, sy + 10); g.quadraticCurveTo(sx - 16, sy, sx, sy - 22); fs(g, '#8fd3ff', 5); g.restore();
    }
  }
  if (o.traenen > 0) {
    for (const [ex, d] of [[fx - 40, -1], [fx + 40, 1]]) for (let i = 0; i < 4; i++) {
      const ph = (t * 3 + i / 4) % 1; g.save(); g.globalAlpha = o.traenen * (1 - ph);
      el(g, ex + d * (20 + ph * 140), fy - 10 - Math.sin(ph * Math.PI) * 60 + ph * 60, 10, 13, '#8fd3ff', 4); g.restore();
    }
  }
  if (o.wut > 0) { // Zornesader
    g.save(); g.globalAlpha = o.wut; g.translate(hc[0] - 70, hc[1] - 80); g.strokeStyle = '#d4272f'; g.lineWidth = 7;
    for (const [a, b] of [[[-16, -4], [-4, -4]], [[4, -4], [16, -4]], [[-4, -16], [-4, -4]], [[4, 4], [4, 16]], [[-16, 4], [-4, 4]], [[4, -16], [4, -4]]]) { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(0, 0, ...b); g.stroke(); }
    g.restore();
  }
  // Vollbart
  if (o.vollbart) { const bc3 = o.vollbart === true ? '#5a3a22' : o.vollbart; g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R - 2, R * .93 - 2, 0, 0, 7); g.clip();
    g.beginPath(); g.moveTo(hc[0] - R, fy + 10); g.quadraticCurveTo(fx - 40, fy + 40, fx - 30, fy + 50); g.quadraticCurveTo(fx + 6, fy + 40, fx + 50, fy + 50); g.quadraticCurveTo(fx + 70, fy + 30, hc[0] + R, fy + 0); g.lineTo(hc[0] + R, hc[1] + R); g.lineTo(hc[0] - R, hc[1] + R); g.closePath();
    g.ellipse(fx + 6, fy + 76, 30, 16, 0, 0, 7); g.fillStyle = bc3; g.fill('evenodd'); g.restore(); el(g, hc[0], hc[1], R, R * .93, null, 10); }
  // Kettenhaube / Helme
  if (o.kette || o.helm === 'nasal') { if (!MESHPAT) MESHPAT = g.createPattern(MESH, 'repeat');
    g.save(); g.beginPath(); g.rect(-200, -200, 1200, 1400); g.ellipse(fx + 4, fy + 24, 108, 126, 0, 0, 7); g.clip('evenodd');
    g.beginPath(); g.ellipse(hc[0], hc[1] + 4, R + 14, R * .93 + 14, 0, 0, 7); g.fillStyle = MESHPAT; g.fill();
    g.beginPath(); g.moveTo(hc[0] - R + 6, hc[1] + 60); g.lineTo(hc[0] - R - 34, hc[1] + 205); g.quadraticCurveTo(hc[0], hc[1] + 235, hc[0] + R + 34, hc[1] + 205); g.lineTo(hc[0] + R - 6, hc[1] + 60); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = OL; g.stroke(); g.restore();
    g.beginPath(); g.ellipse(fx + 4, fy + 24, 108, 126, 0, 0, 7); g.lineWidth = 8; g.strokeStyle = OL; g.stroke();
    g.beginPath(); g.ellipse(hc[0], hc[1] + 4, R + 14, R * .93 + 14, 0, Math.PI * .8, Math.PI * 2.2); g.lineWidth = 10; g.stroke(); }
  if (o.helm === 'nasal') {
    g.beginPath(); g.moveTo(hc[0] - R - 16, hc[1] - 50); g.quadraticCurveTo(hc[0] - R, hc[1] - 200, hc[0] + 10, hc[1] - 230); g.quadraticCurveTo(hc[0] + R, hc[1] - 200, hc[0] + R + 16, hc[1] - 50); g.closePath();
    const hg = g.createLinearGradient(hc[0] - R, 0, hc[0] + R, 0); hg.addColorStop(0, '#6a6e76'); hg.addColorStop(.4, '#e4e8ee'); hg.addColorStop(1, '#7a7e86'); g.fillStyle = hg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
    ln(g, [[hc[0] - R - 14, hc[1] - 56], [hc[0] + R + 14, hc[1] - 56]], 22); ln(g, [[hc[0] - R - 12, hc[1] - 56], [hc[0] + R + 12, hc[1] - 56]], 12, '#b8bcc4');
    g.beginPath(); g.rect(fx - 6, hc[1] - 60, 24, 110); fs(g, '#b8bcc4', 7); }
  if (o.helm === 'topf') {
    const hw = R + 24, top = hc[1] - R - 18, bot = hc[1] + R * .93 + 30;
    g.beginPath(); g.moveTo(hc[0] - hw, top + 20); g.quadraticCurveTo(hc[0] - hw, top, hc[0] - hw + 30, top); g.lineTo(hc[0] + hw - 30, top); g.quadraticCurveTo(hc[0] + hw, top, hc[0] + hw, top + 20); g.lineTo(hc[0] + hw - 10, bot); g.lineTo(hc[0] - hw + 10, bot); g.closePath();
    const hg = g.createLinearGradient(hc[0] - hw, 0, hc[0] + hw, 0); hg.addColorStop(0, '#5a5e66'); hg.addColorStop(.45, '#e8ecf2'); hg.addColorStop(.6, '#c8ccd4'); hg.addColorStop(1, '#6a6e76'); g.fillStyle = hg; g.fill(); g.lineWidth = 11; g.strokeStyle = OL; g.stroke();
    const sy = fy - 22; g.beginPath(); g.roundRect(hc[0] - hw + 16, sy - 9, hw * 2 - 32, 18, 6); g.fillStyle = '#121216'; g.fill();
    g.beginPath(); g.rect(fx - 4, sy + 9, 16, bot - sy - 30); fs(g, '#d8dce4', 5); ln(g, [[hc[0] - hw + 12, sy + 24], [hc[0] + hw - 12, sy + 24]], 9, '#9a9ea6');
    for (let i = 0; i < 5; i++) for (const sd of [-1, 1]) el(g, fx + 4 + sd * (34 + i * 16), sy + 70 + (i % 2) * 14, 4, 4, '#121216', 0);
    if (o.delle) { g.beginPath(); g.moveTo(hc[0] - 40, top + 4); g.quadraticCurveTo(hc[0], top + 50, hc[0] + 60, top + 6); g.lineWidth = 7; g.strokeStyle = 'rgba(0,0,0,.45)'; g.stroke(); }
    if (o.helmFarbe) { g.beginPath(); g.moveTo(hc[0] - 30, top); g.quadraticCurveTo(hc[0] - 60, top - 80, hc[0] - 10 + Math.sin(t * 6) * 10, top - 120); g.quadraticCurveTo(hc[0] + 40, top - 70, hc[0] + 30, top); g.closePath(); fs(g, o.helmFarbe, 7); } }
  // Kopfbedeckung vorne
  if (o.typ === 'caesar') {
    // Lorbeerkranz
    const n = 9;
    for (const side of [0, 1]) for (let i = 0; i < n; i++) {
      const a = Math.PI * (1.08 + i / (n - 1) * .84), px = hc[0] + Math.cos(a) * (R - 6), py = hc[1] - 18 + Math.sin(a) * (R * .82);
      g.save(); g.translate(px, py); g.rotate(a + Math.PI / 2 + (side ? .5 : -.5)); g.beginPath(); g.ellipse(0, -16, 9, 22, 0, 0, 7); fs(g, side ? '#5f8f3a' : '#4a7a2e', 4); g.restore();
    }
    if (o.glanz > 0) { g.save(); g.globalAlpha = o.glanz; g.translate(hc[0] + 70, hc[1] - 130); g.fillStyle = '#fff6c0'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, r = i % 2 ? 10 : 36; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.restore(); }
  } else if (o.typ === 'pirat' || o.typ === 'kapitaen') {
    const bc = o.typ === 'kapitaen' ? '#1f1f24' : ['#c2412f', '#2f6a9a', '#3f7a3a'][v % 3];
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R + 2, R * .93 + 2, 0, 0, 7); g.clip();
    g.beginPath(); g.ellipse(hc[0] + 6, hc[1] - 150, R + 40, 120, -.12, 0, 7); fs(g, bc, 8);
    g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(hc[0] - 100 + i * 26, hc[1] - 70 - (i % 2) * 18 - Math.abs(i - 4) * 4, 6, 0, 7); g.fill(); }
    g.restore();
    el(g, hc[0], hc[1], R, R * .93, null, 10);
    el(g, hc[0] - R + 16, hc[1] - 44, 20, 16, bc, 6);
    if (o.typ === 'kapitaen') { // Dreispitz-artiger Hut
      g.beginPath(); g.moveTo(hc[0] - 200, hc[1] - 90); g.quadraticCurveTo(hc[0], hc[1] - 40, hc[0] + 210, hc[1] - 100); g.quadraticCurveTo(hc[0] + 120, hc[1] - 150, hc[0] + 100, hc[1] - 210); g.quadraticCurveTo(hc[0], hc[1] - 260, hc[0] - 110, hc[1] - 210); g.quadraticCurveTo(hc[0] - 120, hc[1] - 140, hc[0] - 200, hc[1] - 90); fs(g, '#1f1f24', 8);
      ln(g, [[hc[0] - 170, hc[1] - 92], [hc[0] + 180, hc[1] - 100]], 8, '#e0b84a');
    }
  } else if (o.typ === 'koenig' || o.typ === 'vater') {
    // Diadem: Stoffband mit flatternden Bändern (Vater: Gold)
    const dc = o.typ === 'koenig' ? '#f4efe2' : '#e0b84a';
    for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(hc[0] - R + 10, hc[1] - 70); g.quadraticCurveTo(hc[0] - R - 60, hc[1] - 50 + k * 30 + Math.sin(t * 4 + k) * 14, hc[0] - R - 90 + Math.sin(t * 3 + k) * 10, hc[1] + 10 + k * 40); g.lineTo(hc[0] - R - 66, hc[1] + 6 + k * 34); g.quadraticCurveTo(hc[0] - R - 30, hc[1] - 40 + k * 20, hc[0] - R + 14, hc[1] - 54); g.closePath(); fs(g, dc, 6); }
    g.beginPath(); g.moveTo(hc[0] - R + 4, hc[1] - 66); g.quadraticCurveTo(hc[0], hc[1] - 112, hc[0] + R - 8, hc[1] - 74); g.lineWidth = 30; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); g.lineWidth = 20; g.strokeStyle = dc; g.stroke();
    if (o.typ === 'vater') for (let i = 0; i < 5; i++) { const x = hc[0] - 80 + i * 40; g.beginPath(); g.moveTo(x - 14, hc[1] - 92 + Math.abs(i - 2) * 6); g.lineTo(x, hc[1] - 130 + Math.abs(i - 2) * 6); g.lineTo(x + 14, hc[1] - 92 + Math.abs(i - 2) * 6); g.closePath(); fs(g, '#e0b84a', 5); }
    else { el(g, hc[0] - R + 8, hc[1] - 66, 12, 12, '#e0b84a', 5); }
    if (o.glanz > 0) { g.save(); g.globalAlpha = o.glanz; g.translate(hc[0] + 70, hc[1] - 130); g.fillStyle = '#fff6c0'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, r = i % 2 ? 10 : 36; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.restore(); }
  } else if (o.typ === 'prinz') {
    g.beginPath(); g.moveTo(hc[0] - R + 4, hc[1] - 66); g.quadraticCurveTo(hc[0], hc[1] - 110, hc[0] + R - 8, hc[1] - 74); g.lineWidth = 18; g.strokeStyle = OL; g.stroke(); g.lineWidth = 10; g.strokeStyle = '#e0b84a'; g.stroke();
  } else if (o.typ === 'waechter') {
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R + 2, R * .93 + 2, 0, 0, 7); g.clip();
    g.beginPath(); g.ellipse(hc[0], hc[1] - 104, R + 24, 112, 0, 0, 7); fs(g, '#b08a3a', 8);
    g.strokeStyle = 'rgba(90,60,20,.5)'; g.lineWidth = 5; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(hc[0] + i * 34, hc[1] - 200); g.quadraticCurveTo(hc[0] + i * 40, hc[1] - 120, hc[0] + i * 44, hc[1] - 50); g.stroke(); }
    g.restore();
    g.beginPath(); g.moveTo(hc[0] - R - 8, hc[1] - 44); g.quadraticCurveTo(hc[0], hc[1] - 74, hc[0] + R + 8, hc[1] - 48); g.lineWidth = 20; g.strokeStyle = OL; g.stroke(); g.lineWidth = 11; g.strokeStyle = '#d9b45a'; g.stroke();
    ln(g, [[hc[0] - 10, hc[1] - R * .93 - 4], [hc[0] - 10, hc[1] - R * .93 - 40]], 16); el(g, hc[0] - 10, hc[1] - R * .93 - 48, 18, 16, '#d9b45a', 6);
    g.beginPath(); g.moveTo(hc[0] - 110, hc[1] - 34); g.lineTo(hc[0] - 92, hc[1] + 80); g.lineTo(hc[0] - 140, hc[1] + 50); g.lineTo(hc[0] - 150, hc[1] - 20); g.closePath(); fs(g, '#b08a3a', 6);
    el(g, hc[0], hc[1], R, R * .93, null, 10);
  } else if (o.typ === 'soldat') {
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R + 2, R * .93 + 2, 0, 0, 7); g.clip();
    g.beginPath(); g.ellipse(hc[0], hc[1] - 110, R + 20, 110, 0, 0, 7); fs(g, '#c9a24a', 8);
    g.restore();
    g.beginPath(); g.moveTo(hc[0] - R - 6, hc[1] - 50); g.quadraticCurveTo(hc[0], hc[1] - 70, hc[0] + R + 6, hc[1] - 50); g.lineWidth = 16; g.strokeStyle = OL; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#e0c060'; g.stroke();
    g.beginPath(); g.moveTo(hc[0] - 100, hc[1] - 40); g.lineTo(hc[0] - 80, hc[1] + 70); g.lineTo(hc[0] - 128, hc[1] + 40); g.lineTo(hc[0] - 140, hc[1] - 30); g.closePath(); fs(g, '#c9a24a', 6);
    el(g, hc[0], hc[1], R, R * .93, null, 10);
  }
  { const ha = o.hut === undefined ? HUT[o.typ] : o.hut; if (ha) hut(g, hc, ha, o.hutFarbe || (o.typ === 'haendler' ? ['#5a5048', '#3a3a40', '#6a5a3a', '#4a4038'][v % 4] : o.typ === 'pariser' ? ['#2a2a44', '#5a1e24', '#1d1b20', '#3a4a2a'][v % 4] : null)); }
  g.restore(); // Kopf
  if (o.armV) arm(g, shV, o.armV[0], o.armV[1], aermel, o.itemV, o.handV, t, false);
  g.restore(); // lean
  g.restore();
  if (o.silhouette) { g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = o.silhouette; g.fillRect(0, 0, CW, CH); g.restore(); }
}
