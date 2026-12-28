import sys,json,subprocess,math
from pathlib import Path
sys.path.insert(0,'/workspace/reel/voice-deps')
import numpy as np,soundfile as sf
r=Path(__file__).parent;t=json.loads((r/'src/timing.json').read_text());duration=t['duration']/30;out=r/'faktura-socket.mp4'
def run(args):return subprocess.run(args,capture_output=True,check=True).stdout
run(['ffmpeg','-v','error','-y','-i',str(r/'intro-sample.mp4'),'-i',str(r/'socket-rest.mp4'),'-i',str(r/'public/audio/mix-full.wav'),'-filter_complex','[0:v]setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0[v]','-map','[v]','-map','2:a:0','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-ar','48000','-t',str(duration),'-movflags','+faststart',str(out)])
probe=json.loads(run(['ffprobe','-v','error','-show_entries','format=duration:stream=codec_name,width,height,nb_frames,duration,sample_rate,channels,start_time','-of','json',str(out)]));assert int(probe['streams'][0]['nb_frames'])==t['duration'],probe
run(['ffmpeg','-v','error','-i',str(out),'-f','null','-'])
pcm=np.frombuffer(run(['ffmpeg','-v','error','-i',str(out),'-map','0:a:0','-f','f32le','-ac','2','-ar','48000','-']),dtype=np.float32).reshape(-1,2)
ref,_=sf.read(r/'public/audio/mix-full.wav',dtype='float32');offset=[]
for sec in [4.6,15.433333,33.833333]:
 start=round((sec-.25)*48000);a=ref[start:start+28800].mean(axis=1)[::6];b=pcm[start-120:start+28920].mean(axis=1)[::6];offset.append((int(np.argmax(np.correlate(b,a,'valid')))*6-120)/48000)
report={'output':str(out),'bytes':out.stat().st_size,'probe':probe,'decode_passed':True,'audio_peak_dbfs':20*np.log10(float(np.max(np.abs(pcm)))),'audio_rms_dbfs':20*np.log10(float(np.sqrt(np.mean(pcm*pcm)))),'aac_timing_offsets_seconds':offset,'intro_sample_seconds':4.6,'emotions_sample_seconds':8,'mascot':'Same approved geometry plus expression rig; source v1 retained','voice':'Same approved VoiceStudio Dmitri atspeed1.0; marked synthetic; no provider/model change','music':'Previously approved original Sound instrumental reused and edited','listening':'Not auditioned; no listening quality claims.'}
(r/'docs/verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False),flush=True)
frames=set([30,60,65,84,98,110,137,138,139,t['duration']-1])
for sh in t['shots']:
 frames.add(sh['from']+sh['duration']//2);on=sh['from']+math.ceil(sh['captions'][0]['startMs']/1000*30);frames.update([max(0,on-1),on])
frames=sorted(frames);folder=r/'final-frames';folder.mkdir(exist_ok=True);filt='select='+ '+'.join(f'eq(n\\,{n})' for n in frames)
run(['ffmpeg','-v','error','-y','-i',str(out),'-vf',filt,'-fps_mode','vfr','-q:v','2',str(folder/'extract-%03d.jpg')])
for i,n in enumerate(frames,1):(folder/f'extract-{i:03}.jpg').rename(folder/f'frame-{n:04}.jpg')
print('Final frames',len(frames),flush=True)
