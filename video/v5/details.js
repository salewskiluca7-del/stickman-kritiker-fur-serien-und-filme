// ================================================================ DETAILS (wird in traum.html eingefügt)
const glow = (hex, f = 2.2) => new THREE.MeshBasicMaterial({color: new THREE.Color(hex).multiplyScalar(f)});
const cyl = (r, h, mat, x, y, z, parent, seg = 16, r2) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, h, seg), typeof mat === 'string' ? M(mat) : mat);
  m.castShadow = m.receiveShadow = true; m.position.set(x, y, z); parent.add(m); return m;
};
const label = (w, h, draw, x, y, z, parent, rotY = 0, f = 1) => {
  const t = canvasTex(Math.round(w * 200), Math.round(h * 200), draw, false);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: t, color: new THREE.Color(1, 1, 1).multiplyScalar(f)}));
  m.position.set(x, y, z); m.rotation.y = rotY; parent.add(m); return m;
};
const pflanze = (x, y, z, parent, s = 1) => {
  cyl(.14 * s, .25 * s, '#c0704a', x, y + .125 * s, z, parent, 12, .17 * s);
  for (let i = 0; i < 7; i++) { const l = box(.08 * s, .35 * s, .2 * s, i % 2 ? '#3e8a52' : '#4fa864', x + (rnd() - .5) * .15 * s, y + .38 * s, z + (rnd() - .5) * .15 * s, parent);
    l.rotation.set((rnd() - .5) * .9, rnd() * 3, (rnd() - .5) * .9); }
};

// ---------------- Schlafzimmer
{
  const g = bed;
  for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) box(.15, 2.45, .1, i % 2 ? '#e39a8f' : '#d98a80', sx * (1.72 + i * .13), 1.78, -4.76 + (i % 2) * .07, g);
  box(4.8, .06, .06, '#8a6b52', 0, 3.02, -4.74, g);
  const bulbG = new THREE.SphereGeometry(.045, 8, 6), cols = ['#ffd27a', '#ff9ec7', '#9be3ff', '#c9ff9b'];
  for (let i = 0; i <= 30; i++) { const u = i / 30; const m = new THREE.Mesh(bulbG, glow(cols[i % 4], 2.6));
    m.position.set(-4.3 + u * 8.6, 3.0 - Math.pow(Math.sin(u * Math.PI * 4), 2) * .22, -4.84); g.add(m); }
  box(1.8, .6, .1, '#f4f4f0', 0, .55, -4.82, g); for (let i = 0; i < 9; i++) box(.06, .58, .14, '#e6e6e0', -.8 + i * .2, .55, -4.78, g); // Heizkörper
  // Bücherregal
  box(1.25, 1.6, .38, '#c9a27a', -2.75, .8, -4.62, g);
  for (let r = 0; r < 3; r++) { box(1.15, .05, .36, '#a5805a', -2.75, .28 + r * .5, -4.58, g);
    let x = -3.28; while (x < -2.25) { const w = .05 + rnd() * .07, h = .24 + rnd() * .16;
      const b = box(w, h, .26, ['#d64545', '#3a6fd8', '#f2c14e', '#5fbf77', '#8e5bd6', '#f28a3b', '#2b3a55'][Math.floor(rnd() * 7)], x + w / 2, .31 + r * .5 + h / 2, -4.52, g);
      if (rnd() < .15) b.rotation.z = .25; x += w + .012; } }
  pflanze(-2.5, 1.6, -4.6, g, .9);
  // Kommode mit Wecker 07:12
  box(1.2, .9, .5, '#efe4d2', 2.6, .45, -4.6, g);
  for (const y of [.25, .62]) { box(1.1, .3, .03, '#e6d8c0', 2.6, y, -4.34, g); box(.2, .04, .04, '#8a6b52', 2.6, y, -4.31, g); }
  box(.34, .2, .14, '#2a2a2e', 2.35, 1.0, -4.5, g);
  label(.28, .12, (c, W, H) => { c.fillStyle = '#100404'; c.fillRect(0, 0, W, H); c.fillStyle = '#ff3b2f'; c.font = `bold ${H * .8}px Inter`; c.textAlign = 'center'; c.fillText('07:12', W / 2, H * .82); }, 2.35, 1.0, -4.425, g, 0, 2.2);
  box(.3, .38, .05, '#8a6b52', 2.85, 1.09, -4.6, g); box(.24, .3, .02, '#9fd0e8', 2.85, 1.09, -4.57, g);
  // Deckenlampe
  box(.03, .5, .03, '#333', 0, 2.95, -1.4, g); cyl(.32, .28, M('#f3e3c0', {side: THREE.DoubleSide}), 0, 2.6, -1.4, g, 20, .12);
  const lb = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), glow('#ffe2b0', 2.4)); lb.position.set(0, 2.5, -1.4); g.add(lb);
  // Stuhl mit Pulli, Hausschuhe
  box(.6, .08, .6, '#c49a6c', 1.5, .5, -2.6, g); for (const [dx, dz] of [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]]) box(.06, .5, .06, '#8a6b52', 1.5 + dx, .25, -2.6 + dz, g);
  box(.6, .7, .06, '#c49a6c', 1.5, .9, -2.88, g); const pulli = decke(.62, .5, .08, stoff('#5fbf77', 2, 2), 2); pulli.position.set(1.5, .58, -2.55); g.add(pulli);
  box(.62, .55, .05, '#5fbf77', 1.5, .95, -2.84, g);
  for (const dx of [0, .22]) box(.16, .08, .34, '#ff9ec7', .6 + dx, .07, .2 + dx * .3, g);
  // Fensterblick: Sonne, Wolken, Dächer
  const sunD = new THREE.Mesh(new THREE.CircleGeometry(1.2, 24), glow('#fff1c2', 2.5)); sunD.position.set(2.5, 5, -13.9); g.add(sunD);
  for (let i = 0; i < 5; i++) box(2 + rnd() * 2, .5, .6, M('#ffffff', {emissive: '#fff5e0', emissiveIntensity: .5}), -5 + i * 2.6, 4 + rnd() * 2.5, -13.5, g);
  for (let i = 0; i < 6; i++) { const hx = -7 + i * 2.8; box(2.2, .8, 2, '#b8584a', hx, 1.2, -15.4, g); }
}

