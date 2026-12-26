import urllib.request as u,urllib.parse as p,re,json,sys
from concurrent.futures import ThreadPoolExecutor as T
def g(url):
    try:h=u.urlopen(u.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read().decode()
    except Exception as e:return [],str(e)
    m=re.search(r'__NEXT_DATA__" type="application/json">(.*?)</script>',h,re.S)
    if not m:return [],'no'
    R={}
    def w(o):
        if isinstance(o,dict):
            if 'displayText' in o and 'id' in o:R[o['id']]=o
            for x in o.values():w(x)
        elif isinstance(o,list):
            for x in o:w(x)
    w(json.loads(m[1]));return list(R.values()),''
B='https://search.yahoo.co.jp/realtime/search'
U=[]
for q in sys.argv[1:]:
    for s in('&md=h',''):U.append(B+'?p='+p.quote(q)+'&ei=UTF-8'+s)
A={}
for r,(L,e) in zip(U,T(4).map(g,U)):
    print('#',len(L),e,p.unquote(r)[-60:])
    for o in L:A[o['id']]=o
json.dump(A,open('yq.json','w'),ensure_ascii=False)
for i,o in sorted(A.items(),key=lambda z:-(z[1].get('likesCount') or 0)):
    t=re.sub(r'\s+',' ',o['displayText'].replace('\tSTART\t','').replace('\tEND\t',''))
    print(i,o.get('likesCount'),t[:170])
