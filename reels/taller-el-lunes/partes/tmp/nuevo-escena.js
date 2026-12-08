// ================= PANTALLAS =================
const tick = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); };
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 50, w - 70); x.fillText(b, 36, alto * 0.76); } };
// ---- la tablet (Q2): "Turnos de la semana" con cupo; cinco columnas que se llenan parejas ----
let claveTab = "";
const SEMANA = [["LUN", 6], ["MAR", 6], ["MIÉ", 6], ["JUE", 5], ["VIE", 6]];
function dibujarSemana(t) {
  const n = Math.round(cl((t - T.llena) / 0.8) * 30);   // cuántas celdas ya se pintaron (de a una, columna por columna)
  const clave = `s|${n}`; if (clave === claveTab) return; claveTab = clave;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 200, "Turnos de la semana", "Cupo: 2 autos por franja");
  x.fillStyle = "#1f3254"; x.font = F(700, 44); x.textAlign = "center"; x.textBaseline = "middle";
  const fr = ["8:00", "10:30", "14:00"];
  fr.forEach((f, i) => { x.textAlign = "left"; x.fillText(f, 22, 330 + i * 230 + 100); });
  let pint = 0;
  SEMANA.forEach(([d, v], c) => {
    const cx = 190 + c * 140;
    x.fillStyle = "#0b1220"; x.font = F(900, 50); x.textAlign = "center"; x.fillText(d, cx + 55, 262);
    for (let r = 0; r < 6; r++) {
      const y = 320 + r * 115, lleno = r < v && pint++ < n;
      x.fillStyle = lleno ? "#5ce611" : "#ffffff"; rr(x, cx, y, 110, 100, 18);
      x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(cx, y, 110, 100, 18); x.stroke();
      if (r % 2 === 1 && r < 5) { x.fillStyle = "#16243d"; x.fillRect(cx - 6, y + 107, 122, 3); }
    }
    x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText(`${v}/6`, cx + 55, 1045);
  });
  x.fillStyle = n >= 29 ? "#5ce611" : "#16243d"; x.fillRect(0, 1110, w, 170);
  x.fillStyle = n >= 29 ? "#0b1220" : "#efeee5"; x.font = F(900, 70); x.textAlign = "center"; x.fillText("Lunes 6 · Viernes 6", w / 2, 1196);
  x.textAlign = "left";
  pantTabT.needsUpdate = true;
}
// ---- el celular de Daniel · el link de turnos (Q3p) y el recordatorio (Q4) ----
let claveD = "";
function dibujarLink(t) {
  const tocado = t >= T.tap1 - 0.08 ? 1 : 0, listo = t >= T.reserva ? 1 : 0;
  const clave = `l|${tocado}|${listo}`; if (clave === claveD) return; claveD = clave;
  const { x } = pantD.userData, w = 600, h = 1215;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 190, "Mecánica Óscar", "Elegí tu turno");
  x.textBaseline = "middle";
  const fila = (y, dia, estado, verde = false) => {
    x.fillStyle = "#ffffff"; rr(x, 20, y, w - 40, 118, 24);
    x.fillStyle = "#0b1220"; x.font = F(900, 54); x.textAlign = "left"; x.fillText(dia, 44, y + 60);
    x.font = F(800, 40); const tw = x.measureText(estado).width + 44;
    x.fillStyle = verde ? "#5ce611" : "#c8c6b8"; rr(x, w - 40 - tw, y + 28, tw, 62, 31);
    x.fillStyle = verde ? "#0b1220" : "#5d6b80"; x.fillText(estado, w - 40 - tw + 22, y + 60);
  };
  fila(220, "Lunes", "Completo"); fila(352, "Martes", "Completo"); fila(484, "Miércoles", "Completo");
  // el jueves abierto: las tres franjas
  x.fillStyle = "#ffffff"; rr(x, 20, 616, w - 40, 400, 24);
  x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Jueves", 44, 676);
  const franja = (y, hora, estado, libre) => {
    const sel = libre && tocado;
    x.fillStyle = sel ? "#3fa60a" : libre ? "#5ce611" : "#e4e2d6"; rr(x, 40, y, w - 80, 92, 22);
    x.fillStyle = libre ? "#0b1220" : "#7d8898"; x.font = F(900, 50); x.fillText(hora, 66, y + 47);
    x.font = F(800, 40); x.textAlign = "right"; x.fillText(estado, w - 66, y + 47); x.textAlign = "left";
  };
  franja(722, "8:00", "Completo", false); franja(824, "10:30", "1 lugar", true); franja(926, "14:00", "Completo", false);
  if (listo) {
    x.fillStyle = "#16243d"; rr(x, 20, 760, w - 40, 420, 30);
    x.fillStyle = "#5ce611"; x.font = F(900, 62); x.textAlign = "left"; x.fillText("Turno reservado", 50, 840);
    tick(x, 50 + x.measureText("Turno reservado").width + 20 + 32, 840, 32);
    x.fillStyle = "#efeee5"; x.font = F(900, 64); x.fillText("Jueves 10:30", 50, 950);
    x.font = F(800, 46); x.fillText("SAF 2290 · Frenos", 50, 1040);
    x.fillStyle = "#c9d3df"; x.font = F(700, 38); x.fillText("Te avisamos el día antes", 50, 1120);
  }
  pantD.needsUpdate = true;
}
function dibujarRecordatorio(t) {
  const llego = t >= T.notif ? 1 : 0, tocado = t >= T.tap2 - 0.08 ? 1 : 0, ok = t >= T.confirma ? 1 : 0;
  const clave = `r|${llego}|${tocado}|${ok}`; if (clave === claveD) return; claveD = clave;
  const { x } = pantD.userData, w = 600, h = 1215;
  x.fillStyle = "#dfe3e8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, w, 10);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(78, 86, 46, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 44); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MÓ", 78, 88);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 50); x.fillText("Mecánica Óscar", 144, 72); x.fillStyle = "#5ce611"; x.font = F(700, 34); x.fillText("Mensaje automático", 144, 122);
  if (llego) {
    x.fillStyle = "#ffffff"; rr(x, 24, 236, w - 70, 470, 32);
    x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Mañana jueves", 56, 312); x.fillText("10:30", 56, 380);
    x.font = F(800, 44); x.fillStyle = "#16243d"; x.fillText("te esperamos", 56, 456); x.fillText("en el taller.", 56, 512);
    x.fillStyle = "#5d6b80"; x.font = F(700, 38); x.fillText("SAF 2290 · Frenos", 56, 600);
    if (!ok) {
      x.fillStyle = tocado ? "#3fa60a" : "#5ce611"; rr(x, 24, 740, w - 48, 120, 60); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.textAlign = "center"; x.fillText("Confirmo", w / 2, 802);
      x.fillStyle = "#ffffff"; rr(x, 24, 884, w - 48, 120, 60); x.fillStyle = "#16243d"; x.font = F(800, 50); x.fillText("Cambiar día", w / 2, 946); x.textAlign = "left";
    } else {
      x.fillStyle = "#5ce611"; rr(x, 24, 740, w - 48, 160, 40); x.fillStyle = "#0b1220"; x.font = F(900, 64); x.fillText("Confirmado", 60, 822); tick(x, 60 + x.measureText("Confirmado").width + 52, 822, 34);
    }
  }
  pantD.needsUpdate = true;
}

// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.w1 = crearGlobo(["¡Óscar! Me dijiste", "[el lunes.]"], 70);
GL.o2 = crearGlobo(["Y es [lunes,] Walter."], 70);
GL.g3 = crearGlobo(["¡A mí también!"], 62);
GL.d4 = crearGlobo(["¡Y a mí!"], 62);
const YAMI = [0, 1, 2, 3, 4].map(() => crearGlobo(["¡Y a mí!"], 50));
GL.o5 = crearGlobo(["Maxi, ¿a cuántos", "les dije [el lunes?]"], 70);
GL.m6 = crearGlobo(["[A todos.]"], 86);
G2("d7", ["Óscar, me voy.", "Tengo que [trabajar.]"], 68, [1]);
G2("o8", ["¿Hoy?", "Uh, imposible.", "[Estoy tapado.]"], 68, [1, 2]);
G2("o8b", ["¿Hoy?", "Uh, imposible.", "[Estoy tapado.]"], 68, [1, 2]);
GL.o9 = crearGlobo(["[Traelo el lunes.]"], 90);
GL.m10 = crearGlobo(["Van [diez,] jefe."], 76);
G2("o11", ["Tranquilo.", "El lunes [es largo.]"], 72, [1]);
GL.w12 = crearGlobo(["¡Óscar! Tengo turno", "[a las ocho.]"], 68);
GL.o13 = crearGlobo(["Y son [las ocho,] Walter."], 68);
GL.m14 = crearGlobo(["¿Y los [otros siete?]"], 72);
GL.o15 = crearGlobo(["[En su día.]"], 84);
GL.o17 = crearGlobo(["El lunes", "[ya no es largo.]"], 84);
G2("o18", ["Traelo el lu…", "Te mando [el link] y elegís."], 66, [1]);
G2("d19", ["Jueves diez y media.", "[Ahí puedo.]"], 68, [1]);
GL.m20 = crearGlobo(["Esta vez", "[es verdad.]"], 90);
const ROJO = "#c7655b", VERDE = "#5ce611";
const ROT_ = {
  nueve: crearRotulo([["Autos en la puerta: 9", ROJO, 62], ["Elevadores: 1", null, 56]], 60),
  fue: crearRotulo([["Se fueron sin atender: 2", ROJO, 60]], 60),
  mar: crearRotulo([["Pasan al martes: 3", ROJO, 62]], 62),
  vie: crearRotulo([["Viernes: 0 autos", ROJO, 66]], 66),
  diez9: crearRotulo([["Lunes que viene: 9", ROJO, 62]], 62),
  diez10: crearRotulo([["Lunes que viene: 10", ROJO, 62]], 62),
  q1: crearRotulo([["Turno de las 8:00:", null, 56], ["2 de 2 autos", VERDE, 66]], 56),
  q2: crearRotulo([["Vos decidís cuántos", null, 54], ["entran por franja", VERDE, 60]], 54),
  q3: crearRotulo([["Elige día y hora libre", null, 54], ["desde un link", VERDE, 62]], 54),
  q4: crearRotulo([["Recordatorio automático", VERDE, 58], ["el día antes", null, 54]], 54),
  q5: crearRotulo([["Viernes: 6 de 6", VERDE, 66]], 66),
};
const GUIAS = [crearGuia(), crearGuia()];

// ================= EL MUNDO: dónde está cada uno =================
const CAR_Y = 1.64, H_ELEV = CAR_Y + 0.085;
const OSC_P = { x: 0.3, z: ZF + 1.15 };                    // Óscar en el umbral del portón (P1, P2, Q1, Q1f, Q2o)
const OSC_B = { x: 2.55, z: 0.42 };                         // Óscar detrás del banco (P4, P4o, P5o, Q3, Q5)
const OSC_C = { x: -0.75, z: -1.75 };                       // C: al lado de la columna del elevador
const WAL_P = { x: 1.15, z: ZF - 0.78 };                    // Walter en la vereda, frente al portón
const MAX_P = { x: PORTON.x1 - 0.32, z: ZF + 0.58 };        // Maxi en la cortina (P1, P2m, Q1)
const MAX_F = { x: 2.75, z: ZF - 0.62 };                    // Maxi asomado a la vereda (Q1f)
const GRA_P = () => ({ x: slotX(1) + 0.55, z: FILA_Z - 1.15 });  // Graciela al lado de su auto (del lado de la calle)
const DAN_P = () => ({ x: slotX(2) + 1.0, z: FILA_Z - 1.15 });   // Daniel al lado del suyo
const DAN_IN = { x: 2.15, z: ZF + 1.45 };                   // Daniel adentro, en el portón (P3c)
const GRA_T = { x: 5.0, z: -2.4 };                          // Graciela sentada en la pila de cubiertas (P3a)
const DAN_O = { x: 60.0, z: -0.05 };                        // Daniel en su trabajo (Q3d)

