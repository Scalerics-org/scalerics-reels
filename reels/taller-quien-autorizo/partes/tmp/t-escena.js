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
const L = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
const graciela = mkP(ELENCO.clienta);
// los compañeros de la reunión (de espaldas, sin cara visible): mismo estilo
const comp1 = mkP({ ...DEFECTO, nombre: "Compañero", pelo: PELO.negro, peinado: "corto", camisa: 0x8fa3bf, mangas: "largas", pantalon: MARCA.navy2 });
const comp2 = mkP({ ...DEFECTO, nombre: "Compañera", piel: PIEL.clara, pelo: 0x7a4a2e, peinado: "rodete", camisa: MARCA.cr2, mangas: "largas", pantalon: 0x3a3f4a });
const daniel = mkP(ELENCO.daniel);   // (r2) al volante de su camioneta (P2d)
const TODOS = [oscar, maxi, walter, graciela, comp1, comp2, daniel];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false }), 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// la mano que sostiene el celular en los insertos (con antebrazo: entra desde el borde, no flota)
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
const manoW = conBrazo(crearManoInserto(ELENCO.walter.piel, MARCA.cr2), MARCA.cr2); scene.add(manoW);
const manoM = conBrazo(crearManoInserto(ELENCO.maxi.piel, MARCA.gd), MARCA.gd); scene.add(manoM);
const manoO = conBrazo(crearManoInserto(ELENCO.oscar.piel, MARCA.navy2), MARCA.navy2); scene.add(manoO);
for (const m of [manoW, manoM, manoO]) m.userData.pulgar.visible = true;
// (r1) el pulgar de Walter que corta la llamada (P3i): dos falanges con uña, entra desde el borde del celular y toca el rojo
const PULGAR = new THREE.Group(); scene.add(PULGAR);
{ const pm = mat(ELENCO.walter.piel, 0.55); const f1 = mesh(new THREE.CapsuleGeometry(0.0105, 0.03, 4, 12), pm, 0, -0.03, 0); PULGAR.add(f1); const f2 = mesh(new THREE.CapsuleGeometry(0.0095, 0.022, 4, 12), pm, 0, 0.0, 0.001); PULGAR.add(f2); const un = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0, 0.008, 0.0085); un.scale.set(0.0065, 0.008, 0.0016); PULGAR.add(un); PULGAR.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } }); }
// dónde está cada uno
const FW = V3(0, 0, 0); autoW.updateMatrixWorld(true);
const FRENO_W = () => { autoW.updateMatrixWorld(true); return FRENO.localToWorld(V3(0.02, 0.0, 0.0)); };
const PASTILLA_W = () => { FRENO.updateMatrixWorld(true); return FRENO.userData.piv.localToWorld(V3(0.024, 0.15, 0)); };
const MAX_1 = { x: -1.28, z: -1.72 };    // Maxi con la linterna, a la derecha de la rueda (P1, Q1)
const OSC_1 = { x: -0.42, z: -1.0 };     // Óscar con la orden (P1, Q1)
const WAL_3 = { x: -1.95, z: -0.35 };    // el plano a dos de las 18:10 (P3, Q4): Walter adelante del auto levantado
const OSC_3 = { x: -1.02, z: -0.62 };
const MAX_3 = { x: -0.32, z: -1.0 };
const WAL_B = { x: 4.5, z: -1.72 };      // el recuerdo: Walter del otro lado del banco
const GRA_V = { x: 1.3, z: -6.15 };      // Graciela en la vereda (y = 0,12)
const MAX_G = { x: 1.95, z: -5.0 };
const CAM_WC = [-0.85, 1.35, 1.55, -1.95, 1.2, -0.35, 36];      // (r1) Walter de 3/4 de frente (remate)      // Maxi en el portón
const WAL_OF = { x: OFX, z: -0.66 };     // Walter en la reunión (sentado)
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.m1c = crearGlobo(["[en el hierro.]"], 70);   // (final) durante el push-in: la cola de la frase arriba, sin cola
GL.m1 = crearGlobo(["Jefe, las pastillas", "de adelante:", "[en el hierro.]"], 70); GL.m1b = crearGlobo(["Jefe, las pastillas", "de adelante:", "[en el hierro.]"], 70);
GL.o2 = crearGlobo(["No [atiende.]"], 86);
GL.m3 = crearGlobo(["Walter siempre", "[dice que sí.]"], 78);
GL.w4 = crearGlobo(["¿Y quién te", "[autorizó?]"], 84);
GL.o5 = crearGlobo(["[Esperamos.]"], 88);
GL.gr = crearGlobo(["¿Hay [lugar?]"], 80); GL.grb = crearGlobo(["¿Hay [lugar?]"], 80); GL.dan = crearGlobo(["¿Hay [lugar?]"], 80);
GL.m6 = crearGlobo(["Está [Walter.]"], 84);
G2("w7", ["¡Óscar!", "¿Todavía [arriba?]"], 80, [1]);
GL.o8 = crearGlobo(["Te llamé", "[cinco veces.]"], 80);
GL.w9 = crearGlobo(["¿Y por qué no", "las [cambiaste?]"], 78);
GL.w10 = crearGlobo(["¡Si yo siempre", "[digo que sí!]"], 84);
G2("w11", ["Uh, el taller.", "[Después llamo.]"], 78, [1]);
GL.o13 = crearGlobo(["Sacale [foto]", "y bajá el auto."], 78);
GL.m14 = crearGlobo(["Pasá, [Graciela.]"], 80);
GL.w15 = crearGlobo(["[Aprobado.]"], 84);
G2("w16", ["¿Y las pastillas?", "¿Quién te [autorizó?]"], 74, [1]);
G2("o17", ["Vos.", "A las [diez y cuarenta y dos.]"], 64, [1]);
G2("w18", ["¡Viste!", "Yo siempre [digo que sí.]"], 70, [1]);
GL.o19 = crearGlobo(["Y ahora queda", "[con hora.]"], 82);
const ROT_ = {
  pas: crearRotulo([["Pastilla:", null, 52], ["en el hierro", ROJO, 64]], 52),
  pasb: crearRotulo([["Pastilla:", null, 52], ["en el hierro", ROJO, 64]], 52),
  p2: crearRotulo([["Elevador parado: 8 h 30 min", ROJO, 54], ["2 autos que no entraron:", null, 46], ["$ 31.200", ROJO, 62]], 50),
  q1: crearRotulo([["Foto, repuesto y precio,", null, 52], ["en la orden", VERDE, 62]], 52),
  q3: crearRotulo([["Mientras esperaba, el elevador trabajó", null, 42], ["Elevador parado: 0 horas", VERDE, 58]], 46),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_P1 = [-0.2, 1.45, 1.6, -2.1, 1.35, -2.3, 50];
const CAM_P1B = [-1.65, 1.2, -0.62, -1.95, 1.1, -1.8, 34];      // (r2) el push-in entra por la izquierda de Maxi: no lo corta en el borde      // el push-in a la pinza ("en el hierro")
const CAM_P1M = [-0.95, 1.95, 0.45, -1.95, 1.15, -1.8, 40];      // (final) el push-in pasa por arriba de Maxi
const CAM_ON = [0.75, 1.42, 1.65, -0.35, 1.22, -1.0, 40];   // (final) más abierto: la mano y el celular enteros         // Óscar (P1n con el celular; Q1o)
const CAM_MX = [-0.01, 1.4, 1.1, -1.28, 1.2, -1.72, 36];        // Maxi se encoge de hombros
const CAM_FL = [4.85, 1.35, -4.3, 4.5, 1.2, -1.72, 38];         // el recuerdo, desde atrás del banco
const CAM_OE = [-1.5, 1.0, 1.6, -0.42, 1.15, -1.0, 40];   // desde abajo, adelante a la izquierda: Óscar mira para arriba al auto   // desde abajo del auto: Óscar mira para arriba, hacia cámara         // "Esperamos.": Óscar mira para arriba, desde abajo
const CAM_GEN = [-2.5, 1.35, 2.15, -2.75, 1.75, -3.5, 50];   // (r2) el auto más arriba en cuadro: el rótulo no tapa la patente      // (r1) el general cerrado: el auto arriba llena el ancho, el reloj grande arriba       // el general: el auto arriba, el portón y el reloj
const CAM_GRA = [1.15, 1.22, -2.4, 1.55, 1.12, -6.0, 44];
const CAM_ENTRA = [0.15, 1.25, -0.6, 0.65, 1.3, -3.6, 46];
const CAM_D = [-1.3, 1.1, 3.3, -1.3, 1.3, -0.8, 56];          // el plano a dos (el auto arriba atrás de Walter)
const CAM_O3 = [-2.07, 1.4, 2.2, -1.02, 1.22, -0.62, 36];
const CAM_W3 = [-0.54, 1.4, 2.29, -1.95, 1.22, -0.35, 36];
const CAM_OM = [-0.15, 1.35, 2.75, -0.68, 1.15, -0.8, 40];        // la pausa: Óscar y Maxi se miran
const CAM_Q1F = [-0.2, 1.35, 0.6, -1.5, 1.2, -1.75, 42];        // Maxi levanta la tablet hacia la rueda
const CAM_Q2 = [1.15, 1.22, -2.4, 1.55, 1.12, -6.0, 44];
const CAM_OF = [OFX + 0.3, 1.25, 2.35, OFX, 0.92, -0.4, 40];    // la reunión
const CAM_OFW = [OFX + 0.35, 1.25, 2.3, OFX, 1.0, -0.66, 36];    // Walter de cerca, se tapa la boca
const CAM_DANV = [2.0, 1.2, -3.4, 2.15, 1.0, -8.3, 46];      // (r2) la camioneta de Daniel, más cerrado
const CAM_C = [-0.75, 1.32, 2.15, -1.02, 1.03, -0.62, 38];   // (r2) un poco más atrás y la mira más arriba: el pelo no toca el borde         // Óscar a cámara
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_P1], [T.pas - 0.18, ...CAM_P1]]],
  ["P1p", T.pas - 0.18, [[T.pas - 0.18, ...push(CAM_P1B, -0.25, -6)], [T.pas + 0.3, ...CAM_P1B], [T.p1v, ...push(CAM_P1B, 0.06)]]],   // (final) corte a la pinza (el push-in cortaba a Maxi)
  ["P1v", T.p1v, "mesa"],                                      // inserto: el celular de Walter boca abajo vibra
  ["P1n", T.p1n, [[T.p1n, ...CAM_ON], [T.p1m, ...push(CAM_ON, 0.06)]]],
  ["P1m", T.p1m, [[T.p1m, ...CAM_MX], [T.fl, ...push(CAM_MX, 0.06)]]],
  ["FL", T.fl, [[T.fl, ...CAM_FL], [T.p1e, ...push(CAM_FL, 0.12)]]],
  ["P1e", T.p1e, [[T.p1e, ...CAM_OE], [T.p2, ...push(CAM_OE, 0.08)]]],
  ["P2", T.p2, [[T.p2, ...CAM_GEN], [T.p2g, ...push(CAM_GEN, 0.03)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_GRA], [T.p2r, ...push(CAM_GRA, 0.05)]]],
  ["P2d", T.p2d, [[T.p2d, ...CAM_DANV], [T.p2r, ...push(CAM_DANV, 0.04)]]],   // (r1) la camioneta de Daniel frena: "¿Hay lugar?"
  ["P2r", T.p2r, [[T.p2r, ...push(CAM_GEN, 0.03)], [T.p3, ...push(CAM_GEN, 0.08)]]],
  ["P3", T.p3, [[T.p3, ...CAM_ENTRA], [T.p3o, ...push(CAM_ENTRA, 0.12)]]],   // (r1) un solo plano: "¡Óscar! ¿Todavía arriba?"
  ["P3o", T.p3o, [[T.p3o, ...CAM_O3], [T.p3w, ...push(CAM_O3, 0.05)]]],
  ["P3w", T.p3w, [[T.p3w, ...push(CAM_D, 0.04)], [T.p3p, ...push(CAM_D, 0.08)]]],
  ["P3p", T.p3p, [[T.p3p, ...CAM_OM], [T.p3c, ...CAM_OM]]],
  ["P3c", T.p3c, [[T.p3c, ...CAM_WC], [T.p3l, ...push(CAM_WC, 0.08)]]],   // (r1) Walter de frente en el remate
  ["P3l", T.p3l, [[T.p3l, ...CAM_D], [T.p3i, ...push(CAM_D, 0.04)]]],
  ["P3i", T.p3i, "llamada"],                                   // inserto: "Mecánica Óscar · llamando" y el pulgar corta
  ["P3u", T.p3u, [[T.p3u, ...push(CAM_D, 0.04)], [P1, ...push(CAM_D, 0.09)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_P1], [T.pasb - 0.18, ...CAM_P1]]],
  ["Q1p", T.pasb - 0.18, [[T.pasb - 0.18, ...push(CAM_P1B, -0.25, -6)], [T.pasb + 0.3, ...CAM_P1B], [T.q1o, ...push(CAM_P1B, 0.06)]]],
  ["Q1o", T.q1o, [[T.q1o, ...CAM_ON], [T.q1f, ...push(CAM_ON, 0.06)]]],
  ["Q1f", T.q1f, "visor"],                                     // (r1) por encima del hombro de Maxi: la tablet con la pastilla en pantalla
  ["Q1t", T.q1t, "tabletO"],                                   // inserto: la orden 1.640 con la foto, [Enviar a Walter]
  ["Q2", T.q2, [[T.q2, ...CAM_Q2], [T.q3, ...push(CAM_Q2, 0.04)]]],
  ["Q3i", T.q3i, "chat"],                                      // inserto: el chat con la foto y [Aprobar]
  ["Q3w", T.q3w, [[T.q3w, ...CAM_OFW], [T.q3t, ...push(CAM_OFW, 0.06)]]],
  ["Q3t", T.q3t, "banco"],                                     // la tablet del atril: "Aprobado" y el panel
  ["Q4", T.q4, [[T.q4, ...CAM_D], [T.q4o, ...push(CAM_D, 0.05)]]],
  ["Q4o", T.q4o, [[T.q4o, ...CAM_O3], [T.q4i, ...push(CAM_O3, 0.05)]]],
  ["Q4i", T.q4i, "registro"],                                  // inserto: "Aprobado por Walter · 10:42"
  ["Q4w", T.q4w, [[T.q4w, ...CAM_W3], [T.q4c, ...push(CAM_W3, 0.08)]]],
  ["Q4c", T.q4c, [[T.q4c, ...CAM_O3], [T.c, ...push(CAM_O3, 0.06)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
