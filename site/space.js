// One draw call. Interpolate several sets of 3D coordinates on the GPU.
export async function createSpace(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha:true, antialias:false, depth:false, powerPreference:'low-power',
    failIfMajorPerformanceCaveat:true
  });
  if (!gl) return;
  const THREE = await import('./media/three.js');
  const renderer = new THREE.WebGLRenderer({canvas,context:gl,alpha:true});
  const camera = new THREE.PerspectiveCamera(52,1,.1,40);
  const scene = new THREE.Scene();
  const geometry = new THREE.BufferGeometry();
  const count = innerWidth < 760 ? 1500 : 5000;
  const cloud = [], wave = [], sphere = [], loop = [], helix = [];
  for(let i=0; i<count; i++){
    const t = i/count;
    cloud.push((Math.random()-.5)*18,(Math.random()-.5)*11,Math.random()*13-8);
    const x = (t-.5)*5, z = (i%50)/50-0.5;
    wave.push(x,Math.sin(3*x+z*2)*(.7+.4*Math.cos(x*2))+z*.35,z*2);
    const y = 1-2*t, r = Math.sqrt(1-y*y), a = i*2.399963;
    // A twisted torus for About and two intersecting strands for Experience.
    const angle=t*Math.PI*2, twist=3*angle, tube=.33+.06*Math.sin(5*angle);
    const radius=1.14+tube*Math.cos(a)+.21*Math.sin(twist);
    loop.push(radius*Math.cos(angle),radius*Math.sin(angle),.48*Math.cos(twist)+tube*Math.sin(a));
    const turn=angle*2.3+(i%2)*Math.PI;
    helix.push(.69*Math.cos(turn)+.14*Math.cos(a),4.5*t-2.25,.69*Math.sin(turn)+.14*Math.sin(a));
    sphere.push(r*Math.cos(a)*1.28, y*1.28, r*Math.sin(a)*1.28);
  }
  for (const [name,coords] of Object.entries({position:cloud,wave,sphere,loop,helix}))
    geometry.setAttribute(name,new THREE.Float32BufferAttribute(coords,3));
  const uniforms = {journey:{value:new THREE.Vector3()},phase:{value:0},center:{value:new THREE.Vector2()},density:{value:1}};
  const material = new THREE.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,depthTest:false,
    vertexShader:`
      attribute vec3 wave, sphere, loop, helix;
      uniform vec3 journey;
      uniform float phase, density;
      uniform vec2 center;
      varying vec4 tint;
      void main(){
        float u=smoothstep(.12,.92,phase), v=smoothstep(1.12,1.92,phase);
        vec3 p=mix(wave,sphere,v);
        float a=(phase-1.)*2.6;
        p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
        p.xy+=center;
        float leave=journey.x, page=journey.y, scroll=journey.z;
        float about=smoothstep(0.,1.,page), career=smoothstep(1.,2.,page), contact=smoothstep(2.,3.,page);
        vec3 dust=position;
        dust.y=mod(dust.y+scroll*1.65+5.5,11.)-5.5;
        vec3 form=mix(loop,helix,career);
        form=mix(form,loop*vec3(1.25,.6,1.25),contact);
        float spin=scroll*1.6;
        form.xz=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*form.xz;
        form.xy+=vec2(mix(-center.x,center.x,contact),mix(-.4,-1.1,contact)+center.y*.24);
        vec3 target=mix(dust,form,about);
        vec3 world=mix(mix(position,p,u),target,leave);
        vec4 view=modelViewMatrix*vec4(world,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(13./max(.3,-view.z),1.,4.)*density;
        vec3 color=mix(vec3(.63,1.,1.),vec3(1.,.86,.61),v);
        float opacity=mix(.16,.86,u)*smoothstep(0.,1.,-view.z);
        vec3 hue=mix(vec3(.87,.78,1.),color,u);
        vec3 ice=mix(vec3(.5,.98,1.),vec3(.68,.77,1.),career);
        hue=mix(hue,mix(ice,vec3(.88,.72,1.),contact),about);
        float intensity=(mix(.45,.83,about)-career*.32)*(1.-contact);
        float narrow=step(center.x,.01);
        opacity=mix(opacity,intensity*(1.-narrow*.58)*smoothstep(.2,1.8,-view.z),leave);
        tint=vec4(hue,opacity*(.80+.20*sin(position.x*43.)));
      }`,
    fragmentShader:`
      varying vec4 tint;
      void main(){
        float light=1.-smoothstep(.15,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(tint.rgb,tint.a*light);
      }`
  });
  const points = new THREE.Points(geometry,material);
  points.frustumCulled = false;
  scene.add(points);
  // Keep the expensive transparent framebuffer small. Text and photos remain full resolution.
  let w,h,empty=false,slow=0,limit=innerWidth<760 ? 370000 : 820000;
  canvas.addEventListener('webglcontextlost',()=>{canvas.hidden=true;});
  canvas.addEventListener('webglcontextrestored',()=>{canvas.hidden=false;});
  return (phase,width,height,dx,dy,exit,chapter,scroll)=>{
    if(canvas.hidden) return;
    if(chapter>=3){
      if(!empty) renderer.clear();
      empty=true;
      return;
    }
    empty=false;
    const start = performance.now();
    if(width!==w || height!==h){
      w=width; h=height;
      camera.aspect=w/h;
      camera.updateProjectionMatrix();
      const ratio=Math.min(devicePixelRatio,1.15,Math.sqrt(limit/(w*h)));
      renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
      uniforms.density.value=Math.max(.68,ratio);
    }
    const portrait=w<=h;
    camera.position.set(dx*.32,-dy*.23,(portrait?Math.max(9,5.7*h/w):6.2)-Math.sin(phase*Math.PI)**2*1.35);
    uniforms.center.value.set(portrait?0:w/h*1.47,portrait?camera.position.z*.23:.15);
    uniforms.phase.value=phase;
    uniforms.journey.value.set(exit,chapter,scroll);
    renderer.render(scene,camera);
    if(performance.now()-start>12 && ++slow===5){
      limit=Math.round(limit*.70);
      w=0;
    }
  };
}
