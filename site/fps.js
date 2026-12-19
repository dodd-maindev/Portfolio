/* Manual diagnostic. Run on localhost with ?fps. Report rAF cadence during
   a 20-second pass down and back. No network logging or persistent data. */
const report = document.createElement('pre');
report.style.cssText='position:fixed;bottom:0;left:0;z-index:30;background:#080c18;color:white;padding:12px;font:12px monospace;max-width:100%;overflow:auto';
document.body.append(report);
report.textContent='Preparing FPS test…';
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function run(){
  await document.fonts.ready;
  await Promise.race([pause(1000),Promise.allSettled([...document.images].filter(img=>img.loading!=="lazy").map(img=>img.decode()))]);
  await pause(1500);
  const canvas=document.querySelector('canvas');
  const height=innerHeight;
  const max=document.documentElement.scrollHeight-height;
  const sections=[...document.querySelectorAll('main section')];
  const work=sections[1].offsetTop;
  const cuts=[(work-height)/2,work-height,work,...sections.slice(2).map(s=>s.offsetTop-height*.48)];
  const names=['Eclipse','Aurora','To work',...sections.slice(1).map(s=>s.id),'Total'];
  const samples=names.map(()=>[]);
  let start,last,previousY=0,hidden=false;
  const size=innerWidth+'x'+innerHeight;
  report.textContent='Measuring '+size+' ↓ ↑';
  document.addEventListener('visibilitychange',()=>{hidden=true},{once:true});
  window.addEventListener('resize',()=>{hidden=true},{once:true});
  function frame(time){
    start??=time;
    if(last!=null){
      const delta=time-last;
      samples[cuts.filter(c=>previousY>=c).length].push(delta);
      samples.at(-1).push(delta);
    }
    last=time;
    const progress=Math.min(2,(time-start)/10000);
    previousY=max*(1-Math.abs(progress-1));
    window.scrollTo({top:previousY,behavior:'instant'});
    if(progress<2) return requestAnimationFrame(frame);
    const rows=samples.map((list,i)=>{
      list.sort((a,b)=>a-b);
      const fps=1000*list.length/list.reduce((a,b)=>a+b,0);
      return [names[i].padEnd(9),fps.toFixed(1),list[Math.floor(list.length*.95)]?.toFixed(1),list.filter(n=>n>50).length,list.at(-1)?.toFixed(1)].join('  ');
    });
    report.textContent=[size+' '+(canvas.dataset.engine||'no WebGL')+' '+canvas.width+'x'+canvas.height+(hidden?' interrupted':''),'Section    FPS   p95   >50  max',...rows].join('\n');
  }
  requestAnimationFrame(frame);
}
run();

