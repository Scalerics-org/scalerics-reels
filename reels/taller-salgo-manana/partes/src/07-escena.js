// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1a = crearGlobo(["Mañana salgo", "[para Rocha.]"], 76); GL.w1b = crearGlobo(["¿Le pegás", "[una mirada?]"], 76);
GL.o2 = crearGlobo(["¿[Una] mirada?"], 88);
GL.m3 = crearGlobo(["Jefe,", "¿y [la de auxilio?]"], 80);
GL.w4 = crearGlobo(["Abajo [de todo.]"], 96);
GL.x1 = crearGlobo(["¡Salgo mañana!"], 62); GL.x2 = crearGlobo(["¡Yo también!"], 62);
GL.m5 = crearGlobo(["La de auxilio,", "[perfecta.]"], 88);
GL.m6 = crearGlobo(["La correa, {no.}"], 100);
GL.o7a = crearGlobo(["Así {no salís.}"], 96); GL.o7b = crearGlobo(["Llega {el lunes.}"], 92);
GL.w8 = crearGlobo(["Sí, llegamos", "[bárbaro.]"], 88);
GL.g9 = crearGlobo(["Se está", "[bien acá.]"], 82); GL.g9b = crearGlobo(["Se está", "[bien acá.]"], 90);
GL.w11 = crearGlobo(["¿Viajamos", "[en enero?]"], 92);
GL.g12 = crearGlobo(["Yo ya estoy", "[pronta.]"], 92);
GL.o13 = crearGlobo(["¿Y la [de auxilio?]"], 74);
GL.m14 = crearGlobo(["Abajo [de nada.]"], 88);
GL.o15 = crearGlobo(["Llega [mañana.]"], 96);
GL.o16a = crearGlobo(["[Ya está.]"], 108); GL.o16b = crearGlobo(["La mirada [es gratis.]"], 76);
const ROT_ = {
  plata: crearTarjeta(900, 330, (x, w) => { x.textBaseline = "middle"; x.textAlign = "center"; x.font = F(800, 66); x.fillStyle = "#efeee5"; x.fillText("«Una mirada»: 1 h 30", w / 2, 58); const P = [["9 en la semana: ", 54, "#efeee5"], ["$ 21.600", 86, ROJO]], an = P.map(([s, p]) => { x.font = F(900, p); return x.measureText(s).width; }); let X = (w - an[0] - an[1]) / 2; x.textAlign = "left"; P.forEach(([s, p, c], i) => { x.font = F(900, p); x.fillStyle = c; x.fillText(s, X, 158); X += an[i]; }); x.textAlign = "center"; x.font = F(900, 76); x.fillStyle = ROJO; x.fillText("sin cobrar", w / 2, 262); }, { fondo: "#16243d", borde: C.cr }),
  mirada: crearRotulo([["Una mirada:", null, 74], ["1 segundo", VERDE, 118]], 60),
};
ROT_.plata.userData.maxY = 1770;
const GUIAS = [crearGuia()];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 1.85, 6.6, 0, 1.42, 0.5, 38.6];                // EL ENCUADRE MADRE (P1, P3, Q2, Q4): idéntico
const CAM_2 = [0.0, 1.5, 4.25, 0.0, 1.5, 0.4, 36];
const CAM_2W = [0.2, 1.5, 4.25, 0.2, 1.5, 0.4, 36];
const CAM_4 = [0.02, 1.4, 4.75, 0.02, 1.24, 0.6, 38];
const CAM_M = [MX + 0.05, 1.6, 1.75, MX + 0.05, 0.06, 0.12, 40];   // el motor (P4i y Q2i, idéntico)
const CAM_4O = [0.53, 1.45, 3.4, 0.57, 1.4, 0.5, 36];
const CAM_4F = [0, 1.5, 5.25, 0, 1.55, 0.8, 38];
const CAM_4E = [0.58, 1.42, 2.75, 0.58, 1.42, 0.5, 34];
const CAM_5A = [0.72, 0.5, 4.75, 1.08, 1.5, 2.5, 36];
const CAM_5B = [1.06, 2.0, 10.0, 1.06, 1.0, 2.4, 38];
const CAM_5Q = [1.42, 1.35, 9.2, 1.42, 1.28, 2.0, 32.5];
const CAM_K = [KX - 0.02, 1.5, 2.5, KX - 0.02, 1.46, 0, 43];
const CAM_KG = [KX + 0.5, 1.2, 3.2, KX + 0.92, 0.95, 0, 40];
const CAM_C = [1.1, 1.05, 6.0, 1.1, 0.96, 2.5, 36.5];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p2, 0.035)],
  ["P2", T.p2, fijo(T.p2, CAM_2, T.p2w)],
  ["P2w", T.p2w, fijo(T.p2w, CAM_2W, T.p3)],
  ["P3", T.p3, fijo(0, CAM_0, 1, 0.0)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p4i)],
  ["P4i", T.p4i, fijo(T.p4i, CAM_M, T.p4o, 0.1)],
  ["P4o", T.p4o, fijo(T.p4o, CAM_4O, T.p4f)],
  ["P4f", T.p4f, fijo(T.p4f, CAM_4F, T.p5, 0.03)],
  ["P5", T.p5, "playa"],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_K, T.q1g)],
  ["Q1g", T.q1g, fijo(T.q1g, CAM_KG, T.q1t)],
  ["Q1t", T.q1t, "cel"],
  ["Q2", T.q2, fijo(0, CAM_0, 1, 0.0)],
  ["Q2i", T.q2i, fijo(T.q2i, CAM_M, T.q2o, 0.1)],
  ["Q2o", T.q2o, fijo(T.q2o, CAM_4O, T.q2t)],
  ["Q2t", T.q2t, "tablet"],
  ["Q3", T.q3, "tablet"],
  ["Q4", T.q4, fijo(T.q4, CAM_0, T.q4e, 0.02)],
  ["Q4e", T.q4e, fijo(T.q4e, CAM_4E, T.q4r, 0.06)],
  ["Q4r", T.q4r, fijo(0, CAM_0, 1, 0.0)],
  ["Q4f", T.q4f, "giro"],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.012)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
