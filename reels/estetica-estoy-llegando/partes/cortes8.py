# cortes8.py: 8 cuadros seguidos del mp4 final (30 fps) en cada corte (renders/v/c*.png)
import subprocess
F='renders/estetica-estoy-llegando-final.mp4'
ts=sorted(set(float(x) for x in subprocess.run(['python3','cortes.py'],capture_output=True,text=True).stdout.split(',')[1::2]))[1:]
fr=[round(t*30)+d for t in ts for d in range(-4,4)]
for h in range(0,len(fr),96):
    q='+'.join(f'eq(n,{n})' for n in fr[h:h+96])
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',F,'-vf',f"select='{q}',scale=125:-1,drawtext=text='%{{pts\\:flt}}':x=3:y=3:fontsize=13:fontcolor=red,tile=16x6",'-vsync','0','-frames:v','1',f'renders/v/c{h//96}.png'])
