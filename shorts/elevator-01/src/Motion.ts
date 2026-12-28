// Motion grammar adapted from Video Shotcraft (Apache-2.0).
// Continuous digit carry and two-clock orbit: BulletTimeFreezeOrbit.tsx.
export const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export const smooth=(v:number)=>{v=clamp(v);return v*v*(3-2*v)};
export const out=(v:number)=>1-Math.pow(1-clamp(v),3);
export const ramp=(f:number,a:number,b:number)=>smooth((f-a)/(b-a));
export const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
export function contentTime(f:number){
 if(f<=40)return Math.max(0,f);
 if(f<48){const u=(f-40)/8;return 40+8*(u-u*u*u+.5*u*u*u*u);}
 if(f<=100)return 44;
 if(f<108){const u=(f-100)/8;return 44+8*(u*u*u-.5*u*u*u*u);}
 return f-60;
}
export function reading(mode:number,f:number,dur:number){
 if(mode===0)return 70;
 if(mode===1)return mix(70,75,ramp(f,18,Math.min(dur-24,72)));
 if(mode===2)return mix(75,65,ramp(f,dur*.45,dur*.82));
 if(mode===4)return mix(70,75,ramp(contentTime(f*170/dur),8,57));
 if(mode===5)return mix(75,70,ramp(f,0,38));
 if(mode===6)return mix(70,65,ramp(f,20,Math.min(dur-28,88)));
 return 70;
}
