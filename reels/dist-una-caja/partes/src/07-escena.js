// ================= GLOBOS Y RÓTULOS =================
const GL = {}; const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.r1 = crearGlobo(["¿Y la [carga?]"], 100);
GL.u2 = crearGlobo(["Ahí."], 120);
GL.r3 = crearGlobo(["¿Sola?"], 130);
GL.n4 = crearGlobo(["Se la prometí", "a [Graciela.]"], 88);
GL.r5 = crearGlobo(["A Graciela", "[no se le dice que no.]"], 76);
GL.u6 = crearGlobo(["Perdón."], 100);
GL.g7 = crearGlobo(["¿Viene", "[adelante?]"], 84);
GL.u8 = crearGlobo(["Atrás", "[se mareaba.]"], 104);
G2("g9", ["Rubén, ¡qué servicio!", "[Mañana te pido otra.]"], 66, [1]);
GL.n10 = GL.r5;
GL.g12 = crearGlobo(["Una de [aceitunas.]"], 78);
GL.toc = crearGlobo(["[¡TOC!]"], 96);
GL.r13 = crearGlobo(["Se le dice", "[cuánto falta.]"], 92);
G2("g14", ["¡La [harina!]", "Me olvidaba."], 100, [1]);
GL.u15 = crearGlobo(["Atrás", "[no hay lugar.]"], 82);
GL.n16 = crearGlobo(["Ruso,", "[¿me llevás?]"], 92);
GL.u17 = crearGlobo(["Te faltan", "[diez mil.]"], 124);
const ROSA = "#f29a8c";
const ROT_ = { plata: crearRotulo([["El viaje cuesta:", null, 62], ["$ 4.200", ROSA, 150], ["La caja deja:", null, 62], ["$ 300", ROSA, 150]], 60, 0xc7655b) };
// ================= CÁMARAS =================
let planoActual = "P1";
const PISO_W = V3(MX + 0.18, 0.15, 0.3);                                        // la cajita que quedó en el piso (Q3p)
const CAM_0 = [MX, 1.72, 5.85, MX, 1.72, -0.7, 41.5];                 // EL ENCUADRE MADRE (P1 y Q3)
const CAM_I = [MX + 0.06, 2.12, -3.45, MX + 0.02, 1.36, 0.4, 50];               // desde el fondo del camión
const CAM_1N = [MX, 1.6, 4.35, MX, 1.6, 0.5, 46];
const CAM_3C = [MX + 0.05, 1.75, 4.2, MX, 2.0, -0.5, 54];
const CAM_2I = [MX + 0.74, 2.85, -0.95, MX - 0.1, 1.05, -2.75, 54];              // adentro, desde arriba, junto a las puertas
const CAM_2J = [MX - 0.74, 2.85, -0.95, MX + 0.36, 1.05, -2.75, 54];
const CAM_2C = [BX + 0.72, 1.66, 2.55, BX + 0.3, 1.58, 0.0, 44];                // la cabina de frente
const CAM_2M = [BX + 0.62, 1.6, 2.1, BX + 0.46, 1.56, 0.1, 40];
const CAM_V = [BX + 0.98, 1.74, 1.72, BX - 0.99, 1.19, -0.02, 52];                 // LA VENTANILLA (P3, Q4 y Q5), desde el lado del volante
const CAM_U = [BX - 0.3, 1.62, 2.1, BX + 0.5, 1.72, 0.05, 43];                  // primer plano del Ruso
const CAM_X = [CX + 0.42, 1.55, 9.4, CX + 0.42, 1.42, 2.6, 25];                 // Q5x: arranca; el camión se va y Nico queda en la vereda
const CAM_4A = [CX + 0.05, 1.62, 3.0, CX + 0.05, 1.5, 0.6, 50], CAM_4B = [MX + 0.0, 1.56, 3.4, MX, 1.38, 0.7, 38];   // la partida: arriba Graciela, abajo los dos
const CAM_4R = [MX + 0.05, 1.5, 4.1, MX + 0.02, 1.16, 0.7, 47];
const CAM_Q1 = [CX + 0.28, 1.52, 3.05, CX + 0.03, 1.66, 0.4, 45];
const CAM_1B = [OX + 0.02, 1.6, 0.7, OX + 0.02, 1.46, -2.3, 46];
const CAM_2G = [CX - 0.1, 1.55, 2.6, CX + 0.04, 1.54, 0.5, 45];
const CAM_3P = [MX + 0.24, 0.44, -1.1, MX + 0.14, 0.82, 1.3, 65];
const CAM_C = [MX - 0.02, 1.52, 3.6, MX - 0.02, 1.08, 1.2, 47];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  ["P1", 0, fijo(0, CAM_0, T.p1i, 0.025)],
  ["P1i", T.p1i, fijo(T.p1i, CAM_I, T.p1n, 0.06)],
  ["P1n", T.p1n, fijo(T.p1n, CAM_1N, T.p2a, 0.03)],
  ["P2a", T.p2a, fijo(T.p2a, push(CAM_I, 0.06), T.p2i, 0.03)],
  ["P2i", T.p2i, fijo(T.p2i, CAM_2I, T.p2c, 0.03)],
  ["P2c", T.p2c, fijo(T.p2c, CAM_2C, T.p2j, 0.05)],
  ["P2j", T.p2j, fijo(T.p2j, CAM_2J, T.p2m, 0.03)],
  ["P2m", T.p2m, fijo(T.p2m, CAM_2M, T.p3, 0.06)],
  ["P3", T.p3, fijo(T.p3, CAM_V, T.p3u, 0.01)],
  ["P3u", T.p3u, fijo(T.p3u, CAM_U, T.p3g, 0.06)],
  ["P3g", T.p3g, fijo(T.p3g, CAM_V, T.p4, 0.01)],
  ["P4a", T.p4, "partida"],
  ["P4r", T.p4r, fijo(T.p4r, CAM_4R, P1, 0.06)],
  ["Q1", T.q1, fijo(T.q1, CAM_Q1, T.q1c, 0.06)],
  ["Q1c", T.q1c, "cel"],
  ["Q1b", T.q1b, fijo(T.q1b, CAM_1B, T.q2, 0.05)],
  ["Q2c", T.q2, "cel"],
  ["Q2g", T.q2g, fijo(T.q2g, CAM_2G, T.q2d, 0.05)],
  ["Q2d", T.q2d, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_0, T.cierra, 0.025)],
  ["Q3c", T.cierra, fijo(T.cierra, CAM_3C, T.q3p, 0.05)],
  ["Q3p", T.q3p, fijo(T.q3p, CAM_3P, T.q4p, 0.012)],
  ["Q4p", T.q4p, "cel"],
  ["Q4", T.q4, fijo(T.q4, CAM_V, T.q4u, 0.01)],
  ["Q4u", T.q4u, fijo(T.q4u, CAM_U, T.q5, 0.05)],
  ["Q5", T.q5, fijo(T.q5, CAM_V, T.q5u, 0.01)],
  ["Q5u", T.q5u, fijo(T.q5u, CAM_U, T.q5x, 0.06)],
  ["Q5x", T.q5x, fijo(T.q5x, CAM_X, T.c, 0.02)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.03)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= LO QUE SE MUEVE =================
