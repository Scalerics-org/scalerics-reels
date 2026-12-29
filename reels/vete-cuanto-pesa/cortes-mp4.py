# cortes-mp4.py: 6 cuadros seguidos del MP4 final en cada corte y cambio (renders/cut/c*.png) y hojas cada 0,5 s (m*.png). FPS=15 para el de revisión
import re,json,subprocess,glob,os
os.makedirs('renders/cut',exist_ok=True); [os.remove(f) for f in glob.glob('renders/cut/*')]
g=open('assets/tiempos3d.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1)); P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1)); FPS=int(os.environ.get('FPS',30)); M='renders/vete-cuanto-pesa-final.mp4'
s=open('partes/src/t-cam.js').read()
c=sorted([T[k] for k in re.findall(r'\["\w+", T\.(\w+), ',s[s.index('const PLANOS'):])]+[P1,P2,T['calla']+.45,T['p2c']+.3,T['g9c'],T['q2c']+.3,T['toca']-.25,T['toca'],T['toca']+.2,T['q4f']+.2,T['cu5'],T['rq4'],T['i14'],T['cierre']]); fr=[round(t*FPS)+d for t in c for d in range(-3,3)]
for h in range(0,len(fr),60):
    sel='+'.join('eq(n\\,%d)'%n for n in sorted(set(fr[h:h+60]))); subprocess.run(['ffmpeg','-loglevel','error','-y','-i',M,'-vf',"select='%s',scale=190:-1,drawtext=text='%%{pts\\:flt}':x=4:y=4:fontsize=18:fontcolor=red:box=1:boxcolor=white@0.6,tile=12x5"%sel,'-vsync','0','-frames:v','1','renders/cut/c%d.png'%(h//60)])
subprocess.run(['ffmpeg','-loglevel','error','-y','-ss','0.25','-i',M,'-vf','fps=2,scale=230:-1,tile=9x6','renders/cut/m%d.png'])
