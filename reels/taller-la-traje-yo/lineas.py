# lineas.py: momentánea máxima de cada voz en el stem (objetivo -14 ± 1,5)
import subprocess,re,json
s=open('assets/tiempos3d.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',s).group(1)); L=json.loads(re.search(r'const LEN = (\{.*?\});',s).group(1)); L.update({a:L[b] for a,b in (("o2b","o2"),("m5b","m5"),("o6b","o6"),("w8b","w8"),("w8c","w8"))})
g=float(open('assets/audio/ganancia.txt').read())
o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','assets/audio/stem-voz.wav','-af',f'volume={g}dB,ebur128','-f','null','-'],capture_output=True,text=True).stderr
M=[(float(a),float(b)) for a,b in re.findall(r't:\s*([\d.]+)\s+TARGET.*?M:\s*(-?[\d.]+)',o)]
print(' '.join(f"{k}:{max(m for t,m in M if T[k]<=t<=T[k]+L[k]+.2):.1f}" for k in L if k in T))
