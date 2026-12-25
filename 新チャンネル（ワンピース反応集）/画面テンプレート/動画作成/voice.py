import json,urllib.request as u,urllib.parse as p,wave,re
op=u.build_opener(u.ProxyHandler({}))
Z,M,B,K=3,2,11,8   # ずんだもん めたん 武宏 つむぎ
def V(n,sp,L):
    tot=0
    for i,(who,t) in enumerate(L,1):
        B0='http://127.0.0.1:50021'
        q=json.load(op.open(u.Request(f'{B0}/audio_query?speaker={who}&text='+p.quote(t),method='POST')))
        q.update(speedScale=sp,prePhonemeLength=.04,postPhonemeLength=.10,outputSamplingRate=48000,intonationScale=1.15,volumeScale=1.0)
        q['pauseLengthScale']=.55
        w=op.open(u.Request(f'{B0}/synthesis?speaker={who}',data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read()
        f=f'v{n}_{i}.wav';open(f,'wb').write(w)
        x=wave.open(f);d=x.getnframes()/x.getframerate();tot+=d
        print(n,i,round(d,2),re.sub("[/']",'',q['kana']))
    print('合計',round(tot,1))
V(1,1.25,[(Z,'しょしゅう50万部割れのワンピース、年間1位と2位は独占してた'),(Z,'新刊の116巻、最初の3日で約49万部'),(Z,'前の巻から2割減'),(B,'全然、流行ってないじゃねーか'),(M,'人気が落ちたのが、数字で証明されてしまったのが悲しいね'),(Z,'だがここで、逆に驚く人が'),(K,'え？未だに50万部も売り上げてんの？どゆこと？'),(Z,'しかもオリコンの年間1位は115巻、2位は114巻'),(Z,'1位と2位の独占は、7年ぶり'),(B,'115巻だけで114万部って、すごすぎる'),(M,'オワコン化してるなら、いま、流行ってるコンテンツは何なんだ？'),(Z,'一番刺さったのが、この一言'),(B,'ワンピースに勝ってるの、全盛期のワンピースだけじゃねえか')])
V(2,1.2,[(Z,'ゴッドバレー事件、あれで全部じゃなかった'),(Z,'原作のナレーションは、事件の「たいよう」。つまり、あらまし'),(Z,'尾田先生いわく、すべて、じゃないんだよな'),(B,'あれだけゴミゴミしてて、すべてじゃなくて、たいようなんだ'),(M,'本当はもっと、あるってことやん？'),(K,'たいよう、、たいよう、、タイヨウ？そういうことかっ！、、違う'),(Z,'しかも映画で少し足すと、あのシーンの見え方がガラリと変わるらしい'),(M,'待って、どのシーン？'),(B,'見てきたはずなのに、知らん情報ばっかりでビビる'),(Z,'だがここで、ツッコむ人も'),(K,'ゴッドバレー編をやったなら、その時すべて出し切れよ'),(Z,'一番笑ったのが、この一言'),(B,'作者直々に、原作ゴッドバレー編が、未完扱いになったの、草')])
