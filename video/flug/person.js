// Figur auf Basis des Xbot-Skeletts, mit Kleidung aus Kapseln, Helm, Gurtzeug und Fallschirm
import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z).normalize();
// Posen im Modellraum: +x = links der Figur, +y = oben, +z = vorne
export const POSEN = {
  stehen: { lA: V(.25, -1, 0), lF: V(.15, -1, .1), lO: V(.05, -1, 0), lU: V(0, -1, 0), kopf: V(0, 1, 0) },
  sitzen: { lA: V(.25, -.8, .45), lF: V(.05, -.25, 1), lO: V(.12, -.05, 1), lU: V(.02, -1, .15), kopf: V(0, 1, .05) },
  bogen: { lA: V(1, .25, -.35), lF: V(.45, .85, -.35), lO: V(.35, -1, -.3), lU: V(.25, -.55, -.85), kopf: V(0, 1, .55) },
  schirm: { lA: V(.35, .95, .1), lF: V(.08, 1, .12), lO: V(.08, -1, .18), lU: V(.02, -1, -.05), kopf: V(0, 1, .2) },
  landen: { lA: V(.25, -.6, .55), lF: V(.1, -.15, 1), lO: V(.03, -1, .35), lU: V(.02, -1, -.25), kopf: V(0, 1, .15) },
  liegen: { lA: V(.55, -.75, -.3), lF: V(.3, -.9, .2), lO: V(.14, -.12, 1), lU: V(.1, -.55, .8), kopf: V(0, 1, .25) },
  griff: { lA: V(1, .25, -.35), lF: V(.45, .85, -.35), lO: V(.35, -1, -.3), lU: V(.25, -.55, -.85), kopf: V(0, 1, .55), rA: V(-.35, -.6, .55), rF: V(.25, .1, .95) },
};
export function mischPose(a, b, k) {
  const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const A = a[key] || spiegel(a, key), B = b[key] || spiegel(b, key); o[key] = A.clone().lerp(B, k).normalize();
  } return o;
}
function spiegel(p, key) { const base = { rA: 'lA', rF: 'lF', rO: 'lO', rU: 'lU' }[key]; const v = p[base] || p[key]; return base ? new THREE.Vector3(-v.x, v.y, v.z) : v; }

export async function ladeBasis(loader) { return await loader.loadAsync('Xbot.glb'); }

