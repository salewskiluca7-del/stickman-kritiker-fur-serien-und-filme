// Figuren im 2D-Strichmännchen-Stil (eigene Charaktere): Held im Kapuzenpulli, sein älteres Ich, Mutter, Kinder
const HAUT = '#f2d6b6', HAUT2 = '#dfb791';
const KLEID = {
  hoodie: { a: '#86a886', b: '#6c8d6c', bein: '#4a4e6b', schuh: '#dcd6ca', arm: '#86a886', pulli: true },
  hoodieAlt: { a: '#7f977f', b: '#647a64', bein: '#4a4e6b', schuh: '#b9b3a7', arm: '#7f977f', pulli: true },
  mama: { a: '#8c3b4a', b: '#6e2c39', bein: '#3a3550', schuh: '#5a4a40', arm: '#8c3b4a' },
  kind1: { a: '#2fa3a8', b: '#22797d', bein: '#2f3550', schuh: '#f4f4f4', arm: '#2fa3a8' },
  freundin: { a: '#e7a9bf', b: '#cf8aa3', bein: '#3a3d5e', schuh: '#f4efe6', arm: '#e7a9bf' },
  weihnacht: { a: '#c7383f', b: '#a52a33', bein: '#4a4e6b', schuh: '#dcd6ca', arm: '#c7383f', pulli: true },
  kind2: { a: '#e86aa0', b: '#c24f80', bein: '#3d4a7a', schuh: '#f4f4f4', arm: '#e86aa0' },
};
const BRAUEN = { normal: [0, -4], traurig: [-16, 8], hoch: [-20, -14], wow: [-28, -24], boese: [14, -10] };
// o: x, y, s, h, sq, atem, kipp, blick, blickY, laune, braue, zu, haende, kleid, haar ('zottel'|'dutt'|'kurz'), haarFarbe,
//    alt, brille, kopfhoerer, gehen (Phase), spiegeln, keinSchatten
function figur(o) {
  const h = o.h ?? 200, sq = o.sq || 0, atem = o.atem || 0, kipp = o.kipp || 0, K = KLEID[o.kleid || 'hoodie'];
  const haarF = o.haarFarbe || (o.alt ? '#b9b6b0' : '#3a2a24'), browF = o.alt ? '#8f8b86' : haarF;
  g.save(); g.translate(o.x, o.y); g.scale((o.s || 1) * (o.spiegeln ? -1 : 1), o.s || 1);
  if (!o.keinSchatten) ell(0, 2, 160 * (1 + sq * .2), 22, 'rgba(10,8,25,.35)', 0);
  const gp = o.gehen, bob = gp != null ? Math.abs(Math.sin(gp)) * 10 : 0;
  const bw = 140 * (1 + sq * .14), bh = 180 * (1 - sq * .13) * (1 + atem * .012);
  const by = -h - bh + 8 - bob;
  for (const sd of [-1, 1]) {
    const lift = gp != null ? Math.max(0, Math.sin(gp + (sd > 0 ? Math.PI : 0))) * 40 : 0, sw = gp != null ? Math.sin(gp + (sd > 0 ? Math.PI : 0)) * 30 : 0;
    const hip = [sd * 50, -h + 10 - bob], fuss = [sd * 60 + sw, -16 - lift];
    const b = Math.sqrt(Math.max(0, 105 * 105 - ((hip[1] - fuss[1]) / 2) ** 2)) * .9;
    const knie = [(hip[0] + fuss[0]) / 2 + sd * b * 1.6, (hip[1] + fuss[1]) / 2];
    for (const [lw, col] of [[30, OL], [16, K.bein]]) { g.beginPath(); g.moveTo(...hip); g.quadraticCurveTo(...knie, ...fuss); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); }
    ell(fuss[0] + sd * 14, fuss[1] + 4, 40, 19, K.schuh, 7);
  }
  if (o.haar === 'lang') {
    const r = 148; g.save(); g.translate(Math.sin(kipp) * 60, by - bh - 92); g.rotate(kipp);
    const sw = o.schwung || 0, fr = o.frizz || 0;
    g.beginPath(); g.moveTo(-r - 24, -30);
    g.bezierCurveTo(-r - 50 + sw * 30, 120, -r - 40 + sw * 60, 230, -r + 10 + sw * 80, 290);
    for (let i = 0; i <= 8; i++) { const x = lerp(-r + 10, r - 10, i / 8) + sw * 80, y = 290 + (i % 2 ? 18 : -6) + fr * (R(i + 31) - .5) * 60; g.lineTo(x, y); }
    g.bezierCurveTo(r + 40 + sw * 60, 230, r + 50 + sw * 30, 120, r + 24, -30); g.closePath(); fs(haarF, 7);
    if (fr) for (let i = 0; i < 16; i++) { const sd = i % 2 ? 1 : -1, y0 = -40 + R(i) * 300; g.beginPath(); g.moveTo(sd * (r + 30), y0); g.quadraticCurveTo(sd * (r + 70 + R(i + 4) * 60 * fr), y0 + 20, sd * (r + 40 + R(i + 8) * 80 * fr), y0 + 50 - R(i) * 100); fs(null, 5); }
    if (o.glanz) { g.save(); g.globalAlpha = o.glanz; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * (r + 8), 40); g.quadraticCurveTo(sd * (r + 26), 130, sd * (r - 4), 230); g.lineWidth = 12; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineCap = 'round'; g.stroke(); } g.restore(); }
    g.restore();
  }
  g.save(); g.translate(0, by); g.rotate(kipp * .5);
  const bohne = () => { g.beginPath(); g.moveTo(0, -bh); g.bezierCurveTo(bw * .9, -bh, bw * 1.05, bh * .2, bw * .86, bh * .74); g.bezierCurveTo(bw * .6, bh * 1.06, -bw * .6, bh * 1.06, -bw * .86, bh * .74); g.bezierCurveTo(-bw * 1.05, bh * .2, -bw * .9, -bh, 0, -bh); };
  if (K.pulli) ell(0, -bh * .86, bw * .74, 58, K.b, 7);
  bohne(); fs(K.a, 0);
  g.save(); bohne(); g.clip(); ell(bw * .55, bh * .25, bw * .7, bh * 1.2, K.b, 0); ell(-bw * .25, -bh * .35, bw * .5, bh * .5, 'rgba(255,255,255,.10)', 0); g.restore();
  bohne(); fs(null, 8);
  if (K.pulli) {
    g.beginPath(); g.moveTo(-bw * .5, bh * .3); g.lineTo(bw * .5, bh * .3); g.lineTo(bw * .62, bh * .72); g.quadraticCurveTo(0, bh * .8, -bw * .62, bh * .72); g.closePath(); fs(K.b, 5);
    for (const sd of [-1, 1]) { linie([sd * 22, -bh * .8], [sd * 26, -bh * .25], 5, '#e9e2d0'); ell(sd * 26, -bh * .22, 5, 9, '#c9c1ad', 3); }
    // Flicken (Erkennungszeichen!)
    pfad([[-bw * .78, -bh * .05], [-bw * .48, -bh * .08], [-bw * .46, bh * .16], [-bw * .76, bh * .18]]); fs(o.alt ? '#9c7b55' : '#b98d5c', 4);
    g.setLineDash([6, 6]); pfad([[-bw * .74, -bh * .02], [-bw * .52, -bh * .04], [-bw * .5, bh * .12], [-bw * .72, bh * .14]]); fs(null, 2, '#6b4a2e'); g.setLineDash([]);
  } else if (o.kleid === 'mama') {
    linie([0, -bh * .9], [0, bh * .8], 5, '#5a1f2a'); for (let i = 0; i < 4; i++) ell(10, -bh * .6 + i * bh * .35, 7, 7, '#e9d9b0', 3);
  } else { pfad([[-bw * .3, -bh * .95], [0, -bh * .55], [bw * .3, -bh * .95]], false); fs(null, 5); }
  g.restore();
  const haende = {};
  for (const sd of [-1, 1]) {
    const sh = [sd * bw * .76, by - bh * .42];
    let hd = (o.haende && o.haende[sd]) || [sd * bw * 1.0, by + bh * .55];
    if (gp != null && !(o.haende && o.haende[sd])) hd = [hd[0] - Math.sin(gp + (sd > 0 ? 0 : Math.PI)) * 40, hd[1]];
    const dx = hd[0] - sh[0], dy = hd[1] - sh[1], L = Math.hypot(dx, dy) || 1;
    const bend = Math.max(0, 230 - L) * .5 * sd + sd * 14;
    const cp = [(sh[0] + hd[0]) / 2 + (dy / L) * bend, (sh[1] + hd[1]) / 2 - (dx / L) * bend];
    for (const [lw, col] of [[32, OL], [18, K.arm]]) { g.beginPath(); g.moveTo(...sh); g.quadraticCurveTo(...cp, ...hd); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); }
    ell(hd[0], hd[1], 27, 27, HAUT, 7); haende[sd] = hd;
  }
  // Kopf
  const r = 148, lx = o.blick || 0, ly = o.blickY || 0, fx = lx * 40, fy = ly * 24;
  g.save(); g.translate(Math.sin(kipp) * 60, by - bh - 92); g.rotate(kipp);
  if (o.haar === 'dutt') { ell(0, -r - 30, 62, 52, haarF, 7); }
  for (const sd of [-1, 1]) ell(sd * (r - 6) - lx * 14, 12 + fy * .4, 28, 34, HAUT, 7);
  ell(0, 0, r, r, HAUT, 0);
  g.save(); g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
  ell(48 - lx * 30, 40, r, r, HAUT2, 0); ell(-14 + lx * 10, -18, r * .95, r * .95, HAUT, 0);
  if (o.alt) {
    // Bart (grau) und Falten
    g.beginPath(); g.moveTo(-r, 10); g.quadraticCurveTo(fx, 20 + fy, r, 10); g.lineTo(r, r); g.lineTo(-r, r); g.closePath(); g.fillStyle = '#c9c6c0'; g.fill();
    g.beginPath(); g.moveTo(-r, 10); g.quadraticCurveTo(fx, 20 + fy, r, 10); fs(null, 5);
  } else if (o.kleid !== 'mama' && o.kleid !== 'freundin' && !o.frau && !String(o.kleid).startsWith('kind')) {
    for (let i = 0; i < 70; i++) { const a = .35 + R(i) * 2.45, rr = r * (.62 + R(i + 99) * .3); ell(Math.cos(a) * rr + fx * .6, Math.sin(a) * rr + 10, 2.6, 2.6, 'rgba(70,45,40,.30)', 0); }
  }
  g.restore();
  ell(0, 0, r, r, null, 8);
  if (o.alt) for (const yy of [-58, -44]) { g.beginPath(); g.moveTo(fx - 40, yy + fy); g.quadraticCurveTo(fx, yy - 8 + fy, fx + 40, yy + fy); fs(null, 3, 'rgba(120,80,70,.5)'); }
  // Haare
  if (o.haar === 'lang') {
    g.beginPath(); g.arc(0, 0, r + 12, Math.PI * .98, Math.PI * 2.02); g.quadraticCurveTo(r * .6, -r * .5, r * .1 + fx * .3, -r * .62); g.quadraticCurveTo(-r * .45, -r * .25, -r - 12, 10); g.closePath(); fs(haarF, 7);
    if (o.glanz) { g.save(); g.globalAlpha = o.glanz; g.beginPath(); g.arc(0, 0, r - 6, Math.PI * 1.2, Math.PI * 1.55); g.lineWidth = 14; g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineCap = 'round'; g.stroke(); g.restore(); }
    if (o.frizz) for (let i = 0; i < 12; i++) { const a = Math.PI * (1.05 + i / 12 * .9); g.beginPath(); g.moveTo(Math.cos(a) * (r + 10), Math.sin(a) * (r + 10)); g.quadraticCurveTo(Math.cos(a + .08) * (r + 40 * o.frizz + 20), Math.sin(a + .08) * (r + 50 * o.frizz), Math.cos(a - .05) * (r + 60 * o.frizz + 10), Math.sin(a - .05) * (r + 60 * o.frizz + 10)); fs(null, 5); }
  } else if (o.haar === 'dutt' || o.haar === 'kurz') {
    g.beginPath(); g.arc(0, 0, r + 10, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(r * .5 + fx * .4, -r * .55, fx * .4, -r * .45); g.quadraticCurveTo(-r * .5 + fx * .4, -r * .55, -r - 8, -10); g.closePath(); fs(haarF, 7);
  } else {
    g.beginPath();
    for (let i = 0; i <= 16; i++) { const a = Math.PI * (1.02 + i / 16 * .98), rr = r + 14 + (i % 2 ? 22 : 0) * (.6 + R(i + 5) * .6); const p = [Math.cos(a) * rr, Math.sin(a) * rr]; i ? g.lineTo(...p) : g.moveTo(...p); }
    for (let i = 0; i <= 8; i++) { const x = lerp(r * .98, -r * .98, i / 8), y = -r * .36 + (i % 2 ? -28 : 6) + Math.abs(x) * .18 * (Math.abs(x) > r * .7 ? 2.2 : 0); g.lineTo(x + fx * .55 * (1 - Math.abs(x) / r), y); }
    g.closePath(); fs(haarF, 7);
    for (const [a, b] of [[[-60, -120], [-20, -95]], [[30, -128], [70, -100]]]) linie([a[0] + fx * .3, a[1]], [b[0] + fx * .3, b[1]], 5, o.alt ? '#dcdad5' : '#5a4338');
  }
  const zu = clamp(o.zu || 0), laune = o.laune || 'normal', br = BRAUEN[o.braue || 'normal'];
  for (const sd of [-1, 1]) {
    const ex = fx + sd * 54, ey = fy - 14;
    if (!o.alt) ell(ex + sd * 18, ey + 54, 30, 14, 'rgba(240,120,120,.22)', 0);
    if (!o.alt && o.kleid !== 'mama' && o.kleid !== 'freundin' && !o.frau && !String(o.kleid).startsWith('kind')) { g.beginPath(); g.arc(ex, ey + 38, 24, .25 * Math.PI, .75 * Math.PI); g.lineWidth = 3.5; g.strokeStyle = 'rgba(130,80,90,.4)'; g.stroke(); }
    const ry = 38 * (1 - zu) * (laune === 'wow' ? 1.12 : 1) * (o.alt ? .8 : 1);
    if (ry <= 5) { g.beginPath(); g.moveTo(ex - 30, ey); g.quadraticCurveTo(ex, ey + 14, ex + 30, ey); fs(null, 6); }
    else {
      ell(ex, ey, 31, ry, '#fff', 6);
      g.save(); g.beginPath(); g.ellipse(ex, ey, 31, ry, 0, 0, Math.PI * 2); g.clip();
      const pr = laune === 'wow' ? 12 : 16;
      ell(ex + lx * 12, ey + ly * 13, pr, pr, OL, 0); ell(ex + lx * 12 - 5, ey + ly * 13 - 6, 5, 5, '#fff', 0);
      g.restore();
    }
    if (o.kleid === 'freundin' && ry > 5) for (let k = 0; k < 3; k++) linie([ex + sd * (14 + k * 9), ey - ry + 4 + k * 5], [ex + sd * (24 + k * 13), ey - ry - 10 + k * 7], 5);
    if (o.brille) ell(ex, ey, 44, 40, 'rgba(200,230,255,.12)', 6);
    const iy = ey - 62 + br[0], oy = ey - 58 + br[1];
    g.beginPath(); g.moveTo(ex - sd * 20, iy); g.quadraticCurveTo(ex + sd * 10, Math.min(iy, oy) - 10, ex + sd * 40, oy); g.lineWidth = 11; g.strokeStyle = browF; g.lineCap = 'round'; g.stroke();
  }
  if (o.brille) linie([fx - 10, fy - 14], [fx + 10, fy - 14], 6);
  g.beginPath(); g.moveTo(fx + 4, fy + 10); g.quadraticCurveTo(fx + 26, fy + 28, fx + 4, fy + 40); fs(null, 6);
  const mx = fx, my = fy + 74;
  if (o.kleid === 'mama' || o.kleid === 'freundin') { g.beginPath(); g.moveTo(mx - 26, my); g.quadraticCurveTo(mx, my + 6, mx + 26, my); fs(null, 9, '#b0465a'); }
  if (laune === 'traurig') { g.beginPath(); g.moveTo(mx - 30, my + 8); g.quadraticCurveTo(mx, my - 14, mx + 30, my + 8); fs(null, 7); }
  else if (laune === 'laecheln') { g.beginPath(); g.moveTo(mx - 34, my - 4); g.quadraticCurveTo(mx, my + 26, mx + 34, my - 4); fs(null, 7); }
  else if (laune === 'grinsen') { g.beginPath(); g.moveTo(mx - 40, my - 8); g.lineTo(mx + 40, my - 8); g.quadraticCurveTo(mx, my + 56, mx - 40, my - 8); g.closePath(); fs('#5a1f2a', 7); }
  else if (laune === 'oh') ell(mx, my + 4, 15, 19, '#5a1f2a', 6);
  else if (laune === 'wow') { ell(mx, my + 8, 27, 36, '#5a1f2a', 7); }
  else if (laune === 'reden') { ell(mx, my + 2, 22, 8 + 10 * Math.abs(Math.sin((o.t || 0) * 14)), '#5a1f2a', 6); }
  else { g.beginPath(); g.moveTo(mx - 24, my); g.quadraticCurveTo(mx, my + 5, mx + 24, my); fs(null, 7); }
  if (o.traene) { const p = o.traene % 1; g.globalAlpha = 1 - p; ell(fx - 60, fy + 30 + p * 80, 8, 12, '#8fd3ff', 3); g.globalAlpha = 1; }
  if (o.kopfhoerer) { g.beginPath(); g.arc(0, -10, r + 20, Math.PI * 1.08, Math.PI * 1.92); g.lineWidth = 14; g.strokeStyle = OL; g.stroke(); for (const sd of [-1, 1]) ell(sd * (r + 4), 10, 30, 42, '#f28a2e', 7); }
  g.restore();
  g.restore();
  const S = (o.s || 1), M = o.spiegeln ? -1 : 1;
  return { hand: sd => [o.x + haende[sd][0] * S * M, o.y + haende[sd][1] * S], kopf: [o.x, o.y + (by - bh - 92) * S] };
}
// Figur in eine Zwischenebene zeichnen (für Glitch / Auflösen)
const EBENE = document.createElement('canvas'); EBENE.width = W; EBENE.height = H; const EG = EBENE.getContext('2d');
function aufEbene(fn) { const alt = g; g = EG; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); fn(); g = alt; }
