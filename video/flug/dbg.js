// node dbg.js t "js-code (ovr body)" name
const http = require('http'), fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const root = __dirname; const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png', '.bin': 'application/octet-stream' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'x' }); fs.createReadStream(f).pipe(r); }).listen(8803);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } }); p.on('pageerror', e => console.log('ERR:', e.message));
  p.on('console', m => console.log('LOG:', m.text()));
  await p.goto('http://localhost:8803/flug.html'); await p.waitForFunction('window.ready === true', null, { timeout: 60000 });
  const jobs = JSON.parse(process.argv[2]);
  for (const [t, code, name] of jobs) { await p.evaluate(([t, code, name]) => { window.BLOOM.enabled = !name.startsWith('nb'); window.OVR = code ? new Function('t', 'o', 'const {THREE,cam,flz,ich,pilot,scene,kopfWelt,lokalZuWelt,flugBahn,schirm}=window.W3;' + code) : null; window.renderAt(t); }, [t, code, name]); await p.screenshot({ path: `frames/dbg_${name}.png` }); }
  await b.close(); srv.close();
})();
