import cv2
for a,b,n in(('c1_0.png','mz0.png',21),('c1_7m.png','mz7.png',20),('c1_11m.png','mz11.png',11)):
    m=cv2.imread(a);h,w=m.shape[:2];s=cv2.resize(m,(n,round(n*h/w)),interpolation=cv2.INTER_AREA);cv2.imwrite(b,cv2.resize(s,(w,h),interpolation=cv2.INTER_NEAREST))

for a,b,k in(('c1_0.png','mz0.png',42),('c1_7m.png','mz7.png',40)):  # 道具の所だけ隠す
    o=cv2.imread(a);m=cv2.imread(b);h,w=o.shape[:2];g=w/21 if k==42 else w/20
    q=lambda v:int(round(round(v/g)*g))
    o[:q(h*.215),:]=m[:q(h*.215),:];o[:q(h*.62),q(w*.47):]=m[:q(h*.62),q(w*.47):];cv2.imwrite(b,o)
