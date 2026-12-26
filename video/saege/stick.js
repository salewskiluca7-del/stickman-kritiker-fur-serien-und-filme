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
  } else if (k === 'ruestung') {
    pf(q => { q.moveTo(-150, -700); q.lineTo(150, -700); q.lineTo(150, -612); q.quadraticCurveTo(0, -560, -150, -612); q.closePath(); }); fi('#8f9ab2'); st(10);
    pf(q => { q.moveTo(8, -590); q.quadraticCurveTo(30, -500, 8, -420); }); st(9); pf(q => { q.moveTo(-88, -560); q.quadraticCurveTo(-104, -500, -86, -450); }); st(20, 'rgba(255,255,255,.65)');
    pf(q => { q.moveTo(-170, -420); q.quadraticCurveTo(0, -384, 170, -420); q.lineTo(170, -280); q.lineTo(-170, -280); q.closePath(); }); fi(o.rock || '#8f9ab2'); st(10); pf(q => { for (const x of [-70, 0, 70]) { q.moveTo(x, -396); q.lineTo(x * 1.15, -290); } }); st(8);
    pf(q => { q.moveTo(-170, -424); q.quadraticCurveTo(0, -388, 170, -424); }); st(28, OL); st(13, '#8a5a32'); ell(6, -404, 20, 17, '#ffcf3f', 8);
    for (const [x, y] of [[-96, -636], [-40, -616], [40, -614], [96, -634]]) ell(x, y, 7, 7, '#e8edf6', 5);
  } else if (k === 'wams') {
    const z = o.schlitz || '#ffd23f'; for (const x of [-88, -36, 36, 88]) { pf(q => { q.moveTo(x, -600); q.quadraticCurveTo(x + 16, -540, x, -470); q.quadraticCurveTo(x - 16, -540, x, -600); }); fi(z); st(8); } pf(q => { q.moveTo(0, -670); q.lineTo(0, -430); }); st(8); for (const y of [-600, -550, -500, -450]) ell(0, y, 8, 8, '#ffcf3f', 5);
    pf(q => { q.moveTo(-170, -420); q.quadraticCurveTo(0, -384, 170, -420); }); st(28, OL); st(13, '#5a3422'); ell(6, -402, 18, 16, '#ffcf3f', 8);
  } else if (k === 'kittel') {
    pf(q => { q.moveTo(-40, -680); q.lineTo(0, -570); q.lineTo(40, -680); }); fi('#fff4dc'); st(9); pf(q => { q.moveTo(-170, -424); q.quadraticCurveTo(0, -390, 170, -424); }); st(26, OL); st(12, '#8a6a3a');
    if (o.flick) { pf(q => q.rect(46, -520, 54, 50)); fi(o.flick); st(7); }
  } else if (k === 'leder') {
    pf(q => q.roundRect(-92, -600, 184, 380, 24)); fi(verlauf('#8a5432', -90, -600, 100, -300)); st(11); pf(q => { q.moveTo(-80, -596); q.lineTo(-104, -680); q.moveTo(80, -596); q.lineTo(104, -680); q.moveTo(-92, -440); q.lineTo(-170, -452); q.moveTo(92, -440); q.lineTo(170, -452); }); st(13); for (const [x, y] of [[-50, -520], [40, -480], [-10, -400]]) ell(x, y, 16, 9, 'rgba(30,15,20,.4)', 0);
  } else if (k === 'haft') {
    pf(q => { q.moveTo(0, -670); q.lineTo(0, -290); }); st(8); for (const [x, y] of [[-70, -570], [62, -540], [-60, -430], [66, -400]]) { pf(q => { q.moveTo(x, y + 34); q.lineTo(x, y - 20); q.moveTo(x - 22, y + 6); q.lineTo(x, y - 22); q.lineTo(x + 22, y + 6); }); st(11, '#5a3a4a'); } pf(q => { q.moveTo(-50, -680); q.quadraticCurveTo(0, -620, 50, -680); }); st(18, OL);
  } else if (k === 'uniform') {
    for (const s of [-1, 1]) for (const y of [-600, -540, -480]) ell(s * 34, y, 10, 10, '#ffcf3f', 6); pf(q => q.rect(-60, -690, 120, 40)); fi('#e8392e'); st(9); pf(q => { q.moveTo(-170, -424); q.quadraticCurveTo(0, -388, 170, -424); }); st(32, OL); st(17, '#fff6e0'); pf(q => q.rect(-24, -432, 48, 40)); fi('#ffcf3f'); st(8);
  } else if (k === 'pelz') {
    pf(q => { q.moveTo(-44, -690); q.lineTo(44, -690); q.lineTo(30, -270); q.lineTo(-30, -270); q.closePath(); }); fi('#fffaf0'); st(10); for (const [x, y] of [[-12, -610], [14, -550], [-10, -490], [12, -430], [-8, -370]]) ell(x, y, 6, 13, OL, 0);
    pf(q => { q.moveTo(-76, -650); q.quadraticCurveTo(0, -560, 76, -650); }); st(24, OL); st(11, '#ffcf3f'); ell(0, -596, 22, 22, '#ff5a4a', 8);
  } else if (k === 'tank') {
    pf(q => { q.moveTo(-120, -720); q.quadraticCurveTo(-76, -600, 0, -600); q.quadraticCurveTo(76, -600, 120, -720); q.closePath(); }); fi(o.hautC || '#fff8ee'); st(10); pf(q => { q.moveTo(-64, -520); q.quadraticCurveTo(-30, -480, 0, -512); q.quadraticCurveTo(30, -480, 64, -520); }); st(9); pf(q => { q.moveTo(-170, -424); q.quadraticCurveTo(0, -390, 170, -424); q.lineTo(170, -270); q.lineTo(-170, -270); q.closePath(); }); fi(o.hose || '#2c2840'); st(10); pf(q => { q.moveTo(-160, -400); q.quadraticCurveTo(0, -364, 160, -400); }); st(9, '#fff');
  } else if (k === 'kittelW') {
    pf(q => { q.moveTo(-60, -690); q.lineTo(0, -560); q.lineTo(60, -690); }); fi('#8ed0f0'); st(9); pf(q => { q.moveTo(0, -560); q.lineTo(0, -270); }); st(9); for (const y of [-500, -430, -360]) ell(18, y, 8, 8, OL, 0); pf(q => q.roundRect(48, -530, 62, 58, 8)); st(9); pf(q => { q.moveTo(66, -530); q.lineTo(66, -556); q.moveTo(88, -530); q.lineTo(88, -550); }); st(10, '#2f6fd8');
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
  if (o.bauch) { ell(56, -420, 118, 112, c, 12); }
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
  if (h === 'zylinder') { const c = hc || '#3a3450'; pf(q => { q.moveTo(-118, -930); q.bezierCurveTo(-108, -1040, -124, -1120, -136, -1190); q.quadraticCurveTo(0, -1226, 140, -1190); q.bezierCurveTo(126, -1120, 112, -1040, 122, -930); q.closePath(); }); fi(verlauf(c, -120, -1190, 130, -930)); st(13); pf(q => { q.moveTo(-119, -972); q.quadraticCurveTo(0, -946, 122, -972); q.lineTo(122, -924); q.quadraticCurveTo(0, -898, -119, -924); q.closePath(); }); fi(o.bandC || '#e8392e'); st(9); pf(q => { q.moveTo(-204, -936); q.quadraticCurveTo(-150, -906, 0, -900); q.quadraticCurveTo(150, -906, 208, -940); q.bezierCurveTo(170, -868, -160, -862, -204, -936); }); fi(c); st(13); return; }
  if (h === 'haftmuetze') { const c = hc || '#e4d2a4'; pf(q => { q.moveTo(-150, -896); q.bezierCurveTo(-160, -1010, -120, -1030, 0, -1036); q.bezierCurveTo(130, -1030, 162, -1010, 152, -896); q.quadraticCurveTo(0, -946, -150, -896); q.closePath(); }); fi(verlauf(c, -120, -1030, 150, -890)); st(13); pf(q => { q.moveTo(10, -960); q.lineTo(10, -1006); q.moveTo(-10, -988); q.lineTo(10, -1008); q.lineTo(30, -988); }); st(9, '#5a3a4a'); return; }
  if (h === 'hut') { const c = hc || '#7a5236'; pf(q => { q.moveTo(-122, -916); q.bezierCurveTo(-120, -1060, -70, -1086, -20, -1056); q.bezierCurveTo(40, -1092, 120, -1050, 124, -916); q.closePath(); }); fi(verlauf(c, -100, -1070, 120, -920)); st(13); pf(q => { q.moveTo(-124, -950); q.quadraticCurveTo(0, -924, 126, -950); q.lineTo(126, -914); q.quadraticCurveTo(0, -888, -124, -914); q.closePath(); }); fi('#2c2238'); st(9); pf(q => { q.moveTo(-206, -922); q.bezierCurveTo(-120, -880, 120, -880, 212, -930); q.bezierCurveTo(170, -870, -150, -860, -206, -922); }); fi(c); st(13); }
  else if (h === 'haube') { const c = hc || '#ffffff'; pf(q => { q.moveTo(-160, -880); q.bezierCurveTo(-216, -1000, -150, -1110, -10, -1100); q.bezierCurveTo(150, -1110, 214, -1000, 160, -880); q.quadraticCurveTo(0, -940, -160, -880); q.closePath(); }); fi(verlauf(c, -130, -1080, 170, -890)); st(13); pf(q => { q.moveTo(-150, -906); q.quadraticCurveTo(0, -966, 152, -906); for (const x of [-90, -30, 40, 100]) { q.moveTo(x, -940 - (90 - Math.abs(x)) * .1); q.lineTo(x * 1.15, -1010); } }); st(7, '#b8c4d8'); }
  else if (h === 'band') { pf(q => { q.moveTo(-160, -900); q.quadraticCurveTo(0, -960, 158, -900); q.lineTo(158, -956); q.quadraticCurveTo(0, -1014, -160, -956); q.closePath(); }); fi(hc || '#e8392e'); st(12); }
  else if (h === 'eisenhut') { const c = hc || '#aab4ca'; pf(q => { q.moveTo(-138, -900); q.bezierCurveTo(-140, -1070, -40, -1080, 0, -1100); q.bezierCurveTo(40, -1080, 140, -1070, 140, -900); q.closePath(); }); fi(verlauf(c, -120, -1060, 140, -890)); st(13); pf(q => { q.moveTo(0, -1096); q.lineTo(4, -900); }); st(9); pf(q => { q.moveTo(-222, -874); q.quadraticCurveTo(-130, -950, 0, -934); q.quadraticCurveTo(140, -950, 226, -874); q.quadraticCurveTo(0, -910, -222, -874); q.closePath(); }); fi(c); st(13); pf(q => { q.moveTo(-90, -980); q.quadraticCurveTo(-76, -1030, -40, -1044); }); st(14, 'rgba(255,255,255,.7)'); }
  else if (h === 'ritter') { const c = hc || '#b4bdd2'; pf(q => { q.moveTo(-60, -1010); q.bezierCurveTo(-170, -1190, -330, -1120, -330, -960); q.bezierCurveTo(-270, -1030, -220, -1000, -140, -940); q.closePath(); }); fi(o.feder || '#e8392e'); st(12); pf(q => { q.moveTo(-90, -1010); q.bezierCurveTo(-170, -1100, -250, -1080, -290, -1010); }); st(7); pf(q => { q.moveTo(-172, -720); q.bezierCurveTo(-210, -1090, 200, -1100, 172, -860); q.lineTo(128, -884); q.quadraticCurveTo(30, -930, -84, -880); q.quadraticCurveTo(-116, -790, -96, -690); q.closePath(); }); fi(verlauf(c, -140, -1060, 160, -860)); st(14); pf(q => { q.moveTo(-126, -940); q.bezierCurveTo(-60, -1080, 150, -1060, 196, -920); q.lineTo(150, -884); q.quadraticCurveTo(30, -950, -110, -880); q.closePath(); }); fi(verlauf('#cfd6e6', -100, -1040, 180, -900)); st(12); pf(q => { for (const x of [-10, 40, 90]) { q.moveTo(x, -978); q.lineTo(x + 8, -944); } }); st(9); ell(-122, -900, 20, 20, '#ffcf3f', 9); pf(q => { q.moveTo(-140, -960); q.quadraticCurveTo(-110, -1030, -50, -1050); }); st(13, 'rgba(255,255,255,.7)'); }
  else if (h === 'krone') { pf(q => { q.moveTo(-140, -890); q.lineTo(-156, -1050); q.lineTo(-84, -970); q.lineTo(-44, -1084); q.lineTo(6, -976); q.lineTo(58, -1084); q.lineTo(94, -970); q.lineTo(164, -1050); q.lineTo(146, -890); q.quadraticCurveTo(0, -930, -140, -890); q.closePath(); }); fi(verlauf('#ffcf3f', -120, -1060, 150, -900)); st(13); for (const [x, y, k] of [[-90, -936, '#ff4a5a'], [4, -946, '#3aa8ff'], [98, -936, '#5ad46a']]) ell(x, y, 17, 17, k, 8); for (const [x, y] of [[-156, -1056], [-44, -1090], [58, -1090], [164, -1056]]) ell(x, y, 14, 14, '#fff', 8); }
  else if (h === 'barett') { const c = hc || '#d8362e'; pf(q => { q.moveTo(-60, -960); q.bezierCurveTo(-150, -1200, -330, -1130, -300, -960); q.bezierCurveTo(-250, -1010, -190, -960, -120, -930); q.closePath(); }); fi(o.feder || '#fff'); st(11); pf(q => { q.moveTo(-90, -960); q.bezierCurveTo(-160, -1080, -230, -1070, -270, -1010); }); st(7); pf(q => { q.moveTo(-196, -900); q.bezierCurveTo(-230, -1060, 60, -1080, 170, -1000); q.bezierCurveTo(240, -950, 200, -890, 160, -884); q.quadraticCurveTo(0, -940, -196, -900); q.closePath(); }); fi(verlauf(c, -150, -1040, 180, -900)); st(13); ell(110, -936, 20, 20, '#ffcf3f', 8); }
  else if (h === 'kapuze') { const c = hc || '#7a6a4a'; pf(q => { q.moveTo(-190, -640); q.bezierCurveTo(-240, -960, -110, -1080, 30, -1010); q.bezierCurveTo(140, -990, 176, -920, 160, -880); q.quadraticCurveTo(60, -960, -40, -930); q.quadraticCurveTo(-130, -880, -100, -680); q.closePath(); }); fi(verlauf(c, -160, -1020, 150, -800)); st(13); }
  else if (h === 'turban') { const c = hc || '#fff6e6'; pf(q => { q.moveTo(-176, -880); q.bezierCurveTo(-240, -1010, -90, -1110, 10, -1090); q.bezierCurveTo(120, -1110, 240, -1000, 176, -880); q.quadraticCurveTo(0, -950, -176, -880); q.closePath(); }); fi(verlauf(c, -150, -1060, 180, -900)); st(13); pf(q => { q.moveTo(-190, -930); q.quadraticCurveTo(0, -1080, 120, -1070); q.moveTo(-150, -890); q.quadraticCurveTo(60, -1000, 190, -980); }); st(9); ell(20, -960, 20, 24, '#e8392e', 8); }
  else if (h === 'nacht') { const c = '#fff6e6'; pf(q => { q.moveTo(-150, -880); q.bezierCurveTo(-140, -1040, 20, -1080, 80, -1040); q.bezierCurveTo(170, -1030, 230, -960, 240, -880); q.lineTo(196, -900); q.bezierCurveTo(170, -950, 150, -960, 130, -940); q.lineTo(150, -884); q.quadraticCurveTo(0, -930, -150, -880); q.closePath(); }); fi(verlauf(c, -120, -1040, 150, -890)); st(13); ell(226, -872, 26, 26, '#e8392e', 10); }
  else if (h === 'stroh') { const c = hc || '#f2cf6a'; pf(q => { q.moveTo(-228, -892); q.lineTo(-20, -1084); q.quadraticCurveTo(4, -1100, 28, -1084); q.lineTo(236, -892); q.quadraticCurveTo(0, -850, -228, -892); }); fi(verlauf(c, -120, -1080, 180, -880)); st(13); for (let i = 1; i < 4; i++) { pf(q => { q.moveTo(-228 + i * 52, -892 - i * 48); q.quadraticCurveTo(0, -850 - i * 52, 236 - i * 52, -892 - i * 48); }); st(7, '#a8782c'); } pf(q => { for (const x of [-120, -50, 30, 110]) { q.moveTo(x * .3, -1060); q.lineTo(x * 1.2, -884); } }); st(5, '#a8782c'); }
  else if (h === 'helm') { const c = hc || '#ffc62e'; pf(q => { q.moveTo(-154, -890); q.bezierCurveTo(-160, -1080, 160, -1080, 156, -890); q.closePath(); }); fi(verlauf(c, -120, -1040, 140, -890)); st(13); pf(q => { for (const x of [-44, 44]) { q.moveTo(x, -1024); q.lineTo(x * 1.3, -894); } }); st(9); pf(q => q.roundRect(-176, -906, 376, 32, 16)); fi(c); st(12); }
  else if (h === 'feuerhelm') { const c = '#dfe5ee'; pf(q => { q.moveTo(-160, -876); q.bezierCurveTo(-170, -1090, 160, -1090, 158, -890); q.lineTo(206, -872); q.lineTo(-160, -872); q.lineTo(-206, -790); q.lineTo(-166, -770); q.closePath(); }); fi(verlauf(c, -120, -1050, 150, -880)); st(13); pf(q => { q.moveTo(-10, -1036); q.quadraticCurveTo(16, -1050, 40, -1034); q.lineTo(50, -886); q.lineTo(-20, -886); q.closePath(); }); fi('#e8392e'); st(9); ell(16, -944, 22, 22, '#ffd23f', 8); }
  else if (h === 'kappe') { const c = hc || '#2d5fc4'; pf(q => { q.moveTo(-154, -884); q.bezierCurveTo(-150, -1050, 150, -1050, 150, -890); q.closePath(); }); fi(verlauf(c, -100, -1040, 140, -890)); st(13); pf(q => { q.moveTo(20, -902); q.quadraticCurveTo(170, -920, 240, -866); q.quadraticCurveTo(130, -860, 20, -876); q.closePath(); }); fi(dunkel(c, .75)); st(12); ell(60, -954, 24, 24, '#fff', 8); }
  else if (h === 'tuch') { const c = hc || '#f7f3ea'; pf(q => { q.moveTo(-160, -900); q.quadraticCurveTo(0, -960, 158, -906); q.lineTo(152, -866); q.quadraticCurveTo(0, -910, -156, -856); q.closePath(); }); fi(c); st(12); pf(q => { q.moveTo(-150, -880); q.lineTo(-226, -910); q.lineTo(-204, -866); q.lineTo(-232, -826); q.closePath(); }); fi(c); st(11); for (const x of [-90, -20, 60, 120]) ell(x, -912 + Math.abs(x - 10) * .1, 10, 10, '#3a6ad0', 0); }
  else if (h === 'kopftuch') { const c = hc || '#e85a78'; pf(q => { q.moveTo(-160, -800); q.bezierCurveTo(-196, -1040, 170, -1050, 156, -880); q.quadraticCurveTo(30, -950, -110, -840); q.closePath(); }); fi(verlauf(c, -120, -1040, 140, -860)); st(13); pf(q => { q.moveTo(-150, -810); q.lineTo(-220, -770); q.lineTo(-180, -750); q.lineTo(-190, -700); q.lineTo(-130, -790); q.closePath(); }); fi(c); st(11); for (const [x, y] of [[-90, -930], [-10, -970], [70, -960], [-120, -870]]) ell(x, y, 10, 10, '#fff', 0); }
}
function requisit(o, x, y, p) { g.save(); g.translate(x, y);
  if (p === 'saege') { g.rotate(o.sw ?? 0); const v = o.an ? Math.sin(o.t * 90) * 3 : 0; g.translate(v, -v); pf(q => q.roundRect(60, -34, 330, 54, 26)); fi('#c3cfe0'); st(12); const f = o.an ? (o.t * 9) % 1 : 0; pf(q => { for (let i = 0; i < 9; i++) { const X = 84 + (i + f) * 33; q.moveTo(X, -36); q.lineTo(X + 9, -54); q.lineTo(X + 16, -36); const Y = 380 - (i + f) * 33; q.moveTo(Y, 22); q.lineTo(Y - 9, 40); q.lineTo(Y - 16, 22); } }); fi('#fff'); st(8); pf(q => { q.moveTo(-20, -40); q.quadraticCurveTo(10, -110, 70, -56); }); st(34); st(17, '#3a3650'); pf(q => q.roundRect(-96, -64, 176, 118, 26)); fi(verlauf('#ff7a2a', -90, -60, 80, 60)); st(13); pf(q => q.roundRect(-86, 14, 150, 34, 12)); fi('#e8e4ec'); st(9); ell(-20, -14, 26, 26, '#3a3650', 9); ell(-20, -14, 9, 9, '#ffcf3f', 0); pf(q => { q.moveTo(-94, -44); q.quadraticCurveTo(-170, -50, -166, 6); q.quadraticCurveTo(-164, 44, -92, 36); }); st(32); st(15, '#3a3650'); }
  else if (p === 'patent') { g.rotate(.06); g.translate(70, -40); pf(q => q.rect(-120, -190, 330, 330)); fi('#fff4d8'); st(14); g.fillStyle = OL; g.font = '900 52px Inter'; g.textAlign = 'center'; g.fillText('PATENT', 45, -128); pf(q => { q.moveTo(-80, -104); q.lineTo(170, -104); }); st(7); pf(q => q.roundRect(-30, -40, 210, 50, 25)); fi('#c3cfe0'); st(9); pf(q => { for (let i = 0; i < 6; i++) { q.moveTo(0 + i * 28, -42); q.lineTo(9 + i * 28, -58); q.lineTo(18 + i * 28, -42); q.moveTo(0 + i * 28, 12); q.lineTo(9 + i * 28, 28); q.lineTo(18 + i * 28, 12); } }); st(6); ell(-46, -15, 40, 40, '#ffcf3f', 9); for (let i = 0; i < 2; i++) { pf(q => { q.moveTo(-80, 66 + i * 30); q.lineTo(80 + i * 40, 66 + i * 30); }); st(7); } ell(160, 98, 26, 26, '#e8392e', 7); }
  else if (p === 'messer') { g.rotate(o.sw ?? .6); pf(q => q.roundRect(-13, -30, 26, 120, 10)); fi('#8a5232'); st(10); pf(q => { q.moveTo(-13, -30); q.lineTo(-13, -130); q.quadraticCurveTo(16, -110, 13, -30); q.closePath(); }); fi('#e4ecf6'); st(10); }
  else if (p === 'taschenuhr') { pf(q => { q.moveTo(0, 0); q.quadraticCurveTo(30, 60, 0, 110); }); st(17); st(8, '#ffcf3f'); ell(0, 160, 50, 50, '#ffcf3f', 12); ell(0, 160, 34, 34, '#fffaf0', 7); pf(q => { q.moveTo(0, 138); q.lineTo(0, 160); q.lineTo(16, 168); }); st(7); }
  else if (p === 'baby') { pf(q => { q.moveTo(-120, 0); q.bezierCurveTo(-130, -90, 40, -110, 90, -40); q.bezierCurveTo(110, 30, 20, 80, -60, 60); q.quadraticCurveTo(-110, 50, -120, 0); }); fi(o.wickel || '#ffe28a'); st(13); ell(48, -34, 62, 60, HAUT, 12); for (const x of [28, 74]) { pf(q => q.arc(x, -36, 11, PI * 1.1, PI * 1.9)); st(8); } pf(q => q.arc(52, -14, 14, .1, PI - .1)); st(8); pf(q => { q.moveTo(44, -92); q.quadraticCurveTo(60, -122, 74, -100); }); st(9); }
  else if (p === 'wasserkanne') { pf(q => q.roundRect(-60, -30, 120, 130, 20)); fi('#8ad4f8'); st(13); }
  else if (p === 'glocke') { g.rotate(Math.sin(o.t * 22) * .35); pf(q => { q.moveTo(0, 20); q.lineTo(0, -60); }); st(30); st(15, '#8a5232'); pf(q => { q.moveTo(-28, -70); q.bezierCurveTo(-30, -150, -60, -160, -74, -210); q.lineTo(74, -210); q.bezierCurveTo(60, -160, 30, -150, 28, -70); q.closePath(); }); fi(verlauf('#ffcf3f', -70, -200, 70, -80)); st(13); ell(0, -218, 20, 16, '#8a5a2a', 9); }
  else if (p === 'knueppel') { g.rotate(o.sw ?? .5); pf(q => { q.moveTo(0, 40); q.lineTo(0, -230); }); st(48); st(30, '#5a3422'); }
  else if (p === 'rolle') { g.rotate(-.3); pf(q => q.roundRect(-150, -36, 300, 72, 20)); fi('#fff6e0'); st(12); pf(q => q.rect(-24, -38, 48, 76)); fi('#e8392e'); st(8); }
  else if (p === 'buch') { g.rotate(-.12); pf(q => q.roundRect(-84, -150, 168, 200, 10)); fi('#3aa86a'); st(13); pf(q => { q.moveTo(-54, -150); q.lineTo(-54, 50); }); st(8); pf(q => q.rect(-26, -110, 80, 40)); fi('#ffcf3f'); st(7); }
  else if (p === 'karte') { g.rotate(.12); pf(q => q.roundRect(-90, -120, 180, 116, 12)); fi('#5ab8f0'); st(12); pf(q => q.rect(-88, -96, 176, 24)); fi('#2c2840'); g.fillStyle = '#fff'; g.font = '900 40px Inter'; g.textAlign = 'center'; g.fillText('$', 40, -24); }
  else if (p === 'handtuch') { pf(q => { q.moveTo(-50, -20); q.lineTo(50, -20); q.lineTo(58, 150); q.lineTo(-46, 150); q.closePath(); }); fi('#fff'); st(12); pf(q => { q.moveTo(-46, 110); q.lineTo(56, 110); }); st(12, '#5ab8f0'); }
  else if (p === 'shaker') { g.rotate(o.sw ?? 0); pf(q => { q.moveTo(-50, -170); q.lineTo(50, -170); q.lineTo(40, 40); q.lineTo(-40, 40); q.closePath(); }); fi('#dff2ff'); st(12); pf(q => { q.moveTo(-46, -90); q.lineTo(46, -90); q.lineTo(38, 34); q.lineTo(-38, 34); q.closePath(); }); fi(o.shakeC || '#c98a5a'); pf(q => q.roundRect(-58, -214, 116, 50, 14)); fi('#e8392e'); st(12); pf(q => q.roundRect(-24, -246, 48, 34, 10)); fi('#2c2840'); st(10); }
  else if (p === 'hantel') { pf(q => { q.moveTo(-96, 0); q.lineTo(96, 0); }); st(34); st(16, '#b8c0d0'); for (const s of [-1, 1]) { pf(q => q.roundRect(s * 96 - 26, -72, 52, 144, 14)); fi('#4a5068'); st(13); pf(q => q.roundRect(s * 140 - 18, -50, 36, 100, 10)); fi('#5f6680'); st(12); } }
  else if (p === 'eimer') { pf(q => { q.arc(0, 40, 74, PI * 1.05, PI * 1.95); }); st(16); st(6, '#c8d0e0'); pf(q => { q.moveTo(-76, 40); q.lineTo(76, 40); q.lineTo(58, 190); q.lineTo(-58, 190); q.closePath(); }); fi(verlauf('#b8c4d8', -70, 40, 70, 190)); st(13); ell(0, 40, 76, 18, o.inhalt || '#ffe27a', 11); }
  else if (p === 'flasche') { g.rotate(o.sw ?? -.5); pf(q => { q.roundRect(-32, -150, 64, 190, 16); }); fi('#e8f6ff'); st(12); pf(q => q.roundRect(-26, -86, 52, 120, 10)); fi('#fff2b0'); st(7); pf(q => q.roundRect(-18, -186, 36, 40, 8)); fi('#3aa86a'); st(10); }
  else if (p === 'loeffel') { g.rotate(o.sw ?? .2); pf(q => { q.moveTo(0, 60); q.lineTo(0, -240); }); st(28); st(13, '#b07a42'); ell(0, -276, 42, 54, '#b07a42', 12); }
  else if (p === 'dose') { pf(q => q.roundRect(-84, -130, 168, 220, 22)); fi(verlauf('#2c2840', -80, -130, 90, 90)); st(13); pf(q => q.roundRect(-94, -172, 188, 52, 14)); fi('#e8392e'); st(12); pf(q => q.rect(-84, -80, 168, 110)); fi('#ffd23f'); st(9); g.fillStyle = OL; g.font = '900 40px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WHEY', 0, -24); }
  else if (p === 'schwert') { g.rotate(o.sw ?? .5); pf(q => { q.moveTo(-17, -30); q.lineTo(-15, -400); q.lineTo(0, -450); q.lineTo(15, -400); q.lineTo(17, -30); q.closePath(); }); fi('#dfe6f2'); st(12); pf(q => { q.moveTo(0, -50); q.lineTo(0, -380); }); st(7, '#9aa6c0'); pf(q => q.roundRect(-72, -46, 144, 26, 12)); fi('#ffcf3f'); st(11); pf(q => q.rect(-10, -22, 20, 80)); fi('#7a4a2a'); st(10); ell(0, 72, 18, 18, '#ffcf3f', 10); }
  else if (p === 'lanze') { g.rotate(o.sw ?? .9); pf(q => { q.moveTo(0, 300); q.lineTo(0, -620); }); st(30); st(15, '#b07a42'); pf(q => { q.moveTo(-26, -610); q.lineTo(0, -720); q.lineTo(26, -610); q.closePath(); }); fi('#dfe6f2'); st(12); pf(q => { q.moveTo(8, -590); q.quadraticCurveTo(100 + Math.sin(o.t * 9) * 12, -560, 190, -600 + Math.sin(o.t * 8) * 24); q.quadraticCurveTo(120, -520, 8, -480); q.closePath(); }); fi('#e8392e'); st(11); }
  else if (p === 'spiess') { pf(q => { q.moveTo(0, 330); q.lineTo(0, -560); }); st(26); st(12, '#b07a42'); pf(q => { q.moveTo(-20, -550); q.lineTo(0, -650); q.lineTo(20, -550); q.closePath(); }); fi('#dfe6f2'); st(11); pf(q => { q.moveTo(8, -530); q.quadraticCurveTo(90, -520, 84, -440); q.quadraticCurveTo(40, -470, 8, -460); q.closePath(); }); fi('#c6cee0'); st(11); }
  else if (p === 'fahne') { const f = o.fahnC || ['#1c1a2e', '#fff'], w1 = Math.sin(o.t * 6) * 22, w2 = Math.sin(o.t * 6 + 2) * 22; pf(q => { q.moveTo(0, 330); q.lineTo(0, -620); }); st(26); st(12, '#b07a42'); pf(q => { q.moveTo(6, -610); q.bezierCurveTo(130, -640 + w1, 230, -570 + w2, 380, -610 + w1); q.lineTo(320, -500 + w1); q.lineTo(380, -380 + w1); q.bezierCurveTo(230, -340 + w2, 130, -410 + w1, 6, -370); q.closePath(); }); fi(f[0]); st(13); g.translate(150, -492 + w1 * .5); if (f[2] === 'kreuz') { pf(q => { q.moveTo(-60, 0); q.lineTo(60, 0); q.moveTo(0, -70); q.lineTo(0, 70); }); st(30, f[1]); } else rad(0, 0, 66, f[1]); }
  else if (p === 'wappen') { pf(q => { q.moveTo(-130, -150); q.quadraticCurveTo(0, -190, 130, -150); q.bezierCurveTo(150, 60, 70, 170, 0, 210); q.bezierCurveTo(-70, 170, -150, 60, -130, -150); q.closePath(); }); fi('#1c1a2e'); st(30, OL); st(15, '#cfd6e6'); rad(0, 0, 80, '#fff'); }
  else if (p === 'feder') { g.rotate(-.35); pf(q => { q.moveTo(0, 60); q.quadraticCurveTo(-50, -120, 40, -290); q.quadraticCurveTo(100, -130, 0, 60); q.closePath(); }); fi('#fff'); st(11); pf(q => { q.moveTo(0, 90); q.quadraticCurveTo(10, -120, 40, -280); }); st(8); }
  else if (p === 'hammer') { g.rotate(o.sw ?? .4); pf(q => { q.moveTo(0, 60); q.lineTo(0, -210); }); st(30); st(15, '#b07a42'); pf(q => q.roundRect(-84, -290, 168, 92, 12)); fi(verlauf('#7c86a0', -80, -290, 80, -200)); st(13); }
  else if (p === 'sack') { pf(q => { q.moveTo(-30, -10); q.bezierCurveTo(-130, 60, -120, 190, 0, 190); q.bezierCurveTo(120, 190, 130, 60, 30, -10); q.quadraticCurveTo(50, -50, 20, -60); q.lineTo(-20, -60); q.quadraticCurveTo(-50, -50, -30, -10); q.closePath(); }); fi(verlauf('#c99a5a', -100, 0, 110, 190)); st(13); pf(q => { q.moveTo(-34, -8); q.lineTo(34, -8); }); st(14, '#7a4a2a'); ell(0, 96, 38, 38, '#ffcf3f', 10); pf(q => { q.moveTo(0, 74); q.lineTo(0, 118); }); st(10); }
  else if (p === 'becher') { pf(q => { q.moveTo(-44, -90); q.lineTo(44, -90); q.lineTo(30, 20); q.lineTo(-30, 20); q.closePath(); }); fi('#ffcf3f'); st(12); }
  else if (p === 'handy') { pf(q => q.roundRect(-34, -110, 68, 124, 12)); fi('#2c2840'); st(11); }
  else if (p === 'stab') { pf(q => { q.moveTo(0, -30); q.lineTo(10, 330); }); st(26); st(12, '#8a5a32'); }
  else if (p === 'forke') { g.rotate(.1); pf(q => { q.moveTo(0, 340); q.lineTo(0, -330); }); st(26); st(12, '#b07a42'); pf(q => { q.moveTo(-50, -450); q.lineTo(-50, -350); q.quadraticCurveTo(0, -310, 50, -350); q.lineTo(50, -450); q.moveTo(0, -330); q.lineTo(0, -460); }); st(14); }
  else if (p === 'plan') { g.rotate(-.12); pf(q => q.roundRect(-40, -170, 330, 230, 10)); fi('#2f6fd8'); st(12); pf(q => { for (let i = 1; i < 6; i++) { q.moveTo(-40 + i * 55, -168); q.lineTo(-40 + i * 55, 58); } for (let i = 1; i < 4; i++) { q.moveTo(-38, -170 + i * 57); q.lineTo(288, -170 + i * 57); } }); st(3, 'rgba(255,255,255,.35)'); pf(q => { q.moveTo(0, 30); q.lineTo(250, 30); for (const x of [20, 80, 140, 200]) q.rect(x, -110, 24, 140); q.rect(10, -130, 226, 20); }); st(7, '#fff'); }
  else if (p === 'blume') { for (const [a, c] of [[-.5, '#ffe14a'], [0, '#fff'], [.5, '#ff8ab0']]) { g.save(); g.rotate(a); pf(q => { q.moveTo(0, 70); q.lineTo(0, -120); }); st(12, '#2f8a4a'); for (let i = 0; i < 6; i++) { g.save(); g.translate(0, -130); g.rotate(i * PI / 3); ell(0, -28, 17, 28, c, 7); g.restore(); } ell(0, -130, 16, 16, '#f0a020', 7); g.restore(); } pf(q => { q.moveTo(-60, -20); q.lineTo(60, -20); q.lineTo(14, 100); q.lineTo(-14, 100); q.closePath(); }); fi('#fff4dc'); st(10); }
  else if (p === 'hutHand') { g.translate(0, 40); g.scale(.9, .9); g.translate(0, 960); hut({ hut: 'hut' }); }
  else if (p === 'schere') { g.rotate(-.3); pf(q => { q.moveTo(0, 0); q.lineTo(230, -34); q.moveTo(0, 0); q.lineTo(226, 34); }); st(24); st(12, '#ffcf3f'); for (const s of [-1, 1]) { ell(-34, s * 34, 30, 24, null, 24); ell(-34, s * 34, 30, 24, null, 11); g.lineWidth = 11; g.strokeStyle = '#ffcf3f'; g.stroke(); } }
  else if (p && p.startsWith('schild:')) { const T = p.slice(7).split('/'); pf(q => { q.moveTo(0, 220); q.lineTo(0, -210); }); st(30); st(16, '#b07a42'); g.translate(0, -300); g.rotate(-.05); pf(q => q.roundRect(-190, -110, 380, 220, 14)); fi('#fff6e0'); st(14); if (o.flip) g.scale(-1, 1); g.fillStyle = '#d8302a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${T.length > 1 ? 92 : 110}px Inter`; T.forEach((l, i) => g.fillText(l, 0, (i - (T.length - 1) / 2) * 94 + 6)); }
  g.restore(); }
