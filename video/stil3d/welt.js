// Stilisierte 3D-Welt: mittelalterliche Marktgasse zur goldenen Stunde (eigene Gestaltung)
import * as THREE from 'three';

let seed = 7;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const R = (a, b) => a + rnd() * (b - a);
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rx = 1, ry = 1, srgb = true) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function noise(g, w, h, n, a) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${a * rnd()})`; g.fillRect(rnd() * w, rnd() * h, R(1, 4), R(1, 4)); } }

// Kopfsteinpflaster (Farbe + Bump)
export function pflaster() {
  const S = 1024, c = cv(S, S), b = cv(S, S), g = c.getContext('2d'), h = b.getContext('2d');
  g.fillStyle = '#3d342c'; g.fillRect(0, 0, S, S); h.fillStyle = '#000'; h.fillRect(0, 0, S, S);
  const rows = 14, rh = S / rows;
  for (let r = 0; r < rows; r++) {
    let x = -R(0, 60);
    while (x < S) {
      const w = R(56, 100), y = r * rh;
      for (const ox of [0, -S, S]) {
        const X = x + ox + 5, Y = y + R(3, 7), W = w - 10, H = rh - R(8, 13);
        const l = R(38, 62), sat = R(6, 16), hue = R(22, 40);
        g.beginPath(); g.roundRect(X, Y, W, H, 18); g.fillStyle = `hsl(${hue},${sat}%,${l}%)`; g.fill();
        const gr = g.createRadialGradient(X + W * .35, Y + H * .3, 4, X + W / 2, Y + H / 2, W * .7); gr.addColorStop(0, 'rgba(255,240,210,.35)'); gr.addColorStop(1, 'rgba(0,0,0,.3)'); g.fillStyle = gr; g.fill();
        if (rnd() < .3) { g.fillStyle = 'rgba(70,90,40,.35)'; g.beginPath(); g.ellipse(X + R(0, W), Y + H, R(6, 16), R(3, 6), 0, 0, 7); g.fill(); }
        h.beginPath(); h.roundRect(X, Y, W, H, 18); const hb = h.createRadialGradient(X + W / 2, Y + H / 2, 2, X + W / 2, Y + H / 2, W * .62); hb.addColorStop(0, '#fff'); hb.addColorStop(1, '#555'); h.fillStyle = hb; h.fill();
      }
      x += w;
    }
  }
  noise(g, S, S, 9000, .12);
  // Stroh & Mehl
  for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(${R(200, 240)},${R(170, 200)},90,.8)`; g.lineWidth = 2; const x = rnd() * S, y = rnd() * S, a = rnd() * 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 18, y + Math.sin(a) * 18); g.stroke(); }
  return { map: tex(c, 3, 48), bump: tex(b, 3, 48, false) };
}