// ---------------- Küche
{
  const g = kit;
  for (let i = 0; i < 6; i++) { box(.78, .82, .04, '#dfe6ee', -3.3 + i * .82, .48, -3.98, g); box(.22, .04, .04, '#555', -3.3 + i * .82, .8, -3.95, g); }
  box(3.4, .8, .42, '#dfe6ee', -2.0, 2.45, -4.62, g);
  for (let i = 0; i < 4; i++) { box(.8, .74, .04, '#e9eef4', -3.27 + i * .85, 2.45, -4.39, g); box(.04, .2, .04, '#555', -2.95 + i * .85, 2.28, -4.36, g); }
  box(5, .85, .03, tiles('#f4f6f8', '#e2ecf4', 8, 3, 1, '#b9c6d0'), -1.2, 1.5, -4.86, g);
  // Herd mit Topf
  box(.75, .03, .6, '#1d1f24', -2.2, 1.09, -4.4, g);
  for (const [dx, dz] of [[-.18, -.14], [.18, -.14], [-.18, .14], [.18, .14]]) cyl(.1, .012, '#3a3d44', -2.2 + dx, 1.11, -4.4 + dz, g, 20);
  cyl(.17, .22, M('#b8bcc4', {metalness: .7, roughness: .3}), -2.38, 1.22, -4.54, g, 20); cyl(.18, .03, '#9aa0a8', -2.38, 1.34, -4.54, g, 20);
  cyl(.11, .24, '#d64545', -.55, 1.21, -4.45, g, 16, .08); box(.05, .1, .05, '#222', -.55, 1.38, -4.45, g); // Wasserkocher
  box(.35, .04, .25, '#c49a6c', .1, 1.1, -4.4, g); box(.22, .1, .12, '#e0a25a', .1, 1.16, -4.4, g); // Brett mit Brot
  for (let i = 0; i < 4; i++) cyl(.07, .16 + i * .02, ['#f2c14e', '#d64545', '#5fbf77', '#8e5bd6'][i], -3.4 + i * .2, 2.95, -4.6, g, 12);
  pflanze(.7, 1.1, -4.75, g, .8); pflanze(2.3, 1.1, -4.75, g, .7);
  label(.36, .36, (c, W, H) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 2, 0, 7); c.fill(); c.strokeStyle = '#333'; c.lineWidth = 5; c.stroke();
    c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2, H * .2); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W * .62, H * .62); c.stroke(); }, 1.5, 2.88, -4.88, g);
  for (let i = 0; i < 4; i++) box(.1, .1, .02, ['#ff6f61', '#5fe0d6', '#ffd25e', '#9b8cff'][i], -4.2 + (i % 2) * .25, 1.6 + i * .15, -3.74, g); // Magnete
  box(.25, .32, .02, '#fff', -3.95, 1.25, -3.74, g);
  // Hängelampe über dem Tisch
  box(.02, .9, .02, '#333', 0, 2.75, 0, g); cyl(.3, .25, M('#2b3a55', {side: THREE.DoubleSide}), 0, 2.2, 0, g, 20, .08);
  const kb = new THREE.Mesh(new THREE.SphereGeometry(.08, 12, 8), glow('#ffe2b0', 2.6)); kb.position.set(0, 2.1, 0); g.add(kb);
  // Tisch: Obstschale, Saft, Müsli
  cyl(.24, .1, '#f4f1ea', .35, 1.16, -.2, g, 20, .16);
  for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), M(['#ff6f61', '#ffd25e', '#5fbf77', '#ff9a4a', '#ff6f61'][i])); f.position.set(.3 + (i % 3) * .07, 1.24 + Math.floor(i / 3) * .06, -.22 + (i % 2) * .06); g.add(f); }
  cyl(.06, .18, M('#ffb347', {transparent: true, opacity: .85, roughness: .1}), -.75, 1.2, .5, g, 14);
  box(.22, .34, .1, '#f2c14e', -.75, 1.28, -.25, g); label(.18, .2, (c, W, H) => { c.fillStyle = '#f2c14e'; c.fillRect(0, 0, W, H); c.fillStyle = '#d64545'; c.font = `bold ${H * .22}px Inter`; c.fillText('MÜSLI', 4, H * .3); c.fillStyle = '#8a5a3c'; c.fillRect(W * .2, H * .45, W * .6, H * .4); }, -.75, 1.29, -.196, g);
  box(.04, .02, .2, '#c0c4cc', -.05, 1.12, .55, g); box(.04, .02, .2, '#c0c4cc', -.65, 1.12, .55, g);
  // Stuhl für den Mitbewohner
  box(.75, .75, .08, '#8a5a3c', 0, .95, -2.05, g); for (const dx of [-.33, .33]) box(.06, .9, .06, '#8a5a3c', dx, .45, -2.05, g);
  // Tür-Ecke: Jacke, Rucksack, Schuhe, Fußmatte
  box(.06, .06, .8, '#8a6b52', 4.4, 1.9, 1.3, g); for (const dz of [1.05, 1.55]) box(.12, .06, .06, '#555', 4.33, 1.86, dz, g);
  box(.15, .8, .55, '#2b3a55', 4.32, 1.45, 1.05, g); box(.22, .55, .45, '#d64545', 4.28, 1.25, 1.55, g);
  box(.7, .03, 1.1, '#6b5b4a', 3.9, .02, 2.5, g);
  for (let i = 0; i < 3; i++) box(.18, .12, .36, ['#2b2b2b', '#f4f4f4', '#3a6fd8'][i], 4.1, .07, 3.3 + i * .25, g);
  label(.4, .5, (c, W, H) => { c.fillStyle = '#e8d6b0'; c.fillRect(0, 0, W, H); c.fillStyle = '#7bb3d9'; c.fillRect(8, 8, W - 16, H * .55); c.fillStyle = '#5fbf77'; c.fillRect(8, H * .45, W - 16, H * .2); }, 4.38, 1.7, 3.4, g, -Math.PI / 2);
}

