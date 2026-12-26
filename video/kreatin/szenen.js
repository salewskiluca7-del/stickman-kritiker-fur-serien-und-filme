// Ablauf: Kreatin-Werbung (Zeiten aus der Sprachaufnahme)
let WORTE = [];
const bz = (a, b, c, d, k) => { const u = 1 - k; return u * u * u * a + 3 * u * u * k * b + 3 * u * k * k * c + k * k * k * d; };
function kamera(cx, cy, z, rot = 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.translate(540, 960); g.rotate(rot); g.scale(z, z); g.translate(-cx, -cy); }
const screen = () => g.setTransform(1, 0, 0, 1, 0, 0);
const punch = (t, ts) => 1 + .07 * (1 - smr(seg(t, ts, ts + .3)));
const SCH = [0, 4.62, 6.45, 8.05, 10.12, 13.0, 15.95, 18.65, 20.1, 22.75, 27.7, 30.55, 37.3, 43.05, 46.5, 47.8, 50.75, 53.62, 54.55, 61.0, 66.0, 67.15, 69.5, 71.4, 73.9, 75.25, 78.55, 82.6, 88.01];
const ENDE = 88.0;

// ---------- Diagramm ----------
const kurveY = x => x < .35 ? .62 * Math.pow(x / .35, .8) : x < .7 ? .62 + .08 * (1 - Math.pow(1 - (x - .35) / .35, 2)) : .7 + .3 * Math.pow((x - .7) / .3, 1.3);
const KP = x => [200 + x * 700, 1020 - kurveY(x) * 560];
function diagramm(t, xEnd, o = {}) {
  g.fillStyle = '#dde1e8'; g.fillRect(-200, -200, 1500, 2400);
  g.fillStyle = '#f07a2a'; g.fillRect(-200, 1180, 1500, 40);
  rrect(110, 330, 860, 800, 26, '#fbfbf7', 10);
  for (let i = 1; i < 6; i++) { linie([200, 1020 - i * 105], [920, 1020 - i * 105], 2, 'rgba(40,40,80,.12)'); linie([200 + i * 120, 440], [200 + i * 120, 1020], 2, 'rgba(40,40,80,.12)'); }
  linie([200, 1020], [930, 1020], 8); linie([200, 1020], [200, 410], 8);
  pfad([[200, 385], [180, 425], [220, 425]]); fs(OL, 0); pfad([[955, 1020], [915, 1000], [915, 1040]]); fs(OL, 0);
  text('KRAFT', 170, 400, 30, OL, OL, 0, 900, 'right'); text('ZEIT', 930, 1070, 30, OL, OL, 0, 900, 'right');
  // Plateau-Mauer
  if (o.mauer) {
    const [mx, my] = KP(.7), bruch = o.bruch || 0;
    for (let r = 0; r < 9; r++) for (let c = 0; c < 2; c++) {
      const i = r * 2 + c, bx = mx - 10 + c * 56 - (r % 2) * 28, byy = my - 230 + r * 40;
      const fl = bruch > 0 ? bruch : 0, vx = (R(i) - .2) * 900, vy = -400 - R(i + 9) * 700;
      g.save(); g.translate(bx + vx * fl, byy + vy * fl + 1500 * fl * fl); g.rotate(fl * (R(i + 3) - .5) * 10 + (o.wackel || 0) * Math.sin(t * 60 + i));
      g.globalAlpha = 1 - clamp(fl * 1.5 - .5); rrect(-26, -18, 52, 36, 4, i % 3 ? '#c4553d' : '#b0452f', 5); g.restore();
    }
    g.globalAlpha = 1;
    if (!bruch) { rrect(mx - 120, my - 300, 240, 56, 12, '#2f3550', 6); text('PLATEAU', mx, my - 272, 34, '#fff'); }
  }
  // Linie
  const n = 120, farbe = x => o.farben === false ? '#3dbb6a' : x < .35 ? '#3dbb6a' : x < .52 ? '#f2a237' : x < .7 ? '#e2483d' : '#3dbb6a';
  let prev = KP(0);
  for (let i = 1; i <= n; i++) { const x = i / n * xEnd, p = KP(x); linie(prev, p, 22, OL); prev = p; }
  prev = KP(0);
  for (let i = 1; i <= n; i++) { const x = i / n * xEnd, p = KP(x); linie(prev, p, 12, farbe(x)); prev = p; }
  const pe = KP(xEnd); ell(pe[0], pe[1], 20, 20, farbe(xEnd), 7);
}

// ---------- Muskel-Welt ----------
function muskelWelt(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#7a1b2b'); gr.addColorStop(1, '#4a0f1d'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) {
    const y = i * 150 - 60 + Math.sin(t * .8 + i) * 10, dx = (t * 30 * (i % 2 ? 1 : -1)) % 200;
    g.save(); g.translate(0, y); g.rotate(-.18);
    rrect(-300 + dx, 0, 1700, 120, 60, i % 2 ? '#b8323f' : '#a32a37', 6);
    for (let k = 0; k < 18; k++) linie([-260 + dx + k * 95, 18], [-260 + dx + k * 95, 102], 5, 'rgba(255,190,190,.25)');
    g.restore();
  }
  for (let i = 0; i < 30; i++) ell((R(i) * 1200 + t * 40 * (1 + R(i + 3))) % 1200 - 60, (R(i + 7) * 2000 - t * 25) % 2000 + (t * 25 > R(i + 7) * 2000 ? 2000 : 0), 5, 5, 'rgba(255,220,200,.35)', 0);
  g.fillStyle = 'rgba(30,0,10,.35)'; g.fillRect(0, 0, W, H);
}
function batterie(x, y, w, h, level, label = 'ATP', blink = 0, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rrect(w / 2 - 6, -h * .2, 40, h * .4, 10, '#d9d9d9', 7);
  rrect(-w / 2, -h / 2, w, h, 34, '#2a2d3a', 9);
  const col = level > .55 ? '#3dd16a' : level > .25 ? '#f2c037' : '#e2483d';
  const segs = 5, gw = (w - 50) / segs;
  for (let i = 0; i < segs; i++) {
    const f = clamp(level * segs - i); if (f <= 0) continue;
    g.globalAlpha = blink ? (.4 + .6 * (Math.sin(blink * 20) > 0)) : 1;
    rrect(-w / 2 + 25 + i * gw + 4, -h / 2 + 25, (gw - 8) * f, h - 50, 12, col, 0); g.globalAlpha = 1;
  }
  text(label, 0, 2, h * .34, '#fff', OL, h * .07);
  g.restore();
}

