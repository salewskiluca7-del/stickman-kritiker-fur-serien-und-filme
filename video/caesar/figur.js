// 2D-Cartoon-Figuren (eigene Designs) für "Caesar und die Piraten".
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
};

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

function arm(g, S, a1, a2, col, item, handArt, t, back) {
  const E = [S[0] + Math.sin(a1) * 118, S[1] + Math.cos(a1) * 118];
  const H = [E[0] + Math.sin(a1 + a2) * 112, E[1] + Math.cos(a1 + a2) * 112];
  g.beginPath(); g.moveTo(...S); g.quadraticCurveTo(E[0] * 1.15 - (S[0] + H[0]) * .075, E[1] * 1.15 - (S[1] + H[1]) * .075, ...H);
  g.lineWidth = 15; g.strokeStyle = back ? '#2c2734' : OL; g.lineCap = 'round'; g.stroke();
  const sl = [S[0] + Math.sin(a1) * 46, S[1] + Math.cos(a1) * 46];
  ln(g, [S, sl], 42, OL); ln(g, [S, sl], 30, col);
  const ha = a1 + a2;
  if (item === 'rolle') rolle(g, H[0] + 40, H[1] - 30, .9, -.1);
  if (item === 'note20') rolle(g, H[0] + 30, H[1] - 60, 1.1, -.08, 'XX');
  if (item === 'saebel') saebel(g, H[0], H[1], ha - Math.PI + .2);
  if (item === 'becher') becher(g, H[0] + 4, H[1] - 6);
  if (item === 'traube') traube(g, H[0], H[1] + 14);
  if (item === 'wedel') wedel(g, H[0], H[1], t);
  if (item === 'beutel') beutel(g, H[0], H[1] + 10);
  if (item === 'schild') { schild(g, H[0] + 10, H[1] - 20); return H; }
  hand(g, H, ha, handArt, back);
  if (item === 'tafel') { g.save(); g.translate(H[0] + 30, H[1] - 20); g.rotate(-.2); g.beginPath(); g.rect(-50, -36, 100, 72); fs(g, '#a8763e', 6); g.fillStyle = '#3a2a1a'; g.fillRect(-40, -26, 80, 52); g.restore(); }
  return H;
}

