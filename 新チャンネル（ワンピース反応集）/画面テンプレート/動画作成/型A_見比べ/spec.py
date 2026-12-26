import json
from L import *
P={}
for i,c in enumerate(C,1):
    d=dict(quote='引用：'+c[4],title=TITLE,foot=[FOOT],pics=[],logo='logo.png')
    if i==1:d.update(box=[-900,0,10,10],arrow=[960,950,180])
    else:
        d['telop']={'text':c[2].split('/')}
        if c[1] in('反応','締め'):d['telop']['kind']='反応'
    P[f'1_{i}']=d
import copy
for i,t in((7,['そしてコビーを','脅した銃は…']),):
    P[f'1_{i}b']=copy.deepcopy(P[f'1_{i}']);P[f'1_{i}']['telop']['text']=t
P['1_11b']=copy.deepcopy(P['1_11']);P['1_11b']['telop']['text']=['まさかの','吸盤']
json.dump(P,open('spec.json','w'),ensure_ascii=False)
