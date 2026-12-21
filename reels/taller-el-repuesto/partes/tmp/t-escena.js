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
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
const hugo = mkP(ELENCO.hugo);
const TODOS = [oscar, maxi, walter, hugo];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el trapo de Óscar asomando del bolsillo de atrás no se ve: una mancha de grasa en la camisa (como en quien-autorizo)
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false }), 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// la mochila de Walter (lunes y martes): a la espalda
const MOCHILA = crearMochila(MARCA.navy3, MARCA.g); walter.cuerpo.add(MOCHILA); MOCHILA.position.set(0, 0.3, -0.27); MOCHILA.rotation.y = Math.PI;
// los lentes de sol subidos a la cabeza (jueves en adelante)
walter.cabeza.add(LENTES); LENTES.position.set(0, 0.53, 0.2); LENTES.rotation.set(-0.55, 0, 0);
// la libreta de Hugo en el bolsillo
hugo.cuerpo.add(caja(0.07, 0.09, 0.012, mat(0x8f969f, 0.7), 0.1, 0.27, 0.205, 0.004));
// la mano que sostiene el celular en los insertos (con antebrazo: entra desde el borde, no flota)
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
const manoO = conBrazo(crearManoInserto(ELENCO.oscar.piel, MARCA.navy2), MARCA.navy2); scene.add(manoO);
const manoOD = crearManoDedo(ELENCO.oscar.piel, MARCA.navy2); scene.add(manoOD);   // el índice que toca la tablet
// dónde está cada uno
const WAL_P = { x: 1.05, z: -4.55 };      // Walter en el portón (lunes, montaje, P3w)
const OSC_1 = { x: 1.45, z: -1.85 };     // Óscar de pie, con el mate (P1)
const MAX_1 = { x: 2.4, z: -3.05 };   // (r1) más cerca de Óscar (el plano a dos de la pausa)    // Maxi al fondo, con el trapo (P1)
const MAX_3 = { x: 2.4, z: -3.05 };     // Maxi al lado de la caja (P3)
const OSC_T = { x: 1.72, z: -1.92 };     // Óscar en la tablet del atril (Q1, Q3)
const MAX_Q = { x: 0.85, z: -1.45 };      // Maxi en Q1d
const MAX_2 = { x: 3.9, z: -2.25 };     // Maxi con el lector (Q2)
const HUG_2 = { x: 3.0, z: -1.62 };      // Hugo deja la caja en el banco (Q2)
const WAL_4 = { x: 0.85, z: -1.05 };      // Walter con Óscar (Q4)
const OSC_4 = { x: 1.7, z: -1.2 };
const HUG_S = { x: HX, z: -0.2 };        // Hugo detrás del mostrador (P3h)
const WAL_OF = { x: OFX, z: -0.55 };     // Walter en su escritorio (Q2p)
const CAJA_BANCO = { x: BANCO.x + 0.15, z: BANCO.z + 0.02 };   // dónde queda la caja en el banco (Q2)
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
G2("w1", ["Óscar,", "¿llegó el [radiador?]"], 76, [1]);
GL.o2 = crearGlobo(["Maxi, ¿[llegó?]"], 86);
GL.m3 = crearGlobo(["¿Usted lo [pidió?]"], 84);
GL.o4 = crearGlobo(["Lo pediste [vos.]"], 86);
GL.o5 = crearGlobo(["[Mañana] llega,", "Walter."], 84);
GL.w6 = crearGlobo(["¿[Llegó?]"], 92); GL.w6b = crearGlobo(["¿[Llegó?]"], 92);
GL.o7 = crearGlobo(["[Mañana.]"], 92);
GL.w8 = crearGlobo(["El sábado me voy", "a [La Paloma], eh."], 76);
GL.o9 = crearGlobo(["Mañana."], 80);
G2("o10", ["Hugo,", "¿y el radiador", "de [Walter?]"], 76, [1, 2]);   // (r1) la línea nueva
GL.h11 = crearGlobo(["Te lo dejé", "el [martes.]"], 84);
G2("m12", ["Jefe…", "está [sentado arriba.]"], 76, [1]);
G2("o13", ["Recién, Walter.", "[Recién.]"], 80, [1]);
G2("o15", ["Radiador para Walter.", "[Pedido.]"], 72, [1]);
GL.m16 = crearGlobo(["¿Quién lo [pidió?]"], 84);
G2("o17", ["Yo.", "[Dice acá.]"], 86, [1]);
GL.h18 = crearGlobo(["Óscar, el [radiador.]"], 78);
GL.w19 = crearGlobo(["¡[Llegó!]"], 100);
G2("o20", ["Lo de Sergio viene", "atrasado.", "[Ya le aviso.]"], 72, [2]);
G2("w21", ["¡Óscar!", "Vine a las [doce.]"], 80, [1]);
GL.o22 = crearGlobo(["Y sale a las [doce.]"], 80);
GL.w23 = crearGlobo(["¡A [La Paloma!]"], 88);
G2("m24", ["Jefe,", "¿y la [caja?]"], 84, [1]);
G2("o25", ["Tirala.", "Me compré un [banquito.]"], 74, [1]);
const ROT_ = {
  p2: crearRotulo([["Lugar ocupado: 5 días", ROJO, 58], ["3 trabajos que no entraron:", null, 46], ["$ 44.400", ROJO, 66]], 50),
  q1: crearRotulo([["El pedido queda", null, 52], ["en la orden", VERDE, 64]], 52),
  q3: crearRotulo([["Si el proveedor se atrasa,", null, 48], ["te enterás antes que el cliente", VERDE, 50]], 48),
  q4: crearRotulo([["Salió al otro día", VERDE, 58], ["el lugar, libre", null, 52]], 52),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_GEN = [-0.45, 1.75, 2.4, 1.3, 0.95, -3.4, 50];          // el general desde adentro hacia el portón
const CAM_O1 = [3.0, 1.45, -4.3, 1.45, 1.2, -1.85, 38];        // Óscar de pie con el mate
const CAM_M1 = [1.7, 1.5, -0.6, 2.4, 1.2, -3.05, 40];       // Maxi al fondo
const CAM_PA = [5.3, 1.55, -2.2, 1.95, 1.2, -2.45, 66];   // (r2) desde el costado: los dos enteros, se miran   // (r2) más atrás: los dos enteros   // (r2) más abierto y centrado: los dos enteros   // (r2) más abierto: los dos enteros          // la pausa: Óscar y Maxi se miran
const CAM_O3 = [2.75, 0.98, 0.8, 1.62, 1.0, -2.3, 42];         // Óscar sentado en la caja (P3)
const CAM_O3P = [2.75, 1.55, -3.35, 1.62, 0.95, -2.3, 50];       // primer plano: Óscar levanta la vista
const CAM_M3 = [1.6, 1.0, -1.2, 2.4, 1.3, -3.05, 46];      // contraplano bajo: Maxi baja la vista
const CAM_OS = [2.85, 1.25, 0.35, 1.62, 0.9, -2.3, 42];         // Óscar se para
const CAM_K0 = [1.62, 2.3, -1.05, 1.62, 0.24, -2.3, 40];       // la caja desde arriba (empieza el push-in)
const CAM_K1 = [1.62, 2.08, -1.25, 1.62, 0.24, -2.3, 40];
const CAM_MX = [1.75, 1.35, -1.45, 2.4, 1.3, -3.05, 44];       // Maxi mira a cámara
const CAM_HS = [HX + 0.25, 1.5, 2.6, HX, 1.5, -0.2, 44];       // Hugo en su mostrador
const CAM_Q1 = [2.0, 2.1, -0.3, 2.28, 1.05, -2.45, 44];   // (r1) por encima del hombro derecho de Óscar: la tablet entera
const CAM_Q4A = [2.4, 1.6, 2.6, 0.0, 1.0, -4.5, 50];
const CAM_P3W = [0.9, 1.45, -1.9, 1.05, 1.25, -4.55, 38];
const CAM_P3R = [1.1, 1.5, -5.2, 1.5, 1.28, -2.6, 46];
const CAM_Q4 = [1.2, 1.55, 2.9, 1.3, 1.2, -1.6, 54];
const CAM_Q1D = [1.6, 1.45, 1.3, 1.55, 1.3, -1.9, 46];           // plano a dos en la tablet
const CAM_Q2 = [3.15, 1.7, -0.6, 3.15, 1.35, -2.7, 46];   // (r2) el mostrador al tercio de abajo, el lector a la vista   // (r2) el mostrador abajo, Hugo y la caja arriba   // (r2) el mostrador abajo, Hugo y la caja arriba   // (r2) más cerrado: el mostrador al tercio de abajo           // Hugo apoya la caja en el banco
const CAM_Q2P = [OFX + 0.25, 1.35, 2.4, OFX, 1.05, -0.6, 42];      // Walter en su escritorio
const CAM_Q4D = [1.3, 1.55, 2.7, 1.2, 1.5, -1.1, 56];         // la llave
const CAM_Q4M = [1.5, 1.4, 1.5, 1.0, 1.1, -2.0, 44];        // Maxi con la caja aplastada
const CAM_Q4B = [2.3, 1.35, 1.2, 1.62, 1.3, -2.3, 44];         // Óscar se sienta en el banquito
const CAM_C = [1.75, 1.18, 0.35, 1.62, 1.0, -2.3, 42];          // Óscar a cámara (cierre)
const CAM_SK = [[T.p3s, ...CAM_OS], [T.p3s + 0.25, ...CAM_OS], [T.p3s + 0.85, ...CAM_K0], [T.p3s + 1.2, ...CAM_K1], [T.p3w, ...push(CAM_K1, 0.04)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_GEN], [T.p1o, ...push(CAM_GEN, 0.1)]]],
  ["P1o", T.p1o, [[T.p1o, ...CAM_O1], [T.p1m, ...push(CAM_O1, 0.05)]]],
  ["P1m", T.p1m, [[T.p1m, ...CAM_M1], [T.p1x, ...push(CAM_M1, 0.05)]]],
  ["P1x", T.p1x, [[T.p1x, ...push(CAM_O1, 0.06)], [T.p1p, ...push(CAM_O1, 0.1)]]],
  ["P1p", T.p1p, [[T.p1p, ...CAM_PA], [T.p1c, ...push(CAM_PA, 0.03)]]],
  ["P1c", T.p1c, "chatH"],                                    // inserto: el chat "Hugo Repuestos"
  ["P1g", T.p1g, [[T.p1g, ...push(CAM_GEN, 0.04)], [T.p2a, ...push(CAM_GEN, 0.1)]]],
  ["P2a", T.p2a, [[T.p2a, ...push(CAM_GEN, 0.02)], [T.p2c, ...push(CAM_GEN, 0.09)]]],
  ["P2c", T.p2c, [[T.p2c, ...push(CAM_GEN, 0.05)], [T.p3, ...push(CAM_GEN, 0.14)]]],
  ["P3", T.p3, [[T.p3, ...CAM_O3], [T.p3h, ...push(CAM_O3, 0.08)]]],
  ["P3h", T.p3h, [[T.p3h, ...CAM_HS], [T.p3p, ...push(CAM_HS, 0.06)]]],
  ["P3p", T.p3p, [[T.p3p, ...CAM_O3P], [T.p3m, ...push(CAM_O3P, 0.04)]]],
  ["P3m", T.p3m, [[T.p3m, ...CAM_M3], [T.p3s, ...push(CAM_M3, 0.06)]]],
  ["P3s", T.p3s, CAM_SK],                                     // (r1) un solo movimiento: se para y la cámara sube a la tapa
  ["P3k", T.p3k, CAM_SK],
  ["P3w", T.p3w, [[T.p3w, ...CAM_P3W], [T.p3r, ...push(CAM_P3W, 0.06)]]],   // (r1) Walter con la sombrilla, cerca
  ["P3r", T.p3r, [[T.p3r, ...CAM_P3R], [P1, ...push(CAM_P3R, 0.08)]]],     // (r1) contraplano: lo que ve Walter desde el portón (Óscar tapa la caja)
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1], [T.q1t, ...push(CAM_Q1, 0.08)]]],   // (r1) por encima del hombro: la tablet entera
  ["Q1t", T.q1t, "orden"],
  ["Q1d", T.q1d, [[T.q1d, ...CAM_Q1D], [T.q2, ...push(CAM_Q1D, 0.06)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_Q2], [T.q2t, ...push(CAM_Q2, 0.07)]]],
  ["Q2t", T.q2t, "recibido"],
  ["Q2w", T.q2w, "avisoW"],
  ["Q2p", T.q2p, [[T.q2p, ...CAM_Q2P], [T.q3, ...push(CAM_Q2P, 0.06)]]],
  ["Q3", T.q3, "panel"],
  ["Q4", T.q4, [[T.q4, ...CAM_Q4], [T.q4d, ...push(CAM_Q4, 0.08)]]],
  ["Q4d", T.q4d, [[T.q4d, ...CAM_Q4D], [T.q4a, ...push(CAM_Q4D, 0.06)]]],
  ["Q4a", T.q4a, [[T.q4a, ...CAM_Q4A], [T.q4m, ...push(CAM_Q4A, 0.05)]]],
  ["Q4m", T.q4m, [[T.q4m, ...CAM_Q4M], [T.q4b, ...push(CAM_Q4M, 0.05)]]],
  ["Q4b", T.q4b, [[T.q4b, ...CAM_Q4B], [T.c, ...push(CAM_Q4B, 0.1)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
