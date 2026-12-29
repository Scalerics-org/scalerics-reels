import sys
f=sys.argv[1]; s=open(f).read()
for l in sys.stdin.read().split('\n@@\n'):
    if '=>>' not in l: continue
    a,b=l.split('=>>'); a=a.strip('\n'); b=b.strip('\n')
    if s.count(a)<1: print('NO:',a[:90]); continue
    s=s.replace(a,b)
open(f,'w').write(s)
