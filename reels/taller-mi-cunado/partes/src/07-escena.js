// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1a = crearGlobo(["Mi cuñado dice"], 84); GL.w1b = crearGlobo(["Mi cuñado dice", "que es [la batería.]"], 76);
GL.o2 = crearGlobo(["¿Es [mecánico?]"], 84);
GL.w3 = crearGlobo(["Tiene [auto.]"], 104);
GL.o4 = crearGlobo(["¿La [medimos?]"], 88);
GL.w5 = crearGlobo(["Ya la miró [él.]"], 88);
GL.w6b = crearGlobo(["Mi cuñado dice que", "es [el alternador.]"], 72);
GL.w7b = crearGlobo(["Mi cuñado dice", "que es [el burro.]"], 76);
GL.m8a = crearGlobo(["Jefe…"], 88); GL.m8b = crearGlobo(["¿Y [esa luz?]"], 96);
GL.o9 = crearGlobo(["¿Y [esto?]"], 110);
GL.w10 = crearGlobo(["Me lo puso", "[mi cuñado.]"], 92);
GL.w11 = crearGlobo(["Dice que {no gasta nada.}"], 68);
GL.o13a = crearGlobo(["[Anotado.]"], 92); GL.o13b = crearGlobo(["Ahora [miramos.]"], 76);
GL.m14a = crearGlobo(["El auto, [apagado.]"], 80); GL.m14b = crearGlobo(["El parlante, {no.}"], 84);
GL.w15b = crearGlobo(["Mi cuñado dice que", "era [el parlante.]"], 72);
GL.o16 = crearGlobo(["Sabe, [tu cuñado.]"], 70);
const ROT_ = {
  plata: crearTarjeta(900, 300, (x, w) => { x.textBaseline = "middle"; x.textAlign = "center"; x.font = F(800, 51); x.fillStyle = "#efeee5"; x.fillText("5 horas sacando lo que no era", w / 2, 62); const P = [["$ 8.000", 124], [" sin cobrar", 54]], an = P.map(([s, p]) => { x.font = F(900, p); return x.measureText(s).width; }); let X = (w - an[0] - an[1]) / 2; x.textAlign = "left"; x.fillStyle = ROJO; P.forEach(([s, p], i) => { x.font = F(900, p); x.fillText(s, X, i ? 214 : 194); X += an[i]; }); }, { fondo: "#16243d", borde: C.red }),
  cobrado: crearTarjeta(900, 300, (x, w) => { x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(800, 60); x.fillText("1 hora y media de trabajo", w / 2, 66); const P = [["$ 2.400", 124], [" cobrado", 54]], an = P.map(([s, p]) => { x.font = F(900, p); return x.measureText(s).width; }); let X = (w - an[0] - an[1] - 78) / 2; x.textAlign = "left"; x.fillStyle = VERDE; P.forEach(([s, p], i) => { x.font = F(900, p); x.fillText(s, X, i ? 214 : 194); X += an[i]; }); tilde(x, X + 46, 204, 56, VERDE, 16); }, { fondo: "#16243d", borde: C.g }),
  bat: crearTarjeta(760, 210, (x, w) => { x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(800, 66); x.fillText("Batería nueva:", w / 2, 62); x.font = F(900, 92); x.fillText("$ 6.900", w / 2, 150); }, { fondo: "#16243d", borde: C.cr }),
  alt: crearRotulo([["Alternador:", null, 54], ["anda bien", VERDE, 62]], 50), bur: crearRotulo([["Burro:", null, 54], ["anda bien", VERDE, 62]], 50),
  visor: crearTarjeta(690, 392, (x, w) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 392); x.fillStyle = "#f3f0e2"; rr(x, 22, 22, w - 44, 196, 26); x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#0b1220"; x.font = F(900, 190); x.fillText("1,2 A", w / 2, 128); x.fillStyle = "#efeee5"; x.font = F(800, 52); x.fillText("Con el auto apagado", w / 2, 266); x.fillStyle = VERDE; x.font = F(800, 46); x.fillText("Lo normal: menos de 0,1 A", w / 2, 338); }, { fondo: "#16243d", borde: C.g }),
  cun: crearRotulo([["El cuñado", VERDE, 70]], 56),
};
ROT_.plata.userData.minY = ROT_.cobrado.userData.minY = 128;
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 1.85, 6.95, 0, 1.42, 0.5, 38.6];                // EL ENCUADRE MADRE (P1, P3, P4, P5, Q1, Q5, Q6): idéntico
const CAM_2 = [0, 1.55, 5.3, 0, 1.44, 0.5, 36];                  // P2: Óscar y Walter, medio
const CAM_V = [MX + 0.57, 2.1, 0.95, MX + 0.57, 0.0, -0.1, 41];  // P2i: el vano, desde arriba
const CAM_5I = [0, 1.45, 4.1, 0, 1.28, 0, 40];                   // P5i: el baúl
const CAM_5W = [-0.07, 1.5, 4.85, -0.07, 1.38, 0.4, 37];         // P5w, P5v: Walter y el parlante
const CAM_M5 = [MX2, 1.5, 6.1, MX2, 1.34, 0.5, 38];              // P5m, Q5m: Óscar y Maxi de cuerpo entero
const CAM_O5 = [OSC_M.x + 0.02, 1.5, 3.3, OSC_M.x + 0.02, 1.47, 0.6, 36];   // P5o
const CAM_Q2 = [-0.11, 1.45, 4.9, -0.11, 1.24, 0.4, 38];           // Q2
const CAM_K = [KX - 0.02, 1.5, 2.5, KX - 0.02, 1.46, 0, 43];
const CAM_C = [0, 1.45, 4.8, 0, 1.16, 1.0, 36];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p2, 0.01)],
  ["P2", T.p2, fijo(T.p2, CAM_2, T.p2i, 0.04)],
  ["P2i", T.p2i, fijo(T.p2i, CAM_V, T.p3, 0.06)],
  ["P3", T.p3, fijo(0, CAM_0, 1, 0.0)],
  ["P4", T.p4, fijo(0, CAM_0, 1, 0.0)],
  ["P5", T.p5, fijo(0, CAM_0, 1, 0.0)],
  ["P5i", T.p5i, fijo(T.abre, CAM_5I, T.p5w, 0.1)],
  ["P5w", T.p5w, fijo(T.p5w, CAM_5W, T.p5m, 0.03)],
  ["P5m", T.p5m, fijo(T.p5m, CAM_M5, T.p5v, 0.02)],
  ["P5v", T.p5v, fijo(T.p5v, CAM_5W, T.p5o, 0.03)],
  ["P5o", T.p5o, fijo(T.p5o, CAM_O5, P1, 0.05)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_0, T.q1t, 0.008)],
  ["Q1t", T.q1t, "tablet"],
  ["Q2", T.q2, fijo(T.q2, CAM_Q2, T.q3, 0.05)],
  ["Q3", T.q3, fijo(T.q3, CAM_K, T.q3c)],
  ["Q3c", T.q3c, "cel"],
  ["Q4", T.q4, "cel"],
  ["Q4b", T.q4b, "cel"],
  ["Q5", T.q5, fijo(T.q5, CAM_0, T.q5m, 0.008)],
  ["Q5m", T.q5m, fijo(T.q5m, CAM_M5, T.q6, 0.02)],
  ["Q6", T.q6, fijo(0, CAM_0, 1, 0.0)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.015)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
