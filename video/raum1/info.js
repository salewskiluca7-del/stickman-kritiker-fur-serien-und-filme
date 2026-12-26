const http = require('http'), fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const root = __dirname; const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, {'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : 'application/json'}); fs.createReadStream(f).pipe(r); }).listen(8768);
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } }); await p.goto('http://localhost:8768/raum.html'); await p.waitForFunction('window.ready === true');
  for (const t of process.argv.slice(2).map(Number)) { const r = await p.evaluate(t => { renderAt(t); const u = __ich.userData, f = o => { const v = o.getWorldPosition(new __THREE.Vector3()); return [v.x, v.y, v.z].map(x => +x.toFixed(2)); };
    return {t, root: f(__ich), pelvis: f(u.pelvis), head: f(u.head), handR: f(u.handR), kneeL: f(u.kneeL), cam: [window.__cam]}; }, t); console.log(JSON.stringify(r)); }
  await b.close(); srv.close(); })();
