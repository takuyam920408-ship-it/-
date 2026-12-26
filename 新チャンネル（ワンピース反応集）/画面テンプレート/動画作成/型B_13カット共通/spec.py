# 使い方： python3 spec.py F
import json,st,sys
P={}
for V in sys.argv[1]:
    t=st.data.S[V]['title'];h=dict(pics=[],logo='logo.png',box=[-900,0,10,10],arrow=[545,940,-90],title=t,quote='引用：'+st.Q[V][1])
    for j,(f,_) in enumerate(st.data.FT[V]):P[f'{V}_1_{j}']=dict(h,foot=[f])
    for i,j,p,im,T,q,c in st.states(V):
        if i==1:continue
        e=dict(quote='引用：'+q,title=t,foot=[''],pics=[],logo='logo.png',telop={'text':T})
        if c[1][0]=='「':e['telop']['kind']='反応'
        P[f'{V}_{i}_{j}']=e
json.dump(P,open('spec.json','w'),ensure_ascii=False)
