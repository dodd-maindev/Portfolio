import * as T from './media/three.js';
import {GLTFLoader} from './media/GLTFLoader.js';

export async function createRobot(canvas){

  const {scene:model}=await new GLTFLoader().loadAsync(new URL('./media/robot.glb',import.meta.url).href);
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  const scene=new T.Scene(), pivot=new T.Group();
  const box=new T.Box3().setFromObject(model);
  model.position.sub(box.getCenter(new T.Vector3()));
  pivot.add(model);
  pivot.scale.setScalar(1.72/Math.max(...box.getSize(new T.Vector3()).toArray()));
  const camera=new T.PerspectiveCamera(34,1,.1,20);
  camera.position.z=4.1;
  const key=new T.DirectionalLight(0xfff3ed,4.2);
  key.position.set(-3,4,4);
  const rim=new T.DirectionalLight(0xa98aff,7);
  rim.position.set(3,2,-3);
  scene.add(pivot,key,rim,new T.HemisphereLight(0xe0eeff,0x79659c,1.6));

  await renderer.compileAsync(scene,camera);
  // Upload large texture maps in separate frames to avoid a burst on the GPU.
  const maps=new Set();
  model.traverse(object=>{
    if(!object.isMesh) return;
    for(const value of Object.values(object.material)) if(value?.isTexture) maps.add(value);
  });
  for(const map of maps){
    renderer.initTexture(map);
    await new Promise(resolve=>requestAnimationFrame(resolve));
  }
  return ({angle,size})=>{
    if(canvas.width!==size) renderer.setSize(size,size,false);
    pivot.rotation.set(.08,-.24+angle*Math.PI/180,0);
    renderer.render(scene,camera);
  };
}
