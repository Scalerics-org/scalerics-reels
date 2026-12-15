s=open("assets/tres.js").read()
def R(a,b):
    global s
    assert s.count(a)>=1, a[:80]
    s=s.replace(a,b,1)
# rótulos
R('''  r2: crearRotulo([["Este año se fueron 4", "#efeee5", 62], ["con la rutina del primer día", "#efeee5", 50]], 60, ROJO),
  r3: crearRotulo([["4 × $ 1.900 =", "#efeee5", 58], ["$ 7.600 por mes", "#efeee5", 84]], 66, ROJO),''','''  r2: crearRotulo([["4 se fueron así", "#efeee5", 66], ["$ 7.600 por mes", "#efeee5", 84]], 66, ROJO),   // (r1 G1/G2) dos pasos legibles''')
R('''  q2c: crearRotulo([["Le llega", null, 58], ["[al instante]", null, 66]], 58),\n''','')
R('if (pa === "P3m") { decir("m6", mauro, { hasta: T.p3x }); rot(ROT.r1, T.rot[0], 540, 1480); }\n    if (pa === "P3x") { rot(ROT.r2, T.rot[1], 540, 1440, T.rot[2]); rot(ROT.r3, T.rot[2], 540, 1440); }','if (pa === "P3m") { decir("m6", mauro, { hasta: T.p3x }); rot(ROT.r1, T.rot[0], 540, 1470); }\n    if (pa === "P3x") { if (t < T.rot[1]) ponerGlobo(ROT.r1, 540, 1470, 1, null, 2); rot(ROT.r2, T.rot[1], 540, 1470); }')
R('    if (pa === "Q2c") rot(ROT.q2c, T.q2c + 0.3, 540, 250);\n','')
R('if (pa === "Q1i") { decir("g10", 250, { hasta: fin("g10") + 0.25 }); rot(ROT.q1, T.rotQ1, 540, 250); }','if (pa === "Q1i") rot(ROT.q1, T.rotQ1, 540, 240);')
R('if (pa === "Q2i") decir("m11", 250, { hasta: T.q2n });\n    if (pa === "Q2n") { decir("m11", mauro, { hasta: fin("m11") + 0.15 }); decir("n12", nacho); }','if (pa === "Q2") decir("m11", mauro, { hasta: T.q2i });\n    if (pa === "Q2i") decir("m11", 240, { hasta: T.q2n });\n    if (pa === "Q2n") decir("n12", nacho);\n    if (pa === "Q3") { ponerCont(t, 440, 200, true); ponerGlobo(RELOJ_V, 890, 360, ent(T.q3 + 0.05), null, 3); }')
R('if (pa === "Q2e") rot(ROT.q2, T.q2e + 0.3, 540, 250);','if (pa === "Q2e") rot(ROT.q2, T.q2e + 0.12, 540, 240);')
# contador en 0 (verde) y reloj verde
R('''function ponerCont(t, cx, cy) {
  const n = [1, 9, 23][T.cont.filter((c) => t >= c).length - 1]; if (!n) return;''','''function ponerCont(t, cx, cy, cero = false) {
  const n = cero ? 0 : [1, 9, 23][T.cont.filter((c) => t >= c).length - 1]; if (n === undefined) return;''')
