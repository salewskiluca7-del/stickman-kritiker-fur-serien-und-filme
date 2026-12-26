// "What if your plane was about to explode?" – realistischer 3D-Stil, POV
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FELD, TAL, hoehe, gelaende, wald, stromleitung, himmel, wolken, puffTex, rng, LEITUNG } from './welt.js';
import { baueFlugzeug } from './flugzeug.js';
import { baueKabine } from './kabine.js';
import { sonneFoto } from './welt.js';
import { ladeBasis, baueFigur, baueSchirm, POSEN, mischPose } from './person.js';

const W = 720, H = 1280;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a)), sm = k => k * k * (3 - 2 * k), smr = k => k * k * k * (k * (k * 6 - 15) + 10);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

const BEL = 1.0;
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, powerPreference: 'high-performance', logarithmicDepthBuffer: true });
renderer.setSize(W, H, false); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = BEL;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(62, W / H, .03, 60000); scene.add(cam);
// Sonne des echten Himmelsfotos hinter/über das Flugzeug drehen (Azimut atan2(x,z) = -154°)
const PHI_ZIEL = -154 * Math.PI / 180, sf0 = sonneFoto(), DREH = PHI_ZIEL - Math.atan2(sf0.x, sf0.z);
const SONNE = himmel(scene, renderer, DREH, window.VZ ?? 1).normalize();
scene.fog = new THREE.FogExp2('#aab6c8', .000042);
const sun = new THREE.DirectionalLight('#fff4e4', 2.4); sun.position.copy(SONNE).multiplyScalar(100); scene.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; sc.left = sc.bottom = -14; sc.right = sc.top = 14; sc.near = 1; sc.far = 400; sun.shadow.bias = -.0004;
scene.add(new THREE.HemisphereLight('#bcd3ee', '#5a5248', .35));

// ---------- Welt ----------
const fern = gelaende(90000, 360, 0, 0, -10, 'fern'); scene.add(fern);
const terrain = gelaende(40000, 640, 0, 0, -1.5, 'mittel'); scene.add(terrain);
const nah = gelaende(6000, 400, 0, 0, 0, 'nah'); scene.add(nah);
const baeume = wald(9000, 1500); scene.add(baeume);
const leitung = stromleitung(); scene.add(leitung);
{ // 3D-Grashalme am Landepunkt
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-.006, 0, 0, .006, 0, 0, 0, 1, 0], 3)); g.computeVertexNormals();
  const n = 140000, I = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), n), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), r = rng(21);
  const mx = FELD.x + 20, mz = FELD.z + 10;
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 22, x = mx + Math.cos(a) * d, z = mz + Math.sin(a) * d, h = .12 + r() * .22;
    q.setFromEuler(new THREE.Euler((r() - .5) * .6, r() * 6.283, (r() - .5) * .6)); m4.compose(v3(x, hoehe(x, z) - .02, z), q, v3(1 + r(), h, 1)); I.setMatrixAt(i, m4);
    c.setHSL(.19 + r() * .08, .4 + r() * .2, .26 + r() * .16); I.setColorAt(i, c); }
  I.receiveShadow = true; scene.add(I); }
const wolk = wolken(scene, 80);

// ---------- Flugzeug & Bahn ----------
const flz = baueFlugzeug(); scene.add(flz);
const kab = baueKabine(); flz.add(kab); flz.userData.warn = kab.userData.warn;
{ const pr = flz.userData.prop; pr.children[0].visible = pr.children[1].visible = false; pr.children[2].material.opacity = .22; }
const E = v3(FELD.x - 400, 2700, FELD.z - 900);           // Absprungpunkt
const T_EX = 33.9, T_BOOM = 54.84, VZ = 55;
function flugBahn(t) {
  const dt = t - T_EX;
  let y = t < 9.8 ? 3300 : 3300 - (t - 9.8) * 25 + Math.sin(t * 1.3) * 1.5;
  let x = E.x + (dt > 0 ? -dt * dt * .9 : 0), z = E.z + dt * VZ;
  return v3(x, y, z);
}
function flugMatrix(t, ziel = new THREE.Object3D()) {
  const p = flugBahn(t), p2 = flugBahn(t + .3); ziel.position.copy(p);
  const d = p2.sub(p).normalize(); ziel.quaternion.setFromUnitVectors(v3(0, 0, 1), d);
  const bank = (t > T_EX ? -.35 * seg(t, T_EX, T_EX + 4) : 0) + Math.sin(t * 2.1) * .015 + (t > 9.8 ? Math.sin(t * 3.3) * .03 : 0);
  ziel.rotateZ(bank); ziel.rotateX(Math.sin(t * 1.7) * .01 + (t > 9.8 ? .04 : 0)); return ziel;
}
const hilf = new THREE.Object3D();
wolk.children.forEach(cl => { const dx = cl.position.x - E.x, dz = clamp(cl.position.z, E.z - 2200, E.z + 1600) - cl.position.z; if (Math.hypot(dx, dz) < 2600) cl.visible = false; });
const lokalZuWelt = (t, lp) => { flugMatrix(t, hilf); hilf.updateMatrixWorld(true); return lp.clone().applyMatrix4(hilf.matrixWorld); };

// ---------- Figuren ----------
const loader = new GLTFLoader();
const basis = await ladeBasis(loader);
const ich = baueFigur(basis, { haut: '#5b5f66', jacke: '#e3a21c', hose: '#23262c', akzent: '#ff6a10' }); scene.add(ich.grp);
const pilot = baueFigur(basis, { jacke: '#c9d3df', hose: '#2c3442', helm: false, haut: '#c99878', rig: false }); flz.add(pilot.grp);
const schirm = baueSchirm(); scene.add(schirm);
// Sitzpositionen im Flugzeug (Hüfte ~ 0.96 über dem Fuß in der Grundpose)
const ZS = window.ZS ?? 1;
const HUEFTE = 1.0, SITZ_Y = -.3, SITZ_Z = .97;
pilot.grp.position.set(.4, SITZ_Y - HUEFTE, SITZ_Z); pilot.pose(POSEN.sitzen);

