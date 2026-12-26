const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=__dirname;const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.json')?'application/json':'text/javascript'});fs.createReadStream(f).pipe(r);}).listen(8767);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:720,height:1280}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8767/traum_dbg.html');await p.waitForFunction('window.ready===true');
await p.evaluate(()=>{window.renderAt(51.5)});await p.screenshot({path:'/tmp/claude-0/s/564450714656/scratchpad/d1.png'});
await p.evaluate(()=>{window.dbg();window.renderAt(51.5)});await p.screenshot({path:'/tmp/claude-0/s/564450714656/scratchpad/d2.png'});
await b.close();srv.close();})();
