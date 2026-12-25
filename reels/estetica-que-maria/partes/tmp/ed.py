def ed(p,R):
    s=open(p).read()
    for a,b in R:
        if a not in s: print('NO',p,a[:70]); continue
        s=s.replace(a,b)
    open(p,'w').write(s)
