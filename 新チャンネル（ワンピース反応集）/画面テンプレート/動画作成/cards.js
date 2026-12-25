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
const C={
'1_1':[1080,783,`<div style="position:absolute;left:0;top:0;width:540px;height:783px;background:url('${I}Gr0jfnMWaIM_maxres1.jpg') 54% 0/auto 800px;filter:saturate(.55) brightness(.9)"></div>`+cap(T('新刊',96),'left:20px;top:14px')+cap(T('2割減',168,'#7fd0ff'),'left:0;width:534px;text-align:center;bottom:0')+
`<div style="position:absolute;left:540px;top:0;width:540px;height:783px;overflow:hidden"><img src="file:///tmp/claude-0/s/943259570652/scratchpad/b2/mz.png" style="width:540px;height:783px;image-rendering:pixelated">`+cap(T('年間',110),'left:0;width:540px;text-align:center;top:210px')+cap(T('●位',200,'#FFE94A'),'left:0;width:540px;text-align:center;top:350px')+`</div><div style="position:absolute;left:534px;top:0;width:12px;height:783px;background:#fff"></div>`],
'1_0':[540,783,W1(540,783)],
'1_2':[962,577,ph(I+'xs-vBCphJ-M_maxres1','12% 100%','150%')+cap(T('49.4万部',150,'#7fd0ff'),'left:0;right:0;text-align:center;bottom:70px')+cap(T('前の巻は62.8万部',56),'left:0;right:0;text-align:center;bottom:10px')],
'1_3':[962,577,ph(I+'dywWkusTgcU_maxres3','30% 100%','118%')],
'1_4':[962,577,ph(I+'EweclzksFxo_maxres3','40% 60%','112%')],
'1_5':[962,577,`<div class=p style="background:url('${I}Gr0jfnMWaIM_maxres2.jpg') center/cover;filter:brightness(1.7) contrast(1.15)"></div>`],
'1_6':[962,577,ph(I+'C1J2F7NZ73w_maxres2','28% 30%','150%')],
'1_7b':[962,577,W1(962,577)],
'1_8b':[962,577,W2(962,577)],
'1_9':[962,577,ph(I+'hl_wLlVSJO4_maxres1','0% 20%','112%')+cap(T('7年ぶり',190,'#FFE94A'),'left:0;right:0;text-align:center;bottom:10px')],
'1_10':[962,577,ph(I+'E3H8viNY40U_maxres3','50% 45%','150%')],
'1_11':[962,577,ph(I+'xs-vBCphJ-M_maxres2','30% 100%','135%')],
'1_12':[962,577,ph(I+'rNpERN3IaG0_maxres1','50% 40%','114%')],
'1_13':[962,577,`<div style="position:absolute;left:0;top:0;width:478px;height:577px;background:url('${I}rNpERN3IaG0_maxres2.jpg') 72% 0/auto 577px"></div><div style="position:absolute;left:484px;top:0;width:478px;height:577px;background:url('${I}b5hNXkJnBCQ_maxres3.jpg') 62% 30%/auto 640px"></div><div style="position:absolute;left:475px;top:0;width:12px;height:577px;background:#fff"></div>`+cap(T('全盛期',110,'#FFE94A'),'left:0;bottom:12px;width:478px;text-align:center')+cap(T('今',110),'left:484px;bottom:12px;width:478px;text-align:center')],
};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:800},deviceScaleFactor:2});
const only=process.argv[2];
for(const[n,[w,h,x]]of Object.entries(C)){if(only&&!n.match(only))continue;await p.goto('file:///tmp/claude-0/s/943259570652/scratchpad/b2/blank.html');await p.setContent(`<style>@font-face{font-family:Title;src:local("M PLUS Rounded 1c Black"),local("Rounded Mplus 1c Black")}*{margin:0;box-sizing:border-box}
#c{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#222;font-family:Title}.p{position:absolute;inset:0}.g{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.t{line-height:1.2;white-space:nowrap;paint-order:stroke fill;-webkit-text-stroke:14px #000;font-family:Title}.cv{border-radius:6px;box-shadow:0 8px 26px #000a}
.r{position:absolute;width:430px;height:180px;background:#fff;border-radius:22px;border:8px solid #3b1d00;font:80px/164px Title;color:#3b1d00;text-align:center}.r b{color:#E60012;font-size:120px;vertical-align:-10px;margin:0 6px;font-weight:400}
.bar{position:absolute;bottom:95px;width:210px;border-radius:12px 12px 0 0}.bl{position:absolute;width:310px;text-align:center;font:66px/1.2 Title;color:#fff}.n{position:absolute;right:16px;top:300px;font:30px/1.3 Title;color:#fff;background:#000a;padding:4px 14px;border-radius:8px}
.m{position:absolute;width:140px;height:140px;border-radius:50%;border:8px solid #fff;font:62px/122px Title;color:#fff;text-align:center;z-index:2}
.k{font:40px/1.3 Title;color:#fff;background:#8b6b3d;padding:4px 26px;border-radius:10px;margin-bottom:18px}.q{font:84px/1.35 Title;color:#2b1b08}.q span{font-size:44px;color:#6b522c}</style><div id=c>${x}</div>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');await p.locator('#c').screenshot({path:`c${n}.png`})}
await b.close()})()
