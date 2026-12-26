// „The 33-Year Cycle“ – 2D-Stil, dunkle Stimmung (Zeiten aus der Sprachspur)
let WORTE = [];
const bz = (a, b, c, d, k) => { const u = 1 - k; return u * u * u * a + 3 * u * u * k * b + 3 * u * k * k * c + k * k * k * d; };
function kamera(cx, cy, z, rot = 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.translate(540, 960); g.rotate(rot); g.scale(z, z); g.translate(-cx, -cy); }
const screen = () => g.setTransform(1, 0, 0, 1, 0, 0);
const punch = (t, ts) => 1 + .06 * (1 - smr(seg(t, ts, ts + .3)));
const SCH = [0, 3.5, 6.1, 9.45, 12.2, 14.3, 17.35, 20.6, 25.25, 28.45, 31.75, 36.3, 42.65, 45.5, 51.8, 57.45, 62.95, 65.5, 68.65, 71.85, 74.95, 79.01];
const ENDE = 79.0;
const SERIF = 'Caladea';

// ---------- Hintergründe ----------
function himmel(t, y1 = 1500) {
  const gr = g.createLinearGradient(0, -400, 0, y1); gr.addColorStop(0, '#070b22'); gr.addColorStop(1, '#2a3566'); g.fillStyle = gr; g.fillRect(-1000, -800, 3200, y1 + 800);
  for (let i = 0; i < 90; i++) { const a = .4 + .6 * Math.abs(Math.sin(t * (1 + R(i)) + i)); ell(R(i) * 2400 - 600, R(i + 50) * 1300 - 500, 2 + R(i + 9) * 2.5, 2 + R(i + 9) * 2.5, `rgba(255,250,230,${a})`, 0); }
}
function mond(x, y, r = 70) {
  const gr = g.createRadialGradient(x, y, r * .5, x, y, r * 3.5); gr.addColorStop(0, 'rgba(230,235,255,.35)'); gr.addColorStop(1, 'rgba(230,235,255,0)'); g.fillStyle = gr; g.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
  ell(x, y, r, r, '#eef0f8', 6); ell(x - r * .3, y - r * .2, r * .18, r * .18, '#d5d8e6', 0); ell(x + r * .3, y + r * .3, r * .12, r * .12, '#d5d8e6', 0);
}
function haeuser(t, off = 0, alt = false) {
  const farben = ['#38416a', '#463c63', '#2e4a5f', '#40466e'];
  for (let i = -3; i < 9; i++) {
    const x = i * 380 - (off % 380), w = 320, hh = 360 + R(i + 40 + Math.floor(off / 380)) * 160, yb = 1450, k = i + Math.floor(off / 380);
    pfad([[x, yb], [x + w, yb], [x + w, yb - hh], [x, yb - hh]]); fs(farben[((k % 4) + 4) % 4], 7);
    pfad([[x - 24, yb - hh + 4], [x + w / 2, yb - hh - 150], [x + w + 24, yb - hh + 4]]); fs('#232742', 7);
    if (alt && R(k) > .4) { linie([x + w * .7, yb - hh - 70], [x + w * .7, yb - hh - 170], 5); linie([x + w * .6, yb - hh - 150], [x + w * .8, yb - hh - 150], 5); linie([x + w * .62, yb - hh - 125], [x + w * .78, yb - hh - 125], 5); }
    for (let j = 0; j < 4; j++) {
      const wx = x + 40 + (j % 2) * 150, wy = yb - hh + 60 + Math.floor(j / 2) * 150, an = R(k * 7 + j) > .45;
      if (an) { const gr = g.createRadialGradient(wx + 50, wy + 45, 10, wx + 50, wy + 45, 140); gr.addColorStop(0, 'rgba(255,210,120,.35)'); gr.addColorStop(1, 'rgba(255,210,120,0)'); g.fillStyle = gr; g.fillRect(wx - 100, wy - 100, 300, 290); }
      rrect(wx, wy, 100, 90, 6, an ? '#ffd77a' : '#1b1f36', 6); linie([wx + 50, wy], [wx + 50, wy + 90], 4); linie([wx, wy + 45], [wx + 100, wy + 45], 4);
    }
    rrect(x + w - 110, yb - 170, 80, 170, 6, '#2a2238', 6);
  }
  g.fillStyle = '#4e536e'; g.fillRect(-1500, 1450, 4200, 120); linie([-1500, 1450], [2700, 1450], 7);
  for (let i = -6; i < 14; i++) linie([i * 160 - (off * 1.0 % 160), 1450], [i * 160 - (off % 160) - 30, 1570], 4, 'rgba(20,20,40,.35)');
  g.fillStyle = '#2f3349'; g.fillRect(-1500, 1570, 4200, 900); linie([-1500, 1570], [2700, 1570], 7);
  for (let i = -6; i < 14; i++) { g.fillStyle = 'rgba(255,240,200,.55)'; g.fillRect(i * 300 - (off * 1.3 % 300), 1740, 150, 16); }
}
function laterne(x, t, an = 1) {
  linie([x, 1520], [x, 700], 16); linie([x, 700], [x + 90, 680], 14); pfad([[x + 60, 680], [x + 130, 680], [x + 115, 720], [x + 75, 720]]); fs('#2a2d40', 6);
  if (an > 0) {
    ell(x + 95, 722, 22, 10, `rgba(255,230,160,${an})`, 0);
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = an;
    pfad([[x + 75, 722], [x + 115, 722], [x + 330, 1600], [x - 140, 1600]]); g.fillStyle = 'rgba(255,220,140,.16)'; g.fill();
    const gr = g.createRadialGradient(x + 95, 730, 5, x + 95, 730, 260); gr.addColorStop(0, 'rgba(255,225,150,.6)'); gr.addColorStop(1, 'rgba(255,225,150,0)'); g.fillStyle = gr; g.fillRect(x - 300, 400, 800, 700);
    g.restore();
  }
}
function baum(x, y, s, col = '#111a2e') {
  g.save(); g.translate(x, y); g.scale(s, s);
  pfad([[-22, 0], [22, 0], [14, -500], [-14, -500]]); fs(col, 6);
  for (let i = 0; i < 4; i++) { pfad([[-200 + i * 30, -260 - i * 150], [0, -520 - i * 150], [200 - i * 30, -260 - i * 150]]); fs(col, 6); }
  g.restore();
}
function nebel(t, y, a = .18) { for (let i = 0; i < 5; i++) { const x = ((t * 30 + i * 400) % 2400) - 700; ell(x, y + Math.sin(i) * 30, 420, 70, `rgba(200,210,240,${a})`, 0); } }
function hoehlenEingang(x, y, s, innen) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-520, 0); g.quadraticCurveTo(-480, -520, -60, -600); g.quadraticCurveTo(420, -560, 540, 0); g.closePath(); fs('#3a3d58', 8);
  for (let i = 0; i < 8; i++) { pfad([[-400 + i * 110, -60 - R(i) * 300], [-340 + i * 110, -120 - R(i) * 300], [-330 + i * 110, -40 - R(i) * 300]]); fs('#2c2f48', 4); }
  g.beginPath(); g.moveTo(-230, 0); g.quadraticCurveTo(-220, -330, 0, -350); g.quadraticCurveTo(220, -330, 230, 0); g.closePath(); fs('#06070f', 8);
  if (innen) { g.save(); g.beginPath(); g.moveTo(-230, 0); g.quadraticCurveTo(-220, -330, 0, -350); g.quadraticCurveTo(220, -330, 230, 0); g.closePath(); g.clip(); innen(); g.restore(); }
  g.restore();
}
function nachtfilter(a = .3) { screen(); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(120,135,210,${a})`; g.fillRect(0, 0, W, H); g.restore(); }
function hud(t, txt) { screen(); rrect(40, 220, 290, 58, 14, 'rgba(0,0,0,.45)', 0); text(txt, 185, 250, 30, '#ffd77a', OL, 0, 800); }

// ---------- Hauptschleife ----------
window.renderAt = t => {
  screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const atem = Math.sin(t * 2.3);
  let i = 0; while (t >= SCH[i + 1]) i++;
  const ts = SCH[i], te = SCH[i + 1], k = smr(seg(t, ts, te)), P = punch(t, ts);
  let flash = 0, nf = .28, jahr = null;

  if (i === 0) {                                              // HOOK: weicher Bogen vom Fenster zur Laterne und zu ihm – dann verschwindet er
    const u = smr(seg(t, 0, 2.0));
    const cx = bz(200, 330, 500, 560, u), cy = bz(820, 860, 960, 1000, u), cz = bz(1.25, 1.4, 1.65, 1.78, u) + seg(t, 2.0, 3.5) * .06;
    kamera(cx, cy, cz);
    himmel(t); mond(880, 330); haeuser(t, 0);
    const flacker = t > 2.1 && t < 2.7 ? (Math.sin(t * 90) > 0 ? 1 : .15) : 1;
    laterne(700, t, flacker);
    const v = seg(t, 2.2, 2.75);
    const zeichne = () => figur({ x: 540, y: 1600, h: 200, atem, kleid: 'hoodie', laune: t < 1.6 ? 'normal' : 'oh', braue: t < 1.6 ? 'normal' : 'hoch',
      blick: stp(t, .5, [[.9, .6, .4], [1.5, 0, .3]]), blickY: stp(t, -.5, [[1.5, 0, .3]]), zu: blinzel(t, [.7]) });
    if (v <= 0) zeichne();
    else if (v < 1) {
      aufEbene(() => { kamera(cx, cy, cz); zeichne(); });
      screen();
      for (let s = 0; s < 24; s++) { const y0 = s * 80, dx = (R(s + Math.floor(t * 40)) - .5) * 120 * v; g.globalAlpha = (1 - v) * (R(s * 3 + Math.floor(t * 30)) > v * .7 ? 1 : .2); g.drawImage(EBENE, 0, y0, W, 80, dx, y0, W, 80); }
      g.globalAlpha = 1; kamera(cx, cy, cz);
    }
    if (t > 2.3) for (let j = 0; j < 40; j++) { const d = seg(t, 2.3 + R(j) * .3, 3.4), xx = 540 + (R(j + 1) - .5) * 300, yy = 1450 - R(j + 2) * 600 - d * 500; if (d > 0 && d < 1) ell(xx, yy, 6 * (1 - d) + 2, 6 * (1 - d) + 2, `rgba(170,210,255,${1 - d})`, 0); }
  } else if (i === 1) {                                       // Vermisst-Plakat im Regen
    kamera(540, 900, 1.05 + .1 * k);
    himmel(t, 2000); haeuser(t, 900);
    g.fillStyle = 'rgba(10,12,30,.45)'; g.fillRect(-500, -500, 2100, 3000);
    linie([540, -200], [540, 2200], 70, OL); linie([540, -200], [540, 2200], 52, '#3d4258');
    g.save(); g.translate(540, 900); g.rotate(-.04 + Math.sin(t * 3) * .01);
    rrect(-300, -400, 600, 780, 6, '#f1ecdf', 8);
    text('MISSING', 0, -320, 110, '#c0392b', OL, 0, 900, 'center', 'Inter');
    rrect(-180, -240, 360, 330, 4, '#cfd6e3', 6);
    g.save(); g.beginPath(); g.rect(-180, -240, 360, 330); g.clip();
    figur({ x: 0, y: 470, s: .85, h: 200, kleid: 'hoodie', keinSchatten: true, laune: 'laecheln' });
    g.restore(); g.beginPath(); g.rect(-180, -240, 360, 330); fs(null, 6);
    text('HAVE YOU SEEN ME?', 0, 150, 40, OL, OL, 0, 900);
    text('Last seen: November 4, 2026', 0, 210, 30, '#444', OL, 0, 600);
    for (let j = 0; j < 4; j++) rrect(-230, 260 + j * 26, 460 - j * 60, 12, 6, '#b8b2a5', 0);
    for (const [px, py] of [[-280, -380], [280, -380], [-280, 360], [280, 360]]) rrect(px - 30, py - 12, 60, 24, 3, 'rgba(230,230,200,.7)', 0);
    g.restore();
    screen(); for (let j = 0; j < 120; j++) { const x = (R(j) * 1300 + t * 200) % 1300 - 100, y = (R(j + 7) * 2100 + t * 1900) % 2100 - 100; linie([x, y], [x - 10, y + 50], 3, 'rgba(180,200,255,.45)'); }
  } else if (i === 2) {                                       // Mutter am Tisch, leerer Stuhl
    kamera(lerp(560, 700, k), 1150, 1.0 + .25 * k);
    g.fillStyle = '#3d3552'; g.fillRect(-300, -300, 1700, 2600);
    for (let x = -300; x < 1400; x += 90) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x, -300, 40, 2600); }
    rrect(120, 420, 300, 380, 10, '#0b1230', 8); mond(330, 520, 36); linie([270, 420], [270, 800], 6); linie([120, 610], [420, 610], 6);
    linie([640, -100], [640, 470], 6); pfad([[560, 470], [720, 470], [680, 420], [600, 420]]); fs('#d9a441', 6);
    const lg = g.createRadialGradient(640, 520, 20, 640, 700, 900); lg.addColorStop(0, 'rgba(255,200,120,.45)'); lg.addColorStop(1, 'rgba(255,200,120,0)');
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg; g.fillRect(-300, 0, 1800, 2000); g.restore();
    // leerer Stuhl rechts
    rrect(780, 820, 230, 560, 30, '#5a3b2c', 8); rrect(805, 850, 180, 120, 16, '#6e4a37', 0);
    figur({ x: 330, y: 1720, h: 200, kleid: 'mama', haar: 'dutt', haarFarbe: '#5b3a2a', atem, laune: 'traurig', braue: 'traurig', blick: .85, blickY: .2,
      zu: blinzel(t, [7.4]) * .9, traene: t > 7.2 ? (t - 7.2) * .7 : null, haende: { '-1': [-120, -330], '1': [180, -330] } });
    g.fillStyle = '#e9e1cf'; g.fillRect(-300, 1350, 1700, 60); linie([-300, 1350], [1400, 1350], 7);
    g.fillStyle = '#c9bfa8'; g.fillRect(-300, 1410, 1700, 700);
    for (const px of [330, 895]) { ell(px, 1360, 110, 26, '#f7f4ec', 6); ell(px, 1360, 70, 14, '#e8e2d2', 3); }
    rrect(990, 1250, 44, 110, 10, 'rgba(200,230,255,.6)', 6);
    ell(620, 1330, 20, 20, '#ffe9a8', 0); linie([620, 1350], [620, 1300], 10, '#f4f1ea');
  } else if (i === 3) {                                       // Aufwachen in der Höhle
    kamera(540, 1150, 1.15 - .08 * k);
    g.fillStyle = '#0d0f1d'; g.fillRect(-300, -300, 1700, 2600);
    const gr = g.createRadialGradient(1000, 900, 30, 1000, 900, 900); gr.addColorStop(0, 'rgba(140,170,255,.55)'); gr.addColorStop(1, 'rgba(140,170,255,0)'); g.fillStyle = gr; g.fillRect(-300, -300, 1700, 2600);
    for (let j = 0; j < 9; j++) { pfad([[-200 + j * 170, -100], [-120 + j * 170, 260 + R(j) * 200], [-40 + j * 170, -100]]); fs(j % 2 ? '#262a42' : '#2e3250', 6); }
    pfad([[-300, 1300], [200, 1150], [700, 1250], [1400, 1100], [1400, 2300], [-300, 2300]]); fs('#232640', 7);
    for (let j = 0; j < 6; j++) ell(-100 + j * 260, 1500 + R(j) * 200, 120, 50, '#2c3050', 6);
    const tropf = (t * 1.2) % 1; ell(700, 400 + tropf * 900, 6, 10, 'rgba(160,200,255,.8)', 0);
    const auf = smr(seg(t, 10.0, 10.9));
    figur({ x: 480, y: 1680, h: lerp(40, 90, auf), atem, kleid: 'hoodie', laune: 'oh', braue: 'hoch', blick: Math.sin(t * 1.3) * .8, blickY: -.2, zu: t < 10.1 ? 1 : blinzel(t, [10.4, 11.4]),
      kipp: lerp(-.3, 0, auf), haende: { '-1': [-200, -60], '1': [200, -60] } });
    screen(); const lid = 1 - smr(seg(t, 9.68, 10.15)) + (t > 10.3 && t < 10.5 ? Math.sin(seg(t, 10.3, 10.5) * Math.PI) * .9 : 0);
    g.fillStyle = '#000'; g.fillRect(0, 0, W, 960 * lid); g.fillRect(0, 1920 - 960 * lid, W, 960 * lid);
  } else if (i === 4) {                                       // tief im Wald: aus der Höhle heraus
    kamera(540, 1050, 1.0 + .06 * k);
    himmel(t, 1500); mond(820, 300, 50);
    for (let j = 0; j < 7; j++) ell(860 + j * 40, 1240 + R(j) * 20, 6, 6, '#ffd77a', 0);
    for (let j = 0; j < 8; j++) baum(-200 + j * 200, 1400, .7 + R(j) * .3, '#1a2238');
    g.fillStyle = '#141a2c'; g.fillRect(-500, 1380, 2100, 1200);
    hoehlenEingang(420, 1500, .9, () => {});
    const sc = lerp(.42, .78, smr(seg(t, 12.2, 14.3)));
    figur({ x: lerp(420, 520, k), y: lerp(1480, 1660, k), s: sc, h: 200, atem, kleid: 'hoodie', laune: 'oh', braue: 'hoch', gehen: t * 7, blick: Math.sin(t * 1.4) * .7 });
    for (let j = 0; j < 5; j++) baum(-300 + j * 420, 2050, 1.0, '#0b1020');
    nebel(t, 1450, .14);
  } else if (i === 5) {                                       // nach Hause laufen – etwas stimmt nicht
    const lauf = 1 - smr(seg(t, 15.6, 16.1));
    const off = 600 + (t - 14.3) * 260 - Math.max(0, t - 15.85) * 260 * .9;
    kamera(540, 1150, 1.0, lerp(0, -.05, smr(seg(t, 15.7, 16.6))));
    himmel(t); mond(880, 330, 55); haeuser(t, off, true);
    laterne(1300 - (off - 600), t);
    figur({ x: 540, y: 1620, h: 200, atem, kleid: 'hoodie', gehen: lauf > .05 ? t * 9 : null, blick: t < 15.7 ? .2 : Math.sin(t * 2.5) * .8, blickY: t < 15.7 ? 0 : -.2,
      laune: t < 15.7 ? 'normal' : 'oh', braue: t < 15.7 ? 'normal' : 'traurig', zu: blinzel(t, [15.0]) });
  } else if (i === 6) {                                       // alte Autos, Kinder mit Walkman
    kamera(540, 1150, 1.0 * P);
    himmel(t); mond(880, 330, 55); haeuser(t, 1100, true);
    const ax = lerp(1500, -900, seg(t, 17.45, 19.3));
    figur({ x: 760, y: 1600, h: 200, atem, kleid: 'hoodie', blick: t < 18.7 ? clamp((ax - 760) / 600, -1, 1) : -.6, blickY: .1, laune: 'oh', braue: 'hoch', zu: blinzel(t, [19.9]) });
    // Kinder
    for (const [j, kl, dx] of [[0, 'kind1', 0], [1, 'kind2', 150]]) {
      const kx = lerp(-300, 520, seg(t, 18.6, 20.6)) - dx;
      const f = figur({ x: kx, y: 1600, s: .62, h: 200, atem, kleid: kl, haar: j ? 'dutt' : 'zottel', haarFarbe: j ? '#c46a2a' : '#2a1d18', kopfhoerer: true, gehen: t * 9 + j, laune: 'laecheln', blick: .4,
        haende: j === 0 ? { '1': [160, -300] } : null });
      if (j === 0) { const p = f.hand(1); rrect(p[0] - 30, p[1] - 50, 60, 80, 8, '#d7d9de', 5); rrect(p[0] - 20, p[1] - 38, 40, 24, 4, '#3a3d52', 3); }
    }
    // Auto aus den 80ern
    g.save(); g.translate(ax, 1700);
    rrect(-330, -150, 660, 150, 22, '#c9443a', 8); pfad([[-200, -150], [-150, -260], [170, -260], [230, -150]]); fs('#b33a31', 8);
    pfad([[-170, -155], [-130, -240], [10, -240], [10, -155]]); fs('#9fc3dd', 6); pfad([[30, -155], [30, -240], [160, -240], [200, -155]]); fs('#9fc3dd', 6);
    rrect(-345, -40, 690, 30, 10, '#c9ccd3', 6); rrect(-330, -120, 40, 34, 4, '#ffe9a8', 5);
    for (const wx of [-200, 210]) { ell(wx, 0, 62, 62, '#1b1c25', 7); ell(wx, 0, 30, 30, '#c9ccd3', 5); }
    g.restore();
    if (t > 17.5 && t < 19.3) { g.save(); g.globalCompositeOperation = 'screen'; pfad([[ax - 330, 1600], [ax - 900, 1500], [ax - 900, 1720]]); g.fillStyle = 'rgba(255,230,160,.25)'; g.fill(); g.restore(); }
  } else if (i === 7) {                                       // die Zeitung: November 1993
    const z = t < 23.1 ? 1.0 + .05 * seg(t, 20.6, 23.1) : lerp(1.05, 2.0, smr(seg(t, 23.1, 23.7)));
    kamera(lerp(540, 700, smr(seg(t, 23.1, 23.7))), lerp(960, 640, smr(seg(t, 23.1, 23.7))), z);
    himmel(t); haeuser(t, 1300, true); screen(); g.fillStyle = 'rgba(8,10,30,.55)'; g.fillRect(0, 0, W, H); kamera(lerp(540, 700, smr(seg(t, 23.1, 23.7))), lerp(960, 640, smr(seg(t, 23.1, 23.7))), z);
    g.save(); g.translate(540, 980); g.rotate(-.03);
    rrect(-380, -560, 760, 1100, 6, '#ece6d6', 8);
    text('HOLLOW CREEK HERALD', 0, -470, 58, '#1d1b2e', OL, 0, 700, 'center', SERIF);
    linie([-340, -420], [340, -420], 5); linie([-340, -360], [340, -360], 3);
    text('Vol. CXII', -330, -390, 22, '#333', OL, 0, 600, 'left', SERIF);
    text('TUESDAY, NOVEMBER 9, 1993', 330, -390, 24, '#333', OL, 0, 700, 'right', SERIF);
    text('TOWN FAIR DRAWS', 0, -290, 64, '#1d1b2e', OL, 0, 700, 'center', SERIF); text('RECORD CROWD', 0, -220, 64, '#1d1b2e', OL, 0, 700, 'center', SERIF);
    rrect(-340, -170, 330, 260, 4, '#c8c1ae', 5); ell(-175, -40, 70, 50, '#a99f88', 0);
    for (let c = 0; c < 2; c++) for (let l = 0; l < 16; l++) rrect(c ? 10 : -340, 120 + l * 26 + (c ? -290 : 0), c ? 330 : 330, 10, 5, '#bdb6a3', 0);
    for (let l = 0; l < 10; l++) rrect(10, -170 + l * 26, 330, 10, 5, '#bdb6a3', 0);
    if (t > 21.98) { const d = seg(t, 21.98, 22.6); g.beginPath(); g.ellipse(230, -390, 150, 40, -.05, 0, Math.PI * 2 * d); fs(null, 8, '#d0312d'); }
    g.restore();
    for (const p of [[150, 1150], [930, 1130]]) ell(p[0], p[1], 34, 34, HAUT, 7);
    if (t > 23.18) flash = .25 * (1 - seg(t, 23.18, 23.5));
    jahr = t > 23.3 ? 'NOV 1993' : null;
  } else if (i === 8) {                                       // Zeitstrahl: geboren erst in 15 Jahren
    screen(); g.fillStyle = '#0b1230'; g.fillRect(0, 0, W, H); himmel(t, 1920);
    const y = 860, xs = { 1993: 170, 2008: 560, 2026: 910 };
    linie([90, y], [990, y], 12, '#e9e6dd');
    for (const [jr, x] of Object.entries(xs)) { ell(x, y, 22, 22, jr === '1993' ? '#ffd77a' : '#e9e6dd', 7); text(jr, x, y + 80, 56, '#fff', OL, 10); }
    text('YOU ARE HERE', 40, y - 420, 34, '#ffd77a', OL, 8, 900, 'left');
    figur({ x: 170, y: y - 30, s: .38, h: 200, kleid: 'hoodie', laune: 'wow', braue: 'wow', blick: .6, keinSchatten: true });
    if (t > 25.9) { const s = auftauchen(t, 25.9); g.save(); g.translate(560, y - 130); g.scale(s, s);
      ell(0, 0, 60, 60, HAUT, 7); ell(-20, -5, 8, 8, OL, 0); ell(20, -5, 8, 8, OL, 0); g.beginPath(); g.arc(0, 15, 16, .2, Math.PI - .2); fs(null, 5); ell(0, -60, 14, 14, '#5b3a2a', 0); g.restore();
      text('YOU ARE BORN', 560, y - 230, 34, '#9fd0ff', OL, 8); }
    if (t > 26.78) { const d = smr(seg(t, 26.78, 27.4)); g.beginPath(); g.moveTo(170, y + 160); g.lineTo(170 + (560 - 170) * d, y + 160); fs(null, 8, '#d0312d'); popText(t, 26.9, '15 YEARS', 365, y + 240, 72, '#ff6b5e', 0); }
  } else if (i === 9) {                                       // im Archiv graben
    kamera(560, 1150, 1.05 * P + .06 * k);
    g.fillStyle = '#2b2a3e'; g.fillRect(-300, -300, 1700, 2600);
    for (let c = 0; c < 4; c++) { const x = -80 + c * 300; rrect(x, 640, 260, 860, 10, '#6f7487', 8); for (let d = 0; d < 4; d++) { const auf = c === 2 && d === 1 ? 120 * smr(seg(t, 28.9, 29.4)) : 0; rrect(x + 20 - auf * .3, 670 + d * 205 + auf * .2, 220 + auf * .6, 180, 8, '#8a90a6', 6); rrect(x + 100, 740 + d * 205, 60, 22, 8, '#c9ccd3', 4); } }
    linie([540, -100], [540, 380], 6); pfad([[460, 380], [620, 380], [590, 330], [490, 330]]); fs('#d9a441', 6);
    const lg = g.createRadialGradient(540, 420, 20, 540, 900, 900); lg.addColorStop(0, 'rgba(255,210,140,.45)'); lg.addColorStop(1, 'rgba(255,210,140,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg; g.fillRect(-300, 0, 1800, 2200); g.restore();
    g.fillStyle = '#3a3346'; g.fillRect(-300, 1500, 1700, 900);
    const wuehl = t > 30.4;
    figur({ x: 460, y: 1680, h: 200, atem, kleid: 'hoodie', laune: wuehl ? 'normal' : 'traurig', braue: 'boese', blick: .7, blickY: .3, zu: blinzel(t, [29.9]),
      haende: { '-1': [-100, -330], '1': [lerp(150, 230, smr(seg(t, 28.9, 29.4))) + (wuehl ? Math.sin(t * 25) * 40 : 0), -480 + (wuehl ? Math.cos(t * 25) * 30 : 0)] } });
    if (wuehl) for (let j = 0; j < 14; j++) { const d = ((t - 30.4) * 1.4 + R(j)) % 1; g.save(); g.translate(720 + (R(j + 3) - .5) * 300 + d * (R(j + 5) - .5) * 400, 900 - d * 700 + d * d * 600); g.rotate(d * 8 + j); rrect(-40, -30, 80, 60, 3, '#f1ecdf', 4); g.restore(); }
  } else if (i === 10) {                                      // Ermittlungswand: Akten, vermisste Kinder, die Höhle
    kamera(lerp(470, 610, k), lerp(820, 1000, k), 1.08);
    g.fillStyle = '#8a6a48'; g.fillRect(-300, -300, 1700, 2600);
    for (let j = 0; j < 400; j++) ell(R(j) * 1500 - 200, R(j + 9) * 2400 - 200, 3, 3, 'rgba(60,40,20,.3)', 0);
    rrect(-40, 320, 1160, 1500, 10, null, 14);
    // Akte
    g.save(); g.translate(240, 520); g.rotate(-.06); rrect(-200, -150, 400, 300, 8, '#d9c58f', 7); text('POLICE FILE', 0, -80, 44, '#7a2a20', OL, 0, 900); rrect(-150, -30, 300, 14, 7, '#b8a674', 0); rrect(-150, 0, 260, 14, 7, '#b8a674', 0); rrect(-150, 30, 280, 14, 7, '#b8a674', 0); g.restore();
    // vermisste Kinder
    const kinder = [[700, 520, '#2a1d18', 'kind1'], [440, 900, '#c46a2a', 'kind2'], [860, 960, '#3a2a24', 'hoodie']];
    kinder.forEach(([x, y, hf, kl], j) => {
      if (t < 33.2 + j * .25) return;
      const s = auftauchen(t, 33.2 + j * .25);
      g.save(); g.translate(x, y); g.scale(s, s); g.rotate((j - 1) * .07);
      rrect(-110, -140, 220, 280, 4, '#f4f1ea', 6); g.save(); g.beginPath(); g.rect(-90, -120, 180, 190); g.clip();
      figur({ x: 0, y: 330, s: .5, h: 200, kleid: kl, haar: j === 1 ? 'dutt' : 'zottel', haarFarbe: hf, keinSchatten: true, laune: 'laecheln' }); g.restore();
      text('MISSING', 0, 105, 34, '#c0392b', OL, 0, 900); ell(0, -130, 12, 12, '#d0312d', 4); g.restore();
    });
    // Karte mit Höhle
    g.save(); g.translate(520, 1420); g.rotate(.03); rrect(-330, -220, 660, 440, 6, '#e8dfc2', 7);
    for (let j = 0; j < 14; j++) baum(-280 + j * 42, 120 - (j % 3) * 50, .12, '#4c7a4a');
    linie([-320, 160], [320, 60], 8, '#6aa5d9'); pfad([[60, -30], [130, -120], [200, -30]]); fs('#7c7563', 5);
    if (t > 34.56) { linie([110, -100], [150, -60], 10, '#d0312d'); linie([150, -100], [110, -60], 10, '#d0312d'); }
    g.restore();
    if (t > 34.56) { const d = smr(seg(t, 34.56, 35.9)); for (const [x, y] of [[700, 390], [440, 770], [860, 830]]) linie([x, y], [lerp(x, 650, d), lerp(y, 1340, d)], 5, '#d0312d'); }
    jahr = 'NOV 1993';
  } else if (i === 11) {                                      // 1960 – 1993 – 2026: alle 33 Jahre
    screen(); himmel(t, 1920);
    const y = 900, xs = [[170, '1960', 36.46], [540, '1993', 37.68], [910, '2026', 39.12]];
    linie([80, y], [1000, y], 10, 'rgba(233,230,221,.5)');
    for (const [x, jr, t0] of xs) if (t >= t0) {
      const s = auftauchen(t, t0); g.save(); g.translate(x, y); g.scale(s, s);
      g.save(); g.translate(0, -60); g.scale(.28, .28); hoehlenEingang(0, 0, 1, () => { const gl = .5 + .5 * Math.sin(t * 5); g.fillStyle = `rgba(150,190,255,${t > 40.4 ? .5 + .4 * gl : .1})`; g.fillRect(-300, -400, 600, 500); }); g.restore();
      ell(0, 0, 20, 20, '#ffd77a', 6); text(jr, 0, 90, 70, '#fff', OL, 12); g.restore();
    }
    for (const [a, b, t0] of [[170, 540, 40.44], [540, 910, 40.9]]) if (t > t0) {
      const d = smr(seg(t, t0, t0 + .45)); g.beginPath(); g.arc((a + b) / 2, y - 140, (b - a) / 2, Math.PI, Math.PI + Math.PI * d); fs(null, 8, '#ff6b5e');
      if (d > .9) text('+33', (a + b) / 2, y - 360, 60, '#ff6b5e', OL, 10);
    }
    popText(t, 41.6, 'EVERY 33 YEARS', 540, 1520, 86, '#ffd77a', -.02);
  } else if (i === 12 || i === 17) {                          // Bibliothek: der grauhaarige Mann
    const zweiter = i === 17;
    let cx = 540, cy = 1080, cz = 1.0;
    if (!zweiter) { const u = smr(seg(t, 42.8, 43.8)); cx = lerp(330, 720, u); cz = 1.35 - .1 * u; }
    else { cx = lerp(560, 640, k); cz = 1.1 + .2 * k; }
    kamera(cx, cy, cz);
    g.fillStyle = '#2d2433'; g.fillRect(-400, -300, 1900, 2600);
    for (let r = 0; r < 6; r++) { g.fillStyle = '#4a3326'; g.fillRect(-400, 200 + r * 190, 1900, 20); for (let b = 0; b < 40; b++) { const bw = 26 + R(r * 50 + b) * 22, bh2 = 120 + R(r * 70 + b) * 45; g.fillStyle = ['#7a2f3a', '#2f5a6e', '#8a6a2e', '#3e5a3a', '#5a3a6e'][(r + b) % 5]; g.fillRect(-380 + b * 50, 220 + r * 190 - bh2 + 170, bw, bh2); } }
    const lg = g.createRadialGradient(540, 1200, 30, 540, 1200, 900); lg.addColorStop(0, 'rgba(255,210,130,.5)'); lg.addColorStop(1, 'rgba(255,210,130,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg; g.fillRect(-400, 0, 1900, 2400); g.restore();
    const redetAlt = (t > 45.5 && t < 51.0) || (zweiter && t > 65.7 && t < 68.5);
    const lehn = zweiter ? smr(seg(t, 65.6, 66.4)) * .12 : 0;
    figur({ x: 260, y: 1700, h: 200, atem, kleid: 'hoodie', blick: .8, blickY: .05, laune: zweiter ? (t > 67.5 ? 'wow' : 'oh') : 'normal', braue: zweiter ? (t > 67.5 ? 'wow' : 'hoch') : 'normal', zu: blinzel(t, [44.0, 66.9]),
      haende: { '-1': [-150, -380], '1': [160, -380] } });
    figur({ x: 800, y: 1700, h: 200, atem, kleid: 'hoodieAlt', alt: true, brille: true, blick: -.8, blickY: .05, kipp: -lehn, laune: (redetAlt || (t > 44.4 && t < 45.4)) ? 'reden' : 'laecheln', t, braue: 'normal', zu: blinzel(t, [43.6, 66.2]),
      haende: { '-1': [-160, -380 - (t > 44.4 && t < 45.4 ? 80 * Math.abs(Math.sin(t * 4)) : 0)], '1': [150, -380] } });
    // Tisch + Lampe
    g.fillStyle = '#5a3b2c'; g.fillRect(-400, 1320, 1900, 60); linie([-400, 1320], [1500, 1320], 7); g.fillStyle = '#46301f'; g.fillRect(-400, 1380, 1900, 800);
    linie([540, 1320], [540, 1150], 10, '#c9a24a'); g.beginPath(); g.ellipse(540, 1140, 110, 40, 0, Math.PI, 0); g.closePath(); fs('#2f6a4a', 7);
    rrect(330, 1290, 160, 30, 4, '#7a2f3a', 5); rrect(345, 1265, 140, 26, 4, '#2f5a6e', 5);
    jahr = 'NOV 1993';
  } else if (i === 13) {                                      // Sonnenjahr vs. Mondjahr – 11 Tage, die sich stapeln
    screen(); himmel(t, 1920);
    const x0 = 120, wv = 840, sy = 520, my = 760, mw = wv * 354 / 365;
    ell(x0 + 10, sy - 110, 46, 46, '#ffd24a', 7); for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4 + t; linie([x0 + 10 + Math.cos(a) * 58, sy - 110 + Math.sin(a) * 58], [x0 + 10 + Math.cos(a) * 76, sy - 110 + Math.sin(a) * 76], 6, '#ffd24a'); }
    text('SUN YEAR · 365 DAYS', x0 + 100, sy - 110, 40, '#fff', OL, 8, 900, 'left');
    rrect(x0, sy - 40, wv * smr(seg(t, 45.6, 46.2)), 80, 20, '#ffd24a', 7);
    g.save(); g.translate(x0 + 10, my - 110); ell(0, 0, 44, 44, '#e6e9f5', 7); ell(18, -8, 40, 40, '#2a3566', 0); g.restore();
    text('MOON YEAR · 354 DAYS', x0 + 100, my - 110, 40, '#fff', OL, 8, 900, 'left');
    rrect(x0, my - 40, mw * smr(seg(t, 45.9, 46.5)), 80, 20, '#c9d2f2', 7);
    if (t > 46.84) { const s = auftauchen(t, 46.84); g.save(); g.globalAlpha = s > 0 ? 1 : 0; rrect(x0 + mw + 6, my - 40, wv - mw - 6, 80, 12, '#ff5a4e', 6); g.restore(); popText(t, 46.9, '11 DAYS', x0 + wv - 40, my + 100, 64, '#ff6b5e', 0); }
    if (t > 49.18) {
      const n = Math.min(33, Math.floor(1 + Math.pow(seg(t, 49.3, 51.6), 1.2) * 32));
      text('YEAR ' + n, 540, 1050, 64, '#ffd77a', OL, 10);
      for (let j = 0; j < n; j++) { const c = j % 11, r = Math.floor(j / 11); const d = smr(seg(t, 49.3 + j * .068, 49.6 + j * .068)); rrect(130 + c * 74, lerp(800, 1560 - r * 66, d), 66, 56, 8, '#ff5a4e', 5); }
    }
  } else if (i === 14) {                                      // ergibt ein volles Jahr – Sonne und Mond wieder gleich
    screen(); himmel(t, 1920);
    const voll = smr(seg(t, 52.3, 54.6));
    for (let j = 0; j < 33; j++) { const c = j % 11, r = Math.floor(j / 11); const x1 = 130 + c * 74, y1 = 1560 - r * 66, x2 = 120 + j * (840 / 33), y2 = 700; rrect(lerp(x1, x2, voll), lerp(y1, y2, voll), lerp(66, 840 / 33 + 1, voll), lerp(56, 90, voll), lerp(8, 2, voll), '#ff5a4e', voll > .95 ? 0 : 5); }
    if (voll > .95) { rrect(120, 700, 840, 90, 20, null, 7); }
    if (t > 54.8) { popText(t, 54.8, '= 1 FULL YEAR', 540, 560, 84, '#ffd77a', -.02); flash = .3 * (1 - seg(t, 54.8, 55.1)); }
    if (t > 55.3) {
      const d = smr(seg(t, 55.48, 56.8));
      const sx = lerp(-150, 540, d), mx = lerp(1230, 540, d), yy = 1250;
      const gl = g.createRadialGradient(540, yy, 20, 540, yy, 500); gl.addColorStop(0, `rgba(255,230,170,${.6 * d})`); gl.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = gl; g.fillRect(0, 700, W, 1200);
      ell(sx, yy, 110, 110, '#ffd24a', 8); ell(mx, yy, 104, 104, '#e6e9f5', 8);
      if (d > .97) { for (let j = 0; j < 16; j++) { const a = j * Math.PI / 8 + t * .5; linie([540 + Math.cos(a) * 130, yy + Math.sin(a) * 130], [540 + Math.cos(a) * 220, yy + Math.sin(a) * 220], 8, '#ffe9a8'); } }
      g.save(); g.translate(540, 1720); g.scale(.6, .6); hoehlenEingang(0, 0, 1, null); g.restore();
    }
  } else if (i === 15) {                                      // die Höhle öffnet sich – zwischen damals und heute
    kamera(540, 1100, 1.05 + .12 * k);
    himmel(t, 1500); mond(820, 280, 45);
    for (let j = 0; j < 8; j++) baum(-200 + j * 200, 1400, .7 + R(j) * .3, '#1a2238');
    g.fillStyle = '#141a2c'; g.fillRect(-500, 1380, 2100, 1200);
    const o = smr(seg(t, 58.4, 59.6));
    hoehlenEingang(540, 1560, 1.25, () => {
      g.fillStyle = '#06070f'; g.fillRect(-300, -400, 600, 500);
      if (o > 0) {
        const tint = (x) => t > 61.4 && x > 0 ? 'rgba(120,190,255,' : t > 60.6 && x < 0 ? 'rgba(230,190,120,' : 'rgba(170,200,255,';
        for (let r = 12; r > 0; r--) { const rr = r * 26 * o; g.beginPath(); g.arc(0, -170, rr, t * 2 + r, t * 2 + r + 4.5); g.lineWidth = 14; g.strokeStyle = tint(Math.cos(t * 2 + r)) + (.25 + .06 * r) + ')'; g.stroke(); }
        const gl = g.createRadialGradient(0, -170, 5, 0, -170, 320 * o); gl.addColorStop(0, 'rgba(255,255,255,.9)'); gl.addColorStop(1, 'rgba(150,190,255,0)'); g.fillStyle = gl; g.fillRect(-300, -500, 600, 600);
      }
    });
    if (t > 60.66) { popText(t, 60.66, '1993', 230, 980, 80, '#e6be78', -.05); }
    if (t > 61.5) { popText(t, 61.5, '2026', 850, 980, 80, '#8fc8ff', .05); }
    figur({ x: 140, y: 1760, s: .7, h: 200, atem, kleid: 'hoodie', blick: .9, blickY: -.2, laune: 'wow', braue: 'wow' });
    for (let j = 0; j < 20; j++) { const d = ((t * .6 + R(j)) % 1); ell(lerp(R(j + 3) * 1080, 540, d), lerp(1700 - R(j + 5) * 600, 1350, d), 5, 5, `rgba(190,220,255,${1 - d})`, 0); }
    jahr = 'NOV 1993';
  } else if (i === 16) {                                      // in neun Tagen
    screen(); g.fillStyle = '#1a1830'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(540, 900); g.rotate(-.03); g.scale(P, P);
    rrect(-420, -520, 840, 1000, 24, '#f4f1ea', 9); g.save(); g.beginPath(); g.roundRect(-420, -520, 840, 170, [24, 24, 0, 0]); g.fillStyle = '#c0392b'; g.fill(); g.restore(); g.beginPath(); g.roundRect(-420, -520, 840, 1000, 24); fs(null, 9);
    text('NOVEMBER 1993', 0, -435, 64, '#fff', OL, 0, 900);
    for (let d = 1; d <= 30; d++) { const c = (d + 0) % 7, r = Math.floor((d + 0) / 7); const x = -350 + c * 116, y = -280 + r * 140; text(String(d), x, y, 44, d < 9 ? '#aaa' : OL, OL, 0, 800); if (d < 9) linie([x - 30, y - 30], [x + 30, y + 30], 5, '#c0392b'); if (d === 9) ell(x, y, 44, 44, 'rgba(255,215,120,.6)', 5); if (d === 18) { const dd = smr(seg(t, 63.5, 64.2)); g.beginPath(); g.arc(x, y, 50, 0, Math.PI * 2 * dd); fs(null, 9, '#c0392b'); } }
    g.restore();
    popText(t, 64.38, '9 DAYS', 540, 1560, 130, '#ff6b5e', -.03);
    jahr = 'NOV 1993';
  } else if (i === 18) {                                      // „I've waited 33 years for you.“
    kamera(800, lerp(1060, 1030, k), lerp(2.0, 2.35, k));
    g.fillStyle = '#2d2433'; g.fillRect(-400, -300, 1900, 2600);
    for (let r = 0; r < 6; r++) for (let b = 0; b < 40; b++) { g.fillStyle = ['#7a2f3a', '#2f5a6e', '#8a6a2e', '#3e5a3a', '#5a3a6e'][(r + b) % 5]; g.fillRect(-380 + b * 50, 270 + r * 190, 30, 140); }
    g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-400, -300, 1900, 2600);
    const flk = .45 + .08 * Math.sin(t * 17) * Math.sin(t * 5);
    figur({ x: 800, y: 1700, h: 200, atem, kleid: 'hoodieAlt', alt: true, brille: true, blick: -.3, blickY: .05, laune: t > 68.8 && t < 71.1 ? 'reden' : 'laecheln', t, braue: 'traurig', zu: blinzel(t, [71.4]) });
    const lg = g.createRadialGradient(560, 1200, 30, 700, 1100, 700); lg.addColorStop(0, `rgba(255,200,120,${flk})`); lg.addColorStop(1, 'rgba(255,200,120,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg; g.fillRect(-400, 0, 1900, 2400); g.restore();
    jahr = 'NOV 1993';
  } else if (i === 19) {                                      // du kennst diese Stimme … der Flicken
    if (t < 73.55) {
      kamera(260, lerp(1060, 1040, seg(t, 71.85, 73.55)), lerp(2.0, 2.4, seg(t, 71.85, 73.55)));
      g.fillStyle = '#2d2433'; g.fillRect(-400, -300, 1900, 2600);
      const w = smr(seg(t, 72.3, 72.9));
      figur({ x: 260, y: 1700, h: 200, atem, kleid: 'hoodie', blick: .7, laune: w > .5 ? 'wow' : 'oh', braue: w > .5 ? 'wow' : 'hoch', zu: blinzel(t, [72.15]) });
      const lg = g.createRadialGradient(500, 1200, 30, 400, 1100, 700); lg.addColorStop(0, 'rgba(255,200,120,.4)'); lg.addColorStop(1, 'rgba(255,200,120,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg; g.fillRect(-400, 0, 1900, 2400); g.restore();
    } else {
      screen(); g.fillStyle = '#111'; g.fillRect(0, 0, W, H);
      for (const [j, kl, alt] of [[0, 'hoodie', false], [1, 'hoodieAlt', true]]) {
        const s = auftauchen(t, 73.6 + j * .45); if (s <= 0) continue;
        g.save(); g.beginPath(); g.rect(0, j * 960, W, 960); g.clip();
        g.translate(540, j * 960 + 480); g.scale(s, s);
        figur({ x: 300, y: 1440, s: 3.2, h: 200, kleid: kl, alt, keinSchatten: true });
        g.restore();
        text(j ? 'HIS' : 'YOURS', 190, j * 960 + 480, 54, '#ffd77a', OL, 10);
      }
      linie([0, 960], [W, 960], 10, '#000');
    }
  } else {                                                    // „It's yours.“ – geteiltes Bild, Ende
    screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    for (const [j, kl, alt] of [[0, 'hoodie', false], [1, 'hoodieAlt', true]]) {
      g.save(); g.beginPath(); g.rect(0, j * 960, W, 960); g.clip();
      g.fillStyle = j ? '#2d2433' : '#1e2340'; g.fillRect(0, j * 960, W, 960);
      const z = 1 + .06 * seg(t, 74.95, 79);
      g.translate(540, j * 960 + 480); g.scale(z, z); g.translate(-540, -(j * 960 + 480));
      figur({ x: 540, y: j * 960 + 480 + 2.3 * 644 - 40, s: 2.3, h: 200, kleid: kl, alt, brille: alt, keinSchatten: true, blick: 0, blickY: 0, laune: 'normal', braue: alt ? 'traurig' : 'hoch', zu: blinzel(t, [75.6 + j * .05, 77.4 + j * .05]) });
      g.restore();
    }
    linie([0, 960], [W, 960], 12, '#000');
    nf = .2;
    if (t > 76.6) { screen(); g.fillStyle = `rgba(0,0,0,${.55 * seg(t, 76.6, 77.2)})`; g.fillRect(0, 0, W, H); popText(t, 76.8, 'PART 2?', 540, 880, 130, '#ffd77a', -.02); popText(t, 77.3, 'Follow so you don\u2019t miss it', 540, 1040, 46, '#fff', 0); }
  }

  nachtfilter(nf);
  screen();
  if (flash) { g.fillStyle = `rgba(255,255,255,${flash})`; g.fillRect(0, 0, W, H); }
  const vg = g.createRadialGradient(540, 940, 420, 540, 960, 1250); vg.addColorStop(0, 'rgba(5,5,20,0)'); vg.addColorStop(1, 'rgba(5,5,20,.6)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (jahr) hud(t, jahr);
  untertitel(t);
  g.fillStyle = `rgba(0,0,0,${seg(t, 78.3, 79.0)})`; g.fillRect(0, 0, W, H);
};

// ---------- Untertitel ----------
const BETONT = /vanish|cave|1960|1993|2026|33|eleven|11|nine|9|yours|voice|name|moon|sun/i;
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
  g.shadowColor = 'transparent'; g.fillStyle = BETONT.test(akt.txt) ? '#ffd77a' : '#fff'; g.fillText(akt.txt, 0, 0);
  g.restore();
}

(async () => {
  const Z = await (await fetch('zeiten.json')).json();
  const alle = [];
  for (const z of Z) z.woerter.forEach((w, i) => alle.push({ s: w.s, e: w.e, txt: w.w.replace(/[,.?:!"“”]/g, '').replace(/^-/, '').replace(/^15$/, 'fifteen').replace(/^11$/, 'eleven').replace(/^9$/, 'nine'), ende: i === z.woerter.length - 1 ? z.ende : null }));
  for (let i = 0; i < alle.length; i++) {
    let w = { ...alle[i] };
    while (i + 1 < alle.length && w.txt.length <= 4 && alle[i + 1].txt.length <= 6 && !w.ende && alle[i + 1].s - w.s < .45) { i++; w.txt += ' ' + alle[i].txt; w.e = alle[i].e; w.ende = alle[i].ende; }
    WORTE.push(w);
  }
  WORTE.forEach((w, i) => { const n = WORTE[i + 1]; w.bis = w.ende ? w.ende + .25 : n ? n.s - .03 : w.e + .3; if (n && w.bis > n.s - .03) w.bis = n.s - .03; });
  await document.fonts.load('900 104px Inter'); await document.fonts.load('700 58px Caladea'); await document.fonts.load('800 30px Inter'); await document.fonts.load('600 30px Inter');
  window.ready = true;
})();