function steinTex() {
  const c = cv(512, 512), g = c.getContext('2d'); g.fillStyle = '#6d6356'; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 8; r++) { let x = -R(0, 80); while (x < 512) { const w = R(70, 130); g.beginPath(); g.roundRect(x + 3, r * 64 + 3, w - 6, 58, 8); g.fillStyle = `hsl(${R(28, 40)},${R(10, 20)}%,${R(52, 68)}%)`; g.fill(); x += w; } }
  noise(g, 512, 512, 6000, .15); return c;
}
function holzTex(col = [118, 78, 46]) {
  const c = cv(256, 256), g = c.getContext('2d');
  for (let i = 0; i < 8; i++) { const k = R(.8, 1.15); g.fillStyle = `rgb(${col[0] * k | 0},${col[1] * k | 0},${col[2] * k | 0})`; g.fillRect(i * 32, 0, 32, 256); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(i * 32, 0, 2, 256); }
  for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(40,20,10,${R(.05, .2)})`; g.lineWidth = 1; const x = rnd() * 256; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + R(-6, 6), 80, x + R(-6, 6), 170, x, 256); g.stroke(); }
  return c;
}
function dachTex() {
  const c = cv(512, 512), g = c.getContext('2d'); g.fillStyle = '#5a2a1c'; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 16; r++) for (let i = -1; i < 17; i++) {
    const x = i * 32 + (r % 2) * 16, y = r * 32; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 26); g.quadraticCurveTo(x + 16, y + 38, x + 32, y + 26); g.lineTo(x + 32, y);
    g.fillStyle = `hsl(${R(8, 20)},${R(45, 60)}%,${R(32, 46)}%)`; g.fill(); g.strokeStyle = 'rgba(30,10,5,.6)'; g.lineWidth = 2; g.stroke();
  }
  noise(g, 512, 512, 4000, .15); return c;
}
// Fachwerk-Fassade mit Fenstern (Farbe + Leuchten)
function fachwerk(w, h, putz) {
  const S = 128, c = cv(w * S, h * S), e = cv(w * S, h * S), g = c.getContext('2d'), q = e.getContext('2d');
  g.fillStyle = putz; g.fillRect(0, 0, c.width, c.height); noise(g, c.width, c.height, 5000, .08);
  q.fillStyle = '#000'; q.fillRect(0, 0, c.width, c.height);
  const B = '#3b2618', bw = 18;
  const bal = (x0, y0, x1, y1) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineWidth = bw; g.strokeStyle = B; g.lineCap = 'square'; g.stroke(); };
  bal(0, bw / 2, c.width, bw / 2); bal(0, c.height - bw / 2, c.width, c.height - bw / 2); bal(0, c.height * .5, c.width, c.height * .5);
  const n = Math.max(2, Math.round(w / 1.4));
  for (let i = 0; i <= n; i++) bal(i * c.width / n, 0, i * c.width / n, c.height);
  for (let i = 0; i < n; i++) {
    const x0 = i * c.width / n, x1 = (i + 1) * c.width / n, cx = (x0 + x1) / 2;
    if (i % 2 === 0) { bal(x0, c.height * .5, x1, c.height); } else {
      const fw = (x1 - x0) * .52, fh = c.height * .3, fx = cx - fw / 2, fy = c.height * .1;
      const lit = rnd() < .6;
      g.fillStyle = lit ? '#ffcf7a' : '#2a2a3a'; g.fillRect(fx, fy, fw, fh);
      if (lit) { const gr = q.createRadialGradient(cx, fy + fh / 2, 4, cx, fy + fh / 2, fw * .7); gr.addColorStop(0, '#ffb24a'); gr.addColorStop(1, '#6a3a10'); q.fillStyle = gr; q.fillRect(fx, fy, fw, fh); }
      g.strokeStyle = B; g.lineWidth = 8; g.strokeRect(fx, fy, fw, fh); g.beginPath(); g.moveTo(cx, fy); g.lineTo(cx, fy + fh); g.moveTo(fx, fy + fh / 2); g.lineTo(fx + fw, fy + fh / 2); g.lineWidth = 5; g.stroke();
      q.strokeStyle = '#000'; q.lineWidth = 8; q.beginPath(); q.moveTo(cx, fy); q.lineTo(cx, fy + fh); q.moveTo(fx, fy + fh / 2); q.lineTo(fx + fw, fy + fh / 2); q.stroke();
      // Fensterläden + Blumenkasten
      g.fillStyle = ['#3f6b4a', '#7a3a2a', '#3a4f74'][i % 3]; g.fillRect(fx - fw * .34, fy, fw * .3, fh); g.fillRect(fx + fw * 1.04, fy, fw * .3, fh);
      g.fillStyle = '#5a3a22'; g.fillRect(fx - 6, fy + fh, fw + 12, 16);
      for (let k = 0; k < 6; k++) { g.fillStyle = ['#d8434f', '#f2c14e', '#e86a9a'][k % 3]; g.beginPath(); g.arc(fx + 8 + k * fw / 6, fy + fh - 2, 9, 0, 7); g.fill(); }
      bal(x0, c.height * .5, x1, c.height); bal(x1, c.height * .5, x0, c.height);
    }
  }
  return { map: tex(c), emi: tex(e) };
}
function erdTex() {
  const c = cv(512, 512), g = c.getContext('2d'); g.fillStyle = '#6d6a3a'; g.fillRect(0, 0, 512, 512); noise(g, 512, 512, 12000, .2); return c;
}

const mats = {};
export function material() {
  mats.stein = new THREE.MeshStandardMaterial({ map: tex(steinTex(), 1, 1), roughness: .95 });
  mats.holz = new THREE.MeshStandardMaterial({ map: tex(holzTex(), 1, 1), roughness: .85 });
  mats.holzHell = new THREE.MeshStandardMaterial({ map: tex(holzTex([170, 120, 70]), 1, 1), roughness: .8 });
  mats.dach = new THREE.MeshStandardMaterial({ map: tex(dachTex(), 2, 2), roughness: .9 });
  mats.dunkel = new THREE.MeshStandardMaterial({ color: '#3b2618', roughness: .9 });
  mats.messing = new THREE.MeshStandardMaterial({ color: '#c99a3a', roughness: .35, metalness: .8 });
  mats.eisen = new THREE.MeshStandardMaterial({ color: '#2b2a2c', roughness: .5, metalness: .6 });
  mats.brot = new THREE.MeshStandardMaterial({ color: '#d9a056', roughness: .6 });
  mats.brotDunkel = new THREE.MeshStandardMaterial({ color: '#9a5a26', roughness: .8 });
  mats.korb = new THREE.MeshStandardMaterial({ color: '#b88a48', roughness: .9 });
  mats.wiese = new THREE.MeshStandardMaterial({ map: tex(erdTex(), 30, 30), roughness: 1 });
  return mats;
}

function box(w, h, d, m, x, y, z, par) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; par.add(o); return o; }

// Haus: Steinsockel + vorkragendes Fachwerk + Satteldach (First parallel zur Gasse)
export function haus(par, seite, z0, breite, opt = {}) {
  const g = new THREE.Group(); par.add(g);
  const tief = 7, xw = seite * 3.3;                  // Fassade bei |x| = 3.3
  const h1 = opt.h1 ?? R(2.8, 3.3), h2 = opt.h2 ?? R(2.6, 3.2), vk = .45;
  const cx = xw + seite * tief / 2;
  const s = box(tief, h1, breite, mats.stein, cx, h1 / 2, z0, g);
  s.material = mats.stein.clone(); s.material.map = mats.stein.map.clone(); s.material.map.repeat.set(breite / 3, h1 / 3); s.material.map.needsUpdate = true;
  const putz = ['#efe2c4', '#e8d3b0', '#f3e7cf', '#e4c9a2', '#ead9bd'][Math.floor(rnd() * 5)];
  const fw = fachwerk(breite, h2, putz);
  const fm = new THREE.MeshStandardMaterial({ map: fw.map, emissiveMap: fw.emi, emissive: '#ffffff', emissiveIntensity: 1.3, roughness: .9 });
  const top = box(tief + vk, h2, breite + .1, [mats.dunkel, mats.dunkel, mats.dunkel, mats.dunkel, mats.dunkel, mats.dunkel], cx - seite * vk / 2, h1 + h2 / 2, z0, g);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(breite + .1, h2), fm); front.position.set(xw - seite * (vk + .01), h1 + h2 / 2, z0); front.rotation.y = -seite * Math.PI / 2; front.receiveShadow = true; g.add(front);
  // Balkenköpfe unter Vorkragung
  for (let k = -breite / 2 + .4; k < breite / 2; k += .8) box(.5, .16, .16, mats.dunkel, xw - seite * .2, h1 - .02, z0 + k, g);
  // Tür + Fenster unten
  const tz = z0 + R(-breite / 4, breite / 4);
  box(.08, 2.1, 1.1, mats.holz, xw - seite * .03, 1.05, tz, g); box(.1, .1, 1.3, mats.dunkel, xw - seite * .05, 2.15, tz, g);
  box(.06, .06, .06, mats.messing, xw - seite * .09, 1.05, tz + .35, g);
  // Dach
  const yd = h1 + h2, ueb = .6, dh = R(2.2, 3), halb = (tief + vk) / 2 + ueb;
  const len = Math.hypot(halb, dh), ang = Math.atan2(dh, halb);
  const cxd = cx - seite * vk / 2;
  for (const sg of [-1, 1]) {
    const d = box(len, .22, breite + ueb * 2, mats.dach, cxd + sg * halb / 2, yd + dh / 2, z0, g);
    d.material = mats.dach.clone(); d.material.map = mats.dach.map.clone(); d.material.map.repeat.set(len / 2, (breite + 1.2) / 2); d.material.map.needsUpdate = true;
    d.rotation.z = -sg * ang;
  }
  // Giebelwände
  const tri = new THREE.Shape(); tri.moveTo(-halb + ueb, 0); tri.lineTo(halb - ueb, 0); tri.lineTo(0, dh - .1); tri.closePath();
  for (const sz of [-1, 1]) { const gm = new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshStandardMaterial({ color: putz, side: THREE.DoubleSide, roughness: .9 })); gm.position.set(cxd, yd, z0 + sz * breite / 2); gm.castShadow = gm.receiveShadow = true; g.add(gm); }
  if (rnd() < .7) box(.6, 1.6, .6, mats.stein, cxd + seite * R(.5, 1.5), yd + dh * .7, z0 + R(-1, 1), g);
  return { g, h: yd + dh, h1 };
}

export function himmelTex() {
  const c = cv(2048, 1024), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 1024);
  gr.addColorStop(0, '#3f6fb5'); gr.addColorStop(.32, '#7fa6d6'); gr.addColorStop(.45, '#f4c48e'); gr.addColorStop(.5, '#ffb067'); gr.addColorStop(.52, '#e9a070'); gr.addColorStop(1, '#6b5a5a');
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  // Sonne (bei u≈0.25 → Richtung -x... Rotation regelt die Szene)
  const sx = 1024, sy = 341, sg = g.createRadialGradient(sx, sy, 10, sx, sy, 420); sg.addColorStop(0, 'rgba(255,245,210,1)'); sg.addColorStop(.06, 'rgba(255,220,150,.9)'); sg.addColorStop(.3, 'rgba(255,170,90,.35)'); sg.addColorStop(1, 'rgba(255,150,80,0)');
  g.fillStyle = sg; g.fillRect(0, 0, 2048, 1024);
  // weiche Wolken
  for (let i = 0; i < 60; i++) {
    const x = rnd() * 2048, y = R(170, 430), w = R(80, 260);
    for (let k = 0; k < 7; k++) { const px = x + R(-w, w), py = y + R(-18, 18), r = R(25, 70); const cg = g.createRadialGradient(px, py - r * .3, 2, px, py, r); const near = Math.max(0, 1 - Math.abs(px - sx) / 700); cg.addColorStop(0, `rgba(255,${230 - near * 30},${200 - near * 60},.55)`); cg.addColorStop(1, 'rgba(255,200,170,0)'); g.fillStyle = cg; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; return t;
}

// Hügel am Horizont
export function huegel(par) {
  for (let ring = 0; ring < 3; ring++) {
    const r = 120 + ring * 60, n = 90, pos = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2, hh = 10 + ring * 9 + Math.sin(a * 3 + ring) * 6 + Math.sin(a * 7.3 + ring * 2) * 3 + Math.sin(a * 13) * 1.5;
      pos.push(Math.cos(a) * r, -2, Math.sin(a) * r, Math.cos(a) * r, hh, Math.sin(a) * r);
      if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const col = ['#5f7a4a', '#7c8f6a', '#9aa392'][ring];
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, fog: true }));
    par.add(m);
  }
}

// Bäume (stilisierte Kugelkronen)
export function baum(par, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); par.add(g);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(.18, .28, 2.4, 8), mats.holz); st.position.y = 1.2; st.castShadow = true; g.add(st);
  const cols = ['#6f8f3a', '#86a246', '#5a7a32', '#c8902e', '#d86a2a'];
  for (let i = 0; i < 6; i++) { const k = new THREE.Mesh(new THREE.IcosahedronGeometry(R(.9, 1.4), 1), new THREE.MeshStandardMaterial({ color: cols[Math.floor(rnd() * cols.length)], roughness: .9, flatShading: true })); k.position.set(R(-.9, .9), 2.6 + R(0, 1.4), R(-.9, .9)); k.castShadow = true; g.add(k); }
  return g;
}

// Wimpelkette quer über die Gasse
export function wimpel(par, z, y, farben) {
  const g = new THREE.Group(); par.add(g);
  const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push(new THREE.Vector3(-3.6 + u * 7.2, y - Math.sin(u * Math.PI) * .7, z)); }
  const line = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .012, 4), mats.dunkel); g.add(line);
  for (let i = 1; i < 20; i++) {
    const p = pts[i], tri = new THREE.Shape(); tri.moveTo(-.16, 0); tri.lineTo(.16, 0); tri.lineTo(0, -.38); tri.closePath();
    const m = new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshStandardMaterial({ color: farben[i % farben.length], side: THREE.DoubleSide, roughness: .8 }));
    m.position.copy(p); m.rotation.y = R(-.2, .2); m.castShadow = true; g.add(m); g.userData[i] = m;
  }
  return g;
}

export function fass(par, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); par.add(g);
  const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(new THREE.Vector2(.34 + Math.sin(u * Math.PI) * .07, u * .95)); }
  const f = new THREE.Mesh(new THREE.LatheGeometry(pts, 18), mats.holzHell); f.castShadow = f.receiveShadow = true; g.add(f);
  for (const y of [.12, .83]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.37, .018, 6, 24), mats.eisen); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); }
  const d = new THREE.Mesh(new THREE.CircleGeometry(.35, 18), mats.holz); d.rotation.x = -Math.PI / 2; d.position.y = .94; g.add(d);
  return g;
}
export function kiste(par, x, z, r = 0) { const k = box(.7, .55, .7, mats.holzHell, x, .275, z, par); k.rotation.y = r; return k; }

// Brote
export function laib3d(art = 'rund') {
  if (art === 'rund') {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.13, 20, 12), mats.brot); m.scale.set(1, .62, 1); m.castShadow = true;
    for (let i = -1; i <= 1; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.012, .02, .2), mats.brotDunkel); s.position.set(i * .05, .12, 0); s.rotation.x = 0; m.add(s); }
    return m;
  }
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(.055, .38, 6, 12), mats.brot); m.rotation.z = Math.PI / 2; m.castShadow = true;
  for (let i = -2; i <= 2; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.06, .012, .02), mats.brotDunkel); s.position.set(.05, i * .07, 0); s.rotation.z = .5; m.add(s); }
  return m;
}
