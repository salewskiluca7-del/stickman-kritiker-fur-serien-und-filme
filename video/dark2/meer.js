// Stilisierte Mittelmeer-Welt: Meer mit Wellen, Insel mit Piratenlager, antike Schiffe (eigene Gestaltung)
import * as THREE from 'three';

let seed = 11;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const R = (a, b) => a + rnd() * (b - a);
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rx = 1, ry = 1, srgb = true) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function noise(g, w, h, n, a) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${a * rnd()})`; g.fillRect(rnd() * w, rnd() * h, R(1, 4), R(1, 4)); } }
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- Wellen (gleiche Formel in JS und Shader)
export function welle(x, z, t) {
  return .22 * Math.sin(x * .21 + t * 1.1) + .16 * Math.sin(z * .27 + t * .9 + x * .08) + .07 * Math.sin((x + z) * .7 + t * 1.9) + .04 * Math.sin((x - z) * 1.3 + t * 2.6);
}
const WGLSL = `float welle(vec2 p, float t){ return .22*sin(p.x*.21+t*1.1)+.16*sin(p.y*.27+t*.9+p.x*.08)+.07*sin((p.x+p.y)*.7+t*1.9)+.04*sin((p.x-p.y)*1.3+t*2.6); }`;

function wellenNormal() {
  const S = 512, c = cv(S, S), g = c.getContext('2d'), img = g.createImageData(S, S), hgt = new Float32Array(S * S);
  const waves = []; for (let i = 0; i < 26; i++) waves.push([Math.floor(R(1, 9)) * (rnd() < .5 ? -1 : 1), Math.floor(R(1, 9)), R(0, 6.28), R(.3, 1) / (1 + i * .15)]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let h = 0; for (const [a, b, p, A] of waves) h += A * Math.sin((a * x + b * y) / S * 6.2832 + p); hgt[y * S + x] = h; }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = hgt[y * S + (x + 1) % S] - hgt[y * S + (x - 1 + S) % S], dy = hgt[((y + 1) % S) * S + x] - hgt[((y - 1 + S) % S) * S + x];
    const nx = -dx * 2.2, ny = -dy * 2.2, l = Math.hypot(nx, ny, 1), i = (y * S + x) * 4;
    img.data[i] = (nx / l * .5 + .5) * 255; img.data[i + 1] = (ny / l * .5 + .5) * 255; img.data[i + 2] = (1 / l * .5 + .5) * 255; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return tex(c, 1, 1, false);
}

export function meer(scene) {
  const geo = new THREE.PlaneGeometry(1400, 1400, 420, 420); geo.rotateX(-Math.PI / 2);
  const nm = wellenNormal(); nm.repeat.set(140, 140);
  const mat = new THREE.MeshStandardMaterial({ color: '#1a78a8', roughness: .14, metalness: .05, normalMap: nm, normalScale: new THREE.Vector2(.55, .55), envMapIntensity: 1.1 });
  const U = { uT: { value: 0 }, uFlach: { value: new THREE.Vector4(0, 0, 0, 0) } };
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'uniform float uT;\n' + WGLSL + '\nvarying float vH; varying vec2 vXZ;\n' + sh.vertexShader
      .replace('#include <beginnormal_vertex>', `vec2 pp = (modelMatrix*vec4(position,1.)).xz; float e=.25;
        float dx=(welle(pp+vec2(e,0.),uT)-welle(pp-vec2(e,0.),uT))/(2.*e); float dz=(welle(pp+vec2(0.,e),uT)-welle(pp-vec2(0.,e),uT))/(2.*e);
        vec3 objectNormal = normalize(vec3(-dx,1.,-dz));
        #ifdef USE_TANGENT
        vec3 objectTangent = vec3( tangent.xyz );
        #endif`)
      .replace('#include <begin_vertex>', 'vec3 transformed = vec3(position); transformed.y += welle(pp,uT); vH = welle(pp,uT); vXZ = pp;');
    sh.fragmentShader = 'varying float vH; varying vec2 vXZ;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        float tief = smoothstep(0.,1.,vH*2.+.5);
        diffuseColor.rgb = mix(vec3(.04,.25,.42), vec3(.10,.55,.70), tief);
        float r = length(vXZ - vec2(0.,-4.)); float flach = 1.-smoothstep(38.,60.,r);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.18,.72,.74), flach*.8);
        float schaum = smoothstep(.30,.42,vH) * .55; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.9,.96,1.), schaum);`);
  };
  const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; scene.add(m);
  return { mesh: m, U, nm };
}

// ---------- Himmel (Tag / Dämmerung / Nacht)
export function himmel(art) {
  const c = cv(2048, 1024), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 1024);
  if (art === 'tag') { gr.addColorStop(0, '#2c6fd0'); gr.addColorStop(.35, '#6aa6e6'); gr.addColorStop(.49, '#cfe6f5'); gr.addColorStop(.5, '#bfd8e8'); gr.addColorStop(1, '#2a5a7a'); }
  if (art === 'abend') { gr.addColorStop(0, '#2a2a5e'); gr.addColorStop(.3, '#8a4a7a'); gr.addColorStop(.44, '#f0784a'); gr.addColorStop(.5, '#ffb050'); gr.addColorStop(.52, '#a8503a'); gr.addColorStop(1, '#2a1a2a'); }
  if (art === 'nacht') { gr.addColorStop(0, '#050a1e'); gr.addColorStop(.42, '#14224a'); gr.addColorStop(.5, '#2a3a66'); gr.addColorStop(1, '#05070f'); }
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  if (art === 'nacht') {
    for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(255,255,240,${R(.2, 1)})`; const s = R(.6, 2.2); g.fillRect(rnd() * 2048, rnd() * 500, s, s); }
    const mx = 1100, my = 260; const mg = g.createRadialGradient(mx, my, 10, mx, my, 160); mg.addColorStop(0, 'rgba(220,230,255,.5)'); mg.addColorStop(1, 'rgba(120,140,200,0)'); g.fillStyle = mg; g.fillRect(0, 0, 2048, 1024);
    g.fillStyle = '#f4f2e0'; g.beginPath(); g.arc(mx, my, 26, 0, 7); g.fill();
  } else {
    const sx = 1024, sy = art === 'tag' ? 230 : 470;
    const sg = g.createRadialGradient(sx, sy, 6, sx, sy, art === 'tag' ? 260 : 460);
    if (art === 'tag') { sg.addColorStop(0, 'rgba(255,255,240,1)'); sg.addColorStop(.08, 'rgba(255,250,220,.8)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); }
    else { sg.addColorStop(0, 'rgba(255,240,200,1)'); sg.addColorStop(.08, 'rgba(255,190,110,.9)'); sg.addColorStop(.4, 'rgba(255,120,70,.35)'); sg.addColorStop(1, 'rgba(255,100,60,0)'); }
    g.fillStyle = sg; g.fillRect(0, 0, 2048, 1024);
    for (let i = 0; i < 55; i++) {
      const x = rnd() * 2048, y = R(150, 470), w = R(70, 240);
      for (let k = 0; k < 8; k++) {
        const px = x + R(-w, w), py = y + R(-20, 14), r = R(24, 62), cg = g.createRadialGradient(px, py - r * .35, 2, px, py, r);
        if (art === 'tag') { cg.addColorStop(0, 'rgba(255,255,255,.95)'); cg.addColorStop(.6, 'rgba(235,242,250,.6)'); cg.addColorStop(1, 'rgba(220,232,245,0)'); }
        else { cg.addColorStop(0, 'rgba(255,190,140,.8)'); cg.addColorStop(1, 'rgba(160,80,110,0)'); }
        g.fillStyle = cg; for (const o of [-2048, 0, 2048]) { g.setTransform(1, 0, 0, 1, o, 0); g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); } g.setTransform(1, 0, 0, 1, 0, 0);
      }
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; return t;
}

// ---------- Insel
export const IZ = -4;                         // Inselmitte z
export function inselH(x, z) {
  const r = Math.hypot(x, (z - IZ) * 1.15);
  let h = 15 * Math.exp(-((x + 10) ** 2 + (z + 18) ** 2) / 500) + 9 * Math.exp(-((x - 16) ** 2 + (z + 8) ** 2) / 300) + 2.2 * Math.sin(x * .2) * Math.cos(z * .17);
  h *= 1 - sstep(10, 34, r) * .85;
  const strand = sstep(26, 40, r);                    // flacher Strand, dann ins Wasser
  h = h * (1 - strand) + (.55 - (r - 30) * .16) * strand;
  if (z > 12 && z < 34 && Math.abs(x) < 16) h = Math.min(h, .5 + Math.max(0, 22 - z) * .08) ;   // Lagerplatz flach
  return h - sstep(40, 55, r) * 4;
}
function sandTex() { const c = cv(512, 512), g = c.getContext('2d'); g.fillStyle = '#e8d2a0'; g.fillRect(0, 0, 512, 512); noise(g, 512, 512, 30000, .12); return c; }
export function insel(scene) {
  const N = 220, S = 130, geo = new THREE.PlaneGeometry(S, S, N, N); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i) + IZ, h = inselH(x, z); p.setY(i, h);
    const e = .5;
    const sl = Math.hypot(inselH(x + e, z) - inselH(x - e, z), inselH(x, z + e) - inselH(x, z - e)) / (2 * e);
    let c = new THREE.Color('#e9d39f');
    if (h > 1.1) c.lerpColors(new THREE.Color('#c9b77a'), new THREE.Color('#7f8f45'), sstep(1.1, 3, h));
    if (h > 3) c.lerp(new THREE.Color('#5f7a38'), sstep(3, 9, h));
    if (sl > .7) c.lerp(new THREE.Color('#9a8f80'), sstep(.7, 1.3, sl));
    if (h < .05) c.lerp(new THREE.Color('#c9b48a'), .6);
    const n = .9 + rnd() * .2; col[i * 3] = c.r * n; col[i * 3 + 1] = c.g * n; col[i * 3 + 2] = c.b * n;
  }
  geo.translate(0, 0, IZ); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const st = tex(sandTex(), 30, 30);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, map: st, roughness: .95 })); m.receiveShadow = true; m.castShadow = true; scene.add(m);
  // Felsen
  const fm = new THREE.MeshStandardMaterial({ color: '#a39788', roughness: .9, flatShading: true });
  for (let i = 0; i < 40; i++) {
    const a = rnd() * 6.28, r = R(22, 44), x = Math.cos(a) * r, z = IZ + Math.sin(a) * r / 1.15;
    if (z > 10 && Math.abs(x) < 18) continue;
    const s = R(.6, 2.6), f = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), fm); f.position.set(x, inselH(x, z) + s * .2, z); f.rotation.set(rnd() * 3, rnd() * 3, 0); f.scale.y = R(.5, .9); f.castShadow = f.receiveShadow = true; scene.add(f);
  }
  // Pinien & Zypressen
  for (let i = 0; i < 60; i++) {
    const x = R(-36, 34), z = IZ + R(-34, 16), h = inselH(x, z);
    if (h < 1.6) continue; if (z > 8 && Math.abs(x) < 20) continue;
    rnd() < .6 ? pinie(scene, x, h, z, R(.8, 1.4)) : zypresse(scene, x, h, z, R(.8, 1.3));
  }
  for (const [x, z, s] of [[-14, 12, 1.2], [15, 10, 1.1], [-19, 18, 1.0], [19, 16, .9]]) pinie(scene, x, inselH(x, z), z, s);
  // Büsche
  const bm = new THREE.MeshStandardMaterial({ color: '#56702f', roughness: 1, flatShading: true });
  for (let i = 0; i < 90; i++) { const x = R(-38, 36), z = IZ + R(-36, 20), h = inselH(x, z); if (h < 1.2 || (z > 10 && Math.abs(x) < 17)) continue; const b = new THREE.Mesh(new THREE.IcosahedronGeometry(R(.5, 1.1), 0), bm); b.position.set(x, h + .3, z); b.scale.y = .7; b.castShadow = true; scene.add(b); }
  return m;
}
const stammM = new THREE.MeshStandardMaterial({ color: '#6b4a32', roughness: .9 });
export function pinie(par, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); par.add(g);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, 6, 7), stammM); st.position.set(.4, 3, 0); st.rotation.z = -.13; st.castShadow = true; g.add(st);
  const km = new THREE.MeshStandardMaterial({ color: R(0, 1) < .5 ? '#3f6a2e' : '#4a7434', roughness: .9, flatShading: true });
  for (let i = 0; i < 7; i++) { const k = new THREE.Mesh(new THREE.SphereGeometry(R(1.4, 2.1), 9, 6), km); k.scale.y = .38; k.position.set(.8 + R(-1.6, 1.6), 6.2 + R(-.3, .5), R(-1.6, 1.6)); k.castShadow = true; g.add(k); }
  return g;
}
export function zypresse(par, x, y, z, s = 1) {
  const k = new THREE.Mesh(new THREE.ConeGeometry(.9 * s, 7 * s, 8), new THREE.MeshStandardMaterial({ color: '#2f4f2a', roughness: .9, flatShading: true }));
  k.position.set(x, y + 3.4 * s, z); k.scale.x = .8; k.castShadow = true; par.add(k); return k;
}

