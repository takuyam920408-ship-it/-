import sys,re,json,subprocess,urllib.parse as P
from concurrent.futures import ThreadPoolExecutor as T
UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36"
def f(q):
    h=subprocess.run(["curl","-sL","-b","SOCS=CAI","--max-time","20","-A",UA,"-H","Accept-Language: ja","https://www.youtube.com/results?hl=ja&gl=JP&search_query="+P.quote(q)],capture_output=True,text=True).stdout
    m=re.search(r'ytInitialData = (\{.*?\});</script>',h,re.S);S={}
    def w(o):
        if isinstance(o,dict):
            if 'accessibilityText' in o and 'onTap' in o:
                i=re.search(r'"videoId": ?"([\w-]{11})"',json.dumps(o));S[i and i[1]]=('S',o['accessibilityText'])
            if 'videoRenderer' in o:r=o['videoRenderer'];S[r['videoId']]=(r.get('ownerText',{}).get('runs',[{}])[0].get('text',''),r['title']['runs'][0]['text']+' '+r.get('viewCountText',{}).get('simpleText',''))
            for x in o.values():w(x)
        elif isinstance(o,list):[w(x) for x in o]
    if m:w(json.loads(m[1]))
    return S
A={}
for s in T(4).map(f,sys.argv[1:]):A.update(s)
for i,(c,t) in A.items():print(i,c[:16],'|',t[:80])
