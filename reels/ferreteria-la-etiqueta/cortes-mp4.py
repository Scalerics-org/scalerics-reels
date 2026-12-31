# cortes-mp4.py: 8 cuadros seguidos del MP4 final en cada corte y cambio (renders/cut/c*.png)
import re,json,subprocess,glob,os
FPS=int(os.environ.get('FPS',30))
os.makedirs('renders/cut',exist_ok=True); [os.remove(f) for f in glob.glob('renders/cut/*')]
g=open('assets/tiempos3d.js').read(); s=open('partes/src/05-escena.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1))
P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1))
c=sorted({T[k] for k in re.findall(r"\[\"\w+\", T\.(\w+), ",s)}|{P1,P2,T['tit'],T['d1']+.2,T['d1']+.55,T['d2']+.3,T['d2']+.65,T['d3']+.3,T['d3']+.6,T['d4']+.1,T['d4']+.5,T['cobra'],T['sale']+.2,T['entra']+.2,T['entra']+.5,T['salta'],T['saca']+.2,T['g18']+.6,T['toca'],T['apoya'],T['apoya']+.6,T['q4h'],T['q4']+.3,T['r12'],T['palabra'],T['cierre'],P2-.2}); fr=[round(t*FPS)+d for t in c for d in range(-3,5)]
for h in range(0,len(fr),48):
    sel='+'.join('eq(n\\,%d)'%n for n in sorted(set(fr[h:h+48])))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','renders/ferreteria-la-etiqueta-final.mp4','-vf',"select='%s',scale=235:-1,drawtext=text='%%{pts\\:flt}':x=4:y=4:fontsize=20:fontcolor=red:box=1:boxcolor=white@0.6,tile=8x6"%sel,'-vsync','0','-frames:v','1','renders/cut/c%d.png'%(h//48)])
