import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const root=process.cwd();
const html=\`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Leonard — GitHub profile preview</title><style>body{margin:0;padding:32px;background:#181313;color:#f9eee9;font:14px system-ui}main{max-width:1280px;margin:auto}.theme{display:grid;grid-template-columns:1fr 1fr;gap:24px}.panel{padding:18px;border-radius:16px;background:#24191a}.panel h2{font:600 14px ui-monospace;margin:0 0 12px}img{display:block;width:100%;height:auto;margin:10px 0;border-radius:12px}@media(max-width:760px){.theme{grid-template-columns:1fr}}</style><main><h1>LEONARD / profile card preview</h1><p>Rendered SVG cards at GitHub README width. Animation follows each SVG's reduced-motion preference.</p><div class="theme\"><section class="panel"><h2>LIGHT THEME</h2>\${['hero','about','stack','stats','languages','streak','projects-heading','project-1','project-2','project-3','project-4','link-1','link-2','link-3','link-4','footer'].map(n=>\`<img src="/cards/\${n}-light.svg" alt="\${n} light card">\`).join('')}</section><section class="panel"><h2>DARK THEME</h2>\${['hero','about','stack','stats','languages','streak','projects-heading','project-1','project-2','project-3','project-4','link-1','link-2','link-3','link-4','footer'].map(n=>\`<img src="/cards/\${n}-dark.svg" alt="\${n} dark card">\`).join('')}</section></div></main></html>\`;
const server=http.createServer(async(req,res)=>{
  if(req.url==='/'){res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(html);return;}
  const rel=decodeURIComponent((req.url??'').split('?')[0]).replace(/^\/+/,'');
  const target=path.resolve(root,rel);
  if(!target.startsWith(path.resolve(root)+path.sep)){res.writeHead(403);res.end('Forbidden');return;}
  try{const body=await fs.readFile(target);res.writeHead(200,{'content-type':target.endsWith('.svg')?'image/svg+xml':'application/octet-stream'});res.end(body);}catch{res.writeHead(404);res.end('Not found');}
});
const port=Number(process.env.PORT??4173);
server.listen(port,'127.0.0.1',()=>console.log(\`Preview available at http://127.0.0.1:\${port}\`));
