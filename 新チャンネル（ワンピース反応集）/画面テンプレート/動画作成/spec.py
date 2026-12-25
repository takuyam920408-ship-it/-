import json
from L import *
P={}
for i,c in enumerate(C,1):
    d=dict(quote='引用：'+c[4],title=TITLE,foot=[FOOT],pics=[],logo='logo.png')
    if i==1:d.update(box=[566,590,500,650],arrow=[540,960,-90])
    else:
        d['telop']={'text':c[2].split('/')}
        if c[1] in('反応','締め'):d['telop']['kind']='反応'
    P[f'1_{i}']=d
import copy
for i,t in((7,['しかも','年間1位は…']),(8,['2位も…'])):
    P[f'1_{i}b']=copy.deepcopy(P[f'1_{i}']);P[f'1_{i}']['telop']['text']=t
json.dump(P,open('spec.json','w'),ensure_ascii=False)
