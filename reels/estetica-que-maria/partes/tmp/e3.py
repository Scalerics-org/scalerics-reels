from ed import ed
ed('gen.mjs',[('const MAS = 1.42;','const MAS = 1.12;'),('font: 900 158px/1.1 "Lexend"','font: 900 140px/1.1 "Lexend"'),
 ('["s01-chip", 0, T.sube, "Miércoles, 15:00.", "", 456, 48]','["s01-chip", 0, T.sube, "Miércoles, 15:00.", "", 498, 48]')])
ed('partes/src/02-mundo.js',[("planta(XG + 0.98, -0.25, 0.95)","planta(XG - 1.1, -0.25, 0.95)"),
 ("  { const v = plano(1.7, 0.332, vin, XS, 2.52, ZP + 0.004); v.material.transparent = true; v.castShadow = false; SET.add(v); }\n","  { const v = plano(0.9, 0.176, vin, -0.58, 1.62, 0.004); v.material.transparent = true; v.castShadow = false; VINILO = v; }\n"),("let RELOJ,","let VINILO, RELOJ,"),
 ("VIDRIO.position.set(","VIDRIO.add(VINILO); VIDRIO.position.set(")])
ed('partes/src/06-poses.js',[("return parpa(pr, t, 1.6)","return parpa(pr, t, k ? 1.6 : 0.6)"),
 ("{ giro: -0.18 * b });\n","{ giro: -0.18 * b }); pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.42);\n"),("return parpa(pr, t, 0.35)","return parpa(pr, t, 2.0)")])
ed('partes/src/07-escena.js',[('0.38, 1.12, 0, 44.5]','0.38, 1.4, 0, 44.5]'),('CAM_2 = [0.3, 1.55, 5.0, 0.42, 1.3','CAM_2 = [0.22, 1.55, 5.0, 0.32, 1.32'),('0.8, 1.32, 1.0, 49]','0.76, 1.32, 1.0, 49]'),('[-0.22, 1.5, 3.75, -0.18, 1.3','[-0.12, 1.5, 3.75, -0.09, 1.3')])
ed('partes/src/08-render.js',[('[745, 850, 1330]','[715, 850, 1450]'),(', "Q3b", "P2"].includes(pa);',', "Q3b"].includes(pa); if (pa === "Q4l") RELOJ.visible = false;'),
 ("habla(\"m20\", mario, T.m20, { hasta","habla(\"m20\", mario, T.m20, { minY: 330, hasta"),("habla(\"l21a\", lorena, T.l21)","habla(\"l21a\", lorena, T.l21, { minY: 330 })"),
 ("{ minY: 560, sobre: 60, sin: true }","{ minY: 600, sobre: 40, sin: true }"),("t < T.sube ? 560 : 330","t < T.sube ? 600 : 420")])