// ---------- Handy-Inhalte ----------
function feedKarte(w, h, i) {
  const farben = ['#5ec7f2', '#ffcf5a', '#b58cff', '#7ddf8a', '#ff8fb1'];
  g.fillStyle = farben[i % 5]; g.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h * .45;
  if (i % 5 === 0) { ell(cx, cy, 120, 105, '#f4a259', 7); pfad([[cx - 110, cy - 50], [cx - 90, cy - 150], [cx - 30, cy - 95]]); fs('#f4a259', 7); pfad([[cx + 110, cy - 50], [cx + 90, cy - 150], [cx + 30, cy - 95]]); fs('#f4a259', 7); ell(cx - 40, cy - 10, 12, 16, OL, 0); ell(cx + 40, cy - 10, 12, 16, OL, 0); linie([cx - 15, cy + 30], [cx + 15, cy + 30], 6); }
  else if (i % 5 === 1) { ell(cx, cy - 50, 140, 70, '#e8a64a', 7); rrect(cx - 150, cy - 20, 300, 34, 14, '#5aa13b', 6); rrect(cx - 150, cy + 14, 300, 40, 14, '#7a3b1f', 6); ell(cx, cy + 80, 140, 40, '#e8a64a', 7); }
  else if (i % 5 === 2) { ell(cx, cy - 120, 50, 50, '#fff', 7); linie([cx, cy - 70], [cx, cy + 60], 10); linie([cx, cy - 30], [cx - 80, cy - 90 + Math.sin(i) * 30], 10); linie([cx, cy - 30], [cx + 80, cy - 100], 10); linie([cx, cy + 60], [cx - 60, cy + 160], 10); linie([cx, cy + 60], [cx + 70, cy + 150], 10); }
  else if (i % 5 === 3) { rrect(cx - 150, cy - 30, 300, 90, 30, '#e2483d', 7); pfad([[cx - 90, cy - 30], [cx - 50, cy - 90], [cx + 60, cy - 90], [cx + 100, cy - 30]]); fs('#9fd4ff', 7); ell(cx - 85, cy + 65, 36, 36, OL, 0); ell(cx + 85, cy + 65, 36, 36, OL, 0); }
  else { ell(cx, cy, 110, 110, '#ffe066', 7); ell(cx - 38, cy - 20, 12, 16, OL, 0); ell(cx + 38, cy - 20, 12, 16, OL, 0); g.beginPath(); g.arc(cx, cy + 10, 55, .2, Math.PI - .2); fs(null, 8); }
  for (let k = 0; k < 2; k++) rrect(30, h - 190 + k * 44, k ? w * .4 : w * .62, 24, 12, 'rgba(255,255,255,.75)', 0);
  for (let k = 0; k < 3; k++) { ell(w - 60, h * .5 + k * 110, 34, 34, 'rgba(255,255,255,.85)', 0); }
  pfad([[w - 60, h * .5 + 14], [w - 76, h * .5 - 4], [w - 68, h * .5 - 14], [w - 60, h * .5 - 6], [w - 52, h * .5 - 14], [w - 44, h * .5 - 4]]); fs('#ff4d6d', 0);
}
function kreatinKarte(w, h, t) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffb35c'); gr.addColorStop(1, '#f07a2a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  strahlen(w / 2, h * .45, t, 900, 14, 'rgba(255,255,255,.18)', 'rgba(255,255,255,.05)');
  beutel(w / 2, h * .46, .72, Math.sin(t * 2) * .03);
  text('KREATIN?!', w / 2, 120, 64, '#fff', OL, 12);
  for (let k = 0; k < 2; k++) rrect(30, h - 190 + k * 44, k ? w * .4 : w * .62, 24, 12, 'rgba(255,255,255,.75)', 0);
}
function shopSeite(w, h, t, o = {}) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f3f3f6'; g.fillRect(0, 0, w, h * .52);
  beutel(w / 2, h * .28, .66);
  rrect(30, h * .55, w * .8, 30, 15, '#d8d8e0', 0); rrect(30, h * .55 + 48, w * .55, 26, 13, '#e4e4ea', 0);
  for (let i = 0; i < 5; i++) text('★', 40 + i * 34, h * .55 + 110, 30, '#ffb400', OL, 0, 400, 'center', 'DejaVu Sans');
  text('€', 50, h * .72, 64, '#e2483d', OL, 0, 900, 'center'); rrect(90, h * .72 - 28, 160, 56, 14, '#f9d7d3', 0);
  if (o.pfeil) { const k = o.pfeil, yy = h * .72 + Math.sin(t * 8) * 8; g.save(); g.globalAlpha = clamp(k * 3); pfad([[300, yy - 40], [340, yy - 40], [340, yy + 4], [364, yy + 4], [320, yy + 52], [276, yy + 4], [300, yy + 4]]); fs('#3dbb6a', 6); g.restore(); }
  rrect(30, h - 170, w - 60, 110, 55, o.knopf ? '#ff3b5c' : '#ff3b5c', 0);
  text(o.knopfText || 'Jetzt kaufen', w / 2, h - 115, 44, '#fff', OL, 0);
}

// ---------- Untertitel Wort für Wort ----------
const BETONT = /kreatin|profuel|atp|plateau|cent|rabatt|vegan|mikronisiert|zusatzstoffe|leichter|fortschritte/i;
function untertitel(t) {
  let akt = null;
  for (const w of WORTE) if (t >= w.s - .03 && t < w.bis) akt = w;
  if (!akt) return;
  const k = clamp((t - akt.s + .03) / .14), sc = k < 1 ? lerp(.72, 1.1, sm(k)) : 1 + .1 * Math.max(0, 1 - (t - akt.s - .11) / .08);
  g.save(); g.translate(540, 1330); g.scale(sc, sc);
  let size = 104; g.font = `900 ${size}px Inter`; while (g.measureText(akt.txt).width > 960 && size > 50) { size -= 4; g.font = `900 ${size}px Inter`; }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 18; g.shadowOffsetY = 8;
  g.lineWidth = 20; g.strokeStyle = '#111'; g.lineJoin = 'round'; g.strokeText(akt.txt, 0, 0);
  g.shadowColor = 'transparent'; g.fillStyle = BETONT.test(akt.txt) ? '#ffb02e' : '#fff'; g.fillText(akt.txt, 0, 0);
  g.restore();
}

