import cv2,numpy as np,subprocess,wave,sys
n=int(sys.argv[1]);out=sys.argv[2];FPS=30;SR=48000
def wav(f):
    w=wave.open(f);a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    return a.reshape(-1,w.getnchannels()).mean(1)
def mp3(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'../se/{f}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
V=[wav(f'v{n}_{i}.wav') for i in range(1,14)]
F=[round(len(v)/SR*FPS+({6:.35,7:.25,10:1.0,12:.5}.get(i,0)*FPS)+.5) for i,v in enumerate(V)]
S=np.r_[0,np.cumsum(F)];tot=int(S[-1]);A=np.zeros(int(tot/FPS*SR)+SR*4,np.float32)
def put(a,t,g=1.,mx=None):
    if mx: a=a[:int(mx*SR)].copy();k=int(.25*SR);a[-k:]*=np.linspace(1,0,k)
    i=int(t*SR);A[i:i+len(a)]+=a[:len(A)-i]*g
vr=lambda a:np.sqrt((a[np.abs(a)>.01]**2).mean())
for i,v in enumerate(V): put(v,S[i]/FPS,.13/vr(v))   # 話者ごとの声の大きさをそろえる
def se(f,t,peak,mx=None): a=mp3(f);put(a,max(0,t),peak/np.abs(a).max(),mx)
se('drum-japanese1',0,.30,1.6)
R=(4,6,10,12)
for i in R: se('pa1',S[i-1]/FPS,.16,.6)
RV={6:.52,10:.66}
for i,x in RV.items(): se('shakin1',(S[i]+F[i]*x)/FPS,.24,1.2)
se('drum-japanese1',(S[6]+F[6]*.52)/FPS,.2,1.4); se('drum-japanese1',S[12]/FPS,.22,1.6)
if n==2: se('stupid3',S[6]/FPS-.95,.16,.9)
A=A[:int(tot/FPS*SR)];wave_=wave.open(f'a{n}.wav','wb');wave_.setnchannels(1);wave_.setsampwidth(2);wave_.setframerate(SR);wave_.writeframes((np.clip(A,-1,1)*32767).astype(np.int16).tobytes());wave_.close()
sky=cv2.imread('sky.png')
g=sky[:,:1].copy();W=1100
wide=np.concatenate([sky,cv2.resize(cv2.GaussianBlur(sky,(0,0),20),(20,1920))],1)
pf=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r',str(FPS),'-i','-','-i',f'a{n}.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',out],stdin=subprocess.PIPE)
def pic(f): return cv2.imread(f)
for i in range(13):
    P=[pic(f'c{n}_{i+1}.png')]
    if i in RV: P.append(pic(f'c1_{i+1}b.png'))
    for k in range(F[i]):
        on=i in RV and k>=F[i]*RV[i]
        if k==0 or (on and not was): new=1;o=cv2.imread(f"o{n}_{i+1}{'b' if on else ''}.png",-1).astype(np.float32);al=o[...,3:]/255;pre=o[...,:3]*al;inv=1-al
        else: new=0
        was=on
        t=(S[i]+k)/FPS;x=t*17%W;a=int(x);r=x-a
        fr=np.empty((1920,1080,3),np.float32)
        for u,d in((0,125),(547,1330),(1570,1920)):
            b=np.take(wide[u:d],range(a,a+1081),1,mode='wrap').astype(np.float32);fr[u:d]=b[:,:1080]*(1-r)+b[:,1:]*r
        p=P[int(i in RV and k>=F[i]*RV[i])];H0,W0=p.shape[:2]
        z=1+.05*k/F[i];cw,ch=W0/z,H0/z;x0,y0=(W0-cw)/2,(H0-ch)/2
        if i==0: w,h,X,Y=1080,783,0,547;x0=y0=0;cw,ch=W0,H0
        else:
            e=min(1,(k+1)/6);sc=.68+.32*(1-(1-e)**3);w,h=round(962*sc),round(577*sc);X,Y=540-w//2,873-h//2
        M=np.float32([[w/cw,0,-x0*w/cw],[0,h/ch,-y0*h/ch]])
        q=cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA) if i==0 else cv2.warpAffine(cv2.resize(p,(W0//2,H0//2),interpolation=cv2.INTER_AREA),np.float32([[w/(cw/2),0,-x0/2*w/(cw/2)],[0,h/(ch/2),-y0/2*h/(ch/2)]]),(w,h),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        fr[Y:Y+h,X:X+w]=q
        if new: full=np.zeros((1920,1080,3),np.uint8);full[:]=np.clip(pre,0,255)
        for u,d in((0,125),(547,1330),(1570,1920)): full[u:d]=np.clip(fr[u:d]*inv[u:d]+pre[u:d],0,255)
        if new:
            sk=wide[:,:1080];
            for u,d in((125,547),(1330,1570)): full[u:d]=np.clip(sk[u:d]*inv[u:d]+pre[u:d],0,255)
        pf.stdin.write(full.tobytes())
pf.stdin.close();pf.wait();print(n,tot/FPS,[round(s/FPS,2) for s in S])
