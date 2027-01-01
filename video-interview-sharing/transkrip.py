import json,sys,wave,numpy as np
def L(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
from faster_whisper import WhisperModel
m=WhisperModel("large-v3",device="cpu",compute_type="int8",cpu_threads=2)
for n in sys.argv[1:]:
    s,_=m.transcribe(L(f"dn16/IMG_{n}.wav"),language="ms",word_timestamps=True,beam_size=3,condition_on_previous_text=False,initial_prompt="Hai, I nak share journey I. Protein, meal plan, scan makanan, coach, support system, coaching, follow, like, share and let's stay fit together.")
    o=[dict(s=x.start,e=x.end,t=x.text,w=[(float(w.start),float(w.end),w.word,round(float(w.probability),2)) for w in x.words]) for x in s]
    json.dump(o,open(f"tr_{n}.json","w"),ensure_ascii=False)
    print("==",n,flush=True)
    for x in o: print(f"[{x['s']:.2f}-{x['e']:.2f}]{x['t']}",flush=True)
