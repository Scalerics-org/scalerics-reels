# ed.py: reemplazos exactos en una parte (uso interno)
import sys
def ed(f,*prs):
    s=open(f).read()
    for a,b in prs:
        assert s.count(a)>=1,(f,a[:90]); s=s.replace(a,b)
    open(f,'w').write(s)
