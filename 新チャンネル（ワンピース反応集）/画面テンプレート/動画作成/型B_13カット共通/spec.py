import json,st
P={}
for V,d in(('A','../../b6'),('B','../B'),('C','../C')):
    P[V+'_1_0']=json.load(open(d+'/spec.json'))['1_1']
    t=P[V+'_1_0']['title']
    for i,j,p,im,T,q,c in st.states(V):
        if i==1:continue
        e=dict(quote='引用：'+q,title=t,foot=[''],pics=[],logo='logo.png',telop={'text':T})
        if c[1][0]=='「':e['telop']['kind']='反応'
        P[f'{V}_{i}_{j}']=e
json.dump(P,open('spec.json','w'),ensure_ascii=False)
