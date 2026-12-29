def ed(f,R):
    s=open(f).read()
    for a,b in R:
        if a not in s: print('NO',f,a[:90])
        s=s.replace(a,b)
    open(f,'w').write(s)
ed('assets/personajes.js',[
 ("  function ponerBrazo(b, objetivo, polo, dedo) {","  let LK = 1;   // (vete-cuanto-pesa r1) pose.largo: brazos un poco más largos para sostener algo adelante\n  function ponerBrazo(b, objetivo, polo, dedo) {\n    const L1 = 0.285 * LK, L2 = 0.275 * LK;"),
 ("    // brazos\n    ponerBrazo(brazos[0]","    // brazos\n    LK = pose.largo ?? 1;\n    ponerBrazo(brazos[0]")])
ed('gen.mjs',[
 ("T.g9b = r2(T.g9 + 0.8)","T.g9b = r2(T.g9 + 0.8); T.g9c = r2(T.g9 + 1.37)"),
 ("T.b10 = r2(T.i1b + LEN.i1 + 0.22)","T.b10 = r2(T.i1b + LEN.i1 + 0.15)"),("T.p4i = r2(T.cu3[2] + 0.68)","T.p4i = r2(T.cu3[2] + 0.62)"),("const P1 = r2(T.p4i + 0.62)","const P1 = r2(T.p4i + 0.56)"),
 ("// Q1 la misma escena con la tablet","// Q1 la misma escena con la tablet, directo en \"Ochenta.\" (r1: sin repetir la pregunta)"),
 ("T.i1c = r2(P2 + 0.12); T.g2b = r2(T.i1c + LEN.i1 + 0.16);","T.g2b = r2(P2 + 0.34);"),("T.seg = r2(T.q1t + 0.5)","T.seg = r2(T.q1t + 0.4)"),("T.q1t + 1.52","T.q1t + 1.58"),("T.guarda = r2(T.q1u + 0.3)","T.guarda = r2(T.q1u + 0.24)"),
 ("T.i14 = r2(T.g13 + LEN.g13 + 0.1)","T.i14 = r2(T.g13 + LEN.g13 + 0.36)"),
 ("T.b15 = r2(T.q2f + 0.75); T.q2c = r2(T.b15 + 0.98); T.rq2 = r2(T.q2c + 0.42)","T.b15 = r2(T.q2f + 1.2); T.q2c = r2(T.b15 + 1.02); T.rq2 = r2(T.q2c + 0.42)"),
 ("T.q3 = r2(T.rq2 + 1.4); T.toca = r2(T.q3 + 1.75)","T.q3 = r2(T.rq2 + 1.32); T.toca = r2(T.q3 + 2.42)"),("T.q3 + 2.42); T.w16","T.q3 + 2.98); T.w16"),
 ("T.i1d = r2(T.w16 + LEN.w16 + 0.12)","T.i1d = r2(T.w16 + LEN.w16 + 0.26)"),("T.cu5 = r2(T.q4f + 0.3); T.rq4 = r2(T.cu5 + 0.4)","T.cu5 = r2(T.q4f + 0.72); T.rq4 = r2(T.cu5 + 0.28)"),("T.c = r2(T.rq4 + 1.05)","T.c = r2(T.rq4 + 0.98)"),
 ("dur: r2(T.pau - P2), fi: 0.4, fin: 0.03, techo: -30 });","dur: r2(T.i12 + LEN.i12 + 0.02 - P2), fi: 0.4, fin: 0.03, techo: -30 });   // (r1) corte seco en la mirada de Q1g, como en P1\ns(\"bgm/pizzicato.wav\", T.q1u, 0, { loop: true, desde: 1.0, dur: r2(T.pau - T.q1u), fi: 0.05, fin: 0.03, techo: -30 });"),
 ('tela(P2 + 0.5, -41); voz("i1", T.i1c);','tela(P2 + 0.2, -41);'),("ding(T.guarda + 0.02, -32)","ding(T.guarda + 0.02, -35)"),
 ("tela(T.i14 + LEN.i14 + 0.02, -39);",'s("sfx/bsb-suspiro.wav", T.i14 + LEN.i14 - 0.02, 6, { techo: -33, libre: true, desde: 0.0, dur: 0.75, fin: 0.25, pico: -8 });'),
 ("pop(a, i === 2 ? -36 : -39)","pop(a, i === 2 ? -38 : -41)")])