// ---------------- Straße
{
  const g = str;
  box(6.5, .1, 120, asphalt(2, 30), 1.75, .005, -20, g);                       // Hauptstraße
  for (let z = 18; z > -80; z -= 4) if (Math.abs(z + 12.5) > 4) box(.15, .02, 1.8, '#f4f4f4', 1.75, .07, z, g);
  box(.18, .16, 120, '#b8b2a6', -1.5, .06, -20, g); box(.18, .16, 120, '#b8b2a6', 5.0, .06, -20, g); // Bordsteine
  box(1.2, .12, 120, pavers(.6, 60), 5.7, 0, -20, g);
  // parkende Autos
  const carCols = ['#3a6fd8', '#f4f4f4', '#2b2b2b', '#5fbf77', '#f2c14e', '#8e5bd6'];
  [[2, 0], [-5, 1], [-24, 2], [-31, 3], [-40, 4], [6, 5]].forEach(([z, i]) => {
    const c = new THREE.Group(); c.position.set(i === 5 ? 4.2 : -.6, 0, z); c.rotation.y = Math.PI / 2; g.add(c);
    box(3.8, .9, 1.7, carCols[i], 0, .7, 0, c); box(2.1, .7, 1.6, carCols[i], -.1, 1.45, 0, c); box(2.0, .55, 1.62, '#9fd3ff', -.1, 1.5, 0, c);
    for (const [x, zz] of [[-1.2, -.82], [1.2, -.82], [-1.2, .82], [1.2, .82]]) box(.7, .7, .25, '#222', x, .35, zz, c);
    box(.05, .2, .3, glow('#fff8d0', 1.2), 1.92, .8, -.5, c); box(.05, .2, .3, glow('#fff8d0', 1.2), 1.92, .8, .5, c);
    box(.05, .15, .3, '#b0201a', -1.92, .85, -.55, c); box(.05, .15, .3, '#b0201a', -1.92, .85, .55, c);
  });
  // Laternen, Briefkasten, Schild, Mülleimer, Bushaltestelle
  for (let z = 10; z > -70; z -= 11) { box(.12, 4, .12, '#3a3d44', -4.6, 2, z, g); box(.8, .08, .1, '#3a3d44', -4.25, 4, z, g);
    box(.35, .15, .3, glow('#fff1c0', 1.6), -3.9, 3.92, z, g); }
  box(.45, .7, .35, '#f2c14e', -4.3, .75, -6.4, g); box(.12, .45, .12, '#555', -4.3, .2, -6.4, g); box(.3, .05, .02, '#222', -4.3, .9, -6.22, g);
  box(.08, 2.4, .08, '#9aa0a8', -4.7, 1.2, -9.4, g);
  label(.6, .6, (c, W, H) => { c.fillStyle = '#2f6fd6'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(W / 2, 10); c.lineTo(W - 10, H - 12); c.lineTo(10, H - 12); c.fill(); c.fillStyle = '#111'; c.fillRect(W * .44, H * .38, W * .12, H * .3); c.fillRect(W * .3, H * .72, W * .4, 5); }, -4.7, 2.3, -9.33, g, 0, 1);
  cyl(.25, .8, '#5f7f5f', -4.4, .45, -3.2, g, 12);
  const bs = new THREE.Group(); bs.position.set(-4.3, 0, -21); g.add(bs);
  box(.1, 2.5, .1, '#9aa0a8', -.4, 1.25, -1.2, bs); box(.1, 2.5, .1, '#9aa0a8', -.4, 1.25, 1.2, bs); box(1.2, .1, 2.7, '#dfe6ee', 0, 2.55, 0, bs);
  box(.04, 1.8, 2.4, M('#cfe8ff', {transparent: true, opacity: .3}), -.45, 1.3, 0, bs); box(.5, .08, 2, '#c49a6c', -.15, .55, 0, bs);
  // Bäume voller, Hecken
  for (let i = 0; i < 6; i++) { const z = 4 - i * 9; for (let k = 0; k < 4; k++) box(1.1 + rnd() * .6, 1 + rnd() * .5, 1.1 + rnd() * .6, k % 2 ? '#4fa864' : '#3e8a52', -5 + (rnd() - .5) * .9, 3.2 + rnd() * .9, z + (rnd() - .5) * .9, g); }
  for (let z = 14; z > -70; z -= 2.2) if (Math.abs(z + 12.5) > 5) box(.8, .8, 2, '#3e7a48', -6.6, .4, z, g);
  // Wolken + ferne Skyline
  for (let i = 0; i < 14; i++) { const c = new THREE.Group(); c.position.set(-50 + rnd() * 100, 22 + rnd() * 14, -50 - rnd() * 60); g.add(c);
    for (let k = 0; k < 4; k++) box(4 + rnd() * 5, 1.5 + rnd() * 1.5, 3 + rnd() * 3, M('#ffffff', {emissive: '#ffffff', emissiveIntensity: .35}), (k - 1.5) * 3, rnd(), rnd() * 2, c); }
  for (let i = 0; i < 26; i++) { const h = 15 + rnd() * 35; box(6 + rnd() * 5, h, 6, M('#a9b8cc'), -70 + i * 5.6, h / 2, -115 - rnd() * 10, g); }
  // mehr Fußgänger (beide Seiten)
  for (let i = 0; i < 8; i++) { const p = person({shirt: ['#d64545', '#3a6fd8', '#f2c14e', '#5fbf77', '#8e5bd6', '#f28a3b', '#ffffff', '#2b3a55'][i], hair: ['#3b2a20', '#1c1410', '#c9a25a', '#7a3a1a'][i % 4], skin: ['#f1c7a0', '#8d5a3b', '#e8b48a', '#c98e62', '#5e3b26'][i % 5]});
    const right = i % 2 === 1; p.position.set(right ? 5.7 : -3.3 + (i % 3) * .4, 0, -26 - i * 5.5); p.rotation.y = (i % 4 < 2) ? 0 : Math.PI; g.add(p); walkers.push(p); }
}

