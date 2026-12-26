const { chromium } = require('playwright');
(async () => { const http=require('http'),fs=require('fs'),path=require('path');
 const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url));if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(8802);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:720,height:1280}});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('http://localhost:8802/test.html');await p.waitForFunction('window.ready===true',null,{timeout:60000});
 await p.evaluate(()=>window.renderAt());await p.screenshot({path:'/tmp/claude-0/s/564450714656/scratchpad/models.png'});
 console.log(JSON.stringify(await p.evaluate(()=>window.info)));await b.close();srv.close();})();
