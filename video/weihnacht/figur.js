// Familien-Figuren im 2D-Stil (eigene Zeichnungen nach Beschreibung, Marken nur angedeutet)
const HAUT = '#f6dcc4', HAUT2 = '#e6bfa0';
const KLEID = {
  lea:  { a: '#f8f5ef', b: '#e2dbcf', bein: '#f8f5ef', schuh: '#ffffff', arm: '#f8f5ef', zweiteiler: true },
  mama: { a: '#f49ab9', b: '#dc7a9d', bein: '#9cbde0', schuh: '#ffffff', arm: '#f49ab9', jacke: true, riss: true, streifen: '#f27aa6' },
  lara: { a: '#f6a8cb', b: '#e389b3', bein: '#f6a8cb', schuh: '#ffffff', arm: HAUT, lang: true, glitzer: true, traeger: true },
  mina: { a: '#ffb6d2', b: '#f293b9', bein: HAUT, schuh: '#ffffff', arm: '#ffb6d2', rock: '#ff8cc0', herzShirt: true, haken: true },
  flo:  { a: '#f3f3f1', b: '#d9d9d4', bein: '#a3c1e4', schuh: '#ffffff', arm: '#f3f3f1', streifen: '#2b2b33', pullover: true },
  edel: { a: '#8a6aa0', b: '#6f5385', bein: '#4c4258', schuh: '#5a4a40', arm: '#8a6aa0', knoepfe: true },
};
const BRAUEN = { normal: [0, -4], traurig: [-16, 8], hoch: [-20, -14], wow: [-28, -24], boese: [14, -10] };
// o: x, y, s, h, sq, atem, kipp, blick, blickY, laune, braue, zu, haende, kleid, haar ('lang'|'zopf'|'dutt'|'kurz'), haarFarbe,
//    augen (Irisfarbe), wimpern, lippen, sommersprossen, ohrring {typ,f}, kette {typ,f}, oma, brille, tattoo, uhrArm, gehen, spiegeln
function figur(o) {
  const h = o.h ?? 200, sq = o.sq || 0, atem = o.atem || 0, kipp = o.kipp || 0, K = KLEID[o.kleid || 'lea'];
  const haarF = o.haarFarbe || '#5a3a26', browF = o.browF || (o.oma ? '#9a948c' : haarF);
  const frau = o.frau !== false && o.kleid !== 'flo';
  g.save(); g.translate(o.x, o.y); g.scale((o.s || 1) * (o.spiegeln ? -1 : 1), o.s || 1);
  if (!o.keinSchatten) ell(0, 2, 160 * (1 + sq * .2), 22, 'rgba(10,8,25,.35)', 0);
  const gp = o.gehen, bob = gp != null ? Math.abs(Math.sin(gp)) * 10 : 0;
  const bw = 140 * (1 + sq * .14), bh = 180 * (1 - sq * .13) * (1 + atem * .012);
  const by = -h - bh + 8 - bob - (o.hops || 0);
  const fuesse = [];
  for (const sd of [-1, 1]) {
    const lift = gp != null ? Math.max(0, Math.sin(gp + (sd > 0 ? Math.PI : 0))) * 40 : 0, sw = gp != null ? Math.sin(gp + (sd > 0 ? Math.PI : 0)) * 30 : 0;
    const hip = [sd * 50, -h + 10 - bob - (o.hops || 0)], fuss = [sd * 60 + sw, -16 - lift - (o.hops || 0)];
    const b = Math.sqrt(Math.max(0, 105 * 105 - ((hip[1] - fuss[1]) / 2) ** 2)) * .9;
    const knie = [(hip[0] + fuss[0]) / 2 + sd * b * 1.6, (hip[1] + fuss[1]) / 2];
    for (const [lw, col] of [[30, OL], [16, K.bein]]) { g.beginPath(); g.moveTo(...hip); g.quadraticCurveTo(...knie, ...fuss); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); }
    if (K.riss && sd > 0) { const kx = lerp(hip[0], fuss[0], .5) + sd * b * .8, ky = (hip[1] + fuss[1]) / 2; ell(kx, ky, 7, 5, '#eef4fb', 0); for (let k = -1; k <= 1; k++) linie([kx - 7, ky + k * 3], [kx + 7, ky + k * 3], 1.5, '#eef4fb'); }
    ell(fuss[0] + sd * 14, fuss[1] + 4, 40, 19, K.schuh, 7);
    if (K.streifen) for (let k = 0; k < 3; k++) linie([fuss[0] + sd * (2 + k * 9), fuss[1] - 6], [fuss[0] + sd * (8 + k * 9), fuss[1] + 10], 4, K.streifen);
    if (K.haken) { g.beginPath(); g.moveTo(fuss[0] + sd * 2, fuss[1] + 2); g.quadraticCurveTo(fuss[0] + sd * 12, fuss[1] + 12, fuss[0] + sd * 34, fuss[1] - 2); g.lineWidth = 4; g.strokeStyle = '#ff8cc0'; g.stroke(); }
    fuesse.push(fuss);
  }
  // lange Haare hinten
  const haarL = o.haarLaenge ?? 290;
  if (o.haar === 'lang') {
    const r = 148; g.save(); g.translate(Math.sin(kipp) * 60, by - bh - 92); g.rotate(kipp);
    const sw = o.schwung || 0, wl = o.wellig ?? 1;
    g.beginPath(); g.moveTo(-r - 24, -30);
    for (let i = 0; i <= 10; i++) { const u = i / 10, y = -30 + u * (haarL + 30); g.lineTo(-r - 30 - Math.sin(u * 9) * 16 * wl - u * 14 + sw * 60 * u, y); }
    for (let i = 0; i <= 8; i++) { const x = lerp(-r - 30, r + 30, i / 8) + sw * 60, y = haarL + (i % 2 ? 22 : -4) * wl; g.lineTo(x, y); }
    for (let i = 10; i >= 0; i--) { const u = i / 10, y = -30 + u * (haarL + 30); g.lineTo(r + 30 + Math.sin(u * 9 + 1) * 16 * wl + u * 14 + sw * 60 * u, y); }
    g.closePath(); fs(haarF, 7);
    for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) { g.beginPath(); for (let i = 0; i <= 8; i++) { const u = .25 + i / 8 * .65; g.lineTo(sd * (r + 6 - k * 26) + Math.sin(u * 9 + k) * 10 * wl, -10 + u * haarL); } fs(null, 4, 'rgba(0,0,0,.25)'); }
    if (o.glanz) { g.save(); g.globalAlpha = o.glanz; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * (r + 8), 40); g.quadraticCurveTo(sd * (r + 26), 130, sd * (r - 4), 230); g.lineWidth = 12; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineCap = 'round'; g.stroke(); } g.restore(); }
    g.restore();
  }
  g.save(); g.translate(0, by); g.rotate(kipp * .5);
  const bohne = () => { g.beginPath(); g.moveTo(0, -bh); g.bezierCurveTo(bw * .9, -bh, bw * 1.05, bh * .2, bw * .86, bh * .74); g.bezierCurveTo(bw * .6, bh * 1.06, -bw * .6, bh * 1.06, -bw * .86, bh * .74); g.bezierCurveTo(-bw * 1.05, bh * .2, -bw * .9, -bh, 0, -bh); };
  bohne(); fs(K.a, 0);
  g.save(); bohne(); g.clip(); ell(bw * .55, bh * .25, bw * .7, bh * 1.2, K.b, 0); ell(-bw * .25, -bh * .35, bw * .5, bh * .5, 'rgba(255,255,255,.12)', 0);
  if (K.traeger) { g.fillStyle = HAUT; g.fillRect(-bw, -bh - 10, 2 * bw, bh * .42); for (const sd of [-1, 1]) linie([sd * bw * .3, -bh * .6], [sd * bw * .55, -bh], 10, K.a); g.beginPath(); g.moveTo(-bw, -bh * .6); g.quadraticCurveTo(0, -bh * .45, bw, -bh * .6); fs(null, 5); }
  if (K.zweiteiler) { g.fillStyle = '#efe9de'; g.fillRect(-bw, bh * .12, 2 * bw, 16); linie([-bw, bh * .12], [bw, bh * .12], 4, '#cfc6b6'); }
  if (K.herzShirt) herz(0, -bh * .15, .9, '#ff5a8c');
  if (K.glitzer) for (let i = 0; i < 22; i++) { const x = (R(i) - .5) * bw * 1.7, y = -bh * .5 + R(i + 9) * bh * 1.4, tw = .5 + .5 * Math.sin((o.t || 0) * 6 + i * 2.1); ell(x, y, 3 + 3 * tw, 3 + 3 * tw, `rgba(255,255,255,${.4 + .5 * tw})`, 0); }
  if (K.pullover) { for (const yy of [bh * .78, bh * .84]) linie([-bw, yy], [bw, yy], 3, 'rgba(0,0,0,.12)'); }
  g.restore();
  bohne(); fs(null, 8);
  if (K.jacke) { linie([0, -bh * .95], [0, bh * .86], 5, '#b2557a'); ell(0, -bh * .7, 7, 10, '#ddd', 3); g.beginPath(); g.moveTo(-bw * .86, bh * .62); g.quadraticCurveTo(0, bh * .78, bw * .86, bh * .62); fs(null, 6, '#b2557a');
    // angedeutetes Logo (Haken)
    g.beginPath(); g.moveTo(-bw * .62, -bh * .42); g.quadraticCurveTo(-bw * .5, -bh * .3, -bw * .3, -bh * .5); fs(null, 5, '#fff'); }
  else if (K.knoepfe) { linie([0, -bh * .9], [0, bh * .8], 4, '#523d63'); for (let i = 0; i < 4; i++) ell(10, -bh * .6 + i * bh * .35, 7, 7, '#e9d9b0', 3); }
  else if (!K.traeger) { pfad([[-bw * .3, -bh * .95], [0, -bh * .6], [bw * .3, -bh * .95]], false); fs(null, 5); }
  if (o.tattoo) { for (const [x, y, r] of [[-bw * .22, -bh * .9, 14], [bw * .25, -bh * .88, 11]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 1.6); fs(null, 3, 'rgba(40,50,70,.75)'); } linie([-bw * .05, -bh * .97], [bw * .08, -bh * .85], 3, 'rgba(40,50,70,.75)'); }
  if (o.kette) { g.beginPath(); g.moveTo(-bw * .42, -bh * .97); g.quadraticCurveTo(0, -bh * .55, bw * .42, -bh * .97); fs(null, 3, o.kette.f);
    const kx = 0, ky = -bh * .69; if (o.kette.typ === 'herz') herz(kx, ky + 6, .28, o.kette.f2 || o.kette.f); else if (o.kette.typ === 'perle') for (let i = -4; i <= 4; i++) ell(i * bw * .09, -bh * .73 - Math.abs(i) ** 1.6 * 4, 7, 7, '#fbf6ea', 2.5); else { blume(kx, ky + 6, 10, o.kette.f); } }
  g.restore();
  // Rock / langes Kleid
  if (K.lang) {
    const y0 = by + bh * .45, w0 = bw * .92;
    g.beginPath(); g.moveTo(-w0, y0); g.bezierCurveTo(-w0 - 10, y0 + 120, -bw * 1.25, -60, -bw * 1.35, -6); g.quadraticCurveTo(0, 18, bw * 1.35, -6); g.bezierCurveTo(bw * 1.25, -60, w0 + 10, y0 + 120, w0, y0); g.closePath(); fs(K.a, 8);
    g.save(); g.clip(); ell(bw * .9, -80, bw * .6, 600, K.b, 0); for (let i = 0; i < 34; i++) { const x = (R(i + 40) - .5) * bw * 2.4, y = y0 + R(i + 70) * (-y0), tw = .5 + .5 * Math.sin((o.t || 0) * 6 + i * 1.7); ell(x, y, 3 + 4 * tw, 3 + 4 * tw, `rgba(255,255,255,${.35 + .55 * tw})`, 0); } g.restore();
    for (const f of fuesse) ell(f[0] + Math.sign(f[0]) * 18, 0, 30, 11, K.schuh, 5);
  }
  if (K.rock) {
    const y0 = by + bh * .62;
    g.beginPath(); g.moveTo(-bw * .85, y0); g.lineTo(-bw * 1.12, y0 + 120); g.quadraticCurveTo(0, y0 + 150, bw * 1.12, y0 + 120); g.lineTo(bw * .85, y0); g.closePath(); fs(K.rock, 7);
    g.save(); g.clip(); for (let i = 0; i < 20; i++) { const tw = .5 + .5 * Math.sin((o.t || 0) * 6 + i * 1.9); ell((R(i + 5) - .5) * bw * 2.2, y0 + R(i + 15) * 130, 3 + 3 * tw, 3 + 3 * tw, `rgba(255,255,255,${.4 + .5 * tw})`, 0); } g.restore();
  }
  const haende = {};
  for (const sd of [-1, 1]) {
    const sh = [sd * bw * .76, by - bh * .42];
    let hd = (o.haende && o.haende[sd]) || [sd * bw * 1.0, by + bh * .55];
    if (gp != null && !(o.haende && o.haende[sd])) hd = [hd[0] - Math.sin(gp + (sd > 0 ? 0 : Math.PI)) * 40, hd[1]];
    const dx = hd[0] - sh[0], dy = hd[1] - sh[1], L = Math.hypot(dx, dy) || 1;
    const bend = Math.max(0, 230 - L) * .5 * sd + sd * 14;
    const cp = [(sh[0] + hd[0]) / 2 + (dy / L) * bend, (sh[1] + hd[1]) / 2 - (dx / L) * bend];
    for (const [lw, col] of [[32, OL], [18, K.arm]]) { g.beginPath(); g.moveTo(...sh); g.quadraticCurveTo(...cp, ...hd); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); }
    if (o.uhrArm && sd === o.uhrArm) { const wx = lerp(cp[0], hd[0], .72), wy = lerp(cp[1], hd[1], .72); ell(wx, wy, 17, 17, '#c9ccd4', 5); ell(wx, wy, 8, 8, '#eef0f4', 2); }
    ell(hd[0], hd[1], 27, 27, HAUT, 7);
    if (o.naegel) for (let k = -1; k <= 1; k++) rrect(hd[0] + k * 12 - 5, hd[1] - 30, 10, 11, 3, o.naegel, 2);
    if (o.tattoo) { linie([hd[0] - 10, hd[1] - 6], [hd[0] + 8, hd[1] + 4], 3, 'rgba(40,50,70,.7)'); ell(hd[0] + 4, hd[1] - 10, 4, 4, null, 2.5); }
    haende[sd] = hd;
  }
  // Kopf
  const r = 148, lx = o.blick || 0, ly = o.blickY || 0, fx = lx * 40, fy = ly * 24;
  g.save(); g.translate(Math.sin(kipp) * 60, by - bh - 92); g.rotate(kipp);
  if (o.haar === 'dutt') ell(0, -r - 24, 62, 52, haarF, 7);
  if (o.haar === 'zopf') { // Zopf über die Schulter
    let px = r * .55, py = r * .5; for (let i = 0; i < 6; i++) { const nx = r * .72 + Math.sin(i * .9 + (o.t || 0) * 1.5) * 6, ny = r * .6 + i * 46; ell(nx, ny, 30 - i * 2, 28, haarF, 6); g.beginPath(); g.moveTo(nx - 22, ny - 4); g.quadraticCurveTo(nx, ny + 12, nx + 22, ny - 4); fs(null, 3, 'rgba(0,0,0,.3)'); px = nx; py = ny; }
    ell(px, py + 30, 10, 8, '#cfd3da', 4); g.beginPath(); g.moveTo(px - 14, py + 36); g.lineTo(px, py + 78); g.lineTo(px + 14, py + 36); g.closePath(); fs(haarF, 5); }
  for (const sd of [-1, 1]) ell(sd * (r - 6) - lx * 14, 12 + fy * .4, 28, 34, HAUT, 7);
  ell(0, 0, r, r, HAUT, 0);
  g.save(); g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
  ell(48 - lx * 30, 40, r, r, HAUT2, 0); ell(-14 + lx * 10, -18, r * .95, r * .95, HAUT, 0);
  if (!frau) for (let i = 0; i < 70; i++) { const a = .35 + R(i) * 2.45, rr = r * (.62 + R(i + 99) * .3); ell(Math.cos(a) * rr + fx * .6, Math.sin(a) * rr + 10, 2.6, 2.6, 'rgba(80,70,70,.30)', 0); }
  g.restore();
  ell(0, 0, r, r, null, 8);
  if (o.oma) { for (const yy of [-62, -48]) { g.beginPath(); g.moveTo(fx - 40, yy + fy); g.quadraticCurveTo(fx, yy - 8 + fy, fx + 40, yy + fy); fs(null, 3, 'rgba(120,80,70,.5)'); } for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(fx + sd * 40, fy + 60); g.quadraticCurveTo(fx + sd * 52, fy + 80, fx + sd * 44, fy + 98); fs(null, 3, 'rgba(120,80,70,.45)'); } }
  // Ohrringe
  if (o.ohrring) for (const sd of [-1, 1]) { const ox = sd * (r - 6) - lx * 14, oy = 52 + fy * .4; if (o.ohrring.typ === 'herz') herz(ox, oy + 8, .26, o.ohrring.f); else if (o.ohrring.typ === 'perle') ell(ox, oy + 4, 11, 11, '#fbf6ea', 3); else blume(ox, oy + 6, 13, o.ohrring.f); }
  // Haare vorne
  if (o.haar === 'lang') {
    g.beginPath(); g.arc(0, 0, r + 12, Math.PI * .98, Math.PI * 2.02); g.quadraticCurveTo(r * .6, -r * .5, r * .1 + fx * .3, -r * .62); g.quadraticCurveTo(-r * .45, -r * .25, -r - 12, 10); g.closePath(); fs(haarF, 7);
    g.beginPath(); g.moveTo(r * .1 + fx * .3, -r * .62); g.quadraticCurveTo(r * .3, -r * .9, r * .2, -r * 1.02); fs(null, 4, 'rgba(0,0,0,.25)');
    if (o.glanz) { g.save(); g.globalAlpha = o.glanz; g.beginPath(); g.arc(0, 0, r - 6, Math.PI * 1.2, Math.PI * 1.55); g.lineWidth = 14; g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineCap = 'round'; g.stroke(); g.restore(); }
  } else if (o.haar === 'dutt' || o.haar === 'zopf') {
    g.beginPath(); g.arc(0, 0, r + 10, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(r * .5 + fx * .4, -r * .55, fx * .4, -r * .45); g.quadraticCurveTo(-r * .5 + fx * .4, -r * .55, -r - 8, -10); g.closePath(); fs(haarF, 7);
    for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(fx * .4 + k * 6, -r * .47); g.quadraticCurveTo(k * 40, -r * .9, k * 30, -r - 6); fs(null, 3, 'rgba(0,0,0,.22)'); }
  } else if (o.haar === 'kurz') { // sehr kurz, grau meliert
    g.beginPath(); g.arc(0, 0, r + 4, Math.PI * 1.05, Math.PI * 1.95); g.quadraticCurveTo(r * .5 + fx * .3, -r * .72, fx * .3, -r * .68); g.quadraticCurveTo(-r * .5 + fx * .3, -r * .72, -r - 2, -r * .3); g.closePath(); fs(haarF, 6);
    for (let i = 0; i < 40; i++) { const a = Math.PI * (1.1 + R(i + 3) * .8), rr = r * (.75 + R(i + 7) * .22); ell(Math.cos(a) * rr, Math.sin(a) * rr, 2.5, 2.5, 'rgba(210,210,210,.75)', 0); }
  }
  const zu = clamp(o.zu || 0), laune = o.laune || 'normal', br = BRAUEN[o.braue || 'normal'];
  for (const sd of [-1, 1]) {
    const ex = fx + sd * 54, ey = fy - 14;
    ell(ex + sd * 18, ey + 54, 30, 14, o.rouge || 'rgba(240,120,120,.24)', 0);
    if (o.sommersprossen) for (let k = 0; k < 5; k++) ell(ex + sd * (4 + k * 9), ey + 46 + (k % 2) * 8, 3, 3, 'rgba(170,100,60,.6)', 0);
    if (!frau) { g.beginPath(); g.arc(ex, ey + 38, 24, .25 * Math.PI, .75 * Math.PI); g.lineWidth = 3.5; g.strokeStyle = 'rgba(130,80,90,.35)'; g.stroke(); }
    const ry = 38 * (1 - zu) * (laune === 'wow' ? 1.12 : 1) * (o.oma ? .8 : 1);
    if (ry <= 5) { g.beginPath(); g.moveTo(ex - 30, ey); g.quadraticCurveTo(ex, ey + 14, ex + 30, ey); fs(null, 6); }
    else {
      ell(ex, ey, 31, ry, '#fff', 6);
      g.save(); g.beginPath(); g.ellipse(ex, ey, 31, ry, 0, 0, Math.PI * 2); g.clip();
      const pr = laune === 'wow' ? 12 : 16;
      if (o.augen) ell(ex + lx * 12, ey + ly * 13, pr + 8, pr + 8, o.augen, 0);
      ell(ex + lx * 12, ey + ly * 13, pr * (o.augen ? .72 : 1), pr * (o.augen ? .72 : 1), OL, 0); ell(ex + lx * 12 - 5, ey + ly * 13 - 6, 5, 5, '#fff', 0);
      if (o.herzAugen) { g.fillStyle = '#fff'; g.fillRect(ex - 40, ey - 40, 80, 80); herz(ex, ey + 4, .5, '#ff4d7d'); }
      g.restore();
    }
    if (o.wimpern && ry > 5) for (let k = 0; k < 3; k++) linie([ex + sd * (12 + k * 9), ey - ry + 4 + k * 5], [ex + sd * (22 + k * 13), ey - ry - 12 + k * 7], 5);
    if (o.brille) ell(ex, ey, 44, 40, 'rgba(200,230,255,.15)', 6);
    const iy = ey - 62 + br[0], oy = ey - 58 + br[1];
    g.beginPath(); g.moveTo(ex - sd * 20, iy); g.quadraticCurveTo(ex + sd * 10, Math.min(iy, oy) - 10, ex + sd * 40, oy); g.lineWidth = frau ? 9 : 12; g.strokeStyle = browF; g.lineCap = 'round'; g.stroke();
  }
  if (o.brille) linie([fx - 10, fy - 14], [fx + 10, fy - 14], 6);
  g.beginPath(); g.moveTo(fx + 4, fy + 10); g.quadraticCurveTo(fx + 26, fy + 28, fx + 4, fy + 40); fs(null, 6);
  const mx = fx, my = fy + 74, lip = o.lippen;
  if (laune === 'traurig') { g.beginPath(); g.moveTo(mx - 30, my + 8); g.quadraticCurveTo(mx, my - 14, mx + 30, my + 8); fs(null, 7, lip ? '#c0507a' : OL); }
  else if (laune === 'laecheln') { g.beginPath(); g.moveTo(mx - 34, my - 4); g.quadraticCurveTo(mx, my + 26, mx + 34, my - 4); fs(null, 7, lip ? '#c0507a' : OL); }
  else if (laune === 'grinsen' || laune === 'lachen') { const op = laune === 'lachen' ? 20 * Math.abs(Math.sin((o.t || 0) * 16)) : 0; g.beginPath(); g.moveTo(mx - 40, my - 8); g.lineTo(mx + 40, my - 8); g.quadraticCurveTo(mx, my + 56 + op, mx - 40, my - 8); g.closePath(); fs('#5a1f2a', 7, lip ? '#c0507a' : OL); g.save(); g.clip(); ell(mx, my - 8, 34, 10, '#fff', 0); g.restore(); }
  else if (laune === 'oh') ell(mx, my + 4, 15, 19, '#5a1f2a', 6);
  else if (laune === 'wow') { ell(mx, my + 8, 27, 36, '#5a1f2a', 7); }
  else if (laune === 'reden') { ell(mx, my + 2, 22, 8 + 10 * Math.abs(Math.sin((o.t || 0) * 14)), '#5a1f2a', 6); }
  else if (laune === 'kauen') { const k = Math.abs(Math.sin((o.t || 0) * 10)); ell(mx, my + 2, 20 + 6 * k, 6 + 4 * k, '#5a1f2a', 6); }
  else if (laune === 'gezwungen') { g.beginPath(); g.moveTo(mx - 44, my - 2); g.lineTo(mx + 44, my - 2); g.lineTo(mx + 40, my + 20); g.lineTo(mx - 40, my + 20); g.closePath(); fs('#fff', 6); for (let k = -2; k <= 2; k++) linie([mx + k * 16, my - 2], [mx + k * 16, my + 20], 3); }
  else { g.beginPath(); g.moveTo(mx - 24, my); g.quadraticCurveTo(mx, my + 5, mx + 24, my); fs(null, 7, lip ? '#c0507a' : OL); }
  if (lip && (laune === 'normal' || !laune)) { g.beginPath(); g.moveTo(mx - 24, my); g.quadraticCurveTo(mx, my + 10, mx + 24, my); fs(null, 9, lip); }
  if (o.schweiss) { const p = (o.schweiss % 1); ell(-r * .75, -30 + p * 30, 12, 18, '#8fd3ff', 4); }
  if (o.schleife) { g.save(); g.translate(-r * .55, -r * .8); g.rotate(-.3); for (const sd of [-1, 1]) { pfad([[0, 0], [sd * 70, -40], [sd * 70, 40]]); fs('#ff6fa6', 6); } ell(0, 0, 18, 18, '#ff4d8d', 6); g.restore(); }
  g.restore();
  g.restore();
  const S = (o.s || 1), M = o.spiegeln ? -1 : 1;
  return { hand: sd => [o.x + haende[sd][0] * S * M, o.y + haende[sd][1] * S], kopf: [o.x + Math.sin(kipp) * 60 * S * M, o.y + (by - bh - 92) * S] };
}
function blume(x, y, r, f) { for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; ell(x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7, r * .55, r * .55, f, 2.5); } ell(x, y, r * .35, r * .35, '#fff6d0', 2); }
function herz(x, y, s, col = '#ff5a7a') { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-70, -20, -40, -80, 0, -40); g.bezierCurveTo(40, -80, 70, -20, 0, 30); g.closePath(); fs(col, 6); g.restore(); }

