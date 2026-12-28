import sys,json,subprocess
from pathlib import Path
sys.path.insert(0,'/workspace/reel/voice-deps')
import numpy as np,soundfile as sf
r=Path('/workspace/faktura/shorts/socket-01');out=r/'public/audio';t=json.loads((r/'src/timing.json').read_text());sr=48000;N=round(t['duration']/30*sr)
def load(p):return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-f','f32le','-ac','2','-ar',str(sr),'-']),np.float32).reshape(-1,2).copy()
def fit(a):
 b=np.zeros((N,2),np.float32);b[:min(N,len(a))]=a[:N];return b
voice=fit(load(out/'narration-normalized.wav'));sfx=np.zeros_like(voice);raw=load(out/'fs-789840.mp3');cues=[]
for i in [1,2,3,4,6,7]:
 target=t['shots'][i]['from']/30;clip=raw.copy();clip*=10**(-23/20)/max(float(np.max(np.abs(clip))),1e-8);clip[-2400:]*=np.linspace(1,0,2400)[:,None];start=round((target-.195)*sr);sfx[start:start+len(clip)]+=clip;cues.append({'kind':'whoosh','source':'Freesound fs789840 CC0','target_peak_seconds':target,'placed_seconds':start/sr})
# Diagram foley: arrivals, packets moving around the circuit, and heart expansion peaks.
fx_manifest=json.loads((out/'diagram-sfx/audio-manifest.json').read_text());fx_assets={a['id']:a for a in fx_manifest['assets']}
def add_diagram_fx(key,frame,peak_db,kind):
 asset=fx_assets[key];clip=load(out/'diagram-sfx'/asset['file']);clip*=10**(peak_db/20)/max(float(np.max(np.abs(clip))),1e-8)
 head=min(len(clip),round(.003*sr));tail=min(len(clip),round(.015*sr));clip[:head]*=np.linspace(0,1,head)[:,None];clip[-tail:]*=np.linspace(1,0,tail)[:,None]
 target=frame/30;start=round((target-asset['analysis']['energy_peak_seconds'])*sr);length=min(len(clip),N-start);sfx[start:start+length]+=clip[:length]
 cues.append({'kind':kind,'source':key+' CC0','target_peak_frame':frame,'target_peak_seconds':target,'source_peak_seconds':asset['analysis']['energy_peak_seconds'],'placed_seconds':start/sr,'sample_peak_target_dbfs':peak_db})
for shot_id,local_frame in [(1,20),(2,4),(5,20)]:add_diagram_fx('fs:388958',t['shots'][shot_id]['from']+local_frame,-18.5,'diagram arrival')
for local_frame in [48,71,94]:add_diagram_fx('fs:388958',t['shots'][1]['from']+local_frame,-23,'circuit packet accent')
for local_frame in [9,44,79]:add_diagram_fx('fs:784658',t['shots'][3]['from']+local_frame,-18,'heart expansion pulse')
source=load(Path('/workspace/faktura/shorts/socket-01/audio-originals/background-v2.wav'));music=fit(source);music*=10**(-26.8/20)/max(float(np.sqrt(np.mean(music*music))),1e-8)
env=np.ones(N,np.float32)
for sh in t['shots']:
 a=round((sh['from']/30+sh['speechStart'])*sr);b=min(N,round((sh['from']/30+sh['speechStart']+sh['speechDuration'])*sr));env[a:b]=.52;a0=max(0,a-4800);b1=min(N,b+10560);env[a0:a]=np.minimum(env[a0:a],np.linspace(1,.52,a-a0));env[b:b1]=np.minimum(env[b:b1],np.linspace(.52,1,b1-b))
music*=env[:,None];music[:24000]*=np.linspace(0,1,24000)[:,None];music[-62400:]*=np.linspace(1,0,62400)[:,None]
limited=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','2','-i','pipe:0','-af','alimiter=limit=0.2239:attack=5:release=80:level=false:latency=true','-f','f32le','pipe:1'],input=music.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
music=fit(np.frombuffer(limited,dtype=np.float32).reshape(-1,2).copy())
base=voice+sfx;full=base+music;gain=min(1.,.84/max(float(np.max(np.abs(full))),1e-8))
for name,a in [('narration-sfx.wav',base),('music-bed.wav',music),('mix-full.wav',full)]:sf.write(out/name,a*gain,sr,subtype='PCM_16')
frames=[]
for f in range(t['duration']):
 a=voice[round(f/30*sr):round((f+1)/30*sr)];amp=float(np.sqrt(np.mean(a*a)));frames.append(round(min(1.,amp*11),3))
(r/'src/talk.json').write_text(json.dumps(frames))
report={'duration_seconds':N/sr,'voice':'Approved VoiceStudio Dmitri, same model and speed1.0; marked synthetic','music':'New original Sound instrumental v2: chamber-cinematic pizzicato strings/felt piano/bass clarinet; independent from elevator music; normalized bed and speech ducking','sfx_cues':cues,'gain':gain,'levels':{name:{'peak_dbfs':20*np.log10(max(float(np.max(np.abs(a*gain))),1e-12)),'rms_dbfs':20*np.log10(max(float(np.sqrt(np.mean((a*gain)**2))),1e-12))} for name,a in [('voice',voice),('sfx',sfx),('music',music),('full',full)]},'listening':'No listening claim; technical decoding and levels checked.'}
(r/'docs/audio-mix.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report['levels']))
