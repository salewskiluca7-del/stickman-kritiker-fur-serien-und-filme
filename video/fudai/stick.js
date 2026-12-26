// Eigene Strichfiguren (Canvas). Einheit: Figur ~1000 hoch, Füße bei (0,0), y nach unten negativ.
export const OL = '#1c1533';
export const CW = 1100, CH = 1400, FY = 1290;
const PI = Math.PI;
let g;
const st = (w = 13, c = OL) => { g.lineWidth = w; g.strokeStyle = c; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
const fi = c => { g.fillStyle = c; g.fill(); };
const pf = f => { g.beginPath(); f(g); };
const ell = (x, y, a, b, c, w = 13, r = 0) => { pf(q => q.ellipse(x, y, a, b, r, 0, 2 * PI)); if (c) fi(c); if (w) st(w); };
const dunkel = (h, k) => { const n = parseInt(h.slice(1), 16); return `rgb(${[16, 8, 0].map(s => Math.round(Math.min(255, ((n >> s) & 255) * k))).join()})`; };
function verlauf(c, x0, y0, x1, y1) { const l = g.createLinearGradient(x0, y0, x1, y1); l.addColorStop(0, dunkel(c, 1.12)); l.addColorStop(.55, c); l.addColorStop(1, dunkel(c, .68)); return l; }

// Gliedmaße als weiche Nudel: Start -> Ziel, Knick
function nudel(x0, y0, x1, y1, bieg, w, c = OL) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  pf(q => { q.moveTo(x0, y0); q.quadraticCurveTo(mx - dy / L * bieg, my + dx / L * bieg, x1, y1); }); st(w + (c === OL ? 0 : 14)); if (c !== OL) { g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
}
const HAUT = '#fbf1e2';
function torsoPfad(q) { q.moveTo(-92, -640); q.bezierCurveTo(-138, -600, -150, -470, -128, -390); q.bezierCurveTo(-104, -305, 104, -305, 128, -390); q.bezierCurveTo(150, -470, 138, -600, 92, -640); q.bezierCurveTo(50, -668, -50, -668, -92, -640); q.closePath(); }

function kleid(o) {
  const c = o.farbe || '#4a6a8a';
  pf(torsoPfad); fi(verlauf(c, -120, -640, 130, -330)); g.save(); pf(torsoPfad); g.clip();
  const k = o.kleid || 'pulli';
  if (k === 'anzug') {
    pf(q => { q.moveTo(-52, -670); q.lineTo(60, -670); q.lineTo(14, -440); q.closePath(); }); fi('#fffaf0'); st(9);
    pf(q => { q.moveTo(-6, -640); q.lineTo(28, -640); q.lineTo(20, -612); q.lineTo(36, -500); q.lineTo(14, -462); q.lineTo(-8, -500); q.lineTo(2, -612); q.closePath(); }); fi(o.krawatte || '#d8362e'); st(8);
    pf(q => { q.moveTo(-60, -665); q.lineTo(-96, -560); q.lineTo(-50, -556); q.lineTo(12, -436); }); st(10); pf(q => { q.moveTo(66, -665); q.lineTo(98, -560); q.lineTo(60, -554); q.lineTo(16, -436); q.lineTo(16, -300); }); st(10);
    for (const y of [-410, -365]) ell(-14, y, 7, 7, OL, 0);
    pf(q => q.rect(70, -500, 40, 12)); fi('#fffaf0'); st(6);
    if (o.schaerpe) { pf(q => { q.moveTo(-150, -600); q.lineTo(-90, -670); q.lineTo(160, -400); q.lineTo(120, -330); q.closePath(); }); fi('#d8362e'); st(10); g.save(); g.translate(8, -498); g.rotate(.78); if (o.flip) g.scale(-1, 1); g.fillStyle = '#fff'; g.font = '900 52px Inter'; g.textAlign = 'center'; g.fillText('MAYOR', 0, 18); g.restore(); }
  } else if (k === 'latz') {
    const l = o.latz || '#2f6ad0'; pf(q => { q.rect(-160, -460, 330, 200); q.roundRect(-72, -570, 144, 140, 14); }); fi(verlauf(l, -120, -560, 130, -330));
    pf(q => { q.moveTo(-150, -458); q.lineTo(-72, -458); q.lineTo(-72, -570); q.lineTo(72, -570); q.lineTo(72, -458); q.lineTo(150, -458); }); st(10);
    pf(q => { q.moveTo(-66, -566); q.lineTo(-96, -680); q.moveTo(66, -566); q.lineTo(96, -680); }); st(26, OL); st(14, l); for (const s of [-1, 1]) ell(s * 54, -548, 10, 10, '#ffcf3f', 5);
    pf(q => q.roundRect(-38, -520, 76, 54, 8)); st(8);
  } else if (k === 'schuerze') {
    pf(q => q.roundRect(-78, -560, 156, 330, 30)); fi('#fff4dc'); st(10); pf(q => { q.moveTo(-78, -470); q.lineTo(-160, -480); q.moveTo(78, -470); q.lineTo(160, -480); }); st(10);
    for (const [x, y] of [[-40, -510], [30, -520], [0, -440], [-44, -390], [44, -400]]) ell(x, y, 11, 11, c, 0);
  } else if (k === 'feuer') {
    for (const y of [-545, -420]) { pf(q => q.rect(-170, y, 340, 40)); fi('#ffd93b'); st(8); pf(q => q.rect(-170, y + 13, 340, 13)); fi('#f4f7fa'); }
    pf(q => { q.moveTo(10, -670); q.lineTo(10, -300); }); st(10); for (const y of [-610, -480, -360]) { pf(q => q.roundRect(-6, y, 32, 18, 4)); fi('#c8ced8'); st(6); }
  } else if (k === 'weste') {
    pf(q => { q.moveTo(-34, -680); q.lineTo(34, -680); q.lineTo(52, -290); q.lineTo(-52, -290); q.closePath(); }); fi(o.hemd || '#f3e4c4'); st(10); for (const y of [-590, -520, -450, -380]) ell(0, y, 7, 7, OL, 0); for (const s of [-1, 1]) { pf(q => q.roundRect(s * 92 - 30, -440, 60, 56, 8)); st(8); }
  } else if (k === 'karo') { g.globalAlpha = .4; for (let i = -3; i < 4; i++) { pf(q => { q.moveTo(i * 48, -680); q.lineTo(i * 52, -290); }); st(9, '#14102a'); pf(q => { q.moveTo(-160, -480 + i * 50); q.quadraticCurveTo(0, -466 + i * 50, 160, -480 + i * 50); }); st(9, '#14102a'); } g.globalAlpha = 1; pf(q => { q.moveTo(0, -670); q.lineTo(0, -300); }); st(8);
  } else if (k === 'schule') { pf(q => { q.moveTo(-100, -680); q.lineTo(100, -680); q.lineTo(80, -560); q.lineTo(0, -500); q.lineTo(-80, -560); q.closePath(); }); fi('#fff'); st(9); pf(q => { q.moveTo(0, -540); q.lineTo(-40, -470); q.lineTo(0, -490); q.lineTo(40, -470); q.closePath(); }); fi('#e0453a'); st(8);
  } else { pf(q => { q.moveTo(-46, -664); q.quadraticCurveTo(0, -610, 46, -664); }); st(10); pf(q => { q.moveTo(-140, -372); q.quadraticCurveTo(0, -310, 140, -372); }); st(9); if (o.streifen) for (const y of [-560, -500, -440]) { pf(q => { q.moveTo(-160, y); q.quadraticCurveTo(0, y + 34, 160, y); }); st(22, o.streifen); } }
  // Schattenseite
  pf(q => { q.moveTo(150, -700); q.lineTo(150, -280); q.lineTo(-90, -280); q.quadraticCurveTo(110, -400, 84, -700); q.closePath(); }); fi('rgba(30,20,70,.16)');
  g.restore(); pf(torsoPfad); st(14);
}
function auge(x, y, o, s) {
  const m = o.m, zu = o.blink || 0; const lk = o.look || [0, 0];
  if (m === 'lach' || m === 'selig') { pf(q => q.arc(x, y + 12, 27, PI * 1.12, PI * 1.88)); st(12); return; }
  if (m === 'schlaf') { pf(q => q.arc(x, y - 8, 27, .2, PI - .2)); st(12); return; }
  const r = m === 'schock' || m === 'angst' ? 38 : 32;
  if (zu > .85) { pf(q => { q.moveTo(x - r, y + 6); q.quadraticCurveTo(x, y + 16, x + r, y + 6); }); st(11); return; }
  g.save(); pf(q => q.ellipse(x, y, r, r * (1 - zu * .85), 0, 0, 2 * PI)); fi('#fff'); g.clip();
  const pr = m === 'schock' ? 11 : 15; ell(x + lk[0] * 13, y + lk[1] * 13 + 2, pr, pr, OL, 0); ell(x + lk[0] * 13 + 5, y + lk[1] * 13 - 4, 5, 5, '#fff', 0);
  const lid = { boese: .42, stolz: .45, entschl: .34, muede: .55, traurig: .22, skept: .5 }[m] || 0;
  if (lid) { g.fillStyle = o.hautC; g.beginPath(); const dy = m === 'boese' || m === 'entschl' ? s * 12 : m === 'traurig' ? -s * 14 : 0; const Y = y - r + 2 * r * lid; g.moveTo(x - r - 5, y - r - 9); g.lineTo(x + r + 5, y - r - 9); g.lineTo(x + r + 5, Y - dy); g.lineTo(x - r - 5, Y + dy); g.fill(); g.beginPath(); g.moveTo(x - r - 5, Y + dy); g.lineTo(x + r + 5, Y - dy); st(10); }
  g.restore(); pf(q => q.ellipse(x, y, r, r * (1 - zu * .85), 0, 0, 2 * PI)); st(10);
}
function gesicht(o) {
  const lk = o.look || [0, 0], fx = 34 + lk[0] * 22, fy = lk[1] * 18, m = o.m, t = o.t;
  const ey = -808 + fy, xl = fx - 54, xr = fx + 54;
  auge(xl, ey, o, -1); auge(xr, ey, o, 1);
  const br = { boese: [26, 6], entschl: [18, 2], traurig: [-22, -8], angst: [-24, -16], schock: [-6, -26], froh: [-4, -14], lach: [-6, -10], stolz: [4, -4], skept: [10, 0], muede: [-10, 0], selig: [-8, -6] }[m] || [0, -4];
  const bw = o.brauen || OL; for (const s of [-1, 1]) { const bx = fx + s * 56, by = ey - 58 + br[1] + (m === 'skept' && s > 0 ? -18 : 0); pf(q => { q.moveTo(bx - s * 32, by + br[0] * .7); q.quadraticCurveTo(bx, by - 10, bx + s * 32, by - br[0] * .7); }); st(o.dickeBrauen ? 26 : 14); if (o.dickeBrauen) { st(14, bw); } }
  if (o.brille) { for (const x of [xl, xr]) { pf(q => q.arc(x, ey, 50, 0, 2 * PI)); fi('rgba(190,230,255,.22)'); st(11, '#5a2f1c'); } pf(q => { q.moveTo(xl + 50, ey - 6); q.quadraticCurveTo(fx, ey - 18, xr - 50, ey - 6); }); st(10, '#5a2f1c'); }
  // Nase
  pf(q => { q.moveTo(fx + 4, ey + 26); q.quadraticCurveTo(fx + 34, ey + 52, fx + 4, ey + 58); }); st(10);
  if (['lach', 'froh', 'selig'].includes(m)) for (const s of [-1, 1]) ell(fx + s * 92, ey + 48, 24, 14, 'rgba(255,110,90,.4)', 0);
  const my = ey + 92, mx = fx + 2, red = o.rede ? Math.abs(Math.sin(t * 13)) * .7 + .3 * Math.abs(Math.sin(t * 7.3)) : 0;
  const bart = o.bart && (() => { pf(q => { q.moveTo(mx, my - 24); q.bezierCurveTo(mx + 30, my - 38, mx + 74, my - 20, mx + 82, my + 14); q.bezierCurveTo(mx + 50, my + 12, mx + 24, my + 8, mx, my - 2); q.bezierCurveTo(mx - 24, my + 8, mx - 50, my + 12, mx - 82, my + 14); q.bezierCurveTo(mx - 74, my - 20, mx - 30, my - 38, mx, my - 24); }); fi(o.bart); st(9); });
  const yy = o.bart ? my + 16 : my;
  if (m === 'lach' || (red > .25 && m !== 'schock')) {
    const h = m === 'lach' ? 44 + 14 * Math.abs(Math.sin(t * 15)) : 14 + red * 30, w = m === 'lach' ? 50 : 30;
    pf(q => { if (m === 'lach' || m === 'froh') { q.moveTo(mx - w, yy - 12); q.quadraticCurveTo(mx, yy, mx + w, yy - 12); q.bezierCurveTo(mx + w, yy + h, mx - w, yy + h, mx - w, yy - 12); } else q.ellipse(mx, yy + 4, w, h * .75, 0, 0, 2 * PI); q.closePath(); });
    fi('#5a1024'); st(11); g.save(); g.clip(); ell(mx, yy + h * .75, w * .7, h * .4, '#ff5a5a', 0); g.restore();
  } else if (m === 'schock') { ell(mx, yy + 12, 24, 34, '#5a1024', 11); ell(mx, yy + 28, 13, 12, '#ff5a5a', 0); }
  else if (m === 'boese') { pf(q => { q.moveTo(mx - 36, yy + 14); q.quadraticCurveTo(mx, yy - 18, mx + 36, yy + 14); }); st(12); }
  else if (m === 'traurig') { pf(q => { q.moveTo(mx - 28, yy + 12); q.quadraticCurveTo(mx, yy - 14, mx + 28, yy + 12); }); st(11); }
  else if (m === 'angst') { pf(q => { q.moveTo(mx - 40, yy + 4); for (let i = 1; i <= 6; i++) q.lineTo(mx - 40 + i * 13.3, yy + 4 + (i % 2 ? -11 : 9)); }); st(11); }
  else if (m === 'entschl') { pf(q => q.roundRect(mx - 32, yy - 10, 64, 24, 9)); fi('#fff'); st(10); pf(q => { for (const x of [-12, 10]) { q.moveTo(mx + x, yy - 9); q.lineTo(mx + x, yy + 13); } }); st(6); }
  else if (m === 'skept' || m === 'muede') { pf(q => { q.moveTo(mx - 24, yy + 2); q.lineTo(mx + 26, yy - 4); }); st(11); }
  else { const k = m === 'froh' || m === 'selig' ? 26 : m === 'stolz' ? 16 : 6; pf(q => { q.moveTo(mx - 34, yy - 4); q.quadraticCurveTo(mx + 4, yy + k, mx + 38, yy - 10); }); st(11); }
  if (bart) bart();
  if (o.schweiss) { const p = (t * .7) % 1; for (const [dx, q0] of [[-138, 0], [150, .5]]) { const q = (p + q0) % 1; g.globalAlpha = 1 - q; pf(z => { const X = dx, Y = -870 + q * 110; z.moveTo(X, Y - 26); z.bezierCurveTo(X + 22, Y + 4, X + 14, Y + 22, X, Y + 22); z.bezierCurveTo(X - 14, Y + 22, X - 22, Y + 4, X, Y - 26); }); fi('#6cc6ff'); st(8); g.globalAlpha = 1; } }
  if (o.traene) { pf(q => { q.moveTo(xl - 8, ey + 34); q.bezierCurveTo(xl + 14, ey + 66, xl + 8, ey + 84, xl - 8, ey + 84); q.bezierCurveTo(xl - 24, ey + 84, xl - 28, ey + 66, xl - 8, ey + 34); }); fi('#6cc6ff'); st(7); }
}
function haareHinten(o) { const c = o.haar || '#2a2030'; if (o.frisur === 'lang') { pf(q => { q.moveTo(-150, -850); q.bezierCurveTo(-200, -700, -170, -600, -130, -570); q.lineTo(80, -580); q.lineTo(120, -850); q.closePath(); }); fi(c); st(12); } if (o.frisur === 'dutt') ell(-120, -930, 62, 58, c, 12); if (o.frisur === 'zopf') { pf(q => { q.moveTo(-130, -880); q.bezierCurveTo(-260, -880, -230, -720, -190, -690); q.bezierCurveTo(-180, -760, -140, -780, -120, -800); }); fi(c); st(12); } }
function haare(o) { const c = o.haar || '#2a2030', f = o.frisur || 'kurz';
  if (f === 'glatze') { pf(q => { q.moveTo(-30, -962); q.quadraticCurveTo(-10, -1000, 14, -985); q.moveTo(-6, -962); q.quadraticCurveTo(14, -996, 40, -980); }); st(8); return; }
  if (f === 'seiten') { for (const s of [-1, 1]) { pf(q => { q.moveTo(s * 150, -880); q.bezierCurveTo(s * 192, -860, s * 190, -770, s * 146, -752); q.quadraticCurveTo(s * (s > 0 ? 140 : 112), -810, s * (s > 0 ? 138 : 118), -880); q.closePath(); }); fi(c); st(11); } return; }
  const vorn = f === 'bob' || f === 'lang' || f === 'dutt' || f === 'zopf';
  pf(q => { q.moveTo(-156, -790); q.bezierCurveTo(-190, -1010, -60, -1010, 10, -988); q.bezierCurveTo(110, -1000, 178, -930, 152, vorn ? -850 : -870); if (vorn) { q.quadraticCurveTo(70, -880, 40, -930); q.quadraticCurveTo(-40, -860, -112, -850); if (f === 'bob') { q.lineTo(-104, -716); q.quadraticCurveTo(-176, -706, -156, -790); } } else { q.lineTo(118, -890); q.lineTo(86, -920); q.lineTo(48, -884); q.lineTo(8, -918); q.lineTo(-36, -880); q.lineTo(-84, -904); q.lineTo(-112, -840); } q.closePath(); }); fi(c); st(12);
  pf(q => { q.moveTo(-104, -936); q.quadraticCurveTo(-60, -976, -10, -970); }); st(9, 'rgba(255,255,255,.28)');
}
function hut(o) { const h = o.hut; if (!h) return; const hc = o.hutC;
  if (h === 'hut') { const c = hc || '#7a5236'; pf(q => { q.moveTo(-122, -916); q.bezierCurveTo(-120, -1060, -70, -1086, -20, -1056); q.bezierCurveTo(40, -1092, 120, -1050, 124, -916); q.closePath(); }); fi(verlauf(c, -100, -1070, 120, -920)); st(13); pf(q => { q.moveTo(-124, -950); q.quadraticCurveTo(0, -924, 126, -950); q.lineTo(126, -914); q.quadraticCurveTo(0, -888, -124, -914); q.closePath(); }); fi('#2c2238'); st(9); pf(q => { q.moveTo(-206, -922); q.bezierCurveTo(-120, -880, 120, -880, 212, -930); q.bezierCurveTo(170, -870, -150, -860, -206, -922); }); fi(c); st(13); }
  else if (h === 'stroh') { const c = hc || '#f2cf6a'; pf(q => { q.moveTo(-228, -892); q.lineTo(-20, -1084); q.quadraticCurveTo(4, -1100, 28, -1084); q.lineTo(236, -892); q.quadraticCurveTo(0, -850, -228, -892); }); fi(verlauf(c, -120, -1080, 180, -880)); st(13); for (let i = 1; i < 4; i++) { pf(q => { q.moveTo(-228 + i * 52, -892 - i * 48); q.quadraticCurveTo(0, -850 - i * 52, 236 - i * 52, -892 - i * 48); }); st(7, '#a8782c'); } pf(q => { for (const x of [-120, -50, 30, 110]) { q.moveTo(x * .3, -1060); q.lineTo(x * 1.2, -884); } }); st(5, '#a8782c'); }
  else if (h === 'helm') { const c = hc || '#ffc62e'; pf(q => { q.moveTo(-154, -890); q.bezierCurveTo(-160, -1080, 160, -1080, 156, -890); q.closePath(); }); fi(verlauf(c, -120, -1040, 140, -890)); st(13); pf(q => { for (const x of [-44, 44]) { q.moveTo(x, -1024); q.lineTo(x * 1.3, -894); } }); st(9); pf(q => q.roundRect(-176, -906, 376, 32, 16)); fi(c); st(12); }
  else if (h === 'feuerhelm') { const c = '#dfe5ee'; pf(q => { q.moveTo(-160, -876); q.bezierCurveTo(-170, -1090, 160, -1090, 158, -890); q.lineTo(206, -872); q.lineTo(-160, -872); q.lineTo(-206, -790); q.lineTo(-166, -770); q.closePath(); }); fi(verlauf(c, -120, -1050, 150, -880)); st(13); pf(q => { q.moveTo(-10, -1036); q.quadraticCurveTo(16, -1050, 40, -1034); q.lineTo(50, -886); q.lineTo(-20, -886); q.closePath(); }); fi('#e8392e'); st(9); ell(16, -944, 22, 22, '#ffd23f', 8); }
  else if (h === 'kappe') { const c = hc || '#2d5fc4'; pf(q => { q.moveTo(-154, -884); q.bezierCurveTo(-150, -1050, 150, -1050, 150, -890); q.closePath(); }); fi(verlauf(c, -100, -1040, 140, -890)); st(13); pf(q => { q.moveTo(20, -902); q.quadraticCurveTo(170, -920, 240, -866); q.quadraticCurveTo(130, -860, 20, -876); q.closePath(); }); fi(dunkel(c, .75)); st(12); ell(60, -954, 24, 24, '#fff', 8); }
  else if (h === 'tuch') { const c = hc || '#f7f3ea'; pf(q => { q.moveTo(-160, -900); q.quadraticCurveTo(0, -960, 158, -906); q.lineTo(152, -866); q.quadraticCurveTo(0, -910, -156, -856); q.closePath(); }); fi(c); st(12); pf(q => { q.moveTo(-150, -880); q.lineTo(-226, -910); q.lineTo(-204, -866); q.lineTo(-232, -826); q.closePath(); }); fi(c); st(11); for (const x of [-90, -20, 60, 120]) ell(x, -912 + Math.abs(x - 10) * .1, 10, 10, '#3a6ad0', 0); }
  else if (h === 'kopftuch') { const c = hc || '#e85a78'; pf(q => { q.moveTo(-160, -800); q.bezierCurveTo(-196, -1040, 170, -1050, 156, -880); q.quadraticCurveTo(30, -950, -110, -840); q.closePath(); }); fi(verlauf(c, -120, -1040, 140, -860)); st(13); pf(q => { q.moveTo(-150, -810); q.lineTo(-220, -770); q.lineTo(-180, -750); q.lineTo(-190, -700); q.lineTo(-130, -790); q.closePath(); }); fi(c); st(11); for (const [x, y] of [[-90, -930], [-10, -970], [70, -960], [-120, -870]]) ell(x, y, 10, 10, '#fff', 0); }
}
function requisit(o, x, y, p) { g.save(); g.translate(x, y);
  if (p === 'stab') { pf(q => { q.moveTo(0, -30); q.lineTo(10, 330); }); st(26); st(12, '#8a5a32'); }
  else if (p === 'forke') { g.rotate(.1); pf(q => { q.moveTo(0, 340); q.lineTo(0, -330); }); st(26); st(12, '#b07a42'); pf(q => { q.moveTo(-50, -450); q.lineTo(-50, -350); q.quadraticCurveTo(0, -310, 50, -350); q.lineTo(50, -450); q.moveTo(0, -330); q.lineTo(0, -460); }); st(14); }
  else if (p === 'plan') { g.rotate(-.12); pf(q => q.roundRect(-40, -170, 330, 230, 10)); fi('#2f6fd8'); st(12); pf(q => { for (let i = 1; i < 6; i++) { q.moveTo(-40 + i * 55, -168); q.lineTo(-40 + i * 55, 58); } for (let i = 1; i < 4; i++) { q.moveTo(-38, -170 + i * 57); q.lineTo(288, -170 + i * 57); } }); st(3, 'rgba(255,255,255,.35)'); pf(q => { q.moveTo(0, 30); q.lineTo(250, 30); for (const x of [20, 80, 140, 200]) q.rect(x, -110, 24, 140); q.rect(10, -130, 226, 20); }); st(7, '#fff'); }
  else if (p === 'blume') { for (const [a, c] of [[-.5, '#ffe14a'], [0, '#fff'], [.5, '#ff8ab0']]) { g.save(); g.rotate(a); pf(q => { q.moveTo(0, 70); q.lineTo(0, -120); }); st(12, '#2f8a4a'); for (let i = 0; i < 6; i++) { g.save(); g.translate(0, -130); g.rotate(i * PI / 3); ell(0, -28, 17, 28, c, 7); g.restore(); } ell(0, -130, 16, 16, '#f0a020', 7); g.restore(); } pf(q => { q.moveTo(-60, -20); q.lineTo(60, -20); q.lineTo(14, 100); q.lineTo(-14, 100); q.closePath(); }); fi('#fff4dc'); st(10); }
  else if (p === 'hutHand') { g.translate(0, 40); g.scale(.9, .9); g.translate(0, 960); hut({ hut: 'hut' }); }
  else if (p === 'schere') { g.rotate(-.3); pf(q => { q.moveTo(0, 0); q.lineTo(230, -34); q.moveTo(0, 0); q.lineTo(226, 34); }); st(24); st(12, '#ffcf3f'); for (const s of [-1, 1]) { ell(-34, s * 34, 30, 24, null, 24); ell(-34, s * 34, 30, 24, null, 11); g.lineWidth = 11; g.strokeStyle = '#ffcf3f'; g.stroke(); } }
  else if (p && p.startsWith('schild:')) { const T = p.slice(7).split('/'); pf(q => { q.moveTo(0, 220); q.lineTo(0, -210); }); st(30); st(16, '#b07a42'); g.translate(0, -300); g.rotate(-.05); pf(q => q.roundRect(-190, -110, 380, 220, 14)); fi('#fff6e0'); st(14); if (o.flip) g.scale(-1, 1); g.fillStyle = '#d8302a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${T.length > 1 ? 92 : 110}px Inter`; T.forEach((l, i) => g.fillText(l, 0, (i - (T.length - 1) / 2) * 94 + 6)); }
  g.restore(); }
function hand(x, y, o) { ell(x, y, 29, 27, '#fffdf6', 11); pf(q => { q.moveTo(x - 6, y - 4); q.quadraticCurveTo(x + 4, y + 8, x + 14, y); }); st(6); }

// o: {flip, kleid, farbe, frisur, hut, m, look, armV, armH (Handziele relativ Schulter), geh (Phase), lauf, lean, kopf, hock, sitz, knie, hop, t, blink, inV, inH, rede, rot}
export function stick(ctx, o) {
  g = ctx; const t = o.t; g.save(); g.translate(CW / 2, FY); if (o.flip) g.scale(-1, 1);
  const w = o.lauf ? 1 : o.geh !== undefined ? .62 : 0, ph = (o.geh ?? 0); const s = Math.sin(ph), c = Math.cos(ph);
  const bob = w ? -Math.abs(c) * 26 * w : Math.sin(t * 2.4 + (o.seed || 0)) * 4; const hock = (o.hock || 0) * 170;
  if (o.nurHut) { g.translate(0, 860); hut(o); g.restore(); return; }
  g.translate(0, -(o.hop || 0)); const by = bob + hock; const hc = o.hose || OL, bw = o.hose ? 22 : 17;
  const lean = (o.lean || 0) + (o.lauf ? .16 : 0);
  const fuss = (x, y, r = 0) => { g.save(); g.translate(x, y); g.rotate(r); if (o.stiefel) { pf(q => { q.moveTo(-26, -92); q.lineTo(26, -92); q.lineTo(26, -34); q.quadraticCurveTo(76, -30, 74, 2); q.lineTo(-28, 2); q.closePath(); }); fi(verlauf(o.stiefel, -20, -80, 60, 0)); st(12); pf(q => { q.moveTo(-26, -66); q.lineTo(26, -66); }); st(8); } else ell(20, -12, 48, 20, o.schuh || '#2c2238', 10); g.restore(); };
  const huefte = -350 + by;
  const bein = (sx, phs, zeich) => { const S = Math.sin(ph + phs), C = Math.cos(ph + phs); let fx = sx * 52, fy = 0, r = 0; if (w) { fx = sx * 14 + S * 150 * w; fy = -Math.max(0, C) * 110 * w; r = -S * .5 * w; } if (o.breit) fx = sx * 52 * (1 + o.breit); if (o.sitz) { fx = sx * 26 + 170; fy = 0; } if (o.knie) { fx = sx > 0 ? 130 : -150; }
    const hx = sx * 46; if (o.sitz) { nudel(hx, huefte + 4, fx - 10, huefte + 20, 0, bw, hc); nudel(fx - 10, huefte + 20, fx, fy - 20, 0, bw, hc); } else nudel(hx, huefte, fx, fy - (o.stiefel ? 80 : 20), (w ? 60 * w : 8 * sx) + hock * .5 * (sx > 0 ? -1 : -1), bw, hc); fuss(fx, fy, r); };
  bein(-1, PI); 
  g.save(); g.translate(0, huefte); g.rotate(lean); g.translate(0, 350);
  const sw = w ? s * 130 * w : 0; const dV = [40 - sw, 190], dH = [-40 + sw, 190];
  const aV = o.armV || dV, aH = o.armH || dH; const arm = (sx, a, p, vorn) => { const x0 = sx, y0 = -590, x1 = x0 + a[0], y1 = y0 + a[1]; const L = Math.hypot(a[0], a[1]), kn = Math.max(0, 1 - L / 330) * 190 + 18; nudel(x0, y0, x1, y1, (a[2] ?? 1) * kn * (vorn ? 1 : -1) * (a[0] >= 0 ? 1 : 1), 17); if (p) requisit(o, x1, y1, p); hand(x1, y1, o); };
  if (!o.armHvorn) arm(-112, aH, o.inH, false);
  g.restore();
  bein(1, 0);
  g.save(); g.translate(0, huefte); g.rotate(lean); g.translate(0, 350);
  kleid(o);
  // Kopf
  g.save(); g.translate(0, -640); g.rotate((o.kopf || 0) - lean * .6 + Math.sin(t * 1.7 + (o.seed || 0)) * .015); if (o.kopfAb) g.translate(...o.kopfAb); g.translate(0, 640 + 6);
  haareHinten(o);
  const hautC = o.rot ? `rgb(${251 - 10 * o.rot},${241 - 150 * o.rot},${226 - 130 * o.rot})` : HAUT; o.hautC = hautC;
  ell(-150, -796, 26, 32, hautC, 12);
  const gr = g.createRadialGradient(-50, -880, 30, 0, -810, 190); gr.addColorStop(0, '#fffaf2'); if (o.rot) gr.addColorStop(0, hautC); gr.addColorStop(.62, hautC); gr.addColorStop(1, o.rot ? '#a02838' : '#e2bb98');
  pf(q => q.ellipse(0, -812, 158, 152, 0, 0, 2 * PI)); fi(gr); st(15);
  if (o.dreck) for (const [x, y, r] of [[-80, -760, 20], [100, -720, 14], [-40, -900, 16]]) ell(x, y, r * 1.6, r, 'rgba(110,80,60,.5)', 0);
  haare(o); gesicht(o); hut(o);
  g.restore();
  arm(112, aV, o.inV, true); if (o.armHvorn) arm(-90, aH, o.inH, true);
  g.restore(); g.restore();
}