// ---------- Die Familie ----------
const GOLD = '#e8b84a', SILBER = '#c9ccd4';
const LEA = o => figur({ kleid: 'lea', haar: 'lang', haarLaenge: 430, haarFarbe: '#6a4128', augen: '#7a4a26', wimpern: true, ohrring: { typ: 'blume', f: GOLD }, kette: { typ: 'blume', f: GOLD }, naegel: '#ffffff', ...o });
const LARA = o => figur({ kleid: 'lara', haar: 'lang', haarFarbe: '#71462b', haarLaenge: 400, augen: '#7a4a26', wimpern: true, lippen: '#ff6fa6', ohrring: { typ: 'perle' }, kette: { typ: 'perle', f: '#fbf6ea' }, ...o });
const MAMA = o => figur({ kleid: 'mama', haar: 'zopf', haarFarbe: '#3e2618', augen: '#6b3f22', ohrring: { typ: 'herz', f: SILBER }, kette: { typ: 'herz', f: SILBER }, naegel: '#d8283c', ...o });
const MINA = o => figur({ kleid: 'mina', haar: 'lang', haarFarbe: '#f1cf72', haarLaenge: 500, augen: '#4a90d9', sommersprossen: true, ohrring: { typ: 'herz', f: '#ff6fa6' }, kette: { typ: 'herz', f: SILBER, f2: '#ff6fa6' }, h: 150, s: .72 * (o.s || 1), ...o, s: .72 * (o.s || 1) });
const FLO = o => figur({ kleid: 'flo', haar: 'kurz', haarFarbe: '#4a3a30', augen: '#4a8fd6', tattoo: true, uhrArm: -1, ...o });
const EDEL = o => figur({ kleid: 'edel', haar: 'dutt', haarFarbe: '#d8d4cc', oma: true, brille: true, augen: '#6b6b6b', kette: { typ: 'perle', f: '#fbf6ea' }, s: .9 * (o.s || 1), ...o, s: .9 * (o.s || 1) });

