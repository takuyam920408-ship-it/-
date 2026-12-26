import cv2,numpy as np,subprocess,os,sys
from concurrent.futures import ThreadPoolExecutor as T
I=sys.argv[2:]
def g(z):
    i,k=z;f=f'k/{i}_{k}.jpg'
    if not os.path.exists(f):subprocess.run(['curl','-s','-m','15','-o',f,f'https://i.ytimg.com/vi/{i}/'+('maxresdefault' if k==0 else f'maxres{k}')+'.jpg'])
    a=cv2.imread(f);return np.zeros((135,240,3),np.uint8) if a is None or a.shape[1]<300 else cv2.resize(a,(240,135),interpolation=3)
A=list(T(16).map(g,[(i,k) for i in I for k in range(4)]));c=[]
for n in range(len(I)):
    r=np.hstack(A[n*4:n*4+4]);cv2.putText(r,I[n],(3,14),0,.45,(0,0,255),2);c.append(r)
while len(c)%2:c.append(c[-1]*0)
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(c[j:j+2]) for j in range(0,len(c),2)]))
