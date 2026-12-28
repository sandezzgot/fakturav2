from pathlib import Path
r=Path('/workspace/faktura');s=(r/'mascot/FakturaMascot.tsx').read_text();s=s.replace("import React from 'react';","import React,{useMemo} from 'react';")
a=s.index('export function FakturaMascot(');b=s.index('\n <Box p={[-.27',a)
s=s[:a]+'''function ExpressionMouth({emotion,talk=0}:any){
 const smile=emotion==='happy'||emotion==='relieved';const frown=emotion==='sad'||emotion==='concerned';
 const geo=useMemo(()=>new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-.16,0,0),new THREE.Vector3(0,smile?-.13:.10,.018),new THREE.Vector3(.16,0,0)),14,.024,6,false),[smile]);
 if(smile||frown)return <group position={[0,-.35,.565]}><mesh geometry={geo}><Mat color='#8b4b38'/></mesh>{talk>.12&&<Ball p={[0,smile?-.055:.015,-.004]} s={[.10,.02+.045*talk,.025]} c='#8b4b38'/>}</group>;
 return <Ball p={[0,-.37,.535]} s={[emotion==='surprised'?.14:.105,(emotion==='surprised'?.12:.045)+.065*talk,.032]} c='#8b4b38'/>;
}
export function FakturaMascot({t=0,mode=0,lowerOnly=false,emotion='curious',express=1,talk=0,gesture='none'}:any){
 const w=Math.max(0,Math.min(1,express));const happy=emotion==='happy'||emotion==='relieved';const worried=emotion==='concerned'||emotion==='sad';const surprised=emotion==='surprised';
 const look=(worried?.17:happy?.025:.10)*w;const phase=t%3.8;const blink=1-.92*ramp(phase,3.54,3.64)*(1-ramp(phase,3.64,3.76));
 const eyeY=1+(happy?-.20:worried?-.12:surprised?.10:0)*w;
 const browY=(surprised?.12:worried?.035:happy?.025:0)*w;
 const browA=(worried?.30:happy?.11:surprised?.02:-.12)*w;
 const headRoll=(worried?.07:happy?-.055:surprised?-.025:-.045)*w;
 const gaze=(worried?-.035:happy?.015:0)+.012*Math.sin(t*.9);
 const wave=happy&&gesture!=='none'?w:0;const explain=gesture==='explain'?w:0;const surpriseArm=surprised?.18*w:0;
 const L=[-.66-explain*.24-surpriseArm,1.11+explain*.62+surpriseArm,.30+explain*.10];
 const R=[.66+wave*(.17+.12*Math.sin(t*7.5))+surpriseArm,1.11+wave*1.35+surpriseArm,.30];
 return <group position={[0,.245,0]} rotation={[worried?-.025*w:0,0,happy?.016*Math.sin(t*3)*w:worried?.025*w:0]}>
''' +s[b:]
s=s.replace("<Limb a={[-.75,1.52,.04]} b={[-.66+arm,1.14+arm,.30]} r={.16}/>","<Limb a={[-.75,1.52,.04]} b={L} r={.16}/>")
s=s.replace("<Limb a={[.48,2,0]} b={[.75,1.52,.04]} r={.19}/><Limb a={[.75,1.52,.04]} b={[.66-arm,1.14+arm,.30]} r={.16}/>","<Limb a={[.48,2,0]} b={[.75,1.52+wave*.45,.04]} r={.19}/><Limb a={[.75,1.52+wave*.45,.04]} b={R} r={.16}/>")
s=s.replace("<Ball p={[-.66+arm,1.11+arm,.30]} s={[.18,.21,.17]}/><Ball p={[.66-arm,1.11+arm,.30]} s={[.18,.21,.17]}/>","<Ball p={L} s={[.18,.21,.17]}/><Ball p={R} s={[.18,.21,.17]}/>")
s=s.replace("rotation={[look,Math.sin(t*.8)*.10,mode===2?-.08*pose:0]}","rotation={[look,Math.sin(t*.8)*.055,headRoll]}")
s=s.replace('.255*blink','.255*blink*eyeY').replace('.13*blink','.13*blink*eyeY')
s=s.replace("p={[-.22,-.015,.616]}","p={[-.22+gaze,-.015,.616]}").replace("p={[.28,-.015,.616]}","p={[.28+gaze,-.015,.616]}")
s=s.replace("p={[-.25,.36,.53]}","p={[-.25,.36+browY,.53]}").replace("p={[.25,.36,.53]}","p={[.25,.36+browY,.53]}")
s=s.replace("mode===2?-.20:.12","browA").replace("mode===2?.20:-.12","-browA")
s=s.replace("<Ball p={[0,-.37,.51]} s={[mode===7?.19:mode===2?.14:.105,mode===7?.065:mode===2?.15:.105,.035]} c='#8b4b38'/>","<ExpressionMouth emotion={emotion} talk={talk}/>")
assert 'arm' not in s and 'pose' not in s
(r/'mascot/FakturaMascotAnimated.tsx').write_text(s)
(r/'shorts/socket-01/src/FakturaMascot.tsx').write_text(s)
