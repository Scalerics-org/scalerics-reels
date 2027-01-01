# cortes-mp4.py: 8 cuadros seguidos del MP4 final en cada corte y cambio (renders/cut/c*.png)
import re,json,subprocess,glob,os
FPS=int(os.environ.get('FPS',30))
os.makedirs('renders/cut',exist_ok=True); [os.remove(f) for f in glob.glob('renders/cut/*')]
g=open('assets/tiempos3d.js').read(); s=open('partes/src/04-escena.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1))
P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1))
c=sorted({T[k] for k in re.findall(r"\[\"\w+\", T\.(\w+), ",s)}|{P1,P2,T['sube'],T['f2'],T['g3'],T['f2b'],T['w4'],T['f5'],T['f6']+.48,T['r7'],T['sa8'],T['w9'],T['abre'],T['abre']+.25,T['masca'],T['masca']+.3,T['w12'],T['camara'],T['amaga'],T['f14'],T['tocN'],T['tocA'],T['num'],T['f16'],T['r17'],T['f18']-.2,T['avisa'],T['w19']-.1,T['abre4'],T['w9b'],T['rot4'],T['r20']+.5,T['w21'],T['r22']-.2,T['w23'],T['palabra'],T['cierre'],P2-.2,P2-.1}); fr=[round(t*FPS)+d for t in c for d in range(-3,5)]
for h in range(0,len(fr),48):
    sel='+'.join('eq(n\\,%d)'%n for n in sorted(set(fr[h:h+48])))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','renders/parrilla-diez-minutos-final.mp4','-vf',"select='%s',scale=235:-1,drawtext=text='%%{pts\\:flt}':x=4:y=4:fontsize=20:fontcolor=red:box=1:boxcolor=white@0.6,tile=8x6"%sel,'-vsync','0','-frames:v','1','renders/cut/c%d.png'%(h//48)])
