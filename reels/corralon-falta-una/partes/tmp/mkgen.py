import re,os
C=open('../corralon-camion/gen.mjs').read(); T=open('../taller-el-rayon/gen.mjs').read()
def seg(s,a,b): i=s.index(a); return s[i:s.index(b,i)]
env=seg(C,'// ---------- envolventes','// ================= CAPA PLANA')
base=seg(C,'const NAVY = "#0b1220"','// P1 · el rubro')
cartel=seg(C,'// el cartel "Un sistema','// C · "Comentá REPARTO"')
snd=seg(T,'// ================= SONIDO','// ---- parte 1')
tail=T[T.index('// duck de la cama'):]
A=open('partes/tmp/g-beats.js').read(); H=open('partes/tmp/g-html.js').read(); S=open('partes/tmp/g-sonido.js').read()
cartel=cartel.replace('Un sistema de reparto más tarde…','Una tienda online más tarde…').replace('["Un", "sistema"]','["Una", "tienda"]').replace('["de", "reparto"]','["online"]').replace('const MAS = Number(process.env.MAS ?? 1.5);','').replace('0.62 + (i - nA)','0.5 + (i - nA)')
cartel=cartel.replace('{ scale: 0.35, opacity: 0, y: 80, rotation','{ scale: i < nA ? 0.75 : 0.35, opacity: i < nA ? 1 : 0, y: i < nA ? 30 : 80, rotation')
tail=tail.replace('HUECO_K ?? 0.3','HUECO_K ?? 0.4')
tail=tail.replace('540px 1250px','540px 1520px').replace('// el iris abre sobre el auto (no desde una cara)','// el iris abre sobre el piso').replace('<div id="precarga">Talleres</div><div id="precarga2">Rayón</div>','<div id="precarga">CORRALONES</div><div id="precarga2">12 CAJAS JUSTO</div>')
open('gen.mjs','w').write(A+env+'\n// ================= CAPA PLANA (HTML) =================\n'+base+H.replace('//CARTEL//',cartel)+snd+S+tail)
