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
// LOS PERSONAJES. Lucho es nuevo: rulos cobrizos y piel clara, para que no se confunda con Fabián (jopo negro) con el mismo uniforme
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const CHALECO = { color: 0x22304a, botones: C.cr, limpio: true };
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: CHALECO }),
  walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0x5f7fa8, cuello: C.cr, campera: null }), susana: mkP(ELENCO.susana),
  lucho: mkP({ ...ELENCO.fabian, nombre: "Lucho", piel: PIEL.clara, pelo: 0xb5652c, peinado: "rulos", cejasColor: 0x8a4a20, mejillas: 0xe8906f, nariz: 0.062, panza: 1.06, alto: 0.97, chaleco: CHALECO, pantalon: 0x5a606b }),
};
const { raul, fabian, walter, susana, lucho } = PJ;
susana.ponerCampera(false);
const TODOS = Object.values(PJ);
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

// ================= DÓNDE ESTÁ CADA UNO =================
const ZP = -0.12;                                    // el pasillo de atrás de la mesa
const RAUL_G = { x: -0.86, z: -2.6 };                // detrás de la parrilla, las brasas adelante
const FAB_C = { x: 0.24, z: -2.56 };                 // detrás del mostrador, al lado de la parrilla
const RAUL_H = { x: 1.55, z: -1.35 };                // delante de la heladera (P2r)
const RAUL_S = { x: 2.34, z: -2.0 };                 // al costado de la heladera (P3r)
const RAUL_M = { x: 0.05, z: 0.12 };                   // de mozo, detrás de la mesa
const RAUL_5 = { x: -0.52, z: -1.12 };               // Q5: delante de la parrilla
const RAUL_C = { x: -1.3, z: -1.12 };
const FAB_4 = { x: -0.12, z: ZP }, LUC_4 = { x: 1.03, z: ZP - 0.5 };
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// una burbuja con el nombre del que habla arriba (el que no está en cuadro)
function globoN(nombre, lineas, px) { const med = document.createElement("canvas").getContext("2d"), limpio = (l) => l.replace(/[[\]]/g, ""); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0))); med.font = F(800, 48); const W = Math.round(Math.max(an + px * 1.1, med.measureText(nombre).width + 90)), H = Math.round(74 + lineas.length * px * 1.24 + px * 0.5); return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 74); x.fillStyle = "#5ce611"; x.font = F(800, 48); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(nombre, w / 2, 42); lineas.forEach((l, i) => textoSel(x, l, w / 2, 74 + (h - 74) / 2 + (i - (lineas.length - 1) / 2) * px * 1.24, px)); }); }
GL.w1 = crearGlobo(["¿Quién", "[atiende acá?]"], 78);
GL.yoF = crearGlobo(["[¡Yo!]"], 124); GL.yoF2 = crearGlobo(["[¡Yo!]"], 108); GL.yoL = crearGlobo(["[¡Yo!]"], 108);
GL.r3 = crearGlobo(["¿Y el", "[otro mozo?]"], 104);
GL.f4 = crearGlobo(["Está en", "[la hoja.]"], 108);
GL.g5t = globoN("GASTÓN · altavoz", ["Cambié", "con [Lucho.]"], 104);
GL.l6t = globoN("LUCHO · altavoz", ["Cambié con", "[vos, Raúl.]"], 92);
GL.l7 = globoN("LUCHO", ["Raúl, ¿me cubrís", "[el sábado?]"], 88);
GL.r8 = crearGlobo(["Sí, sí. [Dale.]"], 108);
GL.s9 = crearGlobo(["Decile al dueño", "que [falta un mozo.]"], 80);
GL.r10 = crearGlobo(["[Ya sabe.]"], 132);
GL.g5 = globoN("GASTÓN", ["Cambié con [Lucho.]"], 84);
GL.r12 = crearGlobo(["[Falta uno]", "el sábado."], 100);
GL.f13 = crearGlobo(["Hoy es", "[jueves.]"], 104);
GL.r8c = globoN("RAÚL", ["Sí, sí. [Dale.]"], 92);
GL.f14 = crearGlobo(["Con", "[el dedo.]"], 124);
GL.w16 = crearGlobo(["¿Puedo", "[elegir?]"], 96);
G2("r17", ["Fabián, ¿me cubrís", "[el martes?]"], 88, []);
GL.f18 = crearGlobo(["Sí, sí. [Dale.]"], 100);
GL.r19 = crearGlobo(["Con [el dedo.]"], 108);
const ROT_ = {
  plata: crearRotulo([["3 mesas se fueron sin pedir", null, 60], ["$ 15.000", ROJO, 170], ["10 cubiertos × $ 1.500", null, 58]], 60),
  plata0: crearRotulo([["3 mesas se fueron sin pedir", null, 60], ["$ 15.000", ROJO, 170], [" ", null, 58]], 60),
  celG: crearRotulo([["El celular de Gastón", null, 66]], 60), celR: crearRotulo([["El celular de Raúl", null, 66]], 60),
  cambia: crearRotulo([["Recién ahí", null, 62], ["cambia el turno", VERDE, 76]], 60), jueves: crearRotulo([["Resuelto", null, 62], ["desde el jueves", VERDE, 76]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [0.0, 3.0, 4.75, 0.02, 1.27, 0.42, 47];                 // el cuadro 0 (P1, Q4)
const CAM_1R = [-0.66, 1.72, -0.05, -0.8, 1.42, -2.5, 42];            // Raúl cuenta los mozos
const CAM_1F = [0.12, 1.7, 2.55, 0.72, 1.46, ZP, 42];                 // Fabián de paso, la heladera atrás
const CAM_2R = [1.42, 1.6, 1.4, 1.58, 1.45, -1.4, 42];                // Raúl y el altavoz
const CAM_3R = [2.95, 1.62, -0.1, 2.39, 1.4, -2.0, 42];               // Raúl leyó su nombre
const CAM_G = [-0.34, 1.78, -0.42, -0.87, 1.41, -2.42, 45];             // P3b = Q3r: el jueves, la carne en el fuego
const CAM_4 = [0.0, 2.55, 4.2, 0.0, 1.08, 0.42, 45];                  // Raúl de mozo, los tres
const CAM_4S = [0.5, 1.75, 2.75, -0.5, 1.28, 1.1, 43];                 // Susana
const CAM_4R = [0.0, 1.68, 2.35, 0.0, 1.43, 0.2, 42];                 // "Ya sabe."
const CAM_2D = [-0.3, 1.74, 1.65, -0.31, 1.38, -2.5, 41];               // Raúl y Fabián, el celular en el medio
const CAM_3F = [0.0, 1.62, 0.1, 0.08, 1.48, -2.5, 42];                // Fabián y el celular
const CAM_4W = [0.6, 2.35, 3.9, 0.5, 1.3, 0.6, 43];                 // Walter en el medio de los dos
const CAM_5 = [0.04, 1.8, 3.0, 0.02, 1.33, -1.0, 43];                // Q5: los dos
const CAM_5R = [-0.04, 1.62, 1.1, -0.37, 1.42, -1.05, 44];              // Raúl y el celular
const CAM_C = [-1.3, 1.45, 1.02, -1.3, 1.08, -1.12, 44];              // el cierre
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.p1r, ...push(CAM_0, 0.04)]]],
  ["P1r", T.p1r, [[T.p1r, ...CAM_1R], [T.p1f, ...push(CAM_1R, 0.05)]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_1F], [T.p2, ...push(CAM_1F, 0.04)]]],
  ["P2", T.p2, "tira"],
  ["P2r", T.p2r, [[T.p2r, ...CAM_2R], [T.p3, ...push(CAM_2R, 0.05)]]],
  ["P3", T.p3, "tira"],
  ["P3r", T.p3r, [[T.p3r, ...CAM_3R], [T.p3b, ...push(CAM_3R, 0.05)]]],
  ["P3b", T.p3b, [[T.p3b, ...CAM_G], [T.p4, ...push(CAM_G, 0.05)]]],
  ["P4", T.p4, [[T.p4, ...CAM_4], [T.p4s, ...push(CAM_4, 0.02)]]],
  ["P4s", T.p4s, [[T.p4s, ...CAM_4S], [T.p4r, ...push(CAM_4S, 0.06)]]],
  ["P4r", T.p4r, [[T.p4r, ...CAM_4R], [T.p4p, ...push(CAM_4R, 0.06)]]],
  ["P4p", T.p4p, [[T.p4p, ...CAM_4], [P1, ...push(CAM_4, 0.03)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, "gaston"],
  ["Q2", T.q2, "uno"],
  ["Q2d", T.q2d, [[T.q2d, ...CAM_2D], [T.q3, ...push(CAM_2D, 0.02)]]],
  ["Q3", T.q3, "aprobar"],
  ["Q3r", T.q3r, [[T.q3r, ...CAM_G], [T.q3i, ...push(CAM_G, 0.02)]]],
  ["Q3i", T.q3i, "aprobar"],
  ["Q3f", T.q3f, [[T.q3f, ...CAM_3F], [T.q3t, ...push(CAM_3F, 0.05)]]],
  ["Q3t", T.q3t, "aprobar"],
  ["Q3b", T.q3b, "hoy"],
  ["Q4", T.q4, [[T.q4, ...CAM_0], [T.q4w, ...push(CAM_0, 0.04)]]],
  ["Q4w", T.q4w, [[T.q4w, ...CAM_4W], [T.q5, ...push(CAM_4W, 0.05)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_5], [T.q5r, ...push(CAM_5, 0.05)]]],
  ["Q5r", T.q5r, [[T.q5r, ...CAM_5R], [T.q5s, ...push(CAM_5R, 0.04)]]],
  ["Q5s", T.q5s, [[T.q5s, ...push(CAM_5, 0.05)], [T.c, ...push(CAM_5, 0.08)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.012)]]],
];
// la cámara de los papeles: recorre la tira a una distancia fija; en la esquina gira 90° alrededor del canto (nunca hay corte)
function camTira(sc, yc, d) {
  const g = 0.2, an = eio2(cl((sc - (HEL.w - g)) / (2 * g))) * Math.PI / 2, m = enTira(sc, yc);
  return [m.x + Math.sin(an) * d, yc + 0.02, m.z + Math.cos(an) * d, m.x, yc, m.z, 36];
}
const eio2 = (x) => x * x * (3 - 2 * x);
const ANCHO = (w) => w / (2 * Math.tan(18 * D2R) * 0.5625);   // distancia para que entren w metros a lo ancho (fov 36)
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