// ---------------- Krankenhaus
{
  const g = hos;
  for (const sx of [-1, 1]) { box(.06, .06, 2.4, '#c8ced4', sx * 1.18, 1.25, 2.6, g); box(.06, .06, 2.4, '#c8ced4', sx * 1.18, 1.05, 2.6, g);
    for (const z of [1.5, 3.7]) box(.06, .35, .06, '#c8ced4', sx * 1.18, 1.0, z, g); }
  box(2.25, .75, .12, '#f0f2f4', 0, .95, .06, g); box(1.2, .3, .03, '#1a1f24', 0, 1.1, -.005, g);
  for (let i = 0; i < 4; i++) box(.16, .16, .02, glow('#7dffb0', 1.8), -.36 + i * .24, 1.1, -.025, g);
  // Infusionsständer
  cyl(.025, 2.3, M('#c8ced4', {metalness: .6, roughness: .3}), 1.55, 1.15, 2.2, g, 10);
  for (let k = 0; k < 4; k++) { const leg = box(.5, .04, .05, '#c8ced4', 1.55, .03, 2.2, g); leg.rotation.y = k * Math.PI / 2; leg.position.x += Math.cos(k * Math.PI / 2) * .22; leg.position.z += Math.sin(k * Math.PI / 2) * .22; }
  box(.4, .03, .03, '#c8ced4', 1.55, 2.28, 2.2, g);
  box(.26, .36, .07, M('#e8f6ff', {transparent: true, opacity: .75, roughness: .1}), 1.4, 2.05, 2.2, g);
  label(.16, .12, (c, W, H) => { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#3a6fd8'; c.font = `bold ${H * .35}px Inter`; c.fillText('NaCl', 3, H * .45); c.fillText('0,9%', 3, H * .9); }, 1.4, 2.05, 2.24, g);
  cyl(.02, .12, '#e8f6ff', 1.4, 1.8, 2.2, g, 8);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(1.4, 1.74, 2.2), V(1.3, 1.2, 2.4), V(1.0, 1.3, 2.6), V(.65, 1.22, 2.65)]), 20, .012, 6), M('#f4f8fb', {transparent: true, opacity: .8}));
  g.add(tube);
  // Nachttisch mit Blumen + Becher
  box(.6, .8, .5, '#eef1f3', -2.3, .4, 3.0, g); box(.5, .04, .02, '#8a949c', -2.3, .6, 2.74, g);
  cyl(.08, .25, M('#cfe8ff', {transparent: true, opacity: .5}), -2.4, .93, 3.0, g, 12);
  for (let i = 0; i < 6; i++) { cyl(.01, .35, '#3e8a52', -2.4 + (rnd() - .5) * .1, 1.15, 3.0 + (rnd() - .5) * .1, g, 5); const b = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), M(['#ff6f91', '#ffd25e', '#ff9ec7'][i % 3])); b.position.set(-2.4 + (rnd() - .5) * .22, 1.33 + rnd() * .1, 3.0 + (rnd() - .5) * .2); g.add(b); }
  cyl(.04, .1, '#ffffff', -2.15, .85, 3.05, g, 10);
  // Waschbecken + Seife + Papierhandtücher (Spiegelwand rechts)
  box(.7, .15, .45, '#f6f8fa', 2.5, .9, -4.25, g); box(.05, .25, .05, '#c8ced4', 2.5, 1.08, -4.42, g); box(.05, .05, .15, '#c8ced4', 2.5, 1.18, -4.36, g);
  box(.35, .45, .15, '#e6eaee', 2.5, 1.65, -4.4, g); box(.12, .22, .1, '#9fd3ff', 3.0, 1.35, -4.42, g);
  // Uhr + Poster links neben dem Spiegel
  label(.4, .4, (c, W, H) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 3, 0, 7); c.fill(); c.strokeStyle = '#333'; c.lineWidth = 6; c.stroke();
    c.lineWidth = 7; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W * .7, H * .35); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W * .3, H * .7); c.stroke(); }, -1.4, 2.6, -4.38, g);
  label(.6, .8, (c, W, H) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); c.fillStyle = '#2f9e8f'; c.fillRect(0, 0, W, H * .22);
    c.fillStyle = '#fff'; c.font = `bold ${H * .09}px Inter`; c.fillText('HYGIENE', 10, H * .14); c.fillStyle = '#9fd3ff'; c.fillRect(W * .2, H * .3, W * .6, H * .35); c.fillStyle = '#555'; for (let i = 0; i < 4; i++) c.fillRect(12, H * (.72 + i * .06), W - 24 - i * 18, 5); }, -2.4, 1.7, -4.38, g);
  // Wand-Rammschutz, Deckenschiene + Vorhang
  box(8, .12, .05, '#b9c9cf', 0, .9, -4.37, g); box(.05, .12, 9, '#b9c9cf', 3.88, .9, 0, g);
  box(.04, .04, 4.6, '#c8ced4', -1.6, 3.1, 1.9, g);
  for (let i = 0; i < 7; i++) box(.1, 2.6, .22, i % 2 ? '#bfe3d8' : '#aed6c9', -1.6 + (i % 2) * .06, 1.75, .1 + i * .18, g);
  // Leuchten heller (Schein)
  for (const m of hos.children) if (m.material && m.material.isMeshBasicMaterial && m.material.color && m.material.color.getHexString() === 'cfd8dc') m.material.color.setRGB(1.6, 1.65, 1.7);
  // Flur hinter der Tür mit Pflegekraft
  const fl = new THREE.Group(); fl.position.set(4.1, 0, 0); g.add(fl);
  box(4, .2, 14, tiles('#cdd6d9', '#bfc9cd', 6, 3, 10, '#aab4b8'), 2, -.1, -2, fl); box(4, .2, 14, '#f2f4f4', 2, 3.3, -2, fl); box(.2, 3.2, 14, '#d8e6e2', 4, 1.6, -2, fl);
  for (let z = 3; z > -9; z -= 3) box(1, .06, .5, glow('#ffffff', 1.5), 2, 3.18, z, fl);
  box(.06, .06, 14, '#c8ced4', 3.85, 1.0, -2, fl);
  const nurse = person({skin: '#e8b48a', shirt: '#7bc9c9', pants: '#7bc9c9', hair: '#c9a25a', shoes: '#f4f4f4'});
  nurse.position.set(2.4, 0, 4); fl.add(nurse); window.__nurse = nurse;
}

