import React,{useMemo,useEffect} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// The LCD is geometry, not a bitmap. No UV stretching, coplanar text or low-resolution font texture.
const BARS={a:[0,.13,.14,.018],b:[.080,.067,.018,.105],c:[.080,-.067,.018,.105],d:[0,-.13,.14,.018],e:[-.080,-.067,.018,.105],f:[-.080,.067,.018,.105],g:[0,0,.14,.018]} as const;
const SEGMENTS:Record<string,string>={'0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd','6':'afgecd','7':'abc','8':'abcdefg','9':'abfgcd','F':'afge'};
export function SevenText({text,color='#b8e4ae'}:{text:string;color?:string}){
 const advances=text.split('').map(c=>c==='.'?.06:.23);const width=advances.reduce((a,b)=>a+b,0);let cursor=-width/2;
 return <group>{text.split('').map((ch,i)=>{const a=advances[i];const x=cursor+a/2;cursor+=a;return <group key={i} position={[x,0,0]}>{ch==='.'?<mesh position={[0,-.127,.003]}><circleGeometry args={[.013,12]}/><meshBasicMaterial color={color} toneMapped={false}/></mesh>:Object.entries(BARS).map(([name,[bx,by,w,h]])=><mesh key={name} position={[bx,by,.003]} visible={(SEGMENTS[ch]??'').includes(name)}><boxGeometry args={[w,h,.006]}/><meshBasicMaterial color={color} toneMapped={false}/></mesh>)}</group>})}</group>;
}
function Rounded({p,s,color,radius=.035,metalness=.1,roughness=.65}:any){const geometry=useMemo(()=>new RoundedBoxGeometry(s[0],s[1],s[2],2,radius),[s[0],s[1],s[2],radius]);useEffect(()=>()=>geometry.dispose(),[geometry]);return <mesh geometry={geometry} position={p} castShadow receiveShadow><meshStandardMaterial color={color} metalness={metalness} roughness={roughness}/></mesh>}
function Spring({x,z,stretch=0}:any){const geo=useMemo(()=>{const pts=[];for(let i=0;i<=120;i++){const u=i/120;pts.push(new THREE.Vector3(.07*Math.cos(u*Math.PI*6),u,.07*Math.sin(u*Math.PI*6)));}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.004,8,false);},[]);useEffect(()=>()=>geo.dispose(),[geo]);return <mesh geometry={geo} position={[x,.184,z]} scale={[1,.038+stretch,1]}><meshStandardMaterial color="#a4adb5" roughness={.58} metalness={.35}/></mesh>}
export function Scale({value,explode=0,middle=0,force=false}:any){return <group>
 <Rounded p={[0,.115,.18]} s={[1.84,.12,2.25]} color="#434b53" radius={.035} metalness={.2}/>
 {[-.62,.62].flatMap(x=>[-.60,.70].map(z=><mesh key={`${x}-${z}`} position={[x,.025,z]}><cylinderGeometry args={[.115,.12,.05,12]}/><meshStandardMaterial color="#242b31" roughness={.98}/></mesh>))}
 {/* Always mounted: internal parts lower continuously into the housing. */}
 <>
 <Rounded p={[0,.190+middle,.18]} s={[1.02,.025,1.35]} color="#607a77" radius={.01}/>
 {[-.65,.65].flatMap(x=>[-.55,.60].map(z=><Spring key={`${x}-${z}`} x={x} z={z} stretch={explode}/>))}
 {[-.24,.24].flatMap(x=>[-.25,.25].map(z=><Rounded key={`${x}-${z}`} p={[x,.207+middle,z+.18]} s={[.20,.015,.11]} color="#bdc6ce" radius={.006} metalness={.6}/>))}
 </>
 <group position={[0,explode,0]}>
 <Rounded p={[0,.27,.18]} s={[1.77,.08,2.18]} color="#d9dfe4" radius={.035} metalness={.13} roughness={.38}/>
 {[-.65,.65].flatMap(x=>[-.55,.60].map(z=><mesh key={`${x}-${z}`} position={[x,.312,z]}><cylinderGeometry args={[.065,.065,.004,20]}/><meshStandardMaterial color="#bcc6ce" roughness={.45} metalness={.5}/></mesh>))}
 <Rounded p={[0,.316,.94]} s={[1.16,.022,.40]} color="#303c42" radius={.014} metalness={.2}/>
 <mesh position={[0,.329,.94]}><boxGeometry args={[1.085,.006,.345]}/><meshBasicMaterial color="#182724" toneMapped={false}/></mesh>
 <group position={[0,.338,.94]} rotation={[-Math.PI/2,0,0]}><SevenText text={force?'F':value.toFixed(1)}/></group>
 </group>
 </group>}
