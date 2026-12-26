// Grundbausteine im 2D-Strichmännchen-Stil: Helfer, Figur, Gym, Kreatin-Beutel, Requisiten
const C = document.getElementById('c'), g = C.getContext('2d');
const W = 1080, H = 1920, OL = '#1d1b2e';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a)), sm = k => k * k * (3 - 2 * k), smr = k => k * k * k * (k * (k * 6 - 15) + 10);
const R = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const stp = (t, v0, ks) => { let v = v0, prev = v0; for (const [t0, val, d = .35] of ks) { v += (val - prev) * smr(seg(t, t0, t0 + d)); prev = val; } return v; };
const blinzel = (t, ts) => Math.max(0, ...ts.map(b => { const k = (t - b) / .16; return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; }));
const federn = (t, t0, a = 1, f = 18, d = 7) => t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.cos((t - t0) * f);
const auftauchen = (t, t0, d = .35) => { const k = seg(t, t0, t0 + d); return k <= 0 ? 0 : 1 + Math.sin(k * Math.PI) * .25 * (1 - k) + (k < 1 ? (sm(k) - 1) : 0); };

function pfad(pts, close = true) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); if (close) g.closePath(); }
function fs(fill, lw = 7, col = OL) { if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }
function ell(x, y, rx, ry, fill, lw = 7, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); fs(fill, lw); }
function linie(a, b, lw, col = OL) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); }
function rrect(x, y, w, h, r, fill, lw = 7) { g.beginPath(); g.roundRect(x, y, w, h, r); fs(fill, lw); }
function text(s, x, y, size, fill = '#fff', stroke = OL, lw = 0, weight = 900, align = 'center', font = 'Inter') {
  g.font = `${weight} ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle';
  if (lw) { g.lineWidth = lw; g.strokeStyle = stroke; g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillStyle = fill; g.fillText(s, x, y);
}
// Comic-Schild mit Federn: text an Position, poppt zum Zeitpunkt t0 auf
function popText(t, t0, s, x, y, size, fill, rot = 0, dauer = 99) {
  if (t < t0 || t > t0 + dauer) return;
  const k = auftauchen(t, t0, .3), aus = dauer < 99 ? 1 - seg(t, t0 + dauer - .2, t0 + dauer) : 1;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.globalAlpha = aus;
  text(s, 0, 0, size, fill, OL, size * .2); g.restore();
}
function sterne(x, y, t, n = 6, r = 120, col = '#ffe066') {
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + t * 1.5, rr = r * (.8 + .2 * Math.sin(t * 6 + i)), s = 14 + 6 * Math.sin(t * 8 + i * 2);
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    g.beginPath(); for (let j = 0; j < 8; j++) { const aa = j * Math.PI / 4, q = j % 2 ? s * .4 : s; g.lineTo(px + Math.cos(aa) * q, py + Math.sin(aa) * q); } g.closePath(); fs(col, 3);
  }
}
function strahlen(x, y, t, r = 1400, n = 16, c1 = 'rgba(255,190,80,.55)', c2 = 'rgba(255,240,170,.35)') {
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + t * .25, b = a + Math.PI / n;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); g.closePath();
    g.fillStyle = i % 2 ? c1 : c2; g.fill();
  }
}

// ---------- Figur ----------
const HAUT = '#f2d6b6', HAUT2 = '#dfb791', HAAR = '#3a2a24';
const KLEID = {
  hoodie: { a: '#86a886', b: '#6c8d6c', bein: '#4a4e6b', schuh: '#dcd6ca', arm: '#86a886' },
  gym: { a: '#f07a2a', b: '#d15f17', bein: HAUT, schuh: '#f4f4f4', arm: HAUT, hose: '#2f3550' },
};
const BRAUEN = { normal: [0, -4], traurig: [-16, 8], hoch: [-20, -14], wow: [-28, -24], boese: [14, -10] };
// o: x, y (Füße), s, h (Hüfthöhe), sq, atem, kipp, blick, blickY, laune, braue, zu, haende {-1:[x,y],1:[x,y]} lokal,
//    kleid, muskel (0..1), rot (Anstrengung), schweiss (Zeit oder null), flex
function figur(o) {
  const h = o.h ?? 200, sq = o.sq || 0, atem = o.atem || 0, kipp = o.kipp || 0, K = KLEID[o.kleid || 'gym'];
  g.save(); g.translate(o.x, o.y); g.scale(o.s || 1, o.s || 1);
  if (!o.keinSchatten) ell(0, 2, 160 * (1 + sq * .2), 22, 'rgba(20,15,40,.25)', 0);
  const bw = 140 * (1 + sq * .14) * (1 + (o.muskel || 0) * .06), bh = 180 * (1 - sq * .13) * (1 + atem * .012);
  const by = -h - bh + 8;
  // Beine
  for (const sd of [-1, 1]) {
    const hip = [sd * 50, -h + 10], fuss = [sd * 60, -16];
    const b = Math.sqrt(Math.max(0, 105 * 105 - (h / 2) ** 2)) * .9;
    const knie = [(hip[0] + fuss[0]) / 2 + sd * b * 1.6, (hip[1] + fuss[1]) / 2];
    for (const [lw, col] of [[30, OL], [16, K.bein]]) { g.beginPath(); g.moveTo(...hip); g.quadraticCurveTo(...knie, ...fuss); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); }
    ell(sd * 74, -12, 42, 20, K.schuh, 7);
    if (o.kleid !== 'hoodie') { g.beginPath(); g.moveTo(sd * 50, -14); g.lineTo(sd * 96, -18); g.lineWidth = 5; g.strokeStyle = '#f07a2a'; g.stroke(); }
  }
  // Körper
  g.save(); g.translate(0, by); g.rotate(kipp * .5);
  const bohne = () => { g.beginPath(); g.moveTo(0, -bh); g.bezierCurveTo(bw * .9, -bh, bw * 1.05, bh * .2, bw * .86, bh * .74); g.bezierCurveTo(bw * .6, bh * 1.06, -bw * .6, bh * 1.06, -bw * .86, bh * .74); g.bezierCurveTo(-bw * 1.05, bh * .2, -bw * .9, -bh, 0, -bh); };
  if (o.kleid === 'hoodie') ell(0, -bh * .86, bw * .74, 58, K.b, 7);
  bohne(); fs(K.a, 0);
  g.save(); bohne(); g.clip();
  ell(bw * .55, bh * .25, bw * .7, bh * 1.2, K.b, 0); ell(-bw * .25, -bh * .35, bw * .5, bh * .5, 'rgba(255,255,255,.12)', 0);
  if (o.kleid !== 'hoodie') {
    ell(0, -bh * 1.02, bw * .52, bh * .32, HAUT, 6);                       // Ausschnitt
    g.fillStyle = K.hose; g.fillRect(-bw * 1.2, bh * .58, bw * 2.4, bh); linie([-bw, bh * .58], [bw, bh * .58], 6);
    g.fillStyle = '#f4f4f4'; g.fillRect(bw * .6, bh * .6, 14, bh);
    // Blitz-Logo
    pfad([[8, -bh * .38], [-22, -bh * .02], [0, -bh * .02], [-12, bh * .26], [26, -bh * .12], [4, -bh * .12], [18, -bh * .38]]); fs('#fff', 4);
  }
  g.restore();
  bohne(); fs(null, 8);
  if (o.kleid === 'hoodie') {
    g.beginPath(); g.moveTo(-bw * .5, bh * .3); g.lineTo(bw * .5, bh * .3); g.lineTo(bw * .62, bh * .72); g.quadraticCurveTo(0, bh * .8, -bw * .62, bh * .72); g.closePath(); fs(K.b, 5);
    for (const sd of [-1, 1]) linie([sd * 22, -bh * .8], [sd * 26, -bh * .25], 5, '#e9e2d0');
  }
  g.restore();
  // Arme
  const schultern = {};
  for (const sd of [-1, 1]) {
    const sh = [sd * bw * .76, by - bh * .42], hd = (o.haende && o.haende[sd]) || [sd * bw * 1.0, by + bh * .55];
    const dx = hd[0] - sh[0], dy = hd[1] - sh[1], L = Math.hypot(dx, dy) || 1;
    const bend = Math.max(0, 230 - L) * .5 * sd + sd * 14;
    const cp = [(sh[0] + hd[0]) / 2 + (dy / L) * bend, (sh[1] + hd[1]) / 2 - (dx / L) * bend];
    const m = o.muskel || 0;
    if (m > 0.02) {
      // Bizeps: Wölbung auf dem Oberarm (zur Außenseite / nach oben)
      const u = .38, px = (1 - u) ** 2 * sh[0] + 2 * u * (1 - u) * cp[0] + u * u * hd[0], py = (1 - u) ** 2 * sh[1] + 2 * u * (1 - u) * cp[1] + u * u * hd[1];
      const tx = 2 * (1 - u) * (cp[0] - sh[0]) + 2 * u * (hd[0] - cp[0]), ty = 2 * (1 - u) * (cp[1] - sh[1]) + 2 * u * (hd[1] - cp[1]), tl = Math.hypot(tx, ty) || 1;
      let nx = -ty / tl, ny = tx / tl; if (ny > 0) { nx = -nx; ny = -ny; }
      ell(px + nx * 12 * m, py + ny * 12 * m, 22 + 26 * m, 13 + 22 * m, K.arm, 7, Math.atan2(ty, tx));
    }
    for (const [lw, col] of [[32 + (o.muskel || 0) * 6, OL], [18 + (o.muskel || 0) * 6, K.arm]]) { g.beginPath(); g.moveTo(...sh); g.quadraticCurveTo(...cp, ...hd); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); }
    if (!(o.ohneHand && o.ohneHand[sd])) ell(hd[0], hd[1], 27, 27, HAUT, 7);
    schultern[sd] = hd;
  }
  // Kopf
  const r = 148, lx = o.blick || 0, ly = o.blickY || 0, fx = lx * 40, fy = ly * 24;
  g.save(); g.translate(Math.sin(kipp) * 60, by - bh - 92); g.rotate(kipp);
  for (const sd of [-1, 1]) ell(sd * (r - 6) - lx * 14, 12 + fy * .4, 28, 34, HAUT, 7);
  ell(0, 0, r, r, HAUT, 0);
  g.save(); g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
  ell(48 - lx * 30, 40, r, r, HAUT2, 0); ell(-14 + lx * 10, -18, r * .95, r * .95, HAUT, 0);
  if (o.rot) { g.fillStyle = `rgba(235,70,60,${.38 * o.rot})`; g.fillRect(-r, -r * .2, 2 * r, 2 * r); }
  for (let i = 0; i < 70; i++) { const a = .35 + R(i) * 2.45, rr = r * (.62 + R(i + 99) * .3); ell(Math.cos(a) * rr + fx * .6, Math.sin(a) * rr + 10, 2.6, 2.6, 'rgba(70,45,40,.30)', 0); }
  g.restore();
  ell(0, 0, r, r, null, 8);
  g.beginPath();
  for (let i = 0; i <= 16; i++) { const a = Math.PI * (1.02 + i / 16 * .98), rr = r + 14 + (i % 2 ? 22 : 0) * (.6 + R(i + 5) * .6); const p = [Math.cos(a) * rr, Math.sin(a) * rr]; i ? g.lineTo(...p) : g.moveTo(...p); }
  for (let i = 0; i <= 8; i++) { const x = lerp(r * .98, -r * .98, i / 8), y = -r * .36 + (i % 2 ? -28 : 6) + Math.abs(x) * .18 * (Math.abs(x) > r * .7 ? 2.2 : 0); g.lineTo(x + fx * .55 * (1 - Math.abs(x) / r), y); }
  g.closePath(); fs(HAAR, 7);
  for (const [a, b] of [[[-60, -120], [-20, -95]], [[30, -128], [70, -100]]]) linie([a[0] + fx * .3, a[1]], [b[0] + fx * .3, b[1]], 5, '#5a4338');
  const zu = clamp(o.zu || 0), laune = o.laune || 'normal', br = BRAUEN[o.braue || 'normal'];
  for (const sd of [-1, 1]) {
    const ex = fx + sd * 54, ey = fy - 14;
    ell(ex + sd * 18, ey + 54, 30, 14, 'rgba(240,120,120,.22)', 0);
    const ry = 38 * (1 - zu) * (laune === 'wow' ? 1.12 : 1);
    if (o.zwinker === sd || ry <= 5) { g.beginPath(); g.moveTo(ex - 30, ey); g.quadraticCurveTo(ex, ey + 14, ex + 30, ey); fs(null, 6); }
    else if (o.kneif) { g.beginPath(); g.moveTo(ex - sd * 28, ey - 14); g.lineTo(ex + sd * 22, ey); g.lineTo(ex - sd * 28, ey + 14); fs(null, 7); }
    else {
      ell(ex, ey, 31, ry, '#fff', 6);
      g.save(); g.beginPath(); g.ellipse(ex, ey, 31, ry, 0, 0, Math.PI * 2); g.clip();
      ell(ex + lx * 12, ey + ly * 13, laune === 'wow' ? 13 : 16, laune === 'wow' ? 13 : 16, OL, 0); ell(ex + lx * 12 - 5, ey + ly * 13 - 6, 5, 5, '#fff', 0);
      g.restore();
    }
    const iy = ey - 62 + br[0], oy = ey - 58 + br[1];
    g.beginPath(); g.moveTo(ex - sd * 20, iy); g.quadraticCurveTo(ex + sd * 10, Math.min(iy, oy) - 10, ex + sd * 40, oy); g.lineWidth = 11; g.strokeStyle = HAAR; g.lineCap = 'round'; g.stroke();
  }
  g.beginPath(); g.moveTo(fx + 4, fy + 10); g.quadraticCurveTo(fx + 26, fy + 28, fx + 4, fy + 40); fs(null, 6);
  const mx = fx, my = fy + 74;
  if (laune === 'traurig') { g.beginPath(); g.moveTo(mx - 30, my + 8); g.quadraticCurveTo(mx, my - 14, mx + 30, my + 8); fs(null, 7); }
  else if (laune === 'laecheln') { g.beginPath(); g.moveTo(mx - 34, my - 4); g.quadraticCurveTo(mx, my + 26, mx + 34, my - 4); fs(null, 7); }
  else if (laune === 'grinsen') {
    g.save(); g.beginPath(); g.moveTo(mx - 44, my - 10); g.lineTo(mx + 44, my - 10); g.quadraticCurveTo(mx, my + 66, mx - 44, my - 10); g.closePath(); fs('#5a1f2a', 0); g.clip();
    ell(mx, my + 34, 28, 16, '#e0596a', 0); g.fillStyle = '#fff'; g.fillRect(mx - 44, my - 10, 88, 12); g.restore();
    g.beginPath(); g.moveTo(mx - 44, my - 10); g.lineTo(mx + 44, my - 10); g.quadraticCurveTo(mx, my + 66, mx - 44, my - 10); g.closePath(); fs(null, 7);
  }
  else if (laune === 'zaehne') { rrect(mx - 40, my - 14, 80, 32, 10, '#fff', 6); linie([mx - 38, my + 2], [mx + 38, my + 2], 4); for (const x of [-20, 0, 20]) linie([mx + x, my - 12], [mx + x, my + 16], 3); }
  else if (laune === 'oh') ell(mx, my + 4, 15, 19, '#5a1f2a', 6);
  else if (laune === 'wow') { ell(mx, my + 8, 27, 36, '#5a1f2a', 7); g.save(); g.beginPath(); g.ellipse(mx, my + 8, 27, 36, 0, 0, Math.PI * 2); g.clip(); ell(mx, my + 36, 20, 14, '#e0596a', 0); g.restore(); }
  else if (laune === 'puh') { ell(mx, my + 4, 20, 12, '#5a1f2a', 6); }
  else { g.beginPath(); g.moveTo(mx - 24, my); g.quadraticCurveTo(mx, my + 5, mx + 24, my); fs(null, 7); }
  // Schweißtropfen
  if (o.schweiss != null) for (let i = 0; i < 3; i++) {
    const p = ((o.schweiss * .9 + i / 3) % 1), sx = (i - 1) * 120 + (i === 1 ? 40 : 0), sy = -r * .6 + p * 170;
    g.globalAlpha = 1 - p; g.beginPath(); g.moveTo(sx + (i - 1) * 40, sy - 22); g.quadraticCurveTo(sx + (i - 1) * 40 + 16, sy, sx + (i - 1) * 40, sy + 10); g.quadraticCurveTo(sx + (i - 1) * 40 - 16, sy, sx + (i - 1) * 40, sy - 22); fs('#8fd3ff', 4); g.globalAlpha = 1;
  }
  g.restore();
  g.restore();
  return { hand: s => [o.x + schultern[s][0] * (o.s || 1), o.y + schultern[s][1] * (o.s || 1)], kopf: [o.x, o.y + (by - bh - 92) * (o.s || 1)] };
}
// Kopfmitte (lokal) für Hüfthöhe h
const kopfY = h => -h - 180 * 2 + 8 - 92;

// ---------- Gym (Fluchtpunkt-Perspektive) ----------
const VP = [800, 980], A = [330, 560], B = [1270, 560], CC = [1270, 1330], D = [330, 1330];
const ext = (p, k) => [VP[0] + (p[0] - VP[0]) * k, VP[1] + (p[1] - VP[1]) * k];
const LW = (k, v) => { const a = ext(A, k), d = ext(D, k); return [lerp(a[0], d[0], v), lerp(a[1], d[1], v)]; };
const RW = (k, v) => { const a = ext(B, k), d = ext(CC, k); return [lerp(a[0], d[0], v), lerp(a[1], d[1], v)]; };
const KK = 4.2;
function hantel(x, y, s, col) { // Kurzhantel von vorn
  linie([x - 40 * s, y], [x + 40 * s, y], 10 * s, '#9aa0a8'); linie([x - 40 * s, y], [x + 40 * s, y], 0);
  for (const sd of [-1, 1]) { rrect(x + sd * 44 * s - 15 * s, y - 26 * s, 30 * s, 52 * s, 8 * s, '#2c2f38', 5 * s); g.fillStyle = col; g.fillRect(x + sd * 44 * s - 15 * s, y - 6 * s, 30 * s, 12 * s); }
}
function gym(t, o = {}) {
  pfad([A, B, ext(B, KK), ext(A, KK)]); fs('#3b4052', 0);
  for (const [k, w] of [[1.4, .3], [2.2, .25]]) { const a = [lerp(ext(A, k)[0], ext(B, k)[0], .5 - w / 2), ext(A, k)[1]], b = [lerp(ext(A, k)[0], ext(B, k)[0], .5 + w / 2), ext(A, k)[1]]; pfad([a, b, [b[0], b[1] + 22 * k], [a[0], a[1] + 22 * k]]); fs('#fffbe8', 4); }
  pfad([D, CC, ext(CC, KK), ext(D, KK)]); fs('#4a5063', 0);
  g.save(); pfad([D, CC, ext(CC, KK), ext(D, KK)]); g.clip();
  for (let i = 0; i <= 10; i++) { const x = lerp(D[0], CC[0], i / 10); linie([x, D[1]], ext([x, D[1]], KK), 3, 'rgba(20,20,40,.35)'); }
  for (let k = 1; k < KK; k *= 1.2) linie(ext(D, k), ext(CC, k), 3, 'rgba(20,20,40,.35)');
  g.restore();
  pfad([A, D, ext(D, KK), ext(A, KK)]); fs('#c9ced8', 0);
  pfad([B, CC, ext(CC, KK), ext(B, KK)]); fs('#d0d5de', 0);
  pfad([A, B, CC, D]); fs('#dde1e8', 0);
  // orange Streifen rundum
  const st = (v1, v2) => { pfad([LW(KK, v1), LW(1, v1), LW(1, v2), LW(KK, v2)]); fs('#f07a2a', 0); pfad([[330, lerp(560, 1330, v1)], [1270, lerp(560, 1330, v1)], [1270, lerp(560, 1330, v2)], [330, lerp(560, 1330, v2)]]); fs('#f07a2a', 0); pfad([RW(1, v1), RW(KK, v1), RW(KK, v2), RW(1, v2)]); fs('#f07a2a', 0); };
  st(.74, .79);
  // Spiegel
  rrect(560, 640, 470, 470, 10, '#a9d8ea', 8);
  g.save(); g.beginPath(); g.rect(560, 640, 470, 470); g.clip();
  for (const [x, w] of [[640, 50], [720, 22], [900, 40]]) { pfad([[x, 640], [x + w, 640], [x + w - 180, 1110], [x - 180, 1110]]); fs('rgba(255,255,255,.45)', 0); }
  g.restore();
  // Uhr, Poster
  ell(1170, 650, 46, 46, '#fff', 7); linie([1170, 650], [1170, 620], 5); linie([1170, 650], [1170 + 22 * Math.cos(t * .5), 650 + 22 * Math.sin(t * .5)], 4);
  rrect(380, 640, 130, 180, 6, '#2f3550', 6); hantel(445, 730, 1, '#f07a2a'); linie([400, 790], [490, 790], 8, '#f07a2a');
  // Hantelablage rechts
  pfad([[1060, 1150], [1262, 1150], [1262, 1330], [1060, 1330]]); fs('#2c2f38', 6);
  linie([1060, 1220], [1262, 1220], 6, '#555b66');
  const farben = ['#e2483d', '#3d8ee2', '#f2c037', '#3dbb6a'];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) hantel(1112 + j * 100, 1190 + i * 80, .62, farben[(i * 2 + j) % 4]);
  // Scheibenständer links (Seitenwand-Ecke)
  linie([400, 1150], [400, 1340], 10, '#2c2f38'); pfad([[360, 1340], [440, 1340], [440, 1356], [360, 1356]]); fs('#2c2f38', 5);
  for (let i = 0; i < 3; i++) { ell(400, 1300 - i * 46, 58 - i * 8, 58 - i * 8, ['#2c2f38', '#e2483d', '#3d8ee2'][i], 6); ell(400, 1300 - i * 46, 12, 12, '#9aa0a8', 4); }
  for (const [p, q] of [[A, B], [B, CC], [CC, D], [D, A]]) linie(p, q, 6);
  for (const p of [A, B, CC, D]) linie(p, ext(p, KK), 6);
  if (o.licht !== false) {
    const gr = g.createRadialGradient(800, 700, 50, 800, 900, 1100);
    gr.addColorStop(0, 'rgba(255,250,230,.25)'); gr.addColorStop(1, 'rgba(255,250,230,0)');
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(-1500, -800, 4500, 4500); g.restore();
  }
}
// Hantelbank zum Sitzen (Lehne hinter der Figur), Sitz bei y
function bankLehne(x, y) { rrect(x - 110, y - 560, 220, 560, 30, '#2f3550', 8); rrect(x - 90, y - 540, 180, 520, 24, '#3c4466', 0); }
function bankSitz(x, y) { linie([x - 90, y + 20], [x - 110, y + 130], 12, '#2c2f38'); linie([x + 90, y + 20], [x + 110, y + 130], 12, '#2c2f38'); rrect(x - 170, y - 10, 340, 46, 20, '#2f3550', 8); }
// Langhantel zwischen zwei Händen, n Scheiben je Seite
function langhantel(a, b, n = 2, wack = 0, farben = ['#e2483d', '#3d8ee2', '#f2c037', '#3dbb6a']) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const ang = Math.atan2(dy, dx);
  const e1 = [mx - ux * 420, my - uy * 420 + wack], e2 = [mx + ux * 420, my + uy * 420 - wack];
  linie(e1, e2, 22); linie(e1, e2, 10, '#c3c8cf');
  for (const sd of [-1, 1]) for (let i = 0; i < n; i++) {
    const d = 300 + i * 30, px = mx + sd * ux * d, py = my + sd * uy * d + (sd < 0 ? wack : -wack) * (d / 420);
    g.save(); g.translate(px, py); g.rotate(ang); rrect(-14, -95 + i * 8, 28, 190 - i * 16, 8, farben[i % 4], 6); g.restore();
  }
}

// ---------- ProFuel Kreatin-Beutel (Comic-Version) ----------
function beutel(x, y, s = 1, rot = 0, glanz = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  // Form: Standbeutel, unten breiter
  const form = () => { g.beginPath(); g.moveTo(-190, -270); g.lineTo(190, -270); g.quadraticCurveTo(206, -270, 206, -250); g.bezierCurveTo(208, 0, 230, 200, 220, 260); g.quadraticCurveTo(0, 290, -220, 260); g.bezierCurveTo(-230, 200, -208, 0, -206, -250); g.quadraticCurveTo(-206, -270, -190, -270); g.closePath(); };
  ell(0, 278, 230, 26, 'rgba(0,0,0,.25)', 0);
  form(); fs('#f7f7f5', 0);
  g.save(); form(); g.clip();
  g.fillStyle = 'rgba(0,0,0,.07)'; g.fillRect(120, -280, 140, 600); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(-170, -260, 40, 520);
  linie([-206, -222], [206, -222], 4, '#cfcfcf'); linie([-206, -208], [206, -208], 2, '#dedede');
  // Logo
  g.save(); g.translate(-108, -158); g.transform(1, 0, -.25, 1, 0, 0);
  rrect(-34, -22, 28, 44, 6, '#f07a2a', 0); text('PRO FUEL', 70, 0, 40, '#2b2b2b', OL, 0, 900);
  g.fillStyle = '#f07a2a'; g.fillRect(14, 22, 150, 5); g.restore();
  text('BEST FITNESS FOOD', -54, -128, 11, '#f07a2a', OL, 0, 800);
  // Siegel 100%
  ell(120, -146, 36, 36, '#f07a2a', 0); ell(120, -146, 26, 26, '#fff', 0); text('100%', 120, -146, 15, '#2b2b2b', OL, 0, 900);
  text('PREMIUM GRADE CREATINE', 0, -66, 17, '#f07a2a', OL, 0, 700);
  text('CREATINE', 0, -10, 76, '#4a4a4f', OL, 0, 900);
  text('MONOHYDRATE', 0, 48, 34, '#3a3a3f', OL, 0, 500);
  // CREAPROOF
  rrect(-92, 120, 184, 62, 12, '#1f4fa8', 4); rrect(-84, 126, 168, 50, 9, null, 2); text('CREAPROOF', 0, 145, 24, '#fff', OL, 0, 800); text('CERTIFIED.PURE.CREATINE', 0, 166, 8, '#cfe0ff', OL, 0, 600);
  text('146', -150, 220, 40, '#2b2b2b', OL, 0, 900);
  ell(-60, 222, 24, 24, '#fff', 3); g.fillStyle = '#000'; g.fillRect(-72, 214, 24, 5); g.fillStyle = '#d00'; g.fillRect(-72, 220, 24, 5); g.fillStyle = '#fc0'; g.fillRect(-72, 226, 24, 5);
  ell(10, 222, 26, 26, '#4caf3a', 3); text('Vegan', 10, 222, 13, '#fff', OL, 0, 800);
  ell(80, 222, 24, 24, '#fff', 3); text('♛', 80, 224, 22, '#555', OL, 0, 400, 'center', 'DejaVu Sans');
  g.restore();
  form(); fs(null, 8);
  if (glanz) { g.save(); form(); g.clip(); const gx = lerp(-400, 400, glanz); pfad([[gx, -300], [gx + 70, -300], [gx - 80, 320], [gx - 150, 320]]); fs('rgba(255,255,255,.7)', 0); g.restore(); }
  g.restore();
}
// Shaker
function shaker(x, y, s = 1, rot = 0, fuell = .5, pulver = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.beginPath(); g.moveTo(-60, -120); g.lineTo(60, -120); g.lineTo(50, 110); g.quadraticCurveTo(0, 124, -50, 110); g.closePath(); fs('rgba(220,240,255,.55)', 7);
  if (fuell > 0) { g.save(); g.beginPath(); g.moveTo(-60, -120); g.lineTo(60, -120); g.lineTo(50, 110); g.quadraticCurveTo(0, 124, -50, 110); g.closePath(); g.clip(); g.fillStyle = pulver ? '#e9edf2' : '#8fd3ff'; g.fillRect(-70, 110 - 230 * fuell, 140, 240); g.restore(); }
  rrect(-66, -168, 132, 52, 14, '#2f3550', 7); rrect(-24, -196, 48, 32, 8, '#f07a2a', 6);
  rrect(-40, -40, 80, 34, 6, '#f07a2a', 0); text('PF', 0, -22, 24, '#fff', OL, 0, 900);
  g.restore();
}
// Handy (Bildschirm wird per Callback gezeichnet)
function handy(x, y, w, h, rot, inhalt) {
  g.save(); g.translate(x, y); g.rotate(rot);
  rrect(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36, 60, '#1f2230', 8);
  g.save(); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 44); g.clip(); g.translate(-w / 2, -h / 2); inhalt(w, h); g.restore();
  rrect(-60, -h / 2 + 10, 120, 30, 15, '#1f2230', 0);
  g.restore();
}