// ---------------- Fremde Stadt: leuchtende Fenster + Flugobjekte
{
  const winTex = canvasTex(64, 128, (c, W, H) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    for (let y = 4; y < H; y += 10) for (let x = 4; x < W; x += 10) if (rnd() < .5) { c.fillStyle = ['#9ffff0', '#ffd27a', '#ff9ee8'][Math.floor(rnd() * 3)]; c.fillRect(x, y, 5, 6); } });
  for (const m of alien.children) if (m.isMesh && m.material.emissive && m.geometry.parameters && m.geometry.parameters.height > 5) {
    m.material = m.material.clone(); m.material.emissiveMap = winTex; m.material.emissive = new THREE.Color('#ffffff'); m.material.emissiveIntensity = 1.6;
    m.material.color.multiplyScalar(.6); }
  window.__flyers = [];
  for (let i = 0; i < 8; i++) { const f = new THREE.Group(); alien.add(f); box(2.4, .5, 1.2, '#dfe6ee', 0, 0, 0, f); box(.3, .2, 1.3, glow(i % 2 ? '#ff7ad9' : '#5fe0d6', 2.5), -1.25, 0, 0, f);
    f.userData = {y: 12 + rnd() * 20, x: -40 - rnd() * 60, sp: 6 + rnd() * 8, ph: rnd() * 100}; window.__flyers.push(f); }
}
