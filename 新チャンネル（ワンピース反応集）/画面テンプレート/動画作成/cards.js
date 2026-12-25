const {chromium}=require('playwright');const I='file:///tmp/claude-0/s/943259570652/scratchpad/img/a_',Y='file:///tmp/claude-0/s/943259570652/scratchpad/img/yt_';
const ph=(f,pos='center',size='cover',x='')=>`<div class=p style="background:url('${f}.jpg') ${pos}/${size} no-repeat">${x}</div>`;
const c115=(w,st='')=>`<div class=cv style="width:${w}px;height:${w*1.545}px;background:url('${I}3AsCjL1W4is_maxresdefault.jpg') ${-14*w/450}px ${-12*w/450}px/${1280*w/450}px auto;${st}"></div>`;
const c114=(w,st='')=>`<div class=cv style="width:${w}px;height:${w*1.545}px;background:url('${I}NWVsqEdkqso_maxresdefault.jpg') ${-10*w/440}px ${-10*w/440}px/${1280*w/440}px auto;${st}"></div>`;
const I116=I+'QxN2KXI_Nas_maxres3',bg=(f,b=14,l=.35)=>`<div style="position:absolute;inset:-40px;background:url('${f}.jpg') center/cover;filter:blur(${b}px) brightness(${l})"></div>`;
const T=(t,s,c='#fff',st='')=>`<div class=t style="font-size:${s}px;color:${c};${st}">${t}</div>`;
const G=(x)=>`<div class=g>${x}</div>`;
const note=t=>`<div class=n>${t}</div>`;
const C={
'1_1':[1080,783,`<div style="position:absolute;left:0;top:0;width:520px;height:783px;background:url('${I116}.jpg') 88% center/auto 783px"></div><div style="position:absolute;left:0;top:0;width:520px;height:783px;background:linear-gradient(#0008,#0000 45%,#000a)"></div>
 <div style="position:absolute;left:0;top:40px;width:520px;text-align:center">${T('116巻',92,'#fff')}${T('初週',70,'#7fd0ff','margin-top:18px')}${T('49万部',124,'#7fd0ff')}</div>
 <div style="position:absolute;left:520px;top:0;width:560px;height:783px;background:radial-gradient(circle,#ffe37a,#d98a00);border-left:10px solid #fff"></div>
 <div style="position:absolute;left:530px;top:62px;width:550px;text-align:center">${T('年間ランキング',62,'#3b1d00','-webkit-text-stroke:0;text-shadow:none')}</div>
 <div class=r style="left:590px;top:290px">1位<b>？</b>巻</div><div class=r style="left:590px;top:500px">2位<b>？</b>巻</div>`],
'1_2':[962,577,bg(I116,3,.55)+G(T('116巻',88)+T('3日間で',70)+T('49.4万部',170,'#FFE94A')) ],
'1_3':[962,577,`<div class=p style="background:#15172b"></div><div class=bar style="left:80px;height:372px;background:#5aa9ff"></div><div class=bar style="left:430px;height:293px;background:#ff5a5a"></div>
 <div class=bl style="left:30px;top:32px">62.8万部</div><div class=bl style="left:380px;top:109px;color:#ffb0b0">49.4万部</div><div class=bl style="left:30px;top:482px">115巻</div><div class=bl style="left:380px;top:482px">116巻</div>
 <div style="position:absolute;right:16px;top:170px">${T('2割減',86,'#FFE94A')}</div>`+note('発売から3日間')],
'1_4':[962,577,ph(I+'b5hNXkJnBCQ_maxres3','60% 30%','118%')],
'1_5':[962,577,ph(I+'Gr0jfnMWaIM_maxres1','60% 20%','125%')],
'1_6':[962,577,`<div class=p style="background:url('${I}Gr0jfnMWaIM_maxres2.jpg') center/cover;filter:brightness(1.7) contrast(1.15)"></div>`],
'1_7':[962,577,ph(I+'C1J2F7NZ73w_maxres2','28% 30%','150%')],
'1_8':[962,577,bg(I+'3AsCjL1W4is_maxresdefault',22,.4)+`<div style="position:absolute;left:120px;top:20px">${c115(300)}</div><div style="position:absolute;left:545px;top:20px">${c114(300)}</div>
 <div class=m style="left:50px;top:10px;background:#E8B100">1位</div><div class=m style="left:475px;top:10px;background:#9AA3B2">2位</div>
 <div style="position:absolute;left:70px;top:488px;width:400px;text-align:center">${T('114.3万部',68,'#FFE94A')}</div><div style="position:absolute;left:495px;top:488px;width:400px;text-align:center">${T('112.9万部',68,'#fff')}</div>`],
'1_9':[962,577,`<div class=p style="background:repeating-conic-gradient(from 0deg,#ffcf2e 0 10deg,#ffb300 10deg 20deg)"></div>`+G(T('1位・2位 独占',76)+T('7年ぶり',210,'#FF2A2A'))],
'1_10':[962,577,`<div class=p style="background:#120a1c"></div><div style="position:absolute;left:-60px;top:-130px;display:grid;grid-template-columns:repeat(6,190px);gap:12px;transform:rotate(-6deg)">${Array(18).fill(c115(190)).join('')}</div>`],
'1_11':[962,577,ph(I+'E3H8viNY40U_maxres2','50% 45%','165%')],
'1_12':[962,577,ph(I+'YFbno_aPm0w_maxres3')],
'1_13':[962,577,`<div style="position:absolute;left:0;top:0;width:478px;height:577px;background:url('${I}dM7x1PNZDo0_maxresdefault.jpg') 97% 40%/auto 640px"></div><div style="position:absolute;left:484px;top:0;width:478px;height:577px;background:url('${I}b5hNXkJnBCQ_maxres3.jpg') 62% 30%/auto 640px"></div><div style="position:absolute;left:475px;top:0;width:12px;height:577px;background:#fff"></div>
 <div style="position:absolute;left:0;bottom:22px;width:478px;text-align:center">${T('全盛期',84,'#FFE94A')}</div><div style="position:absolute;left:484px;bottom:22px;width:478px;text-align:center">${T('今',84)}</div><svg style="position:absolute;left:30px;top:24px" width=140 height=110 viewBox="0 0 140 110"><path d="M8 100L2 24L38 58L70 6L102 58L138 24L132 100Z" fill=#FFD21F stroke=#7a4a00 stroke-width=5 stroke-linejoin=round /></svg>`],
'2_1':[1080,783,`<div style="position:absolute;inset:-30px;background:url('${I}VCai1Zq2wao_maxres2.jpg') center/cover;filter:brightness(.42)"></div><div style="position:absolute;left:0;top:70px;width:1080px;text-align:center">${T('これが知られざる、',74)}${T('ゴッドバレー事件の',96,'#FFE94A','margin-top:14px')}</div>
 <div style="position:absolute;left:150px;top:370px;display:flex;gap:26px;align-items:center"><div style="width:190px;height:190px;background:#000;border:6px solid #fff"></div><div style="width:190px;height:190px;background:#000;border:6px solid #fff"></div>${T('である',110)}</div>`],
'2_2':[962,577,`<div class=p style="background:url('${I}VCai1Zq2wao_maxres2.jpg') center/cover;filter:brightness(.36)"></div>`+G(T('ゴッドバレー事件の',70)+T('大要',250,'#FFE94A','line-height:1.1')+T('である',70))],
'2_3':[962,577,`<div class=p style="background:#EFE3C6"></div><div style="position:absolute;inset:26px;border:5px solid #8b6b3d"></div>`+G(`<div class=k>尾田先生の手紙より</div><div class=q>“全て”、<br>じゃないんだよな。<br><span>という思いが僕にはあって。</span></div>`)],
'2_4':[962,577,`<div class=p style="background:url('${I}NWVsqEdkqso_maxresdefault.jpg') -22px -330px/2800px auto"></div>`],
'2_5':[962,577,ph(I+'BLNJFYwBTnI_maxres2','60% 40%','112%')],
'2_6':[962,577,ph(I+'yu-0eh9jdZg_maxres2','50% 100%','115%',`<div style="position:absolute;right:30px;bottom:24px">${T('太陽？',120,'#FFE94A')}</div>`)],
'2_7':[962,577,ph(Y+'cywJXkBtHMY_maxresdefault','0% 50%')],
'2_8':[962,577,ph(I+'C1J2F7NZ73w_maxres2','78% 25%','215%')],
'2_9':[962,577,ph(Y+'cywJXkBtHMY_maxres1')],
'2_9b':[962,577,ph(Y+'cywJXkBtHMY_maxres2')],
'2_10':[962,577,ph(I+'Gr0jfnMWaIM_maxresdefault','62% 38%','200%')],
'2_11':[962,577,ph(I+'vua499ZmRfY_maxres2')],
'2_12':[962,577,ph(I+'X48ZNGHBa8A_maxres2','55% 0%','135%')],
'2_13':[962,577,bg(I+'NWVsqEdkqso_maxresdefault',22,.4)+`<div style="position:absolute;left:310px;top:22px">${c114(345)}</div><div style="position:absolute;left:215px;top:195px;transform:rotate(-14deg);border:16px solid #E60012;border-radius:24px;padding:0 34px;font:170px/1.25 Title;color:#E60012;background:#fffc">未完？</div>`],
};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:800},deviceScaleFactor:2});
const only=process.argv[2];
for(const[n,[w,h,x]]of Object.entries(C)){if(only&&!n.match(only))continue;await p.goto('file:///tmp/claude-0/s/943259570652/scratchpad/build/blank.html');await p.setContent(`<style>@font-face{font-family:Title;src:local("M PLUS Rounded 1c Black"),local("Rounded Mplus 1c Black")}*{margin:0;box-sizing:border-box}
#c{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#222;font-family:Title}.p{position:absolute;inset:0}.g{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.t{line-height:1.2;white-space:nowrap;paint-order:stroke fill;-webkit-text-stroke:14px #000;font-family:Title}.cv{border-radius:6px;box-shadow:0 8px 26px #000a}
.r{position:absolute;width:430px;height:180px;background:#fff;border-radius:22px;border:8px solid #3b1d00;font:80px/164px Title;color:#3b1d00;text-align:center}.r b{color:#E60012;font-size:120px;vertical-align:-10px;margin:0 6px;font-weight:400}
.bar{position:absolute;bottom:95px;width:210px;border-radius:12px 12px 0 0}.bl{position:absolute;width:310px;text-align:center;font:66px/1.2 Title;color:#fff}.n{position:absolute;right:16px;top:300px;font:30px/1.3 Title;color:#fff;background:#000a;padding:4px 14px;border-radius:8px}
.m{position:absolute;width:140px;height:140px;border-radius:50%;border:8px solid #fff;font:62px/122px Title;color:#fff;text-align:center;z-index:2}
.k{font:40px/1.3 Title;color:#fff;background:#8b6b3d;padding:4px 26px;border-radius:10px;margin-bottom:18px}.q{font:84px/1.35 Title;color:#2b1b08}.q span{font-size:44px;color:#6b522c}</style><div id=c>${x}</div>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');await p.locator('#c').screenshot({path:`c${n}.png`})}
await b.close()})()
