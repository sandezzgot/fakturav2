import React,{useEffect,useState} from 'react';
import {AbsoluteFill,Sequence,Audio,useCurrentFrame,interpolate,Easing,staticFile,delayRender,continueRender,cancelRender} from 'remotion';
import {Scene,EmotionStage} from './Scene';
import {Circuit,Nerves,HeartLungs,Skin,StopMark} from './Diagrams';
import {ramp,clamp} from './Motion';
import timing from './timing.json';
import talk from './talk.json';
export const TOTAL=timing.duration;
const HEADLINES=[['ПОЧЕМУ РОЗЕТКА','ОПАСНА?'],['ТОКУ НУЖЕН','ПУТЬ'],['НЕРВЫ И МЫШЦЫ','СВОИ СИГНАЛЫ'],['ДЫХАНИЕ','И РИТМ СЕРДЦА'],['МЫШЦЫ МОЖЕТ','СВЕСТИ'],['ВЛАЖНАЯ КОЖА','ВЫШЕ РИСК'],['НЕ ПРОВЕРЯЙ','НА СЕБЕ'],['ПОДПИСЫВАЙСЯ','НА КАНАЛ ФАКТУРА']];
export function FontReady(){const [handle]=useState(()=>delayRender('Manrope Cyrillic'));useEffect(()=>{const font=new FontFace('Manrope',`url(${staticFile('manrope.ttf')})`,{weight:'200 800'});font.load().then(f=>{document.fonts.add(f);continueRender(handle);}).catch(cancelRender);},[handle]);return null;}
function Heading({mode,duration}:any){const f=useCurrentFrame();const lines=HEADLINES[mode];const exit=mode===7?1:1-ramp(f,duration-7,duration-1);let k=0;return <div style={{position:'absolute',top:120,left:60,width:960,textAlign:'center',opacity:exit}}>
 {lines.map((line,i)=><div key={line} style={{color:i===1?'#d6642b':'#29343f',fontSize:mode===7&&i===1?58:i===1?84:72,fontWeight:800,lineHeight:1.13,letterSpacing:-1.6}}>{line.split(' ').map(word=>{const delay=k++*2;const p=interpolate(f,[delay+1,delay+18],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.16,1,.3,1)});return <span key={word} style={{display:'inline-block',padding:'5px 7px',overflow:'hidden'}}><span style={{display:'inline-block',opacity:p,translate:`0 ${75*(1-p)}%`}}>{word}</span></span>})}</div>)}
 </div>}
export function Captions({shot}:any){const f=useCurrentFrame();const ms=f/30*1000;const page=shot.pages.find((p:any)=>ms>=p.startMs&&ms<p.endMs);if(!page)return null;return <div style={{position:'absolute',left:70,width:850,bottom:200,textAlign:'center',fontSize:70,fontWeight:800,lineHeight:1.24,color:'#29343f'}}>
 {page.words.map((word:any,i:number)=>{const visible=ms>=word.startMs;const p=clamp((ms-word.startMs)/65);return <span key={i} style={{display:'inline-block',margin:'0 8px',visibility:visible?'visible':'hidden',translate:`0 ${6*(1-p)}px`}}>{word.text.trim()}</span>})}
 </div>}
export function Shot({shot}:any){const f=useCurrentFrame();const mode=shot.id;const speaking=talk[shot.from+f]||0;return <AbsoluteFill>
 {[0,2,4,6,7].includes(mode)&&<div style={{position:'absolute',top:380,left:0,width:1080,height:1080,maskImage:'linear-gradient(180deg,#000 0%,#000 90%,transparent 100%)'}}><Scene mode={mode} duration={shot.duration} talk={speaking}/></div>}
 {mode===1&&<Circuit/>}{mode===2&&<Nerves/>}{mode===3&&<HeartLungs/>}{mode===5&&<Skin/>}{mode===6&&<StopMark duration={shot.duration}/>}
 {mode===0&&f>=65&&f<99&&<div style={{position:'absolute',top:430,width:1080,textAlign:'center',fontSize:58,fontWeight:800,color:'#d6642b',opacity:ramp(f,65,70)*(1-ramp(f,94,99))}}>СТОП</div>}<Heading mode={mode} duration={shot.duration}/>
 </AbsoluteFill>}
export function Reel({bgm=true}: {bgm?:boolean}){return <AbsoluteFill style={{background:'#dce1e6',fontFamily:'Manrope',overflow:'hidden'}}><FontReady/><style>{'*{box-sizing:border-box}'}</style>
 {timing.shots.map(s=><Sequence key={s.id} from={s.from} durationInFrames={s.duration} name={['Розетка и любопытство','Току нужен путь','Свои электрические сигналы','Дыхание и сердце','Сокращение мышц','Влажная кожа','Не проверяй на себе','Фактура — подписка'][s.id]}><Shot shot={s}/><Captions shot={s}/></Sequence>)}
 <Audio src={staticFile('audio/narration-sfx.wav')}/>{bgm&&<Audio src={staticFile('audio/music-bed.wav')}/>}
 </AbsoluteFill>}
export function EmotionPreview(){return <AbsoluteFill style={{background:'#dce1e6',fontFamily:'Manrope'}}><FontReady/>{['curious','concerned','sad','happy'].map((emotion,i)=><Sequence key={emotion} from={i*60} durationInFrames={60}><div style={{position:'absolute',top:70,width:720,textAlign:'center',fontSize:46,fontWeight:800,color:'#29343f'}}>{['Любопытство','Тревога','Грусть','Радость'][i]}</div><div style={{position:'absolute',top:150}}><EmotionStage emotion={emotion}/></div></Sequence>)}</AbsoluteFill>}

export function IntroSample(){const shot=timing.shots[0];return <AbsoluteFill style={{background:'#dce1e6',fontFamily:'Manrope',overflow:'hidden'}}><FontReady/><Shot shot={shot}/><Captions shot={shot}/><Audio src={staticFile('audio/intro-preview.wav')}/></AbsoluteFill>;}
