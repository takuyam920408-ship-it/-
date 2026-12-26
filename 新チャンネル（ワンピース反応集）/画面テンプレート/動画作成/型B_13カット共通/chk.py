import cv2,re,json,numpy as np,st,sys
V=sys.argv[1];P=[float(x) for x in re.findall(r'float64\(([\d.]+)\)',open(f't{V}.txt').read())];FR=json.load(open('frac%s.json'%V))
S={}
for q in st.states(V):S.setdefault(q[0],[]).append(FR.get(f'{V}_{q[0]}_{q[1]}',0))
T=[]
for i,f in S.items():
    f=f+[1];d=P[i]-P[i-1];T+=[P[i-1]+d*(a+.6*(b-a)) for a,b in zip(f,f[1:])]
c=cv2.VideoCapture(f'f{V}.mp4');I=[]
for t in T:c.set(0,t*1000);I.append(cv2.resize(c.read()[1],(300,533),interpolation=3))
while len(I)%6:I.append(np.zeros((533,300,3),np.uint8))
cv2.imwrite(f'k{V}.jpg',np.vstack([np.hstack(I[i:i+6]) for i in range(0,len(I),6)]))