// ---------- Effekte ----------
const tFeuer = puffTex(5, .35), tRauch = puffTex(8), tRauch2 = puffTex(9);
function spritePool(n, tex, add) {
  const arr = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: !add, toneMapped: !add })); s.visible = false; scene.add(s); arr.push(s); } return arr;
}
const feuerS = spritePool(70, tFeuer, true), rauchS = spritePool(170, tRauch, false), boomS = spritePool(60, tFeuer, true), boomR = spritePool(60, tRauch2, false), saeule = spritePool(70, tRauch, false), kabRauch = spritePool(30, tRauch, false);
const truemmer = []; for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.6 + (i % 3) * .5, .08, .4 + (i % 4) * .3), new THREE.MeshStandardMaterial({ color: i % 3 ? '#e8e8ea' : '#2a2a2e', roughness: .5 })); m.visible = false; scene.add(m); truemmer.push(m); }
const R = rng(5); const RN = [...Array(400)].map(() => R());
const feuerLicht = new THREE.PointLight('#ff7a2a', 0, 40, 2); scene.add(feuerLicht);
const boomLicht = new THREE.PointLight('#ffb060', 0, 3000, 1.2); scene.add(boomLicht);
const warnLicht = new THREE.PointLight('#ff2a1a', 0, 3, 2); flz.add(warnLicht); warnLicht.position.set(-.2, .1, 1.45);
// Fahrtwind-Streifen (Kameraraum)
const streifen = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .0, depthWrite: false, blending: THREE.AdditiveBlending })); cam.add(streifen);
{ const p = []; for (let i = 0; i < 60; i++) { const x = (RN[i] - .5) * 3, y = (RN[i + 60] - .5) * 5, z = -1.5 - RN[i + 120] * 3; p.push(x, y, z, x, y + .6, z); } streifen.geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }
const CRASH = v3(FELD.x - 780, 0, FELD.z + 300); CRASH.y = hoehe(CRASH.x, CRASH.z);

function effekte(t, sicht) {
  // Feuer am Motor + Rauchfahne (Weltraum)
  const brennt = t > 8.9 && t < T_BOOM;
  let fi = 0;
  if (brennt && sicht.feuer) {
    const fp = flz.userData.feuer;
    for (let k = 0; k < 60; k++) {
      const s = feuerS[fi++]; const age = ((t * 3 + RN[k]) % 1) * .55; const te = t - age; const lp = fp[k % 3].clone().add(v3((RN[k + 7] - .5) * .25, (RN[k + 9] - .3) * .2, 0));
      lp.z -= age * 2.5; lp.y += age * .6; const wp = lokalZuWelt(te, lp).add(flugBahn(t).sub(flugBahn(te)).multiplyScalar(age > 0 ? 1 : 0));
      const st = Math.min(1, (t - 8.9) / .7); s.position.copy(lokalZuWelt(t, lp)); const sz = (.9 + age * 4.5) * st * (sicht.kabine ? .45 : 1); s.scale.set(sz, sz, 1);
      s.material.color.setRGB(lerp(2.6, 1.5, age / .55), lerp(1.35, .35, age / .55), lerp(.3, .03, age / .55)); s.material.opacity = (1 - age / .55) * .95; s.visible = true;
    }
    feuerLicht.position.copy(lokalZuWelt(t, v3(0, -.35, 3.4))); feuerLicht.intensity = (sicht.kabine ? 1.5 : 30) * (1 + .3 * Math.sin(t * 40)) * Math.min(1, (t - 8.9));
  } else feuerLicht.intensity = 0;
  for (; fi < feuerS.length; fi++) feuerS[fi].visible = false;
  let ri = 0;
  if (t > 8.6 && sicht.rauch) {
    const dt = .05, N = 170;
    for (let k = 0; k < N; k++) {
      const te = Math.floor(t / dt) * dt - k * dt; if (te < 8.6 || te > T_BOOM) continue; const age = t - te;
      const s = rauchS[ri++]; if (!s) break;
      const p = lokalZuWelt(te, v3((RN[k % 300] - .5) * .3, -.3, 2.6)); p.y += age * 1.6; p.x += (RN[(k + 3) % 300] - .5) * age * 1.2; p.z += (RN[(k + 5) % 300] - .5) * age * 1.2;
      const sz = (te > 9.8 ? 2.2 + age * 5 : 1 + age * 1.5); s.scale.set(sz, sz, 1); s.position.copy(p);
      const dunkel = .07 + Math.min(.3, age * .03); s.material.color.setRGB(dunkel, dunkel, dunkel * 1.05); s.material.opacity = Math.max(0, .85 - age * .09) * (te > 9.8 ? 1 : .4); s.material.rotation = RN[k % 300] * 6; s.visible = true;
    }
  }
  for (; ri < rauchS.length; ri++) rauchS[ri].visible = false;
  // Explosion
  const bp = flugBahn(T_BOOM); const ba = t - T_BOOM;
  if (ba > 0 && sicht.boom) {
    for (let k = 0; k < boomS.length; k++) {
      const s = boomS[k], d = v3(RN[k] - .5, RN[k + 50] - .4, RN[k + 100] - .5).normalize(); const r = 95 * (1 - Math.exp(-ba * 3)) * (.4 + RN[k + 150] * .6);
      s.position.copy(bp).addScaledVector(d, r); const sz = (35 + RN[k + 200] * 55) * (.4 + Math.min(1.4, ba * 1.6)); s.scale.set(sz, sz, 1);
      s.material.color.setRGB(lerp(3, 1.4, Math.min(1, ba * .6)), lerp(1.7, .3, Math.min(1, ba * .8)), lerp(.45, .03, Math.min(1, ba * 1.5))); s.material.opacity = Math.max(0, 1 - ba * .55); s.visible = s.material.opacity > 0;
    }
    for (let k = 0; k < boomR.length; k++) {
      const s = boomR[k], d = v3(RN[k + 3] - .5, RN[k + 53] - .3, RN[k + 103] - .5).normalize(); const r = 110 * (1 - Math.exp(-ba * 1.5)) * (.5 + RN[k + 153] * .6) + ba * 2;
      s.position.copy(bp).addScaledVector(d, r); s.position.y += ba * 3; const sz = (45 + RN[k + 203] * 60) * Math.min(2.5, .3 + ba * .8); s.scale.set(sz, sz, 1);
      const g = .08 + Math.min(.12, ba * .02); s.material.color.setRGB(g, g, g); s.material.opacity = Math.min(.9, ba * 2) * Math.max(0, 1 - ba * .08); s.visible = ba > .15;
    }
    truemmer.forEach((m, k) => { const d = v3(RN[k + 11] - .5, RN[k + 31] * .8, RN[k + 71] - .5).normalize(); const v = 45 + RN[k + 91] * 50; m.position.copy(bp).addScaledVector(d, v * ba); m.position.y -= 4.9 * ba * ba; m.rotation.set(ba * (3 + k), ba * (2 + k % 4), ba); m.visible = true; m.scale.setScalar(4); });
    boomLicht.position.copy(bp); boomLicht.intensity = Math.max(0, 1 - ba * .7) * 4e5;
  } else { boomS.forEach(s => s.visible = false); boomR.forEach(s => s.visible = false); truemmer.forEach(m => m.visible = false); boomLicht.intensity = 0; }
  // Rauchsäule an der Absturzstelle
  if (t > 56 && sicht.saeule) {
    saeule.forEach((s, k) => { const u = ((t * .05 + RN[k + 17]) % 1); const h = u * 420; s.position.set(CRASH.x + (RN[k + 5] - .5) * 20 + h * .35, CRASH.y + h, CRASH.z + (RN[k + 9] - .5) * 20 + h * .1); const sz = 30 + u * 140; s.scale.set(sz, sz, 1); const g = .1 + u * .25; s.material.color.setRGB(g, g, g); s.material.opacity = (1 - u) * .8 * Math.min(1, u * 8); s.visible = true; });
  } else saeule.forEach(s => s.visible = false);
  // Rauch in der Kabine
  kabRauch.forEach((s, k) => {
    if (!sicht.kabine || t < 6.7) { s.visible = false; return; }
    const st = clamp((t - 6.7) / 4); const u = ((t * .35 + RN[k + 30]) % 1); const lp = v3((RN[k + 40] - .5) * 1.3, .1 + u * .7, 1.55 - u * 1.5);
    s.position.copy(lokalZuWelt(t, lp)); const sz = .25 + u * .9; s.scale.set(sz, sz, 1); s.material.color.setRGB(.35, .35, .37); s.material.opacity = st * (1 - u) * .5; s.material.rotation = k + t * .3; s.visible = true;
  });
}

