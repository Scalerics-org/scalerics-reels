# uso: python3 partes/tmp/rep.py <archivo> <lista.json>   (lista de [viejo, nuevo]; cada viejo tiene que estar una vez)
import json, sys
p = sys.argv[1]; s = open(p).read()
for a, b in json.load(open(sys.argv[2])):
    n = s.count(a)
    if n != 1: sys.exit(f"{n} veces: {a[:90]}")
    s = s.replace(a, b)
open(p, "w").write(s); print("ok")
