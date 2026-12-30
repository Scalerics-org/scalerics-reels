// ================= CÁMARA: utilidades =================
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
// LOS PERSONAJES. El rojo y el rosado son solo de la carne: Walter va de crema y Susana de verde salvia
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const CHALECO = { color: 0x2c3f62, botones: C.cr, limpio: true };
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: CHALECO }),
  walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0xe9e2cc, cuello: 0xf7f4ea, campera: null }), susana: mkP({ ...ELENCO.susana, camisa: 0x7f9a6c }),
};
const { raul, fabian, walter, susana } = PJ;
susana.ponerCampera(false);
const TODOS = Object.values(PJ);
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// ================= DÓNDE ESTÁ CADA UNO =================
const RAUL_G = { x: -1.06, z: -2.6 };                // detrás de la parrilla, las brasas adelante
const FAB_C = { x: -0.36, z: -2.6 };                  // al lado de Raúl, las brasas adelante
const FAB_M = { x: 0, z: 0.16 };                     // en la mesa, entre los dos
const RAUL_5 = { x: -0.42, z: -1.12 }, FAB_5 = { x: 0.38, z: -0.98 };
const RAUL_C = { x: -0.95, z: -1.12 };
// los platos de la mesa: s Susana (izquierda), w Walter (derecha)
const PLATO_XZ = { susana: [-0.212, 1.34], walter: [0.212, 1.34] };
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {
  w1: crearGlobo(["Está", "[crudo.]"], 96), s2: crearGlobo(["Está", "[seco.]"], 96), f3: crearGlobo(["Son", "[iguales.]"], 104),
  f4: crearGlobo(["Los dos,", "[a punto.]"], 100), r5: crearGlobo(["¿A punto", "[de qué?]"], 108), f6a: crearGlobo(["Uno, [más.]"], 104), f6: crearGlobo(["Uno, [más.]", "El otro, [menos.]"], 92),
  r7: crearGlobo(["¿Cómo lo", "[descocino?]"], 118),
  w8: crearGlobo(["Ahora", "está [seco.]"], 88), s9: crearGlobo(["Ahora", "está [crudo.]"], 88), coro: crearGlobo(["[Está frío.]"], 128),
  r11a: crearGlobo(["¿Y?"], 130), r11: crearGlobo(["¿Y?", "[¿A punto?]"], 110), f12: crearGlobo(["[De irse.]"], 138),
  w14: globoN2("WALTER", ["A punto."], 100), s15: globoN2("SUSANA", ["A punto."], 100),
  f16: crearGlobo(["Raúl, dos", "[a punto.]"], 100), r17: crearGlobo(["Son", "[distintos.]"], 120),
  w18: crearGlobo(["[A punto.]"], 90), s19: crearGlobo(["[A punto.]"], 90), w20: crearGlobo(["[El tuyo]", "está crudo."], 96), s21: crearGlobo(["[El tuyo]", "está seco."], 96), f22: crearGlobo(["Buen", "[provecho.]"], 96),
  f23: crearGlobo(["¿Cómo venís,", "[Raúl?]"], 92), r24: crearGlobo(["[A punto.]"], 108), f25: crearGlobo(["¿A punto", "[de qué?]"], 104), r26: crearGlobo(["[De irme.]"], 138),
};
// una burbuja con el nombre del que habla arriba (el que no está en cuadro)
function globoN2(nombre, lineas, px) { const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l).width)); med.font = F(800, 48); const W = Math.round(Math.max(an + px * 0.9, med.measureText(nombre).width + 90)), H = Math.round(66 + lineas.length * px * 1.1 + px * 0.25); return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 66); x.fillStyle = "#5ce611"; x.font = F(800, 48); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(nombre, w / 2, 37); lineas.forEach((l, i) => textoSel(x, l, w / 2, 66 + (h - 66) / 2 + (i - (lineas.length - 1) / 2) * px * 1.1, px)); }); }
const ROT_ = {
  plata: crearRotulo([["Pidieron 2 entrecots. Salieron 3.", null, 52], ["$ 1.900", ROJO, 176], ["sin cobrar", null, 72]], 60),
  silla: crearRotulo([["Cada plato,", null, 64], ["a su silla", VERDE, 84]], 60), igual: crearRotulo([["Cada uno, su punto", VERDE, 80]], 60), elige: crearRotulo([["Elegís el punto por foto", VERDE, 68]], 60), llega: crearRotulo([["Le llega así a la parrilla", VERDE, 68]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_A = [0, 1.98, 4.3, 0, 1.12, 0.9, 44];                         // la mesa de frente (P1, P3c, Q3b)
const CAM_A3 = [0, 2.4, 4.4, 0, 1.14, 0.95, 44];                     // más arriba: los platos a la vista
const CAM_X = [0, 2.58, 2.54, 0, 0.8, 1.44, 40];                      // desde arriba
const CAM_XP = [0, 2.63, 2.4, 0, 0.8, 1.32, 40];
const CAM_MW = [-0.4, 1.74, 3.16, 0.22, 1.22, 1.2, 43], CAM_MS = [0.4, 1.74, 3.16, -0.22, 1.22, 1.2, 43];   // la mirada cruzada: la cara de uno y, adelante, el plato del otro
const CAM_4B = [0.2, 1.85, 0.05, -0.71, 1.26, -2.5, 49], CAM_2Q = [-1.4, 2.0, 0.0, -0.72, 1.24, -2.4, 50];
const CAM_2D = [-0.64, 1.98, 0.36, -0.64, 1.26, -2.4, 50];             // Raúl y Fabián en la parrilla
const CAM_G = [-0.82, 1.78, -0.2, -1.13, 1.42, -2.42, 45];            // Raúl con el corte en la pinza
const CAM_GR = [-0.96, 2.0, -0.1, -1.06, 1.42, -2.3, 47];             // Raúl con los dos cortes en la parrilla
const CAM_4 = [0, 2.5, 4.4, 0, 0.94, 0.9, 44];                        // la mesa, los platos corridos al medio
const CAM_5 = [0.02, 1.8, 2.7, 0.0, 1.36, -1.0, 43];                  // Q5: los dos
const CAM_5R = [0.02, 1.68, 2.34, 0.02, 1.36, -1.05, 43];
const CAM_C = [-0.95, 1.45, 1.02, -0.95, 1.08, -1.12, 44];              // el cierre
const CAM_AC = [0, 1.62, 4.1, 0, 1.12, 1.0, 45];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_A], [T.f3 - 0.5, ...push(CAM_A, 0.02)], [T.p2, ...push(CAM_A, 0.035)]]],
  ["P2", T.p2, [[T.p2, ...CAM_2D], [T.p2g, ...push(CAM_2D, 0.05)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_G], [T.p3, ...push(CAM_G, 0.06)]]],
  ["P3", T.p3, [[T.p3, ...CAM_A3], [T.p3x, ...push(CAM_A3, 0.05)]]],
  ["P3x", T.p3x, [[T.p3x, ...CAM_XP], [T.p3c, ...push(CAM_XP, 0.006)]]],
  ["P3c", T.p3c, [[T.p3c, ...CAM_A3], [T.p4, ...push(CAM_A3, 0.03)]]],
  ["P4", T.p4, [[T.p4, ...CAM_4B], [T.p4p, ...push(CAM_4B, 0.06)]]],
  ["P4p", T.p4p, [[T.p4p, ...CAM_4], [P1, ...push(CAM_4, 0.03)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_A3], [T.q1w, ...push(CAM_A3, 0.04)]]],
  ["Q1w", T.q1w, "elige"],
  ["Q2", T.q2, [[T.q2, ...CAM_2Q], [T.q2i, ...push(CAM_2Q, 0.05)]]],
  ["Q2i", T.q2i, "comanda"],
  ["Q2r", T.q2r, [[T.q2r, ...CAM_GR], [T.q3, ...push(CAM_GR, 0.05)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_A3], [T.q3i, ...push(CAM_A3, 0.03)]]],
  ["Q3i", T.q3i, [[T.q3i, ...CAM_X], [T.q3b, ...push(CAM_X, 0.006)]]],
  ["Q3b", T.q3b, [[T.q3b, ...CAM_A3], [T.mir, ...push(CAM_A3, 0.04)]]],
  ["Q3m", T.mir, [[T.mir, ...CAM_MW], [T.mis, ...push(CAM_MW, 0.05)]]],
  ["Q3s", T.mis, [[T.mis, ...CAM_MS], [T.q3f, ...push(CAM_MS, 0.05)]]],
  ["Q3f", T.q3f, [[T.q3f, ...push(CAM_A3, 0.04)], [T.q5, ...push(CAM_A3, 0.08)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_5], [T.q5r, ...push(CAM_5, 0.05)]]],
  ["Q5r", T.q5r, [[T.q5r, ...CAM_5R], [T.c, ...push(CAM_5R, 0.025)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.012)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