ed('partes/src/t-ui.js',[
 ("  if (!(e.seg > 0)) panel(x, 30, 888, W - 60, 352, \"#dfdccd\", \"#c9c6b6\", 6, 60);\n",""),("  if (!(e.ok > 0)) panel(x, 30, 1034, W - 60, 212, \"#dfdccd\", \"#c9c6b6\", 6, 60);\n",""),
 ('cabGrande(x, W, "Veterinaria Inés", AV_VET); x.fillStyle = BG_CHAT','cabGrande(x, W, "Veterinaria Inés", AV_VET, "WhatsApp automático"); x.fillStyle = BG_CHAT'),
 ('g9b: crearGlobo(["Ah… [Quince.]"], 100)','g9b: crearGlobo(["Ah…"], 110), g9c: crearGlobo(["Ah… [Quince.]"], 100)'),
 ('["Nadie anotó el peso.", 76, 78, "#efeee5"], ["Este mes: 6 cajas abiertas,", 62, 182, ROJO_T], ["sin usar", 62, 256, ROJO_T]','["El peso quedó en la planilla.", 58, 78, "#efeee5"], ["6 cajas devueltas", 74, 182, ROJO_T], ["este mes", 60, 256, ROJO_T]'),
 ('[["Simón · 38,0 kg", "#efeee5", 80], ["Guardado hoy ✓", "#5ce611", 72]]','[["Simón · 38,0 kg", "#efeee5", 80], ["Su caja: 25 a 40 kg ✓", "#5ce611", 66]]')])
s=open('partes/src/t-ui.js').read()
a=s.index("  let y = 324;"); b=s.index("  if (!e.ok) boton(x, 40, 1072")
s=s[:a]+'''  let y = 346; const r = (t, px, peso, col = NAV) => { texI(x, t, 64, y, px, col, W - 150, peso); };
  r("Hola, Walter.", 92, 800); y += 136; r("El peso de Simón", 84, 700); y += 118; r("es", 84, 700); x.fillStyle = AMB; x.beginPath(); x.roundRect(168, y - 62, W - 248, 124, 24); x.fill(); texI(x, "de hace 14 meses.", 186, y, 84, NAV, W - 286, 900); y += 160; r("¿Pasás por la", 92, 900); y += 112; r("balanza?", 92, 900);
'''+s[b:]
open('partes/src/t-ui.js','w').write(s)
ed('partes/src/t-pers.js',[("PJ(ELENCO.walter, { cuello: null })","PJ(ELENCO.walter, { cuello: null, corbata: null })"),("const COCO_K = 0.66;","const COCO_K = 0.63;"),
 ("simon.collar.children[0].scale.set(1.16, 1.16, 1.25);   // el collar por fuera del cuello crema","simon.collar.children[0].scale.set(1.0, 1.17, 1.25); simon.collar.children[0].position.z = 0.012;   // el collar pegado al cuello"),
 ("{ const pts = [V3(-0.05, 0.31, 0.19)","const ESTET = new THREE.Group(); ines.cuerpo.add(ESTET);\n{ const pts = [V3(-0.05, 0.31, 0.19)"),("  ines.cuerpo.add(mesh(new THREE.TubeGeometry","  ESTET.add(mesh(new THREE.TubeGeometry"),("ines.cuerpo.add(c); }","ESTET.add(c); }")])