export function baueFigur(gltf, o = {}) {
  let F_mund = null;
  const root = SkeletonUtils.clone(gltf.scene);
  const B = n => root.getObjectByName('mixamorig' + n);
  const knochen = {}; root.traverse(b => { if (b.isBone) knochen[b.name] = b.quaternion.clone(); });
  const haut = new THREE.MeshStandardMaterial({ color: o.haut || '#2a2b2f', roughness: .7 });
  root.traverse(m => { if (m.isMesh) { m.material = haut; m.castShadow = true; m.frustumCulled = false; } });
  const kl = new THREE.MeshStandardMaterial({ color: o.jacke || '#e0a21a', roughness: .78 });
  const ho = new THREE.MeshStandardMaterial({ color: o.hose || '#22252b', roughness: .85 });
  const sc = new THREE.MeshStandardMaterial({ color: '#16171a', roughness: .6 });
  const grp = new THREE.Group(); grp.add(root);
  const caps = {}; const cap = (n, r, mat) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, 1, 6, 14), mat); m.castShadow = true; grp.add(m); caps[n] = { m, r }; return m; };
  for (const s of ['L', 'R']) { cap('oa' + s, .068, kl); cap('ua' + s, .058, kl); cap('os' + s, .092, ho); cap('us' + s, .07, ho); cap('fu' + s, .05, sc); }
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.165, .38, 8, 18), kl); torso.castShadow = true; grp.add(torso);
  const becken = new THREE.Mesh(new THREE.SphereGeometry(.17, 18, 12), ho); becken.scale.set(1.08, .7, .85); grp.add(becken);
  const kragen = new THREE.Mesh(new THREE.TorusGeometry(.085, .035, 8, 18), kl); grp.add(kragen);
  // Kopf: Helm mit Visier oder Pilotenmütze + Headset
  const kopf = new THREE.Group(); grp.add(kopf);
  if (o.helm !== false) {
    const helm = new THREE.Mesh(new THREE.SphereGeometry(.142, 24, 18), new THREE.MeshStandardMaterial({ color: o.helmFarbe || '#1c1e24', roughness: .25, metalness: .2 })); helm.scale.set(1, 1.08, 1.12); kopf.add(helm);
    const vis = new THREE.Mesh(new THREE.SphereGeometry(.146, 24, 12, -1.05, 2.1, 1.05, .75), new THREE.MeshStandardMaterial({ color: '#0d1420', roughness: .05, metalness: .9, envMapIntensity: 1.6 })); vis.rotation.y = 0; vis.scale.set(1, 1.08, 1.12); kopf.add(vis);
    const str = new THREE.Mesh(new THREE.BoxGeometry(.03, .02, .29), new THREE.MeshStandardMaterial({ color: o.akzent || '#ff7a1a' })); str.position.set(0, .15, 0); kopf.add(str);
  } else {
    const kopfK = new THREE.Mesh(new THREE.SphereGeometry(.12, 20, 16), new THREE.MeshStandardMaterial({ color: '#c99878', roughness: .6 })); kopfK.scale.set(.95, 1.12, 1.02); kopf.add(kopfK);
    const haar = new THREE.Mesh(new THREE.SphereGeometry(.125, 20, 12, 0, Math.PI * 2, 0, 1.45), new THREE.MeshStandardMaterial({ color: '#3b2b22', roughness: .9 })); haar.position.y = .02; haar.rotation.x = -.35; kopf.add(haar);
    const muetze = new THREE.Mesh(new THREE.SphereGeometry(.13, 20, 10, 0, Math.PI * 2, 0, 1.2), new THREE.MeshStandardMaterial({ color: '#2a3550', roughness: .8 })); muetze.position.y = .03; kopf.add(muetze);
    const schild = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .015, 20, 1, false, -1.2, 2.4), muetze.material); schild.position.set(0, .05, .08); kopf.add(schild);
    const bug = new THREE.Mesh(new THREE.TorusGeometry(.135, .012, 6, 24, Math.PI), sc); bug.rotation.z = 0; bug.position.y = .02; kopf.add(bug);
    for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .035, 16), sc); m.rotation.z = Math.PI / 2; m.position.set(s * .13, -.01, 0); kopf.add(m); }
    const glasM = new THREE.MeshStandardMaterial({ color: '#0b0d10', roughness: .08, metalness: .8 });
    for (const sx of [-1, 1]) { const gl = new THREE.Mesh(new THREE.SphereGeometry(.034, 14, 10), glasM); gl.scale.set(1.15, .85, .35); gl.position.set(sx * .045, .012, .112); kopf.add(gl); }
    const steg = new THREE.Mesh(new THREE.BoxGeometry(.03, .006, .006), sc); steg.position.set(0, .022, .118); kopf.add(steg);
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.004, .006, .11), sc); b.position.set(sx * .088, .02, .06); kopf.add(b); }
    const nase = new THREE.Mesh(new THREE.ConeGeometry(.018, .05, 8), kopfK.material); nase.rotation.x = -Math.PI / 2 + .35; nase.position.set(0, -.025, .125); kopf.add(nase);
    const mund = new THREE.Mesh(new THREE.SphereGeometry(.026, 12, 8), new THREE.MeshStandardMaterial({ color: '#3a1d18', roughness: .9 })); mund.scale.set(1.2, .35, .4); mund.position.set(0, -.068, .108); kopf.add(mund); F_mund = mund;
    const kinn = new THREE.Mesh(new THREE.SphereGeometry(.07, 14, 10), new THREE.MeshStandardMaterial({ color: '#7d5f4c', roughness: 1 })); kinn.scale.set(1.1, .7, .9); kinn.position.set(0, -.07, .05); kopf.add(kinn);
    const mic = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .14, 6), sc); mic.rotation.set(0, 0, 0); mic.rotation.x = Math.PI / 2; mic.rotation.y = .6; mic.position.set(.1, -.06, .07); kopf.add(mic);
  }
  // Gurtzeug & Container
  const rig = new THREE.Group(); grp.add(rig);
  const rigM = new THREE.MeshStandardMaterial({ color: '#1a1c20', roughness: .7 }), gurtM = new THREE.MeshStandardMaterial({ color: '#2b2f36', roughness: .6 });
  const cont = new THREE.Mesh(new THREE.BoxGeometry(.36, .5, .17), rigM); cont.position.set(0, .05, -.24); rig.add(cont);
  const contR = new THREE.Mesh(new THREE.BoxGeometry(.37, .04, .18), new THREE.MeshStandardMaterial({ color: o.akzent || '#ff7a1a' })); contR.position.set(0, .28, -.24); rig.add(contR);
  for (const s of [-1, 1]) { const g = new THREE.Mesh(new THREE.BoxGeometry(.045, .62, .025), gurtM); g.position.set(s * .1, .02, .175); g.rotation.z = s * .08; rig.add(g); }
  const brust = new THREE.Group(); rig.add(brust); brust.position.set(0, .1, .19);
  const bl = new THREE.Mesh(new THREE.BoxGeometry(.13, .035, .02), gurtM), br = bl.clone(); bl.position.x = .065; br.position.x = -.065; brust.add(bl, br);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(.04, .045, .03), new THREE.MeshStandardMaterial({ color: '#b9bcc2', metalness: .9, roughness: .3 })); brust.add(buckle);
  const griffM = new THREE.MeshStandardMaterial({ color: '#ff5a10', roughness: .5, emissive: '#ff3a00', emissiveIntensity: .15 });
  const griff = new THREE.Mesh(new THREE.BoxGeometry(.07, .035, .05), griffM); griff.position.set(-.17, -.12, .1); rig.add(griff);
  const beinGurt = []; for (const s of ['L', 'R']) { const t = new THREE.Mesh(new THREE.TorusGeometry(.105, .016, 6, 20), gurtM); grp.add(t); beinGurt.push(t); }
  rig.visible = o.rig !== false;
  const tmp = { a: new THREE.Vector3(), b: new THREE.Vector3(), q: new THREE.Quaternion(), qp: new THREE.Quaternion(), up: new THREE.Vector3(0, 1, 0) };
  const wp = n => B(n).getWorldPosition(new THREE.Vector3());
  const aim = (bn, cn, dirModel) => {
    const b = B(bn), c = B(cn); const pb = b.getWorldPosition(tmp.a), pc = c.getWorldPosition(tmp.b);
    const cur = pc.clone().sub(pb).normalize(); const want = dirModel.clone().applyQuaternion(root.getWorldQuaternion(new THREE.Quaternion())).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(cur, want); const bw = b.getWorldQuaternion(new THREE.Quaternion());
    const nw = q.multiply(bw); const pw = b.parent.getWorldQuaternion(new THREE.Quaternion()); b.quaternion.copy(pw.invert().multiply(nw)); b.updateMatrixWorld(true);
  };
  const setze = (m, a, b, r, extra = 0) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(tmp.up, d.normalize()); m.scale.set(1, Math.max(.01, (L + extra) / 1), 1); m.scale.y = Math.max(.01, L / (1 + 2 * r) + .0); m.scale.set(1, 1, 1); m.geometry.dispose?.(); };
  const segment = (key, a, b, r, ext = .02) => { const c = caps[key]; const d = b.clone().sub(a), L = d.length(); c.m.position.copy(a).add(b).multiplyScalar(.5); c.m.quaternion.setFromUnitVectors(tmp.up, d.clone().normalize()); c.m.scale.set(1, Math.max(.01, L + ext * 2) / 1, 1); c.m.scale.y = (L + ext) / 1; };
  // Kapseln haben Länge 1 + 2r; wir skalieren nur den Zylinderteil näherungsweise über y
  for (const k in caps) { const c = caps[k]; const g = new THREE.CapsuleGeometry(c.r, 1, 6, 14); c.m.geometry = g; }
  function pose(P, extra = {}) {
    root.traverse(b => { if (b.isBone && knochen[b.name]) b.quaternion.copy(knochen[b.name]); });
    root.updateMatrixWorld(true);
    const f = k => P[k] || spiegel(P, k);
    if (extra.spine) { for (const n of ['Spine', 'Spine1', 'Spine2']) { const b = B(n); b.rotateX(extra.spine); } root.updateMatrixWorld(true); }
    aim('Head', 'HeadTop_End', f('kopf'));
    aim('LeftArm', 'LeftForeArm', f('lA')); aim('LeftForeArm', 'LeftHand', f('lF'));
    aim('RightArm', 'RightForeArm', f('rA')); aim('RightForeArm', 'RightHand', f('rF'));
    aim('LeftUpLeg', 'LeftLeg', f('lO')); aim('LeftLeg', 'LeftFoot', f('lU'));
    aim('RightUpLeg', 'RightLeg', f('rO')); aim('RightLeg', 'RightFoot', f('rU'));
    const foot = V(0, -.35, 1); for (const s of ['Left', 'Right']) aim(s + 'Foot', s + 'ToeBase', (P.fuss || foot).clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), 0));
    kleid();
  }
  function kleid() {
    grp.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(grp.matrixWorld).invert();
    const L = n => wp(n).applyMatrix4(inv);
    for (const [s, S] of [['L', 'Left'], ['R', 'Right']]) {
      const sh = L(S + 'Arm'), el = L(S + 'ForeArm'), ha = L(S + 'Hand'), hi = L(S + 'UpLeg'), kn = L(S + 'Leg'), ft = L(S + 'Foot'), to = L(S + 'ToeBase');
      lage(caps['oa' + s].m, sh, el, caps['oa' + s].r); lage(caps['ua' + s].m, el, ha.clone().lerp(el, .12), caps['ua' + s].r);
      lage(caps['os' + s].m, hi, kn, caps['os' + s].r); lage(caps['us' + s].m, kn, ft.clone().lerp(kn, -.05), caps['us' + s].r); lage(caps['fu' + s].m, ft, to.clone().lerp(ft, -.35), caps['fu' + s].r);
      const bg = beinGurt[s === 'L' ? 0 : 1]; bg.position.copy(hi.clone().lerp(kn, .18)); bg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), kn.clone().sub(hi).normalize()); bg.visible = rig.visible;
    }
    const hip = L('Hips'), neck = L('Neck'), la = L('LeftArm'), ra = L('RightArm'), hd = L('Head'), top = L('HeadTop_End');
    const y = neck.clone().sub(hip).normalize(), x = la.clone().sub(ra); x.sub(y.clone().multiplyScalar(x.dot(y))).normalize(); const z = new THREE.Vector3().crossVectors(x, y);
    const m4 = new THREE.Matrix4().makeBasis(x, y, z);
    torso.quaternion.setFromRotationMatrix(m4); torso.position.copy(hip).lerp(neck, .5); torso.scale.set(1.12, (neck.distanceTo(hip) + .02) / .71, .78);
    becken.quaternion.copy(torso.quaternion); becken.position.copy(hip).addScaledVector(y, .02);
    kragen.quaternion.copy(torso.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2)); kragen.position.copy(neck);
    rig.quaternion.copy(torso.quaternion); rig.position.copy(torso.position);
    const hx = top.clone().sub(hd).normalize();
    const kq = new THREE.Quaternion().setFromRotationMatrix(B('Head').matrixWorld); const gq = grp.getWorldQuaternion(new THREE.Quaternion()).invert();
    kopf.quaternion.copy(gq.multiply(kq)); kopf.position.copy(hd).addScaledVector(hx, .1);
    // Kopf-Knochen ist in Xbot um 0.01 skaliert gedreht -> Ausrichtung über Torso-Rahmen ableiten
    const kz = z.clone(); const ky = hx; const kx = new THREE.Vector3().crossVectors(ky, kz).normalize(); const kz2 = new THREE.Vector3().crossVectors(kx, ky);
    kopf.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(kx, ky, kz2));
    F.kopfPos = kopf.position.clone(); F.torsoBasis = { x, y, z };
  }
  function lage(m, a, b, r) { const d = b.clone().sub(a), Lg = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(tmp.up, d.normalize()); m.scale.set(1, Math.max(.05, Lg / 1), 1); }
  const F = { mund: F_mund, grp, root, pose, rig, brust, bl, br, griff, kopf, caps, torso, B, wp };
  pose(POSEN.stehen);
  return F;
}