// ---------- Holz & Kleinkram
function holzTex(col = [118, 78, 46], n = 8) {
  const c = cv(256, 256), g = c.getContext('2d');
  for (let i = 0; i < n; i++) { const k = R(.8, 1.15); g.fillStyle = `rgb(${col[0] * k | 0},${col[1] * k | 0},${col[2] * k | 0})`; g.fillRect(0, i * 256 / n, 256, 256 / n); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, i * 256 / n, 256, 2); }
  for (let i = 0; i < 120; i++) { g.strokeStyle = `rgba(40,20,10,${R(.05, .2)})`; g.lineWidth = 1; const y = rnd() * 256; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + R(-5, 5), 170, y + R(-5, 5), 256, y); g.stroke(); }
  return c;
}
export const M = {};
export function materialien() {
  M.holz = new THREE.MeshStandardMaterial({ map: tex(holzTex()), roughness: .85 });
  M.holzD = new THREE.MeshStandardMaterial({ map: tex(holzTex([70, 46, 30])), roughness: .85 });
  M.holzH = new THREE.MeshStandardMaterial({ map: tex(holzTex([176, 128, 78])), roughness: .8 });
  M.seil = new THREE.MeshStandardMaterial({ color: '#c2a066', roughness: 1 });
  M.ton = new THREE.MeshStandardMaterial({ color: '#c06a3a', roughness: .8 });
  M.stein = new THREE.MeshStandardMaterial({ color: '#8f877c', roughness: .9, flatShading: true });
  M.silber = new THREE.MeshStandardMaterial({ color: '#dfe4ea', metalness: 1, roughness: .2, emissive: '#2a3038' });
  M.gold = new THREE.MeshStandardMaterial({ color: '#e0b84a', metalness: 1, roughness: .25, emissive: '#3a2a00' });
  M.dunkel = new THREE.MeshStandardMaterial({ color: '#2a1e16', roughness: .9 });
  return M;
}
function segel(farben, streifen = 6, emblem) {
  const c = cv(512, 512), g = c.getContext('2d');
  for (let i = 0; i < streifen; i++) { g.fillStyle = farben[i % farben.length]; g.fillRect(i * 512 / streifen, 0, 512 / streifen + 1, 512); }
  noise(g, 512, 512, 8000, .06);
  if (emblem === 'auge') { g.fillStyle = '#f4efe0'; g.beginPath(); g.ellipse(256, 250, 120, 70, 0, 0, 7); g.fill(); g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(256, 250, 52, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = '#1a1a1a'; g.beginPath(); g.ellipse(256, 250, 120, 70, 0, 0, 7); g.stroke(); }
  if (emblem === 'adler') { g.fillStyle = '#e0b84a'; g.beginPath(); g.moveTo(256, 170); g.lineTo(150, 230); g.lineTo(200, 240); g.lineTo(256, 320); g.lineTo(312, 240); g.lineTo(362, 230); g.closePath(); g.fill(); g.beginPath(); g.arc(256, 180, 22, 0, 7); g.fill(); g.fillRect(236, 320, 40, 60); }
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 3; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * 85); g.lineTo(512, i * 85); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------- Antikes Schiff (Rumpf geloftet). Bug zeigt in +x.
export function schiff(opt = {}) {
  const L = opt.L ?? 16, W = opt.W ?? 4.2, H = opt.H ?? 1.7, D = opt.D ?? 1.2;
  const g = new THREE.Group(), N = 40, J = 16, pos = [], uv = [], idx = [];
  const halb = u => W / 2 * Math.pow(Math.sin(Math.PI * Math.min(.999, Math.max(.001, u))), .55);
  const rand = u => H + Math.pow(Math.abs(u - .5) * 2, 3) * (u > .5 ? (opt.bugHoch ?? 1.0) : (opt.heckHoch ?? 1.8));
  for (let i = 0; i <= N; i++) {
    const u = i / N, x = (u - .5) * L, w = halb(u), top = rand(u);
    for (let j = 0; j <= J; j++) {
      const v = j / J, a = Math.PI * v;            // 0..π: Backbord-Rand → Kiel → Steuerbord-Rand
      const y = top - (top + D) * Math.sin(a) * .9 - (1 - Math.sin(a)) * 0, zz = -Math.cos(a) * w;
      const yy = Math.sin(a) < .999 ? top - (top + D * (1 - Math.pow(Math.abs(u - .5) * 2, 2) * .7)) * Math.pow(Math.sin(a), .7) : -D;
      pos.push(x, yy, zz); uv.push(u * L / 3, v * 3);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < J; j++) { const a = i * (J + 1) + j, b = a + J + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const hm = (opt.dunkel ? M.holzD : M.holzH).clone(); hm.side = THREE.DoubleSide; hm.map = hm.map.clone(); hm.map.needsUpdate = true;
  const rumpf = new THREE.Mesh(geo, hm); rumpf.castShadow = rumpf.receiveShadow = true; g.add(rumpf);
  // Farbstreifen am Rand
  const sp = []; for (let i = 0; i <= N; i++) { const u = i / N; sp.push(new THREE.Vector3((u - .5) * L, rand(u) - .18, -halb(u) - .02)); }
  for (const s of [1, -1]) { const c = new THREE.CatmullRomCurve3(sp.map(p => new THREE.Vector3(p.x, p.y, p.z * s))); const tb = new THREE.Mesh(new THREE.TubeGeometry(c, 60, .09, 6), new THREE.MeshStandardMaterial({ color: opt.streifen || '#b3332b', roughness: .7 })); g.add(tb); }
  // Deck
  const sh = new THREE.Shape(); for (let i = 0; i <= N; i++) { const u = i / N; sh[i ? 'lineTo' : 'moveTo']((u - .5) * L * .97, halb(u) * .94); } for (let i = N; i >= 0; i--) { const u = i / N; sh.lineTo((u - .5) * L * .97, -halb(u) * .94); }
  const dg = new THREE.ShapeGeometry(sh); dg.rotateX(-Math.PI / 2);
  const dm = M.holz.clone(); dm.map = M.holz.map.clone(); dm.map.repeat.set(.3, .3); dm.map.rotation = Math.PI / 2; dm.map.needsUpdate = true;
  const deck = new THREE.Mesh(dg, dm); deck.position.y = H - .25; deck.receiveShadow = true; g.add(deck);
  g.userData.deckY = H - .25;
  // Heck-Schwanenhals
  const hc = new THREE.CatmullRomCurve3([new THREE.Vector3(-L / 2 + .2, rand(0.01) - .2, 0), new THREE.Vector3(-L / 2 - .4, rand(0) + .8, 0), new THREE.Vector3(-L / 2 + .2, rand(0) + 1.8, 0), new THREE.Vector3(-L / 2 + .9, rand(0) + 1.5, 0)]);
  const heck = new THREE.Mesh(new THREE.TubeGeometry(hc, 30, .2, 8), hm); heck.castShadow = true; g.add(heck);
  if (opt.ramme) { const r = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.6, 8), M.gold); r.rotation.z = -Math.PI / 2; r.position.set(L / 2 + .5, -.2, 0); g.add(r); }
  // Bug-Auge
  for (const s of [1, -1]) { const a = new THREE.Mesh(new THREE.CircleGeometry(.32, 20), new THREE.MeshStandardMaterial({ color: '#f4efe0' })); a.position.set(L / 2 - 1.3, rand(.92) - .55, s * (halb(.92) + .03)); a.rotation.y = s > 0 ? -.35 : Math.PI + .35; g.add(a); const p = new THREE.Mesh(new THREE.CircleGeometry(.16, 16), M.dunkel); p.position.copy(a.position); p.position.z += s * .01; p.rotation.copy(a.rotation); g.add(p); }
  // Mast, Rah, Segel
  if (opt.mast !== false) {
    const mh = opt.mastH ?? 9;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.13, .18, mh, 8), M.holzD); mast.position.set(L * .05, H + mh / 2 - .3, 0); mast.castShadow = true; g.add(mast);
    const rah = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, W * 2.1, 6), M.holzD); rah.rotation.x = Math.PI / 2; rah.position.set(L * .05 + .2, H + mh - 1.0, 0); g.add(rah);
    const sw = W * 2, sH = mh * .62, sg = new THREE.PlaneGeometry(sw, sH, 12, 8);
    const sp2 = sg.attributes.position; for (let i = 0; i < sp2.count; i++) { const x = sp2.getX(i), y = sp2.getY(i); sp2.setZ(i, (1 - (x / (sw / 2)) ** 2) * .9 * (.6 + .4 * (y / sH + .5))); } sg.computeVertexNormals();
    const sm = new THREE.MeshStandardMaterial({ map: segel(opt.segel || ['#f1e8d4', '#e6dbc2'], opt.segelStreifen || 6, opt.emblem), side: THREE.DoubleSide, roughness: .85 });
    const sail = new THREE.Mesh(sg, sm); sail.rotation.y = Math.PI / 2; sail.position.set(L * .05 + .5, H + mh - 1.05 - sH / 2, 0); sail.castShadow = true; g.add(sail);
    g.userData.segel = sail;
    // Wanten
    for (const s of [1, -1]) for (const dx of [-3, 3]) { const a = new THREE.Vector3(L * .05, H + mh - .5, 0), b = new THREE.Vector3(L * .05 + dx, H, s * halb(.5 + dx / L) * .95); const c = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, a.distanceTo(b), 4), M.seil); c.position.copy(a).add(b).multiplyScalar(.5); c.lookAt(b); c.rotateX(Math.PI / 2); g.add(c); (g.userData.wanten ||= []).push(c); }
  }
  // Ruder (Riemen)
  g.userData.riemen = [];
  const nr = opt.riemen ?? 7;
  for (const s of [1, -1]) for (let i = 0; i < nr; i++) {
    const u = .25 + i / (nr - 1 || 1) * .5, piv = new THREE.Group(); piv.position.set((u - .5) * L, rand(u) - .35, s * halb(u)); g.add(piv);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 4.4, 5), M.holzH); r.rotation.x = Math.PI / 2; r.position.z = s * 1.6; r.position.y = -.0; piv.add(r);
    const bl = new THREE.Mesh(new THREE.BoxGeometry(.35, .03, .9), M.holzH); bl.position.z = s * 3.6; piv.add(bl);
    piv.userData.s = s; piv.userData.ph = i * .2; g.userData.riemen.push(piv);
  }
  // Steuerruder
  for (const s of [1, -1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(.25, 3.2, .1), M.holzD); r.position.set(-L / 2 + 1.4, H - 1.2, s * (halb(.1) + .25)); r.rotation.z = .5; g.add(r); }
  // Deckskram
  if (opt.kram !== false) {
    for (let i = 0; i < 4; i++) amphore(g, -L * .3 + i * .45, H - .25, .8 + (i % 2) * .3, .7);
    const k = new THREE.Mesh(new THREE.BoxGeometry(.9, .6, .7), M.holz); k.position.set(-L * .18, H + .05, -.6); k.castShadow = true; g.add(k);
    const seil = new THREE.Mesh(new THREE.TorusGeometry(.35, .1, 6, 16), M.seil); seil.rotation.x = Math.PI / 2; seil.position.set(L * .25, H - .15, .7); g.add(seil);
  }
  g.userData.L = L; g.userData.H = H;
  return g;
}
export function amphore(par, x, y, z, s = 1) {
  const pts = []; for (let i = 0; i <= 16; i++) { const u = i / 16; const r = u < .78 ? .05 + .22 * Math.pow(Math.sin(Math.PI * Math.min(1, u / .78 * .85 + .08)), 1.1) : .06 + (u > .93 ? .03 : 0); pts.push(new THREE.Vector2(r * s, u * 1.15 * s)); }
  const a = new THREE.Mesh(new THREE.LatheGeometry(pts, 14), M.ton); a.position.set(x, y, z); a.castShadow = true; par.add(a); return a;
}
// Schiff wippt auf den Wellen
export function schwimm(sch, x, z, rotY, t, tief = .55) {
  const L = sch.userData.L, c = Math.cos(rotY), s = Math.sin(rotY);
  const hb = welle(x + c * L * .4, z - s * L * .4, t), hh = welle(x - c * L * .4, z + s * L * .4, t);
  const hl = welle(x - s * 1.5, z - c * 1.5, t), hr = welle(x + s * 1.5, z + c * 1.5, t);
  sch.position.set(x, (hb + hh) / 2 - tief, z); sch.userData.basis = { x, z, rotY };
  sch.rotation.set(0, rotY, 0); sch.rotateZ(Math.atan2(hb - hh, L * .8)); sch.rotateX(Math.atan2(hl - hr, 3) * .8);
}
export function rudern(sch, t, tempo = 1, an = 1) {
  for (const r of sch.userData.riemen) { const p = t * 2.4 * tempo + r.userData.ph; r.rotation.y = r.userData.s * Math.sin(p) * .35 * an; r.rotation.x = r.userData.s * (.3 + Math.cos(p) * .1 * an); }
}