// ================= CÁMARA =================
const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  if (b === a || b[0] <= a[0] || t >= b[0]) return (t >= b[0] ? b : a).slice(1, 8);
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3));
}
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function camPantalla(obj, centroLocal, normalLocal, alto, llena, fov, t, extra = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2)) + extra;
  const p = c.clone().add(n.multiplyScalar(d));
  ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, fov], t, true);
  camera.up.copy(V3(0, 1, 0).transformDirection(obj.matrixWorld)); camera.lookAt(c);
  return { c, p, d };
}
const L = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];
// [px, py, pz, mx, my, mz, fov]
const CAM_P1a = [1.35, 1.2, -0.35, 1.75, 1.25, -5.6, 58], CAM_P1b = [1.3, 1.25, -0.7, 1.55, 1.35, -5.6, 55];
const CAM_P1F = [-2.6, 2.15, ZF - 7.5, 7.5, 0.95, ZF - 2.6, 50];
const CAM_OSCP = [0.42, 1.6, ZF - 0.55, 0.32, 1.55, ZF + 1.15, 40];
const CAM_MAXP = [1.85, 1.5, ZF + 2.55, MAX_P.x + 0.05, 1.45, MAX_P.z, 44];
const CAM_GEN = [3.3, 1.75, 3.6, -1.0, 1.25, -2.6, 58];
const CAM_TIRES = [3.05, 1.3, 0.3, 4.95, 1.65, -4.6, 50];
const CAM_DANIN = [1.65, 1.5, ZF + 3.55, 2.25, 1.38, ZF + 1.0, 42];
const CAM_OSCB = [2.42, 1.62, 1.95, 2.55, 1.58, 0.42, 36];
const CAM_BANCO = [1.95, 1.48, 2.85, 2.5, 1.2, 0.3, 42];
const CAM_PIZ = [PIZ.x, PIZ.y, ZF + 2.75, PIZ.x, PIZ.y, ZF + 0.12, 44];
const CAM_Q1F = [-1.6, 1.8, ZF - 6.6, 6.0, 1.0, ZF - 1.6, 52];
const CAM_DAN = [60.25, 1.5, 1.75, 60.0, 1.32, -0.05, 42];
const CAM_Q5M = [2.15, 0.85, 2.05, 0.85, 0.42, 0.45, 50];
const CAM_C = [-0.25, 1.42, 1.35, -0.85, 1.32, -1.75, 46];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1a], [T.p1f, ...CAM_P1b]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_P1F], [T.p2, ...L(CAM_P1F, [-2.2, 2.05, ZF - 7.3, 9.5, 0.95, ZF - 2.6, 49], 1)]]],
  ["P2", T.p2, [[T.p2, ...CAM_OSCP], [T.p2m, ...push(CAM_OSCP, 0.06)]]],
  ["P2m", T.p2m, [[T.p2m, ...CAM_MAXP], [T.p3a, ...push(CAM_MAXP, 0.08)]]],
  ["P3a", T.p3a, [[T.p3a, ...CAM_GEN], [T.p3c, ...push(CAM_GEN, 0.06)]]],
  ["P3c", T.p3c, [[T.p3c, ...CAM_DANIN], [T.p3d, ...push(CAM_DANIN, 0.06)]]],
  ["P3d", T.p3d, [[T.p3d, ...CAM_TIRES], [T.p4, ...push(CAM_TIRES, 0.06)]]],
  ["P4", T.p4, [[T.p4, ...CAM_GEN], [T.p4o, ...push(CAM_GEN, 0.1)]]],
  ["P4o", T.p4o, [[T.p4o, ...CAM_OSCB], [T.p5, ...push(CAM_OSCB, 0.08)]]],
  ["P5", T.p5, [[T.p5, ...CAM_PIZ], [T.p5o, ...push(CAM_PIZ, 0.1)]]],
  ["P5o", T.p5o, [[T.p5o, ...CAM_BANCO], [P1, ...push(CAM_BANCO, 0.08)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_P1a], [T.q1f, ...CAM_P1b]]],
  ["Q1f", T.q1f, [[T.q1f, ...CAM_Q1F], [T.q2, ...L(CAM_Q1F, [-1.3, 1.75, ZF - 6.4, 8.0, 1.0, ZF - 1.6, 51], 1)]]],
  ["Q2", T.q2, null],
  ["Q2o", T.q2o, [[T.q2o, ...CAM_OSCP], [T.q3, ...push(CAM_OSCP, 0.06)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_BANCO], [T.q3d, ...push(CAM_BANCO, 0.1)]]],
  ["Q3d", T.q3d, [[T.q3d, ...CAM_DAN], [T.q3p, ...push(CAM_DAN, 0.1)]]],
  ["Q3p", T.q3p, null],
  ["Q4", T.q4, null],
  ["Q5", T.q5, [[T.q5, ...CAM_GEN], [T.q5m, ...push(CAM_GEN, 0.08)]]],
  ["Q5m", T.q5m, [[T.q5m, ...CAM_Q5M], [T.c, ...push(CAM_Q5M, 0.08)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }

// ================= POSES =================
const BRAZO_COSTADO = { manoI: [0.29, -0.08, 0.05], manoD: [-0.29, -0.08, 0.05], codoI: null, codoD: null };
const LLAVE_ARRIBA = { manoD: [-0.3, 0.78, 0.2], codoD: [-1, 0.1, 0] };
// el celular en la oreja derecha de Óscar (lado -x del personaje) o sobre el banco (vibra cuando suena)
const CEL_BANCO = V3(BANCO.x - 0.35, BANCO.alto + 0.009, BANCO.z - 0.12);
function celEnOreja(t, ring, atiende, pr) {
  const u = eio(sg(t, atiende - 0.05, atiende + 0.3));
  oscar.poner(pr); oscar.raiz.updateMatrixWorld(true);
  const oreja = oscar.cabeza.localToWorld(V3(-0.31, 0.17, 0.05));
  const suena = t >= ring && t < atiende;
  celO.visible = true;
  celO.position.copy(CEL_BANCO).add(V3(suena ? Math.sin(t * 150) * 0.003 : 0, 0, 0)).lerp(oreja, u);
  const q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0.4 + (suena ? Math.sin(t * 90) * 0.03 : 0)));
  oscar.cabeza.getWorldQuaternion(_q); const q1 = _q.clone(); const e = new THREE.Object3D(); e.quaternion.copy(q1); e.rotateY(-Math.PI / 2 + 0.25); e.rotateZ(0.3);
  celO.quaternion.copy(q0).slerp(e.quaternion, u);
  if (u > 0.01) { const m = aCuerpo(oscar, celO.position.clone().add(V3(0, -0.06, 0))); pr.manoD = lerpV([-0.29, -0.08, 0.05], m, u); pr.codoD = [-1, -0.5, -0.4]; }
  else { const m = aCuerpo(oscar, CEL_BANCO.clone().add(V3(0, 0.05, 0))); const r = eio(sg(t, atiende - 0.35, atiende - 0.05)); pr.manoD = lerpV([-0.29, -0.08, 0.05], m, r); }
  oscar.poner(pr);
  return u;
}
// ---------- Óscar ----------
function poseOscar(t, pa, cp) {
  const pr = BASE(OSC_P.x, OSC_P.z, Math.PI, t);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.92, feliz: 0.1 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
  const q = t >= P2;
  const wal = V3(WAL_P.x, 1.62, WAL_P.z), mx = V3(MAX_P.x, 1.5, MAX_P.z);
  if (["P1", "Q1", "P2", "Q1f", "Q2o"].includes(pa)) {
    // en el umbral, con el mate en la izquierda; mira a Walter (P1/Q1), a Maxi (P2), a cámara a medias (Q2o)
    pr.giro = pa === "P1" || pa === "Q1" ? cheat(pr.x, pr.z, WAL_P.x, WAL_P.z, cp, 0.38) : pa === "Q1f" ? giroA(pr.x, pr.z, MAX_F.x, MAX_F.z) : cheat(pr.x, pr.z, WAL_P.x, WAL_P.z, cp, 0.6);
    pr.manoI = [0.13, 0.26, 0.3]; pr.codoI = [0.8, -0.7, -0.2];
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, pa === "P2" ? mx : pa === "Q1f" ? V3(MAX_F.x, 1.5, MAX_F.z) : wal, 1.6, 0.85));
    if (pa === "P1" || pa === "Q1") { Object.assign(pr, { ...SECO, ojos: { ...SECO.ojos, abiertos: 0.78 } }); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, wal, 1.6, 0.85)); if (q) { pr.boca = { sonrisa: 0.45, abierta: 0, ancho: 1.0 }; pr.ojos = { ...pr.ojos, abiertos: 0.88, feliz: 0.35 }; } bocaVoz(pr, t, q ? T.o13 : T.o2, q ? ENV.o13 : ENV.o2, 0.55); }
    if (pa === "P2") { pr.cejas = { alto: 0.1, ang: 0.25, asim: 0.3 }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.92 }; bocaVoz(pr, t, T.o5, ENV.o5, 0.55); }
    if (pa === "Q1f") { pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.0 }; pr.ojos = { ...pr.ojos, feliz: 0.4 }; bocaVoz(pr, t, T.o15, ENV.o15, 0.55); }
    if (pa === "Q2o") { pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.6), asiente: 0.02, ladea: 0.04 }; pr.ojos = { x: 0, y: 0, abiertos: 0.88, feliz: 0.45 }; pr.cejas = { alto: 0.25, ang: 0, asim: 0.5 }; pr.boca = { sonrisa: 0.55, abierta: 0, ancho: 1.02 }; bocaVoz(pr, t, T.o17, ENV.o17, 0.55); }
  } else if (["P4", "P4o", "Q3", "Q5", "P5o"].includes(pa)) {
    // detrás del banco, de frente a cámara; el celular (P4, Q3, Q5) o el mate y el termo (P5o)
    pr.x = OSC_B.x; pr.z = OSC_B.z; pr.giro = 0;
    if (pa === "P5o") {
      pr.manoI = [0.14, 0.2, 0.33]; pr.codoI = [0.8, -0.7, -0.2]; pr.manoD = [-0.1, 0.3, 0.36]; pr.codoD = [-0.9, -0.5, -0.2];
      Object.assign(pr, { ojos: { x: 0.1, y: -0.55, abiertos: 0.7, feliz: 0.2 }, cejas: { alto: 0.05, ang: 0 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 }, cabeza: { giro: 0.05, asiente: 0.18, ladea: 0.05 } });
      if (t >= T.o11 - 0.1) { pr.cabeza = { giro: -0.15, asiente: 0.02, ladea: 0.04 }; pr.ojos = { x: -0.4, y: 0, abiertos: 0.75, feliz: 0.35 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 0.98 }; }
      bocaVoz(pr, t, T.o11, ENV.o11, 0.55);
      return pr;
    }
    const [ring, at, v, t0] = pa === "Q3" ? [T.ring2, T.atiende2, ENV.o18, T.o18] : pa === "Q5" ? [T.ring3, T.atiende3, ENV.o8, T.o8b] : [T.ring1, T.atiende1, ENV.o8, T.o8];
    pr.manoI = [0.2, 0.05, 0.3]; pr.codoI = [1, -0.6, -0.1];
    const taller = V3(-0.5, 1.2, -1.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CEL_BANCO.x, 1.0, CEL_BANCO.z + 0.2), 1.6, 0.6));
    if (t >= at) Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(CEL_BANCO.x, 1.0, CEL_BANCO.z), 1.6, 0.6), mirar(pr.x, pr.z, pr.giro, pa === "P4o" ? cp.slice(0, 3).reduce((a, v, i) => (a[["x", "y", "z"][i]] = v, a), V3(0, 0, 0)) : taller, 1.6, 0.8), eio(sg(t, at + 0.05, at + 0.4))));
    if (pa === "P4o") { Object.assign(pr, SECO); pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.5) + 0.12, asiente: 0.04, ladea: 0.02 }; pr.ojos = { x: 0.25, y: 0, abiertos: 0.66, tension: 0.2 }; bocaVoz(pr, t, T.o9, ENV.o9, 0.45); pr.boca.sonrisa = -0.3; }
    else if (pa === "Q3") { Object.assign(pr, { boca: { sonrisa: 0.35, abierta: 0, ancho: 1 }, cejas: { alto: 0.3, ang: 0 } }); if (t > T.o18 + CORTE.o18 - 0.4 && t < T.o18 + CORTE.o18) pr.cejas = { alto: 0.7, ang: 0.3 }; bocaVoz(pr, t, t0, v, 0.55); }
    else if (pa === "Q5") { Object.assign(pr, { boca: { sonrisa: 0.45, abierta: 0, ancho: 1 }, ojos: { ...pr.ojos, feliz: 0.3 } }); bocaVoz(pr, t, t0, v, 0.55); }
    else bocaVoz(pr, t, t0, v, 0.55);
  } else if (pa === "C") {
    pr.x = OSC_C.x; pr.z = OSC_C.z; pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.1;
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.9), asiente: 0.0, ladea: 0.04 };
    pr.manoI = [0.3, 0.55, -0.05]; pr.codoI = [1, 0.1, -0.3]; pr.manoD = [-0.14, 0.24, 0.27]; pr.codoD = [-0.9, -0.6, -0.2];
    bocaVoz(pr, t, T.o21, ENV.o21, 0.55);
  }
  return pr;
}
// ---------- Walter ----------
function poseWalter(t, pa, cp) {
  const pr = BASE(WAL_P.x, WAL_P.z, 0, t); pr.y = 0.12;
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.08 } });
  const q = t >= P2;
  pr.giro = cheat(pr.x, pr.z, OSC_P.x, OSC_P.z, cp, 0.3);
  if (pa === "P1f" || pa === "Q1f" || VERM === "portada") pr.giro = cheat(pr.x, pr.z, OSC_P.x, OSC_P.z, cp, 0.75);
  Object.assign(pr, LLAVE_ARRIBA);
  const r = pa === "P1" || pa === "Q1" ? eio(sg(t, (q ? T.w12 : T.w1) - 0.15, (q ? T.w12 : T.w1) + 0.2)) : 1;
  pr.manoD = lerpV([-0.29, -0.08, 0.05], LLAVE_ARRIBA.manoD, r);
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.6, 0.8));
  bocaVoz(pr, t, q ? T.w12 : T.w1, q ? ENV.w12 : ENV.w1, 0.7);
  return pr;
}
// ---------- Graciela ----------
function poseGraciela(t, pa, cp) {
  const g = GRA_P();
  const pr = BASE(g.x, g.z, 0, t);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.4 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } });
  pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.45;
  if (pa === "P3a") {
    // sentada en la pila de cubiertas, mirando la hora
    pr.x = GRA_T.x; pr.z = GRA_T.z; pr.y = 0.38; pr.sentado = 1; pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) + 0.35;
    pr.manoI = [0.1, 0.2, 0.3]; pr.codoI = [0.8, -0.6, -0.2]; pr.manoD = [-0.12, 0.12, 0.3]; pr.codoD = [-0.8, -0.6, -0.2];
    Object.assign(pr, { ojos: { x: 0, y: 0.6, abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.4, ang: 0.4, asim: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.92 }, cabeza: { giro: 0.3, asiente: -0.12, ladea: 0.05 } });
    return pr;
  }
  // saluda con la mano en alto
  const u = pa === "P1f" ? eio(sg(t, T.g3 - 0.2, T.g3 + 0.1)) : 1;
  pr.manoI = lerpV([0.29, -0.08, 0.05], [0.32, 0.8, 0.18], u); pr.codoI = [1, 0.1, 0];
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.55, 0.7));
  bocaVoz(pr, t, T.g3, ENV.g3, 0.7);
  return pr;
}
// ---------- Daniel ----------
function poseDaniel(t, pa, cp) {
  const d = DAN_P();
  const pr = BASE(d.x, d.z, 0, t);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.02 } });
  if (pa === "P1f" || VERM === "portada") {
    pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.6;
    const u = eio(sg(t, T.d4 - 0.2, T.d4 + 0.1));
    pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.3, 0.72, 0.2], u); pr.codoD = [-1, 0.1, 0];
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.62, 0.7));
    bocaVoz(pr, t, T.d4, ENV.d4, 0.7);
  } else if (pa === "P3c") {
    pr.x = DAN_IN.x; pr.z = DAN_IN.z; pr.giro = cheat(pr.x, pr.z, OSC_P.x - 1.2, OSC_P.z + 1.2, cp, 0.6);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x - 1.2, 1.6, OSC_P.z + 1.2), 1.62, 0.8));
    Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.55, ang: 0.4, asim: 0.2 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1.0 } });
    pr.manoD = [-0.16, 0.28, 0.32]; pr.codoD = [-0.9, -0.6, -0.2];   // la llave en la mano
    bocaVoz(pr, t, T.d7, ENV.d7, 0.7);
  } else if (pa === "Q3d" || pa === "Q3p" || pa === "Q4") {
    pr.x = DAN_O.x; pr.z = DAN_O.z; pr.giro = 0.12;
    pr.manoI = [0.06, 0.26, 0.34]; pr.codoI = [0.8, -0.7, -0.2];
    Object.assign(pr, { ojos: { x: 0, y: -0.7, abiertos: 0.85, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1.0 }, cabeza: { giro: 0.05, asiente: 0.32, ladea: 0.04 } });
    bocaVoz(pr, t, T.d19, ENV.d19, 0.65);
  }
  return pr;
}
// ---------- Maxi ----------
function poseMaxi(t, pa, cp) {
  const pr = BASE(MAX_P.x, MAX_P.z, Math.PI, t);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
  if (pa === "P1" || pa === "Q1" || pa === "P2m") {
    // sube la cortina: la mano derecha en la barra hasta donde llega; después la baja
    const t0 = pa === "Q1" ? P2 : 0;
    pr.giro = pa === "P2m" ? cheat(pr.x, pr.z, OSC_P.x, OSC_P.z, cp, 0.55) : Math.PI - 0.35;
    const barra = PORTON.alto * cortinaU(t);
    const sube = barra < 2.05;
    const m = aCuerpo((maxi.poner({ ...pr }), maxi), V3(PORTON.x1 - 0.55, Math.min(barra, 2.05), CORT.z + 0.04));
    const suelta = eio(sg(t, t0 + 0.75, t0 + 1.1));
    if (pa !== "P2m") { pr.manoD = lerpV(m, [-0.29, -0.08, 0.05], suelta); pr.codoD = [-1, 0.2, 0]; pr.manoI = lerpV([0.2, 0.62, 0.2], [0.29, -0.08, 0.05], suelta); pr.codoI = [1, 0, 0]; }
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, sube ? V3(PORTON.x1 - 0.6, barra, CORT.z) : V3(OSC_P.x, 1.6, OSC_P.z), 1.5, 0.8));
    if (pa === "P2m") { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.5, 0.8)); Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.8 }, cejas: { alto: 0.2, ang: 0.15 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } }); pr.manoD = [-0.3, 0.62, 0.12]; pr.codoD = [-1, 0.2, 0]; bocaVoz(pr, t, T.m6, ENV.m6, 0.6); }
  } else if (pa === "Q1f") {
    pr.x = MAX_F.x; pr.z = MAX_F.z; pr.y = 0.12; pr.giro = Math.PI / 2 - 0.35; pr.inclina = 0.08;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(30, 1.2, FILA_Z), 1.5, 0.9));
    pr.manoI = [0.22, 0.92, 0.05]; pr.codoI = [1, 0.3, 0];   // se hace visera con la mano
    Object.assign(pr, { cejas: { alto: 0.7, ang: 0.3, asim: 0.3 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 } });
    bocaVoz(pr, t, T.m14, ENV.m14, 0.6);
    if (t >= T.o15 - 0.1) { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.5, 0.9)); pr.manoI = [0.29, -0.08, 0.05]; pr.codoI = null; }
  }
  return pr;
}
// Maxi acostado en la camilla: { x, z, ry } de la camilla, inc (0 acostado .. 1 sentado), mirar a
function poseMaxiCamilla(t, x, z, ry, inc, mira, cp) {
  const pr = BASE(x, z, ry, t);
  const incl = -Math.PI / 2 + inc * (Math.PI / 2);
  const off = V3(0, 0, 0.32).applyAxisAngle(V3(0, 1, 0), ry);
  Object.assign(pr, { x: x + off.x, z: z + off.z, y: HIP - 0.571 + 0.03, giro: ry, sentado: 1, piernasRectas: 0, inclina: incl });
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
  const k = cl(inc / 0.3); pr.cabeza = { giro: 0, asiente: (Math.PI / 2) * (1 - inc) * 0.75 * k - 0.15 * (1 - k), ladea: 0.02 };
  pr.manoI = [0.24, 0.05, 0.12]; pr.manoD = [-0.24, 0.05, 0.12];
  if (mira) { pr.cabeza.giro = cl(ang(giroA(pr.x, pr.z, mira.x, mira.z) - ry), -0.9, 0.9) * 0.8; }
  return pr;
}

