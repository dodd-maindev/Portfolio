import { createReadStream, statSync, writeFileSync, cpSync, readFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import {gzipSync} from 'node:zlib';
import assert from 'node:assert/strict';

const mode = process.argv[2];
const types = {'.png':'image/png','.pdf':'application/pdf','.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml'};
types['.woff2']='font/woff2';
types['.txt']='text/plain';
for(const font of ['space-grotesk','manrope']){
  const base='node_modules/@fontsource-variable/'+font;
  cpSync(base+'/LICENSE','site/media/'+font+'-license.txt');
  for(const subset of ['latin','vietnamese']){
    cpSync(base+'/files/'+font+'-'+subset+'-wght-normal.woff2','site/media/'+font+'-'+subset+'.woff2');
  }
}
types['.mp4']='video/mp4';
types['.mp3']='audio/mpeg';
for(const n of [2,3,4]) cpSync('public/ProjectVideo/video'+n+'.mp4','site/media/video'+n+'.mp4');
types['.glb']='model/gltf-binary';
cpSync('public/model/robo_obj_pose4.glb','site/media/robot.glb');
for(const path of ['loaders/GLTFLoader.js','utils/BufferGeometryUtils.js']){
  const source=readFileSync('node_modules/three/examples/jsm/'+path,'utf8');
  writeFileSync('site/media/'+path.split('/')[1],source.replaceAll("from 'three'","from './three.js'").replace('../utils/BufferGeometryUtils.js','./BufferGeometryUtils.js'));
}
// Keep third-party scripts same-origin and out of the source tree in Git.
cpSync('node_modules/gsap/dist/gsap.min.js','site/media/gsap.js');
cpSync('node_modules/three/build/three.core.min.js','site/media/core.js');
writeFileSync('site/media/three.js',readFileSync('node_modules/three/build/three.module.min.js','utf8')
  .replaceAll('./three.core.min.js','./core.js'));
if (mode === 'build') {
  cpSync('site', 'build', {recursive:true});
} else if (mode === 'test') {
  assert(existsSync('site/media/nightfall.mp3'));
  const html = readFileSync('site/index.html','utf8');
  for (const [,path] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (path.startsWith('#')) assert(html.includes('id="'+path.slice(1)+'"'), path);
    else if (!path.includes(':')) assert(existsSync('site/'+path), path);
  }
  for (const name of ['0','1','2','box','game','math','tsa','edu','orbit','ice','racing','runner','film','vbo','album','shop','shop2','shop3','sun','planets','nebula']) assert(existsSync('site/media/'+name+'.webp'));
  const external=[...html.matchAll(/<a\b[^>]*href="https?:[^>]+>/g)].map(match=>match[0]);
  const projectLink=html.match(/<div class="details">[\s\S]*?(<a [^>]+>)/)?.[1];
  for(const tag of [...external,projectLink]){
    assert(tag?.includes('target="_blank"') && tag.includes('noopener'),tag);
  }
  const app=readFileSync('site/main.js','utf8');
  const explorer=readFileSync('site/explore.js','utf8');
  const names=[...app.matchAll(/\{name:'([^']+)',category:|\{name:'([^']+)',image:/g)].map(m=>m[1]||m[2]);
  assert.equal(new Set(names).size,17);
  for(const name of names) assert(app.includes("'"+name+"':[") || app.includes('"'+name+'": ['),name);
  for(const [,name] of html.matchAll(/data-project="([^"]+)"/g)) assert(names.includes(name),name);
  for(const [,name] of explorer.split('const steps')[0].matchAll(/,'([^']+)'\]/g)) assert(names.includes(name),name);
  const dictionary = new Map(readFileSync('site/languages.js','utf8').split('\n')
    .filter(line=>line.trim().startsWith('[')).map(line=>JSON.parse(line.trim().replace(/,$/,''))));
  // HTML formatters wrap prose at arbitrary whitespace boundaries.
  const prose=html.split('<body>')[1].split(/<[^>]+>/)
    .map(text=>text.replaceAll('&amp;','&').trim().replace(/\s+/g,' '))
    .filter(text=>/[a-z]{2} [a-z]+ [a-z]+/i.test(text) && !names.includes(text)
      && !['MTS Digital School','mindX Technology School'].includes(text));
  for(const key of prose) assert(dictionary.get(key)?.every(Boolean),key);
  for(const [,copy] of app.matchAll(/text:'([^'\n]+)'/g)) assert(dictionary.get(copy)?.every(Boolean),copy);
  for(const [,label] of html.matchAll(/aria-label="([^"]+)"/g)) assert(dictionary.has(label),label);
  const {landing,touchLanding}=await import('./site/glide.js');
  const layout={height:900,distance:1980,stops:[2880,4280,5166,6100],end:5902};
  for(const [start,y,expected] of [
    [0,120,990],[990,1300,1980],[1980,1620,990],[990,850,0],
    [1980,2180,2880],[2880,2650,1980],[0,1000,990],[2880,3150,3150],
    [3300,3800,4280],[4280,3800,3380],[5166,5600,5902]
  ]) assert.equal(landing(y,Math.sign(y-start),start,layout),expected);
  for(const [start,y,expected] of [
    [0,110,990],[0,1080,990],[990,1100,1980],[1980,900,990],
    [990,910,0],[1980,2070,2880],[2880,1930,1980],[3000,3140,3140]
  ]) assert.equal(touchLanding(y,Math.sign(y-start),start,layout),expected);
  console.log('Local links, media and 11 scroll targets OK');
} else {
  const port = Number(process.env.PORT || 3000);
  const compressed=new Map();
  createServer((req,res)=>{
    const file = req.url.split('?')[0].replace(/^\/$/,'/index.html');
    const type = types[extname(file)];
    if (!type || !/^\/(media\/)?[\w-]+\.\w+$/.test(file) || !existsSync('site'+file)) {
      res.writeHead(404).end();
      return;
    }
    if(type==='video/mp4' || type==='audio/mpeg'){
      const path='site'+file, size=statSync(path).size;
      const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
      const start=range?Number(range[1]):0,end=range?.[2]?Math.min(size-1,Number(range[2])):size-1;
      if(start>end) return res.writeHead(416,{'Content-Range':'bytes */'+size}).end();
      const headers={'Accept-Ranges':'bytes','Content-Type':type,'Content-Length':end-start+1};
      if(range) headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
      res.writeHead(range?206:200,headers);
      if(req.method==='HEAD') return res.end();
      const stream=createReadStream(path,{start,end});
      res.on('close',()=>stream.destroy());
      return stream.pipe(res);
    }
    if(/\.(js|css|html|svg)$/.test(file) && /\bgzip\b/.test(req.headers['accept-encoding']||'')){
      const stamp=statSync('site'+file).mtimeMs;
      if(compressed.get(file)?.stamp!==stamp){
        compressed.set(file,{stamp,body:gzipSync(readFileSync('site'+file),{level:3})});
      }
      return res.writeHead(200,{'Content-Type':type,'Content-Encoding':'gzip','Vary':'Accept-Encoding'}).end(compressed.get(file).body);
    }
    res.writeHead(200, {'Content-Type': type}).end(readFileSync('site'+file));
  }).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
}

