// 効果音ラボの配布ページを開き、ダウンロードのリンクを押して保存する。 node 効果音取得.js 保存先
const {chromium}=require('playwright');const D=process.argv[2],N=['drum-japanese1','shakin1','surprise1','tsukkomi-1','pa1','chan-chan1','flash1','stupid3'];
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),p=await b.newPage({acceptDownloads:true});await p.goto('https://soundeffect-lab.info/sound/anime/',{waitUntil:'domcontentloaded',timeout:40000});let ng=0;
for(const n of N){try{const a=p.locator(`a[href$="mp3/${n}.mp3"]`).first();const[d]=await Promise.all([p.waitForEvent('download',{timeout:8000}),a.evaluate(e=>{e.setAttribute('download','');e.click()})]);await d.saveAs(`${D}/${n}.mp3`);console.log('ok',n)}catch(e){ng++;console.log('失敗',n,String(e).slice(0,90))}}
await b.close();process.exit(ng?1:0)})()
