const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'text/html'});fs.createReadStream(f).pipe(r);}).listen(8864);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1536}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8864/'+process.argv[2]);await p.waitForFunction('window.ok===1');await p.screenshot({path:process.argv[3]});await b.close();srv.close();})();