// ---------- Post ----------
const composer = new EffectComposer(renderer); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, cam));
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), .3, .5, 1.6); composer.addPass(bloom); window.BLOOM = bloom;
composer.addPass(new OutputPass());

// ---------- Overlay ----------
const $ = id => document.getElementById(id);
const grain = $('grain').getContext('2d'); const gi = grain.createImageData(360, 640);
function rauschen(t) { let s = Math.floor(t * 30) * 9301 + 49297; for (let i = 0; i < gi.data.length; i += 4) { s = (s * 9301 + 49297) % 233280; const v = s / 233280 * 255; gi.data[i] = gi.data[i + 1] = gi.data[i + 2] = v; gi.data[i + 3] = 255; } grain.putImageData(gi, 0, 0); }
let WORTE = [];
const HL = /explode|smoke|fire|parachute|down|adrenaline|freeze|breathe|four|straps|tight|fast|door|wing|tail|120|miles|arch|wide|spinning|five|pull|hard|jolt|silent|explodes|steer|power|lines|field|together|roll|survived|jumped/i;
function untertitel(t) {
  let w = null; for (const x of WORTE) if (t >= x.s - .02 && t < x.bis) w = x;
  const el = $('sub'); if (!w) { el.style.opacity = 0; return; }
  const k = clamp((t - w.s + .02) / .1), sc = lerp(.8, 1, sm(k));
  el.innerHTML = w.txt.split(' ').map(x => HL.test(x) ? `<b>${x}</b>` : x).join(' ');
  el.style.opacity = 1; el.style.transform = `scale(${sc})`;
}
const STEPS = [[21.4, 26.1, 'STEP 1', 'Breathe: 4 in · 4 out'], [26.2, 31.2, 'STEP 2', 'Straps on, pull tight'], [31.24, 36.4, 'STEP 3', 'Out the door, fast'], [39.44, 45.3, 'STEP 4', 'Arch your body'], [45.34, 49.5, 'STEP 5', 'Count to 5, pull'], [56.22, 61.6, 'STEP 6', 'Steer to open ground'], [61.64, 67.3, 'STEP 7', 'Feet together, then roll']];
function overlay(t, o) {
  untertitel(t); if (o.ende) $('sub').style.opacity = 0;
  const st = STEPS.find(s => t >= s[0] && t < s[1]); const se = $('step');
  if (st) { $('stepn').textContent = st[2]; $('stept').textContent = st[3]; const k = clamp((t - st[0]) / .25) * clamp((st[1] - t) / .2); se.style.opacity = k; se.style.transform = `translateX(${(1 - sm(clamp((t - st[0]) / .3))) * 60}px)`; } else se.style.opacity = 0;
  const hud = $('hud'); hud.style.opacity = o.hud ? 1 : 0;
  if (o.hud) { $('altv').textContent = Math.round(o.alt).toLocaleString('en-US'); $('spdv').textContent = Math.round(o.spd); $('spd').classList.toggle('warn', o.spd > 100); }
  $('white').style.opacity = o.weiss || 0; $('black').style.opacity = o.schwarz || 0;
  $('puls').style.opacity = o.puls || 0; $('rot').style.background = `rgba(255,30,20,${o.rot || 0})`;
  const ring = $('ring'); if (o.ring != null) { ring.style.opacity = o.ringA; ring.style.transform = `scale(${o.ring})`; ring.textContent = o.ringTxt; } else ring.style.opacity = 0;
  const c = $('count'); if (o.count) { c.textContent = o.count; c.style.opacity = o.countA; c.style.transform = `scale(${o.countS})`; } else c.style.opacity = 0;
  for (let i = 1; i <= 4; i++) { const el = $('tag' + i), tg = (o.tags || [])[i - 1]; if (!tg) { el.style.opacity = 0; continue; } const p = tg.p.clone().project(cam); if (p.z > 1) { el.style.opacity = 0; continue; } el.className = 'tag ' + tg.cls; el.innerHTML = tg.txt; el.style.left = ((p.x + 1) / 2 * W + (tg.dx || 0)) + 'px'; el.style.top = ((1 - p.y) / 2 * H + (tg.dy || 0)) + 'px'; el.style.opacity = tg.a; }
  const en = $('ende'); en.style.opacity = o.ende || 0;
  rauschen(t);
}

