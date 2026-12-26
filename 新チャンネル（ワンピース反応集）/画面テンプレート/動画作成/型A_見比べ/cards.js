const {chromium}=require('playwright');const I='file:///tmp/claude-0/s/943259570652/scratchpad/img/a_',Y='file:///tmp/claude-0/s/943259570652/scratchpad/img/yt_';
const ph=(f,pos='center',size='cover',x='')=>`<div class=p style="background:url('${f}.jpg') ${pos}/${size} no-repeat">${x}</div>`;
const c115=(w,st='')=>`<div class=cv style="width:${w}px;height:${w*1.545}px;background:url('${I}3AsCjL1W4is_maxresdefault.jpg') ${-14*w/450}px ${-12*w/450}px/${1280*w/450}px auto;${st}"></div>`;
const c114=(w,st='')=>`<div class=cv style="width:${w}px;height:${w*1.545}px;background:url('${I}NWVsqEdkqso_maxresdefault.jpg') ${-10*w/440}px ${-10*w/440}px/${1280*w/440}px auto;${st}"></div>`;
const I116=I+'QxN2KXI_Nas_maxres3',bg=(f,b=14,l=.35)=>`<div style="position:absolute;inset:-40px;background:url('${f}.jpg') center/cover;filter:blur(${b}px) brightness(${l})"></div>`;
const T=(t,s,c='#fff',st='')=>`<div class=t style="font-size:${s}px;color:${c};${st}">${t}</div>`;
const G=(x)=>`<div class=g>${x}</div>`;
const note=t=>`<div class=n>${t}</div>`;
const rays=(a,b)=>`<div class=p style="background:repeating-conic-gradient(from 0deg,${a} 0 10deg,${b} 10deg 20deg)"></div>`;
const cap=(x,st)=>`<div style="position:absolute;${st}">${x}</div>`;
const win=(w,h,cv,face,pos,sz,rank,vol,num,c1,c2,col)=>`${rays(c1,c2)}<div style="position:absolute;right:0;top:0;width:${w==540?540:600}px;height:${h}px;background:url('${face}.jpg') ${pos}/${sz} no-repeat;${w==540?'':'-webkit-mask:linear-gradient(90deg,#0000,#000 90px)'}"></div>
<div style="position:absolute;left:${w==540?20:36}px;top:${w==540?400:26}px">${cv(w==540?225:330)}</div>`+cap(T(rank,w==540?190:190,col),w==540?'right:24px;bottom:150px':'right:26px;bottom:110px')+cap(T(num,w==540?66:96),w==540?'right:14px;bottom:50px':'right:26px;bottom:14px');
const W1=(w,h)=>win(w,h,c115,I+'FLYg9sn3Q5w_maxres3',w==540?'50% 0':'52% 0',w==540?'auto 1050px':'auto 760px','1位','115巻','114.3万部','#ffcf2e','#ffb300','#FF2A2A');
const W2=(w,h)=>win(w,h,c114,I+'BLNJFYwBTnI_maxres2','66% 25%','auto 660px','2位','114巻','112.9万部','#dfe6f2','#b9c4d6','#FFE94A');
const m=n=>`file:///tmp/claude-0/s/943259570652/scratchpad/b4/m_${n}.png`;
const im=(n,pos='50% 50%',size='cover',f='')=>`<div class=p style="background:url('${m(n)}') ${pos}/${size} no-repeat;filter:${f||'none'}"></div>`;
const lb=(t,c,s)=>cap(T(t,s,c),`left:0;right:0;text-align:center;bottom:${s/10}px`);
const pair=(w,h,l,r,s)=>`<div style="position:absolute;left:0;top:0;width:${w/2-6}px;height:${h}px;overflow:hidden">${l}${lb('日本','#fff',s)}</div><div style="position:absolute;left:${w/2+6}px;top:0;width:${w/2-6}px;height:${h}px;overflow:hidden">${r}${lb('アメリカ','#FFE94A',s*.95)}</div><div style="position:absolute;left:${w/2-6}px;top:0;width:12px;height:${h}px;background:#fff"></div>`;
const mo=n=>`<img src="file:///tmp/claude-0/s/943259570652/scratchpad/b4/${n}" style="position:absolute;width:100%;height:100%;image-rendering:pixelated">`;
const CJ1=(ih,h)=>`<div class=p style="background:url('${m('cobyJ')}') 90% 100%/auto 160%;filter:blur(14px)"></div><div style="position:absolute;left:0;right:0;top:0;height:${ih}px;background:url('${m('cobyJ')}') 92% 0/auto ${ih}px no-repeat"></div>`;
const CA='37% 0',CJ='88% 0';
const C={
'1_0':[534,783,im('cobyA','62% 0')],'1_7m':[475,577,im('cobyA','62% 0')],'1_11m':[475,577,im('cupA','20% 0')],
'1_1':[1080,783,pair(1080,783,CJ1(620,783),mo('mz0.png'),120)],
'1_2':[962,577,pair(962,577,im('lufJ'),im('lufA'),96)],
'1_3':[962,577,pair(962,577,im('sanJ','30% 0'),im('sanA','30% 0'),96)],
'1_4':[962,577,im('sanB','50% 40%')],
'1_5':[962,577,pair(962,577,im('gunJ','100% 0'),im('gunA','62% 0'),96)],
'1_6':[962,577,im('gunA','60% 20%','116%')],
'1_7':[962,577,pair(962,577,CJ1(475,577),mo('mz7.png'),96)],
'1_7b':[962,577,im('wide','50% 0')+lb('アメリカ','#FFE94A',96)],
'1_8':[962,577,im('cobyA','50% 0')+cap(T('カメラ？',84,'#FFE94A'),'left:16px;bottom:96px')+cap(T('ハンマー？',84,'#FFE94A'),'left:16px;bottom:4px')],
'1_9':[962,577,pair(962,577,im('smoJ','60% 0'),im('smoA','60% 0'),96)],
'1_10':[962,577,im('smoA','50% 30%')],
'1_11':[962,577,pair(962,577,im('cupJ','4% 0','auto 123%'),mo('mz11.png'),96)],
'1_11b':[962,577,pair(962,577,im('cupJ','4% 0','auto 123%'),im('cupA','20% 0'),96)],
'1_12':[962,577,`<div class=p style="background:url('${I}jeNQxijsUaw_maxres1.jpg') 100% 0/132% no-repeat"></div>`],
'1_13':[962,577,im('cupB','50% 60%')],
};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:800},deviceScaleFactor:2});
const only=process.argv[2];
for(const[n,[w,h,x]]of Object.entries(C)){if(only&&!n.match(only))continue;await p.goto('file:///tmp/claude-0/s/943259570652/scratchpad/b4/blank.html');await p.setContent(`<style>@font-face{font-family:Title;src:local("M PLUS Rounded 1c Black"),local("Rounded Mplus 1c Black")}*{margin:0;box-sizing:border-box}
#c{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#222;font-family:Title}.p{position:absolute;inset:0}.g{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.t{line-height:1.2;white-space:nowrap;paint-order:stroke fill;-webkit-text-stroke:14px #000;font-family:Title}.cv{border-radius:6px;box-shadow:0 8px 26px #000a}
.r{position:absolute;width:430px;height:180px;background:#fff;border-radius:22px;border:8px solid #3b1d00;font:80px/164px Title;color:#3b1d00;text-align:center}.r b{color:#E60012;font-size:120px;vertical-align:-10px;margin:0 6px;font-weight:400}
.bar{position:absolute;bottom:95px;width:210px;border-radius:12px 12px 0 0}.bl{position:absolute;width:310px;text-align:center;font:66px/1.2 Title;color:#fff}.n{position:absolute;right:16px;top:300px;font:30px/1.3 Title;color:#fff;background:#000a;padding:4px 14px;border-radius:8px}
.m{position:absolute;width:140px;height:140px;border-radius:50%;border:8px solid #fff;font:62px/122px Title;color:#fff;text-align:center;z-index:2}
.k{font:40px/1.3 Title;color:#fff;background:#8b6b3d;padding:4px 26px;border-radius:10px;margin-bottom:18px}.q{font:84px/1.35 Title;color:#2b1b08}.q span{font-size:44px;color:#6b522c}</style><div id=c>${x}</div>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');await p.locator('#c').screenshot({path:`c${n}.png`})}
await b.close()})()
