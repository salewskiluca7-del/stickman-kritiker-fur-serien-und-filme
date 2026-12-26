// 2D-Cartoon-Figuren (eigene Designs): auf Canvas gezeichnet, als Billboard in die 3D-Welt gesetzt.
export const OL = '#1b1720';
const K = 1.5;                       // Zeichen-Auflösung (Canvas = 512K x 1024K)
export const CW = 640 * K, CH = 1024 * K;

function rot(p, c, a) { const s = Math.sin(a), co = Math.cos(a), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * co - y * s, c[1] + x * s + y * co]; }
function ln(g, pts, w, col = OL) { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function el(g, x, y, rx, ry, fill, lw = 7, r = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), r, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.stroke(); } }
function fs(g, fill, lw = 8) { if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }

// Brot in der Hand / im Flug
export function laib(g, x, y, s = 1, r = 0) {
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s);
  el(g, 0, 0, 62, 34, '#c98a3e', 7);
  g.beginPath(); g.ellipse(-8, -10, 44, 16, 0, Math.PI * 1.05, Math.PI * 1.95); g.lineWidth = 9; g.strokeStyle = 'rgba(255,230,170,.55)'; g.stroke();
  for (let i = -1; i <= 1; i++) ln(g, [[i * 24 - 10, -18], [i * 24 + 10, 12]], 6, '#7a4a1c');
  g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(-40 + i * 10, -14 + Math.sin(i * 7) * 8, 2.5, 0, 7); g.fill(); }
  g.restore();
}

function korb(g, x, y) {
  g.save(); g.translate(x, y);
  g.beginPath(); g.moveTo(-60, -10); g.quadraticCurveTo(0, -120, 60, -10); g.lineWidth = 9; g.strokeStyle = OL; g.stroke();
  g.lineWidth = 5; g.strokeStyle = '#a8793a'; g.stroke();
  g.beginPath(); g.moveTo(-66, -12); g.lineTo(66, -12); g.lineTo(50, 52); g.lineTo(-50, 52); g.closePath(); fs(g, '#c99a52', 8);
  g.save(); g.clip(); g.strokeStyle = '#8f6430'; g.lineWidth = 4; for (let i = -70; i < 70; i += 16) { g.beginPath(); g.moveTo(i, -12); g.lineTo(i + 8, 52); g.stroke(); } for (let j = 4; j < 52; j += 14) { g.beginPath(); g.moveTo(-70, j); g.lineTo(70, j); g.stroke(); } g.restore();
  g.restore();
}

function arm(g, S, a1, a2, col, item, t, back) {
  const E = [S[0] + Math.sin(a1) * 118, S[1] + Math.cos(a1) * 118];
  const H = [E[0] + Math.sin(a1 + a2) * 112, E[1] + Math.cos(a1 + a2) * 112];
  g.beginPath(); g.moveTo(...S); g.quadraticCurveTo(E[0] * 1.15 - (S[0] + H[0]) * .075, E[1] * 1.15 - (S[1] + H[1]) * .075, ...H);
  g.lineWidth = 15; g.strokeStyle = back ? '#2c2734' : OL; g.lineCap = 'round'; g.stroke();
  // Ärmel
  const sl = [S[0] + Math.sin(a1) * 44, S[1] + Math.cos(a1) * 44];
  ln(g, [S, sl], 40, OL); ln(g, [S, sl], 28, col);
  if (item === 'loaf') laib(g, H[0] + 10, H[1] - 6, .8, a1 * .3);
  if (item === 'basket') korb(g, H[0], H[1] + 30);
  el(g, H[0], H[1], 20, 19, back ? '#d9d4ca' : '#f6f3ec', 6);
  if (item === 'thumb') { g.beginPath(); g.ellipse(H[0] + 4, H[1] - 26, 8, 16, .2, 0, 7); fs(g, '#f6f3ec', 5); }
  return H;
}