// ---------- Hilfen ----------
const SCH = [0, 3.3, 6.55, 8.75, 10.3, 12.6, 15.4, 21.3, 26.1, 31.2, 33.7, 36.4, 39.4, 45.3, 49.6, 51.2, 53.3, 56.2, 61.6, 67.4, 71.01];
function wackel(t, a, f = 1) { return v3(Math.sin(t * 13.1 * f) * .6 + Math.sin(t * 7.3 * f) * .4, Math.sin(t * 11.7 * f + 1) * .6 + Math.sin(t * 5.9 * f) * .4, 0).multiplyScalar(a); }
function blick(pos, ziel, roll = 0, w = null) { cam.position.copy(pos); if (w) cam.position.add(w); cam.up.set(0, 1, 0); cam.lookAt(ziel); if (roll) cam.rotateZ(roll); }
const ichHeadLocal = new THREE.Vector3();
function ichImFlugzeug(t, P) { // Figur sitzt rechts vorne
  if (ich.grp.parent !== flz) flz.add(ich.grp);
  ich.grp.position.set(-.4, SITZ_Y - HUEFTE, SITZ_Z); ich.grp.quaternion.identity(); ich.pose(P);
}
function ichInWelt() { if (ich.grp.parent !== scene) scene.add(ich.grp); }
function kopfWelt() { ich.grp.updateMatrixWorld(true); return ich.kopfPos.clone().applyMatrix4(ich.grp.matrixWorld); }
function pov(t, yaw, pitch, w = 0, vor = .09) { // Kamera am Kopf der Figur, Blick relativ zum Flugzeug
  const kp = kopfWelt(); flz.updateMatrixWorld(true);
  const q = flz.getWorldQuaternion(new THREE.Quaternion()); const dir = v3(0, 0, 1).applyEuler(new THREE.Euler(-pitch, yaw, 0, 'YXZ')).applyQuaternion(q);
  const up = v3(0, 1, 0).applyQuaternion(q);
  cam.position.copy(kp).addScaledVector(dir, vor); cam.position.addScaledVector(up, .03); if (w) cam.position.add(wackel(t, w).applyQuaternion(q));
  cam.up.copy(up); cam.lookAt(cam.position.clone().add(dir));
}
const ALT = t => { // Höhenanzeige (ft über Grund)
  if (t < 9.8) return 9800; if (t < T_EX) return 9800 - (t - 9.8) * 82; if (t < 49.9) return lerp(7830, 4300, seg(t, T_EX, 49.9)); if (t < 61.6) return lerp(4300, 900, seg(t, 49.9, 61.6)); return Math.max(0, lerp(900, 0, seg(t, 61.6, 65.36)));
};
const SPD = t => t < 9.8 ? 123 : t < T_EX ? 123 + (t - 9.8) * .9 : t < 36.5 ? lerp(40, 112, seg(t, T_EX, 36.5)) : t < 49.9 ? 120 + Math.sin(t * 3) * 1.5 : t < 51.2 ? lerp(120, 14, seg(t, 49.9, 51.0)) : t < 64.8 ? 14 + Math.sin(t) : lerp(14, 0, seg(t, 64.8, 66));

// ---------- Personbahn nach dem Absprung ----------
function fallPos(t) { const d = Math.max(0, t - T_EX); const p = lokalZuWelt(T_EX, v3(-1.35, -.55, .9)); p.z += VZ * 3 * (1 - Math.exp(-d / 3)); p.y -= 54 * d - 29 * 5.5 * (1 - Math.exp(-d / 5.5)); return p; }

