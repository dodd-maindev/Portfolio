import {createRobot} from './robot-scene.js';

let draw;
self.onmessage=async ({data})=>{
  try{
    if(data.canvas){
      draw=await createRobot(data.canvas);
      self.postMessage('ready');
    }else{
      draw(data);
      self.postMessage('painted');
    }
  }catch(error){
    self.postMessage('failed');
  }
};
