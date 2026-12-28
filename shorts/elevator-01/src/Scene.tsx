import React, {useLayoutEffect,useMemo,useEffect} from 'react';
import {useCurrentFrame,interpolate,Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {reading,contentTime,ramp,mix,smooth,out} from './Motion';
import {Scale,SevenText} from './Scale';
const ease=(t:number,a:number,b:number,x:number,y:number)=>interpolate(t,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const Mat=({color,metalness=0,roughness=.82}:any)=><meshStandardMaterial color={color} flatShading metalness={metalness} roughness={roughness}/>;
function Box({p=[0,0,0],s=[1,1,1],c='#ffe4b2',r=[0,0,0],shadow=true,receive=true,metalness=0,roughness=.82}:any){return <mesh position={p} rotation={r} castShadow={shadow} receiveShadow={receive}><boxGeometry args={s}/><Mat color={c} metalness={metalness} roughness={roughness}/></mesh>}
function Ball({p=[0,0,0],s=[1,1,1],c='#ffbd85',detail=1}:any){return <mesh position={p} scale={s} castShadow><icosahedronGeometry args={[1,detail]}/><Mat color={c}/></mesh>}
function Cylinder({p=[0,0,0],r=.1,h=1,c='#e99c4e',rot=[0,0,0],n=12}:any){return <mesh position={p} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[r,r,h,n]}/><Mat color={c}/></mesh>}
function Limb({a,b,r=.12,c='#ff8428'}:any){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),v=B.clone().sub(A);const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.clone().normalize());return <mesh position={A.add(B).multiplyScalar(.5)} quaternion={q} castShadow><cylinderGeometry args={[r,r*.94,v.length(),10]}/><Mat color={c}/></mesh>}
function Arrow({x,y,z,up=true,length=1.5,color='#ffe049',opacity=1}:any){return <group position={[x,y,z]} rotation={[0,0,up?0:Math.PI]} scale={opacity}><Cylinder p={[0,length*.4,0]} r={.065} h={length*.8} c={color}/><mesh position={[0,length*.88,0]} castShadow><coneGeometry args={[.21,.45,8]}/><Mat color={color}/></mesh></group>}
function Character({t,mode,lowerOnly=false}:any){const pose=ramp(t,.1,.9);const look=mode===2?.12+.17*pose:mode===7?-.06:.10;const arm=mode===2?.35*pose:mode===7?.13*Math.sin(t*2):0;const blink=(t%3.8>3.64)?.12:1;return <group position={[0,.245,0]} rotation={[mode===6?.018*Math.sin(t*1.6):0,mode===2?-.12*pose:0,mode===4?-.025*Math.sin(t*1.6):0]}>
 <Box p={[-.27,.23,.22]} s={[.44,.27,.83]} c='#fbf1db'/><Box p={[.27,.23,.22]} s={[.44,.27,.83]} c='#fbf1db'/>
 <Box p={[-.27,.105,.23]} s={[.46,.08,.86]} c='#52443f'/><Box p={[.27,.105,.23]} s={[.46,.08,.86]} c='#52443f'/>
 <Limb a={[-.26,.36,0]} b={[-.24,lowerOnly?5:1.35,0]} r={.20} c='#404a54'/><Limb a={[.26,.36,0]} b={[.24,lowerOnly?5:1.35,0]} r={.20} c='#404a54'/>
 {!lowerOnly&&<>
 <mesh position={[0,1.7,0]} castShadow><cylinderGeometry args={[.49,.6,1.06,9]}/><Mat color='#ff8d2c'/></mesh>
 <Ball p={[0,1.97,-.23]} s={[.53,.48,.30]} c='#ffac32'/>
 <Box p={[0,1.45,.505]} s={[.64,.25,.055]} c='#e97526'/>
 <Limb a={[-.48,2,0]} b={[-.75,1.52,.04]} r={.19}/><Limb a={[-.75,1.52,.04]} b={[-.66+arm,1.14+arm,.30]} r={.16}/>
 <Limb a={[.48,2,0]} b={[.75,1.52,.04]} r={.19}/><Limb a={[.75,1.52,.04]} b={[.66-arm,1.14+arm,.30]} r={.16}/>
 <Ball p={[-.66+arm,1.11+arm,.30]} s={[.18,.21,.17]}/><Ball p={[.66-arm,1.11+arm,.30]} s={[.18,.21,.17]}/>
 <Cylinder p={[-.16,1.94,.45]} h={.32} r={.018} c='#fff1bc'/><Cylinder p={[.16,1.94,.45]} h={.32} r={.018} c='#fff1bc'/>
 <Cylinder p={[0,2.25,0]} h={.35} r={.19} c='#f4b77c'/>
 <group position={[0,2.88,.03]} rotation={[look,Math.sin(t*.8)*.10,mode===2?-.08*pose:0]}>
 <Ball s={[.67,.73,.60]} detail={2}/>
 <Ball p={[-.64,-.03,0]} s={[.15,.22,.15]} c='#f1aa78'/><Ball p={[.64,-.03,0]} s={[.15,.22,.15]} c='#f1aa78'/>
 <Ball p={[0,.39,-.11]} s={[.68,.46,.59]} c='#513a30'/><Ball p={[-.45,.45,.17]} s={[.35,.27,.35]} c='#654332'/><Ball p={[-.1,.60,.25]} s={[.40,.23,.31]} c='#654332'/><Ball p={[.29,.50,.23]} s={[.37,.25,.33]} c='#5c3c2d'/>
 <Ball p={[-.25,.04,.529]} s={[.205,.255*blink,.10]} c='#fff9e8' detail={2}/><Ball p={[.25,.04,.529]} s={[.205,.255*blink,.10]} c='#fff9e8' detail={2}/>
 <Ball p={[-.22,-.015,.616]} s={[.095,.13*blink,.044]} c='#3e3430' detail={2}/><Ball p={[.28,-.015,.616]} s={[.095,.13*blink,.044]} c='#3e3430' detail={2}/>
 <Ball p={[-.24,.03,.654]} s={[.025,.035,.01]} c='#fff8e4'/><Ball p={[.26,.03,.654]} s={[.025,.035,.01]} c='#fff8e4'/>
 <Box p={[-.25,.36,.53]} s={[.33,.06,.055]} c='#56392e' r={[0,0,mode===2?-.20:.12]}/><Box p={[.25,.36,.53]} s={[.33,.06,.055]} c='#56392e' r={[0,0,mode===2?.20:-.12]}/>
 <Ball p={[0,-.14,.59]} s={[.12,.14,.12]} c='#eea172'/>
 <Ball p={[0,-.37,.51]} s={[mode===7?.19:mode===2?.14:.105,mode===7?.065:mode===2?.15:.105,.035]} c='#8b4b38'/>
 </group></>}
 </group>}
