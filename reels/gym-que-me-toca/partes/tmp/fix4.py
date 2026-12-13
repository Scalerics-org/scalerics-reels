s=open("assets/tres.js").read()
def R(a,b):
    global s
    assert s.count(a)>=1, a[:70]
    s=s.replace(a,b,1)
R('P("P2a", T.p2, [[T.p2, BOX.x - 0.02, Y + 0.52, BOX.z + 1.4, BOX.x + 0.03, Y + 0.33, BOX.z - 0.2, 30], [T.p2b, BOX.x - 0.02, Y + 0.5, BOX.z + 1.3, BOX.x + 0.03, Y + 0.33, BOX.z - 0.2, 29.5]]);','P("P2a", T.p2, [[T.p2, BOX.x - 0.02, Y + 0.5, BOX.z + 1.5, BOX.x + 0.03, Y + 0.2, BOX.z - 0.2, 30], [T.p2b, BOX.x - 0.02, Y + 0.48, BOX.z + 1.4, BOX.x + 0.03, Y + 0.2, BOX.z - 0.2, 29.5]]);')
R("giro: -0.1, inclina: 0.26, ...aC(-0.08, 0.38, 0.0), ...CONCENTRA,","giro: -0.1, inclina: 0.26, ...aC(-0.08, 0.38, 0.0), ...CONCENTRA, cejas: { alto: 0.25, ang: 0.4, asim: 0.2 },")
R('manoA(mauro, p, V3(BOX.x + 0.13, Y + 0.14, BOX.z - 0.1), 1, "I");','manoA(mauro, p, V3(BOX.x + 0.2, Y + 0.09, BOX.z - 0.12), 1, "I");')
R("k % 2 ? 150 : -150, -k * 26));","k % 2 ? 100 : -180, -k * 26));")
open("assets/tres.js","w").write(s)
