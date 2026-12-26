// Kleines Hochdecker-Flugzeug (eigene Konstruktion) mit Kabine, Tür, Cockpit
import * as THREE from 'three';

const PROFIL = [[.05, -4.9], [.16, -4.4], [.3, -3.4], [.48, -2.2], [.68, -1.0], [.78, -.1], [.8, .6], [.78, 1.3], [.7, 2.0], [.6, 2.6], [.5, 3.05], [.34, 3.45], [.12, 3.65]];
const Y0 = -4.9, Y1 = 3.65;
const vOf = y => { // Bogenlängen-Parameter der Lathe-uv (näherungsweise linear über Punkte)
  for (let i = 0; i < PROFIL.length - 1; i++) { const [, a] = PROFIL[i], [, b] = PROFIL[i + 1]; if (y >= a && y <= b) return (i + (y - a) / (b - a)) / (PROFIL.length - 1); }
  return y < Y0 ? 0 : 1;
};
// Fenster in (u, y)-Koordinaten. u = phi/2pi: .25 = linke Seite (+x), .75 = rechte Seite (-x), .5 = oben
const FENSTER = [
  { u0: .322, u1: .678, y0: .98, y1: 1.88 },                 // Frontscheibe (gross)
  { u0: .228, u1: .318, y0: -.25, y1: 1.3 }, { u0: .682, u1: .772, y0: -.25, y1: 1.3 },   // vordere Seitenfenster
  { u0: .25, u1: .34, y0: -1.3, y1: -.42 }, { u0: .66, u1: .75, y0: -1.3, y1: -.42 },   // hintere Seitenfenster
];
export const TUER = { u0: .555, u1: .775, y0: -.3, y1: 1.0 };   // rechte Tür (unter dem Flügel)

function rumpfTex(innen, mitTuerLoch) {
  const W = 1024, H = 1024, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  g.fillStyle = innen ? '#5a5d63' : '#eef0f2'; g.fillRect(0, 0, W, H);
  if (!innen) {
    // Zierstreifen
    const band = (u0, u1, col) => { g.fillStyle = col; g.fillRect(0, (1 - u1) * H, W, (u1 - u0) * H); };
    for (const [a, b, c] of [[.16, .19, '#c8202a'], [.2, .215, '#1b2f5e'], [.81, .84, '#c8202a'], [.785, .8, '#1b2f5e']]) { g.fillStyle = c; g.fillRect(0, 0, 0, 0); }
    g.save(); g.rotate(0);
    for (const [u0, u1, col] of [[.165, .19, '#c8202a'], [.195, .21, '#1b2f5e'], [.81, .835, '#c8202a'], [.79, .805, '#1b2f5e']]) { g.fillStyle = col; g.fillRect(u0 * W, 0, (u1 - u0) * W, H * vOf(2.4)); }
    g.restore();
    g.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < 14; i++) g.fillRect(0, vOf(-4.5 + i * .55) * H, W, 2);   // Blechnähte
    // Kennzeichen
    g.save(); g.fillStyle = '#1b2f5e'; g.font = '900 46px Inter'; g.textAlign = 'center';
    for (const u of [.25, .75]) { g.save(); g.translate(u * W, vOf(-2.6) * H); g.rotate(u < .5 ? -Math.PI / 2 : Math.PI / 2); g.fillText('D-EKRA', 0, 16); g.restore(); }
    g.restore();
  } else {
    g.fillStyle = '#b9b4aa'; g.fillRect(0, 0, W, H);
    const im = g.getImageData(0, 0, W, H); for (let i = 0; i < im.data.length; i += 4) { const n = (Math.random() - .5) * 14; im.data[i] += n; im.data[i + 1] += n; im.data[i + 2] += n; } g.putImageData(im, 0, 0);
    g.fillStyle = 'rgba(0,0,0,.10)'; for (let i = 0; i < 14; i++) g.fillRect(0, vOf(-4.2 + i * .55) * H, W, 3);           // Verkleidungsnähte
    g.fillStyle = 'rgba(0,0,0,.06)'; for (const u of [.2, .3, .7, .8]) g.fillRect(u * W, 0, 3, H);
    g.fillStyle = '#5b5852'; g.fillRect(0, 0, W * .2, H); g.fillRect(W * .8, 0, W * .2, H);                                 // untere Seitenwände dunkler
    g.fillStyle = '#1a1a1c'; for (const f of FENSTER) { g.beginPath(); g.roundRect(f.u0 * W - 9, vOf(f.y0) * H - 9, (f.u1 - f.u0) * W + 18, (vOf(f.y1) - vOf(f.y0)) * H + 18, 24); g.fill(); }  // Gummidichtung
  }
  // Fensterlöcher (alpha)
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
  const loch = (f, r = 18) => { g.beginPath(); g.roundRect(f.u0 * W, vOf(f.y0) * H, (f.u1 - f.u0) * W, (vOf(f.y1) - vOf(f.y0)) * H, r); g.fill(); };
  for (const f of FENSTER) loch(f);
  if (mitTuerLoch) loch(TUER, 6);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.flipY = false; return t;
}

