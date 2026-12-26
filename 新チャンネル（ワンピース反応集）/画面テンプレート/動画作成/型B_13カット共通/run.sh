T="${TMPL:-../../../画面テンプレート/紫帯.html}"; M="$(find ../../bgmdl/ -type f | head -1)"; [ -n "$M" ] || { echo "BGMがない：作業/bgmdl/ に置く"; exit 1; }
python3 mov.py $1 m$1.mp4 >t$1.txt 2>&1 && python3 "$(dirname "$T")/動画作成/bgm.py" m$1.mp4 "$M" f$1.mp4 >>t$1.txt 2>&1
