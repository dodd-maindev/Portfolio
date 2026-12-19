import { writeFileSync, cpSync, readFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import assert from 'node:assert/strict';

const mode = process.argv[2];
const types = {'.png':'image/png','.pdf':'application/pdf','.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml'};
// Keep third-party scripts same-origin and out of the source tree in Git.
cpSync('node_modules/gsap/dist/gsap.min.js','site/media/gsap.js');
cpSync('node_modules/three/build/three.core.min.js','site/media/core.js');
writeFileSync('site/media/three.js',readFileSync('node_modules/three/build/three.module.min.js','utf8')
  .replaceAll('./three.core.min.js','./core.js'));
if (mode === 'build') {
  cpSync('site', 'build', {recursive:true});
} else if (mode === 'test') {
  const html = readFileSync('site/index.html','utf8');
  for (const [,path] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (path.startsWith('#')) assert(html.includes('id="'+path.slice(1)+'"'), path);
    else if (!path.includes(':')) assert(existsSync('site/'+path), path);
  }
  for (const name of ['0','1','2','box','game','math','tsa','edu','orbit','ice','racing','runner','film','album','shop','shop2','shop3','sun','planets','nebula']) assert(existsSync('site/media/'+name+'.webp'));
  const app=readFileSync('site/main.js','utf8');
  const explorer=readFileSync('site/explore.js','utf8');
  const names=[...app.matchAll(/\{name:'([^']+)',category:|\{name:'([^']+)',image:/g)].map(m=>m[1]||m[2]);
  assert.equal(new Set(names).size,16);
  for(const name of names) assert(app.includes("'"+name+"':[") || app.includes('"'+name+'": ['),name);
  for(const [,name] of html.matchAll(/data-project="([^"]+)"/g)) assert(names.includes(name),name);
  for(const [,name] of explorer.split('const steps')[0].matchAll(/,'([^']+)'\]/g)) assert(names.includes(name),name);
  const dictionary = new Map(readFileSync('site/languages.js','utf8').split('\n')
    .filter(line=>line.trim().startsWith('[')).map(line=>JSON.parse(line.trim().replace(/,$/,''))));
  for(const [,copy] of app.matchAll(/text:'([^'\n]+)'/g)) assert(dictionary.get(copy)?.every(Boolean),copy);
  for(const [,label] of html.matchAll(/aria-label="([^"]+)"/g)) assert(dictionary.has(label),label);
  const {landing}=await import('./site/glide.js');
  const layout={height:900,distance:1980,stops:[2880,4280,5166,6100],end:5902};
  for(const [start,y,expected] of [
    [0,120,990],[990,1300,1980],[1980,1620,990],[990,850,0],
    [1980,2180,2880],[2880,2650,1980],[0,1000,990],[2880,3150,3150],
    [3300,3800,4280],[4280,3800,3380],[5166,5600,5902]
  ]) assert.equal(landing(y,Math.sign(y-start),start,layout),expected);
  console.log('Local links, media and 11 scroll targets OK');
} else {
  const port = Number(process.env.PORT || 3000);
  createServer((req,res)=>{
    const file = req.url.split('?')[0].replace(/^\/$/,'/index.html');
    const type = types[extname(file)];
    if (!type || !/^\/(media\/)?[\w-]+\.\w+$/.test(file) || !existsSync('site'+file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, {'Content-Type': type}).end(readFileSync('site'+file));
  }).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
}

