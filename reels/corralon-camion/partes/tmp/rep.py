import sys, json
p=sys.argv[1]; R=json.load(open(sys.argv[2])); s=open(p).read()
for a,b in R:
    if a not in s: print("NO ESTÁ:", a[:90]); sys.exit(1)
    if s.count(a)>1: print("REPETIDO:", a[:90]); sys.exit(1)
    s=s.replace(a,b)
open(p,'w').write(s); print("ok", len(R))