function Cabin({t,mode}:any){
 const close=mode===0?ease(t,0,1.25,1,0):mode===7?ease(t,1.5,2.6,0,1):0;const floor=mode<=1?3:mode===2?4:mode===4?5:mode===5?6:7;
 const cutLeft=mode===2||mode===4||mode===6;
 return <group>
 <Box p={[0,-.13,-.1]} s={[4.7,.26,3.8]} c="#555e68"/>
 <Box p={[0,.015,-.1]} s={[4.6,.03,3.7]} c="#737b83"/>
 {/* Panel joints, steel jambs and a rubber floor read as an apartment-block lift. */}
 <Box p={[-2.25,cutLeft?.48:2.6,-.6]} s={[.16,cutLeft?.96:5.3,2.6]} c="#a8afb7"/>
 <Box p={[2.25,1.04,-.6]} s={[.16,2.1,2.6]} c="#929ba5"/>
 <Box p={[-1.95,2.6,-1.88]} s={[.72,5.3,.16]} c="#bcc2c9"/>
 <Box p={[1.95,2.6,-1.88]} s={[.72,5.3,.16]} c="#a9b0b8"/>
 <Box p={[0,4.9,-1.88]} s={[3.25,.68,.16]} c="#a9b1bb"/>
 <Box p={[-1.70,2.28,-1.77]} s={[.10,4.6,.18]} c="#56616d"/><Box p={[1.70,2.28,-1.77]} s={[.10,4.6,.18]} c="#56616d"/>
 <Box p={[0,4.58,-1.77]} s={[3.5,.10,.18]} c="#56616d"/>
 <Box p={[-.83-close*.75,2.24,-1.72]} s={[1.62,4.48,.10]} c="#939da7" metalness={.28} roughness={.6}/><Box p={[.83+close*.75,2.24,-1.72]} s={[1.62,4.48,.10]} c="#aab3bc" metalness={.28} roughness={.6}/>
 {/* Fine vertical door ribs are geometry rather than a shimmering texture. */}
 {[-1,1].map(side=><group key={side} position={[side*(.83+close*.75),0,0]}>{[-.46,0,.46].map(dx=><Box key={dx} p={[dx,2.24,-1.658]} s={[.008,4.2,.006]} c="#7d8893" shadow={false} receive={false}/>)}</group>)}
 <Box p={[0,4.88,-1.60]} s={[1.05,.48,.12]} c="#303943"/>
 <group position={[.13,4.88,-1.532]}><SevenText text={String(floor)} color="#f3bb64"/></group>
 {mode!==7&&<group position={[-.27,4.85,-1.524]}><Box p={[0,0,0]} s={[.026,.14,.006]} c="#f3bb64"/><mesh position={[0,.096,0]}><coneGeometry args={[.055,.10,3]}/><meshBasicMaterial color="#f3bb64" toneMapped={false}/></mesh></group>}
 <Cylinder p={[-2.12,1.4,-.50]} h={2.2} r={.045} rot={[Math.PI/2,0,0]} c="#cad0d6"/><Cylinder p={[2.12,1.4,-.50]} h={2.2} r={.045} rot={[Math.PI/2,0,0]} c="#cad0d6"/>
 <Box p={[-2.14,2.75,.15]} s={[.08,.92,.35]} c="#596571"/>
 {[0,1,2].map(i=><mesh key={i} position={[-2.085,2.49+i*.25,.15]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.07,.07,.035,16]}/><meshStandardMaterial color={i===2?'#e6b151':'#d0d5da'} metalness={.5} roughness={.48}/></mesh>)}
 {mode!==1&&mode!==2&&mode!==4&&mode!==6&&<><Box p={[0,5.2,-.75]} s={[4.6,.16,2.3]} c="#aab3bd"/><Box p={[0,5.10,-.3]} s={[2.5,.025,.48]} c="#f4f7fb"/></>}
 {[0,1,2,3,4,5,6].map(i=><Box key={i} p={[-1.94+i*.64,.034,-.1]} s={[.018,.005,3.4]} c="#606a75" shadow={false} receive={false}/>)}
 <Box p={[-2.12,.30,-.60]} s={[.04,.36,2.55]} c="#545f6a"/><Box p={[2.12,.30,-.60]} s={[.04,.36,2.55]} c="#545f6a"/>
 </group>}
