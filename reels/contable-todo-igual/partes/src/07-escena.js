// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// el audio de WhatsApp de Marcelo: la cara, la onda con el play y lo que dice debajo
function crearAudio(lineas, dur, px = 74) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const anchoT = Math.max(700, ...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), Wg = Math.round(anchoT + px * 1.1), arr = 150, H = Math.round(arr + lineas.length * px * 1.22 + px * 0.6);
  return crearTarjeta(Wg, H, (x, w) => {
    avatarCirc(x, 80, 78, 56); x.fillStyle = "#3fa60a"; x.beginPath(); x.moveTo(162, 40); x.lineTo(222, 76); x.lineTo(162, 112); x.closePath(); x.fill();
    semilla = 77; for (let bx = 250, i = 0; bx < w - 160; bx += 19, i++) { const hh = 18 + Math.abs(Math.sin(i * 0.9) * 46) + az() * 22; x.fillStyle = "#16243d"; rr(x, bx, 76 - hh / 2, 11, hh, 5); }
    x.fillStyle = "#16243d"; x.textAlign = "right"; x.textBaseline = "middle"; x.font = F(800, 48); x.fillText(dur, w - 34, 78); x.fillStyle = "#d9d7c9"; x.fillRect(30, arr - 6, w - 60, 5);
    lineas.forEach((l, i) => textoSel(x, l, w / 2, arr + px * 0.82 + i * px * 1.22, px));
  });
}
G2("a1", ["Marcelo,", "¿alguna novedad", "[para los sueldos?]"], 72, [1, 2]); GL.a1a = crearGlobo(["Marcelo,"], 88);
GL.m2 = crearGlobo(["[Todo igual.]"], 128);
GL.u3a = crearAudio(["Adri, una pavada:"], "0:03"); GL.u3 = crearAudio(["Adri, una pavada:", "[Nadia faltó una semana.]"], "0:03", 64);
GL.u4 = crearAudio(["Ah, y Brian hizo", "[horas extra.]"], "0:02");
GL.u14a = GL.u3a; GL.u14 = crearAudio(["Adri, una pavada:", "[¿les guardo bizcochos?]"], "0:03", 66);
GL.m5 = crearGlobo(["Adri, [me sobra uno.]"], 78);
GL.a6 = crearGlobo(["[¿Rodrigo?]"], 124);
GL.m7 = crearGlobo(["Se fue", "[en setiembre.]"], 100);
G2("a8", ["¡Me dijiste", "[«todo igual»!]"], 100, [1]);
G2("m9", ["Y sí.", "El mes pasado", "[también me sobró.]"], 78, [1, 2]); GL.m9a = crearGlobo(["Y sí."], 130); GL.m9 = crearGlobo(["El mes pasado", "[también me sobró.]"], 80);
GL.m11 = crearGlobo(["Ah, [no.]"], 140);
GL.a12 = crearGlobo(["Lucas, la baja", "[de Rodrigo.]"], 92);
GL.l13 = crearGlobo(["Voy."], 104);
GL.m15 = crearGlobo(["No sobró", "[ninguno.]"], 104);
GL.r16 = crearGlobo(["Marce,", "[¿hay lugar?]"], 104);
G2("m17", ["Adri.", "[Tengo una novedad.]"], 82, [1]); GL.m17a = crearGlobo(["Adri."], 120);
const ROT_ = {
  p4a: crearRotulo([["Corregir, imprimir", null, 64], ["y ensobrar, 2 veces:", null, 64], ["3 horas =", null, 64], ["$ 4.500", ROJO, 128]], 50),
  p4b: crearRotulo([["Marcelo paga por mes:", null, 66], ["$ 4.500", "#efeee5", 132]], 56),
  q2: crearRotulo([["Al que no contestó,", null, 68], ["le vuelve a escribir solo", VERDE, 68]], 60),
  q3: crearRotulo([["Sueldos de Marcelo:", null, 72], ["hechos 1 vez", VERDE, 108]], 60),
};
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_1 = [0.08, 1.6, 4.25, 0.03, 1.42, 0, 39];                         // P1: Adriana y Lucas atrás
const CAM_2 = [0.04, 1.62, 4.0, 0.0, 1.36, 0, 38];                          // Q2: Adriana, el monitor de espaldas y Lucas
const CAM_E = [0.28, 1.98, 4.3, 0.17, 1.1, 0, 38];                         // el encuadre "estudio-puerta": P2 = P3 = Q3
const CAM_4 = [0.0, MESA_Y + 2.62, 0.9, 0.0, MESA_Y, 0.5, 42];                        // los sobres, desde arriba
const CAM_B = [PX - 0.02, 1.62, 3.75, PX - 0.12, 1.44, 0, 37];                // el encuadre de la panadería: P1b = Q1 = Q1t = Q1a = Q4p
const CAM_5A = [PX + 0.0, 1.6, 4.6, PX + 0.16, 1.36, 0.4, 38];
const CAM_5 = [PX + 0.2, 1.6, 4.6, PX + 0.16, 1.38, 0.4, 38];              // Marcelo y Adriana: P5 = Q4 = Q4n
const CAM_5M = [PX - 0.1, 1.56, 3.3, PX - 0.2, 1.45, 0, 37];             // Marcelo, medio, con el delantal atrás
const CAM_5R = [PX - 0.38, 1.5, 3.25, PX - 0.4, 1.32, 0, 39];             // los dos recibos juntos
const CAM_5X = [PX + 0.46, 1.45, 3.75, PX + 0.8, 1.38, 0.66, 36];             // Adriana, medio
const CAM_R = [PX + 0.05, 1.5, -0.2, PX + 0.34, 1.44, 3.0, 40];             // Rodrigo en la puerta, desde el mostrador
const CAM_C = [0.12, 1.32, 4.15, 0.06, 0.84, 0.4, 38];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_1, T.p1b, 0.06)],
  ["P1b", T.p1b, fijo(T.p1b, CAM_B, T.p2, 0.04)],
  ["P2", T.p2, fijo(0, CAM_E, 1, 0.0)],
  ["P3", T.p3, fijo(0, CAM_E, 1, 0.0)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p5a, 0.02)],
  ["P5a", T.p5a, fijo(T.p5a, CAM_5A, T.p5, 0.03)],
  ["P5", T.p5, fijo(T.p5, CAM_5, T.p5i, 0.04)],
  ["P5i", T.p5i, "recibo"],
  ["P5m", T.p5m, fijo(T.p5m, CAM_5M, T.p5x, 0.03)],
  ["P5x", T.p5x, fijo(T.p5x, CAM_5X, T.p5p, 0.03)],
  ["P5p", T.p5p, [[T.p5p, ...CAM_5M], [T.saca + 0.15, ...CAM_5M], [T.saca + 0.7, ...CAM_5R], [T.p5f, ...push(CAM_5R, 0.04)]]],
  ["P5f", T.p5f, fijo(T.p5f, push(CAM_5X, 0.06), P1, 0.14)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_B, 1, 0.0)],
  ["Q1m", T.q1m, "cel"],
  ["Q1t", T.q1t, fijo(0, CAM_B, 1, 0.0)],
  ["Q1n", T.q1n, "cel"],
  ["Q1a", T.q1a, fijo(T.q1a, push(CAM_B, 0.08), T.q1c, 0.05)],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, fijo(T.q2, CAM_2, T.q2p, 0.03)],
  ["Q2p", T.q2p, "panel"],
  ["Q3", T.q3, fijo(0, CAM_E, 1, 0.0)],
  ["Q4", T.q4, fijo(T.q4, CAM_5, T.q4r, 0.03)],
  ["Q4r", T.q4r, fijo(T.q4r, CAM_R, T.q4p, 0.06)],
  ["Q4p", T.q4p, fijo(T.q4p, CAM_B, T.q4i, 0.05)],
  ["Q4i", T.q4i, "cel"],
  ["Q4n", T.q4n, fijo(T.q4n, CAM_5, T.c, 0.08)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.015)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