// la cajita suelta en el camión: por tabla de claves [t, x, z, giro]; pega contra la pared en T.toc1 / T.toc2 y rebota poco
const XP = CJ.W / 2 - 0.1 - CB.x / 2 - 0.03;
function cajaSuelta(t, pa) {
  const [K, tc] = pa === "P2i" ? [[[T.p2i, 0.42, -2.1, 0.5], [T.toc1, -XP + 0.02, -3.35, -0.55], [T.toc1 + 0.16, -XP + 0.16, -3.3, -0.36], [T.p2c, -XP + 0.12, -3.26, -0.34]], T.toc1] : [[[T.p2j, -0.08, -3.0, -0.34], [T.toc2, XP - 0.02, -2.75, 0.5], [T.toc2 + 0.14, XP - 0.15, -2.8, 0.34], [T.p2m, XP - 0.12, -2.8, 0.32]], T.toc2];
  let i = 0; while (i + 1 < K.length - 1 && K[i + 1][0] <= t) i++; const u = sg(t, K[i][0], K[i + 1][0]), e = i === 0 ? u * u * (0.6 + 0.4 * u) : eo(u), v = lerpV(K[i].slice(1), K[i + 1].slice(1), e);
  const h = t > tc ? 0.035 * Math.exp(-(t - tc) * 14) * Math.abs(Math.sin((t - tc) * 22)) : 0;
  return { x: MX + v[0], y: CJ.piso + 0.008 + h, z: v[1], g: v[2], r: t > tc ? 0.16 * Math.exp(-(t - tc) * 9) * Math.sin((t - tc) * 18) : 0 };
}
const viraje = (t) => (t < T.p2c - 0.02 ? eio(sg(t, T.p2i - 0.2, T.p2i + 0.35)) : t < T.p2j - 0.25 ? 1 - 1.2 * eio(sg(t, T.p2c + 0.1, T.p2j - 0.25)) : -0.2 - 0.8 * eio(sg(t, T.p2j - 0.25, T.p2j + 0.2)) + (t > T.p2m ? 0.7 * sg(t, T.p2m, T.p2m + 0.3) : 0));
// P3g: del asiento a las manos del Ruso y a la ventanilla (mundo, la base de la caja)
const cajaGpos = (t) => { const a = eio(sg(t, T.alza, T.alza + 0.26)), b = eio(sg(t, T.alza + 0.2, T.p4 - 0.02)); return V3(BX + lerp(lerp(PUESTO.x, PUESTO.x + 0.08, a), -0.84, b), lerp(lerp(PUESTO.y, 0.8, a), 0.95, b), PUESTO.z + 0.02 * a); };
const corre = (t) => 6.5 * Math.pow(Math.max(0, t - T.q5x + 0.06), 1.6);        // Q5x: arranca; la calle corre hacia atrás
const T_FILA = (t) => (t - T.p2a) * 7.5 + 1.2;
