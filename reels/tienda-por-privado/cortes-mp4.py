# cortes-mp4.py: 8 cuadros seguidos del MP4 final en cada corte y cambio (renders/cut/c*.png)
import re,json,subprocess,glob,os
FPS=int(os.environ.get('FPS',30))
os.makedirs('renders/cut',exist_ok=True); [os.remove(f) for f in glob.glob('renders/cut/*')]
g=open('assets/tiempos3d.js').read(); s=open('partes/src/06-escena.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1))
P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1))
c=sorted({T[k] for k in re.findall(r"P\(\"\w+\", T\.(\w+), ",s)}|{P1,P2,P2-.2,T['sube'],T['pa2'],T['g6'],T['pa2b'],T['rotP'],T['tocC'],T['ent'],T['tocR'],T['pag'],T['rotQ'],T['gira'],T['gira']+.25,T['w12'],T['pa13'],T['mi14'],T['pa17'],T['pau']+.1,T['pau']+.4,T['g18'],T['pa19'],T['palabra'],T['cierre']}|{a+d for a in (T['ab1'],T['ab2'],T['ab4'],T['ab5']) for d in (.1,.35,.6,.85,1.1)}|{T['oreja']+.1,T['q3']+.2}); fr=[round(t*FPS)+d for t in c for d in range(-3,5)]; fr=sorted({n for n in fr if n>=0})
for h in range(0,len(fr),48):
    sel='+'.join('eq(n\\,%d)'%n for n in fr[h:h+48])
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','renders/tienda-por-privado-final.mp4','-vf',"select='%s',scale=235:-1,drawtext=text='%%{pts\\:flt}':x=4:y=4:fontsize=20:fontcolor=red:box=1:boxcolor=white@0.6,tile=8x6"%sel,'-vsync','0','-frames:v','1','renders/cut/c%02d.png'%(h//48)])
