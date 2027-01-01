# medir-cortes.py: el fondo (sin voz) en torno a los tres cortes secos de la música
import subprocess,re,json
s=open('assets/tiempos3d.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',s).group(1)); g=float(open('assets/audio/ganancia.txt').read())
o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','assets/audio/stem-resto.wav','-af',f'volume={g}dB,ebur128','-f','null','-'],capture_output=True,text=True).stderr
M=[(float(a),float(b)) for a,b in re.findall(r't:\s*([\d.]+)\s+TARGET.*?M:\s*(-?[\d.]+)',o)]
for k in ['p4c','q3m','q3t']: print(k,T[k],[m for t,m in M if T[k]-1<=t<=T[k]+1][::2])
v=sorted(m for t,m in M); print('mediana del fondo',v[len(v)//2])