// Paula: dicker schwarzer Labrador (Seitenansicht, schaut nach rechts)
// o: x, y, s, t, blick, maul (0..1), kauen, dick (0..1), sitzen, spiegeln, ohr, laune ('normal'|'schock'|'traurig'|'gluecklich'), muetze
function hund(o) {
  const t = o.t || 0, d = 1 + (o.dick || 0) * .35, sitz = o.sitzen ? 1 : 0;
  g.save(); g.translate(o.x, o.y); g.scale((o.s || 1) * (o.spiegeln ? -1 : 1), o.s || 1);
  const F = '#26232c', F2 = '#3b3744', HELL = '#4d4858';
  ell(0, 4, 230 * d, 26, 'rgba(10,8,25,.35)', 0);
  // Schwanz
  const wedel = Math.sin(t * (o.wedeln ?? 14)) * .5;
  g.save(); g.translate(-170 * d, sitz ? -70 : -210); g.rotate(-1.0 + wedel); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-60, -40, -110, -30); g.lineWidth = 44; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); g.lineWidth = 28; g.strokeStyle = F; g.stroke(); g.restore();
  // Beine
  const lauf = o.gehen != null ? o.gehen : null;
  const beine = sitz ? [[70, 1], [130, 0]] : [[-130, 0], [-80, 1], [90, 0], [140, 1]];
  for (const [bx, hinten] of beine) { const sw = lauf != null ? Math.sin(lauf + bx) * 24 : 0; const top = sitz ? -230 : -150; rrect(bx * d - 30 + sw * .3, top, 60, -top - 8, 28, hinten ? F2 : F, 7); ell(bx * d + 6 + sw, -10, 40, 20, F, 7); }
  // Körper
  if (sitz) { ell(-70 * d, -90, 120 * d, 95, F2, 8); ell(-10 * d, -14, 70, 20, F, 7); }
  g.save(); g.translate(sitz ? -10 : 0, sitz ? -230 : -230); g.rotate(sitz ? -.75 : 0);
  ell(0, 0, 210 * d, 125 * d, F, 8);
  g.save(); g.beginPath(); g.ellipse(0, 0, 210 * d, 125 * d, 0, 0, Math.PI * 2); g.clip(); ell(-40, -70 * d, 160 * d, 50 * d, HELL, 0); ell(20, 90 * d, 200 * d, 60 * d, '#1c1a21', 0); g.restore();
  ell(0, 0, 210 * d, 125 * d, null, 8);
  g.restore();
  // Kopf
  const hx = sitz ? 110 + 30 * d : 210 * d - 10, hy = sitz ? -440 : -330 - (o.kopfY || 0), bl = o.blick || 0;
  g.save(); g.translate(hx, hy); g.rotate(o.kopfKipp || 0);
  // Halsband
  rrect(-90, 70, 150, 40, 18, '#d8283c', 7); ell(-10, 122, 18, 18, GOLD, 5);
  ell(0, 0, 110, 100, F, 8);
  // Schnauze
  const maul = clamp(o.maul || (o.kauen ? Math.abs(Math.sin(t * 9)) * .6 : 0));
  g.save(); g.translate(100, 30);
  if (maul > .05) { g.beginPath(); g.moveTo(-30, 20); g.lineTo(70, 22 + maul * 60); g.quadraticCurveTo(20, 40 + maul * 80, -30, 40); g.closePath(); fs('#7a2a3a', 6); ell(30, 30 + maul * 60, 26, 12, '#ff7a96', 0); }
  ell(0, 0, 80, 55, F2, 7); ell(66, -20, 22, 17, '#111', 5); ell(60, -26, 7, 5, '#777', 0);
  // graue Härchen
  for (let i = 0; i < 9; i++) { const a = R(i + 77) * 2.2 - .4, rr = 30 + R(i + 3) * 30; linie([Math.cos(a) * rr - 10, Math.sin(a) * rr + 10], [Math.cos(a) * rr - 2, Math.sin(a) * rr + 18], 3, '#bdb8c4'); }
  g.restore();
  // Auge
  const laune = o.laune || 'normal', zu = clamp(o.zu || 0);
  const ery = (laune === 'schock' ? 30 : 22) * (1 - zu);
  if (ery > 4) { ell(40, -30, 24, ery, '#fff', 5); ell(46 + bl * 6, -28, 12, 12 * Math.min(1, ery / 14), '#3a2414', 0); ell(42 + bl * 6, -34, 4, 4, '#fff', 0); }
  else { g.beginPath(); g.moveTo(18, -30); g.quadraticCurveTo(40, -20, 62, -30); fs(null, 6); }
  if (laune === 'traurig') linie([18, -62], [60, -52], 8, '#555');
  if (laune === 'schock') linie([20, -70], [62, -74], 8, '#555');
  // Ohr
  g.save(); g.translate(-40, -50); g.rotate(.2 + Math.sin(t * 3) * .05 + (o.ohr || 0)); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-60, 10, -70, 110, -20, 140); g.bezierCurveTo(20, 120, 30, 40, 30, 0); g.closePath(); fs('#1c1a21', 7); g.restore();
  if (o.muetze) { g.save(); g.translate(-10, -80); g.rotate(-.2); pfad([[-90, 10], [10, -130], [90, 10]]); fs('#d8283c', 7); rrect(-100, 0, 200, 40, 20, '#fff', 6); ell(14, -132, 22, 22, '#fff', 6); g.restore(); }
  if (o.haube) { g.save(); g.translate(-10, -20); g.beginPath(); g.arc(0, 0, 118, Math.PI * 1.05, Math.PI * 1.95); g.closePath(); fs('#ffd1e3', 7); for (let k = 0; k < 8; k++) ell(-110 + k * 31, -6, 14, 10, '#fff', 4); g.restore(); }
  g.restore();
  g.restore();
  return { maul: [o.x + (hx + 170) * (o.s || 1) * (o.spiegeln ? -1 : 1), o.y + (hy + 40) * (o.s || 1)], kopf: [o.x + hx * (o.s || 1) * (o.spiegeln ? -1 : 1), o.y + hy * (o.s || 1)] };
}
