from ed import ed
ed('partes/src/02-mundo.js',[('HP + 0.6','HP + 1.4'),('XS, 2.62, ZP','XS, 2.52, ZP')])
ed('partes/src/05-pantallas.js',[
 ('rr(x, X, y, 226, H, 34); txt(x, h, X + 113, y + H / 2 + 4, 900, 78','rr(x, X, y, 226, H, 34); txt(x, h, X + 113, y + H / 2 + 4, 900, 66'),
 ('rr(x, 34, 184, 1040, 1390, 70)','rr(x, 34, 184, 1040, 1300, 70)'),('rr(x, 18, 160, 1044, 1390, 70)','rr(x, 18, 160, 1044, 1300, 70)'),('x.roundRect(46, 188, 988, 1334, 48)','x.roundRect(46, 188, 988, 1244, 48)'),('x.fillRect(46, 188, 988, 1334)','x.fillRect(46, 188, 988, 1244)'),('filasDia(x, 72, 424, 936, 250, us)','filasDia(x, 72, 424, 936, 230, us)')])
ed('partes/src/06-poses.js',[
 ("carmen) {\n    const pr = parado({ x: XG - 0.08, z: ZP + 0.14 }","carmen) {\n    const sale = pa === \"P3\" ? eio(sg(t, T.abre + 0.16, T.abre + 0.5)) : pa === \"Q4\" ? eio(sg(t, T.abre2 + 0.16, T.abre2 + 0.5)) : 1;\n    const pr = parado({ x: XG - 0.08, z: ZP + lerp(-0.24, 0.14, sale) }"),
 ("z: ZP - 0.34 }","z: ZP - 0.52 }"),
 ("pr.manoI = [0.17, 0.2, 0.26]; pr.codoI = [1, -0.7, -0.1]; const lev = pa === \"Q4r\" ? eio(sg(t, T.q4r + 0.2, T.q4r + 0.42)) : 0; pr.manoD = lerpV([-0.02, 0.27, 0.3], [-0.16, 0.6, 0.26], pa === \"Q4r\" ? lev : 0); if (pa === \"Q4r\") pr.manoD[0] = lerp(-0.02, 0.3, 0); pr.codoD = [-1, -0.6, 0];",
  "pr.manoD = [-0.08, 0.17, 0.28]; pr.codoD = [-1, -0.7, -0.1]; pr.manoI = lerpV([0.15, 0.26, 0.29], [0.27, 0.62, 0.22], pa === \"Q4r\" ? eio(sg(t, T.q4r + 0.2, T.q4r + 0.42)) : 0); pr.codoI = [1, -0.6, 0];"),
 ("MAR_2 = { x: 0.12, z: 0.72 }","MAR_2 = { x: 0.26, z: 0.72 }"),
 ("pr.manoD = lerpV(pr.manoD, [-0.3, 0.55, 0.24], g); pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.m20","pr.manoD = lerpV(pr.manoD, [-0.06, 0.34, 0.26], g); pr.codoD = [-1, -0.7, 0]; SPK(pr, [T.m20"),
 ("pr.giro -= 0.32; AGARRA(pr, 0.12","pr.giro -= 0.16; AGARRA(pr, 0.12"),
 ("{ x: XG, z: -0.4 }, 0.62, W2","{ x: XG, z: -0.4 }, 0.86, W2"),
 ("[0.2, 1.17, -0.26][k]","[0.15, 1.21, -0.22][k]"),("{ x: 1.63 }","{ x: 1.6 }"),
 ("BASE(XS + (j ? 0.12 : -0.2) + (z < -0.3 ? 0 : 0) - 0.02","BASE(XS + (j ? 0.26 : -0.27)"),
 ("x: XB[2] - 0.1 });","x: XB[2] - 0.15 });"),("parado({ x: 0.2, z: 0.05 }, t, cam, { x: 1.2, z: 0.4 }, 0.6","parado({ x: 0.13, z: 0.1 }, t, cam, { x: 1.2, z: 0.4 }, 0.85"),
 ("pr.manoD = [-0.1, 0.24, 0.31]","pr.manoD = [-0.17, 0.16, 0.3]"),
 ("[0.3, 0.66, 0.2], g)","[0.22, 0.56, 0.28], g)"),("LOR_2 = { x: 0.3, z: 1.4 }","LOR_2 = { x: 0.34, z: 1.4 }"),
 ("mezE(E_NEUTRA, E_ALEGRE, sg(t, ti - 0.3, ti)), { giro: -0.12 }); if","mezE(E_NEUTRA, E_ALEGRE, sg(t, ti - 0.3, ti)), { giro: -0.12 }); pr.ojos.feliz = 0.1; if"),
])
ed('partes/src/07-escena.js',[
 ('[0.38, 1.66, 6.5, 0.38, 1.12, 0, 43]','[0.42, 1.66, 6.5, 0.42, 1.12, 0, 44.5]'),
 ('0.42, 1.3, 0, 42]','0.42, 1.3, 0, 45]'),('0.72, 1.32, 1.0, 46]','0.8, 1.32, 1.0, 49]'),
 ('XG + 0.08, 1.2, ZP, 40]','XG + 0.08, 1.27, ZP, 42]'),
 ('-0.24, 1.28, 0.8, 40]','-0.18, 1.3, 0.8, 45]'),
 ('1.4, 2.75, LOR_4.x + 0.02, 1.26, 0.6, 38]','1.45, 3.15, LOR_4.x + 0.02, 1.4, 0.6, 40]'),
 ('0.68, 0.98, 1.6, 45]','0.68, 0.98, 1.6, 48]'),('LX0 + 0.02, 1.16, -0.2, 43]','LX0 + 0.02, 1.24, -0.2, 44]'),
 ('G1("l21", ["Limpieza facial,", "una hora."], 72)','G1("l21", ["Limpieza facial, una hora."], 64)'),
 ('[["Quién, para qué", null, 70], ["y cuánto dura", VERDE, 70]], 40)','[["Quién, para qué", null, 62], ["y cuánto dura", VERDE, 62]], 34)'),
])
ed('partes/src/08-render.js',[
 ('HOJA.rotation.y = 1.62 *','HOJA.rotation.y = -2.0 *'),
 ('manoPos(vale, 0)).add(V3(-0.02, 0.02, 0.03))','manoPos(vale, 1)).add(V3(0.02, 0.02, 0.03))'),('manoPos(vale, 1)).add(V3(0, 0.03, 0.02))','manoPos(vale, 0)).add(V3(0, 0.03, 0.02))'),('pa === "Q4r" ? 0.12 : -0.35','pa === "Q4r" ? -0.1 : 0.3'),
 ('\n    if (pa === "Q2m" && t > T.m20 + 0.24) palma("mD", mario, 1, 1.2, V3(-0.1, 1, 0), aCam(mario, 1));',''),
 ('LEN.l22 + 0.2, 1450)','LEN.l22 + 0.2, 1560)'),('rot("q3", -1, 1450)','rot("q3", -1, 1560)'),
])
