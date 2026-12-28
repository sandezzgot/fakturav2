import React,{useMemo} from 'react';
import * as THREE from 'three';
import {ramp} from './Motion';

const Mat=({color,metalness=0,roughness=.82}:any)=><meshStandardMaterial color={color} flatShading metalness={metalness} roughness={roughness}/>;
function Box({p=[0,0,0],s=[1,1,1],c='#ffe4b2',r=[0,0,0],shadow=true,receive=true,metalness=0,roughness=.82}:any){return <mesh position={p} rotation={r} castShadow={shadow} receiveShadow={receive}><boxGeometry args={s}/><Mat color={c} metalness={metalness} roughness={roughness}/></mesh>}
function Ball({p=[0,0,0],s=[1,1,1],c='#ffbd85',detail=1}:any){return <mesh position={p} scale={s} castShadow><icosahedronGeometry args={[1,detail]}/><Mat color={c}/></mesh>}
function Cylinder({p=[0,0,0],r=.1,h=1,c='#e99c4e',rot=[0,0,0],n=12}:any){return <mesh position={p} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[r,r,h,n]}/><Mat color={c}/></mesh>}
function Limb({a,b,r=.12,c='#ff8428'}:any){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),v=B.clone().sub(A);const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.clone().normalize());return <mesh position={A.add(B).multiplyScalar(.5)} quaternion={q} castShadow><cylinderGeometry args={[r,r*.94,v.length(),10]}/><Mat color={c}/></mesh>}
function ExpressionMouth({emotion,talk=0}:any){
 const smile=emotion==='happy'||emotion==='relieved';const frown=emotion==='sad';
 const geo=useMemo(()=>new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-.16,0,0),new THREE.Vector3(0,smile?-.13:.10,.018),new THREE.Vector3(.16,0,0)),14,.024,6,false),[smile]);
 if(smile||frown)return <group position={[0,-.35,.565]}><mesh geometry={geo}><Mat color='#8b4b38'/></mesh>{talk>.12&&<Ball p={[0,smile?-.055:.015,-.004]} s={[.10,.02+.045*talk,.025]} c='#8b4b38'/>}</group>;
 return <Ball p={[0,-.37,.535]} s={[emotion==='surprised'?.14:.105,(emotion==='surprised'?.12:.045)+.065*talk,.032]} c='#8b4b38'/>;
}
export function FakturaMascot({t=0,mode=0,lowerOnly=false,emotion='curious',express=1,talk=0,gesture='none',reach=0}:any){
 const w=Math.max(0,Math.min(1,express));const sad=emotion==='sad';const happy=emotion==='happy'||emotion==='relieved';const worried=emotion==='concerned'||emotion==='sad';const surprised=emotion==='surprised';
 const look=(sad?.28:worried?.12:happy?.025:.10)*w;const phase=t%3.8;const blink=1-.92*ramp(phase,3.54,3.64)*(1-ramp(phase,3.64,3.76));
 const eyeY=1+(happy?-.20:sad?-.24:worried?-.08:surprised?.10:emotion==='serious'?-.10:0)*w;
 const browY=(surprised?.12:worried?.035:happy?.025:0)*w;
 const browA=(sad?.33:worried?.20:happy?.11:surprised?.02:emotion==='serious'?-.09:.16)*w;
 const headRoll=(sad?.10:worried?-.055:happy?-.055:surprised?-.025:-.045)*w;
 const gaze=(worried?-.035:happy?.015:0)+.012*Math.sin(t*.9);
 const wave=happy&&gesture!=='none'?w:0;const explain=gesture==='explain'?w:0;const surpriseArm=surprised?.18*w:0;
 const L0=[-.66-explain*.24-surpriseArm,1.11+explain*.62+surpriseArm-(sad?.08*w:0),.30+explain*.10];
 const L=L0.map((v,i)=>v+([-1.40,1.76,-.57][i]-v)*reach);const EL=[-.75-.20*reach,1.52+.38*reach,.04-.27*reach];
 const R=[.66+wave*(.17+.12*Math.sin(t*7.5))+surpriseArm,1.11+wave*1.35+surpriseArm-(sad?.08*w:0),.30];
 return <group position={[0,.245,0]} rotation={[sad?.06*w:worried?-.025*w:0,0,happy?.016*Math.sin(t*3)*w:worried?.025*w:0]}>

 <Box p={[-.27,.23,.22]} s={[.44,.27,.83]} c='#fbf1db'/><Box p={[.27,.23,.22]} s={[.44,.27,.83]} c='#fbf1db'/>
 <Box p={[-.27,.105,.23]} s={[.46,.08,.86]} c='#52443f'/><Box p={[.27,.105,.23]} s={[.46,.08,.86]} c='#52443f'/>
 <Limb a={[-.26,.36,0]} b={[-.24,lowerOnly?5:1.35,0]} r={.20} c='#404a54'/><Limb a={[.26,.36,0]} b={[.24,lowerOnly?5:1.35,0]} r={.20} c='#404a54'/>
 {!lowerOnly&&<>
 <mesh position={[0,1.7,0]} castShadow><cylinderGeometry args={[.49,.6,1.06,9]}/><Mat color='#ff8d2c'/></mesh>
 <Ball p={[0,1.97,-.23]} s={[.53,.48,.30]} c='#ffac32'/>
 <Box p={[0,1.45,.505]} s={[.64,.25,.055]} c='#e97526'/>
 <Limb a={[-.48,2,0]} b={EL} r={.19}/><Limb a={EL} b={L} r={.16}/>
 <Limb a={[.48,2,0]} b={[.75,1.52+wave*.45,.04]} r={.19}/><Limb a={[.75,1.52+wave*.45,.04]} b={R} r={.16}/>
 <Ball p={L} s={[.18,.21,.17]}/><group position={L} scale={reach}><Limb a={[-.04,.04,0]} b={[-.29,.04,0]} r={.055} c='#ffbd85'/><Ball p={[-.29,.04,0]} s={[.055,.055,.055]}/></group><Ball p={R} s={[.18,.21,.17]}/>
 <Cylinder p={[-.16,1.94,.45]} h={.32} r={.018} c='#fff1bc'/><Cylinder p={[.16,1.94,.45]} h={.32} r={.018} c='#fff1bc'/>
 <Cylinder p={[0,2.25,0]} h={.35} r={.19} c='#f4b77c'/>
 <group position={[0,2.88,.03]} rotation={[look,Math.sin(t*.8)*.055-.48*reach,headRoll]}>
 <Ball s={[.67,.73,.60]} detail={2}/>
 <Ball p={[-.64,-.03,0]} s={[.15,.22,.15]} c='#f1aa78'/><Ball p={[.64,-.03,0]} s={[.15,.22,.15]} c='#f1aa78'/>
 <Ball p={[0,.39,-.11]} s={[.68,.46,.59]} c='#513a30'/><Ball p={[-.45,.45,.17]} s={[.35,.27,.35]} c='#654332'/><Ball p={[-.1,.60,.25]} s={[.40,.23,.31]} c='#654332'/><Ball p={[.29,.50,.23]} s={[.37,.25,.33]} c='#5c3c2d'/>
 <Ball p={[-.25,.04,.529]} s={[.205,.255*blink*eyeY,.10]} c='#fff9e8' detail={2}/><Ball p={[.25,.04,.529]} s={[.205,.255*blink*eyeY,.10]} c='#fff9e8' detail={2}/>
 <Ball p={[-.22+gaze,-.015-(sad?.055*w:0),.616]} s={[.095,.13*blink*eyeY,.044]} c='#3e3430' detail={2}/><Ball p={[.28+gaze,-.015-(sad?.055*w:0),.616]} s={[.095,.13*blink*eyeY,.044]} c='#3e3430' detail={2}/>
 <Ball p={[-.24,.03-(sad?.055*w:0),.654]} s={[.025,.035,.01]} c='#fff8e4'/><Ball p={[.26,.03-(sad?.055*w:0),.654]} s={[.025,.035,.01]} c='#fff8e4'/>
 <Box p={[-.25,.36+browY+(emotion==='curious'?.045*w:0),.53]} s={[.33,.06,.055]} c='#56392e' r={[0,0,browA]}/><Box p={[.25,.36+browY,.53]} s={[.33,.06,.055]} c='#56392e' r={[0,0,emotion==='curious'?.02:-browA]}/>
 <Ball p={[0,-.14,.59]} s={[.12,.14,.12]} c='#eea172'/>
 <ExpressionMouth emotion={emotion} talk={talk}/>
 </group></>}
 </group>}
