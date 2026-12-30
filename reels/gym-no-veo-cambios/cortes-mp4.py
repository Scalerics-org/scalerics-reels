# cortes-mp4.py: 8 cuadros seguidos del MP4 final en cada corte y cambio (renders/cut/c*.png)
import re,json,subprocess,glob,os
os.makedirs('renders/cut',exist_ok=True); [os.remove(f) for f in glob.glob('renders/cut/*')]
g=open('assets/tiempos3d.js').read(); s=open('partes/src/07-escena.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1))
P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1))
c=sorted({T[k] for k in re.findall(r"P\(\"\w+\", T\.(\w+), ",s)}|{P1,P2,T["n9"],T["cuo"],T["n10"],T["l2"],T["m3"],T["n12"],T["p2"]+.4,T["rot"],T["p3e"],T["cierra"]+.2,T["uno"],T["toca"]+.2,T["pagada"],T["pago13"],T["n9b"],T["n10b"],T["ok"],T["g9"],T["g10"],T["listo"],T["deja"],P2-.13}); F=int(os.environ.get('FPS','30')); fr=[max(0,round(t*F)+d) for t in c for d in range(-3,5)]
for h in range(0,len(fr),48):
    sel='+'.join('eq(n\\,%d)'%n for n in sorted(set(fr[h:h+48])))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','renders/gym-no-veo-cambios-final.mp4','-vf',"select='%s',scale=235:-1,drawtext=text='%%{pts\\:flt}':x=4:y=4:fontsize=20:fontcolor=red:box=1:boxcolor=white@0.6,tile=8x6"%sel,'-vsync','0','-frames:v','1','renders/cut/c%d.png'%(h//48)])
