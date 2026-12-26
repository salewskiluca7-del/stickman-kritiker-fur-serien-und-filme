const http = require('http'), fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const root = __dirname; const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, {'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : 'application/json'}); fs.createReadStream(f).pipe(r); }).listen(8767);
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://localhost:8767/raum.html'); await p.waitForFunction('window.ready === true');
  const jobs = JSON.parse(process.argv[2]);
  for (const [i, [t, pos, look]] of jobs.entries()) { await p.evaluate(([pos, look]) => { window.__dbg = [pos, look]; }, [pos, look]); await p.evaluate(t => renderAt(t), t); await p.screenshot({path: `/tmp/claude-0/s/564450714656/scratchpad/dbg${i}.png`}); }
  await b.close(); srv.close(); })();
