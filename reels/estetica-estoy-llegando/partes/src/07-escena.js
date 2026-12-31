// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G1 = (k, l, px) => (GL[k] = crearGlobo(l, px));
G1("c1", ["Lore,", "estoy", "[llegando.]"], 78); G1("l2", ["Dale, te espero."], 84);
G1("c3", ["Estoy en", "[la esquina.]"], 100); G1("l4", ["¿Qué", "[esquina?]"], 104); G1("c5", ["La [de casa.]"], 100);
G1("c6", ["¿Viste?", "Estaba", "[llegando.]"], 76);
G1("c7a", ["Qué lleno, Lore."], 88); G1("c7", ["¿Venís [atrasada?]"], 84);
G1("n8", ["Estoy [llegando.]"], 88); G1("m9", ["Estoy [llegando.]"], 88); G1("k10", ["Estoy en [la esquina.]"], 80);
G1("c13", ["Llego tarde. Pero [llego.]"], 58); G1("c12", ["¿Cómo [sabe?]"], 104); G1("l14", ["Tenemos", "[25 minutos.]"], 92);
G1("l15a", ["Quince y", "veinticinco."], 80); G1("l15", ["[En punto.]"], 100);
G1("c16", ["¿Y la gente?"], 104); G1("l17", ["[Llegando.]"], 112); G1("n18", ["Ni me [senté.]"], 104);
G1("c19", ["[La tuya.]"], 88); G1("l20", ["Estoy", "[llegando.]"], 100);
const ROT_ = {
  plata1: crearRotulo([["25 min tarde: un turno menos", null, 56], ["$ 1.800", "#f08476", 150]], 60),
  plata: crearRotulo([["25 min tarde: un turno menos", null, 56], ["$ 1.800", "#f08476", 150], ["Uno por semana:", null, 56], ["$ 7.200 al mes", "#f08476", 88]], 60),
  q1: crearRotulo([["No sabe: pregunta.", VERDE, 90]], 74),
  q2: crearRotulo([["Si a alguna le cambia", null, 74], ["la hora, le avisa", VERDE, 86]], 64),
  q5: crearRotulo([["Turno de Carolina:", null, 52], ["9:00", null, 74]], 50),
  en: crearRotulo([["Al trabajo:", null, 50]], 44), em: crearRotulo([["Al dentista:", null, 50]], 44), ek: crearRotulo([["A la hija:", null, 50]], 44),
};
// ================= CÁMARAS =================
const _m = new THREE.Vector3();
// ---- cámara ----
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
// entre dos cuadros clave, con aceleración y sin pasarse (para el push-in que se queda quieto)
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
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
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
let planoActual = "P1";
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 160), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 160);   // las dos mitades de P1
const CAM_P1A = [XG + 0.05, 1.62, 3.0, XG + 0.02, 1.71, 0, 41], CAM_P1B = [XC - 0.2, 1.45, 2.55, XC - 0.2, 1.47, 0, 32];
const CAM_CASA = [XC - 0.02, 1.42, 3.0, XC - 0.02, 1.38, 0, 45], CAM_CASA2 = [XC - 0.02, 1.5, 2.8, XC - 0.02, 1.46, 0, 43];
const cerca = (X) => [X + 1.35, 1.42, 2.15, X - 0.02, 1.42, 0, 43], lejos = (X) => [X - 1.3, 1.5, 5.1, X + 0.62, 1.7, 0, 48.5];
const CAM_PUERTA = [XE.local - 1.45, 1.42, 2.75, XE.local + 1.0, 1.5, 0, 46];      // P2s: Lorena se asoma (de frente a la ochava)
const CAM_4 = [XS + 0.36, 1.5, 3.95, XS + 0.36, 1.46, ZP, 50];           // la puerta de vidrio (P3 y Q3)
const CAM_3 = [XG - 0.1, 1.42, 3.4, XG - 0.12, 1.36, ZP, 43];          // la puerta del gabinete (P4 y Q4)
const CAM_4B = [0.78, 1.95, 4.3, 0.8, 1.12, 0.1, 52];                 // por encima del hombro de Carolina: el banco (P4b y Q4b)
const CAM_4S = [LOR_4.x + 0.02, 1.45, 2.6, LOR_4.x + 0.02, 1.42, 0.6, 42];
const CAM_5 = [0.78, 1.3, 4.4, 0.78, 1.06, 0, 57];                     // los tres, de frente
const CAM_Q2 = [LOR_T.x + 0.05, 1.45, 3.7, LOR_T.x + 0.05, 1.32, 0.9, 45], CAM_Q2R = [LOR_T.x + 0.31, 1.45, 4.1, LOR_T.x + 0.35, 1.36, 0.8, 50];
const CAM_Q4C = [0.5, 1.42, 4.0, 0.52, 1.26, 0.2, 52.5];
const CAM_L1 = [XL + 0.05, 1.45, 2.85, XL + 0.02, 1.44, 0, 43], CAM_L2 = [XL, 1.47, 2.6, XL, 1.46, 0, 43];
const CAM_C = [0.68, 2.35, 4.6, 0.68, 1.03, 2.0, 50];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
// el plano que se abre: 0,3 s igual al de cerca, medio segundo de viaje, y queda
const abre = (t0, a, X, t1) => ({ abre: 1, C: [[t0, ...push(cerca(X), 0.04)], [a, ...push(cerca(X), 0.04)], [a + 0.5, ...lejos(X)], [t1, ...lejos(X)]] });
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_CASA, T.p2, 0.0)],
  ["P2", T.p2, fijo(T.p2, cerca(XE.casa), T.p2s, 0.04)],
  ["P2s", T.p2s, fijo(T.p2s, CAM_PUERTA, T.p2e, 0.04)],
  ["P2e", T.p2e, abre(T.p2e, T.abre, XE.casa, T.p3)],
  ["P3", T.p3, fijo(T.p3, CAM_4, T.p4, 0.04)],
  ["P4", T.p4, fijo(T.p4, CAM_3, T.p4b, 0.05)],
  ["P4b", T.p4b, fijo(T.p4b, CAM_4B, T.p4s, 0.04)],
  ["P4s", T.p4s, fijo(T.p4s, CAM_4S, T.p5, 0.07)],
  ["P5", T.p5, [[T.p5, ...CAM_5], [T.sk, ...CAM_5], [T.rot, ...push(CAM_5, 0.03, 0)], [P1, ...push(CAM_5, 0.03, 0)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_CASA, T.q1c, 0.04)],
  ["Q1c", T.q1c, "pantalla"],
  ["Q1r", T.q1r, fijo(T.q1r, CAM_CASA2, T.q1d, 0.05)],
  ["Q1d", T.q1d, "pantalla"],
  ["Q2", T.q2, fijo(T.q2, CAM_Q2, T.q2i, 0.04)],
  ["Q2i", T.q2i, "pantalla"],
  ["Q2r", T.q2r, fijo(T.q2r, CAM_Q2R, T.q3, 0.03)],
  ["Q3", T.q3, { abre: 1, C: [[T.q3, ...CAM_4], [T.l15 + CORTE.l15 - 0.12, ...push(CAM_4, 0.03)], [T.l15 + CORTE.l15 + 0.3, XS + 0.35, 1.5, 3.78, XS + 0.355, 1.5, ZP, 49], [T.q4, XS + 0.35, 1.5, 3.78, XS + 0.355, 1.5, ZP, 49]] }],
  ["Q4", T.q4, fijo(T.q4, CAM_3, T.q4b, 0.05)],
  ["Q4b", T.q4b, fijo(T.q4b, CAM_4B, T.q4c, 0.04)],
  ["Q4c", T.q4c, fijo(T.q4c, CAM_Q4C, T.q5, 0.04)],
  ["Q5", T.q5, fijo(T.q5, cerca(XE.local), T.q5s, 0.04)],
  ["Q5s", T.q5s, fijo(T.q5s, CAM_L1, T.q5e, 0.04)],
  ["Q5e", T.q5e, abre(T.q5e, T.abre2, XE.local, T.q5f)],
  ["Q5f", T.q5f, fijo(T.q5f, CAM_L2, T.c, 0.07)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.0)],
];
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