function rad(x, y, r, c) { pf(q => { q.arc(x, y, r, 0, 7); }); st(18, c); pf(q => { for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5 - PI / 2; q.moveTo(x, y); q.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } }); st(13, c); ell(x, y, 13, 13, c, 0); }
function eisen(x, y, o, wk) { g.save(); g.translate(x, y); g.rotate(wk); const c = '#97a3bd'; // Handgelenk-Stulpe zeigt zum Arm (-x)
  pf(q => { q.moveTo(-92, -34); q.quadraticCurveTo(-60, -22, -22, -28); q.lineTo(-22, 28); q.quadraticCurveTo(-60, 22, -92, 36); q.closePath(); }); fi(verlauf(c, -60, -34, -60, 40)); st(11); pf(q => { q.moveTo(-74, -26); q.lineTo(-74, 28); }); st(12, '#8a5a32');
  pf(q => q.roundRect(-28, -36, 62, 72, 20)); fi(verlauf('#aab5cc', 0, -36, 0, 40)); st(11); if (o.eisen === 2) { for (let i = 0; i < 4; i++) { pf(q => q.roundRect(26, -36 + i * 18, 52, 17, 8)); fi(c); st(7); } pf(q => q.roundRect(-4, -62, 20, 38, 9)); fi(c); st(8); } else { for (let i = 0; i < 4; i++) { pf(q => q.roundRect(16, -35 + i * 18, 26, 17, 7)); fi(c); st(7); } }
  ell(-6, -14, 5, 5, OL, 0); ell(-6, 14, 5, 5, OL, 0); pf(q => { q.moveTo(-60, -20); q.lineTo(-34, -20); }); st(7, 'rgba(255,255,255,.8)'); g.restore(); }