// ---------- wiederkehrende Einstellungen ----------
// Schulterdrücken im Sitzen. p: 0 unten … 1 oben
function druecken(t, o) {
  const x = 800, fy = 1650, h = 130;
  gym(t); bankLehne(x, fy - h);
  const yU = -470, yO = -810, p = o.p, yy = lerp(yU, yO, p), zit = o.zittern ? Math.sin(t * 55) * 6 * o.zittern : 0;
  const hd = { '-1': [-175, yy + zit], '1': [175, yy - zit] };
  const f = figur({ x, y: fy, h, atem: Math.sin(t * 2.3), kleid: 'gym', laune: o.laune, braue: o.braue, rot: o.rot || 0, schweiss: o.schweiss, kneif: o.kneif, muskel: o.muskel ?? .25,
    blick: o.blick || 0, blickY: o.blickY ?? -.25, zu: o.zu || 0, haende: hd, ohneHand: { '-1': true, '1': true } });
  bankSitz(x, fy - h);
  const a = f.hand(-1), b = f.hand(1);
  langhantel(a, b, o.scheiben ?? 2, zit * 1.5);
  ell(a[0], a[1], 27, 27, HAUT, 7); ell(b[0], b[1], 27, 27, HAUT, 7);
  return f;
}
// Hantelende in Nahaufnahme, Scheiben kommen hinzu (+) oder gehen weg (−)
function hantelEnde(t, o) {
  gym(t);
  const y = 1080;
  pfad([[560, y + 10], [600, y + 10], [600, 1560], [560, 1560]]); fs('#2c2f38', 6);           // Ständer
  linie([300, y], [1500, y], 26); linie([300, y], [1500, y], 14, '#c3c8cf');
  rrect(1070, y - 30, 26, 60, 6, '#9aa0a8', 5);
  let px = 1110;
  for (let i = 0; i < o.scheiben.length; i++) {
    const s = o.scheiben[i], off = s.off || 0, fall = s.fall || 0;
    g.save(); g.translate(px + 18 + off, y + fall * fall * 900); g.rotate(fall * 1.5);
    rrect(-18, -160, 36, 320, 10, s.farbe, 7); rrect(-18, -20, 36, 40, 6, 'rgba(0,0,0,.25)', 0); g.restore();
    if (s.hand) { const hx = px + 18 + off + 40, hy = y - 120 + fall * fall * 900; g.beginPath(); g.moveTo(1600, 500); g.quadraticCurveTo(1450, hy - 260, hx + 10, hy); g.lineWidth = 40; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); g.lineWidth = 26; g.strokeStyle = HAUT; g.stroke(); ell(hx, hy, 34, 34, HAUT, 7); }
    px += 44;
  }
}
// Pose: Doppel-Bizeps
function flex(t, x, y, m, o = {}) {
  return figur({ x, y, h: 200, atem: Math.sin(t * 2.3), kleid: 'gym', muskel: m, laune: o.laune || 'grinsen', braue: o.braue || 'hoch', blick: o.blick || 0, blickY: o.blickY || 0,
    zu: o.zu || 0, sq: o.sq || 0, haende: { '-1': [-270, -640 + (o.hoch || 0)], '1': [270, -640 + (o.hoch || 0)] } });
}
function kopfEcke(t, laune, braue, blick, blickY, extra = {}) {
  return figur({ x: 860, y: 2150, h: 200, kleid: 'gym', atem: Math.sin(t * 2.3), laune, braue, blick, blickY, keinSchatten: true, ...extra });
}
function konfetti(t, t0) {
  if (t < t0) return;
  for (let i = 0; i < 60; i++) {
    const d = t - t0, x = R(i) * 1080 + Math.sin(d * 3 + i) * 40, y = -80 + d * (500 + R(i + 5) * 500) - R(i + 9) * 400;
    if (y < -50 || y > 2000) continue;
    g.save(); g.translate(x, y); g.rotate(d * 6 + i); g.fillStyle = ['#f07a2a', '#3dbb6a', '#3d8ee2', '#ffe066', '#e2483d'][i % 5]; g.fillRect(-12, -6, 24, 12); g.restore();
  }
}
function regenwolke(x, y, t) {
  for (let i = 0; i < 10; i++) { const rx = x - 120 + R(i) * 240, p = ((t * 2.2 + R(i + 3)) % 1); linie([rx, y + 40 + p * 260], [rx - 6, y + 70 + p * 260], 6, 'rgba(90,150,230,.9)'); }
  for (const [dx, dy, r] of [[-90, 10, 60], [-20, -20, 80], [70, 0, 66], [0, 30, 70]]) ell(x + dx, y + dy, r, r * .8, '#8a8fa3', 0);
  for (const [dx, dy, r] of [[-90, 10, 60], [-20, -20, 80], [70, 0, 66]]) ell(x + dx, y + dy, r, r * .8, null, 7);
  ell(x, y + 30, 150, 40, '#8a8fa3', 0);
}
function steppenlaeufer(x, y, t, s = 1) {
  g.save(); g.translate(x, y); g.rotate(-t * 7);
  g.lineWidth = 6; g.strokeStyle = '#9a7a45';
  for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(0, 0, 70 * s * (.6 + R(i) * .4), 45 * s * (.6 + R(i + 1) * .4), R(i + 2) * 3, 0, Math.PI * 2); g.stroke(); }
  g.restore();
}
function feder(x, y, rot) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.beginPath(); g.moveTo(0, -110); g.bezierCurveTo(60, -60, 50, 60, 0, 110); g.bezierCurveTo(-50, 60, -60, -60, 0, -110); fs('#fff', 6);
  linie([0, -100], [0, 130], 5); for (let i = -3; i <= 3; i++) { linie([0, i * 25], [30, i * 25 - 20], 3, 'rgba(0,0,0,.3)'); linie([0, i * 25], [-30, i * 25 - 20], 3, 'rgba(0,0,0,.3)'); }
  g.restore();
}
function pille(t, t0, s, x, y, farbe, icon) {
  if (t < t0) return;
  const k = auftauchen(t, t0, .35);
  g.save(); g.translate(x, y); g.scale(k, k); g.rotate(Math.sin((t - t0) * 3) * .02);
  g.font = '900 52px Inter'; const w = g.measureText(s).width + 150;
  rrect(-w / 2, -50, w, 100, 50, farbe, 8); ell(-w / 2 + 52, 0, 32, 32, '#fff', 5); icon(-w / 2 + 52, 0);
  text(s, 34, 2, 52, '#fff', OL, 10);
  g.restore();
}