function ResidentialShaft({f,mode}:any){const moving=mode>=4&&mode<=6;const drift=moving?f/100:0;return <group>
 <Box shadow={false} receive={false} p={[0,3,-2.55]} s={[7.6,8.0,.22]} c="#c2c6cb"/>
 <Box shadow={false} receive={false} p={[0,1,-2.40]} s={[7.5,2.0,.10]} c="#929da6"/>
 <Box shadow={false} receive={false} p={[-3.4,3,-1.6]} s={[.40,8.0,1.7]} c="#a0a9b1"/><Box shadow={false} receive={false} p={[3.4,3,-1.6]} s={[.40,8.0,1.7]} c="#939ea8"/>
 <Box shadow={false} receive={false} p={[-2.62,3,-2.05]} s={[.10,8.5,.14]} c="#596775"/><Box shadow={false} receive={false} p={[2.62,3,-2.05]} s={[.10,8.5,.14]} c="#596775"/>
 {[0,1,2].map(i=><group key={i} position={[0,((i*3.1-drift+9.3)%9.3)-1.4,0]}><Box shadow={false} receive={false} p={[0,0,-2.2]} s={[7.3,.12,.40]} c="#7b8791"/><Box shadow={false} receive={false} p={[0,.14,-2.36]} s={[7.3,.10,.06]} c="#d9dde1"/></group>)}
 {/* A landing beyond the opening doors. */}
 <Box shadow={false} receive={false} p={[0,-.02,-2.65]} s={[3.0,.08,1.3]} c="#89949e"/>
 </group>}
