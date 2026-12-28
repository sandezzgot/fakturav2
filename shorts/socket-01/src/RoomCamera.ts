import * as THREE from 'three';
import {ramp} from './Motion';
export const SOCKET_WORLD_POSITION:[number,number,number]=[-1.35,1.7,-.63];
export function roomCameraPose(frame:number,duration:number){
 const az=17*Math.PI/180;
 return {position:[-.10+14*Math.sin(az),4.3,14*Math.cos(az)] as [number,number,number],target:[-.10,1.95,0] as [number,number,number],zoom:200+8*ramp(frame,0,duration)};
}
export function socketScreenPosition(frame:number,duration:number){
 const pose=roomCameraPose(frame,duration);
 const camera=new THREE.OrthographicCamera(-540,540,540,-540,.1,60);
 camera.position.set(...pose.position);camera.lookAt(...pose.target);camera.zoom=pose.zoom;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
 const p=new THREE.Vector3(...SOCKET_WORLD_POSITION).project(camera);
 return {x:(p.x+1)*540,y:380+(1-p.y)*540,size:280*pose.zoom/204};
}