// ================= RENDER =================
const CAM_PORTADA = [-0.9, 2.05, ZF - 6.6, 5.6, 1.05, ZF - 2.3, 46];
function cortinaU(t) {
  // P1: del cuadro 0 a medio subir hasta arriba del todo · Q1: lo mismo · el resto, arriba
  if (t < T.p1f) return lerp(0.45, 1, eio(sg(t, 0, 1.05)));
  if (t >= P2 && t < T.q1f) return lerp(0.45, 1, eio(sg(t, P2, P2 + 1.05)));
  return 1;
}
const _q = new THREE.Quaternion();
function ponerEnManos(obj, per, dy = 0, dz = 0.06, rotY = 0) {
  per.raiz.updateMatrixWorld(true);
  const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3());
  const c = a.clone().add(b).multiplyScalar(0.5);
  const fw = V3(Math.sin(per.raiz.rotation.y), 0, Math.cos(per.raiz.rotation.y));
  obj.position.copy(c).addScaledVector(fw, dz); obj.position.y += dy; obj.rotation.set(0, per.raiz.rotation.y - Math.PI / 2 + rotY, 0);
  return c;
}
const LUZ = { sol: sol.color.clone(), solI: sol.intensity, cieloI: cielo.intensity };
function ponerLuz(tipo) {
  sol.color.copy(LUZ.sol); sol.intensity = LUZ.solI; cielo.intensity = LUZ.cieloI;
  if (tipo === "viernes") { sol.color.set(0xe6eeff); sol.intensity = LUZ.solI * 0.85; cielo.intensity = LUZ.cieloI * 0.95; }
  if (tipo === "tarde") { sol.color.set(0xffd2a0); sol.intensity = LUZ.solI * 0.95; }
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const PORT = VERM === "portada";
  const pa = PORT ? "P1f" : planoActual;
  const tt = PORT ? T.yami[4] + 0.2 : t;
  const camPre = pl[2] ? catmull(pl[2], tt) : null;
  const cp = PORT ? CAM_PORTADA : camPre || CAM_P1a;
  if (pl[2] && !PORT) { ponerCam(camPre, t); camera.updateMatrixWorld(true); }
  if (PORT) { ponerCam(CAM_PORTADA, t, true); camera.updateMatrixWorld(true); }
  ponerLuz(pa === "P4" || pa === "P4o" ? "viernes" : pa === "P3d" ? "tarde" : "");
  SET.userData.cartelIn.visible = true; SET.userData.cartelAf.visible = true;
  ponerCortina(cortinaU(tt));
  // ---- la calle: la fila de autos según el momento ----
  if (!parte2) {
    if (["P1", "P1f", "P2", "P2m"].includes(pa)) ponerFila([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [i, i]));
    else if (pa === "P3a") ponerFila([1, 2, 3, 4, 5, 6, 7, 8].map((i) => [i, i]));
    else if (pa === "P3c") { const u = sg(tt, T.salen, T.salen + 1.5), v = sg(tt, T.salen + 0.55, T.salen + 2.0); ponerFila([[1, 1], [2, 2], [3, 3, -26 * u * u], [4, 4, -30 * v * v], [5, 5], [6, 6], [7, 7], [8, 8]]); }
    else if (pa === "P3d") ponerFila([[6, 0], [7, 1], [8, 2]]);
    else ponerFila([]);
  } else {
    if (pa === "Q1" || pa === "Q1f" || pa === "Q2" || pa === "Q2o") ponerFila([[0, 0], [1, 1]]);
    else ponerFila([]);
  }
  // ---- el elevador: vacío (lunes temprano, viernes del problema), el auto de Walter (P3a), el de Graciela (P3d), el sedán
  // (Q3, Q5, C) ----
  const autoArriba = pa === "P3a" ? FILA[0] : pa === "P3d" ? FILA[1] : ["Q3", "Q5", "Q5m", "C"].includes(pa) ? sedan : null;
  ponerElevador(autoArriba ? H_ELEV : 0, autoArriba ? 0.85 : 0.0);
  sedan.visible = false;
  if (autoArriba) { autoArriba.visible = true; autoArriba.position.set(LX, CAR_Y, LZ); autoArriba.rotation.set(0, 0, 0); }
  // el auto en caballetes y el que espera en la vereda: el taller trabajando (Q3, Q5)
  const lleno = ["Q3", "Q5", "Q5m"].includes(pa);
  autoC.visible = caballetes.visible = lleno; autoC.position.set(AUTO_C.x, AUTO_C.y, AUTO_C.z);
  autoEspera.visible = lleno; autoEspera.position.set(slotX(0), 0, FILA_Z); autoEspera.rotation.set(0, -Math.PI / 2, 0);
  // la pizarra: con los palitos en la parte 1 (9 → 10 en P5); en la parte 2 no está
  PIZG.visible = !parte2;
  if (!parte2) dibujarPizarra(t >= T.palito ? 10 : 9, t >= T.palito ? eio(sg(t, T.palito, T.palito + 0.3)) : 1);
  RELOJ.userData.poner(...(() => { const m = pa === "P3a" ? 11 * 60 + 2 : pa === "P3c" ? 13 * 60 + 5 : pa === "P3d" ? 17 * 60 + 1 : pa.startsWith("P4") || pa.startsWith("P5") ? 10 * 60 + 1 : pa.startsWith("Q3") ? 17 * 60 : 8 * 60 + 1; return [Math.floor(m / 60), m % 60]; })());
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  celO.visible = false; celD.visible = false; mate.visible = false; termo.visible = false; tabletO.visible = false; fibron.visible = false; CAMILLA.g.visible = false;
  manoDedoD.visible = false; manoFib.visible = false;
  const conOscar = ["P1", "P1f", "P2", "Q1", "Q1f", "Q2o", "P3a", "P4", "P4o", "P5o", "Q3", "Q5", "Q5o", "C"].includes(pa) && !(pa === "P3a");
  const conWalter = ["P1", "P1f", "Q1", "Q1f"].includes(pa) || PORT;
  const conGra = ["P1f", "Q1f", "P3a"].includes(pa) || PORT;
  const conDan = ["P1f", "P3c", "Q3d", "Q3p", "Q4"].includes(pa) || PORT;
  const conMaxi = ["P1", "Q1", "P2m", "Q1f"].includes(pa) || PORT;
  if (conWalter) { walter.raiz.visible = true; walter.poner(poseWalter(tt, pa, cp)); }
  if (conGra) { graciela.raiz.visible = true; graciela.poner(poseGraciela(tt, pa, cp)); }
  if (conDan) { daniel.raiz.visible = true; daniel.poner(poseDaniel(tt, pa, cp)); }
  if (conMaxi) { maxi.raiz.visible = true; maxi.poner(poseMaxi(tt, pa === "P1f" ? "P1" : pa, cp)); }
  if (conOscar) {
    oscar.raiz.visible = true; const pr = poseOscar(tt, pa, cp); oscar.poner(pr);
    if (["P4", "P4o", "Q3", "Q5"].includes(pa)) { const [r, a] = pa === "Q3" ? [T.ring2, T.atiende2] : pa === "Q5" ? [T.ring3, T.atiende3] : [T.ring1, T.atiende1]; celEnOreja(tt, r, a, pr); }
  }
  llave.visible = walter.raiz.visible;
  llaveD.visible = daniel.raiz.visible && pa === "P3c";
  // el mate de Óscar (en la izquierda) en el umbral; el mate y el termo en P5o
  if (oscar.raiz.visible && ["P1", "P1f", "P2", "Q1", "Q1f", "Q2o"].includes(pa)) { mate.visible = true; oscar.raiz.updateMatrixWorld(true); mate.position.copy(oscar.brazos[0].mano.localToWorld(V3(0, 0.0, 0.02))); mate.position.y -= 0.06; mate.rotation.set(0, oscar.raiz.rotation.y + 0.6, 0); }
  if (oscar.raiz.visible && pa === "P5o") {
    mate.visible = termo.visible = true; oscar.raiz.updateMatrixWorld(true);
    mate.position.copy(oscar.brazos[0].mano.localToWorld(V3(0, 0.0, 0.02))); mate.position.y -= 0.07; mate.rotation.set(0, 0.6, 0);
    const vierte = eio(sg(tt, T.p5o + 0.05, T.p5o + 0.4)) * (1 - eio(sg(tt, T.o11 + 0.9, T.o11 + 1.3)));
    termo.position.copy(oscar.brazos[1].mano.localToWorld(V3(0, -0.06, 0.02))); termo.position.y -= 0.12; termo.rotation.set(0, 0, -1.25 * vierte); termo.position.x += 0.06 * vierte;
  }
  if (!oscar.raiz.visible && ["P4", "Q3", "Q5"].includes(pa)) { celO.visible = true; celO.position.copy(CEL_BANCO); celO.rotation.set(-Math.PI / 2, 0, 0.4); }
  // el celular de Daniel (en la izquierda, Q3d) y el inserto (Q3p, Q4)
  if (daniel.raiz.visible && ["Q3d", "Q3p", "Q4"].includes(pa)) { celD.visible = true; daniel.raiz.updateMatrixWorld(true); celD.position.copy(daniel.brazos[0].mano.localToWorld(V3(0, 0.02, 0.05))); celD.rotation.set(-0.75, daniel.raiz.rotation.y, 0, "YXZ"); celD.scale.setScalar(1.15); if (pa === "Q4") dibujarRecordatorio(tt); else dibujarLink(tt); }
  // ---- la camilla: P4 Maxi cruza el taller vacío; Q5/Q5m Maxi abajo del auto en caballetes, sale rodando ----
  if (pa === "P4") {
    // cruza el taller vacío acostado, despacio; frena cuando Óscar atiende y lo mira
    const tf = T.o8 + 0.5, u = sg(tt, T.p4 - 0.4, tf), x = lerp(-2.8, 0.9, u), z = -1.15;
    ponerCamilla(x, z, Math.PI / 2, x, 1);
    const inc = 0.3 * eio(sg(tt, tf, tf + 0.35));
    maxi.raiz.visible = true; for (const o of peloMaxi) o.visible = true;
    maxi.poner(poseMaxiCamilla(tt, x, z, Math.PI / 2, inc, tt >= tf ? V3(OSC_B.x, 1.5, OSC_B.z) : null, cp));
  }
  if (pa === "Q5" || pa === "Q5m") {
    const z0 = AUTO_C.z + 0.2, z1 = AUTO_C.z + 1.75, u = eio(sg(tt, T.sale, T.sale + 0.55)), z = lerp(z0, z1, u);
    ponerCamilla(AUTO_C.x, z, 0, z, 1);
    const inc = pa === "Q5m" ? 0.45 * eio(sg(tt, T.sale + 0.45, T.sale + 0.8)) : 0;
    maxi.raiz.visible = true; maxi.poner(poseMaxiCamilla(tt, AUTO_C.x, z, 0, inc, pa === "Q5m" && tt >= T.sale + 0.5 ? V3(OSC_B.x, 1.5, OSC_B.z) : null, cp));
    if (pa === "Q5m") { const pr = poseMaxiCamilla(tt, AUTO_C.x, z, 0, inc, tt >= T.sale + 0.5 ? V3(OSC_B.x, 1.5, OSC_B.z) : null, cp); Object.assign(pr, { ojos: { ...pr.ojos, feliz: 0.4 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.5 } }); bocaVoz(pr, tt, T.m20, ENV.m20, 0.6); pr.manoD = [-0.22, 0.3, 0.25]; maxi.poner(pr); llaveM.visible = true; }
  }
  grasaMaxi.visible = maxi.raiz.visible && (pa === "Q5" || pa === "Q5m");
  if (!(pa === "Q5m")) llaveM.visible = false;
  // ---- cámara de los insertos ----
  if (pa === "Q2") {
    tabletO.visible = true; tabletO.position.set(MAX_F.x - 0.3, 1.3, MAX_F.z + 0.5); tabletO.rotation.set(-0.25, 0.15, 0, "YXZ");
    dibujarSemana(t);
    camPantalla(tabletO, V3(0, 0, 0.0075), V3(0, 0, 1), 0.33, 0.68, 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
  }
  if (pa === "Q3p" || pa === "Q4") {
    celD.updateMatrixWorld(true);
    camPantalla(celD, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172 * 1.15, 0.62, 40, t, 0.03 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    const [t0, t1, y] = pa === "Q3p" ? [T.tap1 - 0.35, T.tap1, (608 - 824 - 46) / 1215] : [T.tap2 - 0.35, T.tap2, (608 - 802) / 1215];
    const u = eio(sg(t, t0, t1)), sal = eio(sg(t, t1 + 0.2, t1 + 0.5));
    if (u > 0 && sal < 1) {
      manoDedoD.visible = true; const H = 0.172 * 1.15 - 0.006 * 1.15, btn = celD.localToWorld(V3(0.0, y * (H / 1.15) , 0.012));
      manoDedoD.quaternion.copy(camera.quaternion); manoDedoD.rotateZ(0.45); manoDedoD.scale.setScalar(1.0);
      const punta = manoDedoD.userData.punta.clone().multiplyScalar(1.0).applyQuaternion(manoDedoD.quaternion);
      manoDedoD.position.copy(btn).sub(punta).addScaledVector(V3(0.05, -0.12, 0.08).applyQuaternion(celD.quaternion), (1 - u) + sal * 1.2);
    }
  }
  if (pa === "P5") {
    // la mano de Maxi con el fibrón hace el décimo palito (el cruzado del segundo grupo)
    PIZG.updateMatrixWorld(true);
    const u = eio(sg(t, T.palito, T.palito + 0.3)), ent = eio(sg(t, T.p5, T.palito)), sal = eio(sg(t, T.palito + 0.45, T.palito + 0.8));
    const px = (cx, cy) => PIZG.localToWorld(V3((cx / 840 - 0.5) * PIZ.w, (0.5 - cy / 1080) * PIZ.h, 0.06));
    const a = px(285 + 260 - 22, 290), b = px(285 + 260 + 150, 222), p = a.clone().lerp(b, u);
    fibron.visible = manoFib.visible = sal < 1;
    const fuera = V3(0.45, -0.5, 0.35).multiplyScalar((1 - ent) + sal);
    fibron.position.copy(p).add(fuera).add(V3(0.0, 0.0, 0.07)); fibron.rotation.set(0.35, 0, -0.5);
    manoFib.position.copy(fibron.position).add(V3(0.05, -0.04, 0.04)); manoFib.quaternion.copy(camera.quaternion); manoFib.rotateZ(-0.9); manoFib.scale.setScalar(1.1);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const g of YAMI) g.visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k.replace(/b$/, "")]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const dentro = (o) => (o && o[0] > 40 && o[0] < 1040 && o[1] > 0 && o[1] < 1900 ? o : null);
    const fija = (g, e, cx, abajo, obj) => ponerGlobo(g, cx, abajo - g.userData.H / 2, e, dentro(obj), 1);
    const techo = (g, e, obj = null) => ponerGlobo(g, 540, 215 + g.userData.H / 2, e, obj, 1);
    const habla = (k, per, t0, sobre = 110, dual = false, minY = 250, dx = 0) => { if (t >= t0 - 0.04) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, dx, minY, 1860, sobre); } };
    const guia = (i, x0, y0, w, u = 1) => { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, u); };
    if (pa === "P1") { if (t < T.o2 - 0.02) habla("w1", walter, T.w1, 110, false, 560); else habla("o2", oscar, T.o2, 100, false, 560); }
    if (pa === "Q1") { if (t < T.o13 - 0.02) habla("w12", walter, T.w12, 110, false, 560); else habla("o13", oscar, T.o13, 100, false, 560); rot("q1", T.rotQ1, 1660); }
    if (pa === "P1f") {
      if (t < T.d4 - 0.02) habla("g3", graciela, T.g3, 90, false, 260); else habla("d4", daniel, T.d4, 90, false, 260);
      T.yami.forEach((ty, i) => { if (t >= ty - 0.02) { const a = FILA[4 + i]; a.updateMatrixWorld(true); const [x, y] = enPantalla(a.localToWorld(V3(0, 1.35, 0))); ponerGlobo(YAMI[i], x, y - 95 - (i % 2) * 40, ent(ty - 0.02), [x, y], 2); } });
      rot("nueve", T.rot9, 1560);
    }
    if (pa === "P2") habla("o5", oscar, T.o5, 100, false, 250);
    if (pa === "P2m") { if (t < T.m6 - 0.04) { if (t < T.o5 + LEN.o5 + 0.05) techo(GL.o5, 1); } else habla("m6", maxi, T.m6, 110, false, 250); }
    if (pa === "P3c") { habla("d7", daniel, T.d7, 100, true, 250); rot("fue", T.rotFue, 1600); }
    if (pa === "P3d") rot("mar", T.rotMar, 1600);
    if (pa === "P4") { rot("vie", T.rotVie, 1640, T.o8 - 0.05); if (t >= T.o8 - 0.04) { const [g, e] = fase("o8", T.o8); hablar(g, oscar, e, 1, -60, 250, 1860, 110); } }
    if (pa === "P4o") { if (t >= T.o9 - 0.04) fija(GL.o9, ent(T.o9 - 0.04), 540, 560, enPantalla(bocaW(oscar))); }
    if (pa === "P5") { if (t >= T.m10 - 0.04) techo(GL.m10, ent(T.m10 - 0.04)); rot(t >= T.palito + 0.3 ? "diez10" : "diez9", t >= T.palito + 0.3 ? T.palito + 0.3 : T.p5 + 0.02, 1640); }
    if (pa === "P5o") habla("o11", oscar, T.o11, 110, true, 250);
    if (pa === "Q1f") { if (t < T.o15 - 0.04) habla("m14", maxi, T.m14, 100, false, 250); else habla("o15", oscar, T.o15, 100, false, 250); }
    if (pa === "Q2") rot("q2", T.rotQ2, 1660);
    if (pa === "Q2o") { if (t >= T.o17 - 0.04) fija(GL.o17, ent(T.o17 - 0.04), 540, 560, enPantalla(bocaW(oscar))); }
    if (pa === "Q3") habla("o18", oscar, T.o18, 110, true, 250);
    if (pa === "Q3d" && t < T.o18 + LEN.o18 + 0.1) { const [g, e] = fase("o18", T.o18); techo(g, e); }
    if (pa === "Q3p") { if (t >= T.d19 - 0.04) { const [g, e] = fase("d19", T.d19); techo(g, e); } rot("q3", T.rotQ3, 1690); }
    if (pa === "Q4") rot("q4", T.rotQ4, 1690);
    if (pa === "Q5") { rot("q5", T.rotQ5, 1640); if (t >= T.o8b - 0.04) { const [g, e] = fase("o8b", T.o8b); hablar(g, oscar, e, 1, -60, 250, 1860, 110); } }
    if (pa === "Q5m") habla("m20", maxi, T.m20, 120, false, 250);
  }
  renderer.render(scene, camera);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), graciela: cab(graciela), daniel: cab(daniel) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