// ---------- Fallschirm (Flächenschirm) ----------
export function baueSchirm() {
  const S = new THREE.Group();
  const zellen = 9, spann = 7.2, tiefe = 2.6, dick = .38;
  const farben = ['#d9262c', '#f2f2f2', '#d9262c', '#1f3c88', '#f2f2f2', '#1f3c88', '#d9262c', '#f2f2f2', '#d9262c'];
  const kappe = new THREE.Group(); S.add(kappe);
  const prof = new THREE.Shape(); prof.moveTo(-tiefe / 2, 0); prof.bezierCurveTo(-tiefe / 2, dick * .9, -tiefe * .1, dick, tiefe * .15, dick * .85); prof.bezierCurveTo(tiefe * .35, dick * .6, tiefe * .5, dick * .15, tiefe / 2, 0); prof.lineTo(-tiefe / 2, 0);
  const R = 9; // Bogenradius der Kappe
  for (let i = 0; i < zellen; i++) {
    const w = spann / zellen, a = ((i + .5) / zellen - .5) * spann / R;
    const g = new THREE.ExtrudeGeometry(prof, { depth: w * .985, bevelEnabled: true, bevelThickness: .04, bevelSize: .05, bevelSegments: 2, curveSegments: 10 });
    g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: farben[i], roughness: .7, side: THREE.DoubleSide }));
    m.position.set(Math.sin(a) * R, Math.cos(a) * R - R, 0); m.rotation.z = -a; m.castShadow = true; kappe.add(m);
  }
  // Leinen: von der Kappenunterseite zu den Tragegurten (y = -4.6)
  const pts = [];
  for (let i = 0; i <= zellen; i++) { const a = (i / zellen - .5) * spann / R; for (const zz of [-1, -.2, .7]) { pts.push(new THREE.Vector3(Math.sin(a) * R, Math.cos(a) * R - R, zz), new THREE.Vector3(Math.sign(Math.sin(a) || 1) * .22, -4.55, zz > 0 ? .06 : -.06)); } }
  const lg = new THREE.BufferGeometry().setFromPoints(pts); const linien = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: '#d8d8d8', transparent: true, opacity: .75 })); S.add(linien);
  S.userData = { kappe, linien, R, spann };
  return S;
}
