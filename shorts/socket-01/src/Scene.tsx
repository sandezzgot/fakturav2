import React,{useMemo,useLayoutEffect} from 'react';
import {useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {FakturaMascot} from './FakturaMascot';
import {ramp,contentTime} from './Motion';
import {roomCameraPose,SOCKET_WORLD_POSITION} from './RoomCamera';
const C={orange:'#d6642b',skin:'#ffbd85',gray:'#dce1e6',ink:'#29343f'};
function Round({p=[0,0,0],s=[1,1,1],c='#dce1e6',r=.06}:any){const geo=useMemo(()=>new RoundedBoxGeometry(...s as [number,number,number],2,Math.min(r,s[0]/2-.001,s[1]/2-.001,s[2]/2-.001)),[s[0],s[1],s[2],r]);return <mesh position={p} geometry={geo} castShadow receiveShadow><meshStandardMaterial color={c} roughness={.7}/></mesh>}
function Cylinder({p,r=.1,h=.1,c='#29343f',rot=[0,0,0]}:any){return <mesh position={p} rotation={rot} castShadow><cylinderGeometry args={[r,r,h,18]}/><meshStandardMaterial color={c} roughness={.8}/></mesh>}
export function Socket({scale=1}:any){return <group scale={scale}>
 <Round s={[.82,.82,.10]} c='#f4f3eb' r={.065}/>
 <Cylinder p={[0,0,.068]} r={.285} h={.055} c='#c8cdd0' rot={[Math.PI/2,0,0]}/>
 <Cylinder p={[-.115,0,.106]} r={.054} h={.025} rot={[Math.PI/2,0,0]}/><Cylinder p={[.115,0,.106]} r={.054} h={.025} rot={[Math.PI/2,0,0]}/>
 <Round p={[0,.235,.109]} s={[.16,.025,.02]} c='#9ba3a9' r={.008}/><Round p={[0,-.235,.109]} s={[.16,.025,.02]} c='#9ba3a9' r={.008}/>
 </group>}
function Hand({f,duration}:any){const bend=ramp(f,duration*.20,duration*.66)*1.6;return <group position={[-1.2,2,.25]} rotation={[-.10,.25,-.13]} scale={1.30}>
 <Round s={[.60,.66,.20]} c={C.skin} r={.09}/><Round p={[0,-.48,0]} s={[.39,.40,.19]} c={C.skin} r={.06}/>
 {[0,1,2,3].map(i=><group key={i} position={[-.225+i*.15,.30,.015]} rotation={[bend,0,0]}>
 <Round p={[0,.17,0]} s={[.125,.34,.14]} c={C.skin} r={.045}/><group position={[0,.34,0]} rotation={[bend*.65,0,0]}><Round p={[0,.14,0]} s={[.12,.28,.14]} c={C.skin} r={.04}/></group>
 </group>)}
 <group position={[-.32,-.05,.03]} rotation={[bend*.6,0,-.65]}><Round p={[0,.18,0]} s={[.17,.36,.15]} c={C.skin} r={.05}/></group>
 </group>}
function Cam({mode,f,duration,preview=false}:any){const {camera}=useThree();useLayoutEffect(()=>{const cam=camera as THREE.OrthographicCamera;if(mode===6&&!preview){const pose=roomCameraPose(f,duration);cam.position.set(...pose.position);cam.lookAt(...pose.target);cam.zoom=pose.zoom;cam.updateProjectionMatrix();return;}let az=preview?12:mode===0?22-12*ramp(f,0,duration):mode===2?18-28*ramp(f,0,duration):mode===4?15-8*ramp(f,0,duration):mode===7?10:17;const a=az*Math.PI/180;const target=new THREE.Vector3(mode===0||mode===6?-.10:0,1.95,0);if(mode===0&&!preview){const close=ramp(f,32,62),reaction=ramp(f,88,111);target.lerp(new THREE.Vector3(-.85,1.70,-.25),close);target.lerp(new THREE.Vector3(.40,2.90,.03),reaction);}cam.position.set(target.x+14*Math.sin(a),4.3,14*Math.cos(a));cam.lookAt(target);cam.zoom=preview?215:mode===0?200+140*ramp(f,32,62)-45*ramp(f,88,111):mode===7?220:mode===4?213:200+8*ramp(f,0,duration);cam.updateProjectionMatrix();},[camera,mode,f,duration,preview]);return null;}
export const EMOTIONS=['curious','serious','curious','concerned','surprised','concerned','serious','happy'];
export function Scene({mode,duration,talk=0,previewEmotion}:any){const f=useCurrentFrame();const paused=mode===0?(f<=65?f:f<95?65:f-30)/30:mode===2?contentTime(f*170/duration)/30:f/30;const emotion=previewEmotion||(mode===0&&f>=88?'surprised':EMOTIONS[mode]);const express=mode===0&&f>=88?ramp(f,88,101):ramp(f,0,14);const reach=mode===0?ramp(f,12,65)*(1-ramp(f,97,128)):0;const room=mode===0||mode===6;const mascotX=mode===0?.45:room?.95:mode===2||mode===4?1.12:0;
 return <ThreeCanvas width={1080} height={1080} dpr={.8} orthographic camera={{position:[3,4,14],zoom:200,near:.1,far:60}} shadows gl={{antialias:true,alpha:true}}>
 <Cam mode={mode} f={f} duration={duration}/><ambientLight intensity={1.2}/><hemisphereLight args={['#f4f5f7','#8d98a3',1.0]}/>
 <directionalLight position={[-3,7,6]} intensity={2.2} castShadow shadow-mapSize={[512,512]} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={5} shadow-camera-bottom={-2} shadow-normalBias={.035}/>
 <directionalLight position={[4,3,-2]} intensity={.6}/>
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.02,0]} receiveShadow><planeGeometry args={[20,20]}/><meshStandardMaterial color='#c9d0d6' roughness={1}/></mesh>
 {room&&<><Round p={[0,2,-.75]} s={[5.6,4.2,.12]} c='#c9d0d6'/><Round p={[0,.14,-.60]} s={[5.5,.28,.10]} c='#a7b0b9' r={.02}/><group position={SOCKET_WORLD_POSITION}><Socket scale={1.10}/></group></>}
 {mode===4&&<Hand f={f} duration={duration}/>}
 <group position={[mascotX,-.31,room?.25:0]}><FakturaMascot t={paused} emotion={emotion} express={express} talk={mode===0?0:talk} reach={reach} gesture={mode===7?'wave':mode===6?'explain':'none'}/></group>
 </ThreeCanvas>;
}
export function EmotionStage({emotion}:any){const f=useCurrentFrame();return <ThreeCanvas width={720} height={1100} dpr={.8} orthographic camera={{position:[1.5,4,14],zoom:215,near:.1,far:60}} shadows gl={{antialias:true,alpha:true}}>
 <Cam preview mode={7} f={f} duration={60}/><ambientLight intensity={1.4}/><directionalLight position={[-3,7,6]} intensity={2.3} castShadow shadow-mapSize={[512,512]} shadow-normalBias={.03}/>
 <mesh rotation={[-Math.PI/2,0,0]} receiveShadow position={[0,-.02,0]}><planeGeometry args={[20,20]}/><meshStandardMaterial color='#dce1e6'/></mesh>
 <group position={[0,-.31,0]}><FakturaMascot t={f/30} emotion={emotion} express={ramp(f,0,12)} gesture={emotion==='happy'?'wave':'none'}/></group>
 </ThreeCanvas>}
