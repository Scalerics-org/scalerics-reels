// ================= CÁMARA: utilidades =================
const _m = new THREE.Vector3();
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
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
const TODOS = [oscar, maxi, walter];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (r1) el cuello y el ruedo de la campera de Walter se cruzaban con la camisa (bordes dentados): el cuello navy más ancho y por fuera, el de la
// camisa más chico, el ruedo un poco más afuera; y mechones en la nuca (de espaldas era un casquete liso)
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
const NUCA = new THREE.Group(); walter.cabeza.add(NUCA);
{
  const m = mat(ELENCO.walter.pelo, 0.75), m2 = mat(new THREE.Color(ELENCO.walter.pelo).multiplyScalar(0.86).getHex(), 0.8); semilla = 77;
  for (let f = 0; f < 3; f++) for (let i = 0; i < 9; i++) { const a = Math.PI + (i - 4) * 0.3 + (f % 2) * 0.15, el = -0.02 + f * 0.26 + (az() - 0.5) * 0.08, r = 0.292; const o = mesh(new THREE.SphereGeometry(1, 12, 8), (i + f) % 2 ? m : m2, Math.sin(a) * Math.cos(el) * r, 0.27 + Math.sin(el) * r, Math.cos(a) * Math.cos(el) * r); o.scale.set(0.05, 0.075, 0.03); o.lookAt(0, 0.27, 0); o.rotateZ((az() - 0.5) * 0.7); NUCA.add(o); }
  NUCA.visible = false;
}
const PALMA_O = crearManoAbierta(ELENCO.oscar.piel, true); scene.add(PALMA_O);
const PALMA_OD = crearManoAbierta(ELENCO.oscar.piel); scene.add(PALMA_OD);
const PALMA_WD = crearManoAbierta(ELENCO.walter.piel); scene.add(PALMA_WD);
// ================= DÓNDE ESTÁ CADA UNO (en el marco del auto: a = hacia afuera, b = hacia la trompa) =================
const WAL_1 = AP(1.42, -1.28), OSC_1 = AP(1.5, -0.3);                 // P1 y Q1: al lado de la rueda de atrás
const MAX_1 = AP(1.4, 0.62);                                          // Q1o
const MAX_D = AP(1.4, 0.8), OSC_D = AP(1.4, -0.86);                 // P2d y Q3d: a los lados de la ventanilla
const OSC_E = AP(1.75, -1.08);                                         // P2o y Q3o
const WAL_3 = AP(1.72, 0.52), OSC_3 = AP(1.66, -0.16), MAX_3 = AP(1.74, -0.84);   // P3: los tres detrás del carrito
const WAL_5 = AP(1.62, -0.22), WAL_5B = AP(1.42, 0.14), OSC_5 = AP(1.62, -1.15);   // Q5: Walter va hacia la puerta de su auto
const OSC_C = AP(2.1, -0.75);
// el carrito va con ellos: [a, b, giro]
const CARR = {
  p1: [2.62, -2.12, 0.42], p2a: [1.62, 1.5, -0.6], p2d: [2.35, -2.9, 0], p3: [2.75, -0.5, 0.0], q5: [2.3, -2.5, 0.3], c: [1.6, -1.0, 0.0],
};
const CARR_DE = (pa) => CARR[["P1", "P1o", "Q1", "Q1o", "Q1t"].includes(pa) ? "p1" : ["P2a", "Q3a"].includes(pa) ? "p2a" : ["P2c", "P2d", "P2o", "Q3c", "Q3d", "Q3o", "Q2"].includes(pa) ? "p2d" : pa.startsWith("P3") ? "p3" : pa === "C" ? "c" : "q5"];
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
G2("w1", ["El aceite, Óscar.", "[Nada más.]"], 80, [1]);
G2("w2", ["Ya que estás…", "la [luz de atrás.]"], 80, [1]);
GL.o3 = crearGlobo(["Una [pavada.]"], 92);
G2("w4", ["Ya que estás…", "el [limpiaparabrisas.]"], 72, [1]);
GL.w5 = crearGlobo(["Ya que estás…"], 88);
GL.crac = crearGlobo(["[¡CRAC!]"], 124);
GL.w6 = crearGlobo(["…el [asiento.]"], 92);
GL.w7 = crearGlobo(["Mm mm mmm…"], 86);
GL.m8 = crearGlobo(["¿Qué dice?"], 84);
GL.o9 = crearGlobo(["Que [ya que estoy.]"], 80);
GL.w10 = crearGlobo(["¿Cuánto [es?]"], 92);
G2("o11", ["El aceite, Walter.", "Lo otro, [pavadas.]"], 76, [1]);
G2("m12", ["Jefe… [el aceite]", "[no lo hicimos.]"], 80, [1]);
GL.m12a = crearGlobo(["Jefe…"], 92);
G2("w13", ["Ah. ¿Entonces", "no te debo [nada?]"], 78, [1]); GL.w13a = crearGlobo(["Ah."], 96);
GL.o15 = crearGlobo(["[Sumala,] Maxi."], 88);
GL.w16 = crearGlobo(["[Dale.]"], 100);
GL.w17 = crearGlobo(["[¡Dale!]"], 112);
GL.o18 = crearGlobo(["Que [dale.]"], 98);
G2("m19", ["Jefe… el aceite", "lo hicimos [primero.]"], 70, [1]); GL.m19a = crearGlobo(["Jefe…"], 84);
G2("w20", ["Quedó bárbaro, Óscar.", "[¡Nos vemos!]"], 68, [1]);
G2("o21", ["Walter…", "[ya que estás.]"], 86, [1]);
GL.o22 = crearGlobo(["[Pagame.]"], 112);
G2("w23", ["Y sí.", "[Ya que estoy.]"], 86, [1]);
const ROT_ = {
  rojo: crearRotulo([["4 pavadas: 2 h 45", null, 78], ["Mano de obra:", null, 60], ["$ 4.400", ROJO, 150]], 70),
  cero: crearRotulo([["Cobrado:", null, 116], ["$ 0", ROJO, 300]], 90),
  q1: crearRotulo([["Cada agregado,", null, 58], ["con minutos y precio", VERDE, 66]], 56),
  vent: crearRotulo([["la ventanilla:", null, 78], ["no baja", VERDE, 78]], 70),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = camA(4.5, 1.57, -3.3, 1.18, 1.33, -0.94, 50);         // el cuadro 0 (y Q1)
const CAM_L = camA(1.75, 1.0, -3.0, 0.72, 0.83, -1.84, 42);        // el piloto izquierdo
const CAM_1O = camA(3.55, 1.52, -0.95, 1.5, 1.52, -0.36, 42);
const CAM_2A = camA(3.0, 1.74, 2.95, 0.55, 1.22, 0.42, 49);
const CAM_2C = camA(3.35, 1.2, -0.26, 0.44, 1.2, -0.16, 45);
const CAM_3C = camA(3.35, 1.28, -0.26, 0.44, 1.4, -0.16, 47);   // Q3c: más aire arriba para el total
const CAM_2D = camA(4.75, 1.5, -0.03, 1.0, 1.36, -0.03, 54);
const CAM_2O = camA(3.95, 1.5, -0.9, 1.75, 1.46, -0.83, 51);
const CAM_3 = camA(5.75, 1.6, -0.2, 1.7, 1.25, -0.16, 53);
const CAM_3O = camA(3.95, 1.5, -0.4, 1.66, 1.28, -0.14, 48);
const CAM_3M = camA(4.75, 1.62, -0.3, 1.74, 1.26, -0.46, 50);
const CAM_3W = camA(3.75, 1.5, 0.35, 1.72, 1.46, 0.48, 43);
const CAM_Q1O = camA(4.4, 1.52, 0.0, 1.45, 1.38, 0.1, 47);
const CAM_5 = camA(5.1, 1.55, -0.7, 1.5, 1.3, -0.52, 54);
const CAM_5O = camA(3.6, 1.5, -0.9, 1.62, 1.44, -1.16, 42);
const CAM_5E = camA(4.0, 1.5, -0.35, 1.4, 1.26, 0.08, 44);
const CAM_5W = camA(3.35, 1.5, -0.3, 1.42, 1.43, 0.13, 43);
const CAM_C = camA(4.6, 1.42, -0.95, 2.1, 1.07, -0.74, 50);
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.push, ...push(CAM_0, 0.05)], [T.push + 0.5, ...CAM_L], [T.p1o, ...push(CAM_L, 0.04)]], "lin"],
  ["P1o", T.p1o, [[T.p1o, ...CAM_1O], [T.p2a, ...push(CAM_1O, 0.05)]]],
  ["P2a", T.p2a, [[T.p2a, ...CAM_2A], [T.p2c, ...push(CAM_2A, 0.06)]]],
  ["P2c", T.p2c, [[T.p2c, ...CAM_2C], [T.p2d, ...push(CAM_2C, 0.04)]]],
  ["P2d", T.p2d, [[T.p2d, ...CAM_2D], [T.p2o, ...push(CAM_2D, 0.03)]]],
  ["P2o", T.p2o, [[T.p2o, ...CAM_2O], [T.p3, ...push(CAM_2O, 0.04)]]],
  ["P3", T.p3, [[T.p3, ...CAM_3], [T.p3o, ...push(CAM_3, 0.04)]]],
  ["P3o", T.p3o, [[T.p3o, ...CAM_3O], [T.p3m, ...push(CAM_3O, 0.06)]]],
  ["P3m", T.p3m, [[T.p3m, ...CAM_3M], [T.p3i, ...push(CAM_3M, 0.06)]]],
  ["P3i", T.p3i, "bidon"],
  ["P3w", T.p3w, [[T.p3w, ...CAM_3W], [T.p3x, ...push(CAM_3W, 0.06)]]],
  ["P3x", T.p3x, [[T.p3x, ...push(CAM_3O, 0.04)], [P1, ...push(CAM_3O, 0.08)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_0], [T.q1o, ...push(CAM_0, 0.07)]]],
  ["Q1o", T.q1o, [[T.q1o, ...CAM_Q1O], [T.q1t, ...push(CAM_Q1O, 0.05)]]],
  ["Q1t", T.q1t, "tablet"],
  ["Q2", T.q2, "cel"],
  ["Q3a", T.q3a, [[T.q3a, ...CAM_2A], [T.q3c, ...push(CAM_2A, 0.04)]]],
  ["Q3c", T.q3c, [[T.q3c, ...CAM_3C], [T.q3d, ...push(CAM_3C, 0.04)]]],
  ["Q3d", T.q3d, [[T.q3d, ...CAM_2D], [T.q3o, ...push(CAM_2D, 0.03)]]],
  ["Q3o", T.q3o, [[T.q3o, ...CAM_2O], [T.q4, ...push(CAM_2O, 0.05)]]],
  ["Q4", T.q4, "tablet"],
  ["Q5", T.q5, [[T.q5, ...CAM_5], [T.q5o, ...push(CAM_5, 0.05)]]],
  ["Q5o", T.q5o, [[T.q5o, ...CAM_5O], [T.q5e, ...push(CAM_5O, 0.06)]]],
  ["Q5e", T.q5e, [[T.q5e, ...CAM_5E], [T.q5p, ...push(CAM_5E, 0.05)]]],
  ["Q5p", T.q5p, [[T.q5p, ...push(CAM_5O, 0.12)], [T.q5w, ...push(CAM_5O, 0.18)]]],
  ["Q5w", T.q5w, [[T.q5w, ...CAM_5W], [T.q5t, ...push(CAM_5W, 0.06)]]],
  ["Q5t", T.q5t, "tablet"],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.03)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
