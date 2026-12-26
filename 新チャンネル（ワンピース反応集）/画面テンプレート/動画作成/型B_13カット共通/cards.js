const {chromium}=require('playwright');const S='file://'+require('path').resolve(__dirname,'../..')+'/',R='b7/';
const fs=require('fs'),LA=process.env.CHROME?{executablePath:process.env.CHROME}:{};
// 画像の大きさを読む（PNGとJPEG）。外の道具は使わない
const sz=f=>{const b=fs.readFileSync(__dirname+'/../../'+f);if(b[0]==137)return[b.readUInt32BE(16),b.readUInt32BE(20)];let i=2;while(i<b.length){if(b[i]!=255){i++;continue}const m=b[i+1];if(m>=0xc0&&m<=0xcf&&![0xc4,0xc8,0xcc].includes(m))return[b.readUInt16BE(i+7),b.readUInt16BE(i+5)];i+=m==255?1:2+b.readUInt16BE(i+2)}throw Error('大きさを読めない '+f)};fs.writeFileSync(__dirname+'/../../blank.html','<!doctype html><meta charset=utf-8>');
// f:画像 x,y,w:切り取る所（元の点） →  ox,oy,ow,oh:置く所
const cr=(f,x,y,w,o=[0,0,962,577],st='')=>{const[W,H]=sz(f),s=o[2]/w;return`<div style="position:absolute;left:${o[0]}px;top:${o[1]}px;width:${o[2]}px;height:${o[3]}px;overflow:hidden"><img src="${S+f}" style="position:absolute;left:${-x*s}px;top:${-y*s}px;width:${W*s}px;${st}"></div>`};
const T=(t,s,c,st)=>`<div class=t style="position:absolute;font-size:${s}px;color:${c};${st}">${t}</div>`;
const tag=t=>`<div class=n>${t}</div>`,lb=(t,x,c)=>`<div class=lb style="left:${x}px;background:${c}">${t}</div>`;
const L=[0,0,477,577],Q=[485,0,477,577],bar='<div style="position:absolute;left:475px;top:0;width:12px;height:577px;background:#fff"></div>';
const rays=(a,b)=>`<div style="position:absolute;inset:0;background:repeating-conic-gradient(${a} 0 10deg,${b} 10deg 20deg)"></div>`;
const M='x50/morita.jpg',N={岸本:[120,200,185,82],武井:[543,258,160,60],井上:[704,168,160,72],桂:[892,212,140,58],稲垣:[1043,190,175,60],芥見:[1248,174,135,70],堀越:[1398,232,170,60],森田:[1530,386,210,58]};
const mo=(open,x,y,w,ow=962)=>{const s=ow/w;let h='';for(const k in N)if(!open.includes(k)){const[a,b,c,d]=N[k],n=Math.round(c/14),m=Math.round(d/14);let g='';for(let i=0;i<n*m;i++)g+=`<i style="flex:0 0 ${100/n}%;height:${100/m}%;background:hsl(225 8% ${70+((i*37+a)%23)}%)"></i>`;h+=`<div style="position:absolute;display:flex;flex-wrap:wrap;left:${(a-x)*s}px;top:${(b-y)*s}px;width:${c*s}px;height:${d*s}px">${g}</div>`}return h};
const me=(open,x,y,w,ex='')=>cr(M,x,y,w)+mo(open,x,y,w)+ex;
const k=(v,n)=>`b7/k/${v}_${n}.jpg`,t=v=>`b7/t/${v}.jpg`;
const kk=['岸本','井上'],k2=['芥見','堀越','武井'],ka=['桂','稲垣'],all=[...kk,...k2,...ka,'森田'];
const place=(x)=>`<div style="position:absolute;inset:0;background:#e9d3a4"></div><div class=mp>ワノ国の「桜の場所」</div>`+['花の都','可航河川','ドクロドーム'].map((a,i)=>`<div class=pl style="top:${128+i*145}px;${x?'text-align:left;padding-left:24px;font-size:58px':''}">🌸 ${a}${x?'<b>×</b>':''}</div>`).join('');
const MS=sz('b7/t/mLWhVPjDF5A.jpg')[0]/1280,HS=sz('b7/t/h3aEV0aT8AI.jpg')[0]/1280;let seed=7;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;
const tree=()=>{seed=7;let b='',f='';const g=(x,y,a,l,w)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;b+=`<line x1=${x} y1=${y} x2=${X} y2=${Y} stroke="#5b3a2e" stroke-width=${w} stroke-linecap=round />`;if(w<14)for(let i=0;i<16;i++)f+=`<circle cx=${X+(rn()-.5)*120} cy=${Y+(rn()-.5)*70} r=${9+rn()*15} fill="hsl(${340+rn()*10} ${80+rn()*15}% ${78+rn()*14}%)"/>`;if(w>4){g(X,Y,a-.3-rn()*.35,l*.78,w*.66);g(X,Y,a+.3+rn()*.35,l*.78,w*.66);if(rn()>.5)g(X,Y,a+(rn()-.5)*.3,l*.7,w*.6)}};g(238,570,-1.57,120,44);return`<svg style="position:absolute;left:485px;top:0;background:linear-gradient(#8fd0f5,#e6f6ff 80%,#8fc46a 81%)" width=477 height=577>${b}${f}</svg>`};
const cho=(m)=>m;
const hit=x=>rays('#7a0f1c','#5c0a14')+cr(t('3Dg9nkAVagE'),60,0,560,L)+bar+[['双子説',62],[x,316]].map(([a,y])=>`<div style="position:absolute;left:515px;top:${y}px;width:420px;height:200px;background:#fff;border:8px solid #ffd43b;border-radius:22px;font:78px/184px Title;color:#222;text-align:center">${a}<div style="position:absolute;right:-22px;top:-34px;width:96px;height:96px;border:18px solid #ff2a2a;border-radius:50%;box-shadow:0 0 0 6px #fff,inset 0 0 0 6px #fff"></div></div>`).join('');
const wall=`<div style="position:absolute;left:0;top:0;width:1080px;height:783px;background:radial-gradient(circle at 25% 45%,#fff 0,#cfe0ea 45%,#6f8a99 100%)"></div>`;
const sil=(x,y,w,o=1,h=0)=>`<img src="${S}b7/im_cut.png" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;filter:drop-shadow(0 0 10px #fff)">`;
const dai=`<svg style="position:absolute;left:600px;top:10px" width=300 height=560 viewBox="0 0 300 560"><g stroke="#1b5e20" stroke-width=6 fill="#43a047"><path d="M150 170C60 120 40 60 60 10C110 40 150 100 150 170Z"/><path d="M150 170C240 120 260 60 240 10C190 40 150 100 150 170Z"/><path d="M150 170C110 100 130 30 150 0C170 30 190 100 150 170Z"/></g><path d="M80 175C100 150 200 150 220 175C250 260 215 420 150 550C85 420 50 260 80 175Z" fill="#161616" stroke="#fff" stroke-width=8 /><path d="M95 230h60M175 280h35M85 320h40M160 380h35" stroke="#555" stroke-width=6 stroke-linecap=round /></svg>`;
const bag=`<svg style="position:absolute;left:545px;top:20px" width=390 height=540 viewBox="0 0 390 540"><path d="M165 150C120 90 110 50 130 20C160 45 175 30 195 15C215 30 235 45 262 20C280 50 270 90 225 150Z" fill="#111" stroke="#fff" stroke-width=8 /><path d="M165 150C80 190 20 300 25 420C28 510 80 525 195 525C310 525 362 510 365 420C370 300 310 190 225 150Z" fill="#111" stroke="#fff" stroke-width=8 /><rect x=158 y=136 width=74 height=26 rx=12 fill="#ffd43b" stroke="#fff" stroke-width=5 /><path d="M95 300C80 350 80 390 90 440M280 260C310 320 310 370 300 420M180 210C160 270 170 330 165 370" stroke="#666" stroke-width=10 fill=none stroke-linecap=round /></svg>`;
const D={
F:{
'1':cr('b7/k/MdNLi6onP_w_2.jpg',500,0,428,[0,0,534,783])+cr('b7/im_jin.jpg',14,136,200,[546,0,534,350])+cr('b7/im_jin.jpg',296,106,218,[546,362,534,421])+'<div style="position:absolute;left:546px;top:350px;width:534px;height:12px;background:#fff"></div>'+'<div style="position:absolute;left:534px;top:0;width:12px;height:783px;background:#fff"></div>'+T('今',120,'#fff','left:24px;top:14px')+T('昔',120,'#ffe94a','right:14px;top:350px')
,'2':cr(k('3yqZQkfgj_8',0),0,0,1200),
'3':cr('b7/jn1.jpg',0,120,240),
'4':cr(k('-KtHVncX5Ag',0),160,0,1120),
'4b':cr('b7/jn1.jpg',262,122,256),
'5':cr(k('-KtHVncX5Ag',0),400,0,620),
'6':cr(k('sut0ROEYfuA',1),200,20,880),
'7':cr('b7/jn2.jpg',0,0,524),
'7b':cr('b7/jn2.jpg',180,85,350),
'8':cr(k('lza7rHesorI',2),0,0,1200),
'8b':cr(k('lza7rHesorI',2),660,90,620)+lb('昔',24,'#333'),
'9':cr('b7/jn3.jpg',722,722,560),
'9b':cr('b7/jn3.jpg',720,722,420),
'10':cr(k('IL2yBUx2Lpc',0),260,178,900),
'11':cr(k('EbgKFQXj6cU',3),130,0,1040),
'12':cr(k('sut0ROEYfuA',1),400,20,480,L)+cr(k('oU-P60qzrao',2),440,10,440,Q)+bar+lb('昔',24,'#333')+lb('今',509,'#c92a2a'),
'13':cr(k('OmkQOY8410k',3),120,40,1100)},
G:{'1':cr('b7/k/8YyPnshbIwE_2.jpg',440,40,440,[0,0,534,783])+cr('b7/zo1.jpg',64,0,280,[546,0,534,783])+'<div style="position:absolute;left:534px;top:0;width:12px;height:783px;background:#fff"></div>'+T('普段',120,'#fff','left:24px;top:14px')+T('本音',120,'#ffe94a','right:22px;top:640px')},
H:{'1':cr('b7/k/f8Py0Sh5ytE_2.jpg',520,36,262,[0,0,534,783])+cr('b7/cr1.jpg',408,257,149,[546,0,534,783])+'<div style="position:absolute;left:534px;top:0;width:12px;height:783px;background:#fff"></div>'+T('普段',120,'#fff','left:24px;top:14px')+T('本音',120,'#ffe94a','right:22px;top:640px')},
E:{
'1':wall+sil(125,14,300)+cr('b7/im_cover.jpg',56,296,290,[546,0,534,783])+'<div style="position:absolute;left:534px;top:0;width:12px;height:783px;background:#fff"></div>'+T('影',120,'#fff','left:24px;top:14px')+T('本物',120,'#ffe94a','right:22px;top:14px'),
'2':wall.replace('left:0','left:485px').replace('width:1080px','width:477px')+cr('b7/k/77ZbdfWV5js_0.jpg',70,45,130,L)+sil(620,10,205)+bar,
'3':wall+sil(240,30,480)+'<div style="position:absolute;left:330px;top:6px;width:400px;height:540px;border:12px solid #ff2a2a;border-radius:50%"></div>',
'4':rays('#ffe066','#ffd43b')+sil(110,20,250,1)+dai+T('＝',150,'#ff2a2a','left:410px;top:190px'),
'5':cr('b7/k/QxN2KXI_Nas_3.jpg',300,0,980)+tag('公式の宣伝'),
'6':cr('b7/im_cover.jpg',0,440,346,[0,0,962,577]),
'7':cr('b7/im_red.png',60,140,440),
'8':cr('b7/im_cover.jpg',0,330,694),
'9':cr('b7/im_cover.jpg',56,380,290,L)+wall.replace('left:0','left:485px').replace('width:1080px','width:477px')+sil(620,90,205)+bar+T('→',190,'#ff2a2a','left:0;width:962px;text-align:center;top:170px')+lb('1179話',24,'#c92a2a')+lb('1202話',700,'#333'),
'10':rays('#a5d8ff','#74c0fc')+sil(120,20,250,1)+bag+T('＝',150,'#ff2a2a','left:410px;top:190px'),
'11':cr('b7/k/KYKhJB10q3g_0.jpg',400,10,510)+lb('シュリ姫（今の軍子）',30,'#c92a2a'),
'12':cr('b7/k/FTKSr4OTDtE_2.jpg',160,0,960),
'13':rays('#7048e8','#5f3dc4')+'<div style="position:absolute;inset:0;background:radial-gradient(circle,#fffa,#fff0 60%)"></div>'+sil(370,14,215)+T('✨',130,'#ffe94a','left:120px;top:80px;-webkit-text-stroke:0')+T('✨',130,'#ffe94a','right:120px;top:260px;-webkit-text-stroke:0')},

A:{
'2':me([],36,0,2012,tag('1,648万回表示')),
'3':me(['岸本'],70,60,880),'3b':me(kk,70,60,880),
'4':cr(t('Wz-M-r5oChU'),262,20,300,L)+cr(t('ZRlrH_N10aI'),0,0,597,Q)+bar+lb('NARUTO',24,'#e8590c')+lb('スラムダンク',509,'#c92a2a'),
'5':me([...kk,'芥見'],500,120,1140),'5b':me([...kk,'芥見','堀越'],500,120,1140),'5c':me([...kk,...k2],500,120,1140),
'6':cr(t('p8uEJBTwXoc'),420,0,395,[0,0,317,577])+cr(t('_Nv_iDe9EfU'),440,0,395,[322,0,317,577])+cr(t('cp6stP2xLdk'),690,20,325,[645,0,317,577])+'<div class=v style="left:314px"></div><div class=v style="left:636px"></div>'+lb('呪術廻戦',14,'#7b1fa2').replace('class=lb','class="lb s"')+lb('ヒロアカ',338,'#2b8a3e').replace('class=lb','class="lb s"')+lb('シャーマンキング',652,'#d9480f').replace('class=lb','class="lb s"').replace('font','').replace('left:652px','left:652px;font-size:34px'),
'7':me([...kk,...k2,'桂'],800,165,760),'7b':me([...kk,...k2,...ka],800,165,760),
'8':me([...kk,...k2,...ka],100,60,1475),
'9':me([...kk,...k2,...ka],848,378,1200,'<div style="position:absolute;left:530px;top:6px;width:375px;height:455px;border:10px solid #f00"></div>'),'9b':me(all,848,378,1200,'<div style="position:absolute;left:530px;top:6px;width:375px;height:455px;border:10px solid #f00"></div>'),
'10':me(all,1420,380,600),
'11':me(all,36,0,2012),
'12':cr(t('3-ENeSIFyh0'),470,215,790),
'13':cr(M,100,60,1000,L,'')+`<div style="position:absolute;left:485px;top:0;width:477px;height:577px;overflow:hidden">${rays('#ffd43b','#f59f00')}</div>`+T('ONE',130,'#fff','left:485px;width:477px;text-align:center;top:70px')+T('PIECE',130,'#fff','left:485px;width:477px;text-align:center;top:200px')+T('＝ ？',160,'#ff2a2a','left:485px;width:477px;text-align:center;top:350px')+bar},
B:{
'2':cr(t('dsYdVqeti4I'),372,15,400,L)+cr(t('dsYdVqeti4I'),372,15,400,Q,'filter:brightness(0)').replace('position:absolute;left:485px','transform:scaleX(-1);position:absolute;left:485px')+T('？',330,'#ffd43b','left:485px;width:477px;text-align:center;top:90px')+bar+lb('シャンクス',30,'#333'),
'2b':cr(t('dsYdVqeti4I'),372,15,400,L)+cr(t('dsYdVqeti4I'),372,15,400,Q).replace('position:absolute;left:485px','transform:scaleX(-1);position:absolute;left:485px')+bar+T('双子？',150,'#ffd43b','left:0;width:962px;text-align:center;bottom:14px'),
'3':cr(t('ZkHdSSmgVbY'),240,122,640),
'4b':cr(k('BMoKQh_0a38',3),190,40,900)+lb('双子の兄',30,'#c92a2a'),
'5':cr(t('b5hNXkJnBCQ'),190,115,570),
'6':cr(t('mLWhVPjDF5A'),600*MS,165*MS,650*MS),
'7':cr(k('gIxF_NwP-vE',3),470,130,700)+tag('456万回表示'),
'8':hit('●●●説'),
'9b':hit('天竜人説'),
'10':cr(k('z_qWsQNWSVI',1),0,0,1200,[0,0,962,577],'filter:brightness(.45)')+T('トキトキの実で',78,'#fff','left:0;width:962px;text-align:center;top:130px')+T('2人目のシャンクス説',78,'#fff','left:0;width:962px;text-align:center;top:240px')+T('×',560,'#ff2a2a','left:0;width:962px;text-align:center;top:-60px;opacity:.6'),
'11':cr(t('VhapPQX4e_c'),470,40,760),
'12':cr(t('3Dg9nkAVagE'),60,0,560,L)+cr(k('BMoKQh_0a38',3),365,0,560,Q)+bar+lb('シャンクス',30,'#333')+lb('シャムロック',515,'#c92a2a'),
'13':cr(t('aHLo8zwza-g'),610,5,340,L)+`<div style="position:absolute;left:485px;top:0;width:477px;height:577px;background:#222"></div>`+bar+lb('5年前',30,'#333'),
'13b':cr(t('aHLo8zwza-g'),610,5,340,L,'filter:brightness(.55)')+cr(t('u3Ehm_XHoNo'),510,50,500,Q)+bar+lb('5年前',30,'#333')+lb('今',515,'#c92a2a')},
C:{
'2':cr(k('h3aEV0aT8AI',3),160,0,960),
'3':cr(k('ewPsNiklKcY',1),390,425,490)+tag('580万回表示'),'3b':cr(t('ewPsNiklKcY'),75,560,215)+tag('580万回表示'),
'4':cr(k('FGtTvd-1PZ8',1),130,20,1100),
'5':cr(t('h3aEV0aT8AI'),200*HS,94*HS,890*HS),
'6':rays('#3b1060','#23063d')+T('クソ考察ランキング',84,'#fff','left:0;width:962px;text-align:center;top:40px')+T('1位',270,'#ffd43b','left:0;width:962px;text-align:center;top:140px')+tag('455万回表示').replace('class=n','class=n style="top:auto;bottom:20px"'),
'7':cr(k('L5wMp3iIE54',3),165,135,400,[0,0,962,577],'filter:grayscale(1) contrast(1.1)'),
'8':cr(k('Hy1G5dVOXkU',3),160,0,1100),
'9':cr(k('h3aEV0aT8AI',2),353,0,480,L)+tree()+bar+lb('雪',30,'#3b5bdb')+lb('木',515,'#e64980'),
'10':place(0),'11':cr(k('BWv8W1GMf1s',2),200,20,1000),'11b':place(1),
'12':cr(t('tckFGqi0mcE'),395,125,700),
'13':cr(k('afdc1KHjkM8',1),437,190,406)+tag('公式ミニアニメより（本編ではありません）')}};
(async()=>{const b=await chromium.launch(LA),p=await b.newPage({viewport:{width:1080,height:800},deviceScaleFactor:2});const only=process.argv[2];
for(const V in D)for(const n in D[V]){if(only&&!(V+n).match(only))continue;await p.goto(S+'blank.html');await p.setContent(`<style>@font-face{font-family:Title;src:local("M PLUS Rounded 1c Black"),local("Rounded Mplus 1c Black")}*{margin:0;box-sizing:border-box}#c{position:relative;width:962px;height:577px;overflow:hidden;background:#222;font-family:Title}
.t{line-height:1.2;white-space:nowrap;paint-order:stroke fill;-webkit-text-stroke:14px #000}.n{position:absolute;right:14px;top:14px;font:34px/1.3 Title;color:#fff;background:#000b;padding:4px 18px;border-radius:10px}
.lb{position:absolute;top:18px;font:48px/1.3 Title;color:#fff;border:5px solid #fff;border-radius:14px;padding:4px 22px}.lb.s{font-size:44px;padding:4px 14px}.v{position:absolute;top:0;width:10px;height:577px;background:#fff}
.mp{position:absolute;left:0;right:0;top:20px;text-align:center;font:60px/1.4 Title;color:#5b3a1e}.pl{position:absolute;left:150px;width:662px;height:125px;background:#fff;border:7px solid #e64980;border-radius:22px;font:68px/108px Title;color:#5b2333;text-align:center}.pl b{position:absolute;right:24px;top:-22px;font-size:210px;line-height:150px;color:#f00;font-weight:400;-webkit-text-stroke:10px #fff;paint-order:stroke fill}</style><div id=c>${D[V][n]}</div>`);
if(n=='1')await p.addStyleTag({content:'#c{width:1080px!important;height:783px!important}'});await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');await p.locator('#c').screenshot({path:`c${V}_${n}.png`})}await b.close()})()
