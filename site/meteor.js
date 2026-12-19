// The star is a native cursor. Only its fading wake needs animation.
const lifetime=285, reach=186, center=208;

function sprite(color){
  const tile=document.createElement('canvas');
  tile.width=tile.height=48;
  const ctx=tile.getContext('2d');
  const glow=ctx.createRadialGradient(24,24,0,24,24,24);
  glow.addColorStop(0,'#fff');
  glow.addColorStop(.12,color+'df');
  glow.addColorStop(.34,color+'65');
  glow.addColorStop(1,color+'00');
  ctx.fillStyle=glow;
  ctx.fillRect(0,0,48,48);
  // Bake the bright core into the glow so each trail sample uses one draw call.
  ctx.fillStyle=color==='#ff9133'?'#ffcf78':'#e5d9ff';
  ctx.beginPath();
  ctx.arc(24,24,3.25,0,Math.PI*2);
  ctx.fill();
  return tile;
}

export function mountMeteor(mode){
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  canvas.className='meteor-tail';
  canvas.setAttribute('aria-hidden','true');
  const ratio=Math.min(devicePixelRatio,1.5);
  canvas.width=canvas.height=center*2*ratio;
  ctx.scale(ratio,ratio);
  const violet=sprite('#9655ff'), ice=sprite('#72caff'), gold=sprite('#ff9133');
  const points=[];
  let frame=0;

  function clear(){
    cancelAnimationFrame(frame);
    frame=0;
    points.length=0;
    canvas.remove();
  }
  function draw(){
    frame=0;
    const now=performance.now();
    const head=points.at(-1);
    if(!head || now-head.t>=lifetime) return clear();
    canvas.style.transform='translate3d('+(head.x-center)+'px,'+(head.y-center)+'px,0)';
    ctx.clearRect(0,0,center*2,center*2);
    ctx.globalCompositeOperation='lighter';
    // Sample by distance so a fast flick stays continuous even at low frame rates.
    let travelled=0, next=0;
    for(let i=points.length-1;i>0;i--){
      const a=points[i], b=points[i-1];
      const dx=b.x-a.x,dy=b.y-a.y, length=Math.hypot(dx,dy);
      if(!length) continue;
      const end=Math.min(travelled+length,reach);
      for(;next<end;next+=1.6){
        const u=(next-travelled)/length;
        const age=(now-a.t+(a.t-b.t)*u)/lifetime;
        const strength=Math.max(0,1-age)*(1-next/reach);
        if(strength<.02) break;
        const x=center+a.x-head.x+dx*u, y=center+a.y-head.y+dy*u;
        const radius=2+10*strength;
        ctx.globalAlpha=.72*strength;
        ctx.drawImage(a.warm?gold:strength>.68?ice:violet,x-radius,y-radius,radius*2,radius*2);

      }
      // Stable dust positions instead of new random particles on each frame.
      if(b.dust){
        const age=(now-b.t)/lifetime;
        ctx.globalAlpha=Math.max(0,1-age)*(1-end/reach);
        ctx.fillStyle=b.warm?'#ffba58':'#d0a5ff';
        ctx.fillRect(center+b.x-head.x+b.dust*age,center+b.y-head.y+age*12,1.6,1.6);
      }
      travelled+=length;
      if(travelled>=reach || now-b.t>=lifetime || next<end){
        points.splice(0,i-1);
        break;
      }
    }
    frame=requestAnimationFrame(draw);
  }
  window.addEventListener('pointermove',event=>{
    if(!mode.matches || event.pointerType!=='mouse' || event.target.closest('video,iframe,.robot,input,textarea')){
      if(points.length) clear();
      return;
    }
    const host=event.target.closest('dialog') || document.body;
    if(canvas.parentNode!==host){
      clear();
      host.append(canvas);
    }
    const x=event.clientX,y=event.clientY,t=performance.now();
    const prev=points.at(-1);
    if(prev && Math.hypot(x-prev.x,y-prev.y)<1) return;
    if(prev && (t-prev.t>90 || Math.hypot(x-prev.x,y-prev.y)>300)) points.length=0;
    points.push({x,y,t,warm:!!event.target.closest('a,button,summary'),
      dust:Math.random()<.22?(Math.random()-.5)*34:0});
    if(points.length>64) points.shift();
    if(!frame) frame=requestAnimationFrame(draw);
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',clear);
  document.addEventListener('visibilitychange',clear);
  window.addEventListener('blur',clear);
  mode.addEventListener('change',clear);
}
