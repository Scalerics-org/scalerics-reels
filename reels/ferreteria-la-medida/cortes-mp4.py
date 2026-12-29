# cortes-mp4.py: 8 cuadros seguidos del MP4 final en cada corte y cambio (renders/cut/c*.png)
import re,json,subprocess,glob,os
os.makedirs('renders/cut',exist_ok=True); [os.remove(f) for f in glob.glob('renders/cut/*')]
g=open('assets/tiempos3d.js').read(); s=open('partes/src/05-escena.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1))
P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1))
c=sorted({T[k] for k in re.findall(r"\[\"\w+\", T\.(\w+), ",s)}|{P1,P2,T['w1'],T['g2'],T['w3'],T['s4'],T['w5'],T['w6'],T['s7'],T['p2i']+.26,T['cae1'],T['w8'],T['cae2'],T['w9'],T['rot'],T['g10'],T['g11'],T['w13'],T['anc'],T['fon'],T['prec'],T['listo'],T['g14'],T['w15'],T['s4b'],T['s4b']+.8,T['w6b'],T['toc'],T['g16'],T['w17'],T['g18'],T['saca'],T['sting'],*T['cae3'],T['q3o'],T['rot'],T['palabra'],T['cierre'],P2-.2,P2-.1}); FPS=int(os.environ.get('FPS',30)); fr=[round(t*FPS)+d for t in c for d in range(-3,5)]
for h in range(0,len(fr),48):
    sel='+'.join('eq(n\\,%d)'%n for n in sorted(set(fr[h:h+48])))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','renders/ferreteria-la-medida-final.mp4','-vf',"select='%s',scale=235:-1,drawtext=text='%%{pts\\:flt}':x=4:y=4:fontsize=20:fontcolor=red:box=1:boxcolor=white@0.6,tile=8x6"%sel,'-vsync','0','-frames:v','1','renders/cut/c%d.png'%(h//48)])