s=open('partes/src/t-pers.js').read(); s+='''// ---- (r1) MANOS ABIERTAS: la palma apoyada en una superficie y los dedos que doblan por el borde. Eje +y = los dedos, -z = hacia lo que toca ----
function crearManoAb(piel, manga = null) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.112, 0.105, 0.05, 0.023, 4), m, 0, 0, 0.026)); g.userData.dedos = [];
  for (let i = 0; i < 4; i++) { const x = -0.041 + i * 0.0273, piv = new THREE.Group(); piv.position.set(x, 0.045, 0.02); g.add(piv); const l = [0.03, 0.036, 0.034, 0.024][i]; piv.add(mesh(new THREE.CapsuleGeometry(0.0155, l, 5, 12), m, 0, l / 2, 0)); const p2 = new THREE.Group(); p2.position.y = l + 0.002; piv.add(p2); p2.add(mesh(new THREE.CapsuleGeometry(0.0148, 0.03, 5, 12), m, 0, 0.016, 0)); g.userData.dedos.push([piv, p2]); if (i) g.add(caja(0.003, 0.03, 0.005, som, x - 0.0137, 0.032, 0.05, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0175, 0.045, 5, 12), m, 0.066, 0.0, 0.016); p.rotation.z = -0.7; g.add(p); g.userData.pulgar = p;
  g.userData.dobla = (a, b) => { for (const [q, r] of g.userData.dedos) { q.rotation.x = -a; r.rotation.x = -b; } };
  scene.add(g); sombras(g); g.visible = false; return g;
}
const MAB = { gerardoI: crearManoAb(gerardo.cfg.piel), gerardoD: crearManoAb(gerardo.cfg.piel), brunoI: crearManoAb(bruno.cfg.piel), brunoD: crearManoAb(bruno.cfg.piel) };
MAB.gerardoI.scale.x = MAB.brunoI.scale.x = -1;
// la mano `lado` de `per` apoyada en el punto w del mundo: f = para dónde van los dedos, n = hacia adentro de lo que toca (mundo). Devuelve la muñeca
const _mx = new THREE.Vector3(), _my = new THREE.Vector3(), _mz = new THREE.Vector3(), _mm = new THREE.Matrix4();
function apoyarMano(per, quien, lado, w, f, n, dobla = [0.7, 0.8], e = 1.08) {
  const g = MAB[quien + lado]; g.visible = true; per.brazos[lado === "I" ? 0 : 1].mano.visible = false; _my.copy(f).normalize(); _mz.copy(n).negate(); _mz.addScaledVector(_my, -_mz.dot(_my)).normalize(); _mx.crossVectors(_my, _mz);
  g.position.copy(w); g.quaternion.setFromRotationMatrix(_mm.makeBasis(_mx, _my, _mz)); g.scale.set(lado === "I" ? -e : e, e, e); g.userData.dobla(...dobla); return w.clone().addScaledVector(_my, -0.055).addScaledVector(_mz, 0.026);
}
'''
s=s.replace('const COCO_K','const COCO_K',1); open('partes/src/t-pers.js','w').write(s)
s=open('partes/src/t-poses.js').read()
a=s.index("// ---- COCO A UPA"); b=s.index("const parpa = ")
s=s[:a]+'''// ---- (r1) COCO A UPA: sentado sobre el antebrazo derecho, que pasa horizontal por debajo de la cola; la mano izquierda abierta al costado del pecho.
// Todo en el espacio del cuerpo, por persona: `o` dónde se sienta, `m` la mano de abajo, `c` la del costado ----
const UPA = { gerardo: { o: [0.075, 0.075, 0.4], m: [0.15, 0.03, 0.43], c: [0.19, 0.25, 0.43] }, bruno: { o: [0.075, 0.075, 0.365], m: [0.15, 0.03, 0.395], c: [0.19, 0.25, 0.395] } };
if (window.__UPA) for (const k in UPA) Object.assign(UPA[k], window.__UPA);
const conCoco = () => ({ largo: 1.3, manoD: [0.09, 0.0, 0.4], codoD: [-0.7, -1, -0.1], manoI: [0.26, 0.2, 0.36], codoI: [1, -0.6, -0.2] });
function cocoAUpa(per, n, pose, dp) {   // después de per.poner(pose): el perro sigue al torso (respira con él) y las manos quedan apoyadas en él
  per.raiz.updateMatrixWorld(true); const U = UPA[n], lw = (v) => per.cuerpo.localToWorld(V3(...v)), dw = (x, y, z) => V3(x, y, z).applyQuaternion(per.cuerpo.getWorldQuaternion(new THREE.Quaternion())), c = lw(U.o);
  ponerPerro(coco, { x: c.x, y: c.y, z: c.z, giro: pose.giro + 0.04 + (dp.meneo || 0), sentado: 1, cola: 0, colaAlta: 0.05, orejas: 0.75, cejas: 0.2, jadeo: 0, ojos: { x: 0, y: 0, abiertos: 1 }, cabeza: { giro: 0, asiente: 0, ladea: 0 }, ...dp });
  coco.raiz.rotation.order = "YXZ"; coco.raiz.rotation.x = -0.24; coco.raiz.updateMatrixWorld(true);
  const w1 = apoyarMano(per, n, "D", lw(U.m), dw(1, 0.06, 0.25), dw(0, 1, 0), [0.35, 0.75]), w2 = apoyarMano(per, n, "I", lw(U.c), dw(-0.35, 0.25, 1), dw(-1, 0, -0.1), [0.75, 0.85]);
  const a = per.cuerpo.worldToLocal(w1), b = per.cuerpo.worldToLocal(w2); per.poner({ ...pose, manoD: a.toArray(), manoI: b.toArray() });
}
'''+s[b:]
s=s.replace('conCoco("gerardo")','conCoco()').replace('conCoco("bruno")','conCoco()')
R=[("p.pataA = [-0.26, 0.68, 0.26]","p.pataA = [-0.2, 0.42, 0.34]"),
 ("abiertos: pa === \"P1g\" ? parpa(t, T.calla + 0.8) : 1 }","abiertos: 1 }"),
 ('["i1", T.i1c], ',''),
 ('manoI: [-0.1, 0.22, 0.34], codoI: [1, -0.5, 0.1], manoD: [0.1, 0.16, 0.38], codoD: [-1, -0.5, 0.1]','...BRAZOS.costado'),
 ("conCaja = { manoI: [0.19, 0.2, 0.36], codoI: [1, -0.6, 0], manoD: [-0.19, 0.2, 0.36], codoD: [-1, -0.6, 0] }","conCaja = { ...BRAZOS.costado }"),
 ("{ x: KB + 0.5, z: 0.3, giro: -0.62, inclina: 0.14,","{ x: KB + 0.44, z: 0.3, giro: -0.5, inclina: 0.26, largo: 1.45,"),
 ("[r2(T.rq2), { ...aC(-0.15, 0.0), ...BUENA }, 0.25]","[r2(T.rq2), { ...aC(-0.15, 0.0), ...BUENA }, 0.25]"),
 ('{ ...GM, z: -0.1, giro: 0.7,','{ ...GM, z: -0.1, giro: 0.7, largo: 1.3,'),('{ ...BM, z: -0.1, giro: -0.7,','{ ...BM, z: -0.1, giro: -0.7, largo: 1.3,'),
 ("{ ...BQ, ...BRAZOS.costado, ...aC(0.55, 0.0), ...PERDIDO }","{ ...BQ, giro: 0.4, ...BRAZOS.costado, ...aC(0.2, 0.0), ...PERDIDO, boca: { sonrisa: 0, abierta: 0, ancho: 0.8 } }"),
 ("{ ...aC(0.35, 0.02), ...PERDIDO, cejas: { alto: 0.9, ang: 0.2 } }","{ ...aC(0.28, 0.02), cejas: { alto: 0.9, ang: 0.2 } }"),
 ("[r2(T.g9b + 0.42)","[r2(T.g9c - 0.08)"),
]
for x,y in R:
    if x not in s: print('NO pose',x[:70])
    s=s.replace(x,y)
