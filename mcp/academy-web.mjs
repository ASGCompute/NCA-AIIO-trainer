import {createReadStream,statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {extname,join} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const types={'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json','.webmanifest':'application/manifest+json','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.html':'text/html','.md':'text/markdown','.txt':'text/plain','.woff2':'font/woff2','.xml':'application/xml'};
const dirs=new Set('about agentic ai amad app articles asgf assets dc dcai dcb figs fonts guides icons lang legal qru reference rocm rocmp teams'.split(' '));
export function academyWeb(req,res,url){
  if(req.headers.host?.split(':')[0]!=='learn.asgcompute.com')return false;
  const end=code=>{res.writeHead(code);res.end();return true};
  const path=url.pathname;
  if(path==='/mcp'||path==='/mcp/'){
    if(req.method==='GET'&&req.headers.accept?.includes('text/html')){
      res.setHeader('Location','/ai/#mcp');return end(302);
    }
    url.pathname='/mcp';return false;
  }
  if(path==='/health'||path.startsWith('/.well-known/'))return false;
  if(!['HEAD','GET'].includes(req.method))return end(405);
  if(!/^\/[a-zA-Z0-9_./-]*$/.test(path)||path.includes('//')||path.split('/').some(v=>v.startsWith('.')))return end(404);
  const rel=path.slice(1)+(path.endsWith('/')?'index.html':'');
  const top=rel.split('/')[0];
  if(extname(rel)==='.mjs'&&!['mcp/pack-core.mjs','mcp/tutor-text.mjs'].includes(rel))return end(404);
  if(rel.includes('/')&&!dirs.has(top)&&!['mcp/ui/tutor.html','mcp/pack-core.mjs','mcp/tutor-text.mjs'].includes(rel))return end(404);
  if(rel==='package.json'||rel==='README.md')return end(404);
  const file=join(root,rel);
  const stat=statSync(file,{throwIfNoEntry:false});
  if(stat?.isDirectory()&&dirs.has(top)){res.setHeader('Location',path+'/'+url.search);return end(308)}
  const ext=extname(rel),mime=types[ext];
  if(!mime||!stat?.isFile())return end(404);
  res.writeHead(200,{
    'Content-Type':mime+(mime.startsWith('text/')?'; charset=utf-8':''),
    'Content-Length':stat.size,'Cache-Control':'no-cache',
    'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'
  });
  if(req.method==='HEAD')res.end();
  else createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  return true;
}
