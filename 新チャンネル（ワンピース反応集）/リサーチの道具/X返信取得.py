import sys,json,subprocess
for i in sys.argv[1:]:
    c='';n=0;seen=set()
    for _ in range(6):
        j=json.loads(subprocess.run(['curl','-s','-m','20',f'https://api.fxtwitter.com/2/conversation/{i}'+(f'?cursor={c}' if c else '')],capture_output=True,text=True).stdout or '{}')
        if n==0:print('##',i,list(j),j.get('cursor') and str(j['cursor'])[:80])
        for k in('replies','thread'):
            for t in j.get(k) or []:
                if t.get('id') in seen:continue
                seen.add(t.get('id'));n+=1;print(t.get('id'),t.get('likes'),(t.get('text')or'').replace('\n',' ')[:230])
        u=j.get('cursor');u=u.get('bottom') if isinstance(u,dict) else u
        if not u or u==c:break
        c=__import__('urllib.parse').parse.quote(u)
