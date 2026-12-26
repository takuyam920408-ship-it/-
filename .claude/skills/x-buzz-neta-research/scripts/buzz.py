#!/usr/bin/env python3
"""Xで表示回数の多い投稿を、期間を切って拾う。
  python3 buzz.py scan  作業フォルダ --days 180 "ワンピース" "ONE PIECE" "(ゾロ サンジ)"   Yahoo!リアルタイム検索を1日ずつ区切って集める
  python3 buzz.py views 作業フォルダ [--min-likes 2500]                                   表示回数を調べる（1回で最大400件。残りが0になるまでくり返す）
  python3 buzz.py list  作業フォルダ --days 180 [--min-views 500000] [--must 語1,語2]      基準を超えた投稿を多い順に出す
  python3 buzz.py show  作業フォルダ 投稿ID ...                                            全文と画像URL
  python3 buzz.py tube  "検索語" ...                                                      YouTubeで既に動画になっていないか
同じ作業フォルダで scan を何度走らせても結果は足される。止まっても続きから。"""
import argparse,datetime as D,glob,hashlib,json,os,re,subprocess,time,urllib.parse as P
from concurrent.futures import ThreadPoolExecutor as T
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36'
def get(u,*x):return subprocess.run(['curl','-sL','--max-time','15','-A',UA,*x,u],capture_output=True,text=True).stdout
def load(f,d):return json.load(open(f)) if os.path.exists(f) else d
def save(f,o):json.dump(o,open(f,'w'),ensure_ascii=False)
JST=D.timezone(D.timedelta(hours=9))
def start(days):return int((D.datetime.now(JST).replace(hour=0,minute=0,second=0,microsecond=0)-D.timedelta(days=days)).timestamp())
def walk(o,k,R):
    if isinstance(o,dict):
        if k in o:R.append(o)
        for v in o.values():walk(v,k,R)
    elif isinstance(o,list):
        for v in o:walk(v,k,R)
    return R
def scan(a):
    os.makedirs(a.dir,exist_ok=True);days=range(start(a.days),int(time.time()),86400)
    def one(j):
        q,s=j;m=re.search(r'__NEXT_DATA__[^>]*>(.*?)</script>',get(f'https://search.yahoo.co.jp/realtime/search?p={P.quote(q)}&since={s}&until={s+86400}&md=h'),re.S)
        return None if not m else {o['id']:dict(l=o.get('likesCount')or 0,t=o['createdAt'],x=re.sub('\tSTART\t|\tEND\t','',o['displayText'])) for o in walk(json.loads(m[1]),'displayText',[]) if 'likesCount' in o and 'id' in o}
    for q in a.q:
        f=f'{a.dir}/s_{hashlib.md5(q.encode()).hexdigest()[:8]}.json';A=load(f,{});bad=0
        with T(8) as p:
            for r in p.map(one,[(q,s) for s in days]):
                if r is None:bad+=1
                else:A.update(r)
        save(f,A);print(q,len(A),'件','取れなかった日',bad,flush=True)
def posts(d):
    A={}
    for f in glob.glob(d+'/s_*.json'):A.update(load(f,{}))
    return A
def fetch(i):
    for _ in(1,2):
        try:j=json.loads(get('https://api.fxtwitter.com/status/'+i))
        except ValueError:time.sleep(1);continue
        t=j.get('tweet')
        if not t:return dict(err=j.get('message'))
        m=(t.get('media')or{}).get('all')or[]
        return dict(v=t.get('views')or 0,l=t.get('likes')or 0,u=t['author'].get('screen_name'),t=t['created_timestamp'],x=t.get('text',''),m=[z.get('thumbnail_url')or z.get('url') for z in m],k=[z.get('type') for z in m])
    return None
def views(a):
    f=a.dir+'/views.json';V=load(f,{});I=[i for i,o in sorted(posts(a.dir).items(),key=lambda z:-z[1]['l']) if o['l']>=a.min_likes and i not in V]
    with T(6) as p:
        for i,r in zip(I[:400],p.map(fetch,I[:400])):
            if r:V[i]=r
    save(f,V);print('調べた',len(V),'／残り',max(0,len(I)-400))
def lst(a):
    V=load(a.dir+'/views.json',{});s=start(a.days);w=[z for z in a.must.split(',') if z]
    L=sorted(((i,o) for i,o in V.items() if o.get('v',0)>=a.min_views and o['t']>=s and (not w or any(z.lower() in o['x'].lower() for z in w))),key=lambda z:-z[1]['v']);print(len(L),'件')
    for i,o in L:print(D.datetime.fromtimestamp(o['t'],JST).strftime('%m-%d'),f"{o['v']//10000}万♥{o['l']}",f"x.com/{o['u']}/status/{i}",'・'.join(map(str,o['k'][:4])),'|',re.sub(r'https?://\S+|\s+',' ',o['x'])[:90])
def show(a):
    f=a.dir+'/views.json';V=load(f,{})
    for i in a.q:
        o=V.get(i)
        if not o or 'x' not in o:o=fetch(i) or {'err':'取れない'};V[i]=o
        print('\n##',i,o.get('u'),o.get('v'),'♥',o.get('l'),o.get('err',''));print(o.get('x',''));print(*(o.get('m')or[]),sep='\n')
    os.makedirs(a.dir,exist_ok=True);save(f,V)
def tube(a):
    def one(q):
        m=re.search(r'ytInitialData = (\{.*?\});</script>',get('https://www.youtube.com/results?hl=ja&gl=JP&search_query='+P.quote(q),'-b','SOCS=CAI'),re.S)
        if not m:return q,None
        j=json.loads(m[1]);R=[o['shortsLockupViewModel'].get('accessibilityText','') for o in walk(j,'shortsLockupViewModel',[])]
        for o in walk(j,'videoRenderer',[]):
            v=o['videoRenderer'];R.append(' / '.join([v['title']['runs'][0]['text'],v.get('shortViewCountText',{}).get('simpleText','?'),v.get('publishedTimeText',{}).get('simpleText','?')]))
        return q,R
    with T(4) as p:
        for q,R in p.map(one,a.q):
            print('\n##',q);print('取れなかった' if R is None else '\n'.join('  '+r[:130] for r in R[:15]) or '  0件')
p=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter);S=p.add_subparsers(dest='c',required=True)
for n,fn in dict(scan=scan,views=views,list=lst,show=show,tube=tube).items():
    s=S.add_parser(n);s.set_defaults(fn=fn)
    if n!='tube':s.add_argument('dir')
    if n in('scan','list'):s.add_argument('--days',type=int,default=180)
    if n=='views':s.add_argument('--min-likes',type=int,default=2500)
    if n=='list':s.add_argument('--min-views',type=int,default=500000);s.add_argument('--must',default='')
    if n in('scan','show','tube'):s.add_argument('q',nargs='+')
a=p.parse_args();a.fn(a)
