import React,{useEffect,useState} from 'react';
import {AbsoluteFill,Sequence,Interactive,Track,useCurrentFrame,useVideoConfig,interpolate,Easing,staticFile,Audio,delayRender,continueRender,cancelRender} from 'remotion';
import {Scene} from './Scene';
import timing from './timing.json';
import {reading,ramp,mix,clamp} from './Motion';
export const SHOTS=timing.shots;
export const TOTAL=timing.duration+78;
const HEADLINES=[['70 КГ','ИЛИ 75?'],['ЛИФТ ТРОНУЛСЯ','ВВЕРХ ↑'],['НИЧЕГО','НЕ ЕЛ!'],['ВЕСЫ ИЗМЕРЯЮТ','СИЛУ'],['РАЗГОН','ВВЕРХ ↑'],['РОВНАЯ','СКОРОСТЬ'],['ТОРМОЖЕНИЕ','НАВЕРХУ'],['МАССА','ТА ЖЕ']];
// Word-mask timing adapted from Shotcraft / WordRelayFilmstrip.
export function Headline({mode=0,duration=150}:any){const f=useCurrentFrame();const lines=mode===2?[]:HEADLINES[mode];const exit=1-ramp(f,duration-9,duration-1);let index=0;return <>
 <div style={{position:'absolute',top:0,left:0,width:1080,height:420,background:'linear-gradient(180deg,#dce1e6 0%,#dce1e6 63%,#dce1e600 100%)'}}/>
 <div style={{position:'absolute',top:120,left:60,width:960,textAlign:'center',opacity:exit}}>
 {lines.map((line,lineIndex)=><div key={line} style={{fontSize:mode===1||mode===3?80:84,lineHeight:1.10,fontWeight:800,letterSpacing:-2,color:lineIndex===1?'#d6642b':'#29343f'}}>
 {line.split(' ').map(word=>{const delay=index++*3;const p=interpolate(f,[delay+1,delay+23],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.16,1,.3,1)});return <span key={word} style={{display:'inline-block',overflow:'hidden',verticalAlign:'bottom',padding:'8px 7px 4px'}}><span style={{display:'inline-block',translate:`0 ${110*(1-p)}%`,opacity:p}}>{word}</span></span>})}
 </div>)}
 </div></>}
// Adapted from Shotcraft DigitRoll / BulletTimeFreezeOrbit: continuous carry, never reset to zero.
function RollingDigits({value,fontSize=116}:any){return <div style={{display:'inline-flex',alignItems:'baseline',justifyContent:'center',gap:12,color:'#ffe66a',fontVariantNumeric:'tabular-nums',lineHeight:1.15}}><span style={{fontSize,fontWeight:800,letterSpacing:0,minWidth:fontSize*2.7,textAlign:'center'}}>{value.toFixed(1)}</span><span style={{fontSize:44,color:'#eef2f5'}}>кг</span></div>}
export function Counter({mode=0,duration=150}:any){const f=useCurrentFrame();const value=mode===7?70:reading(mode,f,duration);const enter=interpolate(f,[3,25],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.16,1,.3,1)});const exit=1-ramp(f,duration-8,duration-1);const top=mode===1?1165:mode===2?1160:1150;return <div style={{position:'absolute',top,left:300,width:480,padding:'18px 22px 19px',borderRadius:32,background:'#26333f',boxShadow:'0 10px 0 #566575',textAlign:'center',opacity:enter*exit,translate:`0 ${32*(1-enter)}px`,scale:.94+.06*enter}}>
 <div style={{fontSize:44,fontWeight:700,letterSpacing:2,color:'#dbe3eb',marginBottom:8}}>{mode===7?'МАССА':'ВЕСЫ'}</div><RollingDigits value={value}/></div>}
// Acoustic word onsets: no early reveal, stroke, shadow, plate or word boxes.
export function SpokenCaptions({shot}:any){
 const f=useCurrentFrame();const ms=f/30*1000;
 const page=shot.pages.find((p:any)=>ms>=p.startMs&&ms<p.endMs);
 if(shot.id===2||!page)return null;
 return <div style={{position:'absolute',...(shot.id===2?{top:420}:{bottom:165}),left:68,width:944,textAlign:'center',fontFamily:'Manrope',fontSize:76,fontWeight:800,lineHeight:1.28,color:'#29343f'}}>
 {page.words.map((word:any,i:number)=>{
  const visible=ms>=word.startMs;
  const p=clamp((ms-word.startMs)/65);
  return <span key={i} style={{display:'inline-block',margin:'0 8px',visibility:visible?'visible':'hidden',opacity:1,translate:`0 ${6*(1-p)}px`}}>{word.text.trim()}</span>;
 })}
 </div>;
}