function instrumenteTex() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const g = cv.getContext('2d');
  g.fillStyle = '#1d1f24'; g.fillRect(0, 0, 1024, 256);
  const uhr = (x, y, r, a, warn) => {
    g.fillStyle = '#0b0c0e'; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#555'; g.lineWidth = 4; g.stroke();
    g.strokeStyle = '#ddd'; g.lineWidth = 2; for (let i = 0; i < 24; i++) { const w = i / 24 * Math.PI * 2; g.beginPath(); g.moveTo(x + Math.cos(w) * r * .8, y + Math.sin(w) * r * .8); g.lineTo(x + Math.cos(w) * r * .92, y + Math.sin(w) * r * .92); g.stroke(); }
    if (warn) { g.strokeStyle = '#d33'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, r * .86, -.6, .2); g.stroke(); }
    g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r * .75, y + Math.sin(a) * r * .75); g.stroke();
  };
  [[150, 90, -1], [290, 90, .4], [430, 90, 2.2], [150, 200, 1], [290, 200, -2], [430, 200, .7]].forEach(([x, y, a], i) => uhr(x, y, 52, a, i === 5));
  g.fillStyle = '#0a1a14'; g.fillRect(560, 40, 260, 170); g.fillStyle = '#2f8f5f'; for (let i = 0; i < 6; i++) g.fillRect(580, 60 + i * 24, 120 + (i * 37) % 100, 8);
  for (let i = 0; i < 4; i++) uhr(880 + (i % 2) * 90, 80 + Math.floor(i / 2) * 100, 36, i, i === 1);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function airfoil(sehne, dicke) {
  const s = new THREE.Shape(); s.moveTo(-sehne * .5, 0);
  s.bezierCurveTo(-sehne * .5, dicke * .8, -sehne * .2, dicke, 0, dicke * .9); s.bezierCurveTo(sehne * .25, dicke * .75, sehne * .45, dicke * .2, sehne * .5, 0);
  s.bezierCurveTo(sehne * .2, -dicke * .15, -sehne * .3, -dicke * .25, -sehne * .5, 0); return s;
}