R('x.fillStyle = "#e0796d"; x.textAlign = "right"; x.font = F(900, 96); x.fillText(String(n), W - 30, H / 2 + 4); }); }\n  const ti = T.cont.filter((c) => t >= c).at(-1);','x.fillStyle = n ? "#e0796d" : "#5ce611"; x.textAlign = "right"; x.font = F(900, 96); x.fillText(String(n), W - 30, H / 2 + 4); }); }\n  const ti = cero ? T.q3 + 0.05 : T.cont.filter((c) => t >= c).at(-1);')
R('// el inserto chico del cronómetro','const RELOJ_V = crearTarjeta(300, 116, (x, w, h) => { x.fillStyle = "#5ce611"; x.font = F(900, 84); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("19:35", w / 2, h / 2 + 4); }, { fondo: "#0b1220", borde: C.g });   // (r1) el mismo reloj de la parte 1, en verde\n// el inserto chico del cronómetro')
R('for (const g of [...MUDAS, ...NUMS.flat(), CONT, RELOJ_L,','for (const g of [...MUDAS, ...NUMS.flat(), CONT, RELOJ_L, RELOJ_V,')
# panel del turno
a=s.index("// Q3 · la tablet, el panel del turno"); b=s.index("// =====", a)
s=s[:a]+'''// Q3 · la tablet, el panel del turno. (r1 G4/G9) El contador "¿Qué me toca?: 0" NO es del sistema: va como rótulo aparte (CONT).
function dibujarTurno(x, W, H, { n = 23 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Turno 19:00", "23 en sala", 190);
  const fila = (Y0, et, val, ok) => { x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 7; x.beginPath(); x.roundRect(24, Y0, W - 48, 290, 30); x.fill(); x.stroke(); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = GRIS; x.font = F(800, 54); x.fillText(et, 54, Y0 + 76); x.fillStyle = "#0b1220"; x.font = F(900, 124); x.fillText(val, 54, Y0 + 194); if (ok) { const w0 = x.measureText(val).width; tilde(x, 54 + w0 + 78, Y0 + 186, 84, "#3fa60a", 20); } };
  fila(232, "Ya marcaron ejercicios", `${n} de 23`, n >= 23);
  fila(548, "Les toca cambio", "0", true);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, 864, W - 48, 190, 30); x.fill(); x.stroke(); x.fillStyle = GRIS; x.font = F(800, 54); x.textAlign = "left"; x.fillText("Al día", 54, 960); x.fillStyle = "#0b1220"; x.font = F(900, 110); x.textAlign = "right"; x.fillText("23", W - 60, 962);
  x.fillStyle = "#7a8296"; x.font = F(800, 46); x.textAlign = "left"; x.fillText("Lunes · 19:35", 40, 1140);
}

'''+s[b:]
R("e = { n: Math.round(14 + 9 * eo(sg(t, T.q3 + 0.2, T.q3 + 0.9))), filas: 3 }","e = { n: Math.round(14 + 9 * eo(sg(t, T.q3 + 0.2, T.q3 + 0.9))) }")
# panel de rutinas: 12 sesiones = 3 por semana x 4 semanas ya cumplidas
R('const CAMBIO = [["Nacho", "Rutina A · semana 4 de 4", "hizo 11 de 12"], ["Majo", "Rutina A · semana 4 de 4", "hizo 12 de 12"], ["Sole", "Rutina B · semana 4 de 4", "hizo 9 de 12"]];','const CAMBIO = [["Nacho", "Rutina A · cumplió la semana 4", "hizo 11 de 12 sesiones"], ["Majo", "Rutina A · cumplió la semana 4", "hizo 12 de 12 sesiones"], ["Sole", "Rutina B · cumplió la semana 4", "hizo 9 de 12 sesiones"]];   // (r1 G8) 3 por semana x 4 semanas, contadas hasta el viernes')
R('encApp(x, W, "Nacho", paso >= 1 ? "Rutina A → Rutina B" : "Rutina A · semana 4 de 4", 190);','encApp(x, W, "Nacho", paso >= 1 ? "Rutina A → Rutina B" : "Rutina A · cumplió la semana 4", 190);')
# insertos más grandes
R("const ESC_I = { Q1i: 0.93, Q4c: 0.93, Q2c: 0.93, Q2i: 0.95, Q2e: 0.95, Q3: 0.95 }, CY_I = 1056;","const ESC_I = { Q1i: 0.98, Q4c: 0.98, Q2c: 0.98, Q2i: 1.0, Q2e: 1.0, Q3: 0.92 }, CY_I = { Q1i: 1050, Q4c: 1000, Q2c: 1000, Q2i: 1046, Q2e: 1046, Q3: 1085 };   // (r1) más grandes: sin franja lisa abajo")
R("crearCelInserto(IW, IH, 540, 960 + (CY_I - 960) / ESC_I[k], marcoR, opc)","crearCelInserto(IW, IH, 540, 960 + (CY_I[k] - 960) / ESC_I[k], marcoR, opc)")
# dedo de la ficha: debajo de la tilde, sin taparla
R("py = lerp(ay, by, salto) + 34 - 10 * Math.abs(Math.sin(k * Math.PI));","py = lerp(ay, by, salto) + 62 - 10 * Math.abs(Math.sin(k * Math.PI));")
# tres nombres, la mano por el costado
R('const NOMBRES = ["Gabriel", "Gimena", "Gonzalo", "Gustavo"];','const NOMBRES = ["Gabriel", "Gimena", "Gustavo"];')
R('.add(V3(-0.085, FICHA_D.h / 2 + 0.025 + (pa === "P2b"','.add(V3(-0.108, 0.01 + (pa === "P2b"')
# P2b: burbujas en casilleros fijos
R("COLA_QUIEN.forEach((q, k) => muda(MUDAS[k], RELLENO[q], T.p2b + 0.08 + k * 0.17, k % 2 ? 100 : -180, -k * 26));","COLA_QUIEN.forEach((q, k) => { const ti = T.p2b + 0.08 + k * 0.17; if (t < ti) return; const [hx, hy] = coronillaPx(RELLENO[q]), [cx, cy] = SLOT_M[k]; ponerGlobo(MUDAS[k], cx, cy, ent(ti) * 0.9, [hx, hy + 4], 0); });   // (r1) cada burbuja en su casillero: no se enciman")
R("const GUIAS = [crearGuia(), crearGuia()];","const GUIAS = [crearGuia(), crearGuia()];\nconst SLOT_M = [[250, 640], [800, 590], [235, 790], [835, 735], [262, 940]];")
# P1
R("const CAM0 = [-0.2, 1.25, 2.25, -0.25, 1.12, -1.3, 50];","const CAM0 = [-0.1, 1.25, 2.6, -0.15, 1.1, -1.3, 50];   // (r1) más abierto: la plancha de Nacho entera, de costado")
R("const cx = hx + 250, cy = hy + 150; ponerCrono(t, q, cx, cy); ponerGuia(GUIAS[0], cx - 120, cy - 50, hx + 30, hy + 20, 1);","const cx = hx + 250, cy = hy - 30; ponerCrono(t, q, cx, cy); ponerGuia(GUIAS[0], cx - 150, cy + 20, hx + 30, hy + 10, 1);")
# P4s
R('P("P4s", T.p4s, [[T.p4s, ...CAM_SQ], [P1, ...mv(CAM_SQ, [0, 0, -0.15], -1)]]);','P("P4s", T.p4s, [[T.p4s, -0.02, 1.25, 2.75, -0.02, 0.98, -2.0, 50], [P1, -0.02, 1.25, 2.55, -0.02, 0.98, -2.0, 49]]);   // (r1) más abierto: los dos que copian, enteros')
R('if (pa === "P4s") { if (i === 0) return [-1.22, -2.7, 0.05, "sigue", 0]; if (i === 1) return [1.15, -2.7, -0.05, "sigue", 1]; }','if (pa === "P4s") { if (i === 0) return [-1.02, -2.75, 0.05, "sigue", 0]; if (i === 1) return [0.96, -2.75, -0.05, "sigue", 1]; }')
R('if (pa === "P4s") { const p = poseEn(t, [[0, { x: -0.04, z: -3.15, giro: 0.0,','if (pa === "P4s") { const p = poseEn(t, [[0, { x: -0.03, z: -3.5, giro: 0.0,')
# tablet: el dorso con funda verde; Q2 desde atrás (se ve la pantalla prendida)
R("const TABLET = crearTablet(tabT, 0.21, 0.29, 0.38); TABLET.scale.setScalar(1.15); scene.add(TABLET);","const TABLET = crearTablet(tabT, 0.21, 0.29, 0.38); TABLET.scale.setScalar(1.15); scene.add(TABLET);\n// (r1) la funda verde con el disco crema: de atrás ya no es una placa oscura\n{ const pv = TABLET.userData.pivote; pv.add(caja(0.214, 0.294, 0.006, M.g, 0, 0.145, -0.0075, 0.014)); pv.add(mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.003, 28).rotateX(Math.PI / 2), M.cr, 0, 0.17, -0.0112)); pv.add(caja(0.12, 0.014, 0.003, M.navy3, 0, 0.09, -0.0112, 0.004)); }")
R('P("Q2", T.q2, [[T.q2, 1.1, 2.0, -1.7, 1.5, 1.02, -4.3, 40], [T.q2i, 1.12, 1.98, -1.85, 1.5, 1.02, -4.3, 39]]);','P("Q2", T.q2, [[T.q2, TAB.x + 0.3, 2.55, -6.6, TAB.x - 0.1, 0.98, -3.5, 46], [T.q2i, TAB.x + 0.28, 2.5, -6.4, TAB.x - 0.1, 0.98, -3.5, 45]]);   // (r1) por encima del hombro, desde afuera de la pared: la pantalla prendida, la caja con BANDAS y la sala tranquila')
R('EST.visible = RELOJ.visible = pa !== "P2b" && pa !== "C";','EST.visible = RELOJ.visible = pa !== "P2b" && pa !== "C" && pa !== "Q2";')
R("const TAB2 = new THREE.Group(); scene.add(TAB2);\n{ TAB2.add(caja(0.23, 0.31, 0.014, mat(0x0b1220, 0.35), 0, 0, 0, 0.012));","const TAB2 = new THREE.Group(); scene.add(TAB2);\n{ TAB2.add(caja(0.23, 0.31, 0.014, M.g, 0, 0, 0, 0.012));")
R('TAB2.visible = bajoBrazo; if (bajoBrazo) { enManoDe(TAB2, mauro, "I", V3(0, 0.12, 0)); TAB2.rotation.set(0, mauro.raiz.rotation.y + Math.PI / 2, 0.12); }','TAB2.visible = bajoBrazo; if (bajoBrazo) { mauro.raiz.updateMatrixWorld(true); TAB2.position.copy(mauro.cuerpo.localToWorld(V3(0.268, 0.2, 0.03))); TAB2.quaternion.copy(mauro.cuerpo.getWorldQuaternion(new THREE.Quaternion())); TAB2.rotateY(Math.PI / 2); TAB2.rotateX(-0.06); TAB2.rotateZ(Math.PI / 2 + 0.18); }   // (r1) bajo el brazo izquierdo, apaisada, la pantalla para afuera')
R("manoD: COSTADO_D, manoI: [0.27, 0.16, 0.08], codoI: [1, -0.3, -0.4] }],","manoD: COSTADO_D, manoI: [0.3, 0.08, 0.16], codoI: [1, 0.2, -0.6] }],")
# portada
R('    p.t = t; return p;\n  }\n  if (t >= T.p3 && t < T.p4) {\n    // P3: detrás del mostrador','    if (VER === "portada") { p.inclina = 0.14; p.z -= 0.06; p.cabeza = { giro: -0.1, asiente: 0.3, ladea: 0.04 }; p.cejas = { alto: 0.5, ang: 0.6, asim: 0.2 }; p.boca = { sonrisa: -0.25, abierta: 0.06, ancho: 0.9 }; manoA(mauro, p, w.clone().add(V3(0, -0.02, 0)), 1, "D"); }\n    p.t = t; return p;\n  }\n  if (t >= T.p3 && t < T.p4) {\n    // P3: detrás del mostrador')
R('function poseGraciela(t, pa) {\n','function poseGraciela(t, pa) {\n  if (VER === "portada") { const p = poseEn(t, [[0, { x: BOX.x - 0.72, z: BOX.z + 0.5, giro: 1.0, ...aC(0.25, 0.0, 0.05), ...CARA.neutra, cejas: { alto: 0.6, ang: 0.3, asim: 0.3 }, boca: { sonrisa: 0.25, abierta: 0.25, ancho: 0.9 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.34, 0.62, 0.3], codoI: [0.9, -0.5, -0.1], dedoI: 1 }]]); p.t = t; return p; }\n')
R("const CAM_PORTADA = [BOX.x - 0.02, Y + 0.42, BOX.z + 2.0, BOX.x + 0.03, Y + 0.0, BOX.z - 0.2, 34];","const CAM_PORTADA = [BOX.x - 0.3, Y + 0.6, BOX.z + 2.9, BOX.x - 0.25, Y - 0.2, BOX.z, 44];")
R('if (!bandas) { x.font = MARC(ancho < 600 ? 168 : 210);','if (!bandas) { x.font = MARC(ancho < 600 ? 150 : 200);')
open("assets/tres.js","w").write(s)
g=open("gen.mjs").read()
a='  ["s05-chip", T.q3, T.q3s, "19:35.", "verde", 96],\n'; assert a in g; g=g.replace(a,'')
open("gen.mjs","w").write(g)
