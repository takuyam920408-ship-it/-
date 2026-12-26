const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),J=Object.entries(JSON.parse(fs.readFileSync('spec.json')));
await Promise.all([0,1,2].map(async k=>{const p=await b.newPage({viewport:{width:1080,height:1920}});for(const[n,d]of J.filter((_,i)=>i%3==k)){
await p.goto('file://'+encodeURI(process.env.TMPL||require('path').resolve(__dirname,'../../../画面テンプレート/紫帯.html'))+'?d='+encodeURIComponent(JSON.stringify(d)));await p.waitForSelector('body[data-ready]');
if(n=='A_1_0'){await p.addStyleTag({content:'body>*:not(#sky){visibility:hidden!important}'});await p.screenshot({path:'sky.png'});await p.reload();await p.waitForSelector('body[data-ready]')}
await p.addStyleTag({content:'html,body{background:transparent!important}#sky,#pic{display:none!important}'});await p.screenshot({path:`o${n}.png`,omitBackground:true})}}));await b.close()})()