// o: {typ, farbe, flip, bob, lean, tilt, look, blink, halb, augen:'zu'|'gross'|'schlaf'|'boese', mund:{art,auf,smile}, brauen, brauenHoch,
//     armV:[a1,a2], armH, itemV, itemH, handV, handH, walk, phase, sitz, schweiss, traenen, rot (rotes Gesicht), t, variante, silhouette}
export function figur(g, o) {
  const t = o.t || 0, T = TYP[o.typ] || TYP.pirat, v = o.variante || 0;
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
  } else {
    for (const i of [1, 0]) {
      const k = [hip[0] + 150, hip[1] - 10 + i * 12], f = [k[0] + 40 + (o.zappeln ? Math.sin(t * 20 + i) * 10 : 0), k[1] + 150];
      ln(g, [[hip[0], hip[1] + i * 10], k, f], 15, i ? OL : '#2c2734');
      schuh(f, i);
    }
  }

  g.save(); g.translate(hip[0], hip[1]); g.rotate(lean); g.translate(-hip[0], -hip[1]);
  const neck = [256, hip[1] - 245];
  const shV = [neck[0] + 26, neck[1] + 36], shH = [neck[0] - 26, neck[1] + 36];
  if (o.armH) arm(g, shH, o.armH[0], o.armH[1], aermel, o.itemH, o.handH, t, true);

  // --- Rumpf
  const rumpf = () => {
    g.beginPath();
    g.moveTo(neck[0] - 62, neck[1] + 20);
    g.bezierCurveTo(neck[0] - 70, neck[1] + 120, hip[0] - 92, hip[1] - 60, hip[0] - 78, hip[1] + 8 + (o.typ === 'caesar' ? 40 : 0));
    g.quadraticCurveTo(hip[0], hip[1] + 34 + (o.typ === 'caesar' ? 50 : 0), hip[0] + 82, hip[1] + 8 + (o.typ === 'caesar' ? 40 : 0));
    g.bezierCurveTo(hip[0] + 96, hip[1] - 60, neck[0] + 74, neck[1] + 120, neck[0] + 62, neck[1] + 20);
    g.quadraticCurveTo(neck[0], neck[1] - 6, neck[0] - 62, neck[1] + 20);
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
  const kopfFarbe = o.rot ? `rgb(255,${250 - o.rot * 120},${246 - o.rot * 140})` : '#fbfaf6';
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
  // Wangen, Sommersprossen
  g.fillStyle = 'rgba(240,120,120,.28)'; g.beginPath(); g.ellipse(fx - 66, fy + 52, 26, 15, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(fx + 74, fy + 50, 18, 13, 0, 0, 7); g.fill();
  // Augen
  const bl = Math.min(1, o.blink || 0), halb = o.halb || 0, aug = o.augen || 'normal';
  const augeY = fy - 18;
  if (aug === 'zu' || aug === 'schlaf') {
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
      let lid = Math.max(bl, halb);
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
  const bcol = o.typ === 'caesar' ? '#3a2416' : OL, bw = o.typ === 'kapitaen' ? 15 : 10;
  ln(g, [[fx - 70, fy - 66 - bh + br * 4], [fx - 16, fy - 66 - bh - br * 16]], bw, bcol);
  ln(g, [[fx + 18, fy - 64 - bh - br * 16 - (o.brauePlus || 0)], [fx + 64, fy - 62 - bh + br * 4 - (o.brauePlus || 0) * 1.4]], bw, bcol);
  // Nase (Caesar: markante Römernase)
  g.beginPath();
  if (o.typ === 'caesar') { g.moveTo(fx + 4, fy + 2); g.quadraticCurveTo(fx + 46, fy + 30, fx + 12, fy + 44); }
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
  // Kapitänsbart
  if (o.typ === 'kapitaen') {
    g.beginPath(); g.moveTo(fx - 60, fy + 50); g.bezierCurveTo(fx - 80, fy + 150, fx + 20, fy + 190, fx + 40, fy + 175); g.bezierCurveTo(fx + 80, fy + 170, fx + 100, fy + 110, fx + 86, fy + 50);
    g.quadraticCurveTo(fx + 50, fy + 120 + (m.auf || 0) * 30, fx + 6, fy + 118 + (m.auf || 0) * 30); g.quadraticCurveTo(fx - 30, fy + 120, fx - 60, fy + 50); fs(g, '#1f1a1a', 6);
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(fx + 8, fy + 48); g.bezierCurveTo(fx + 8 + s * 30, fy + 34, fx + 8 + s * 70, fy + 46, fx + 8 + s * 84, fy + 72); g.bezierCurveTo(fx + 8 + s * 60, fy + 64, fx + 8 + s * 40, fy + 74, fx + 8, fy + 60); fs(g, '#1f1a1a', 5); }
  }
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
  } else if (o.typ === 'soldat') {
    g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R + 2, R * .93 + 2, 0, 0, 7); g.clip();
    g.beginPath(); g.ellipse(hc[0], hc[1] - 110, R + 20, 110, 0, 0, 7); fs(g, '#c9a24a', 8);
    g.restore();
    g.beginPath(); g.moveTo(hc[0] - R - 6, hc[1] - 50); g.quadraticCurveTo(hc[0], hc[1] - 70, hc[0] + R + 6, hc[1] - 50); g.lineWidth = 16; g.strokeStyle = OL; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#e0c060'; g.stroke();
    g.beginPath(); g.moveTo(hc[0] - 100, hc[1] - 40); g.lineTo(hc[0] - 80, hc[1] + 70); g.lineTo(hc[0] - 128, hc[1] + 40); g.lineTo(hc[0] - 140, hc[1] - 30); g.closePath(); fs(g, '#c9a24a', 6);
    el(g, hc[0], hc[1], R, R * .93, null, 10);
  }
  g.restore(); // Kopf
  if (o.armV) arm(g, shV, o.armV[0], o.armV[1], aermel, o.itemV, o.handV, t, false);
  g.restore(); // lean
  g.restore();
  if (o.silhouette) { g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = o.silhouette; g.fillRect(0, 0, CW, CH); g.restore(); }
}
