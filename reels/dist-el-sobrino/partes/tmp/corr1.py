import re
def ed(f,L):
    s=open(f).read()
    for a,b in L:
        if a not in s: print('FALTA',f,a[:90]); continue
        s=s.replace(a,b)
    open(f,'w').write(s)
T='partes/tmp/'
s=open('partes/procesar.sh').read()
s=s.replace('0.773:1.208:0.26 1.62:1.941:0.06','0.35:1.18:0.3 1.64:1.925:0.05')
s=re.sub(r'^v 07-ruben-b .*$','ffmpeg -loglevel error -y -i partes/rec/07-ruben-b.wav -af "atrim=start=1.2,asetpts=PTS-STARTPTS" partes/rec/07-ruben-b-corta.wav   # (r1) solo "¿Qué hace?"\nv 07-ruben-b-corta r7 1.0                                 # Rubén "¿Qué hace?"',s,flags=re.M)
s=re.sub(r'^v 20-ruben-b .*$','ffmpeg -loglevel error -y -i partes/rec/20-ruben-d.wav -af "volume=\'if(lt(t,0.5),1,if(lt(t,0.72),(0.72-t)/0.22,if(lt(t,1.38),0,1)))\':eval=frame" partes/rec/20-ruben-d-uh.wav   # (r1) el "Uh" más corto\nv 20-ruben-d-uh r20 1.06 0.74:1.38:0.4                    # (r1) Rubén "Uh… Rafa."',s,flags=re.M)
open('partes/procesar.sh','w').write(s)
ed('gen.mjs',[
('"n19", "r19", "r20"','"n19", "r20"'),
('r7: corte("r7"), ',''),('f21: corte("f21"),','f21: corte("f21"), r20: corte("r20"),'),
("T.p2c = r2(T.p2i + 1.06)","T.p2c = r2(T.p2i + 0.95)"),("T.r7 = r2(T.p2c + 0.06)","T.r7 = r2(T.p2c + 0.3)"),
("T.f9 = r2(fin(\"f8\") + 0.26)","T.f9 = r2(fin(\"f8\") + 0.36)"),
("T.rot1 = r2(T.p3 + 0.12); T.rot2 = r2(T.p3 + 1.0); T.p3s = r2(T.p3 + 1.86)","T.rot1 = r2(T.p3 + 0.08); T.rot2 = r2(T.p3 + 1.12); T.p3s = r2(T.p3 + 2.45)"),
("T.n10 = r2(T.p3s + 0.12); T.vuelve","T.n10 = r2(T.p3s + 0.12); T.abre = r2(T.p3s + 0.42); T.vuelve"),
("T.clic = r2(T.q1i + 1.5); T.q1r = r2(T.q1i + 2.42); T.r16 = r2(T.q1r + 0.32)","T.clic = r2(T.q1i + 1.42); T.q1r = r2(T.q1i + 2.25); T.r16 = r2(T.q1r + 0.72)"),
("T.q3 = r2(T.q2 + 2.9)","T.q3 = r2(T.q2 + 2.75)"),
("T.q3b = r2(T.q3i + 2.2); T.n19 = r2(T.q3b + 0.04); T.r19 = r2(fin(\"n19\") + 0.12); T.q3c = r2(fin(\"r19\") + 0.4); T.q3r = r2(T.q3c + 0.9); T.r20 = r2(T.q3r + 0.08);","T.tilde = r2(T.q3i + 1.2); T.q3b = r2(T.q3i + 2.62); T.n19 = r2(T.q3b + 0.04); T.q3c = r2(fin(\"n19\") + 0.42); T.q3r = r2(T.q3c + 0.8); T.r20 = r2(T.q3r + 0.05);"),
("19 · 19b · pausa 0,4 · Q3c","19 · pausa 0,4 (Rubén mira el calendario) · Q3c"),
("T.q4c = r2(fin(\"f23\") + 0.08)","T.q4c = r2(fin(\"f23\") + 0.2)"),("T.c = r2(T.q4c + 0.66)","T.c = r2(T.q4c + 0.62)"),
("LEN.r24 + 0.12) * 30","LEN.r24 + 0.06) * 30"),
('"Barcelona, 13:00."','"Berlín, 13:00."'),
('  ["s13-chip", T.q1','  ["s14-chip", T.q2, T.q3, "11:30.", null, 288],\n  ["s13-chip", T.q1'),
('voz("f4", T.f4, 1, tel)','voz("f4", T.f4, -0.5, tel)'),('voz("f21", T.f21, 1.5, tel)','voz("f21", T.f21, 0, tel)'),('voz("r20", T.r20, 0.5)','voz("r20", T.r20, 0)'),
('voz("n17", T.n17, 0.5)','voz("n17", T.n17, 2.2)'),('voz("n15", T.n15, 0.5)','voz("n15", T.n15, 2)'),
(' voz("r19", T.r19, 0.5);',''),('fin("r19") - P2 + 0.1','fin("n19") - P2 + 0.1'),('T.n19, T.r19, T.r20','T.n19, T.r20'),
('{ techo: -37, dur, fin: 0.1 }','{ techo: -37, dur, fin: 0.1, extra: 2 }'),
('T.stinger, 0, { techo: -33, dur: 0.75, fin: 0.25 }','T.stinger, 0, { techo: -33, dur: 0.75, fin: 0.25, extra: 3 }'),
('ding(T.q3i + 1.3, -42)','ding(T.tilde, -40)'),
('toque(T.p3s + 0.1, -40)','toque(T.abre, -40)'),
('for (const t of [0, T.q1]) s("sfx/k-tick-1.wav"','for (const t of [0, T.q1, T.q2]) s("sfx/k-tick-1.wav"'),
])
ed(T+'t-head.js',[('fillText("30"','fillText("28"'),("const NIC = { x: 0.92,","const NIC = { x: 0.8,")])
s=open(T+'t-head.js').read()
s+='''// (r1) el teclado y el mouse de Rubén (la mano izquierda, apoyada en el mouse) · el archivador donde se apoya el monitor en el cierre
{ const k = new THREE.Group(); k.position.set(-0.02, DESK.y, -1.02); k.rotation.y = 0.04; OF.add(k); k.add(caja(0.44, 0.018, 0.15, M.navy2, 0, 0.009, 0, 0.006)); for (let j = 0; j < 4; j++) for (let i = 0; i < 11; i++) k.add(caja(0.031, 0.01, 0.026, M.cr2, -0.19 + i * 0.038, 0.021, -0.052 + j * 0.034, 0.003)); }
const MOUSE = mesh(new THREE.SphereGeometry(1, 20, 12), M.navy2, 0.34, DESK.y + 0.008, -1.23); MOUSE.scale.set(0.036, 0.026, 0.056); OF.add(MOUSE);
const ARCH = new THREE.Group(); ARCH.visible = false; scene.add(ARCH); ARCH.add(caja(0.74, 1.16, 0.4, M.navy3, 0, 0.58, 0, 0.012)); ARCH.add(caja(0.78, 0.035, 0.44, M.cr, 0, 1.1625, 0, 0.008)); for (let i = 0; i < 3; i++) { ARCH.add(caja(0.66, 0.3, 0.012, M.edge, 0, 0.96 - i * 0.34, 0.203, 0.006)); ARCH.add(caja(0.16, 0.024, 0.02, M.cr2, 0, 1.02 - i * 0.34, 0.215, 0.005)); }
'''
open(T+'t-head.js','w').write(s)
ed(T+'t-mundo.js',[("LA CASA DE RAFA (Barcelona)","LA CASA DE RAFA (Berlín)"),
("const v27 =","const h27 = 0.165 + (bb.max.y - bb.min.y) - 0.002, x27 = (s) => s * (bb.max.x - bb.min.x) * 0.25; ge.translate(0, -bb.min.y, 0);\n  const v27 ="),
("const fx = s * 0.056;","const fx = x27(s);"),("fx, 0.316, 0)","fx, h27 + 0.006, 0)"),("f.position.set(fx, 0.326, 0)","f.position.set(fx, h27 + 0.012, 0)"),
])
ed(T+'t-tarj.js',[("const s2 = Math.sign(ox - cx), yy = cl(oy, cy - H / 2 + 90, cy + H / 2 - 90);","const s2 = Math.sign(ox - cx), mg = Math.min(90, H * 0.46), yy = cl(oy, cy - H / 2 + mg, cy + H / 2 - mg);"),
("s2 * Math.PI / 2 - Math.atan2(oy - yy, Math.abs(ox - cx - (s2 * Wg) / 2)) * s2","s2 * Math.PI / 2 - cl(Math.atan2(oy - yy, Math.abs(ox - cx - (s2 * Wg) / 2)), -0.5, 0.5) * s2")])
ed(T+'t-pant.js',[
('celT = crearCel(pantT, C.cr, CEL.H, CEL.W)','celT = crearCel(pantT, C.navy, CEL.H, CEL.W)'),
('ajustar(x, "Tío Rubén", 900, 300, w - 70); x.fillText("Tío Rubén", w / 2, 270); x.fillStyle = "#5ce611"; x.font = F(900, 150); x.fillText(hab ? "en altavoz" : "llamando", w / 2, 530);',
 '''ajustar(x, "Tío Rubén", 900, 300, w - 150); x.fillText("Tío Rubén", w / 2, 225);
  // (r1) que se lea como un celular: la foto, el estado, el botón rojo de cortar, las esquinas redondeadas y el borde oscuro
  avatar(x, AVATAR.ruben, 200, 520, 118); x.fillStyle = "#5ce611"; ajustar(x, hab ? "en altavoz" : "llamando", 900, 118, 560); x.fillText(hab ? "en altavoz" : "llamando", 620, 524);
  x.fillStyle = "#d8473a"; x.beginPath(); x.arc(1015, 520, 112, 0, 7); x.fill(); x.save(); x.translate(1015, 528); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(0, 26, 74, Math.PI * 1.13, Math.PI * 1.87); x.arc(0, 26, 40, Math.PI * 1.87, Math.PI * 1.13, true); x.closePath(); x.fill(); for (const s of [-1, 1]) { x.beginPath(); x.roundRect(s * 52 - 23, -14, 46, 38, 10); x.fill(); } x.restore();
  x.fillStyle = "#060a12"; x.beginPath(); x.rect(0, 0, w, h); x.roundRect(20, 20, w - 40, h - 40, 90); x.fill("evenodd");'''),
('t < T.p3s + 0.1 ? "e7"','t < T.abre ? "e7"'),('"abre" + Math.floor((t - T.p3s) * 14)','"abre" + Math.floor((t - T.abre) * 22)'),
('["Aceite", "10", "$ 13.500"]]','["Aceite", "10", "$ 13.500"], ["Flete", "", "sin cargo"]]'),
('const y = 438 + i * 126; tarjeta(x, 30, y, MW - 60, 116, "#ffffff"); x.fillStyle = "#0b1220"; x.font = F(900, 84);','const y = 446 + i * 97; tarjeta(x, 30, y, MW - 60, 90, "#ffffff"); x.fillStyle = "#0b1220"; x.font = F(900, 74);'),
('x.fillText(a, 70, y + 61)','x.fillText(a, 70, y + 48)'),('x.fillText(n, 590, y + 61)','x.fillText(n, 590, y + 48)'),('x.fillText(p, MW - 70, y + 61)','if (!n) x.fillStyle = "#2f7a08"; x.fillText(p, MW - 70, y + 48)'),
('x.fillRect(30, 826, MW - 60, 7);','x.fillRect(30, 842, MW - 60, 7);'),('x.fillText("Total", 70, 906)','x.fillText("Total", 70, 920)'),('"$ 41.700", MW - 70, 908)','"$ 41.700", MW - 70, 922)'),
('[T.q1i, 500, 1335]','[T.q1i, 500, 1290]'),('x.fillText("hoy 8:40", 250, 1222)','x.fillText("hoy 11:10", 250, 1222)'),
('tildeV(x, MW - 110, 922, 50); x.fillStyle = "#d9d7c9"; x.fillRect(70, 1024','{ const q = bk(sg(t, T.tilde, T.tilde + 0.2)); if (q > 0.05) tildeV(x, MW - 110, 922, 54 * q); } x.fillStyle = "#d9d7c9"; x.fillRect(70, 1024'),
('"r" + Math.min(40, Math.round((t - T.q3i) * 60))','"r" + Math.min(90, Math.round((t - T.q3i) * 60))'),
])
s=open(T+'t-pant.js').read()
i=s.index('  tarjeta(x, 30, 1226, MW - 60, 190'); j=s.index('\n',i)
s=s[:i]+'  x.fillStyle = "#16243d"; x.fillRect(0, 1312, MW, 160); x.font = F(900, 76); x.textAlign = "center"; ["Pedidos", "Precios", "Reglas"].forEach((l, i) => { x.fillStyle = i ? "#efeee5" : "#5ce611"; x.fillText(l, 220 + i * 420, 1392); }); x.fillStyle = "#5ce611"; x.fillRect(70, 1312, 300, 12); x.textAlign = "left";'+s[j:]
open(T+'t-pant.js','w').write(s)
ed(T+'t-escena.js',[
('f6: crearGlobo','r7: crearGlobo(["¿Qué [hace?]"], 84), f6: crearGlobo'),(' r19: crearGlobo(["A [nadie.]"], 104), r20: crearGlobo(["Uh. [Rafa.]"], 108),',''),
('  par("r7", ["Nadie la toca.", "¿Qué [hace?]"], 72, [1]);\n','  par("r20", ["Uh…", "[Rafa.]"], 108, [1]);\n'),
('par("f4", ["¡Tío!", "¡Te", "[acordaste!]"], 52, [1, 2]);','par("f4", ["¡Tío!", "¡Te [acordaste!]"], 48, [1]);'),
('["26 pedidos frenados", null, 78], ["$ 780.000", ROJO, 150]], 70','["26 pedidos frenados", null, 66], ["$ 780.000", ROJO, 124]], 60'),('["3 le compraron a otro", null, 78], ["$ 90.000", ROJO, 150]], 70','["3 le compraron a otro", null, 66], ["$ 90.000", ROJO, 124]], 60'),
("(z, fov = 52, mx = 0.42, my = 1.42) => [0.42, 1.5, z - 0.45,","(z, fov = 48, mx = 0.385, my = 1.36) => [0.385, 1.5, z - 0.4,"),
("0.9, 1.33, -8.6, 51]","0.9, 1.62, -8.6, 51]"),("1.08, 1.33, -8.6, 51]","1.08, 1.62, -8.6, 51]"),
("T.q1r + 0.12, T.q1r + 0.3))","T.q1r + 0.52, T.q1r + 0.68))"),
("[T.r7 - 0.06, { cejas: { alto: -0.05, ang: -0.2, asim: 0 }, boca: { sonrisa: -0.2 } }, 0.14], [T.r7 + CORTE.r7,","[T.r7 - 0.06,"),("[[T.r7 + CORTE.r7, { cabeza: { giro: -0.2","[[T.r7 + 0.3, { cabeza: { giro: -0.2"),
("[T.r19 - 0.06, { boca: { sonrisa: 0.75 }, cejas: { alto: 0.4, ang: -0.05, asim: 0.4 }, cabeza: { giro: 0.16, asiente: -0.06, ladea: 0.05 }, ojos: { x: 0.3, y: 0.1, feliz: 0.3, abiertos: 0.95 } }], [fin(\"r19\") + 0.1,","[fin(\"n19\") - 0.12, { boca: { sonrisa: 0.2, abierta: 0.22, ancho: 0.9 }, cejas: { alto: 0.5 } }, 0.12], [fin(\"n19\") + 0.06,"),
("boca: { sonrisa: 0.05, ancho: 0.85 } }, 0.24]]); }\n  else if (pa === \"Q3r\")","boca: { sonrisa: 0.0, abierta: 0, ancho: 0.8 } }, 0.2]]); }\n  else if (pa === \"Q3r\")"),
(' ["r19", 0.6],',''),
("[T.r20 + 0.55, { cabeza","[T.r20 + CORTE.r20 - 0.05, { cabeza"),
("[[T.r19 + 0.3, { cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.45 } }]]","[[fin(\"n19\") + 0.2, { cabeza: { giro: -0.62, asiente: 0.0 }, ojos: { x: -0.6, y: 0.2 } }, 0.2]]"),
("[T.f4 + 0.45, { cejas: { alto: 0.75, ang: 0.3 } }]","[T.p2 + 0.3, { cejas: { alto: 0.75, ang: 0.3 } }], [T.f4 + 0.85, N_JEFE, 0.24]"),
("Object.assign(pr, structuredClone(N_CEL), structuredClone(CONTENTO)); }","Object.assign(pr, structuredClone(N_CEL), structuredClone(CONTENTO)); estados(pr, t, [[T.f21 + 0.7, { ...N_JEFE, boca: { sonrisa: 0.75 } }, 0.24], [T.r22 + CORTE.r22, N_CEL, 0.24]]); }"),
('{ cejas: { alto: 0.55, ang: 0.1, asim: 0.6 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }); estados','{ cabeza: { giro: -0.62, asiente: 0.06, ladea: 0.02 }, ojos: { x: -0.6, y: -0.1, abiertos: 0.97, feliz: 0 }, cejas: { alto: 0.55, ang: 0.1, asim: 0.6 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }); estados'),
("manoI: [0.23, 0.33, 0.43], codoI","manoI: [0.24, 0.345, 0.44], codoI"),
])
ed(T+'t-render.js',[
("ruben.raiz.localToWorld(V3(-0.24, 0.98, 0.46))","ruben.raiz.localToWorld(V3(-0.2, 0.98, 0.46))"),("V3(-0.012, 0.182, 0.296)","V3(-0.012, 0.18, 0.268)"),
('const fijo2 = (k, x, y, ti, corte, fn, obj) => { if (t < ti + corte - 0.04) fijo(k + "a", x, y, ti, fn, obj);','const fijo2 = (k, x, y, ti, corte, fn, obj) => { if (t < ti + corte - 0.04) fijo(k + "a", 390, obj[1] + 6, ti, fn, obj);'),
('ab(() => dos("r7", ruben, T.r7, CORTE.r7, T.p2r, 0, 992, 40))','ab(() => di("r7", ruben, T.r7, T.p2r, 1, 0, 992, 1700, 40))'),
('rot("frenados", 600, T.rot1, T.rot2); rot("otro", 600, T.rot2, T.p3s);','rot("frenados", 545, T.rot1, T.p3s); rot("otro", 838, T.rot2, T.p3s);'),
('rot("todos", 300,','rot("todos", 1575,'),
('fijo("r18", 540, 1590, T.r18, T.q3b, [540, 1900]);','fijo("r18", 600, 1575, T.r18, T.q3b, [1060, 1600, "lado"]);'),
(' di("r19", ruben, T.r19, T.q3c - 0.3);',''),('T.n19, T.r19 - 0.04)','T.n19, T.q3c - 0.22)'),
('di("r20", ruben, T.r20, T.q4)','dos("r20", ruben, T.r20, CORTE.r20, T.q4)'),
("sg(t, T.q2, T.q3)), 0.03,","sg(t, T.q2, T.q3)), 0.0,"),("sg(t, T.q3i, T.q3b)), 0.0,","sg(t, T.q3i, T.q3b)), 0.035,"),
("const m = parte2 ? 0 : t >= T.p3 ? 20 : 0, h = !parte2 && t >= T.p3 ? 16 : 9;","const m = parte2 ? (t >= T.q2 ? 30 : 0) : t >= T.p3 ? 20 : 0, h = parte2 ? (t >= T.q2 ? 11 : 9) : t >= T.p3 ? 16 : 9;"),
("monitor.position.set(-0.475, 1.18, -2.0); monitor.rotation.y = 0.14; monitor.scale.setScalar(0.5); }","monitor.position.set(-0.45, 1.18, -2.02); monitor.rotation.y = 0.12; monitor.scale.setScalar(0.48); }"),
("  if (pa === \"C\") {","  ARCH.visible = pa === \"C\"; ARCH.position.set(-0.45, 0, -2.08);\n  if (pa === \"C\") {"),
])
ed('descripcion.txt',[("Barcelona","Berlín"),("pedidos, precios y facturación en un solo lugar","pedidos, precios y reglas en un solo lugar")])
s=open('fuentes.md').read()
s=s.replace('= 13:00 en Barcelona','= 13:00 en Berlín').replace('- Barcelona en invierno','- Berlín en invierno').replace('zone/spain/barcelona','zone/germany/berlin').replace('horario de verano español','horario de verano alemán').replace('pedidos, precios y facturación en un solo sistema','pedidos, precios y reglas en un solo sistema').replace('hoy 8:40','hoy 11:10')
open('fuentes.md','w').write(s)
s=open('plan.md').read()
s=s.replace('| 19b-ruben | Rubén | Algenib | A nadie. | Q3 | satisfecho, seco |\n','').replace(' · 19 · 19b · pausa',' · 19 · pausa').replace('19 y 19b; pausa de 0,4 s, Rubén congela el mate','19; pausa de 0,4 s, Rubén mira el calendario').replace('"¿Y a quién llamamos?" / "A nadie."','"¿Y a quién llamamos?" / "Uh… Rafa."').replace('Nadie la toca. ¿Qué hace? | P2','¿Qué hace? | P2').replace('Uh. Rafa.','Uh… Rafa.')
open('plan.md','w').write(s)