# asentir: dos cabeceos con el 47
a=s.index("  else p = poseEn(t, [[0, { ...base, ...SEGURO, ...A_INES }], [r2(T.q4f"); b=s.index("  p.t = t; p.respira = 1; hablarVoz(\"walter\"")
s=s[:a]+'''  else { p = poseEn(t, [[0, { ...base, ...SEGURO, ...aC(0.1, 0.06), ...mira(0.1, -0.5) }], [r2(T.rq4 + 0.1), { ...aC(0.36, 0.02), ...BUENA }, 0.25]]); const u = sg(t, T.q4f + 0.08, T.q4f + 0.68); if (u < 1) p.cabeza.asiente += 0.34 * Math.sin(u * Math.PI * 2) ** 2; }   // (r1) dos cabeceos con el 47; recién después cambia
'''+s[b:]
open('partes/src/t-poses.js','w').write(s)
s=open('partes/src/t-render.js').read()
R=[("  if (pa === \"P2c\") { const e = empuja(t);  ","")]
s=s.replace('if (pa === "P2c") { const e = empuja(t); manoA(bruno, pb, "D", V3(e.x + 0.2, e.y + 0.33, e.z - 0.03), 1, [-0.4, -0.2, -0.9]); } bruno.poner(pb);',
 'if (pa === "P2c") { const e = empuja(t); manoA(bruno, pb, "D", apoyarMano(bruno, "bruno", "D", V3(e.x + 0.07, e.y + CJ.h + 0.008, e.z - 0.02), V3(-0.12, 0, 1), V3(0, -1, 0), [0.45, 1.05], 1.25), 1, [-0.8, 0.5, 0.1]); } bruno.poner(pb);')
