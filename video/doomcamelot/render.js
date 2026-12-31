// Rendert tszene.html Bild für Bild.  node render.js [dauer] [einzelzeiten,komma,getrennt]
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = __dirname, out = path.join(root, 'frames');
fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png', '.bin': 'application/octet-stream' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(+(process.env.PORT || 8862));

(async () => {
  const FPS = 30, DUR = +(process.argv[2] || 62), ONLY = process.argv[3];
  const START = +(process.env.START || 0);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1.5 });
  p.on('pageerror', e => console.log('ERR:', e.message));
  p.on('console', m => m.type() === 'error' && console.log('PAGE:', m.text())); p.on('requestfailed', r => console.log('FAIL', r.url())); p.on('response', r => r.status() >= 400 && console.log('HTTP', r.status(), r.url()));
  await p.goto('http://localhost:' + (process.env.PORT || 8862) + '/szene.html');
  await p.waitForFunction('window.ready === true', null, { timeout: 45000 });
  await p.evaluate(() => document.fonts.ready);
  const times = ONLY ? ONLY.split(',').map(Number) : [...Array(Math.round((DUR - START) * FPS)).keys()].map(i => START + i / FPS);
  for (let i = 0; i < times.length; i++) {
    await p.evaluate(t => window.renderAt(t), times[i]);
    const name = ONLY ? `still_${times[i]}.png` : `f_${String(Math.round(times[i] * FPS)).padStart(5, '0')}.jpg`;
    await p.screenshot({ path: path.join(out, name), ...(ONLY ? {} : { type: 'jpeg', quality: 92 }) });
    if (!ONLY && i % 150 === 0) console.log(`Bild ${i}/${times.length}`);
  }
  await b.close(); srv.close();
})();
