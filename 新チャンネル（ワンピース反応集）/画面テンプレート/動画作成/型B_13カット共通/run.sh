python3 mov.py $1 m$1.mp4 >t$1.txt 2>&1 && python3 "/home/user/-/新チャンネル（ワンピース反応集）/画面テンプレート/動画作成/bgm.py" m$1.mp4 "$(find ../../bgmdl/f* -type f | head -1)" f$1.mp4 >>t$1.txt 2>&1