function hand(x, y, o) { ell(x, y, 29, 27, '#fffdf6', 11); pf(q => { q.moveTo(x - 6, y - 4); q.quadraticCurveTo(x + 4, y + 8, x + 14, y); }); st(6); }

// o: {flip, kleid, farbe, frisur, hut, m, look, armV, armH (Handziele relativ Schulter), geh (Phase), lauf, lean, kopf, hock, sitz, knie, hop, t, blink, inV, inH, rede, rot}
export function stick(ctx, o) {
  g = ctx; const t = o.t; g.save(); g.translate(CW / 2, FY); if (o.flip) g.scale(-1, 1);
  const w = o.lauf ? 1 : o.geh !== undefined ? .62 : 0, ph = (o.geh ?? 0); const s = Math.sin(ph), c = Math.cos(ph);
  const bob = o.steig !== undefined ? -Math.abs(Math.sin(o.steig)) * 22 : w ? -Math.abs(c) * 26 * w : Math.sin(t * 2.4 + (o.seed || 0)) * 4; const hock = (o.hock || 0) * 170;
  if (o.nurHut) { g.translate(0, 860); hut(o); g.restore(); return; }
  g.translate(0, -(o.hop || 0)); const by = bob + hock; const hc = o.hose || OL, bw = o.hose ? 22 : 17;
  const lean = (o.lean || 0) + (o.lauf ? .16 : 0);
  const fuss = (x, y, r = 0) => { g.save(); g.translate(x, y); g.rotate(r); if (o.stiefel) { pf(q => { q.moveTo(-26, -92); q.lineTo(26, -92); q.lineTo(26, -34); q.quadraticCurveTo(76, -30, 74, 2); q.lineTo(-28, 2); q.closePath(); }); fi(verlauf(o.stiefel, -20, -80, 60, 0)); st(12); pf(q => { q.moveTo(-26, -66); q.lineTo(26, -66); }); st(8); } else ell(20, -12, 48, 20, o.schuh || '#2c2238', 10); g.restore(); };
  const huefte = -350 + by;
  const bein = (sx, phs, zeich) => { const S = Math.sin(ph + phs), C = Math.cos(ph + phs); let fx = sx * 52, fy = 0, r = 0; if (w) { fx = sx * 14 + S * 150 * w; fy = -Math.max(0, C) * 110 * w; r = -S * .5 * w; } if (o.steig !== undefined) { const q = Math.sin(o.steig + (sx > 0 ? 0 : PI)); fy = -Math.max(0, q) * 150; fx = sx * 58; } if (o.breit) fx = sx * 52 * (1 + o.breit); if (o.sitz) { fx = sx * 26 + 170; fy = 0; } if (o.knie) { fx = sx > 0 ? 130 : -150; }
    const hx = sx * 46; if (o.sitz) { nudel(hx, huefte + 4, fx - 10, huefte + 20, 0, bw, hc); nudel(fx - 10, huefte + 20, fx, fy - 20, 0, bw, hc); } else nudel(hx, huefte, fx, fy - (o.stiefel ? 80 : 20), (w ? 60 * w : 8 * sx) + hock * .5 * (sx > 0 ? -1 : -1), bw, hc); fuss(fx, fy, r); };
  if (!o.reit) bein(-1, PI);
  g.save(); g.translate(0, huefte); g.rotate(lean); g.translate(0, 350);
  const sw = w ? s * 130 * w : 0; const dV = [40 - sw, 190], dH = [-40 + sw, 190];
  const aV = o.armV || dV, aH = o.armH || dH; const arm = (sx, a, p, vorn) => { const x0 = sx, y0 = -590, x1 = x0 + a[0], y1 = y0 + a[1]; const L = Math.hypot(a[0], a[1]), kn = Math.max(0, 1 - L / 330) * 190 + 18; nudel(x0, y0, x1, y1, (a[2] ?? 1) * kn * (vorn ? 1 : -1) * (a[0] >= 0 ? 1 : 1), 17); if (o.muskel) { const q = o.muskel, hx = x0 + a[0] * .42 + (a[2] ?? 1) * kn * .35 * (vorn ? 1 : -1) * -Math.sign(a[1] || 1) * .4, hy = y0 + a[1] * .42; nudel(x0, y0, x1, y1, (a[2] ?? 1) * kn * (vorn ? 1 : -1), 44 * q, '#fff8ee'); ell(hx, hy, 58 * q, 48 * q, '#fff8ee', 12); }; const wk = Math.atan2(a[1], a[0]) * .55 + (Math.atan2(a[1], a[0]) - (a[2] ?? 1) * kn / (L + 60) * (vorn ? 1 : -1)) * .45; const rechts = sx > 0; if (p) requisit(o, x1, y1, p); if (rechts && o.eisen) eisen(x1, y1, o, wk); else if (rechts && o.stumpf) { g.save(); g.translate(x1, y1); g.rotate(wk); pf(q => q.roundRect(-70, -26, 88, 52, 24)); fi('#fffaf0'); st(11); pf(q => { for (const X of [-48, -26, -4]) { q.moveTo(X, -24); q.lineTo(X + 12, 24); } }); st(6, '#b8a890'); g.restore(); } else hand(x1, y1, o); };
  if (!o.armHvorn) arm(-112, aH, o.inH, false);
  g.restore();
  if (!o.reit) bein(1, 0);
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
  if (o.rueck) { if (o.frisur !== 'glatze') { pf(q => { q.moveTo(-158, -800); q.bezierCurveTo(-190, -1010, 180, -1010, 158, -800); q.bezierCurveTo(140, -700, 90, -676, 60, -690); q.quadraticCurveTo(0, -668, -60, -690); q.bezierCurveTo(-90, -676, -140, -700, -158, -800); q.closePath(); }); fi(verlauf(o.haar || '#2a2030', -120, -960, 140, -700)); st(13); } ell(150, -796, 24, 30, hautC, 12); hut(o); } else { haare(o); gesicht(o); hut(o); }
  g.restore();
  arm(112, aV, o.inV, true); if (o.armHvorn) arm(-90, aH, o.inH, true);
  g.restore(); g.restore();
}