// ---------- Lager
export function zelt(par, x, z, rotY, farben) {
  const g = new THREE.Group(); g.position.set(x, inselH(x, z), z); g.rotation.y = rotY; par.add(g);
  const c = cv(256, 256), q = c.getContext('2d'); for (let i = 0; i < 8; i++) { q.fillStyle = farben[i % farben.length]; q.fillRect(i * 32, 0, 32, 256); } noise(q, 256, 256, 3000, .1);
  const m = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide, roughness: .9 }); m.map.colorSpace = THREE.SRGBColorSpace;
  const w = 3, h = 2.4, l = 3.6;
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(l, Math.hypot(w / 2, h)), m); p.position.set(0, h / 2, s * w / 4); p.rotation.set(s * (Math.PI / 2 - Math.atan2(h, w / 2)), 0, 0); p.castShadow = true; g.add(p); }
  const tri = new THREE.Shape(); tri.moveTo(-w / 2, 0); tri.lineTo(w / 2, 0); tri.lineTo(0, h); tri.closePath();
  const back = new THREE.Mesh(new THREE.ShapeGeometry(tri), m); back.position.x = -l / 2; back.rotation.y = Math.PI / 2; g.add(back);
  for (const dx of [-l / 2, l / 2]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, h + .3, 5), M.holzD); st.position.set(dx, (h + .3) / 2, 0); g.add(st); }
  return g;
}
export function feuerstelle(par, x, z) {
  const g = new THREE.Group(); g.position.set(x, inselH(x, z), z); par.add(g);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, s = new THREE.Mesh(new THREE.DodecahedronGeometry(.22, 0), M.stein); s.position.set(Math.cos(a) * .75, .1, Math.sin(a) * .75); g.add(s); }
  for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, 1.1, 6), M.holzD); l.rotation.set(Math.PI / 2 - .5, i * .8, 0); l.position.y = .25; g.add(l); }
  return g;
}
export function bank(par, x, z, rotY, len = 3) {
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.22, .25, len, 9), M.holz); b.rotation.set(0, rotY, Math.PI / 2); b.position.set(x, inselH(x, z) + .2, z); b.castShadow = b.receiveShadow = true; par.add(b); return b;
}
export function kiste(par, x, z, r = 0, s = 1) { const k = new THREE.Mesh(new THREE.BoxGeometry(.8 * s, .6 * s, .7 * s), M.holz); k.position.set(x, inselH(x, z) + .3 * s, z); k.rotation.y = r; k.castShadow = k.receiveShadow = true; par.add(k); return k; }
export function fass(par, x, z, s = 1) {
  const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(new THREE.Vector2(.34 + Math.sin(u * Math.PI) * .07, u * .95)); }
  const f = new THREE.Mesh(new THREE.LatheGeometry(pts, 16), M.holzH); f.position.set(x, inselH(x, z), z); f.scale.setScalar(s); f.castShadow = true; par.add(f); return f;
}
