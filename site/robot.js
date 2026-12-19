// Keep model parsing, shader compilation and texture uploads off the UI thread.
async function prepare(canvas,painted){
  if(canvas.transferControlToOffscreen && window.Worker && window.createImageBitmap){
    let worker;
    try{
      worker=new Worker(new URL('./robot-worker.js',import.meta.url),{type:'module'});
      const offscreen=canvas.transferControlToOffscreen();
      let busy=false,latest;
      function send(state){
        if(busy){latest=state;return;}
        busy=true;
        worker.postMessage(state);
      }
      await new Promise((resolve,reject)=>{
        worker.onerror=reject;
        worker.onmessage=({data})=>{
          if(data==='ready') resolve();
          else if(data==='painted'){
            busy=false;
            painted();
            if(latest){
              send(latest);
              latest=undefined;
            }
          }
          else reject(new Error('Worker renderer unavailable'));
        };
        worker.postMessage({canvas:offscreen},[offscreen]);
      });
      return {canvas,draw:send};
    }catch{
      worker?.terminate();
      const replacement=canvas.cloneNode();
      canvas.replaceWith(replacement);
      canvas=replacement;
    }
  }
  const {createRobot}=await import('./robot-scene.js');
  const render=await createRobot(canvas);
  return {canvas,draw:state=>{render(state);painted();}};
}

export async function mountRobot(figure){
  const {canvas,draw}=await prepare(figure.querySelector('canvas'),()=>figure.classList.add('ready'));
  let frame,visible=false,angle=0,drag=null;
  function render(){
    frame=0;
    if(!visible || document.hidden) return;
    const rect=canvas.getBoundingClientRect();
    const size=Math.min(900,Math.round(rect.width*devicePixelRatio));
    draw({angle,size});
    canvas.setAttribute("aria-valuenow", (Math.round(angle)%360+360)%360);
  }
  function schedule(){if(visible && !frame) frame=requestAnimationFrame(render);}
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    schedule();
  }).observe(canvas);
  new ResizeObserver(schedule).observe(canvas);
  document.addEventListener('visibilitychange',schedule);
  canvas.addEventListener('pointerdown',event=>{
    if(drag || event.button!==0) return;
    canvas.setPointerCapture(event.pointerId);
    drag={id:event.pointerId,x:event.clientX,start:angle,width:canvas.clientWidth};
    canvas.classList.add('dragging');
  });
  canvas.addEventListener('pointermove',event=>{
    if(event.pointerId!==drag?.id) return;
    angle=drag.start+360*(event.clientX-drag.x)/drag.width;
    schedule();
  });
  canvas.addEventListener('lostpointercapture',event=>{
    if(event.pointerId!==drag?.id) return;
    drag=null;
    canvas.classList.remove('dragging');
  });
  canvas.addEventListener('keydown',event=>{
    const change={ArrowLeft:-10,ArrowRight:10,ArrowUp:10,ArrowDown:-10,Home:-angle,End:359-angle}[event.key];
    if(typeof change!=='number') return;
    event.preventDefault();
    event.stopPropagation();
    angle+=change;
    schedule();
  });
}
