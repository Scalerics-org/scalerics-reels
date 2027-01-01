# cortes-mp4.py: 8 cuadros seguidos del MP4 final en cada corte y cambio (renders/cut/c*.png)
import re,json,subprocess,glob,os
FPS=int(os.environ.get('FPS',30))
os.makedirs('renders/cut',exist_ok=True); [os.remove(f) for f in glob.glob('renders/cut/*')]
g=open('assets/tiempos3d.js').read(); s=open('partes/src/07-escena.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1))
P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1))
c=sorted({T[k] for k in re.findall(r"\[\"\w+\", T\.(\w+), ",s)}|{P1,P2,P2-.2,P2-.1,T['tit'],T['h2'],T['h3'],T['pie']+.15,T['g4'],T['mueve'],T['baja2']+.2,T['retro'],T['retro']+.35,T['r6'],T['r8'],T['n9'],T['gira1']+.17,T['filas']+.2,T['fing'],T['plata'],T['cuenta']-.1,T['cuenta']+.25,T['h12'],T['vuelve']+.2,T['u13'],T['para']+.2,T['doce'],T['toc1'],T['aviso'],T['w14'],T['z1'],T['z2'],T['z3'],T['z4'],T['w15'],T['u16'],T['saca']+.1,T['saca']+.5,T['cero'],T['r18'],T['baja5']+.2,T['sube5']+.2,T['pie5']+.1,T['r19'],T['palabra'],T['cierre']}); fr=[round(t*FPS)+d for t in c for d in range(-3,5)]
for h in range(0,len(fr),48):
    sel='+'.join('eq(n\\,%d)'%n for n in sorted(set(fr[h:h+48])))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','renders/dist-los-cajones-final.mp4','-vf',"select='%s',scale=235:-1,drawtext=text='%%{pts\\:flt}':x=4:y=4:fontsize=20:fontcolor=red:box=1:boxcolor=white@0.6,tile=8x6"%sel,'-vsync','0','-frames:v','1','renders/cut/c%d.png'%(h//48)])
