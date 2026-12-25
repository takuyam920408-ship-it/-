import cv2,sys
def mz(a,b,n):
    m=cv2.imread(a);h,w=m.shape[:2];s=cv2.resize(m,(n,round(n*h/w)),interpolation=cv2.INTER_AREA);cv2.imwrite(b,cv2.resize(s,(w,h),interpolation=cv2.INTER_NEAREST))
if sys.argv[1]=='0': mz('c1_0.png','mz.png',15)
else:
    for i in(7,8): mz(f'c1_{i}b.png',f'c1_{i}.png',24)
