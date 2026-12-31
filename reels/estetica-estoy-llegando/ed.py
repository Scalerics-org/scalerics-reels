# uso interno: ed(archivo, [(viejo, nuevo)...]) sobre partes/src
def ed(f,R):
    p='partes/src/'+f if f.endswith('.js') else f
    s=open(p).read()
    for a,b in R:
        assert s.count(a)>=1,(f,a); s=s.replace(a,b)
    open(p,'w').write(s)
