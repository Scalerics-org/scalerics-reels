import sys,re
# uso: python3 ed.py < cambios ; bloques: archivo\n<<<\nviejo\n===\nnuevo\n>>>
t=sys.stdin.read()
for m in re.finditer(r'^(\S+)\n<<<\n(.*?)\n===\n(.*?)\n?>>>$',t,re.S|re.M):
    p,a,b=m.groups(); p=p if '/' in p or p=='gen.mjs' else 'partes/src/'+p; s=open(p).read()
    if a not in s: print('NO:',p,a[:80]); continue
    open(p,'w').write(s.replace(a,b))