// ---------- Hauptschleife ----------
window.renderAt = t => {
  screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const atem = Math.sin(t * 2.3);
  let i = 0; while (t >= SCH[i + 1]) i++;
  const ts = SCH[i], te = SCH[i + 1], k = smr(seg(t, ts, te)), P = punch(t, ts);
  let flash = 0;

  if (i === 0) {                                                      // HOOK: an der Hantelablage entlang, weicher Bogen zum Gesicht
    const u = smr(seg(t, 0, 3.4)), push = seg(t, 3.4, 4.62) * .08;
    kamera(bz(1160, 1100, 880, 800, u), bz(1240, 1130, 1070, 1060, u), bz(2.2, 2.05, 1.82, 1.72, u) + push);
    gym(t);
    const c = (1 - Math.cos(t / 1.35 * Math.PI * 2)) / 2;
    const f = figur({ x: 800, y: 1660, h: 200, atem, kleid: 'gym', muskel: .2 + .25 * c, laune: c > .6 ? 'zaehne' : 'normal', braue: 'boese', rot: c * .25,
      blick: stp(t, .5, [[1.4, 0, .5]]), blickY: 0, zu: blinzel(t, [1.1, 3.3]), haende: { '-1': [-150, -270], '1': [lerp(150, 120, c), lerp(-270, -560, c)] } });
    for (const sd of [-1, 1]) { const p = f.hand(sd); hantel(p[0], p[1], .75, '#e2483d'); ell(p[0], p[1], 27, 27, HAUT, 7); }
    screen();
    if (t > 3.0) { // Kalender blättert
      const kk = auftauchen(t, 3.0), tag = Math.min(184, Math.floor(1 + Math.pow(seg(t, 3.1, 4.3), 1.5) * 183));
      g.save(); g.translate(210, 470); g.scale(kk, kk); g.rotate(-.08);
      rrect(-120, -120, 240, 250, 22, '#fff', 8); g.save(); g.beginPath(); g.roundRect(-120, -120, 240, 70, [22, 22, 0, 0]); g.fillStyle = '#e2483d'; g.fill(); g.restore(); g.beginPath(); g.roundRect(-120, -120, 240, 250, 22); fs(null, 8);
      text('TAG', 0, -84, 34, '#fff'); text(String(tag), 0, 40, 92, OL); g.restore();
    }
  } else if (i === 1) {                                               // Anfang: Kurve steigt steil
    kamera(540 + 40 * k, 900, 1.0 + .05 * k);
    diagramm(t, .28 * smr(seg(t, 4.82, 6.3)));
    screen(); kopfEcke(t, 'grinsen', 'hoch', -.6, -.5);
    sterne(600, 520, t, 4, 70);
  } else if (i === 2) {                                               // jede Woche mehr Gewicht
    kamera(1180, 1080, 1.55 * P);
    const s1 = 1 - smr(seg(t, 6.56, 6.9)), s2 = 1 - smr(seg(t, 7.24, 7.58));
    hantelEnde(t, { scheiben: [{ farbe: '#e2483d' }, { farbe: '#3d8ee2', off: s1 * 500, hand: s1 > 0 && s1 < 1 }, { farbe: '#f2c037', off: s2 * 500 + (s1 > 0 ? 9999 : 0), hand: s2 > 0 && s2 < 1 }] });
    screen(); popText(t, 6.62, '+2,5 kg', 330, 560, 120, '#3dbb6a', -.08); popText(t, 7.3, '+2,5 kg', 720, 420, 120, '#3dbb6a', .06);
  } else if (i === 3) {                                               // sichtbare Fortschritte: Spiegel-Flex
    kamera(800, 1100, 1.25 * P - .05 * k);
    gym(t);
    const m = .15 + .35 * smr(seg(t, 8.34, 8.7)) + .35 * smr(seg(t, 9.12, 9.5));
    flex(t, 800, 1660, m, { sq: -federn(t, 9.12, .12, 20, 8), zu: blinzel(t, [9.8]) });
    if (t > 9.12) sterne(800, 950, t, 8, 360);
  } else if (i === 4) {                                               // doch dann … immer weniger
    kamera(lerp(540, 640, k), lerp(900, 800, k), lerp(1.0, 1.25, k));
    diagramm(t, .28 + .3 * smr(seg(t, 10.22, 12.6)));
    screen(); kopfEcke(t, 'traurig', 'traurig', -.6, -.4, { zu: blinzel(t, [11.6]) });
    g.fillStyle = `rgba(40,40,80,${.18 * k})`; g.fillRect(0, 0, W, H);
  } else if (i === 5) {                                               // fast gar nichts mehr: Regenwolke, Steppenläufer
    kamera(800, 1230, .95 * P + .04 * k);
    gym(t);
    const f = flex(t, 800, 1660, .1, { laune: 'traurig', braue: 'traurig', hoch: 120, zu: blinzel(t, [14.4]) });
    regenwolke(800, 520, t);
    const tx = lerp(1700, -200, seg(t, 13.6, 15.95));
    steppenlaeufer(tx, 1580 - Math.abs(Math.sin(t * 5)) * 60, t);
    for (let j = 0; j < 3; j++) linie([tx + 120 + j * 30, 1500 + j * 40], [tx + 260 + j * 30, 1500 + j * 40], 5, 'rgba(255,255,255,.6)');
  } else if (i === 6) {                                               // Schulterdrücken: Kampf
    kamera(800 + Math.sin(t * 40) * 2, 1150, 1.15 * P);
    const p = .42 * smr(seg(t, 16.2, 17.5)) - .08 * smr(seg(t, 17.9, 18.6));
    druecken(t, { p, zittern: 1, laune: 'zaehne', braue: 'boese', rot: .85, schweiss: t, kneif: true });
  } else if (i === 7) {                                               // 5 Kilo runter
    kamera(1200, 1080, 1.55 * P);
    const off = 600 * smr(seg(t, 18.8, 19.4)), fall = seg(t, 19.4, 19.9);
    hantelEnde(t, { scheiben: [{ farbe: '#e2483d' }, { farbe: '#3d8ee2', off, fall, hand: off < 590 && fall === 0 }] });
    screen();
    if (t > 18.76) { const d = t - 18.76; g.save(); g.globalAlpha = 1 - seg(t, 19.6, 20.1); popText(t, 18.76, '−5 kg', 540, 520 + d * 40, 150, '#e2483d', -.05); g.restore(); }
  } else if (i === 8) {                                               // nur um es zu bewegen
    kamera(800, 1150, 1.12 * P + .05 * k);
    const p = smr(seg(t, 20.3, 22.0));
    druecken(t, { p, zittern: t < 22.0 ? .7 : 0, scheiben: 1, laune: t < 22.05 ? 'zaehne' : 'puh', braue: t < 22.05 ? 'boese' : 'traurig', rot: .7, schweiss: t, kneif: t < 22.05 });
  } else if (i === 9) {                                               // TikTok: Lösung suchen
    g.save(); g.filter = 'blur(9px)'; kamera(800, 1150, 1.1); gym(t); g.restore();
    screen();
    const fund = t > 26.36;
    const f = figur({ x: 250, y: 1100, s: 1.1, h: 200, kleid: 'gym', atem, laune: fund ? 'wow' : 'traurig', braue: fund ? 'wow' : 'boese', blick: .7, blickY: .7, keinSchatten: true,
      zu: blinzel(t, [24.0, 25.6]), haende: { '-1': [100, 150], '1': [520, 140] }, ohneHand: { '-1': true, '1': true } });
    const swipes = [23.05, 23.6, 24.15, 24.7, 25.25, 25.8, 26.36];
    let n = 0; for (const s of swipes) if (t >= s) n++;
    const last = swipes[Math.max(0, n - 1)], u = n ? smr(seg(t, last, last + .25)) : 1;
    handy(600, 960, 470, 840, -.04, (w, h) => {
      const zeig = (idx, dy) => { g.save(); g.translate(0, dy); if (idx >= 6) kreatinKarte(w, h, t); else feedKarte(w, h, idx); g.restore(); };
      if (n === 0) zeig(0, 0); else { zeig(n - 1, -h * u); zeig(n, h * (1 - u)); }
      text('Für dich', w / 2, 70, 30, '#fff', OL, 6);
    });
    for (const p of [[380, 1260], [820, 1240]]) ell(p[0], p[1], 32, 32, HAUT, 7);
    const gr = g.createRadialGradient(330, 400, 20, 330, 400, 500); gr.addColorStop(0, fund ? 'rgba(255,170,80,.35)' : 'rgba(140,200,255,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
    if (fund) sterne(600, 900, t, 8, 330);
  } else if (i === 10) {                                              // harter Satz, Energie sinkt, Zoom in den Muskel
    const z = t < 30.0 ? 1.12 * P : lerp(1.12, 5.5, Math.pow(seg(t, 30.0, 30.55), 2));
    kamera(lerp(800, 960, seg(t, 30.0, 30.55)), lerp(1150, 1180, seg(t, 30.0, 30.55)), z);
    const ph = Math.max(0, t - 27.9), p = (1 - Math.cos(ph / .9 * Math.PI * 2)) / 2;
    druecken(t, { p: p * .95, laune: p > .5 ? 'zaehne' : 'normal', braue: 'boese', rot: .3 + .3 * p, muskel: .45 });
    screen();
    const lv = 1 - .55 * seg(t, 27.9, 30.3);
    if (t < 30.0) { text('ENERGIE', 540, 300, 40, '#fff', OL, 9); batterie(540, 380, 300, 90, lv, '', 0); }
    flash = seg(t, 30.35, 30.55);
  } else if (i === 11) {                                              // Muskel-Welt: ATP-Vorrat leert sich in Sekunden
    muskelWelt(t);
    const s = auftauchen(t, 30.6, .45), lv = 1 - smr(seg(t, 33.9, 36.6)) * .97;
    batterie(540, 800, 600, 300, lv, t > 32.46 ? 'ATP' : '', t > 36.3 ? t : 0, s * (1 + .08 * auftauchen(t, 32.46) * (t < 32.9 ? 1 : 0)));
    if (t > 31.5) for (let j = 0; j < 4; j++) { const a = t * 2 + j * Math.PI / 2; const bx = 540 + Math.cos(a) * 400, byy = 800 + Math.sin(a) * 230; pfad([[bx + 8, byy - 40], [bx - 22, byy + 4], [bx, byy + 4], [bx - 10, byy + 40], [bx + 26, byy - 6], [bx + 4, byy - 6]]); fs('#ffe066', 5); }
    if (t > 33.5) { // Stoppuhr
      const sk = auftauchen(t, 33.5), sec = Math.min(9, Math.floor(seg(t, 33.9, 36.9) * 9));
      g.save(); g.translate(540, 1620); g.scale(sk, sk);
      rrect(-30, -170, 60, 40, 10, '#ddd', 6); ell(0, 0, 140, 140, '#fff', 9);
      g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + seg(t, 33.9, 36.9) * Math.PI * 2); g.closePath(); g.fillStyle = 'rgba(226,72,61,.35)'; g.fill();
      text('0:0' + sec, 0, 4, 76, OL); g.restore();
    }
    if (t > 36.3) popText(t, 36.3, 'LEER!', 540, 470, 110, '#e2483d', -.06);
  } else if (i === 12) {                                              // Kreatin füllt den Speicher und lädt die Energie schneller nach
    muskelWelt(t);
    const tf = smr(seg(t, 37.6, 39.4)), lade = smr(seg(t, 40.0, 41.9));
    // Speicher
    const sx = 270, sy = 860;
    rrect(sx - 130, sy - 280, 260, 560, 60, 'rgba(255,255,255,.18)', 9);
    g.save(); g.beginPath(); g.roundRect(sx - 130, sy - 280, 260, 560, 60); g.clip();
    const lvl = tf * .92 - lade * .25; g.fillStyle = '#f4f6fb'; g.fillRect(sx - 140, sy + 280 - 560 * lvl, 280, 600);
    for (let j = 0; j < 16; j++) { const yy = sy + 280 - R(j) * 560 * lvl; rrect(sx - 110 + R(j + 4) * 180, yy - 14, 30, 30, 6, '#dfe6f3', 3); }
    g.restore(); g.beginPath(); g.roundRect(sx - 130, sy - 280, 260, 560, 60); fs(null, 9);
    text('KREATIN', sx, sy - 330, 46, '#fff', OL, 10); text('Speicher', sx, sy + 330, 36, '#ffd9c2', OL, 8);
    // einfliegende Kristalle
    for (let j = 0; j < 14; j++) {
      const t0 = 37.5 + j * .12, d = seg(t, t0, t0 + .7); if (d <= 0 || d >= 1) continue;
      const x0 = -100 + R(j) * 300, y0 = -100, x1 = sx - 80 + R(j + 2) * 160, y1 = sy + 200 - 560 * tf;
      g.save(); g.translate(lerp(x0, x1, d), lerp(y0, y1, d) - Math.sin(d * Math.PI) * 200); g.rotate(d * 6 + j); rrect(-22, -22, 44, 44, 8, '#fff', 5); g.restore();
    }
    // Leitung + Batterie
    const lx0 = sx + 130, lx1 = 610;
    rrect(lx0, 830, lx1 - lx0, 60, 30, t > 39.7 ? '#ffe066' : '#5a2633', 7);
    if (t > 39.7) for (let j = 0; j < 6; j++) { const q = ((t - 39.7) * 2.2 + j / 6) % 1; ell(lerp(lx0 + 20, lx1 - 20, q), 860, 14, 14, '#fff', 0); }
    batterie(810, 860, 340, 200, .03 + lade * .97, 'ATP', 0, 1 + .05 * auftauchen(t, 41.9) * (t < 42.4 ? 1 : 0));
    if (t > 40.0 && t < 42.0) { for (let j = 0; j < 4; j++) linie([960 + j * 10, 700 + j * 50], [1060 + j * 10, 700 + j * 50], 7, 'rgba(255,255,255,.7)'); }
    if (t > 41.9) sterne(810, 860, t, 6, 230);
  } else if (i === 13) {                                              // ein, zwei Wiederholungen mehr
    kamera(800, 1150, 1.12 * P);
    const tops = [43.35, 43.85, 44.35, 44.85], tf = 45.25;
    let p = 0; for (const tp of tops) { const d = t - tp; if (Math.abs(d) < .25) p = Math.max(p, Math.cos(d / .25 * Math.PI / 2)); }
    if (t > tops[3]) p = Math.max(p, 1 - smr(seg(t, 45.3, 45.9)));
    const reps = 6 + tops.filter(x => t >= x).length;
    druecken(t, { p, laune: t > 45.3 ? 'grinsen' : p > .5 ? 'zaehne' : 'normal', braue: t > 45.3 ? 'hoch' : 'boese', rot: .3, muskel: .5, schweiss: t > 44.4 ? t : null });
    screen();
    rrect(330, 250, 420, 220, 40, '#fff', 9); text('WDH', 540, 300, 40, OL); text(String(reps), 540, 395, 120, reps > 8 ? '#3dbb6a' : OL, OL, 0);
    text('bisher: 8', 540, 520, 38, '#fff', OL, 8);
    popText(t, 44.35, '+1', 870, 330, 120, '#3dbb6a', .1, 1.0); popText(t, 44.85, '+2', 870, 330, 120, '#3dbb6a', .1, 1.4);
  } else if (i === 14) {                                              // mehr Gewicht
    kamera(1180, 1080, 1.55 * P);
    const s1 = 1 - smr(seg(t, 46.66, 46.95)), s2 = 1 - smr(seg(t, 46.95, 47.3));
    hantelEnde(t, { scheiben: [{ farbe: '#e2483d' }, { farbe: '#3d8ee2' }, { farbe: '#f2c037', off: s1 * 500, hand: s1 > 0 && s1 < 1 }, { farbe: '#3dbb6a', off: s2 * 500 + (s1 > 0 ? 9999 : 0), hand: s2 > 0 && s2 < 1 }] });
    screen(); popText(t, 46.7, '+2,5 kg', 360, 520, 120, '#3dbb6a', -.08);
  } else if (i === 15) {                                              // stärkerer Reiz
    kamera(800, lerp(1150, 1080, k), 1.15 * P + .12 * k);
    gym(t);
    const m = .4 + .6 * smr(seg(t, 48.9, 49.8));
    screen(); g.save(); g.globalAlpha = .5 * smr(seg(t, 48.9, 49.6)); strahlen(540, 760, t, 1400, 18); g.restore();
    kamera(800, lerp(1150, 1080, k), 1.15 * P + .12 * k);
    flex(t, 800, 1660, m, { sq: -federn(t, 49.0, .1, 18, 6), zu: blinzel(t, [48.2]) });
    if (t > 48.92) { sterne(560, 1020, t, 5, 140); sterne(1040, 1020, t + 1, 5, 140); }
  } else if (i === 16) {                                              // durchs Plateau
    kamera(540 + 60 * k, 860, 1.0 + .06 * k);
    const druck = smr(seg(t, 51.0, 52.3)), bruch = seg(t, 52.45, 53.6);
    diagramm(t, t < 52.45 ? .66 + .04 * druck : .7 + .1 * smr(seg(t, 52.45, 53.4)), { mauer: true, wackel: druck * .08 * (t < 52.45), bruch });
    screen(); kopfEcke(t, t > 52.45 ? 'grinsen' : 'zaehne', t > 52.45 ? 'hoch' : 'boese', -.5, -.5);
    if (t > 52.45 && t < 52.7) flash = .35 * (1 - seg(t, 52.45, 52.7));
    popText(t, 52.5, 'BOOM!', 640, 470, 120, '#ffe066', .12, 1.0);
  } else if (i === 17) {                                              // bestellen
    screen(); g.fillStyle = '#dde1e8'; g.fillRect(0, 0, W, H);
    const tap = t > 53.95;
    handy(540, 900, 600, 1060, 0, (w, h) => shopSeite(w, h, t, { knopfText: t > 54.25 ? '✓ Bestellt!' : 'Jetzt kaufen' }));
    const hx = 540 + 90, hy = lerp(1700, 1330, smr(seg(t, 53.62, 53.95))) + (tap ? 12 * (1 - seg(t, 53.95, 54.1)) : 0);
    g.beginPath(); g.moveTo(800, 2100); g.quadraticCurveTo(700, 1600, hx, hy + 20); g.lineWidth = 44; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); g.lineWidth = 30; g.strokeStyle = HAUT; g.stroke(); ell(hx, hy, 36, 36, HAUT, 7);
    if (tap) { const d = seg(t, 53.95, 54.4); ell(hx, hy - 10, 40 + d * 140, 40 + d * 140, null, 8 * (1 - d)); }
  } else if (i === 18) {                                              // Produkt-Held
    screen();
    const gr = g.createRadialGradient(540, 820, 50, 540, 820, 1300); gr.addColorStop(0, '#ffc27a'); gr.addColorStop(1, '#e0601a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    strahlen(540, 820, t, 1600, 18, 'rgba(255,255,255,.16)', 'rgba(255,255,255,.04)');
    const fall = seg(t, 54.55, 54.95), yy = fall < 1 ? lerp(-500, 820, fall * fall) : 820;
    const sq = federn(t, 54.95, .14, 22, 7);
    g.save(); g.translate(540, yy + 270 * 1.45); g.scale(1 + sq, 1 - sq); g.translate(-540, -(yy + 270 * 1.45));
    beutel(540, yy, 1.45, Math.sin(t * 1.5) * .02, seg(t, 55.3, 56.1)); g.restore();
    if (t > 54.95) sterne(540, 820, t, 8, 480, '#fff6c2');
    pille(t, 57.52, 'MIKRONISIERT', 540, 1500, '#3d8ee2', (x, y) => { for (let j = 0; j < 7; j++) ell(x + (R(j) - .5) * 34, y + (R(j + 3) - .5) * 34, 5, 5, '#3d8ee2', 0); });
    pille(t, 58.3, 'OHNE ZUSATZSTOFFE', 540, 1625, '#2f3550', (x, y) => { linie([x - 14, y - 14], [x + 14, y + 14], 7, '#e2483d'); linie([x + 14, y - 14], [x - 14, y + 14], 7, '#e2483d'); });
    pille(t, 59.62, '100 % VEGAN', 540, 1750, '#3dbb6a', (x, y) => { ell(x, y, 12, 22, '#3dbb6a', 3, .6); });
  } else if (i === 19) {                                              // jeden Tag eine Portion: Shake
    kamera(780, 1150, 1.25 * P);
    gym(t);
    rrect(380, 1450, 260, 200, 16, '#2f3550', 7);                       // Kiste
    beutel(510, 1300, .55);
    const scoop = t < 61.4 ? 0 : t < 61.8 ? smr(seg(t, 61.4, 61.8)) : t < 62.3 ? 1 + smr(seg(t, 61.8, 62.3)) : t < 62.9 ? 2 : 2 - smr(seg(t, 62.9, 63.3)) * 2;
    const shake = t > 63.7 && t < 65.0, trink = smr(seg(t, 65.05, 65.5));
    let hL = [-160, -330], hR = [160, -280];
    if (scoop > 0 && scoop <= 1) hR = [lerp(160, -230, scoop), lerp(-280, -330, scoop)];
    else if (scoop > 1) hR = [lerp(-230, -120, scoop - 1), lerp(-330, -470 + 60 * Math.max(0, scoop - 2), Math.min(1, scoop - 1))];
    if (shake) { const s = Math.sin((t - 63.7) * 30) * 70; hL = [-40, -480 + s]; hR = [40, -470 + s]; }
    if (trink > 0) { hL = [lerp(-160, -60, trink), lerp(-330, -650, trink)]; hR = [160, -280]; }
    const f = figur({ x: 800, y: 1660, h: 200, atem, kleid: 'gym', laune: trink > .5 ? 'puh' : shake ? 'grinsen' : 'laecheln', braue: 'hoch', blick: scoop > 0 && scoop < 2.5 ? -.6 : shake ? 0 : -.3, blickY: scoop > 0 && scoop < 2.5 ? .5 : 0,
      zu: trink > .5 ? .9 : blinzel(t, [64.2]), haende: { '-1': hL, '1': hR } });
    const pl = f.hand(-1), pr = f.hand(1);
    const fuell = t < 63.08 ? .08 + .06 * seg(t, 62.3, 62.7) : .14 + .5 * smr(seg(t, 63.08, 63.6));
    shaker(pl[0] + (shake ? 40 : 0), pl[1] - 90, .9, trink * -2.3 + (shake ? Math.sin((t - 63.7) * 30) * .1 : 0), fuell, t < 63.08);
    ell(pl[0], pl[1], 27, 27, HAUT, 7);
    if (scoop > 0 && scoop < 2.6 && !shake) { rrect(pr[0] - 40, pr[1] - 26, 70, 40, 14, '#f4f4f4', 6); linie([pr[0], pr[1]], [pr[0] + 60, pr[1] + 10], 10, '#f4f4f4'); if (scoop > 1.1 && scoop < 2.2) ell(pr[0] - 5, pr[1] - 28, 34, 16, '#fff', 4); }
    if (t > 62.3 && t < 62.8) for (let j = 0; j < 12; j++) { const d = seg(t, 62.3, 62.8); ell(pl[0] + (R(j) - .5) * 60, pl[1] - 200 + d * 150 + R(j + 3) * 40, 5, 5, '#fff', 0); }
    if (shake) for (let j = 0; j < 3; j++) linie([pl[0] - 130 - j * 20, pl[1] - 180 + j * 60], [pl[0] - 190 - j * 20, pl[1] - 180 + j * 60], 6, 'rgba(255,255,255,.8)');
    screen(); popText(t, 63.5, '+ Wasser', 300, 420, 90, '#8fd3ff', -.06, 1.6);
  } else if (i === 20) {                                              // ein paar Wochen später
    screen(); g.fillStyle = '#2f3550'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(540, 960); g.rotate(-.35); for (let j = -12; j < 12; j++) { g.fillStyle = j % 2 ? '#283048' : '#363f60'; g.fillRect(j * 120 + (t * 300) % 240 - 1400, -1600, 120, 3200); } g.restore();
    for (let j = 0; j < 7; j++) { const d = seg(t, 66.0 + j * .1, 66.9 + j * .1); if (d <= 0 || d >= 1) continue; g.save(); g.translate(lerp(200 + R(j) * 700, R(j + 4) * 1080, d), lerp(1700, -200, d)); g.rotate(d * 5 + j); rrect(-80, -90, 160, 180, 14, '#fff', 6); g.fillStyle = '#e2483d'; g.fillRect(-77, -87, 154, 46); g.restore(); }
    popText(t, 66.18, 'EIN PAAR', 540, 760, 150, '#ffe066', -.05);
    popText(t, 66.5, 'WOCHEN SPÄTER', 540, 930, 112, '#ffe066', -.05);
  } else if (i === 21) {                                              // die Stange fühlt sich leichter an
    kamera(800, 1150, 1.12 * P + .05 * k);
    const ph = t - 67.2, p = (1 - Math.cos(ph / 1.0 * Math.PI * 2)) / 2;
    druecken(t, { p, laune: 'grinsen', braue: 'hoch', rot: 0, muskel: .55, zu: blinzel(t, [68.0]) });
    feder(lerp(400, 560, seg(t, 67.8, 69.5)) + Math.sin(t * 3) * 80, lerp(200, 620, seg(t, 67.8, 69.5)), Math.sin(t * 3) * .5);
  } else if (i === 22) {                                              // wieder Gewicht drauf
    kamera(1200, 1080, 1.55 * P);
    const s1 = 1 - smr(seg(t, 69.8, 70.15)), s2 = 1 - smr(seg(t, 70.3, 70.65));
    hantelEnde(t, { scheiben: [{ farbe: '#e2483d' }, { farbe: '#3d8ee2' }, { farbe: '#f2c037', off: s1 * 500, hand: s1 > 0 && s1 < 1 }, { farbe: '#3dbb6a', off: s2 * 500 + (s1 > 0 ? 9999 : 0), hand: s2 > 0 && s2 < 1 }] });
    screen(); popText(t, 69.85, '+5 kg', 400, 500, 150, '#3dbb6a', -.06);
  } else if (i === 23) {                                              // Fortschritte wie am Anfang
    kamera(540, 860, 1.0 + .05 * k);
    diagramm(t, .8 + .2 * smr(seg(t, 71.54, 73.3)), { farben: false });
    screen(); kopfEcke(t, 'grinsen', 'hoch', -.5, -.5, { haende: { '-1': [-280, -640], '1': [280, -640] }, muskel: .8 });
    konfetti(t, 72.2);
  } else if (i === 24) {                                              // und das Beste
    kamera(800, 1120, 1.3 * P);
    gym(t);
    const f = figur({ x: 800, y: 1660, h: 200, atem, kleid: 'gym', laune: 'grinsen', braue: 'hoch', zwinker: t > 74.4 && t < 74.9 ? 1 : 0, blick: 0, blickY: 0,
      haende: { '-1': [-150, -280], '1': [230, -560] }, ohneHand: { '1': true } });
    const p = f.hand(1); beutel(p[0] + 40, p[1] - 160, .5, .1); ell(p[0], p[1], 27, 27, HAUT, 7);
    sterne(p[0] + 40, p[1] - 160, t, 5, 190);
  } else if (i === 25) {                                              // eine Portion – nur ein paar Cent
    screen();
    const gr = g.createRadialGradient(540, 800, 50, 540, 800, 1200); gr.addColorStop(0, '#fff3d6'); gr.addColorStop(1, '#f5b26b'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    strahlen(540, 760, t, 1500, 16, 'rgba(255,255,255,.3)', 'rgba(255,255,255,.05)');
    const s = auftauchen(t, 75.3, .4);
    g.save(); g.translate(540, 700); g.scale(s * 1.6, s * 1.6); g.rotate(-.12);
    linie([60, 20], [300, 80], 34); linie([60, 20], [300, 80], 20, '#f4f4f4');
    g.beginPath(); g.ellipse(-40, 0, 120, 70, 0, 0, Math.PI); fs('#f4f4f4', 8);
    g.beginPath(); g.ellipse(-40, 0, 120, 30, 0, 0, Math.PI * 2); fs('#fff', 6);
    g.beginPath(); g.moveTo(-160, 0); g.quadraticCurveTo(-40, -110, 80, 0); fs('#fbfbfb', 6);
    g.restore();
    for (let j = 0; j < 4; j++) {
      const t0 = 76.5 + j * .28, d = seg(t, t0, t0 + .35); if (t < t0) continue;
      const yy = lerp(-100, 1150 - j * 26, d * d) - (d >= 1 ? Math.abs(federn(t, t0 + .35, 30, 25, 12)) : 0);
      g.save(); g.translate(540 + (j % 2 ? 14 : -10), yy); ell(0, 0, 90, 30, '#c9853a', 7); ell(0, -8, 90, 28, '#e3a04f', 7); text('¢', 0, -8, 40, '#8a5420', OL, 0, 900, 'center', 'DejaVu Sans'); g.restore();
    }
  } else if (i === 26) {                                              // Rabatt im Shop
    screen(); g.fillStyle = '#dde1e8'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(540, 820); g.scale(P, P); g.translate(-540, -820);
    handy(540, 820, 580, 1000, 0, (w, h) => shopSeite(w, h, t, { pfeil: seg(t, 81.06, 81.5), knopfText: 'Zum Shop' }));
    if (t > 79.3) { const kk = auftauchen(t, 79.3, .3); g.save(); g.translate(800, 470); g.rotate(.25 + .3 * (1 - kk)); g.scale(kk * 1.3, kk * 1.3);
      g.beginPath(); for (let j = 0; j < 24; j++) { const a = j / 24 * Math.PI * 2, r = j % 2 ? 120 : 140; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); fs('#e2483d', 8);
      text('RABATT', 0, -18, 38, '#fff'); text('%', 0, 34, 64, '#ffe066', OL, 8); g.restore(); }
    g.restore();
    if (t > 81.06) konfetti(t, 81.06);
  } else {                                                            // Link im Video
    kamera(800, 1120, 1.2 * P);
    gym(t);
    const zeig = smr(seg(t, 83.4, 83.8));
    const f = figur({ x: 800, y: 1660, h: 200, atem, kleid: 'gym', laune: 'grinsen', braue: 'hoch', blick: lerp(0, -.6, zeig), blickY: lerp(0, .5, zeig), zu: blinzel(t, [84.6, 86.9]),
      haende: { '-1': [lerp(-150, -330, zeig), lerp(-280, -120, zeig)], '1': [230, -560 + Math.sin(t * 4) * 15] }, ohneHand: { '1': true } });
    const p = f.hand(1); beutel(p[0] + 40, p[1] - 160, .5, .1 + Math.sin(t * 4) * .03); ell(p[0], p[1], 27, 27, HAUT, 7);
    screen();
    if (t > 84.9) { // Pfeil nach unten links zum Produkt-Link
      const kk = auftauchen(t, 84.9), b = Math.sin(t * 7) * 18;
      g.save(); g.translate(260 - b * .6, 1560 + b); g.rotate(.6); g.scale(kk, kk);
      pfad([[-36, -150], [36, -150], [36, 10], [80, 10], [0, 110], [-80, 10], [-36, 10]]); fs('#ffe066', 9); g.restore();
    }
    if (t > 86.5) popText(t, 86.5, 'LINK IM VIDEO', 540, 1330, 100, '#ffb02e', -.03);
  }

  screen();
  if (flash) { g.fillStyle = `rgba(255,255,255,${flash})`; g.fillRect(0, 0, W, H); }
  const vg = g.createRadialGradient(540, 900, 520, 540, 960, 1300); vg.addColorStop(0, 'rgba(20,10,30,0)'); vg.addColorStop(1, 'rgba(20,10,30,.35)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  untertitel(t);
  rrect(40, 210, 150, 46, 12, 'rgba(0,0,0,.35)', 0); text('Werbung', 115, 234, 26, 'rgba(255,255,255,.9)', OL, 0, 700);
};

(async () => {
  const Z = await (await fetch('zeiten.json')).json();
  const alle = [];
  for (const z of Z) z.woerter.forEach((w, i) => alle.push({ s: w.s, e: w.e, txt: w.w.replace(/[,.?:!]/g, '').replace(/^-/, '').replace(/^100$/, '100 %'), ende: i === z.woerter.length - 1 ? z.ende : null }));
  // TikTok + Shop zusammen
  for (let i = 0; i < alle.length - 1; i++) if (alle[i].txt === 'TikTok' && alle[i + 1].txt === 'Shop') { alle[i].txt = 'TikTok Shop'; alle[i].e = alle[i + 1].e; alle.splice(i + 1, 1); }
  for (let i = 0; i < alle.length; i++) {
    let w = { ...alle[i] };
    while (i + 1 < alle.length && w.txt.length <= 4 && alle[i + 1].txt.length <= 6 && !w.ende && alle[i + 1].s - w.s < .45) { i++; w.txt += ' ' + alle[i].txt; w.e = alle[i].e; w.ende = alle[i].ende; }
    WORTE.push(w);
  }
  WORTE.forEach((w, i) => { const n = WORTE[i + 1]; w.bis = w.ende ? w.ende + .25 : n ? n.s - .03 : w.e + .3; if (n && w.bis > n.s - .03) w.bis = n.s - .03; });
  await document.fonts.load('900 104px Inter'); await document.fonts.load('700 26px Inter'); await document.fonts.load('500 30px Inter'); await document.fonts.load('800 20px Inter');
  window.ready = true;
})();
