import sys,os,pathlib,json,math,re,subprocess,difflib
sys.path[:0]=['/workspace/reel/voice-deps','/workspace/reel/voicestudio-repo/backend']
os.environ['OMNIVOICE_SHERPA_MODEL']='/workspace/reel/models/vits-piper-ru_RU-dmitri-medium'
os.environ['OMNIVOICE_DATA_DIR']='/workspace/reel/voicestudio-data'
os.environ['OMNIVOICE_TTS_BACKEND']='sherpa-onnx'
import torch,numpy as np,soundfile as sf
from services.tts_backend import SherpaOnnxBackend
from services.watermark import mark_synthetic
from vosk import Model,KaldiRecognizer,SetLogLevel
SetLogLevel(-1);torch.set_num_threads(2)
root=pathlib.Path('/workspace/faktura/shorts/socket-01');out=root/'public/audio';out.mkdir(exist_ok=True)
scripts=[
'Почему розетка может остановить сердце? Снаружи ведь это просто пластик.',
'Опасность возникает, когда электрический ток получает путь через тело человека.',
'Нервы и мышцы сами работают с электрическими сигналами. Внешний ток вмешивается в эту систему.',
'Он может нарушить дыхание и ритм сердца.',
'А сильное сокращение мышц иногда не даёт человеку отпустить источник тока.',
'Влажная кожа повышает риск: её сопротивление прохождению тока становится ниже.',
'Поэтому не лезь в розетку пальцами или предметами. И не проверяй электричество на себе.',
'Подписывайся на канал Фактура. Удивительное — простыми словами.'
]
b=SherpaOnnxBackend();print('backend',b.is_available(),flush=True)
model=Model('/workspace/reel/models/vosk-model-small-ru-0.22');sr=b.sample_rate
all_audio=[];shots=[];cursor=0
norm=lambda s:re.sub('[^а-яa-z0-9]','',s.lower().replace('ё','е'))
for i,text in enumerate(scripts):
 p=out/f'narrator-{i}.wav'
 if p.exists():a,rate=sf.read(p,dtype='float32')
 else:
  a=b.generate(text,speed=1.0,language='ru')
  if a.numel()<sr:raise RuntimeError('Empty or short TTS result')
  a=mark_synthetic(a,sr,context='reel.russian_narration').squeeze().numpy()
  # Retain short natural breaths; trim only excess edge silence.
  active=np.where(np.abs(a)>.006)[0]
  if len(active):a=a[max(0,active[0]-int(.05*sr)):min(len(a),active[-1]+int(.10*sr))]
  sf.write(p,a,sr,subtype='PCM_16')
 speech=len(a)/sr;lead=.22;tail=.45 if i<7 else .8
 duration=max([4.1,4.0,5.3,3.8,4.3,4.1,4.4,3.5][i],lead+speech+tail);frames=math.ceil(duration*30);duration=frames/30
 pcm=subprocess.run(['ffmpeg','-v','error','-i',str(p),'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True,check=True).stdout
 r=KaldiRecognizer(model,16000,json.dumps([re.sub(r"[^а-яё ]", " ", text.lower()),"[unk]"],ensure_ascii=False));r.SetWords(True);recognized=[]
 for off in range(0,len(pcm),8000):
  if r.AcceptWaveform(pcm[off:off+8000]):recognized+=json.loads(r.Result()).get('result',[])
 recognized+=json.loads(r.FinalResult()).get('result',[])
 words=[w for w in text.replace('—',' ').split() if norm(w)]
 matcher=difflib.SequenceMatcher(a=[norm(w) for w in words],b=[norm(w['word']) for w in recognized],autojunk=False)
 timing={}
 for block in matcher.get_matching_blocks():
  for k in range(block.size):timing[block.a+k]=recognized[block.b+k]
 # Missing words are interpolated between adjacent acoustic matches.
 for j in range(len(words)):
  if j in timing:continue
  left=max([k for k in timing if k<j],default=-1);right=min([k for k in timing if k>j],default=len(words))
  a0=timing[left]['end'] if left>=0 else 0;b0=timing[right]['start'] if right<len(words) else speech
  step=max(.06,(b0-a0)/(right-left-1))
  timing[j]={'start':a0+(j-left-1)*step,'end':min(speech,a0+(j-left)*step),'conf':None}
 caps=[{'text':(' ' if j else '')+w,'startMs':round((lead+timing[j]['start'])*1000),'endMs':round((lead+timing[j]['end'])*1000),'timestampMs':round((lead+(timing[j]['start']+timing[j]['end'])/2)*1000),'confidence':timing[j].get('conf')} for j,w in enumerate(words)]
 pages=[];sentences=[];part=[]
 for c in caps:
  part.append(c)
  if re.search('[.!?]$',c['text']):sentences.append(part);part=[]
 if part:sentences.append(part)
 for sent in sentences:
  n=max(1,(len(sent)+3)//4);k=(len(sent)+n-1)//n
  for off in range(0,len(sent),k):
   words=sent[off:off+k];pages.append({'words':words,'startMs':words[0]['startMs'],'endMs':words[-1]['endMs']+150})
 for j in range(len(pages)-1):pages[j]['endMs']=min(pages[j]['endMs'],pages[j+1]['startMs'])
 shots.append({'id':i,'from':cursor,'duration':frames,'speechStart':lead,'speechDuration':speech,'text':text,'captions':caps,'pages':pages})
 clip=np.zeros(round(duration*sr),dtype=np.float32);start=round(lead*sr);clip[start:start+len(a)]=a
 all_audio.append(clip);cursor+=frames
 print(i,round(speech,2),frames,'aligned',sum(x.size for x in matcher.get_matching_blocks()),'/',len(words),flush=True)
a=np.concatenate(all_audio);peak=np.max(np.abs(a));a*=min(1.0,.90/max(peak,1e-6));sf.write(out/'narration.wav',a,sr,subtype='PCM_16')
(root/'src/timing.json').write_text(json.dumps({'fps':30,'duration':cursor,'shots':shots},ensure_ascii=False,indent=2))
(root/'narration.txt').write_text('\n\n'.join(scripts)+'\n')
print('DONE',cursor/30,'seconds',len(a)/sr,flush=True)