export function Shot({mode=0,duration=150}:any){return <AbsoluteFill><Scene mode={mode} duration={duration}/><Headline mode={mode} duration={duration}/>{mode!==3&&<Counter mode={mode} duration={duration}/>}</AbsoluteFill>}
export function EndCard(){
 const f=useCurrentFrame();const p=interpolate(f,[0,16],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.16,1,.3,1)});
 return <AbsoluteFill style={{background:'#dce1e6',alignItems:'center',justifyContent:'center',color:'#29343f',textAlign:'center'}}>
 <div style={{opacity:p,translate:`0 ${24*(1-p)}px`}}>
 <div style={{fontSize:66,fontWeight:800,letterSpacing:-1}}>Подписывайся</div>
 <div style={{fontSize:44,fontWeight:600,marginTop:12}}>на канал</div>
 <div style={{fontSize:132,fontWeight:800,letterSpacing:-3,color:'#d6642b',marginTop:26}}>ФАКТУРА</div>
 </div></AbsoluteFill>;
}
function FontReady(){
 const [handle]=useState(()=>delayRender('Loading Manrope Cyrillic'));
 useEffect(()=>{const font=new FontFace('Manrope',`url(${staticFile('manrope.ttf')})`,{weight:'200 800'});font.load().then(loaded=>{document.fonts.add(loaded);continueRender(handle);}).catch(cancelRender);},[handle]);
 return null;
}
export const Reel=({bgm=true}:{bgm?:boolean})=> <AbsoluteFill style={{background:'linear-gradient(180deg,#e0e5eb 0%,#b4bec8 65%,#778591 100%)',fontFamily:'Manrope',overflow:'hidden'}}>
 <FontReady/><style>{`*{box-sizing:border-box}`}</style>
 <Track name="Ракурсы и моушн">
 <Sequence name="Загадка — приближение" from={SHOTS[0].from} durationInFrames={SHOTS[0].duration}><Shot mode={0} duration={SHOTS[0].duration}/></Sequence>
 <Sequence name="Верхний ракурс → весы" from={SHOTS[1].from} durationInFrames={SHOTS[1].duration}><Shot mode={1} duration={SHOTS[1].duration}/></Sequence>
 <Sequence name="Обратный крупный план" from={SHOTS[2].from} durationInFrames={SHOTS[2].duration}><Shot mode={2} duration={SHOTS[2].duration}/></Sequence>
 <Sequence name="Разбор весов" from={SHOTS[3].from} durationInFrames={SHOTS[3].duration}><Shot mode={3} duration={SHOTS[3].duration}/></Sequence>
 <Sequence name="Остановка времени и облёт" from={SHOTS[4].from} durationInFrames={SHOTS[4].duration}><Shot mode={4} duration={SHOTS[4].duration}/></Sequence>
 <Sequence name="Фронтальный проезд" from={SHOTS[5].from} durationInFrames={SHOTS[5].duration}><Shot mode={5} duration={SHOTS[5].duration}/></Sequence>
 <Sequence name="Торможение — боковой план" from={SHOTS[6].from} durationInFrames={SHOTS[6].duration}><Shot mode={6} duration={SHOTS[6].duration}/></Sequence>
 <Sequence name="Облёт к общему плану" from={SHOTS[7].from} durationInFrames={SHOTS[7].duration}><Shot mode={7} duration={SHOTS[7].duration}/></Sequence>
 <Sequence name="Подписывайся на канал Фактура" from={timing.duration} durationInFrames={78}><EndCard/></Sequence>
 </Track>
 <Track name="Русские слова под голос">{SHOTS.map(s=><Sequence key={s.id} name={`Реплика ${s.id+1}`} from={s.from} durationInFrames={s.duration}><SpokenCaptions shot={s}/></Sequence>)}</Track>
 <Track name="Голос и звуковые акценты"><Audio name="VoiceStudio и эффекты Freesound CC0" src={staticFile('audio/narration-sfx-v5.wav')} volume={1}/></Track>
 <Track name="Оригинальная фоновая музыка">{bgm&&<Audio name="Тихий инструментальный фон — Sound" src={staticFile('audio/music-bed-v5.wav')} volume={1}/>}</Track>
 </AbsoluteFill>;
