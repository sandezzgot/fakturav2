import React from 'react';
import * as THREE from 'three';
import {ramp} from './Motion';

const Mat=({color,metalness=0,roughness=.82}:any)=><meshStandardMaterial color={color} flatShading metalness={metalness} roughness={roughness}/>;
function Box({p=[0,0,0],s=[1,1,1],c='#ffe4b2',r=[0,0,0],shadow=true,receive=true,metalness=0,roughness=.82}:any){return <mesh position={p} rotation={r} castShadow={shadow} receiveShadow={receive}><boxGeometry args={s}/><Mat color={c} metalness={metalness} roughness={roughness}/></mesh>}
function Ball({p=[0,0,0],s=[1,1,1],c='#ffbd85',detail=1}:any){return <mesh position={p} scale={s} castShadow><icosahedronGeometry args={[1,detail]}/><Mat color={c}/></mesh>}
function Cylinder({p=[0,0,0],r=.1,h=1,c='#e99c4e',rot=[0,0,0],n=12}:any){return <mesh position={p} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[r,r,h,n]}/><Mat color={c}/></mesh>}
function Limb({a,b,r=.12,c='#ff8428'}:any){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),v=B.clone().sub(A);const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.clone().normalize());return <mesh position={A.add(B).multiplyScalar(.5)} quaternion={q} castShadow><cylinderGeometry args={[r,r*.94,v.length(),10]}/><Mat color={c}/></mesh>}
export function FakturaMascot({t,mode,lowerOnly=false}:any){const pose=ramp(t,.1,.9);const look=mode===2?.12+.17*pose:mode===7?-.06:.10;const arm=mode===2?.35*pose:mode===7?.13*Math.sin(t*2):0;const blink=(t%3.8>3.64)?.12:1;return <group position={[0,.245,0]} rotation={[mode===6?.018*Math.sin(t*1.6):0,mode===2?-.12*pose:0,mode===4?-.025*Math.sin(t*1.6):0]}>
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
