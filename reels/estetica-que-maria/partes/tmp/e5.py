from ed import ed
ed('partes/src/06-poses.js',[("[0.27, 0.62, 0.22], pa === \"Q4r\"","[0.13, 0.44, 0.33], pa === \"Q4r\""),("return parpa(pr, t, 2.0)","return parpa(pr, t, 0.6)"),("SPK(pr, [T.l12, \"l12\"]); return parpa(pr, t, 0.9)","SPK(pr, [T.l12, \"l12\"]); return parpa(pr, t, 2.0)")])
ed('partes/src/07-escena.js',[('0.68, 1.0, 1.6, 50]','0.68, 1.0, 1.6, 53]'),('fijo(T.c, CAM_C, DUR, 0.03)','fijo(T.c, CAM_C, DUR, 0.0)'),('[XG + 0.38, 1.42, 3.7, XG + 0.4, 1.18, -0.4, 40]','[XG + 0.44, 1.42, 3.75, XG + 0.46, 1.2, -0.4, 41]')])
ed('partes/src/08-render.js',[('camHoja([760, 850, 1300]','camHoja([700, 850, 1430]'),
 ('if (t >= t0 - 0.04 && t < hasta) hablar(GL[k]','if (t >= t0 - (sin ? 0 : 0.04) && t < hasta) hablar(GL[k]')])
ed('partes/src/02-mundo.js',[("VIDRIO.add(VINILO); ","")])