export function baueFlugzeug() {
  const F = new THREE.Group(); F.name = 'flugzeug';
  const lack = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .35, metalness: .15 });
  const rot = new THREE.MeshStandardMaterial({ color: '#c8202a', roughness: .4, metalness: .1 });
  const dunkel = new THREE.MeshStandardMaterial({ color: '#25282e', roughness: .6, metalness: .3 });
  const pts = PROFIL.map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(pts, 64); geo.rotateX(Math.PI / 2);
  const aussen = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: rumpfTex(false, true), alphaTest: .5, roughness: .32, metalness: .12, side: THREE.FrontSide }));
  const innen = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: rumpfTex(true, true), alphaTest: .5, roughness: .9, side: THREE.BackSide }));
  F.add(aussen, innen);
  // Tür: Teilstück des Rumpfes, Scharnier vorne
  const rAt = y => { for (let i = 0; i < PROFIL.length - 1; i++) { const [ra, a] = PROFIL[i], [rb, b] = PROFIL[i + 1]; if (y >= a && y <= b) return ra + (rb - ra) * (y - a) / (b - a); } return .5; };
  const tp = []; for (let k = 0; k <= 10; k++) { const y = TUER.y0 + (TUER.y1 - TUER.y0) * k / 10; tp.push(new THREE.Vector2(rAt(y) + .012, y)); }
  const dgeo = new THREE.LatheGeometry(tp, 24, TUER.u0 * Math.PI * 2, (TUER.u1 - TUER.u0) * Math.PI * 2);
  dgeo.rotateX(Math.PI / 2);
  dgeo.computeVertexNormals();
  { const uv = dgeo.attributes.uv; for (let i = 0; i < uv.count; i++) { const k = Math.round(uv.getY(i) * 10); uv.setXY(i, TUER.u0 + uv.getX(i) * (TUER.u1 - TUER.u0), vOf(TUER.y0 + (TUER.y1 - TUER.y0) * k / 10)); } }
  const tex = rumpfTex(false, false); const dmat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .5, roughness: .35, metalness: .1, side: THREE.DoubleSide });
  dmat.side = THREE.FrontSide; const tuerMesh = new THREE.Mesh(dgeo, dmat);
  const tuerInnen = new THREE.Mesh(dgeo, new THREE.MeshStandardMaterial({ map: rumpfTex(true, false), alphaTest: .5, roughness: .9, side: THREE.BackSide }));
  const tuer = new THREE.Group(); const hinge = new THREE.Vector3(-.78, .05, TUER.y1); tuer.position.copy(hinge); tuerMesh.position.copy(hinge).multiplyScalar(-1); tuerInnen.position.copy(tuerMesh.position); tuer.add(tuerMesh, tuerInnen);
  // Türfenster als Rahmen-Loch: einfache dunkle Glasscheibe
  F.add(tuer); F.userData.tuer = tuer;
  // Flügel (Hochdecker)
  const wg = new THREE.ExtrudeGeometry(airfoil(1.55, .2), { depth: 11, bevelEnabled: false }); wg.translate(0, 0, -5.5); wg.rotateY(Math.PI / 2);
  const fl = new THREE.Mesh(wg, lack); fl.position.set(0, .82, .7); fl.rotation.x = 0; F.add(fl);
  for (const s of [-1, 1]) { const tip = new THREE.Mesh(new THREE.BoxGeometry(.05, .1, 1.3), rot); tip.position.set(s * 5.52, .86, .7); F.add(tip); }
  // Streben
  for (const s of [-1, 1]) { const a = new THREE.Vector3(s * .62, -.45, .9), b = new THREE.Vector3(s * 2.9, .8, .75); const st = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, a.distanceTo(b), 8), lack); st.position.copy(a).add(b).multiplyScalar(.5); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); F.add(st); }
  // Leitwerk
  const fin = new THREE.Shape(); fin.moveTo(0, 0); fin.lineTo(1.4, 0); fin.lineTo(.6, 1.55); fin.lineTo(.05, 1.55); fin.lineTo(-.1, .2);
  const fg = new THREE.ExtrudeGeometry(fin, { depth: .07, bevelEnabled: false }); fg.translate(0, 0, -.035); fg.rotateY(Math.PI / 2);
  const finM = new THREE.Mesh(fg, lack); finM.position.set(0, .1, -3.6); finM.rotation.y = Math.PI; F.add(finM);
  const finStr = new THREE.Mesh(new THREE.BoxGeometry(.075, .25, 1.1), rot); finStr.position.set(0, 1.0, -4.3); finStr.rotation.x = -.45; F.add(finStr);
  const hg = new THREE.ExtrudeGeometry(airfoil(1.05, .09), { depth: 3.6, bevelEnabled: false }); hg.translate(0, 0, -1.8); hg.rotateY(Math.PI / 2);
  const hs = new THREE.Mesh(hg, lack); hs.position.set(0, .08, -4.35); F.add(hs);
  // Motorhaube, Spinner, Propeller
  const sp = new THREE.Mesh(new THREE.ConeGeometry(.17, .35, 20), rot); sp.rotation.x = Math.PI / 2; sp.position.set(0, -.02, 3.85); F.add(sp);
  const prop = new THREE.Group(); prop.position.set(0, -.02, 3.72);
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.13, 1.85, .03), dunkel); b.rotation.z = i * Math.PI; b.position.y = 0; b.geometry.translate(0, .92, 0); prop.add(b); }
  const disc = new THREE.Mesh(new THREE.CircleGeometry(.95, 40), new THREE.MeshBasicMaterial({ color: '#222', transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide })); prop.add(disc);
  F.add(prop); F.userData.prop = prop;
  // Fahrwerk
  for (const s of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(.06, .9, .12), dunkel); leg.position.set(s * .9, -.95, .5); leg.rotation.z = s * .6; F.add(leg); const w = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .14, 18), dunkel); w.rotation.z = Math.PI / 2; w.position.set(s * 1.15, -1.3, .5); F.add(w); }
  const nl = new THREE.Mesh(new THREE.BoxGeometry(.06, .7, .06), dunkel); nl.position.set(0, -.85, 3.0); F.add(nl); const nw = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .1, 16), dunkel); nw.rotation.z = Math.PI / 2; nw.position.set(0, -1.2, 3.0); F.add(nw);
  // Auspuff (Feuerquelle)
  F.userData.feuer = [new THREE.Vector3(.35, -.35, 2.9), new THREE.Vector3(-.3, -.4, 2.8), new THREE.Vector3(0, -.5, 2.6)];
  // Hülle vergrössern (Kabine breiter/höher/länger); Innenraum kommt aus kabine.js in Menschenmassstab
  const huelle = new THREE.Group(); huelle.scale.set(1.25, 1.25, 1.2);
  for (const c of [...F.children]) huelle.add(c); F.add(huelle);
  F.userData.feuer = F.userData.feuer.map(p => p.clone().multiply(new THREE.Vector3(1.25, 1.25, 1.2)));
  F.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return F;
  // ---------- alter Innenraum (unbenutzt) ----------
  const innenM = new THREE.MeshStandardMaterial({ color: '#3c3f45', roughness: .9 });
  const boden = new THREE.Mesh(new THREE.BoxGeometry(1.4, .05, 4), innenM); boden.position.set(0, -.62, .2); F.add(boden);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(1.42, .42, .2), new THREE.MeshStandardMaterial({ color: '#2a2c31', roughness: .8 })); panel.position.set(0, .02, 1.72); F.add(panel);
  const pf = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .33), new THREE.MeshStandardMaterial({ map: instrumenteTex(), roughness: .5, emissive: '#ffffff', emissiveMap: instrumenteTex(), emissiveIntensity: .08 })); pf.position.set(0, .02, 1.615); pf.rotation.y = Math.PI; F.add(pf);
  const blend = new THREE.Mesh(new THREE.BoxGeometry(1.42, .06, .35), innenM); blend.position.set(0, .25, 1.62); F.add(blend);
  const warn = new THREE.Mesh(new THREE.CircleGeometry(.025, 16), new THREE.MeshBasicMaterial({ color: '#ff2a1a' })); warn.position.set(-.05, .2, 1.605); warn.rotation.y = Math.PI; F.add(warn); F.userData.warn = warn;
  for (const s of [-1, 1]) { // Steuerhörner
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .3, 8), dunkel); sh.rotation.x = Math.PI / 2; sh.position.set(s * .33, -.05, 1.5); F.add(sh);
    const h = new THREE.Mesh(new THREE.TorusGeometry(.12, .018, 8, 20, Math.PI), dunkel); h.position.set(s * .33, -.05, 1.35); h.rotation.z = Math.PI; F.add(h); }
  // Sitze
  const sitzM = new THREE.MeshStandardMaterial({ color: '#4a3b33', roughness: .85 });
  for (const [x, z] of [[.33, .35], [-.33, .35], [.33, -.75], [-.33, -.75]]) {
    const sitz = new THREE.Mesh(new THREE.BoxGeometry(.46, .12, .5), sitzM); sitz.position.set(x, -.38, z); F.add(sitz);
    const lehne = new THREE.Mesh(new THREE.BoxGeometry(.46, .7, .1), sitzM); lehne.position.set(x, -.02, z - .28); lehne.rotation.x = -.15; F.add(lehne);
  }
  // Fallschirm-Taschen hinten
  const tasche = new THREE.Mesh(new THREE.BoxGeometry(.4, .3, .55), new THREE.MeshStandardMaterial({ color: '#1f2a1f', roughness: .9 })); tasche.position.set(-.3, -.4, -.8); tasche.rotation.y = .2; F.add(tasche); F.userData.tasche = tasche;
  F.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  return F;
}
