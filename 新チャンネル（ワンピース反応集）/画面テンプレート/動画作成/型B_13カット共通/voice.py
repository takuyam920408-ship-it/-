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
    tot=0
    for i,c in enumerate(data.S[V]['cuts'],1):
        w=I[c[0]];q=Q(c[2],w);b=op.open(u.Request(f'{A}/synthesis?speaker={w}',data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read();open(f'v{V}_{i}.wav','wb').write(b)
        d=wave.open(f'v{V}_{i}.wav').getnframes()/48000;tot+=d
        for s in st.states(V):
            if s[0]==i and s[2]:
                assert c[2].startswith(s[2]),(c[2],s[2]);F[f'{V}_{i}_{s[1]}']=(.04+D(Q(s[2],w))+.06)/d
        print(V,i,round(d,2),re.sub("[/']",'',q['kana']))
    print(V,tot)
json.dump(F,open('frac.json','w'))
