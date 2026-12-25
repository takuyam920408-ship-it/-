import json,urllib.request as u,urllib.parse as p,wave,re
from L import C
op=u.build_opener(u.ProxyHandler({}));A='http://127.0.0.1:50021';tot=0
for i,c in enumerate(C,1):
    w=c[0][0];q=json.load(op.open(u.Request(f'{A}/audio_query?speaker={w}&text='+p.quote(c[3]),method='POST')))
    q.update(speedScale=1.25,prePhonemeLength=.04,postPhonemeLength=.10,outputSamplingRate=48000,intonationScale=1.25 if w!=3 else 1.15,volumeScale=1.);q['pauseLengthScale']=.55
    b=op.open(u.Request(f'{A}/synthesis?speaker={w}',data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read();open(f'v1_{i}.wav','wb').write(b)
    x=wave.open(f'v1_{i}.wav');d=x.getnframes()/48000;print(i,round(tot,2),round(d,2),re.sub("[/']",'',q['kana']));tot+=d
print(tot)