a=s.index('if (pa === "Q2c") manoA(bruno, pb'); b=s.index("  if (walter.raiz.visible) {")
s=s[:a]+'''if (pa === "Q2c") { const k = daCaja(t); manoA(bruno, pb, "D", apoyarMano(bruno, "bruno", "D", k.clone().add(V3(CJ.w / 2 + 0.004, 0.2, 0.0)), V3(0, 0.12, 1), V3(-1, 0, 0), [0.35, 1.1], 1.15), 1, [-0.3, -1, -0.3]); bruno.poner(pb); const u = sg(t, T.q2c + 0.16, T.q2c + 0.46); if (u > 0) { const w = apoyarMano(gerardo, "gerardo", "I", k.clone().add(V3(-CJ.w / 2 - 0.004 - 0.12 * (1 - eio(u)), 0.16 - 0.1 * (1 - eio(u)), 0.0)), V3(0, 0.12, 1), V3(1, 0, 0), [0.35 * u, 1.1 * u], 1.15); manoA(gerardo, pg, "I", w, 1, [0.3, -1, -0.3]); gerardo.poner(pg); } } }
'''+s[b:]
for x,y in [("  let pg = null, pb = null;","  for (const k in MAB) MAB[k].visible = false; for (const q of [gerardo, bruno]) for (const z of q.brazos) z.mano.visible = true;\n  ESTET.visible = pa !== \"Q1m\";\n  let pg = null, pb = null;"),
 ('  if (esta("Q4", "Q4g", "Q4f")) { const c = CAJ[0]; c.visible = true; entreManos(c, gerardo, [0, -0.13, 0.05]); c.scale.setScalar(0.88); }\n',''),
 ("lerp(CAJZ, CAJZ + 0.19, u)","lerp(CAJZ, CAJZ + 0.17, u)"),
 ("else habla(GL.g9b, gerardo, T.g9b);","else if (t < T.g9c) habla(GL.g9b, gerardo, T.g9b); else habla(GL.g9c, gerardo, T.g9c);"),
 ("habla(GL.i1, ines, T.i1b);","habla(GL.i1, ines, T.i1b, 0, -70);"),
 ('if (t < T.g2b) habla(GL.i1, ines, T.i1c); else habla(GL.g2, gerardo, T.g2b);','habla(GL.g2, gerardo, T.g2b);'),
 ('  if (pa === "Q2f") { if (t >= T.b15) ponerGlobo(GL.b15, X, 1690, ent(T.b15), null, 2); }\n',''),
 ("habla(GL.b15, bruno, T.b15); if","habla(GL.b15, bruno, T.q2c - 0.02); if"),
 ('[["Cajas abiertas este mes:", 62, 50, "#efeee5"], [n ? "6      0" : "6", 160, 158, "#5ce611"]], n, n ? flecha : null)','[["Cajas devueltas este mes:", 62, 50, "#efeee5"], [n ? "6      0" : "6", 160, 158, "#5ce611"]], n, n ? (x, W) => { flecha(x, W); okCirc(x, W / 2 + 270, 156, 52); } : null)'),
 ('  if (pa === "Q3") {',''),
 ("SOMB.scale.set(0.62, 0.5, 1); }","SOMB.scale.set(0.62, 0.5, 1); SOMB2.visible = bal && gerardo.raiz.visible && !upa && pa !== \"Q4g\"; SOMB2.position.set(OT.x, 0.004, OT.z + 0.03); SOMB2.scale.set(0.7, 0.55, 1); SOMB3.visible = bal && ines.raiz.visible; SOMB3.position.set(ines.raiz.position.x, 0.004, ines.raiz.position.z + 0.03); SOMB3.scale.set(0.6, 0.5, 1); }"),
 ("  for (const p of TODOS) if (p.ojoLejano","  DEDO.visible = false; if (pa === \"Q3\" && t > T.toca - 0.45 && t < T.toca + 0.4) ponerDedo(560, 1530, eio(sg(t, T.toca - 0.4, T.toca - 0.06)) * (1 - eio(sg(t, T.toca + 0.1, T.toca + 0.38))));\n  for (const p of TODOS) if (p.ojoLejano")]:
    if x not in s and '  if (pa === "Q3") {'!=x: print('NO render',x[:80])
    s=s.replace(x,y)
