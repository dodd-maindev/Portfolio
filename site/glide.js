// Desktop wheel input drives a single tween. Touch keeps the browser's momentum.
// Resolve only unfinished scene transitions, leaving long text freely scrollable.
export function landing(y, direction, origin, {distance, height, stops, end}) {
  const marks = [0, distance/2, distance, stops[0]];
  const limit = value=>Math.max(0,Math.min(value,end));
  if(y < stops[0]){
    const next = marks.findIndex(mark=>mark>=y);
    if(next<=0) return 0;
    const low=marks[next-1], high=marks[next];
    if(high-y<2) return high;
    if(y-low<2) return low;
    // A tiny overshoot after momentum should not skip another chapter.
    if(direction>0) return y-low<35 && origin<low-10 ? low : high;
    return high-y<35 && origin>high+10 ? high : low;
  }
  for(const top of stops.slice(1)){
    const start=top-height*.87;
    const finish=Math.min(end,top-height*.11);
    if(y>start && y<finish){
      // Leave the last lines of a tall section visible when entering it from below.
      return limit(direction>0 ? top : top-height);
    }
  }
  return limit(y);
}

// Momentum can carry a swipe a little past a banner. Finish on that
// banner instead of launching a second full transition in the same direction.
export function touchLanding(y,direction,origin,layout){
  const {distance,stops}=layout;
  if(distance>0 && y>=0 && y<stops[0]){
    const marks=[0,distance/2,distance,stops[0]];
    for(let i=1;i<marks.length;i++){
      const lo=marks[i-1],hi=marks[i];
      if(y>hi) continue;
      const tolerance=(hi-lo)*.23;
      if(direction>0 && y-lo<tolerance && origin<lo-6) return lo;
      if(direction<0 && hi-y<tolerance && origin>hi+6) return hi;
      return Math.abs(y-origin)<8 ? (y-lo<hi-y?lo:hi) : direction>0?hi:lo;
    }
  }
  return landing(y,direction,origin,layout);
}

export function createGlide(layout, motion) {
  let fromTouch=false;
  let wheelFrame=0, wheelY=0, wheelTime=0;
  let lastWheel=-Infinity;
  // One moving target per gesture, independent of wheel event frequency.
  function advanceWheel(now){
    const dt=Math.max(1,Math.min(48,now-wheelTime));
    wheelTime=now;
    const delta=(target-wheelY)*(1-Math.exp(-dt/138));
    speed=delta*1000/dt;
    wheelY+=delta;
    const done=Math.abs(target-wheelY)<.45;
    window.scrollTo({top:done?target:wheelY,behavior:'instant'});
    wheelFrame=done?0:requestAnimationFrame(advanceWheel);
  }
  let tween, target=0, timer, origin=0, direction=0, touch=false, native=false;
  const blocked=()=>motion.matches || !!document.querySelector('dialog[open]');
  function cancel(){
    clearTimeout(timer);
    if(wheelFrame) cancelAnimationFrame(wheelFrame);
    wheelFrame=0;
    lastWheel=-Infinity;
    tween?.kill();
    tween=undefined;
    native=false;
  }
  let speed=0;
  function go(to, duration, ease='power2.out'){
    cancel();
    target=Math.min(layout().end,Math.max(0,to));
    if(Math.abs(target-scrollY)<1) return;
    const state={y:scrollY};
    let previous=state.y, stamp=performance.now();
    speed=0;
    tween=gsap.to(state,{
      y:target,duration,ease,
      onUpdate:()=>{
        const now=performance.now();
        const dt=now-stamp;
        if(dt>=4){
          speed=(state.y-previous)*1000/dt;
          previous=state.y;
          stamp=now;
        }
        window.scrollTo({top:state.y,behavior:'instant'});
      },
      onComplete:()=>{tween=undefined;}
    });
  }
  function finish(){
    if(touch || blocked() || !direction) return;
    const at=tween || wheelFrame ? target : scrollY;
    const heroTouch=fromTouch && native && at<layout().stops[0];
    const dest=(heroTouch?touchLanding:landing)(at,direction,origin,layout());
    native=false;
    if(Math.abs(dest-at)>1){
      const ratio=Math.abs(scrollY-dest)/layout().height;
      if(heroTouch){
        go(dest,.22+.53*Math.sqrt(Math.min(1,ratio)),'power1.inOut');
        return;
      }
      const duration=Math.min(1.15,.45+ratio*.60);
      // Cubic Hermite easing preserves the incoming velocity and ends at rest.
      const slope=(tween || wheelFrame) && dest!==scrollY ? Math.max(0,Math.min(3,speed*duration/(dest-scrollY))) : 0;
      go(dest,duration,t=>t*t*(3-2*t)+slope*t*(1-t)**2);
    }
  }
  function settleAfter(ms){
    clearTimeout(timer);
    timer=setTimeout(finish,ms);
  }
  window.addEventListener('wheel',event=>{
    if(blocked() || event.ctrlKey || event.metaKey || event.shiftKey || !event.cancelable ||
       Math.abs(event.deltaX)>=Math.abs(event.deltaY)) return;
    const now=performance.now();
    const sign=Math.sign(event.deltaY);
    const continuing=now-lastWheel<150 && direction===sign;
    if(!continuing){
      cancel();
      origin=scrollY;
    }
    lastWheel=now;
    direction=sign;
    const unit=[1,18,layout().height][event.deltaMode]||1;
    const delta=event.deltaY*unit;
    event.preventDefault();
    target=Math.min(layout().end,Math.max(0,(continuing?target:scrollY)+delta));
    if(!wheelFrame){
      wheelY=scrollY;
      wheelTime=now;
      wheelFrame=requestAnimationFrame(advanceWheel);
    }
    settleAfter(150);
  },{passive:false});
  function beginNative(isTouch=false){
    fromTouch=isTouch;
    cancel();
    origin=scrollY;
    direction=0;
    native=true;
  }
  window.addEventListener('touchstart',()=>{
    touch=true;
    beginNative(true);
  },{passive:true});
  const nativeEnd='onscrollend' in document;
  function settleNative(){
    // scrollend fires after touch inertia. Keep a short fallback for older Safari.
    settleAfter(fromTouch && scrollY<layout().stops[0] ? (nativeEnd?110:65) : 130);
  }
  if(nativeEnd) document.addEventListener('scrollend',()=>{
    if(fromTouch && native && !touch && !tween && scrollY<layout().stops[0]){
      clearTimeout(timer);
      finish();
    }
  });
  function release(event){
    if(event.touches.length) return;
    touch=false;
    if(native && Math.abs(scrollY-origin)>5) settleNative();
  }
  window.addEventListener('touchend',release,{passive:true});
  window.addEventListener('touchcancel',release,{passive:true});
  window.addEventListener('scroll',()=>{
    if(!native || tween) return;
    direction=Math.sign(scrollY-origin);
    if(!touch && direction) settleNative();
  },{passive:true});
  window.addEventListener('pointerdown',event=>{
    if(event.pointerType!=='touch') cancel();
  },{passive:true});
  window.addEventListener('keydown',event=>{
    if(event.key==='Escape') cancel();
    if(['ArrowUp','ArrowDown','PageUp','PageDown',' ','Home','End'].includes(event.key) &&
        !blocked() && !event.target.closest('input,textarea,button,select,[contenteditable]')) beginNative();
  });
  // Mobile browser chrome can change height during a fling.
  let viewportWidth=innerWidth;
  window.addEventListener('resize',()=>{
    if(innerWidth!==viewportWidth) cancel();
    viewportWidth=innerWidth;
  });
  motion.addEventListener('change',cancel);
  return {go,cancel};
}
