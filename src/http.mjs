import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

export function createPreviewServer(output) {
  const types={'.xml':'application/xml','.txt':'text/plain','.html':'text/html','.css':'text/css','.js':'text/javascript','.woff':'font/woff','.png':'image/png','.webp':'image/webp','.avif':'image/avif','.svg':'image/svg+xml'};
  return createServer(async(req,res)=>{
    try {
      const url=new URL(req.url||'/','http://localhost');
      let name=url.pathname;
      if(name.endsWith('/'))name+='index.html';
      const ext=extname(name);
      if(!['GET','HEAD'].includes(req.method)||!/^\/[a-z0-9\-_.\/]+$/i.test(name)||name.includes('..')||!types[ext])throw Error();
      const file=join(output,name);
      const info=await stat(file);
      if(!info.isFile())throw Error();
      const body=req.method==='HEAD'?undefined:await readFile(file);
      res.writeHead(200,{'Content-Type':types[ext]+(ext.match(/^\.(?:html|js|css|txt|xml)$/)?'; charset=utf-8':''),'Content-Length':info.size,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(body);
    }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Not found');}
  });
}