// Pferd mit Reiter: gleiche Leinwand, Maßstab .60. o.gal = Galopp-Phase, o.pf = {c, maehne, decke}, o.reiter = Figur-Optionen
export function ritt(ctx, o) { g = ctx; const P = o.pf || {}, c = P.c || '#8a5a3a', mc = P.maehne || '#3a2430', de = P.decke, ph = o.gal ?? 0, steh = o.steh, k = steh ? 0 : 1; g.save(); g.translate(CW / 2, FY); if (o.flip) g.scale(-1, 1); g.scale(.62, .62);
  const bob = steh ? Math.sin(o.t * 2) * 4 : Math.sin(ph) * 34 - 20, nick = steh ? Math.sin(o.t * 1.6) * .03 : Math.sin(ph + .6) * .09, kipp = (steh ? 0 : Math.sin(ph + 1.2) * .045) - (o.steig || 0) * .5;
  const bein = (x, phs, hinten, dkl) => { const a = k * Math.sin(ph + phs) * .75, b = k * Math.max(0, Math.cos(ph + phs)) * 1.15; const X = x, Y = -470 + bob, l = 210, kx = X + Math.sin(a) * l, ky = Y + Math.cos(a) * l * .95 + 30; const a2 = a - (hinten ? -b * .5 + .12 * k : b) , fx = kx + Math.sin(a2) * l, fy = Math.min(-26, ky + Math.cos(a2) * l + 10); const f = dkl ? dunkel(c, .72) : c;
    pf(q => { q.moveTo(X, Y); q.quadraticCurveTo(kx + (hinten ? -20 : 10), ky, kx, ky); }); st(96); st(70, f); pf(q => { q.moveTo(kx, ky); q.lineTo(fx, fy); }); st(66); st(42, f); g.save(); g.translate(fx, fy); g.rotate(-a2 * .7); pf(q => { q.moveTo(-32, -8); q.lineTo(28, -8); q.lineTo(46, 28); q.lineTo(-36, 28); q.closePath(); }); fi('#2c2238'); st(11); g.restore(); };
  bein(-250, 2.2, 1, 1); bein(210, .5, 0, 1);
  const r = o.reiter; g.save(); g.translate(0, -560 + bob); g.rotate(kipp); g.translate(0, 560);
  // Schweif
  const sw = Math.sin(o.t * 7) * 40; pf(q => { q.moveTo(-330, -600); q.bezierCurveTo(-520, -700 + sw, -640, -520 - sw, -700, -330 + sw); q.bezierCurveTo(-560, -330, -470, -420, -340, -520); q.closePath(); }); fi(mc); st(15);
  // Hals + Kopf
  g.save(); g.translate(280, -600); g.rotate(nick); pf(q => { q.moveTo(-90, -20); q.bezierCurveTo(0, -180, 60, -330, 150, -430); q.bezierCurveTo(180, -480, 260, -470, 300, -400); q.lineTo(430, -260); q.bezierCurveTo(460, -210, 420, -160, 360, -180); q.lineTo(230, -240); q.bezierCurveTo(200, -120, 150, 0, 40, 110); q.closePath(); }); fi(verlauf(c, 0, -420, 160, 60)); st(17);
  for (const x of [150, 200]) { pf(q => { q.moveTo(x, -430); q.lineTo(x + 6, -540); q.lineTo(x + 56, -440); q.closePath(); }); fi(c); st(13); }
  pf(q => { q.moveTo(170, -480); q.bezierCurveTo(60, -470, -40, -300 + sw * .4, -120, -150 + sw * .4); q.bezierCurveTo(-80, -130, -60, -90, -70, -30); q.bezierCurveTo(0, -150, 80, -300, 180, -400); q.closePath(); }); fi(mc); st(14);
  ell(286, -346, 26, steh ? 28 : 32, '#fff', 10); ell(296, -344, 13, 15, OL, 0); pf(q => { q.moveTo(252, -392); q.lineTo(320, -378); }); st(12); ell(416, -226, 10, 13, OL, 0); pf(q => { q.moveTo(424, -186); q.quadraticCurveTo(380, -200, 356, -214); }); st(10);
  pf(q => { q.moveTo(240, -440); q.lineTo(222, -246); q.moveTo(344, -380); q.lineTo(330, -196); }); st(20); st(9, P.zaum || '#d8362e');
  g.restore();
  // Rumpf
  pf(q => { q.moveTo(-330, -590); q.bezierCurveTo(-400, -440, -300, -330, -180, -340); q.bezierCurveTo(-60, -300, 120, -300, 220, -350); q.bezierCurveTo(360, -380, 390, -560, 310, -640); q.bezierCurveTo(180, -700, -200, -690, -330, -590); q.closePath(); }); fi(verlauf(c, 0, -680, 60, -310)); st(17);
  if (P.fleck) for (const [x, y, a] of [[-240, -520, 50], [200, -470, 44], [120, -600, 30]]) ell(x, y, a, a * .7, P.fleck, 0);
  if (de) { pf(q => { q.moveTo(-210, -668); q.quadraticCurveTo(0, -700, 170, -672); q.lineTo(190, -420); for (let i = 0; i < 5; i++) { q.lineTo(190 - (i + .5) * 84, -370); q.lineTo(190 - (i + 1) * 84, -420); } q.closePath(); }); fi(verlauf(de, 0, -690, 40, -380)); st(14); if (P.rad) rad(110, -520, 52, '#fff'); }
  pf(q => { q.moveTo(-120, -684); q.quadraticCurveTo(-20, -640, 90, -684); q.quadraticCurveTo(110, -730, 70, -700); q.quadraticCurveTo(-20, -670, -90, -706); q.quadraticCurveTo(-150, -740, -120, -684); }); fi('#7a4226'); st(13);
  g.restore();
  bein(-200, 3.1, 1, 0); bein(270, 0, 0, 0);
  if (r) { const S = .92; g.save(); g.translate(0, -560 + bob); g.rotate(kipp); g.translate(-10, 560 - 660); g.save(); g.translate(0, 330 * S); g.scale(S, S); g.translate(-CW / 2, -FY); stick(g, { t: o.t, blink: o.blink, ...r, flip: 0, reit: 1, geh: undefined }); g.restore(); g = ctx;
    const bc = r.kleid === 'ruestung' ? '#aab4ca' : r.hose || '#4a3a5a'; pf(q => { q.moveTo(-6, -10); q.quadraticCurveTo(110, 40, 70, 210); }); st(62); st(38, bc); pf(q => { q.moveTo(46, 196); q.lineTo(96, 196); q.lineTo(150, 250); q.lineTo(44, 256); q.closePath(); }); fi(r.stiefel || '#5a3422'); st(12); if (r.kleid === 'ruestung') ell(82, 50, 30, 30, '#cfd6e6', 11); g.restore(); }
  g.restore(); }

