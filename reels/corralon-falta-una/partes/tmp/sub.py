def sub(f,L):
  p='partes/tmp/'+f; s=open(p).read()
  for a,b in L:
    if a not in s: raise SystemExit(f'NO ESTÁ en {f}: {a}')
    s=s.replace(a,b)
  open(p,'w').write(s)
