// Grundbausteine im 2D-Strichmännchen-Stil: Helfer, Figur, Gym, Kreatin-Beutel, Requisiten
const C = document.getElementById("c"); let g = C.getContext("2d");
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

// Handy (Bildschirm wird per Callback gezeichnet)
function handy(x, y, w, h, rot, inhalt) {
  g.save(); g.translate(x, y); g.rotate(rot);
  rrect(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36, 60, '#1f2230', 8);
  g.save(); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 44); g.clip(); g.translate(-w / 2, -h / 2); inhalt(w, h); g.restore();
  rrect(-60, -h / 2 + 10, 120, 30, 15, '#1f2230', 0);
  g.restore();
}
