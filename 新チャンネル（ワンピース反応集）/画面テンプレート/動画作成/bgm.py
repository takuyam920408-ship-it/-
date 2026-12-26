# 使い方： python3 bgm.py 完成動画.mp4 UNL1740.wav 出力.mp4 [音量=0.1]
# 「本日の反応集」と同じ運用：同じ1曲を頭から最後まで、音量0.1。短ければくり返す。映像は作り直さない
import subprocess,sys
v,b,o=sys.argv[1:4];g=sys.argv[4] if len(sys.argv)>4 else '0.1'
d=subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',v],capture_output=True,text=True,check=True).stdout.strip().strip(',')
subprocess.run(['ffmpeg','-y','-v','error','-i',v,'-stream_loop','-1','-i',b,'-filter_complex',
f'[1:a]aresample=48000,aformat=channel_layouts=stereo,volume={g}[m];[0:a]aformat=channel_layouts=stereo[s];[s][m]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84:level=0[a]',
'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-t',d,'-movflags','+faststart',o],check=True)
print('ok',d)