function Camera({mode,f,dur,lift}:any){const {camera}=useThree();useLayoutEffect(()=>{const cam=camera as THREE.OrthographicCamera;const u=f/dur;let az=35,el=20,target=[0,2.15+lift,0],zoom=177;
 if(mode===0){az=mix(38,25,ramp(f,0,82));el=mix(27,18,ramp(f,0,82));zoom=mix(166,192,ramp(f,0,82));}
 if(mode===1){const p=ramp(f,16,58);az=mix(5,35,p);el=mix(65,36,p);target=[0,mix(.36,.44,p),.45];zoom=mix(340,385,p);}
 if(mode===2){az=mix(-27,-9,ramp(f,0,dur-20));el=9;target=[0,2.8,0];zoom=mix(265,286,ramp(f,0,dur-20));}
 if(mode===3){az=mix(42,32,ramp(f,0,dur));el=mix(48,38,ramp(f,0,dur));target=[0,.9,.20];zoom=365;}
 if(mode===4){const x=f*170/dur;const a=ramp(x,46,72),back=ramp(x,84,106),orb=a*(1-back);az=35-52*orb;el=20+6*orb;zoom=177+24*orb;}
 if(mode===5){az=mix(10,-5,ramp(f,0,dur));el=16;zoom=mix(178,188,ramp(f,0,dur));}
 if(mode===6){az=mix(-39,-23,ramp(f,0,dur));el=24;zoom=mix(176,193,ramp(f,0,dur));}
 if(mode===7){az=mix(35,0,ramp(f,0,dur-28));el=mix(21,15,ramp(f,0,dur-28));zoom=mix(192,163,ramp(f,0,dur-28));}
 const r=30,a=az*Math.PI/180,e=el*Math.PI/180;cam.position.set(target[0]+r*Math.sin(a)*Math.cos(e),target[1]+r*Math.sin(e),target[2]+r*Math.cos(a)*Math.cos(e));cam.lookAt(...target as [number,number,number]);cam.zoom=zoom;cam.updateProjectionMatrix();},[camera,mode,f,dur,lift]);return null;}
export function Scene({mode=0,duration=150}: {mode:number;duration?:number}){
 const f=useCurrentFrame(),x=f*170/duration;const content=mode===4?contentTime(x):f;const t=content/30;const value=reading(mode,f,duration);
 const explode=mode===3?1.05*ramp(x,29,67)*(1-ramp(x,100,140)):0;
 // One assembly clock keeps the board below the cover during the entire return.
 const middle=explode*.42;
 const lift=mode===4?.65*ramp(content,4,65):mode===5?.45+f/duration*.55:mode===6?.45*ramp(f,0,duration-35):0;
 const arrows=mode===4||mode===6;const a=ramp(f,10,26);
 return <ThreeCanvas width={1080} height={1920} dpr={0.85} orthographic camera={{position:[7,6,12],zoom:175,near:.1,far:100}} shadows gl={{antialias:true,alpha:true,powerPreference:'high-performance'}}>
 <Camera mode={mode} f={f} dur={duration} lift={lift}/><ambientLight intensity={1.15}/><hemisphereLight args={['#edf2f7','#65717d',1.1]}/>
 <directionalLight position={[-3,8,6]} intensity={2.8} color="#f5f7fb" castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-4.5} shadow-camera-right={4.5} shadow-camera-top={6.5} shadow-camera-bottom={-3.5} shadow-normalBias={.035} shadow-radius={2}/>
 <directionalLight position={[5,3,-4]} intensity={1.1} color="#cdd9e7"/>
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.34,0]} receiveShadow><planeGeometry args={[20,20]}/><meshStandardMaterial color="#929ca6" roughness={1}/></mesh>
 {mode!==3&&<ResidentialShaft f={f} mode={mode}/>}
 <group position={[0,lift,0]}>
 {mode!==3&&<><Cabin t={t} mode={mode}/><Character t={t} mode={mode} lowerOnly={mode===1}/></>}
 <Scale value={value} explode={explode} middle={middle} force={mode===3}/>
 {mode===3&&<Arrow x={0} y={2.8} z={.15} up={false} length={1.4} color="#e5752e" opacity={ramp(x,56,74)*(1-ramp(x,104,116))}/>}
 {arrows&&<><Arrow x={-1.42} y={.36} z={.55} up={true} length={mode===6?.9:2.1} opacity={a}/><Arrow x={1.35} y={3.6} z={.1} up={false} length={1.65} color="#d55d32" opacity={a}/></>}
 </group></ThreeCanvas>}
