#!/bin/bash
# Macで最初に1回だけ動かす。 使い方： bash 準備_Mac.sh
# 作業フォルダ（新チャンネル…/作業）を作り、フォント・効果音・BGM・部品をそろえる。前からあるファイルは消さず、上書きもしない
H="$(cd "$(dirname "$0")" && pwd)"; N="$(cd "$H/../.." && pwd)"; W="$N/作業"
mkdir -p "$W/se" "$W/bgmdl" "$W/b7/mk" ~/Library/Fonts
F=~/Library/Fonts
[ -f "$F/MPLUSRounded1c-Black.ttf" ] || curl -sSfL -o "$F/MPLUSRounded1c-Black.ttf" https://fonts.gstatic.com/s/mplusrounded1c/v22/VdGBAYIAV6gnpUpoWwNkYvrugw9RuM0C45sK.ttf
[ -f "$F/NotoSansJP-Black.ttf" ] || curl -sSfL -o "$F/NotoSansJP-Black.ttf" "$(curl -sSfL 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900' | grep -oE 'https://[^)]*\.ttf' | head -1)"
B=~/youtube-editing/remotion-hannoushuu/public/_bgm/UNL1740.wav
[ -f "$W/bgmdl/UNL1740.wav" ] || cp "$B" "$W/bgmdl/" 2>/dev/null || echo "BGMなし：UNL1740.wav を $W/bgmdl/ に置く"
for f in "$H/型B_13カット共通"/*; do b=$(basename "$f"); d="$W/b7/mk/$b"; [ "$b" = data.py ] && d="$W/b7/data.py"; [ -e "$d" ] || cp "$f" "$d"; done
echo "== 足りないもの（何も出なければそろっている）"
for c in node ffmpeg ffprobe python3 curl; do command -v $c >/dev/null || echo "なし：$c"; done
python3 -c 'import cv2,numpy' 2>/dev/null || echo "なし：python3 の opencv-python と numpy"
NODE_PATH="$(npm root -g 2>/dev/null)" node -e "require('playwright')" 2>/dev/null || echo "なし：node の playwright（playwright-core でも可。その時は cards.js と ov.js の require を合わせる）"
curl -s -m 3 http://127.0.0.1:50021/version >/dev/null || echo "VOICEVOXが動いていない：アプリを開く"
[ "$(ls "$W/se"/*.mp3 2>/dev/null | wc -l)" -ge 8 ] || { NODE_PATH="$(npm root -g 2>/dev/null)" node "$H/効果音取得.js" "$W/se" || echo "効果音が足りない"; }
echo "ブラウザ：Playwright用が入っていなければ CHROME=\"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome\" を付けて node を動かす"