// ---------- Hauptschleife ----------
window.renderAt = t => {
  let i = 0; while (t >= SCH[i + 1]) i++;
  const ts = SCH[i], te = SCH[i + 1], k = seg(t, ts, te), ks = smr(k);
  const o = { hud: false, alt: ALT(t), spd: SPD(t), tags: [] };
  const sicht = { feuer: true, rauch: true, boom: true, saeule: true, kabine: false };
  const tw = i === 0 ? t + 11.5 : t;
  flugMatrix(tw, flz); flz.visible = t < T_BOOM; flz.userData.prop.rotation.z = t * 140;
  const tuerAuf = smr(seg(t, 32.0, 32.7)); flz.userData.tuer.rotation.y = tuerAuf * 1.25;
  flz.userData.warn.material.color.set(t > 9.8 && Math.sin(t * 12) > 0 ? '#ff2a1a' : '#3a0a08'); warnLicht.intensity = t > 9.8 && Math.sin(t * 12) > 0 ? .5 : 0;
  pilot.pose(POSEN.sitzen); schirm.visible = false; ich.grp.visible = true; ich.kopf.visible = true; ich.rig.visible = t > 26.1;
  ich.brust.children[0].position.x = .065; ich.brust.children[1].position.x = -.065;
  streifen.material.opacity = 0; renderer.toneMappingExposure = BEL;
  sun.castShadow = false;

  if (i === 0) {                                     // HOOK: weicher Bogen um das brennende Flugzeug
    ichImFlugzeug(t, POSEN.sitzen); sicht.feuer = true;
    const fp = flugBahn(tw); flz.updateMatrixWorld(true);
    const a = lerp(-.95, .55, smr(seg(t, 0, 3.3))), r = lerp(17, 11, smr(seg(t, 0, 3.3)));
    const off = v3(Math.sin(a) * r, lerp(3.5, 1.6, ks), -Math.cos(a) * r * .9 + 1);
    blick(fp.clone().add(off), fp.clone().add(v3(0, .2, 1.2)), 0, wackel(t, .05));
    cam.fov = 55;
  } else if (i === 1 || i === 2) {                   // POV Kabine: ruhig → Rauch
    ichImFlugzeug(t, POSEN.sitzen); sicht.kabine = true;
    if (i === 1) pov(t, lerp(-1.15, -.55, ks), lerp(-.12, -.05, ks), .002); else pov(t, lerp(-.25, -.02, ks), lerp(-.18, -.28, ks), .004);
    ich.kopf.visible = false; cam.fov = 70; o.hud = i === 1 ? k > .15 : true;
  } else if (i === 3) {                              // aussen: Motor brennt
    ichImFlugzeug(t, POSEN.sitzen);
    const lp = lokalZuWelt(t, v3(-7.5 + k * .9, -.4, 4.4 - k * .4)), ziel = lokalZuWelt(t, v3(0, -.3, 2.4));
    blick(lp, ziel, 0, wackel(t, .06, 1.4)); cam.fov = 52; o.hud = true;
  } else if (i === 4 || i === 5) {                   // Pilot schreit, zeigt nach hinten
    ichImFlugzeug(t, POSEN.sitzen); sicht.kabine = true; ich.kopf.visible = false;
    const zeig = smr(seg(t, 12.5, 13.1));
    const pp = mischPose(POSEN.sitzen, { ...POSEN.sitzen, rA: v3(-.9, .55, -.25), rF: v3(-.6, .4, -.7), kopf: v3(-.25, 1, .2) }, zeig);
    pp.kopf = POSEN.sitzen.kopf.clone().lerp(v3(-.5, 1, -.15), zeig * (.6 + .4 * Math.sin(t * 9) * (t > 12.7 && t < 15 ? 1 : 0)) ).normalize();
    pilot.pose(pp);
    if (pilot.mund) pilot.mund.scale.y = .35 + (t > 12.73 && t < 15 ? .5 + .5 * Math.abs(Math.sin(t * 17)) * Math.abs(Math.sin(t * 5.3)) : 0);
    if (i === 4) pov(t, lerp(.5, 1.3, smr(seg(t, 10.3, 12.4))), lerp(-.15, -.08, ks), .008); else pov(t, 1.3 + Math.sin(t * 3) * .03, -.08, .016);
    cam.fov = 82; o.hud = true; o.rot = Math.sin(t * 12) > 0 ? .07 : 0;
  } else if (i === 6) {                              // Adrenalin: zitternde Hände, Puls
    ichImFlugzeug(t, mischPose(POSEN.sitzen, { ...POSEN.sitzen, lA: v3(.25, -.9, .25), lF: v3(-.3, .6, .75), rA: v3(-.25, -.9, .25), rF: v3(.3, .6, .75) }, 1));
    const zit = v3(Math.sin(t * 47) * .008, Math.sin(t * 53) * .008, 0);
    ich.grp.position.add(zit.multiplyScalar(.3));
    sicht.kabine = true; ich.kopf.visible = false; pov(t, -.05, -.55, .006 + .004 * Math.abs(Math.sin(t * 7.5)));
    const herz = (t * 2.3) % 1; o.puls = Math.max(0, 1 - herz * 4) * .55 * (t < 20.5 ? 1 : 0); cam.fov = 72 - Math.max(0, 1 - herz * 4) * 2; o.hud = true;
  } else if (i === 7) {                              // Schritt 1: atmen
    ichImFlugzeug(t, POSEN.sitzen); sicht.kabine = true; ich.kopf.visible = false; pov(t, lerp(-.9, -1.1, ks), -.15, .002); cam.fov = 66; o.hud = true;
    const ein = seg(t, 23.38, 24.85), aus = seg(t, 24.88, 26.0); o.ring = t < 24.88 ? lerp(.6, 1.15, sm(ein)) : lerp(1.15, .6, sm(aus)); o.ringA = clamp((t - 22.9) / .3) * clamp((26.05 - t) / .2); o.ringTxt = t < 24.88 ? 'IN' : 'OUT';
  } else if (i === 8) {                              // Schritt 2: Gurte
    const zu = smr(seg(t, 29.0, 29.45)), fest = smr(seg(t, 29.78, 30.4));
    const P = { ...POSEN.sitzen, lA: v3(.3, -.5, .75), lF: v3(-.6, .55, .55), rA: v3(-.3, -.5, .75), rF: v3(.6, .55, .55) };
    if (t > 29.78) { P.lF = v3(.1, -.6, .6); P.rF = v3(-.1, -.6, .6); P.lA = v3(.3, -.85, .35); P.rA = v3(-.3, -.85, .35); }
    if (t < 28.4) { P.lA = v3(.25, -.8, .5); P.lF = v3(.2, -.9, .3); P.rA = v3(-.25, -.8, .5); P.rF = v3(-.2, -.9, .3); }
    ichImFlugzeug(t, P); ich.rig.visible = true;
    ich.brust.children[0].position.x = lerp(.13, .065, zu); ich.brust.children[1].position.x = lerp(-.13, -.065, zu);
    sicht.kabine = true; ich.kopf.visible = false; pov(t, -.05, lerp(-.95, -1.05, fest), .003 + fest * .004, .06); cam.fov = 74; o.hud = true;
  } else if (i === 9) {                              // Schritt 3: Tür auf
    ichImFlugzeug(t, POSEN.sitzen); sicht.kabine = true; ich.kopf.visible = false; ich.rig.visible = true;
    pov(t, lerp(-1.05, -1.5, ks), lerp(-.2, -.42, smr(seg(t, 32.2, 33.4))), .004 + tuerAuf * .012); cam.fov = 72; o.hud = true;
    if (t > 33.2) { const sp = seg(t, 33.2, 33.7); cam.position.add(v3(-sp * .5, 0, 0).applyQuaternion(flz.quaternion)); }
  } else if (i === 10) {                             // aussen: Absprung unter dem Flügel weg
    ichInWelt(); const d = t - T_EX;
    const p = d < 0 ? lokalZuWelt(t, v3(-1.1, -.45, .9)) : fallPos(t);
    ich.grp.position.copy(p).add(v3(0, -HUEFTE * .5, 0)); ich.grp.quaternion.copy(flz.quaternion);
    ich.grp.rotateX(lerp(0, 1.2, smr(seg(t, T_EX, T_EX + 1.5)))); ich.grp.rotateZ(lerp(0, .9, seg(t, T_EX, T_EX + 2)));
    ich.pose(mischPose(POSEN.sitzen, POSEN.bogen, smr(seg(t, T_EX - .2, T_EX + 1.4))));
    const mix = smr(seg(t, 34.5, 35.7));
    const cA = lokalZuWelt(t, v3(-3.4, -3.6, -4.2)), zA = lokalZuWelt(t, v3(-1.1, -.3, .8)).lerp(p, smr(seg(t, T_EX, T_EX + .8)) * .7);
    const cB = p.clone().add(v3(-2.6, 1.6, -7.5)), zB = p.clone().lerp(flugBahn(t), .25);
    blick(cA.lerp(cB, mix), zA.lerp(zB, mix), 0, wackel(t, .04)); cam.fov = lerp(62, 70, mix);
    o.tags = [{ p: lokalZuWelt(t, v3(-4.5, 1.15, .85)), txt: '<i>✕</i>WING', cls: 'no', a: clamp((t - 34.64) / .2) }, { p: lokalZuWelt(t, v3(0, 1.5, -5.2)), txt: '<i>✕</i>TAIL', cls: 'no', a: clamp((t - 35.64) / .2) }];
    o.hud = true;
  } else if (i === 11) {                             // POV Freifall: Blick nach unten
    ichInWelt(); const p = fallPos(t); ich.grp.position.copy(p);
    ich.grp.quaternion.setFromEuler(new THREE.Euler(Math.PI / 2, t * 1.2, 0, 'YXZ')); ich.grp.rotateX(0); ich.pose(POSEN.bogen);
    ich.kopf.visible = false; const kp = kopfWelt();
    cam.position.copy(kp); cam.up.set(Math.sin(t * 1.3 + .4), 0, Math.cos(t * 1.3 + .4)); cam.lookAt(kp.clone().add(v3(Math.sin(t * .9) * .25, -1, .3))); cam.position.add(wackel(t, .05, 2));
    cam.fov = 78; streifen.material.opacity = .35; streifen.position.y = -((t * 9) % 1) * 1.2; o.hud = true;
  } else if (i === 12) {                             // Schritt 4: Bogen, Drehung hört auf
    ichInWelt(); const p = fallPos(t); ich.grp.position.copy(p);
    const dreh = (t - 39.4) * 2.6 - Math.max(0, t - 41.5) ** 2 * .45; const spin = t < 44.4 ? dreh : (44.4 - 39.4) * 2.6 - (44.4 - 41.5) ** 2 * .45;
    const bogenK = smr(seg(t, 40.28, 41.6));
    ich.grp.quaternion.setFromEuler(new THREE.Euler(0, spin, 0)); ich.grp.rotateX(Math.PI / 2);
    ich.grp.rotateZ(Math.sin(t * 3) * .25 * (1 - bogenK)); ich.pose(mischPose({ ...POSEN.sitzen, lA: v3(.6, -.2, .5) }, POSEN.bogen, bogenK), { spine: -.18 * bogenK });
    ich.grp.updateMatrixWorld(true); const tp = ich.torso.getWorldPosition(v3(0, 0, 0)); blick(tp.clone().add(v3(1.2, 4.6, -2.4)), tp, 0, wackel(t, .03)); cam.fov = 55;
    streifen.material.opacity = .25; streifen.position.y = ((t * 9) % 1) * 1.2; o.hud = true;
  } else if (i === 13) {                             // Schritt 5: zählen, ziehen
    ichInWelt(); const p = fallPos(t); ich.grp.position.copy(p);
    ich.grp.quaternion.setFromEuler(new THREE.Euler(0, 2.3, 0)); ich.grp.rotateX(Math.PI / 2);
    const g = smr(seg(t, 46.9, 47.4)), zieh = smr(seg(t, 47.44, 47.9));
    const P = mischPose(POSEN.bogen, POSEN.griff, g); if (zieh) { P.rA = P.rA.clone().lerp(v3(-.9, .3, .1), zieh).normalize(); P.rF = P.rF.clone().lerp(v3(-1, .3, .1), zieh).normalize(); }
    ich.pose(P, { spine: -.18 });
    ich.griff.visible = zieh === 0; ich.kopf.visible = false;
    ich.grp.updateMatrixWorld(true); const lw = v => ich.grp.localToWorld(v);
    blick(lw(v3(lerp(-2.6, -2.1, ks), lerp(.6, .3, ks), -2.3)), lw(v3(-.1, .55, -.1)), 0, wackel(t, .012 + (t > 48.4 ? .03 : 0), 2)); cam.fov = 55; streifen.material.opacity = .25;
    const zahl = Math.floor((t - 46.26) / .23) + 1; if (t > 46.26 && zahl <= 5) { o.count = zahl; o.countA = 1; o.countS = 1 + .3 * (1 - ((t - 46.26) / .23) % 1); }
    if (t > 47.44 && t < 48.1) { o.count = 'PULL'; o.countA = 1 - seg(t, 47.9, 48.1); o.countS = 1; }
    o.hud = true;
  } else if (i === 14 || i === 15) {                 // Öffnung: Ruck, dann Stille
    ichInWelt(); schirm.visible = true;
    const pc = fallPos(49.9); const d = t - 49.9; const pos = pc.clone().add(v3(0, -Math.max(0, d) * 5 - Math.min(Math.max(d, 0), 1) * 25, Math.max(0, d) * 7));
    const auf = smr(seg(t, 49.85, 50.55)); const ruck = Math.exp(-Math.max(0, t - 50.22) * 4) * (t > 50.22 ? 1 : 0);
    ich.grp.position.copy(pos); ich.grp.quaternion.setFromEuler(new THREE.Euler(lerp(Math.PI / 2, 0, auf), .3, 0)); ich.pose(mischPose(POSEN.bogen, POSEN.schirm, auf));
    schirm.position.copy(pos).add(v3(0, 1.0 + 4.6 * auf, 0)); schirm.quaternion.setFromEuler(new THREE.Euler(0, .3, 0)); const ss = lerp(.08, 1, auf); schirm.scale.set(ss * (1 + Math.sin(t * 20) * .05 * (1 - auf)), lerp(.3, 1, auf), lerp(.3, 1, auf));
    if (i === 14) { blick(pos.clone().add(v3(-3.5, -3.2, -6)), pos.clone().add(v3(0, 2.5 + 2 * auf, 0)), .1, wackel(t, .02 + ruck * .3, 1.5)); cam.fov = 64; o.weiss = ruck * .35; }
    else { blick(pos.clone().add(v3(-22, 3, 14)), pos.clone().add(v3(0, 2, 0)), 0, wackel(t, .01)); cam.fov = 45; }
    sun.castShadow = false; o.hud = true;
  } else if (i === 16) {                             // Explosion über dir
    ichInWelt(); schirm.visible = true; const pc = fallPos(49.9); const pos = pc.clone().add(v3(0, -25 - (t - 49.9) * 5, (t - 49.9) * 7));
    ich.grp.position.copy(pos); ich.grp.quaternion.setFromEuler(new THREE.Euler(0, .3, 0)); ich.pose(POSEN.schirm); schirm.position.copy(pos).add(v3(0, 5.6, 0)); schirm.scale.set(1, 1, 1); schirm.quaternion.copy(ich.grp.quaternion);
    ich.kopf.visible = false; const kp = kopfWelt(); const bp = flugBahn(T_BOOM);
    const ziel = kp.clone().lerp(bp, 1); cam.position.copy(kp).add(v3(0, .05, 0)); cam.up.set(0, 1, 0); cam.lookAt(ziel); cam.position.add(wackel(t, t > 54.84 ? .04 * Math.exp(-(t - 54.9) * 2) : .004)); cam.fov = lerp(50, 30, smr(seg(t, 53.3, 54.8)));
    o.weiss = t > T_BOOM ? .25 * Math.exp(-(t - T_BOOM) * 6) : 0; o.hud = true;
  } else if (i === 17) {                             // Schritt 6: steuern, Blick nach unten
    ichInWelt(); schirm.visible = true; const pc = fallPos(49.9); const pos = pc.clone().add(v3(0, -45 - (t - 51) * 5, 60 + (t - 56.2) * 7));
    const lenk = smr(seg(t, 57.2, 58.4)) - smr(seg(t, 60.2, 61.2)) * .6;
    const yaw = .3 + lenk * .55; ich.grp.position.copy(pos); ich.grp.quaternion.setFromEuler(new THREE.Euler(0, yaw, -lenk * .12));
    const P = { ...POSEN.schirm }; P.rA = v3(-.45, .55 - lenk * .9, .35).normalize(); P.rF = v3(-.1, .9 - lenk * 1.6, .3).normalize(); ich.pose(P);
    schirm.position.copy(pos).add(v3(0, 5.6, 0)); schirm.quaternion.copy(ich.grp.quaternion); schirm.scale.set(1, 1, 1);
    ich.kopf.visible = false; const kp = kopfWelt(); const fw = v3(0, 0, 1).applyQuaternion(ich.grp.quaternion);
    cam.position.copy(kp).addScaledVector(fw, .1); cam.up.set(0, 1, 0); cam.lookAt(cam.position.clone().addScaledVector(fw, 1).add(v3(0, -.78, 0))); cam.position.add(wackel(t, .006)); cam.fov = 74;
    const fy = FELD.y; o.tags = [
      { p: CRASH.clone().add(v3(0, 80, 0)), txt: '<i>✕</i>SMOKE', cls: 'no', a: clamp((t - 58.22) / .2) },
      { p: v3(FELD.x - 260, hoehe(FELD.x - 260, FELD.z - 120) + 30, FELD.z - 120), txt: '<i>✕</i>TREES', cls: 'no', a: clamp((t - 58.9) / .2) },
      { p: v3(LEITUNG.x0 + 200 * LEITUNG.k, hoehe(LEITUNG.x0, FELD.z + 200) + 35, FELD.z + 200), txt: '<i>✕</i>POWER LINES', cls: 'no', a: clamp((t - 59.62) / .2) },
      { p: v3(FELD.x, fy + 5, FELD.z), txt: '<i>✓</i>AIM HERE', cls: 'ok', a: clamp((t - 60.36) / .2) }];
    o.hud = true;
  } else if (i === 18) {                             // Schritt 7: Landung
    ichInWelt(); schirm.visible = true; sun.castShadow = true;
    const tl = 65.36, d = tl - t; const boden = v3(FELD.x + 20, FELD.y, FELD.z + 10);
    const p = boden.clone().add(v3(-Math.max(0, d) * 5.5, Math.max(0, d) * 4.2, -Math.max(0, d) * 2));
    const roll = smr(seg(t, 65.84, 66.7));
    ich.grp.position.copy(p).add(v3(0, roll * -.6, roll * .6)); ich.grp.quaternion.setFromEuler(new THREE.Euler(0, 1.2, 0)); ich.grp.rotateZ(roll * 1.45);
    const flare = smr(seg(t, 63.0, 63.9));
    const P = mischPose(POSEN.schirm, POSEN.landen, flare); ich.pose(P);
    ich.grp.position.y += HUEFTE * 0 + (t < tl ? 0 : 0);
    const kol = smr(seg(t, tl, tl + 1.6));
    schirm.position.copy(p).add(v3(-kol * 3, 5.6 * (1 - kol * .8), 0)); schirm.quaternion.setFromEuler(new THREE.Euler(0, 1.2, kol * 1.2)); schirm.scale.set(1, 1 - kol * .4, 1);
    const cp = p.clone().add(v3(2.8, -1.0, 6.2)); cp.y = Math.max(cp.y, FELD.y + 1.1); blick(cp, p.clone().add(v3(0, .9, 0)), 0, wackel(t, .012)); cam.fov = 50;
    sun.position.copy(boden).addScaledVector(SONNE, 120); sun.target.position.copy(boden);
    o.hud = true; o.alt = ALT(t);
  } else {                                           // Ende
    ichInWelt(); schirm.visible = true; sun.castShadow = true;
    const boden = v3(FELD.x + 20, FELD.y, FELD.z + 10);
    ich.grp.position.copy(boden).add(v3(0, -.42, .6)); ich.grp.quaternion.setFromEuler(new THREE.Euler(0, 1.2, 0)); ich.pose(POSEN.liegen);
    schirm.position.copy(boden).add(v3(-3.5, 1.0, 0)); schirm.quaternion.setFromEuler(new THREE.Euler(0, 1.2, 1.3)); schirm.scale.set(1, .5, 1);
    const kk = smr(seg(t, 67.4, 71)); blick(boden.clone().add(v3(lerp(-3, -14, kk), lerp(1.6, 26, kk), lerp(6, 30, kk))), boden.clone().add(v3(lerp(0, -200, kk), lerp(.8, 40, kk), lerp(0, 120, kk))), 0, wackel(t, .006)); cam.fov = 55;
    sun.position.copy(boden).addScaledVector(SONNE, 120); sun.target.position.copy(boden);
    o.ende = clamp((t - 69.0) / .4); o.schwarz = seg(t, 70.3, 71);
  }
  cam.updateProjectionMatrix();
  effekte(tw, sicht);
  // Schnitt-Blitz
  const nach = t - ts; if (i > 0 && nach < .12) o.weiss = Math.max(o.weiss || 0, (1 - nach / .12) * .12);
  bloom.enabled = t > T_BOOM && t < 56.2; bloom.strength = .5 * Math.exp(-(t - T_BOOM) * .8);
  // Kabinenschatten (Sonne durch die Fenster) + Instrumentenzeiger
  if (i <= 10 && flz.visible) { flz.updateMatrixWorld(true); sun.castShadow = true; sun.target.position.copy(flz.position); sun.position.copy(flz.position).addScaledVector(SONNE, 60); }
  { const z = kab.userData.zeiger, kn = SPD(t) * .87, alt = ALT(t), vs = (ALT(t + .5) - ALT(t - .5)) * 60;
    z.fahrt.rotation.z = -ZS * (-2.36 + clamp((kn - 40) / 160) * 4.72); z.hoehe.rotation.z = -ZS * ((alt % 1000) / 1000 * Math.PI * 2); z.hoehe2.rotation.z = -ZS * (alt / 10000 * Math.PI * 2);
    z.vario.rotation.z = -ZS * (-Math.PI / 2 + clamp(vs / 2000, -1, 1) * Math.PI * .85); }
  if (window.OVR) window.OVR(t, o);
  composer.render();
  overlay(t, o);
};

// Untertitel laden
const Z = await (await fetch('zeiten.json')).json(); const alle = [];
for (const z of Z) z.woerter.forEach((w, i) => alle.push({ s: w.s, e: w.e, txt: w.w.replace(/[,.?:!"“”]/g, ''), ende: i === z.woerter.length - 1 ? z.ende : null }));
for (let i = 0; i < alle.length; i++) { let w = { ...alle[i] }; while (i + 1 < alle.length && w.txt.length <= 3 && alle[i + 1].txt.length <= 5 && !w.ende && alle[i + 1].s - w.s < .4) { i++; w.txt += ' ' + alle[i].txt; w.e = alle[i].e; w.ende = alle[i].ende; } WORTE.push(w); }
WORTE.forEach((w, i) => { const n = WORTE[i + 1]; w.bis = w.ende ? w.ende + .25 : n ? n.s - .02 : w.e + .3; if (n && w.bis > n.s - .02) w.bis = n.s - .02; });
await document.fonts.load('900 64px Inter'); await document.fonts.load('800 20px Inter');
window.W3 = { THREE, cam, flz, ich, pilot, scene, kopfWelt, lokalZuWelt, flugBahn, schirm, kab, hoehe, FELD };
window.ready = true;
