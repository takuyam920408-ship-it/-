#!/bin/bash
# 新しい作業環境で最初に1回だけ動かす。 使い方： bash 準備.sh 作業フォルダ
# 入れるもの：VOICEVOX（約2GB）、フォント、効果音。BGMはユーザーのGoogleドライブから別に取る（gitに入れない）
set -e
H="$(cd "$(dirname "$0")" && pwd)"; W="$1"; [ -n "$W" ] || { echo "作業フォルダを書いてください"; exit 1; }
mkdir -p "$W/vv/root" "$W/se" "$W/bgmdl/f" ~/.fonts; W="$(cd "$W" && pwd)"
voice(){ [ -x "$W/vv/root/opt/voicevox_engine/run" ] && return; cd "$W/vv"; python3 "$H/voicevox取得.py"; for i in $(ls l*.bin | sed 's/[^0-9]//g' | sort -n); do [ "$i" = 0 ] || tar -xf l$i.bin -C root --wildcards 'opt/*' 2>/dev/null || true; done; rm -f l*.bin; test -x root/opt/voicevox_engine/run; }
font(){ curl -sSfL -o ~/.fonts/r.ttf https://fonts.gstatic.com/s/mplusrounded1c/v22/VdGBAYIAV6gnpUpoWwNkYvrugw9RuM0C45sK.ttf
 u=$(curl -sSfL 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900' | grep -oE 'https://[^)]*\.ttf' | head -1); curl -sSfL -o ~/.fonts/NotoSansJPwght900.ttf "$u"; fc-cache -f; }
sound(){ NODE_PATH=$(npm root -g) node "$H/効果音取得.js" "$W/se"; }
voice & a=$!; font & b=$!; sound & c=$!
wait $a && echo "声 OK" || echo "声 失敗"; wait $b && echo "フォント OK" || echo "フォント 失敗"; wait $c && echo "効果音 OK" || echo "効果音 失敗"
echo "声の起動： cd $W/vv/root/opt/voicevox_engine; setsid nohup ./run --host 127.0.0.1 --port 50021 &"
