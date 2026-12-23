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
// el casco de Maxi (P2m): el pelo se esconde
const peloMaxi = []; maxi.cabeza.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === ELENCO.maxi.pelo) peloMaxi.push(o); });
const cascoCab = crearCasco(); maxi.cabeza.add(cascoCab); cascoCab.position.set(0, 0.42, -0.04); cascoCab.scale.setScalar(0.96); cascoCab.visible = false;
// las manos abiertas (reemplazan el puño) y las de los insertos
const PALMA_O = crearManoAbierta(ELENCO.oscar.piel, true); scene.add(PALMA_O);
const PALMA_M = crearManoAbierta(ELENCO.maxi.piel); scene.add(PALMA_M);
const PALMA_W = crearManoAbierta(ELENCO.walter.piel, true); scene.add(PALMA_W);
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
const manoMD = conBrazo(crearManoDedo(ELENCO.maxi.piel, MARCA.g), MARCA.g); scene.add(manoMD);   // el índice de Maxi que toca la tablet
const manoC1 = conBrazo(crearManoInserto(ELENCO.maxi.piel, MARCA.g), MARCA.g); scene.add(manoC1);
for (const h of [manoMD, manoC1]) h.children.forEach((o) => { if (o.isMesh && o.geometry.type === "CapsuleGeometry" && o.position.y < -0.07 && o.position.y > -0.1) o.visible = false; });   // el cuarto dedo atravesaba la manga   // Maxi muestra y entrega la llave (Q3a, Q3w, Q3o)
// ================= DÓNDE ESTÁ CADA UNO =================
const OSC_1 = { x: -3.03, z: -1.0 }, MAX_1 = { x: -1.76, z: -2.2 };     // P1: abajo del elevador / al lado del panel
const OSC_1M = { x: -2.92, z: -1.35 }, MAX_1M = { x: -1.8, z: -2.1 };          // P1m: el plano a dos, la "10" vacía entre ellos
const OSC_2R = { x: -2.08, z: -2.12 };                                    // Q2r: apoyado en la columna del elevador
const OSC_2 = { x: -2.45, z: -1.75 };                                     // P2b: mira el auto, el reloj al lado
const MAX_2 = { x: 0.95, z: -2.5 };                                       // P2m: vuelve con el casco
const OSC_3 = { x: 2.3, z: -1.15 };                                       // al lado de la ventanilla de Walter
const OSC_H = { x: 0.16, z: FRENTE_W + 0.62 }, MAX_H = { x: 0.94, z: FRENTE_W + 0.62 };   // delante del capó
const WAL_N = { x: 0.55, z: FRENTE_W + 0.98 };                            // entre los dos
const MAX_Q1 = { x: -2.78, z: -4.2 };                                    // en el panel, con el lector
const MAX_Q2 = { x: 0.35, z: FRENTE_W + 0.5 };                            // en el motor de Walter
const MAX_Q3 = { x: 0.62, z: FRENTE_W + 0.85 };                           // delante del auto, la mano en alto
const OSC_5 = { x: 0.8, z: -0.85 }, MAX_5 = { x: 1.62, z: -0.95 };       // miran cómo se va
const OSC_C = { x: -2.78, z: -3.3 };                                     // el cierre, delante del panel
const Z_SALE = -4.75;                                                      // dónde frena el auto en el portón (Q5)
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.o1 = crearGlobo(["¿Quién tiene", "la de [diez?]"], 78);
GL.m2 = crearGlobo(["Ayer [estaba.]"], 84);
GL.o3 = crearGlobo(["Ayer la", "[compré.]"], 88);
GL.m6 = crearGlobo(["En la ferretería", "preguntan si las", "[coleccionamos.]"], 74);
G2("w7", ["Óscar, me hace", "un [ruidito.]"], 80, [1]);
GL.o8 = crearGlobo(["¿Desde [cuándo?]"], 84);
GL.w9 = crearGlobo(["Desde que", "[vengo acá.]"], 84);
G2("m10", ["Jefe…", "la de [diez.]"], 86, [1]);
GL.o11 = crearGlobo(["[¿Cuál?]"], 108);
GL.w12 = crearGlobo(["¿No venían", "con [el auto?]"], 82);
G2("m14", ["Yo, jefe.", "En el de [Walter.]"], 80, [1]);
G2("m16", ["¡Pará, Walter!", "Falta [la de diez.]"], 78, [1]);
GL.w17 = crearGlobo(["¿Esa tampoco", "venía con [el auto?]"], 70);
GL.o18 = crearGlobo(["Esa la pagué", "[yo,] Walter."], 82);
G2("w19", ["Óscar…", "no hace [ruido.]"], 84, [1]);
GL.w20 = crearGlobo(["¿Será [grave?]"], 88);
GL.o21 = crearGlobo(["Andá, Walter."], 86);
const CLINC = [crearGlobo(["clinc"], 60), crearGlobo(["clinc"], 60), crearGlobo(["clinc"], 72)];
const NUMC = Array.from({ length: 7 }, (_, i) => crearGlobo([String(i + 1)], 104));   // el contador 1 → 7
const ROT_ = {
  p2: crearRotulo([["7 llaves compradas:", null, 78], ["$ 1.400", ROJO, 170]], 70),
  p2b: crearRotulo([["10 h 30 de", null, 78], ["elevador parado:", null, 78], ["$ 16.800", ROJO, 170]], 70),
  q1: crearRotulo([["Cada herramienta,", null, 56], ["con su código", VERDE, 70]], 56),
  q2: crearRotulo([["Buscando la de diez:", null, 60], ["0 minutos", VERDE, 104]], 60),
  q4: crearRotulo([["Qué falta", null, 60], ["y quién la tiene", VERDE, 72]], 58),
  q5: crearRotulo([["Llaves de diez compradas:", null, 58], ["0", VERDE, 130]], 58),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [-2.75, 1.2, 2.35, -2.75, 1.59, -1.0, 44];          // el cuadro 0 (y Q2): el auto arriba, Óscar abajo, el panel atrás
const CAM_10 = [-2.16, 1.5, -3.05, -2.13, 1.52, -4.86, 46];       // la silueta "10" vacía
const CAM_1M = [-2.36, 1.4, 2.7, -2.36, 1.42, -2.0, 46];        // Óscar y Maxi
const CAM_1O = [-2.35, 1.5, 0.85, -3.03, 1.55, -1.0, 44];       // Óscar cerca
const CAM_2B = [-2.05, 1.35, 1.8, -2.0, 1.72, -2.0, 48];        // Óscar y el reloj
const CAM_2M = [0.95, 1.45, 0.45, 0.88, 1.42, -2.5, 46];          // Maxi con el casco
const CAM_2R = [-1.95, 1.0, 3.6, -2.5, 1.6, -2.5, 50];         // el elevador parado
const CAM_3 = [0.12, 1.1, 3.85, 0.62, 1.3, -2.6, 46];              // el auto entra
const CAM_3W = [2.95, 1.55, -0.1, 1.42, 1.42, -1.82, 42];         // Walter en la ventanilla
const CAM_3O = [1.72, 1.5, -3.25, 2.2, 1.47, -1.15, 46];        // Óscar
const CAM_Q3B = [1.85, 2.9, 2.2, 0.76, 0.98, -0.9, 47];   // desde afuera: el auto con el capó cerrado y Walter al volante
const CAM_3H = [0.55, 1.2, -1.42, 0.55, 1.29, FRENTE_W + 0.5, 76];      // desde el motor: las caras
const CAM_3I = [0.74, 4.3, FRENTE_W - 0.6, 0.74, 0.9, FRENTE_W - 0.58, 42];   // las siete, desde arriba
const CAM_3M = [0.85, 1.55, -1.75, 0.98, 1.5, MAX_H.z, 44];
const CAM_3C = [0.25, 1.55, -1.75, 0.06, 1.5, OSC_H.z, 44];
const CAM_3N = [0.56, 1.72, -2.75, 0.56, 1.5, FRENTE_W + 0.7, 52];
const CAM_Q1 = [-1.95, 1.5, -1.45, -2.45, 1.36, -4.4, 46];
const CAM_Q2M = [-1.25, 1.5, 2.1, 0.2, 1.36, FRENTE_W + 0.3, 46];
const CAM_Q2R = [-2.1, 1.35, 1.1, -2.0, 1.62, -2.4, 48];
const CAM_Q3 = [1.32, 2.55, 0.5, 0.92, 1.1, -0.82, 40];
const CAM_Q3K = [0.7, 2.2, 0.9, 0.78, 1.05, -0.75, 44];
const CAM_Q3M = [0.7, 1.55, -1.75, 0.58, 1.46, MAX_Q3.z, 46];
const CAM_5V = [2.85, 1.55, Z_SALE + 1.35, 1.42, 1.42, Z_SALE + 0.08, 44];
const CAM_5P = [1.2, 1.48, -3.9, 1.2, 1.34, -0.9, 54];
const CAM_5O = [1.0, 1.5, -3.6, 0.7, 1.44, -0.85, 44];
const CAM_5S = [-1.75, 1.45, 2.5, -1.25, 1.4, -5.0, 54];
const CAM_C = [-2.58, 1.42, -0.75, -2.58, 1.06, -3.25, 46];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.push, ...push(CAM_0, 0.05)], [T.push + 0.55, ...CAM_10], [T.p1m, ...CAM_10]], "lin"],
  ["P1m", T.p1m, [[T.p1m, ...CAM_1M], [T.p1o, ...push(CAM_1M, 0.05)]]],
  ["P1o", T.p1o, [[T.p1o, ...CAM_1O], [T.p2b, ...push(CAM_1O, 0.08)]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_2B], [T.p2m, ...push(CAM_2B, 0.05)]]],
  ["P2m", T.p2m, [[T.p2m, ...CAM_2M], [T.p2r, ...push(CAM_2M, 0.08)]]],
  ["P2r", T.p2r, [[T.p2r, ...CAM_2R], [T.p3, ...push(CAM_2R, 0.05)]]],
  ["P3", T.p3, [[T.p3, ...CAM_3], [T.p3w, ...push(CAM_3, 0.07)]]],
  ["P3w", T.p3w, [[T.p3w, ...CAM_3W], [T.p3o, ...push(CAM_3W, 0.05)]]],
  ["P3o", T.p3o, [[T.p3o, ...CAM_3O], [T.p3v, ...push(CAM_3O, 0.04)]]],
  ["P3v", T.p3v, [[T.p3v, ...push(CAM_3W, 0.08)], [T.p3h, ...push(CAM_3W, 0.16)]]],
  ["P3h", T.p3h, [[T.p3h, ...CAM_3H], [T.p3i, ...push(CAM_3H, 0.015)]]],
  ["P3i", T.p3i, [[T.p3i, ...CAM_3I], [T.p3m, ...push(CAM_3I, 0.05)]]],
  ["P3m", T.p3m, [[T.p3m, ...CAM_3M], [T.p3c, ...push(CAM_3M, 0.06)]]],
  ["P3c", T.p3c, [[T.p3c, ...CAM_3C], [T.p3n, ...push(CAM_3C, 0.03)]]],
  ["P3n", T.p3n, [[T.p3n, ...CAM_3N], [T.p3x, ...push(CAM_3N, 0.04)]]],
  ["P3x", T.p3x, [[T.p3x, ...push(CAM_3C, 0.08)], [P1, ...push(CAM_3C, 0.16)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1], [T.q1t, ...push(CAM_Q1, 0.08)]]],
  ["Q1t", T.q1t, "ficha"],
  ["Q2", T.q2, [[T.q2, ...CAM_0], [T.q2m, ...push(CAM_0, 0.05)]]],
  ["Q2m", T.q2m, [[T.q2m, ...CAM_Q2M], [T.q2t, ...push(CAM_Q2M, 0.04)]]],
  ["Q2t", T.q2t, "ficha"],
  ["Q2r", T.q2r, [[T.q2r, ...CAM_Q2R], [T.q3, ...push(CAM_Q2R, 0.06)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_Q3], [T.baja - 0.02, ...push(CAM_Q3, 0.03)], [T.baja + 0.4, ...CAM_Q3B], [T.q3t, ...push(CAM_Q3B, 0.03)]], "lin"],
  ["Q3t", T.q3t, "cierre"],
  ["Q3m", T.q3m, [[T.q3m, ...CAM_Q3M], [T.q3w, ...push(CAM_Q3M, 0.06)]]],
  ["Q3a", T.q3a, [[T.q3a, ...CAM_Q3B], [T.q3a + 0.5, ...CAM_Q3], [T.q3w, ...push(CAM_Q3, 0.05)]], "lin"],
  ["Q3k", T.q3k, [[T.q3k, ...CAM_Q3K], [T.q3w, ...push(CAM_Q3K, 0.05)]]],   // (r2) corte: la llave ya en el puño de Maxi
  ["Q3w", T.q3w, [[T.q3w, ...CAM_3W], [T.q3o, ...push(CAM_3W, 0.05)]]],
  ["Q3o", T.q3o, [[T.q3o, ...CAM_3O], [T.q3d, ...push(CAM_3O, 0.05)]]],
  ["Q3d", T.q3d, "cierre"],
  ["Q4", T.q4, "afuera"],
  ["Q5", T.q5, [[T.q5, ...CAM_3], [T.q5v, ...push(CAM_3, 0.05)]]],
  ["Q5v", T.q5v, [[T.q5v, ...CAM_5V], [T.q5p, ...push(CAM_5V, 0.05)]]],
  ["Q5p", T.q5p, [[T.q5p, ...CAM_5P], [T.q5w, ...push(CAM_5P, 0.03)]]],
  ["Q5w", T.q5w, [[T.q5w, ...push(CAM_5V, 0.08)], [T.q5o, ...push(CAM_5V, 0.14)]]],
  ["Q5o", T.q5o, [[T.q5o, ...CAM_5O], [T.q5s, ...push(CAM_5O, 0.05)]]],
  ["Q5s", T.q5s, [[T.q5s, ...CAM_5S], [T.c, ...push(CAM_5S, 0.05)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