export function baby(ctx, o) { g = ctx; g.save(); g.translate(CW / 2, FY - (o.hop || 0)); g.rotate(o.dr || 0); const m = o.m; pf(q => { q.moveTo(-210, -330); q.bezierCurveTo(-250, -40, -140, 0, 0, 0); q.bezierCurveTo(140, 0, 250, -40, 210, -330); q.closePath(); }); fi(verlauf('#ffe28a', -200, -330, 220, 0)); st(17); pf(q => { q.moveTo(-190, -230); q.quadraticCurveTo(0, -150, 190, -250); q.moveTo(-170, -120); q.quadraticCurveTo(0, -60, 176, -150); }); st(10); const a = Math.sin(o.t * 9) * 30; for (const s of [-1, 1]) { nudel(s * 190, -270, s * 290, -330 - (m === 'lach' ? 90 : 0) + s * a, s * 20, 20); hand(s * 290, -330 - (m === 'lach' ? 90 : 0) + s * a, o); } const gr = g.createRadialGradient(-90, -760, 40, 0, -600, 330); gr.addColorStop(0, '#fffaf2'); gr.addColorStop(.62, HAUT); gr.addColorStop(1, '#e2bb98'); pf(q => q.ellipse(0, -600, 300, 280, 0, 0, 7)); fi(gr); st(19); pf(q => { q.moveTo(-20, -876); q.bezierCurveTo(-60, -960, 50, -990, 60, -930); q.bezierCurveTo(60, -890, 16, -900, 24, -930); }); st(15); o.hautC = HAUT; g.save(); g.translate(0, -600); g.scale(1.75, 1.75); g.translate(-34, 780); gesicht(o); g.restore(); g.restore(); }
