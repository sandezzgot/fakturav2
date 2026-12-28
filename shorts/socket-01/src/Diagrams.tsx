import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ramp} from './Motion';
import {socketScreenPosition} from './RoomCamera';
const ink='#29343f',orange='#d6642b',pale='#b2bec8';
function Bolt({x=0,y=0,scale=1}:any){return <path d='M 8 -55 L -34 9 L -2 9 L -15 59 L 36 -15 L 5 -15 Z' fill={orange} transform={`translate(${x} ${y}) scale(${scale})`}/>}
function Human({x=0,y=0,scale=1}:any){return <g transform={`translate(${x} ${y}) scale(${scale})`} fill='none' stroke={ink} strokeWidth='18' strokeLinecap='round' strokeLinejoin='round'><circle cy='-160' r='45' fill='#dce1e6'/><path d='M0 -95 V100 M-90 40 L-55 -70 H55 L90 40 M0 100 L-65 240 M0 100 L65 240'/></g>}
function Flow({path,points=7,f=0}:any){return <><path d={path} fill='none' stroke={pale} strokeWidth='13' strokeLinecap='round'/><path d={path} fill='none' stroke={orange} strokeWidth='14' strokeLinecap='round' strokeDasharray='16 75' strokeDashoffset={-f*4}/></>}
export function Circuit(){const f=useCurrentFrame();const reveal=ramp(f,8,35);return <svg viewBox='0 0 1080 1100' width='1080' height='1100' style={{position:'absolute',top:390,left:0}}>
 <g opacity={reveal}><Flow path='M280 250 H730 Q830 250 830 350 V780 Q830 850 730 850 H280 Q190 850 190 760 V350 Q190 250 280 250' f={f}/>
 <circle cx='510' cy='250' r='95' fill='#dce1e6'/><Bolt x={510} y={250} scale={1.2}/>
 <circle cx='830' cy='550' r='175' fill='#dce1e6'/><Human x={830} y={520} scale={.65}/>
 <foreignObject x='310' y='450' width='400' height='200'><div xmlns='http://www.w3.org/1999/xhtml' style={{height:'100%',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',fontFamily:'Manrope',fontWeight:800,textAlign:'center'}}><div style={{fontSize:58,lineHeight:1.1,color:ink}}>ЧЕРЕЗ</div><div style={{fontSize:84,lineHeight:1.1,color:orange}}>ТЕЛО</div></div></foreignObject>
 </g></svg>}
export function Nerves(){const f=useCurrentFrame();return <svg viewBox='0 0 540 1000' width='470' height='870' style={{position:'absolute',top:430,left:22}}>
 <Human x={270} y={365} scale={1.12}/><g stroke={orange} strokeWidth='7' fill='none' strokeLinecap='round'><path d='M270 218 V476 M270 278 L212 313 L185 407 M270 278 L328 313 L355 407 M270 476 L223 586 M270 476 L317 586'/></g>
 {[0,1,2,3,4].map(i=>{const y=235+((f*3+i*78)%350);return <circle key={i} cx='270' cy={y} r='9' fill={orange}/>})}
 <circle cx='270' cy='185' r={22+3*Math.sin(f/8)} fill={orange}/><text x='270' y='755' textAnchor='middle' fill={ink} fontFamily='Manrope' fontWeight='800' fontSize='32'>НЕРВНЫЕ ИМПУЛЬСЫ</text>
 </svg>}
export function HeartLungs(){const f=useCurrentFrame();const b=1+.035*Math.sin(f*.18);return <svg viewBox='0 0 1080 1100' width='1080' height='1100' style={{position:'absolute',top:400,left:0}}>
 <g transform={`translate(320 390) scale(${b*1.35})`}><path d='M0 125 C-170 30 -140 -95 -60 -90 C-20 -87 0 -55 0 -55 C30 -115 135 -95 140 -20 C145 35 75 100 0 155 Z' fill={orange}/><path d='M-60 -90 L-35 42 L0 155 C-130 65 -150 -45 -60 -90 Z' fill='#b95125'/><path d='M0 -55 L-35 42 L83 30 L120 -65 C80 -110 25 -90 0 -55' fill='#ed8f4b'/></g>
 <g transform={`translate(770 410) scale(${1+.045*Math.sin(f*.07)})`} fill='#8e9ba8'><path d='M-20 -130 C-105 -112 -147 -20 -137 95 C-126 176 -37 115 -20 67 Z'/><path d='M20 -130 C105 -112 147 -20 137 95 C126 176 37 115 20 67 Z'/><path d='M-13 -205 H13 V-75 L68 -20 L55 0 L0 -60 L-55 0 L-68 -20 L-13 -75 Z' fill={ink}/></g>
 <text x='320' y='695' textAnchor='middle' fill={ink} fontFamily='Manrope' fontSize='48' fontWeight='800'>СЕРДЦЕ</text><text x='770' y='695' textAnchor='middle' fill={ink} fontFamily='Manrope' fontSize='48' fontWeight='800'>ДЫХАНИЕ</text>
 <path d='M110 870 H225 L250 840 L275 920 L310 780 L345 890 L380 860 H460 L485 820 L510 930 L540 790 L575 880 H685 L710 845 L735 918 L770 805 L805 870 H970' fill='none' stroke={orange} strokeWidth='9' strokeLinecap='round' strokeLinejoin='round' strokeDasharray='2100' strokeDashoffset={2100*(1-ramp(f,4,64))}/>
 </svg>}
export function Skin(){const f=useCurrentFrame();const wet=ramp(f,18,70);return <svg viewBox='0 0 1080 1100' width='1080' height='1100' style={{position:'absolute',top:390,left:0}}>
 <g transform='translate(540 310)'><path d='M0 -180 C-40 -110 -110 -35 -110 50 A110 110 0 0 0 110 50 C110 -35 40 -110 0 -180 Z' fill='#9aabb9'/><path d='M0 -180 V160 A110 110 0 0 0 110 50 C110 -35 40 -110 0 -180' fill='#b8c5cf'/></g>
 <text x='140' y='650' fill={ink} fontFamily='Manrope' fontWeight='800' fontSize='44'>СУХАЯ КОЖА</text><rect x='140' y='685' width='780' height='38' rx='19' fill='#bdc7cf'/><rect x='140' y='685' width='690' height='38' rx='19' fill={ink}/>
 <text x='140' y='825' fill={ink} fontFamily='Manrope' fontWeight='800' fontSize='44'>ВЛАЖНАЯ КОЖА</text><rect x='140' y='860' width='780' height='38' rx='19' fill='#bdc7cf'/><rect x='140' y='860' width={690-490*wet} height='38' rx='19' fill={orange}/>
 <text x='540' y='1010' textAnchor='middle' fill={ink} fontFamily='Manrope' fontSize='35' fontWeight='600'>СОПРОТИВЛЕНИЕ ТОКУ</text>
 </svg>}
export function StopMark({duration}:any){const f=useCurrentFrame();const p=ramp(f,6,24);const {x,y,size}=socketScreenPosition(f,duration);return <svg viewBox='0 0 300 300' width={size} height={size} style={{position:'absolute',top:y-size/2,left:x-size/2,opacity:p,transformOrigin:'50% 50%',transform:`scale(${.92+.08*p})`}}><circle cx='150' cy='150' r='110' fill='#dce1e6' fillOpacity='.88' stroke={orange} strokeWidth='18'/><path d='M72 228 L228 72' stroke={orange} strokeWidth='18' strokeLinecap='round'/></svg>}