// o: {typ:'baecker'|'bauer', flip, back, bob, lean, tilt, look:[x,y], blink, halb, mund:{art,auf,smile}, brauen, armV:[a1,a2], armH:[a1,a2], item, walk, phase, sitz, schweiss, traenen, t}
export function figur(g, o) {
  const t = o.t || 0;
  g.save(); g.scale(K, K);
  if (o.flip) { g.translate(640, 0); g.scale(-1, 1); }
  g.translate(64, 0); g.translate(256, 1000); g.scale(.86, .86); g.translate(-256, -1000);
  const baecker = o.typ === 'baecker';
  const hemd = baecker ? '#efe2c8' : (o.farbe || '#6f8f3e');
  const sitz = !!o.sitz;
  const hip = [256, (sitz ? 770 : 645) + (o.bob || 0)];
  const lean = o.lean || 0;

  // Beine
  if (!sitz) {
    for (const i of [1, 0]) {
      const ph = (o.phase || 0) + i * Math.PI, w = o.walk || 0;
      const sw = Math.sin(ph) * .42 * w, lift = Math.max(0, Math.cos(ph)) * .55 * w;
      const hp2 = [hip[0] + (i ? 14 : -14), hip[1]];
      const knee = [hp2[0] + Math.sin(sw + lift * .5) * 165, hp2[1] + Math.cos(sw + lift * .5) * 165];
      const foot = [knee[0] + Math.sin(sw - lift * .6) * 170, knee[1] + Math.cos(sw - lift * .6) * 170];
      ln(g, [hp2, knee, foot], 15, i ? OL : '#2c2734');
      g.beginPath(); g.ellipse(foot[0] + 18, foot[1] + 4, 34, 17, 0, 0, 7); fs(g, baecker ? '#4a3426' : '#6b4a2b', 7);
    }
  } else {
    for (const i of [1, 0]) {
      const k = [hip[0] + 150, hip[1] - 10 + i * 12], f = [k[0] + 70 + Math.sin(t * 20 + i) * 10, k[1] + 120];
      ln(g, [[hip[0], hip[1] + i * 10], k, f], 15, i ? OL : '#2c2734');
      g.beginPath(); g.ellipse(f[0] + 18, f[1] + 2, 34, 17, 0, 0, 7); fs(g, '#4a3426', 7);
    }
  }

  g.save(); g.translate(hip[0], hip[1]); g.rotate(lean); g.translate(-hip[0], -hip[1]);
  const neck = [256, hip[1] - 245];
  const shV = [neck[0] + 26, neck[1] + 36], shH = [neck[0] - 26, neck[1] + 36];
  // hinterer Arm
  if (o.armH) arm(g, shH, o.armH[0], o.armH[1], hemd, o.itemH, t, true);

  // Rumpf (Bohne)
  g.beginPath();
  g.moveTo(neck[0] - 62, neck[1] + 20);
  g.bezierCurveTo(neck[0] - 70, neck[1] + 120, hip[0] - 92, hip[1] - 60, hip[0] - 78, hip[1] + 8);
  g.quadraticCurveTo(hip[0], hip[1] + 34, hip[0] + 82, hip[1] + 8);
  g.bezierCurveTo(hip[0] + 96, hip[1] - 60, neck[0] + 74, neck[1] + 120, neck[0] + 62, neck[1] + 20);
  g.quadraticCurveTo(neck[0], neck[1] - 6, neck[0] - 62, neck[1] + 20);
  fs(g, hemd, 9);
  g.save(); g.clip();
  // Schattierung
  const sg = g.createLinearGradient(neck[0] - 90, 0, neck[0] + 90, 0); sg.addColorStop(0, 'rgba(40,20,30,.22)'); sg.addColorStop(.5, 'rgba(0,0,0,0)'); g.fillStyle = sg; g.fillRect(0, 0, 512, 1024);
  if (baecker) {
    if (!o.back) {
      g.beginPath(); g.moveTo(neck[0] - 40, neck[1] + 60); g.lineTo(neck[0] + 50, neck[1] + 60); g.lineTo(hip[0] + 90, hip[1] + 40); g.lineTo(hip[0] - 80, hip[1] + 40); g.closePath(); fs(g, '#fbfaf3', 7);
      g.fillStyle = 'rgba(200,190,170,.5)'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(neck[0] - 30 + (i * 37) % 110, neck[1] + 100 + (i * 53) % 150, 3 + i % 3, 0, 7); g.fill(); }
      ln(g, [[neck[0] - 72, neck[1] + 140], [neck[0] + 80, neck[1] + 140]], 6, '#b9a98a');
      g.beginPath(); g.rect(neck[0] - 10, neck[1] + 150, 50, 34); fs(g, '#f1ede2', 5);
    }
    g.beginPath(); g.moveTo(neck[0] - 34, neck[1] + 8); g.lineTo(neck[0] + 36, neck[1] + 8); g.lineTo(neck[0] + 6, neck[1] + 56); g.closePath(); fs(g, '#c2412f', 6);
  } else {
    ln(g, [[hip[0] - 90, hip[1] - 60], [hip[0] + 96, hip[1] - 66]], 16, OL); ln(g, [[hip[0] - 90, hip[1] - 60], [hip[0] + 96, hip[1] - 66]], 9, '#d4b064');
    g.beginPath(); g.rect(neck[0] - 46, neck[1] + 110, 40, 38); fs(g, '#8a6a3c', 5);
    ln(g, [[neck[0] - 46, neck[1] + 116], [neck[0] - 8, neck[1] + 118]], 2.5, '#f4e6c0');
    ln(g, [[neck[0], neck[1] + 10], [neck[0] + 10, neck[1] + 90]], 5, 'rgba(30,40,20,.5)');
  }
  g.restore();

  // Kopf
  const tilt = o.tilt || 0;
  const hc = [256, neck[1] - 138];
  g.save(); g.translate(neck[0], neck[1]); g.rotate(tilt); g.translate(-neck[0], -neck[1]);
  const R = 152;
  // Hut hinten (Bauer: Krempe hinter dem Kopf)
  if (!baecker && !o.back) { g.beginPath(); g.ellipse(hc[0] + 6, hc[1] - 96, 218, 50, -.06, Math.PI, Math.PI * 2); fs(g, '#e0bd62', 8); }
  el(g, hc[0], hc[1], R, R * .93, '#fbfaf6', 10);
  g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R, R * .93, 0, 0, 7); g.clip();
  const hg = g.createRadialGradient(hc[0] + 40, hc[1] - 60, 30, hc[0], hc[1], R * 1.1); hg.addColorStop(0, 'rgba(255,255,255,0)'); hg.addColorStop(.75, 'rgba(0,0,0,0)'); hg.addColorStop(1, 'rgba(120,90,80,.28)');
  g.fillStyle = hg; g.fillRect(0, 0, 512, 1024);
  g.restore();

  if (o.back) {
    if (!baecker) {
      g.save(); g.beginPath(); g.ellipse(hc[0], hc[1], R - 4, R * .93 - 4, 0, 0, 7); g.clip();
      g.beginPath(); g.ellipse(hc[0], hc[1] + 40, R + 10, 120, 0, Math.PI, 0, true); g.fillStyle = '#7a4c2a'; g.fill(); g.restore();
      for (let i = -4; i <= 4; i++) ln(g, [[hc[0] + i * 30, hc[1] + 110], [hc[0] + i * 30 + 6, hc[1] + 136 - Math.abs(i) * 6]], 7, '#7a4c2a');
      el(g, hc[0], hc[1] + 40, R + 6, R * .93 - 4 + 0.01, null, 10);
      // Strohhut von hinten
      g.beginPath(); g.ellipse(hc[0], hc[1] - 80, 222, 58, 0, 0, 7); fs(g, '#e0bd62', 8);
      g.beginPath(); g.moveTo(hc[0] - 118, hc[1] - 86); g.bezierCurveTo(hc[0] - 120, hc[1] - 230, hc[0] + 120, hc[1] - 230, hc[0] + 118, hc[1] - 86); g.closePath(); fs(g, '#ecca70', 8);
      ln(g, [[hc[0] - 118, hc[1] - 96], [hc[0] + 118, hc[1] - 96]], 14, '#8c3b2c');
      g.strokeStyle = 'rgba(140,100,40,.6)'; g.lineWidth = 3; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse(hc[0], hc[1] - 80, 130 + i * 8, 26 + i * 2.6, 0, .2, 1.1); g.stroke(); }
    } else {
      g.beginPath(); g.ellipse(hc[0], hc[1] - 130, 110, 40, 0, 0, 7); fs(g, '#fbfbf8', 8);
    }
  } else {
    const lk = o.look || [0, 0];
    const fx = hc[0] + 42 + lk[0] * 16, fy = hc[1] + 14 + lk[1] * 12;
    // Wangen
    g.fillStyle = 'rgba(240,120,120,.28)'; g.beginPath(); g.ellipse(fx - 66, fy + 52, 26, 15, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(fx + 74, fy + 50, 18, 13, 0, 0, 7); g.fill();
    if (!baecker) { g.fillStyle = '#b77a4a'; for (const [dx, dy] of [[-76, 40], [-62, 50], [-70, 58], [70, 42], [80, 52]]) { g.beginPath(); g.arc(fx + dx, fy + dy, 3.2, 0, 7); g.fill(); } }
    else { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(fx - 92, fy - 10, 18, 9, .4, 0, 7); g.fill(); }
    // Augen
    const bl = Math.min(1, o.blink || 0), halb = o.halb || 0;
    for (const [ex, s] of [[fx - 40, 1], [fx + 40, .88]]) {
      const ry = 33 * s, rx = 26 * s;
      el(g, ex, fy - 18, rx, ry, '#ffffff', 6);
      g.save(); g.beginPath(); g.ellipse(ex, fy - 18, rx, ry, 0, 0, 7); g.clip();
      el(g, ex + 6 + lk[0] * 9, fy - 14 + lk[1] * 10, 13 * s, 15 * s, OL, 0);
      el(g, ex + 10 + lk[0] * 9, fy - 20 + lk[1] * 10, 4.5, 4.5, '#fff', 0);
      const lid = Math.max(bl, halb);
      if (lid > 0) { g.fillStyle = '#efe9df'; g.fillRect(ex - 40, fy - 18 - ry - 2, 80, (ry * 2 + 4) * lid); }
      g.restore();
      if (lid > 0.02) ln(g, [[ex - rx, fy - 18 - ry + (ry * 2) * lid], [ex + rx, fy - 18 - ry + (ry * 2) * lid]], 6);
      el(g, ex, fy - 18, rx, ry, null, 6);
    }
    // Brauen: + = besorgt (innen hoch), - = wütend
    const br = o.brauen || 0, bh = o.brauenHoch || 0;
    ln(g, [[fx - 70, fy - 66 - bh + br * 4], [fx - 16, fy - 66 - bh - br * 16]], baecker ? 13 : 9, baecker ? '#4a3020' : OL);
    ln(g, [[fx + 18, fy - 64 - bh - br * 16], [fx + 64, fy - 62 - bh + br * 4]], baecker ? 13 : 9, baecker ? '#4a3020' : OL);
    // Nase
    g.beginPath(); g.moveTo(fx + 4, fy + 16); g.quadraticCurveTo(fx + 30, fy + 26, fx + 8, fy + 40); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
    // Mund
    const m = o.mund || { art: 'smile', auf: 0, smile: .5 };
    const mx = fx + 6, my = fy + 76;
    g.save();
    if (m.art === 'o') { el(g, mx, my, 16 + m.auf * 6, 18 + m.auf * 18, '#5a1e24', 6); }
    else if (m.art === 'grimasse') {
      g.beginPath(); g.roundRect(mx - 50, my - 22, 100, 44, 14); fs(g, '#fffef8', 7);
      for (let i = -2; i <= 2; i++) ln(g, [[mx + i * 18, my - 22], [mx + i * 18, my + 22]], 4);
      ln(g, [[mx - 50, my], [mx + 50, my]], 4);
    } else if (m.art === 'heulen') {
      g.beginPath(); g.moveTo(mx - 46, my - 12); g.quadraticCurveTo(mx, my - 30, mx + 46, my - 12); g.quadraticCurveTo(mx + 34, my + 56 * m.auf + 10, mx, my + 60 * m.auf + 12); g.quadraticCurveTo(mx - 34, my + 56 * m.auf + 10, mx - 46, my - 12); fs(g, '#5a1e24', 7);
      g.save(); g.clip(); g.fillStyle = '#fff'; g.fillRect(mx - 50, my - 30, 100, 26); g.fillStyle = '#e0626e'; g.beginPath(); g.ellipse(mx, my + 60 * m.auf + 4, 26, 18, 0, 0, 7); g.fill(); g.restore();
      g.beginPath(); g.moveTo(mx - 46, my - 12); g.quadraticCurveTo(mx, my - 30, mx + 46, my - 12); g.quadraticCurveTo(mx + 34, my + 56 * m.auf + 10, mx, my + 60 * m.auf + 12); g.quadraticCurveTo(mx - 34, my + 56 * m.auf + 10, mx - 46, my - 12); fs(g, null, 7);
    } else {
      const s = m.smile ?? .5, w = 44, a = m.auf || 0;
      g.beginPath(); g.moveTo(mx - w, my - s * 14); g.quadraticCurveTo(mx, my + s * 30, mx + w, my - s * 14);
      if (a > .05) { g.quadraticCurveTo(mx, my + s * 30 + a * 50, mx - w, my - s * 14); fs(g, '#5a1e24', 7); g.save(); g.clip(); g.fillStyle = '#e0626e'; g.beginPath(); g.ellipse(mx, my + s * 30 + a * 40, 24, 14, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(mx - w, my - s * 14 - 4, w * 2, 14 + s * 8); g.restore(); g.beginPath(); g.moveTo(mx - w, my - s * 14); g.quadraticCurveTo(mx, my + s * 30, mx + w, my - s * 14); g.quadraticCurveTo(mx, my + s * 30 + a * 50, mx - w, my - s * 14); fs(g, null, 7); }
      else { g.lineWidth = 7; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); }
    }
    g.restore();
    if (baecker) {
      // Schnurrbart
      const mz = (o.mund && o.mund.art === 'heulen') ? -10 : 0;
      for (const sx of [-1, 1]) {
        g.beginPath(); g.moveTo(fx + 8, fy + 44 + mz);
        g.bezierCurveTo(fx + 8 + sx * 30, fy + 28 + mz, fx + 8 + sx * 70, fy + 40 + mz, fx + 8 + sx * 82, fy + 66 + mz);
        g.bezierCurveTo(fx + 8 + sx * 60, fy + 58 + mz, fx + 8 + sx * 40, fy + 70 + mz, fx + 8, fy + 56 + mz);
        fs(g, '#6a4026', 6);
      }
    }
    // Schweiß
    if (o.schweiss > 0) {
      for (let i = 0; i < 3; i++) {
        const ph = (t * 1.4 + i / 3) % 1, a = o.schweiss * Math.sin(ph * Math.PI);
        if (a < .05) continue;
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
  }
  // Kopfbedeckung vorne
  if (!o.back) {
    if (baecker) {
      // Bäckermütze
      g.beginPath(); g.rect(hc[0] - 112, hc[1] - 150, 220, 52); fs(g, '#f6f5ef', 8);
      g.beginPath();
      g.moveTo(hc[0] - 112, hc[1] - 148);
      g.bezierCurveTo(hc[0] - 190, hc[1] - 210, hc[0] - 160, hc[1] - 330, hc[0] - 70, hc[1] - 300);
      g.bezierCurveTo(hc[0] - 50, hc[1] - 380, hc[0] + 60, hc[1] - 380, hc[0] + 80, hc[1] - 300);
      g.bezierCurveTo(hc[0] + 170, hc[1] - 330, hc[0] + 190, hc[1] - 210, hc[0] + 108, hc[1] - 148);
      g.closePath(); fs(g, '#fdfdfa', 8);
      ln(g, [[hc[0] - 40, hc[1] - 160], [hc[0] - 56, hc[1] - 270]], 4, 'rgba(120,110,100,.45)');
      ln(g, [[hc[0] + 40, hc[1] - 160], [hc[0] + 48, hc[1] - 266]], 4, 'rgba(120,110,100,.45)');
    } else {
      g.beginPath(); g.moveTo(hc[0] - 120, hc[1] - 92); g.bezierCurveTo(hc[0] - 118, hc[1] - 236, hc[0] + 126, hc[1] - 236, hc[0] + 124, hc[1] - 92); g.closePath(); fs(g, '#ecca70', 8);
      ln(g, [[hc[0] - 120, hc[1] - 102], [hc[0] + 124, hc[1] - 102]], 15, '#8c3b2c');
      g.beginPath(); g.ellipse(hc[0] + 6, hc[1] - 92, 218, 50, -.06, 0, Math.PI); fs(g, '#e9c769', 8);
      g.strokeStyle = 'rgba(140,100,40,.55)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(hc[0] + 6, hc[1] - 92, 150 + i * 12, 30 + i * 3.5, -.06, .3, 2.8); g.stroke(); }
      for (let i = -3; i <= 3; i++) ln(g, [[hc[0] - 140 + i * 6, hc[1] - 70], [hc[0] - 150 + i * 5, hc[1] - 40]], 6, '#7a4c2a');
    }
  }
  g.restore(); // Kopf
  // vorderer Arm
  if (o.armV) arm(g, shV, o.armV[0], o.armV[1], hemd, o.itemV, t, false);
  g.restore(); // lean
  g.restore();
}
