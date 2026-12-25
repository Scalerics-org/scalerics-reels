// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G1 = (k, l, px) => (GL[k] = crearGlobo(l, px));
G1("l1", ["[¿María?]"], 118);
for (const k of ["j2", "n3", "c4"]) G1(k, ["¡Yo!"], 88);
G1("l5", ["¿Qué", "[María?]"], 104);
G1("j6", ["María [José.]"], 104); G1("n7", ["María [Noel.]"], 104); G1("c8", ["María", "[del Carmen.]"], 104);
G1("l9", ["Acá dice [María.]"], 92);
G1("n10a", ["Llamé el lunes."], 84); G1("n10b", ["Me dijiste:"], 84); G1("n10", ["Me dijiste:", "[ya te tengo.]"], 92);
G1("j11", ["A mí también."], 88);
G1("l12a", ["Claro."], 104); G1("l12", ["María", "[ya estaba.]"], 100);
G1("c13a", ["Divina."], 118); G1("c13", ["Pero yo venía", "[a depilarme.]"], 94);
G1("m15a", ["Perdón."], 100); G1("m15b", ["Yo tenía", "a las tres."], 96); G1("m15", ["[Mario.]"], 150);
G1("l16", ["Era [una o.]"], 120);
G1("la", ["a"], 130); G1("lo", ["[o]"], 170);
G1("n18a", ["A las tres,", "ocupado."], 96); G1("n18", ["A las cuatro, entonces."], 68);
G1("l19", ["[¿Mario?]"], 118); G1("m20", ["Con [o.]"], 130); G1("l21a", ["Con [o.]"], 110); G1("l21", ["Limpieza facial, una hora."], 64);
G1("l22", ["¿María [Noel?]"], 100); G1("l23", ["¿María [José?]"], 100);
G1("l24", ["¿Y la", "[depilación?]"], 104);
G1("c25a", ["También."], 118); G1("c25", ["La mascarilla", "[la agregué yo.]"], 92);
const ROT_ = {
  plata1: crearRotulo([["Se fueron 2 sin atenderse", null, 66]], 70), plata: crearRotulo([["Se fueron 2 sin atenderse", null, 66], ["$ 3.200", "#f08476", 178]], 70),
  q1: crearRotulo([["Reserva sola", VERDE, 92], ["y le llega por WhatsApp", null, 60]], 70),
  q2: crearRotulo([["Quién, para qué", null, 88], ["y cuánto dura", VERDE, 88]], 60),
  q3: crearRotulo([["Una María por vez", VERDE, 96]], 84),
  q4: crearRotulo([["Se fueron: 0", VERDE, 128]], 90),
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
const CAM_0 = [0.38, 1.66, 6.5, 0.38, 1.4, 0, 44.5];          // el plano base: cuadro 0, Q2 y Q3
const uno = (i, d = 2.75, dy = 0) => [XB[i] - 0.18, 1.42 + dy, d, XB[i], 1.4 + dy, 0.2, 36];
const CAM_2 = [0.3, 1.5, 4.8, 0.42, 1.26, 0, 46];
const CAM_2L = [0.5, 1.5, 4.3, 0.76, 1.32, 1.0, 49];
const CAM_3 = [XG + 0.1, 1.36, 2.7, XG + 0.08, 1.27, ZP, 42];           // la puerta del gabinete (P3 y Q4)
const CAM_4 = [XS - 0.06, 1.42, 3.05, XS - 0.0, 1.14, ZP, 48];
const CAM_5 = [1.16, 1.2, 3.3, 1.18, 1.1, -0.1, 47];
const CAM_5R = [1.16, 1.18, 3.1, 1.18, 1.06, -0.1, 47];
const CAM_LIV = [LX0 - 0.12, 1.3, 2.75, LX0 + 0.02, 1.24, -0.2, 44];
const CAM_2M = [-0.06, 1.5, 3.75, -0.04, 1.28, 0.8, 47];
const CAM_4L = [LOR_4.x + 0.02, 1.45, 3.15, LOR_4.x + 0.02, 1.4, 0.6, 40];
const CAM_4R = [XG + 0.44, 1.42, 3.75, XG + 0.5, 1.2, -0.4, 41];
const CAM_C = [0.68, 2.35, 4.6, 0.68, 1.03, 2.0, 50];
const CAM_2B = [0.95, 1.28, 3.75, 1.08, 1.06, -0.1, 43];       // Mario solo en el banco vacío
const CAM_3Q = [0.28, 1.5, 4.8, 0.32, 1.2, 0, 45];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1j, 0.0)],
  ["P1j", T.p1j, fijo(T.p1j, uno(1), T.p1n, 0.04)],
  ["P1n", T.p1n, fijo(T.p1n, uno(2), T.p1c, 0.04)],
  ["P1c", T.p1c, fijo(T.p1c, uno(0, 2.75, -0.05), T.p1i, 0.05)],
  ["P1i", T.p1i, "cuaderno"],
  ["P2", T.p2, fijo(T.p2, CAM_2, T.p2l, 0.05)],
  ["P2l", T.p2l, fijo(T.p2l, CAM_2L, T.p3, 0.05)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p4, 0.07)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p5, 0.05)],
  ["P5", T.p5, fijo(T.p5, CAM_5, T.p5i, 0.1)],
  ["P5i", T.p5i, "cuaderno"],
  ["P5r", T.p5r, fijo(T.p5r, CAM_5R, P1, 0.04)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_LIV, T.q1c, 0.08)],
  ["Q1c", T.q1c, "pantalla"],
  ["Q2", T.q2, fijo(T.q2, CAM_0, T.mlados, 0.09)],
  ["Q2b", T.mlados, fijo(T.mlados, CAM_2B, T.q2m, 0.05)],
  ["Q2m", T.q2m, fijo(T.q2m, CAM_2M, T.q2i, 0.05)],
  ["Q2i", T.q2i, "pantalla"],
  ["Q3", T.q3, fijo(T.q3, CAM_3Q, T.q3b, 0.03)],
  ["Q3b", T.q3b, fijo(T.q3b, CAM_3Q, T.q4, 0.03)],
  ["Q4", T.q4, fijo(T.q4, CAM_3, T.q4l, 0.05)],
  ["Q4l", T.q4l, fijo(T.q4l, CAM_4L, T.q4b, 0.08)],
  ["Q4b", T.q4b, fijo(T.q4b, CAM_3, T.q4i, 0.05)],
  ["Q4i", T.q4i, "pantalla"],
  ["Q4r", T.q4r, fijo(T.q4r, CAM_4R, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.0)],
];
function r2_(n) { return Math.round(n * 100) / 100; }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ---- el inserto del cuaderno: la hoja grande sobre la mesa, la MISMA textura en P1i y en P5i ----
const CX0 = 70, HOJAG = new THREE.Group(); HOJAG.position.set(CX0, 0, 0); scene.add(HOJAG);
{
  HOJAG.add(caja(5, 5, 0.1, MADERA, 0, 0, -0.1, 0.01)); HOJAG.add(caja(1.62, 1.66, 0.05, M.gd, -0.02, 0, -0.03, 0.03)); HOJAG.add(caja(1.45, 1.55, 0.03, M.cr, 0.02, 0, 0, 0.015));
  const p = plano(1.4, 1.5, cuaT, 0.03, 0, 0.0165, true); p.material.toneMapped = false; HOJAG.add(p); HOJAG.userData.p = p;
  for (let i = 0; i < 13; i++) { const r = mesh(new THREE.TorusGeometry(0.042, 0.009, 8, 20), M.acero, -0.73, 0.68 - i * 0.113, 0.01); r.rotation.y = Math.PI / 2; r.rotation.x = 0.3; HOJAG.add(r); }
  sombras(HOJAG); p.castShadow = p.receiveShadow = false;
}
const puntoHoja = (px, py) => V3(CX0 + 0.03 + px / 1000 - CUA.W / 2000, CUA.H / 2000 - py / 1000, 0.0165);   // px de la textura → mundo