# dedo
mano=open('../dist-una-caja/partes/src/06-poses.js').read(); a=mano.index("function crearManoToque"); b=mano.index("// ---- puño cerrado SOBRE")
dedo=mano[a:b]+'''// el dedo de Walter sobre la pantalla (capa 1, con su luz; de dist-una-caja)
const DEDO = crearManoToque(ELENCO.walter.piel); DEDO.add(mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.9, 20), mat(ELENCO.walter.campera.color, 0.7), 0.0, -0.47, -0.004)); DEDO.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 20), mat(0xb4b2a3, 0.7), 0, -0.03, -0.004)); camera.add(DEDO); DEDO.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; o.renderOrder = 50; } });
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.0), d = new THREE.DirectionalLight(0xfff6ea, 1.2); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
function ponerDedo(px, py, s) { DEDO.visible = s > 0.01; if (!DEDO.visible) return; const z = 0.8, k = halfK() * z; DEDO.rotation.set(-0.25, 0, 0.42); DEDO.updateMatrix(); const pt = DEDO.userData.punta.clone().applyEuler(DEDO.rotation); DEDO.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
'''
s=s.replace("const _qi = new THREE.Quaternion();",dedo+"const SOMB2 = mancha(0.8), SOMB3 = mancha(0.7);\nconst _qi = new THREE.Quaternion();",1)
open('partes/src/t-render.js','w').write(s)
ed('partes/src/t-cam.js',[("const IN = { x: 0.76, z: -0.36","const IN = { x: 0.72, z: -0.38"),("[0.08, 1.5, 4.5, 0.07, 1.4, 0, 40]","[0.085, 1.5, 4.62, 0.075, 1.4, 0, 40]")])
ed('partes/src/t-render.js',[("  if (LIMPIO) ines","  if (LIMPIO) ines")])
