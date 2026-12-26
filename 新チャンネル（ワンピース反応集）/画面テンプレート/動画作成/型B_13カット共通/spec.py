import json,st
P={}
for V,d in(('A','../../b6'),('B','../B'),('C','../C'),('D','../B'),('E','../B'),('F','../B')):
    P[V+'_1_0']=json.load(open(d+'/spec.json'))['1_1']
    h=P.pop(V+'_1_0');t=st.data.S[V]['title'];h['title']=t
    if V=='D':h.update(quote='引用：'+st.Y,box=[566,590,500,650],arrow=[540,960,-90])
    if V in'EF':h.update(quote='引用：'+st.Q[V][1],arrow=[545,940,-90])
    for j,(f,_) in enumerate(st.data.FT[V]):P[f'{V}_1_{j}']=dict(h,foot=[f])
    for i,j,p,im,T,q,c in st.states(V):
        if i==1:continue
        e=dict(quote='引用：'+q,title=t,foot=[''],pics=[],logo='logo.png',telop={'text':T})
        if c[1][0]=='「':e['telop']['kind']='反応'
        P[f'{V}_{i}_{j}']=e
P={k:v for k,v in P.items() if k[0]=='F'}
json.dump(P,open('spec.json','w'),ensure_ascii=False)
