import json,urllib.request as u,urllib.parse as p,wave,re,sys,st
import data
I={'ずんだもん':3,'めたん':2,'武宏':11,'つむぎ':8};op=u.build_opener(u.ProxyHandler({}));A='http://127.0.0.1:50021';F={}
def Q(t,w):
    q=json.load(op.open(u.Request(f'{A}/audio_query?speaker={w}&text='+p.quote(t),method='POST')))
    q.update(speedScale=1.25,prePhonemeLength=.04,postPhonemeLength=.10,outputSamplingRate=48000,intonationScale=1.25 if w!=3 else 1.15);q['pauseLengthScale']=.55;return q
def D(q):
    s=0
    for a in q['accent_phrases']:
        s+=sum((m['consonant_length'] or 0)+m['vowel_length'] for m in a['moras'])
        if a['pause_mora']:s+=a['pause_mora']['vowel_length']*.55
    return s/1.25
for V in sys.argv[1]:
    tot=0;DD=[]
    for i,c in enumerate(data.S[V]['cuts'],1):
        w=I[c[0]];q=Q(c[2],w);b=op.open(u.Request(f'{A}/synthesis?speaker={w}',data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read();open(f'v{V}_{i}.wav','wb').write(b)
        if i==1 and V in data.H:
            h=I[data.H[V][0]];g=Q(data.H[V][1],h);g['postPhonemeLength']=.06
            e=op.open(u.Request(f'{A}/synthesis?speaker={h}',data=json.dumps(g).encode(),headers={'Content-Type':'application/json'})).read()
            import io,numpy as np
            f=[np.frombuffer(wave.open(io.BytesIO(k)).readframes(10**8),np.int16).astype(float) for k in(e,b)]
            z=[k*(3200/np.sqrt((k[abs(k)>300]**2).mean())) for k in f]
            o=wave.open(f'v{V}_1.wav','wb');o.setparams((1,2,48000,0,'NONE',''));o.writeframes(np.concatenate(z).clip(-32767,32767).astype(np.int16).tobytes());o.close();print('帯',len(f[0])/48000,re.sub("[/']",'',g['kana']))
        d=wave.open(f'v{V}_{i}.wav').getnframes()/48000;tot+=d;DD.append(d)
        if i==1:
            for j,(_,f) in enumerate(data.FT[V]):
                if f is not None and V in data.H:assert c[2].startswith(f);F[f'{V}_1_{j}']=(len(e)/2/48000+(.04+D(Q(f,w)) if f else 0))/d
        for s in st.states(V):
            if s[0]==i>1 and s[2]:
                assert c[2].startswith(s[2]),(c[2],s[2]);F[f'{V}_{i}_{s[1]}']=(.04+D(Q(s[2],w))+.06)/d
        print(V,i,round(d,2),re.sub("[/']",'',q['kana']))
    print(V,tot);json.dump({V:DD},open(f'../d{V}.json','w'))
    json.dump(F,open(f'frac{V}.json','w'))
