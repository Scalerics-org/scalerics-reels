# cortes-mp4.py: 8 cuadros seguidos del MP4 final en cada corte y cambio (renders/cut/c*.png)
import re,json,subprocess,glob,os
os.makedirs('renders/cut',exist_ok=True); [os.remove(f) for f in glob.glob('renders/cut/*')]
g=open('assets/tiempos3d.js').read(); s=open('partes/src/07-escena.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1))
P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1))
n=['m2','n3','m4','n5','m6','m7','n8','m9','n10','pum','n11','sale','rot','una','dos','cae','mira','m12','n13','m14','toca','anot','f1','f2','m7b','n15','m16','baja','n17','vino','n18','m19','n20','p5','m21','palabra','cierre']
c=sorted({T[k] for k in re.findall(r'P\("\w+", T\.(\w+), ',s)}|{P1,P2,P2-.2,P2-.1,T['n1']+.95,T['n13']+.85,T['m14']+.63,T['rot']+2.3}|{T[k] for k in n}); F=int(os.environ.get('FPS','30')); fr=[max(0,round(t*F)+d) for t in c for d in range(-3,5)]
for h in range(0,len(fr),48):
    sel='+'.join('eq(n\\,%d)'%n for n in sorted(set(fr[h:h+48])))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','renders/gym-no-veo-cambios-final.mp4','-vf',"select='%s',scale=235:-1,drawtext=text='%%{pts\\:flt}':x=4:y=4:fontsize=20:fontcolor=red:box=1:boxcolor=white@0.6,tile=8x6"%sel,'-vsync','0','-frames:v','1','renders/cut/c%d.png'%(h//48)])
