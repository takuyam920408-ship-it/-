import json,re
Y='ONE PIECE公式YouTubeチャンネル'
def load(n): return json.load(open(f'/tmp/claude-0/s/943259570652/scratchpad/numa/{n}'))
O='オリコン';L='尾田先生の手紙（ジャンプフェスタ2027）'
Q={1:[Y,Y,O,Y,Y,Y,Y,O+'／'+Y,O,Y,Y,Y,Y],2:[L,L,L]+[Y]*10}
P={}
for n,f,foot,box,arrow in((1,'cuts.json','どゆこと！？',[558,806,514,452],[552,1032,-90]),(2,'cuts2.json','もっとある？',[128,895,450,234],[612,1118,141])):
    for i,c in enumerate(load(f),1):
        d=dict(quote='引用：'+Q[n][i-1],title=c['title'],foot=[foot],pics=[],logo='logo.png')
        if i==1: d.update(box=box,arrow=arrow)
        else: d['telop']=c['telop']
        P[f'{n}_{i}']=d
json.dump(P,open('spec.json','w'),ensure_ascii=False)
