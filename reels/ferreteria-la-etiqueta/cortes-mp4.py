# cortes-mp4.py: 8 cuadros seguidos del MP4 final en cada corte y cambio (renders/cut/c*.png)
import re,json,subprocess,glob,os
FPS=int(os.environ.get('FPS',30))
os.makedirs('renders/cut',exist_ok=True); [os.remove(f) for f in glob.glob('renders/cut/*')]
g=open('assets/tiempos3d.js').read(); s=open('partes/src/05-escena.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1))
P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1))
c=sorted({T[k] for k in re.findall(r"\[\"\w+\", T\.(\w+), ",s)}|{P1,P2,T['tit'],T['cae']+.25,T['p3']+.3,T['r5'],T['golpe'],T['p4']+.3,T['arr'],T['h8'],T['asoma']+.2,T['r9']+.8,T['r9']+1.6,T['toc1'],T['toc1']+.3,T['toc2'],T['r14'],T['h15'],T['r17'],T['toc3'],T['sald'],T['tira']+.2,T['tira']+.45,T['palabra'],T['cierre'],P2-.2}); fr=[round(t*FPS)+d for t in c for d in range(-3,5)]
for h in range(0,len(fr),48):
    sel='+'.join('eq(n\\,%d)'%n for n in sorted(set(fr[h:h+48])))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','renders/ferreteria-la-etiqueta-final.mp4','-vf',"select='%s',scale=235:-1,drawtext=text='%%{pts\\:flt}':x=4:y=4:fontsize=20:fontcolor=red:box=1:boxcolor=white@0.6,tile=8x6"%sel,'-vsync','0','-frames:v','1','renders/cut/c%d.png'%(h//48)])
