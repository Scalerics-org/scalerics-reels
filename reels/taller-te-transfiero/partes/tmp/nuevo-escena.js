// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
const graciela = mkP(ELENCO.clienta);
const daniel = mkP(ELENCO.daniel);
const hugo = mkP(ELENCO.hugo);
const TODOS = [oscar, maxi, walter, graciela, daniel, hugo];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
const GRASA = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false });
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), GRASA, 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// la libreta asoma del bolsillo de la camisa de Hugo (cuando no la tiene en la mano)
const LIB_BOLS = caja(0.07, 0.09, 0.012, mat(0x8f969f, 0.7), 0.1, 0.27, 0.205, 0.004); hugo.cuerpo.add(LIB_BOLS);
const manoDedoO = crearManoDedo(ELENCO.oscar.piel, MARCA.navy2); scene.add(manoDedoO);
const manoW = crearManoInserto(ELENCO.walter.piel, MARCA.cr2); scene.add(manoW);
const manoD = crearManoInserto(ELENCO.daniel.piel, MARCA.navy3); scene.add(manoD);
const manoO = crearManoInserto(ELENCO.oscar.piel, MARCA.navy2); scene.add(manoO);
const manoH = crearManoInserto(ELENCO.hugo.piel, 0xc3c9d1); scene.add(manoH);
// dónde está cada uno
const OSC_A = { x: 3.25, z: -2.15 };     // Óscar, al lado del banco (P1, Q1, P4, Q4, C)
const WAL_A = { x: 2.15, z: -1.72 };     // Walter frente a Óscar, con el auto atrás
const HUG_A = { x: 2.15, z: -1.72 };     // Hugo, en el mismo lugar el lunes
const GRA_V = { x: 1.3, z: -6.15 }, DAN_V = { x: 1.7, z: -6.15 };   // en la vereda (y = 0,12)
const MAX_M = { x: 5.75, z: -4.3 };      // Maxi con el mate, a la derecha de la pizarra
const GRA_S = { x: 3.0, z: -1.25 };      // Graciela en la silla (Q2)
silla.position.set(GRA_S.x, 0, GRA_S.z - 0.02); silla.rotation.y = 0.45;
// ================= GLOBOS Y RÓTULOS =================
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
const GL = {};
GL.w1 = crearGlobo(["¿[Cuánto es,]", "Óscar?"], 74); GL.w1b = crearGlobo(["¿[Cuánto es,]", "Óscar?"], 74);
GL.o2 = crearGlobo(["Dieciocho mil", "[cuatrocientos.]"], 72);
GL.w3 = crearGlobo(["[Te transfiero.]"], 84);
G2("o4", ["Nada.", "Andá con [cuidado.]"], 72, [1]);
GL.o4b = crearGlobo(["Andá con [cuidado.]"], 72);
GL.g5 = crearGlobo(["Te transfiero", "[a la noche.]"], 76);
GL.d6 = crearGlobo(["Te transfiero", "[mañana.]"], 76);
GL.m7 = crearGlobo(["Jefe,", "[¿transfirieron?]"], 76); GL.m7b = crearGlobo(["Jefe,", "[¿transfirieron?]"], 76);
GL.o8 = crearGlobo(["Está [cargando.]"], 84);
GL.h9 = crearGlobo(["Óscar, son", "[sesenta y cuatro mil.]"], 66); GL.h9b = crearGlobo(["Óscar, son", "[sesenta y cuatro mil.]"], 66);
GL.o10 = crearGlobo(["[Te transfiero.]"], 92); GL.o10b = crearGlobo(["[Te transfiero.]"], 84);
GL.h11 = crearGlobo(["Sos el [quinto]", "hoy."], 88);
GL.o13 = crearGlobo(["Te llegó", "al [celular.]"], 76);
G2("d14", ["Uh, cierto.", "[Ahí va.]"], 78, [1]);
G2("o15", ["Ya cargó.", "[Todos.]"], 84, [1]);
G2("h16", ["¿Ya?", "Sos el [primero.]"], 84, [1]);
const ROJO = "#c7655b", VERDE = "#5ce611";
const ROT_ = {
  rep: crearRotulo([["De esto, $ 38.600", ROJO, 64], ["son repuestos", null, 56], ["que pagaste vos", null, 56]], 56),
  cta: crearRotulo([["Al proveedor: $ 64.000", null, 56], ["En la cuenta: $ 9.300", ROJO, 62], ["Te deben: $ 71.800", null, 56]], 56),
  q1: crearRotulo([["Al cerrar la orden, le llega", null, 52], ["el detalle y cómo pagar", VERDE, 58]], 52),
  q2: crearRotulo([["Al que quedó debiendo,", null, 54], ["se lo recuerda solo", VERDE, 60], ["y con buena onda", null, 52]], 54),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
const _m = new THREE.Vector3();
let planoActual = "P1";
// orb(objetivo, distancia, rumbo en grados (0 = desde +z), altura relativa, fov): la cámara alrededor de un punto
const orb = (tx, ty, tz, d, rumbo, dy, fov) => [tx + d * Math.sin(rumbo * D2R), ty + dy, tz + d * Math.cos(rumbo * D2R), tx, ty, tz, fov];
const CAM_A = [2.3, 1.36, 1.55, 2.78, 1.22, -2.0, 46], CAM_A2 = [2.38, 1.36, 1.3, 2.78, 1.24, -2.0, 45];
const CAM_K = () => { const m = puntoLlave(); return [m.x - 0.12, m.y + 0.06, m.z + 0.62, m.x, m.y - 0.02, m.z, 38]; };
const CAM_SALE = [2.9, 1.25, 0.2, 1.0, 1.0, -6.0, 52];
const CAM_PIZ = [4.55, 1.72, -1.95, 4.65, 1.7, -4.87, 50];
const CAM_GRA = [1.6, 1.32, -3.0, 1.45, 1.25, -6.6, 40];
const CAM_DAN = [1.8, 1.32, -3.0, 1.65, 1.25, -6.6, 40];
const CAM_M = [4.85, 1.45, -1.75, 5.25, 1.5, -4.6, 44];
const CAM_O = [2.95, 1.5, -0.85, 3.25, 1.5, -2.15, 34];
const CAM_ENTRA = [3.6, 1.35, 0.6, 1.6, 1.1, -5.0, 50];
const CAM_H = [2.45, 1.52, -0.45, 2.15, 1.47, -1.72, 34];
const CAM_PIZ_PAN = [2.3, 1.45, 1.2, 4.8, 1.7, -4.87, 40];
const CAM_GS = [2.95, 1.25, 1.0, 3.35, 0.95, -1.9, 46];
const CAM_Q3 = [3.13, 1.42, -1.05, 3.25, 1.22, -2.15, 42];
const CAM_C = [3.05, 1.48, -0.25, 3.3, 1.4, -2.15, 44];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_A], [T.p1k, ...CAM_A2]]],
  ["P1k", T.p1k, "llave"],                                   // inserto: el tironcito
  ["P1r", T.p1r, [[T.p1r, ...CAM_A2], [T.p2a, ...push(CAM_A2, 0.06)]]],
  ["P2a", T.p2a, [[T.p2a, ...CAM_SALE], [T.p2b, ...L(CAM_SALE, [2.8, 1.25, -0.3, 1.0, 1.0, -6.5, 50], 1)]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_PIZ], [T.p2c, ...push(CAM_PIZ, 0.04)]]],
  ["P2c", T.p2c, [[T.p2c, ...CAM_GRA], [T.p2d, ...push(CAM_GRA, 0.05)]]],
  ["P2d", T.p2d, [[T.p2d, ...CAM_PIZ], [T.p2e, ...push(CAM_PIZ, 0.04)]]],
  ["P2e", T.p2e, [[T.p2e, ...CAM_DAN], [T.p2f, ...push(CAM_DAN, 0.05)]]],
  ["P2f", T.p2f, [[T.p2f, ...CAM_PIZ], [T.p3, ...push(CAM_PIZ, 0.1)]]],
  ["P3", T.p3, [[T.p3, ...CAM_M], [T.p3i, ...push(CAM_M, 0.05)]]],
  ["P3i", T.p3i, "celO"],                                    // inserto: la app del banco, el pulgar que tira
  ["P3o", T.p3o, [[T.p3o, ...CAM_O], [T.p4, ...push(CAM_O, 0.08)]]],
  ["P4", T.p4, [[T.p4, ...CAM_ENTRA], [T.p4h, ...L(CAM_ENTRA, [3.4, 1.35, 0.3, 1.9, 1.15, -4.0, 48], 1)]]],
  ["P4h", T.p4h, [[T.p4h, ...CAM_A], [T.mira, ...CAM_A2], [T.mira + 0.38, ...CAM_PIZ_PAN], [T.mira + 0.62, ...CAM_PIZ_PAN], [T.p4o, ...CAM_A2]]],
  ["P4o", T.p4o, [[T.p4o, ...CAM_O], [T.p4l, ...push(CAM_O, 0.1)]]],
  ["P4l", T.p4l, [[T.p4l, ...CAM_H], [T.p4i, ...push(CAM_H, 0.05)]]],
  ["P4i", T.p4i, "libreta"],
  ["P4u", T.p4u, [[T.p4u, ...CAM_H], [P1, ...push(CAM_H, 0.1)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_A], [T.q1t, ...CAM_A2]]],
  ["Q1t", T.q1t, "tablet"],
  ["Q1b", T.q1b, [[T.q1b, ...CAM_A], [T.q1w, ...CAM_A2]]],
  ["Q1w", T.q1w, "celW"],
  ["Q1p", T.q1p, "tablet"],
  ["Q1k", T.q1k, "llave"],
  ["Q1r", T.q1r, [[T.q1r, ...CAM_A2], [T.q2, ...push(CAM_A2, 0.06)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_GS], [T.q2d, ...push(CAM_GS, 0.08)]]],
  ["Q2d", T.q2d, "celD"],
  ["Q3", T.q3, [[T.q3, ...CAM_M], [T.q3t, ...push(CAM_M, 0.05)]]],
  ["Q3t", T.q3t, [[T.q3t, ...CAM_Q3], [T.q3b, ...push(CAM_Q3, 0.12)]]],
  ["Q3b", T.q3b, [[T.q3b, ...CAM_PIZ], [T.q4, ...push(CAM_PIZ, 0.06)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_A], [T.q4n, ...CAM_A2]]],
  ["Q4n", T.q4n, "celH"],
  ["Q4h", T.q4h, [[T.q4h, ...CAM_H], [T.q4l, ...push(CAM_H, 0.08)]]],
  ["Q4l", T.q4l, "libreta"],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const cabezaW = (per, y = 1.55) => V3(per === walter ? WAL_A.x : per === hugo ? HUG_A.x : OSC_A.x, y, per === walter ? WAL_A.z : per === hugo ? HUG_A.z : OSC_A.z);
// el punto donde se encuentran las manos de Óscar y del otro (la llave, la factura)
function puntoLlave() { return V3(lerp(WAL_A.x, OSC_A.x, 0.5) + 0.05, 1.12, lerp(WAL_A.z, OSC_A.z, 0.5) + 0.22); }
// Óscar frente al otro (Walter o Hugo): giro de teatro hacia la cámara A
const giroDos = (x, z, wx, wz, k = 0.42) => cheat(x, z, wx, wz, CAM_A, k);
function poseOscar(t, pa) {
  const pr = BASE(OSC_A.x, OSC_A.z, 0, t);
  pr.giro = giroDos(OSC_A.x, OSC_A.z, WAL_A.x, WAL_A.z, 0.45);
  const otro = V3(WAL_A.x, 1.55, WAL_A.z);
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, otro, 1.55, 0.8));
  Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1.0 } });
  const parte1 = !pa.startsWith("Q") && pa !== "C";
  if (pa === "P1" || pa === "P1k" || pa === "P1r" || pa === "Q1" || pa === "Q1b" || pa === "Q1k" || pa === "Q1r" || pa === "Q1t" || pa === "Q1w" || pa === "Q1p") {
    const q = pa.startsWith("Q");
    // la orden de papel en la izquierda (parte 1); la llave en la derecha hasta que la suelta
    pr.manoI = [0.2, 0.22, 0.3]; pr.codoI = [0.9, -0.6, -0.1];
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.2 : T.suelta;
    const M0 = puntoLlave();
    let ext = q ? eio(sg(t, T.da - 0.45, T.da)) : eio(sg(t, T.o2 + 0.3, T.w3));   // el brazo se estira con la llave
    let tir = q ? 0 : Math.max(0, Math.sin(Math.PI * sg(t, T.agarra + 0.1, T.suelta))) * 0.05;   // el tironcito lo arrastra un poco
    const after = eio(sg(t, tS, tS + 0.3));
    const pM = M0.clone().add(V3(0.06, 0.02, -0.02)).add(V3(-tir, 0, 0));
    const reposo = [-0.18, 0.2, 0.3];
    const hacia = manoMundo(oscar, pr, pM);
    pr.manoD = lerpV(lerpV(reposo, hacia, ext), [-0.29, -0.08, 0.05], after); pr.codoD = [-0.9, -0.5, -0.1];
    if (q && t < T.da - 0.45) pr.manoD = [-0.29, -0.08, 0.05];
    if (q) { pr.manoI = [0.29, -0.08, 0.05]; pr.codoI = null; Object.assign(pr, { ojos: { ...pr.ojos, feliz: 0.4 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 }, cejas: { alto: 0.25, ang: 0 } }); }
    // en el tironcito: mira la llave, no a Walter; la sonrisa se le congela
    if (!q && t >= T.agarra && t < T.suelta + 0.1) { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, M0, 1.55, 0.9)); pr.boca = { sonrisa: 0.05, abierta: 0, ancho: 0.9 }; pr.cejas = { alto: 0.0, ang: 0.3, asim: 0.3 }; }
    if (!q && t >= T.suelta + 0.1) { pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.3, ang: 0.35 }; pr.ojos = { ...pr.ojos, feliz: 0.35, abiertos: 0.85 }; }
    if (pa === "Q1t" || (q && t >= T.q1t - 0.2 && t < T.q1b + 0.1)) { pr.giro = giroA(pr.x, pr.z, tabletBanco.position.x, tabletBanco.position.z); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, tabletBanco.position.clone().setY(1.1), 1.55, 0.9)); }
    bocaVoz(pr, t, T.o2, ENV.o2, 0.6); bocaVoz(pr, t, T.o4, ENV.o4, 0.6); bocaVoz(pr, t, T.o13, ENV.o13, 0.6); bocaVoz(pr, t, T.o4b, ENV.o4b, 0.6);
  } else if (pa === "P3o" || pa === "P3i") {
    pr.giro = giroA(pr.x, pr.z, CAM_O[0], CAM_O[2]) - 0.25;
    Object.assign(pr, BRAZOS.celular); pr.cabeza = { giro: 0.0, asiente: 0.38, ladea: 0.04 }; pr.ojos = { x: 0, y: -0.7, abiertos: 0.8, feliz: 0 };
    pr.cejas = { alto: 0.05, ang: 0.2, asim: 0.2 }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.92 };
    bocaVoz(pr, t, T.o8, ENV.o8, 0.5);
  } else if (pa === "P4" || pa === "P4h" || pa === "P4o" || pa === "Q4") {
    const q = pa === "Q4";
    pr.giro = giroDos(OSC_A.x, OSC_A.z, HUG_A.x, HUG_A.z, 0.45);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(HUG_A.x, 1.6, HUG_A.z), 1.55, 0.8));
    // agarra la factura que le da Hugo
    const f = eio(sg(t, q ? T.h9b + 0.1 : T.h9 + 0.1, q ? T.h9b + 0.45 : T.h9 + 0.45));
    pr.manoI = lerpV([0.29, -0.08, 0.05], [0.18, 0.26, 0.32], f); pr.codoI = f > 0.05 ? [0.9, -0.6, -0.1] : null;
    if (!q) {
      // mira la pizarra (gira la cabeza para atrás a la derecha) y vuelve a Hugo
      const u = eio(sg(t, T.mira, T.mira + 0.3)) * (1 - eio(sg(t, T.mira + 0.62, T.mira + 0.85)));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(HUG_A.x, 1.6, HUG_A.z), 1.55, 0.8), mirar(pr.x, pr.z, pr.giro, V3(PIZ.x, PIZ.y, PIZ.z), 1.55, 1.25), u));
      pr.torso = -0.35 * u;
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.05 }, cejas: { alto: 0.1, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
      if (pa === "P4o") { pr.giro = giroA(pr.x, pr.z, HUG_A.x, HUG_A.z) + 0.55; Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(HUG_A.x, 1.6, HUG_A.z), 1.55, 0.8)); pr.ojos = { ...pr.ojos, abiertos: 0.85, feliz: 0.25 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1.02 }; pr.cejas = { alto: 0.35, ang: 0.0 }; }
      bocaVoz(pr, t, T.o10, ENV.o10, 0.6);
    } else {
      // el celular en la derecha; toca "Confirmar" mientras dice "Te transfiero."
      pr.manoD = [-0.1, 0.3, 0.33]; pr.codoD = [-0.8, -0.6, -0.2];
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
      bocaVoz(pr, t, T.o10b, ENV.o10, 0.6);
    }
  } else if (pa === "Q3t") {
    pr.giro = giroA(pr.x, pr.z, CAM_Q3[0], CAM_Q3[2]) - 0.1; pr.cabeza = { giro: 0.06, asiente: 0.04, ladea: 0.04 };
    Object.assign(pr, { ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.3, ang: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    bocaVoz(pr, t, T.o15, ENV.o15, 0.55);
    pr.manoI = [0.15, 0.12, 0.36]; pr.manoD = [-0.15, 0.12, 0.36]; pr.codoI = [0.6, -0.8, -0.3]; pr.codoD = [-0.6, -0.8, -0.3];
  } else if (pa === "C") {
    pr.giro = giroA(pr.x, pr.z, CAM_C[0], CAM_C[2]) - 0.08;
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: 0.04 };
    pr.manoI = [0.26, 0.06, 0.22]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.22, 0.12, 0.2]; pr.codoD = [-0.9, -0.6, -0.2];
    bocaVoz(pr, t, T.o17, ENV.o17, 0.55);
  }
  return pr;
}
function poseWalter(t, pa) {
  const pr = BASE(WAL_A.x, WAL_A.z, 0, t);
  pr.giro = giroDos(WAL_A.x, WAL_A.z, OSC_A.x, OSC_A.z, 0.5);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.06 } });
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.55, 0.8));
  const q = pa.startsWith("Q");
  const M0 = puntoLlave();
  // la mano derecha va a la llave (el cartón) y tira
  const tA = q ? T.da : T.agarra;
  const va = eio(sg(t, tA - 0.4, tA));
  const tir = q ? 0 : 0.07 * eio(sg(t, T.agarra + 0.05, T.agarra + 0.25)) + 0.012 * Math.sin((t - T.agarra) * 30) * sg(t, T.agarra + 0.2, T.agarra + 0.3) * (1 - sg(t, T.suelta - 0.1, T.suelta));
  const pM = M0.clone().add(V3(-0.04 - tir, -0.04, 0.0));
  pr.manoD = lerpV([-0.29, -0.08, 0.05], manoMundo(walter, pr, pM), va); pr.codoD = va > 0.05 ? [-0.9, -0.5, 0] : null;
  // en el tironcito: levanta las cejas, mira a Óscar, sin enojo
  if (!q && t >= T.agarra + 0.15 && t < T.suelta) { pr.cejas = { alto: 0.75, ang: 0.15, asim: 0.4 }; pr.boca = { sonrisa: 0.35, abierta: 0.05, ancho: 1.0 }; }
  // después se va: la llave en la mano, gira hacia el auto y camina
  const tVa = q ? T.o4b + LEN.o4b - 0.25 : T.o4 + LEN.o4 - 0.3;
  if (t >= tVa) { const u = eio(sg(t, tVa, tVa + 0.35)); pr.giro = lerp(pr.giro, giroA(WAL_A.x, WAL_A.z, CAR_P.x + 0.9, CAR_P.z - 0.5), u); pr.paso = sg(t, tVa + 0.15, tVa + 0.3); const k = sg(t, tVa + 0.2, tVa + 2.0); pr.x = lerp(WAL_A.x, CAR_P.x + 0.95, k); pr.z = lerp(WAL_A.z, CAR_P.z + 0.2, k); pr.manoD = lerpV(pr.manoD, [-0.25, 0.05, 0.12], u); Object.assign(pr, { cabeza: { giro: 0.2 * (1 - u), asiente: 0.02, ladea: 0.02 } }); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.25, 0.75, 0.1], eio(sg(t, tVa + 0.1, tVa + 0.4)) * (1 - eio(sg(t, tVa + 0.8, tVa + 1.1)))); pr.codoI = [1, 0.3, 0]; }
  // Q1: el celular vibra en el bolsillo; lo saca en "Te llegó al celular." y paga
  if (q && pa !== "Q1k" && t >= T.o13 - 0.1 && t < T.da - 0.4) { const u = eio(sg(t, T.o13 - 0.1, T.o13 + 0.25)); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.08, 0.3, 0.32], u); pr.codoI = [0.6, -0.8, -0.3]; pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.06, 0.28, 0.32], u); Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, { cabeza: { giro: 0, asiente: 0.38, ladea: 0.04 }, ojos: { x: 0, y: -0.7 } }, u)); }
  bocaVoz(pr, t, q ? T.w1b : T.w1, ENV.w1, 0.7); bocaVoz(pr, t, T.w3, ENV.w3, 0.7);
  return pr;
}
function poseHugo(t, pa) {
  const pr = BASE(HUG_A.x, HUG_A.z, 0, t);
  pr.giro = giroDos(HUG_A.x, HUG_A.z, OSC_A.x, OSC_A.z, 0.5);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1.0 } });
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.6, 0.8));
  // la carpeta bajo el brazo izquierdo
  pr.manoI = [0.24, 0.1, 0.12]; pr.codoI = [1, -0.3, -0.2];
  const q = pa.startsWith("Q");
  if (pa === "P4") {
    // entra caminando desde el portón
    const k = eo(sg(t, T.p4, T.p4h - 0.05)); pr.x = lerp(1.55, HUG_A.x, k); pr.z = lerp(-4.6, HUG_A.z, k); pr.paso = 1 - sg(t, T.p4h - 0.25, T.p4h - 0.05);
    pr.giro = giroA(1.55, -4.6, HUG_A.x, HUG_A.z);
  }
  // le da la factura a Óscar en "son sesenta y cuatro mil"
  const t9 = q ? T.h9b : T.h9;
  const f = eio(sg(t, t9 - 0.2, t9 + 0.2)) * (1 - eio(sg(t, t9 + 0.45, t9 + 0.7)));
  if (pa === "P4h" || pa === "Q4") pr.manoD = lerpV([-0.29, -0.08, 0.05], manoMundo(hugo, pr, puntoLlave().add(V3(0.08, 0.1, 0))), f), pr.codoD = f > 0.05 ? [-0.9, -0.5, 0] : null;
  // P4: la libreta (izquierda) y la birome (derecha) a la altura del pecho
  const conLib = (pa === "P4u" || pa === "P4l" || pa === "P4i") || (q && t >= T.q4l - 0.4);
  if (conLib || pa === "Q4l") { pr.manoI = [0.1, 0.32, 0.32]; pr.codoI = [0.8, -0.7, -0.2]; pr.manoD = [-0.08, 0.36, 0.34]; pr.codoD = [-0.8, -0.7, -0.2]; }
  if (pa === "P4l") { const u = eio(sg(t, T.p4l, T.p4l + 0.35)); pr.manoD = lerpV([-0.06, 0.3, 0.2], [-0.08, 0.36, 0.34], u); pr.manoI = lerpV([0.24, 0.1, 0.12], [0.1, 0.32, 0.32], u); Object.assign(pr, { ojos: { ...pr.ojos, feliz: 0.1, abiertos: 0.85 }, cejas: { alto: 0.05, ang: 0.25 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); }
  if (pa === "P4u") { pr.giro = giroA(pr.x, pr.z, CAM_H[0], CAM_H[2]) + 0.45; Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.6, 0.8)); Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.7, feliz: 0.25, tension: 0.1 }, cejas: { alto: 0.15, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.95 } }); }
  if (pa === "Q4h") {
    pr.giro = giroA(pr.x, pr.z, CAM_H[0], CAM_H[2]) + 0.45;
    // el celular en la derecha: lo mira, mira a Óscar
    pr.manoD = [-0.06, 0.32, 0.33]; pr.codoD = [-0.8, -0.7, -0.2];
    const u = eio(sg(t, T.h16 + 0.15, T.h16 + 0.4));
    Object.assign(pr, mirarMix({ cabeza: { giro: 0, asiente: 0.35, ladea: 0.03 }, ojos: { x: 0, y: -0.6 } }, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.6, 0.8), u));
    Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.85, ang: 0.15 }, boca: { sonrisa: lerp(0.2, 0.7, u), abierta: 0.05, ancho: 1.05 } });
  }
  if (pa === "Q4" && t >= T.transf + 0.3) { Object.assign(pr, { cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } }); }
  bocaVoz(pr, t, t9, ENV.h9, 0.65); bocaVoz(pr, t, T.h11, ENV.h11, 0.6); bocaVoz(pr, t, T.h16, ENV.h16, 0.65);
  return pr;
}
function poseMaxi(t, pa) {
  const pr = BASE(MAX_M.x, MAX_M.z, 0, t);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1.0 } });
  if (pa === "P3" || pa === "Q3") {
    // con el mate, al lado de la pizarra, le pregunta a Óscar (fuera de cuadro, adelante a la izquierda)
    pr.giro = cheat(pr.x, pr.z, OSC_A.x, OSC_A.z, CAM_M, 0.55);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.5, OSC_A.z), 1.5, 0.8));
    pr.manoI = [0.14, 0.3, 0.3]; pr.codoI = [0.9, -0.7, -0.2];
    pr.cejas = { alto: 0.6, ang: 0.3, asim: 0.3 };
    bocaVoz(pr, t, pa === "P3" ? T.m7 : T.m7b, ENV.m7, 0.65);
  } else {
    // escribe (P2b/d/f) o borra (Q3b) en la pizarra: parado delante, un poco a la derecha del renglón
    const esc = escrituraEn(t);
    const w = pizW(esc.u, esc.v);
    pr.x = Math.min(5.7, w.x + 0.5); pr.z = PIZ.z + 0.62;
    pr.giro = -Math.PI + 0.75;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, w, 1.5, 0.9));
    pr.manoD = manoMundo(maxi, pr, w.clone().add(V3(0, 0, 0.05))); pr.codoD = [-0.6, -0.6, -0.3];
    pr.cejas = { alto: 0.3, ang: 0.15 }; pr.boca = { sonrisa: pa === "Q3b" ? 0.5 : 0.0, abierta: 0, ancho: 0.95 };
  }
  return pr;
}
// dónde escribe Maxi (u, v del lienzo de la pizarra) en cada momento
function escrituraEn(t) {
  const RV = (i) => (318 + i * 136 - 50) / 1008;
  if (t >= T.q3b) { const u = sg(t, T.q3b + 0.1, T.q3b + 0.75); return { u: lerp(0.08, 0.92, u), v: 0.3 + 0.35 * Math.sin(u * 12) * 0.5 + 0.2 }; }
  const tw = [T.wr0, T.wr1, T.wr2, T.wr3];
  let i = 0; for (let k = 0; k < 4; k++) if (t >= tw[k] - 0.2) i = k;
  if (t >= T.tot - 0.1) { const u = sg(t, T.tot, T.tot + 0.5); return { u: lerp(0.58, 0.93, u), v: 0.92 }; }
  const u = sg(t, tw[i], tw[i] + 0.45);
  return { u: lerp(0.1, 0.92, u), v: RV(i) };
}
// ================= RENDER =================
const pizEstado = (t) => {
  if (t >= T.q3b) return [4, 0, 1, sg(t, T.q3b + 0.1, T.q3b + 0.75)];
  if (t >= P2) return [4, 0, 1, 0];
  const tw = [T.wr0, T.wr1, T.wr2, T.wr3]; let n = 0, frac = 0;
  for (let i = 0; i < 4; i++) { if (t >= tw[i] + 0.45) n = i + 1; else if (t >= tw[i]) { frac = sg(t, tw[i], tw[i] + 0.45); break; } else break; }
  if (n >= 4) frac = 0;
  return [n, frac, sg(t, T.tot, T.tot + 0.5), 0];
};
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = VERM === "portada" ? "P1k0" : planoActual;
  const tt = VERM === "portada" ? T.agarra + 0.32 : t;
  const pa2 = pa === "P1k0" ? "P1" : pa;
  // ---- pizarra ----
  dibujarPizarra(...pizEstado(tt));
  // ---- autos ----
  autoW.visible = ["P1", "P1k", "P1r", "P2a", "Q1", "Q1t", "Q1b", "Q1w", "Q1p", "Q1k", "Q1r", "P1k0"].includes(pa);
  autoW.position.set(CAR_P.x, 0, CAR_P.z); autoW.rotation.set(0, Math.PI, 0); autoW.userData.puerta.rotation.y = 0;
  if (pa === "P2a") { const u = sg(tt, T.p2a - 0.1, T.p2b + 0.2); const z = lerp(CAR_P.z, -9.6, eio(u) * 0.55 + u * 0.45); autoW.position.set(CAR_P.x, z < -5.2 ? 0.0 : 0, z); autoW.rotation.y = Math.PI + 0.9 * sg(z, -6.5, -9.2); for (const r of autoW.userData.ruedas) r.rotation.x = -tt * 12; }
  autoG.visible = pa === "P2c"; autoG.position.set(3.2, 0, -8.0); autoG.rotation.set(0, -Math.PI / 2, 0);
  autoD.visible = pa === "P2e"; autoD.position.set(0.0, 0, -8.0); autoD.rotation.set(0, -Math.PI / 2, 0);
  furgon.visible = ["P4", "P4h"].includes(pa); furgon.position.set(1.2, 0, -8.0); furgon.rotation.set(0, Math.PI / 2, 0);
  ponerElevador(0, 0.85);
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  for (const o of [LLAVE, ORDEN, FACTURA, CARPETA, MARCADOR, MATE, LIBRETA, BIROME, celO, celW, celD, celH, tabletO, manoDedoO, manoW, manoD, manoO, manoH]) o.visible = false;
  LIB_BOLS.visible = true;
  const conO = ["P1", "P1k", "P1r", "P3o", "P3i", "P4", "P4h", "P4o", "Q1", "Q1t", "Q1b", "Q1k", "Q1r", "Q3t", "Q4", "C", "P1k0"].includes(pa);
  const conW = ["P1", "P1k", "P1r", "Q1", "Q1t", "Q1b", "Q1k", "Q1r", "P1k0"].includes(pa);
  const conH = ["P4", "P4h", "P4l", "P4u", "Q4", "Q4h"].includes(pa);
  const conM = ["P2b", "P2d", "P2f", "P3", "Q3", "Q3b"].includes(pa);
  if (conO) { oscar.raiz.visible = true; oscar.poner(poseOscar(tt, pa2)); }
  if (conW) { walter.raiz.visible = true; walter.poner(poseWalter(tt, pa2)); }
  if (conH) { hugo.raiz.visible = true; hugo.poner(poseHugo(tt, pa)); }
  if (conM) { maxi.raiz.visible = true; maxi.poner(poseMaxi(tt, pa)); }
  if (pa === "P2c") { graciela.raiz.visible = true; const pr = BASE(GRA_V.x, GRA_V.z, 0.25, tt); pr.y = 0.12; Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.45 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.08 } }); pr.manoD = [-0.2, 0.75, 0.15]; pr.codoD = [-1, 0.2, 0]; pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: 0.06 }; bocaVoz(pr, tt, T.g5, ENV.g5, 0.7); graciela.poner(pr); }
  if (pa === "Q2") { graciela.raiz.visible = true; const pr = BASE(GRA_S.x, GRA_S.z, 0.45, tt); pr.y = 0.05; pr.sentado = 1; Object.assign(pr, BRAZOS.celular); Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: -0.6, abiertos: 0.85, feliz: 0.45 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0, asiente: 0.3, ladea: 0.05 }; graciela.poner(pr); }
  if (pa === "P2e") { daniel.raiz.visible = true; const pr = BASE(DAN_V.x, DAN_V.z, -0.25, tt); pr.y = 0.12; Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 1.06 } }); pr.manoI = [0.22, 0.72, 0.15]; pr.codoI = [1, 0.2, 0]; bocaVoz(pr, tt, T.d6, ENV.d6, 0.7); daniel.poner(pr); }
  // ---- la llave ----
  const M0 = puntoLlave();
  if (oscar.raiz.visible && (pa2 === "P1" || pa2 === "P1k" || pa2 === "P1r" || pa2.startsWith("Q1"))) {
    const q = pa2.startsWith("Q1");
    oscar.raiz.updateMatrixWorld(true); walter.raiz.updateMatrixWorld(true);
    const hO = oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const hW = walter.raiz.visible ? walter.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0)) : hO;
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.12 : T.suelta;
    LLAVE.visible = !(q && tt < T.da - 0.45) || true;
    if (tt < tA) ponerLlave(hO.clone().add(V3(0, 0.01, 0)), hO.clone().add(V3(0, -0.11, 0)));
    else if (tt < tS) ponerLlave(hO.clone().add(V3(0, 0.01, 0)), hW.clone().add(V3(0, 0.06, 0)));
    else ponerLlave(hW.clone().add(V3(0, 0.09, 0)), hW.clone().add(V3(0, 0.05, 0)).add(V3(0, -0.0, 0)).add(V3(0, 0, 0)).sub(V3(0, 0.0, 0)).add(V3(0, -0.0, 0)).add(V3(0, 0, 0)).add(V3(0, 0, 0)).add(V3(0, 0, 0)).add(V3(0, 0, 0)).sub(V3(0, 0.13, 0)).add(V3(0, 0, 0)));
    // la orden de papel en la izquierda de Óscar (parte 1)
    if (!q) { ORDEN.visible = true; const hI = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3()); ORDEN.position.copy(hI).add(V3(0.0, 0.06, 0.02)); ORDEN.rotation.set(-0.5, oscar.raiz.rotation.y - 0.2, 0.15, "YXZ"); }
  }
  // ---- celulares en la mano ----
  const enManos = (cel, per, inc = -1.05) => { per.raiz.updateMatrixWorld(true); const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3()); cel.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, 0.05, 0)); cel.rotation.set(inc, per.raiz.rotation.y, 0, "YXZ"); };
  if (oscar.raiz.visible && (pa === "P3o" || pa === "P3i")) { celO.visible = true; enManos(celO, oscar); dibujarBanco(tt * 7, 0); }
  if (oscar.raiz.visible && pa === "Q4") { celO.visible = true; oscar.raiz.updateMatrixWorld(true); celO.position.copy(oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.06, 0)); celO.rotation.set(-0.7, oscar.raiz.rotation.y, 0, "YXZ"); dibujarTransferir(tt >= T.transf ? 1 : 0); }
  if (walter.raiz.visible && pa2.startsWith("Q1") && tt >= T.o13 && tt < T.da - 0.4) { celW.visible = true; enManos(celW, walter); dibujarWalter(tt >= T.recibido ? 2 : tt >= T.paga ? 1 : 0); }
  if (graciela.raiz.visible && pa === "Q2") { celW.visible = true; enManos(celW, graciela); dibujarWalter(2); }
  if (hugo.raiz.visible && pa === "Q4h") { celH.visible = true; hugo.raiz.updateMatrixWorld(true); celH.position.copy(hugo.brazos[1].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.07, 0)); celH.rotation.set(-0.45, hugo.raiz.rotation.y, 0, "YXZ"); dibujarHugo(1); }
  // ---- Hugo: la carpeta bajo el brazo, la factura, la libreta y la birome ----
  if (hugo.raiz.visible) {
    hugo.raiz.updateMatrixWorld(true);
    const conLib = ["P4l", "P4u"].includes(pa) || (pa === "Q4h" && false);
    if (!conLib && pa !== "Q4h") { CARPETA.visible = true; const hI = hugo.brazos[0].mano.getWorldPosition(new THREE.Vector3()); CARPETA.position.copy(hI).add(V3(0, 0.12, 0)); CARPETA.rotation.set(0, hugo.raiz.rotation.y + Math.PI / 2, 0.1); }
    const t9 = pa === "Q4" ? T.h9b : T.h9;
    if ((pa === "P4h" || pa === "Q4") && tt >= t9 - 0.25) {
      FACTURA.visible = true;
      const hD = hugo.brazos[1].mano.getWorldPosition(new THREE.Vector3()), hOI = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3());
      const k = eio(sg(tt, t9 + 0.3, t9 + 0.5));
      FACTURA.position.lerpVectors(hD.clone().add(V3(0, 0.08, 0)), hOI.clone().add(V3(0, 0.08, 0.02)), k);
      FACTURA.rotation.set(-0.3, lerp(hugo.raiz.rotation.y, oscar.raiz.rotation.y, k), 0, "YXZ");
    }
    if (conLib) {
      LIB_BOLS.visible = false; LIBRETA.visible = true; BIROME.visible = true;
      const hI = hugo.brazos[0].mano.getWorldPosition(new THREE.Vector3()), hD = hugo.brazos[1].mano.getWorldPosition(new THREE.Vector3());
      LIBRETA.position.copy(hI).add(V3(0, 0.07, 0.0)); LIBRETA.rotation.set(-0.55, hugo.raiz.rotation.y - 0.25, 0, "YXZ");
      BIROME.position.copy(hD).add(V3(0, 0.05, 0)); BIROME.rotation.set(-0.6, hugo.raiz.rotation.y, 0.6, "YXZ");
    }
  }
  if (pa === "P4i" || pa === "Q4l") {
    LIBRETA.visible = true; BIROME.visible = true; LIB_BOLS.visible = false;
    LIBRETA.position.set(2.0, 1.12, -1.4); LIBRETA.rotation.set(-0.35, 0.35, 0, "YXZ");
    const q = pa === "Q4l";
    const u = q ? 1 : eio(sg(tt, T.escribe, T.escribe + 0.6)), ta = q ? sg(tt, T.q4l + 0.15, T.q4l + 0.5) : 0;
    dibujarLibreta(u, ta);
    LIBRETA.updateMatrixWorld(true);
    const px = q ? lerp(-0.035, 0.015, ta) : lerp(-0.04, 0.04, u), py = q ? -0.042 : -0.044 + 0.004 * Math.sin(tt * 40);
    BIROME.position.copy(LIBRETA.localToWorld(V3(px, py, 0.075))); BIROME.quaternion.copy(LIBRETA.quaternion); BIROME.rotateX(-0.5); BIROME.rotateZ(-0.5);
    manoH.visible = true; manoH.position.copy(LIBRETA.localToWorld(V3(px + 0.03, py - 0.035, 0.1))); manoH.quaternion.copy(LIBRETA.quaternion); manoH.rotateZ(0.6); manoH.scale.setScalar(1.0);
  } else dibujarLibreta(parte2 ? 1 : 0, 0);
  // ---- Maxi: el marcador y el mate ----
  if (maxi.raiz.visible) {
    maxi.raiz.updateMatrixWorld(true);
    if (pa === "P3" || pa === "Q3") { MATE.visible = true; MATE.position.copy(maxi.brazos[0].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.02, 0)); MATE.rotation.set(0, maxi.raiz.rotation.y, 0); MATE.scale.setScalar(1.1); }
    else if (pa !== "Q3b") { MARCADOR.visible = true; MARCADOR.position.copy(maxi.brazos[1].mano.getWorldPosition(new THREE.Vector3())); MARCADOR.rotation.set(1.2, maxi.raiz.rotation.y, 0, "YXZ"); }
  }
  // ---- la tablet del banco (en el atril) ----
  tabletBanco.position.set(BANCO.x - 0.62, BANCO.alto, BANCO.z + 0.08); tabletBanco.rotation.set(0, -0.35, 0);
  if (parte2) {
    if (pa === "Q1" || pa === "Q1t") dibujarOrdenTablet(tt >= T.tap + 0.25 ? 2 : tt >= T.tap ? 1 : 0);
    else if (["Q1b", "Q1w"].includes(pa)) dibujarOrdenTablet(tt >= T.recibido ? 3 : 2);
    else if (["Q1p", "Q1k", "Q1r"].includes(pa)) dibujarOrdenTablet(3);
    else if (pa === "Q2") dibujarOrdenTablet(tt >= T.gpaga ? 3 : 2, "1.613");
    else dibujarCeroTablet();
  } else dibujarOrdenTablet(0);
  // ---- cámara ----
  let camPre = null;
  if (Array.isArray(pl[2])) { camPre = catmull(pl[2], t); ponerCam(camPre, t); }
  else if (pl[2] === "llave") { const c = CAM_K(); const k = sg(t, pl[1], pl[1] + 0.9); ponerCam(push(c, 0.08 * k, 0), t, true); }
  camera.updateMatrixWorld(true);
  // recolocar la llave después de mover la cámara (mira a cámara)
  if (LLAVE.visible) { /* ya está */ }
  if (pl[2] === "tablet") {
    tabletBanco.updateMatrixWorld(true);
    const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, 0.62, 40, t, 0.06 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    if (pa === "Q1t") {
      const u = eio(sg(t, T.tap - 0.3, T.tap)), sal = eio(sg(t, T.tap + 0.15, T.tap + 0.4));
      if (u > 0 && sal < 1) { manoDedoO.visible = true; piv.updateMatrixWorld(true); const btn = piv.localToWorld(V3(0, H / 2 - 0.045, 0.012)); manoDedoO.quaternion.copy(camera.quaternion); manoDedoO.rotateZ(0.45); const punta = manoDedoO.userData.punta.clone().applyQuaternion(manoDedoO.quaternion); manoDedoO.position.copy(btn).sub(punta).addScaledVector(V3(0.05, -0.16, 0.09).applyQuaternion(piv.getWorldQuaternion(new THREE.Quaternion())), (1 - u) + sal * 1.2); }
    }
  }
  const celInserto = (cel, alto = 0.152, llena = 0.62, rz = 0) => { cel.updateMatrixWorld(true); camPantalla(cel, V3(0, 0, 0.007), V3(0, 0, 1), alto, llena, 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.5)))); };
  if (pl[2] === "celO") {
    celO.visible = true; celO.position.set(3.15, 1.2, -1.75); celO.rotation.set(-0.35, 0.3, 0, "YXZ");
    // tres tirones del pulgar: el contenido baja y el circulito gira
    const ti = [T.p3i + 0.15, T.p3i + 0.55, T.p3i + 0.95];
    let baja = 0; for (const a of ti) baja = Math.max(baja, Math.sin(Math.PI * cl((t - a) / 0.38)) * 120);
    dibujarBanco((t - T.p3i) * 9, baja);
    celInserto(celO);
    manoO.visible = true; celO.updateMatrixWorld(true);
    manoO.position.copy(celO.localToWorld(V3(0.042, -0.05 + 0.0 - baja / 120 * 0.045, 0.014))); manoO.quaternion.copy(celO.quaternion); manoO.rotateZ(0.35); manoO.scale.setScalar(1.05);
  }
  if (pl[2] === "celW") {
    celW.visible = true; celW.position.set(2.0, 1.2, -1.35); celW.rotation.set(-0.3, 0.2, 0, "YXZ");
    dibujarWalter(t >= T.recibido ? 2 : t >= T.paga ? 1 : 0);
    celInserto(celW);
    manoW.visible = true; celW.updateMatrixWorld(true);
    const u = eio(sg(t, T.paga - 0.3, T.paga)) * (1 - eio(sg(t, T.paga + 0.15, T.paga + 0.4)));
    manoW.position.copy(celW.localToWorld(V3(0.05 - 0.02 * u, -0.07 + 0.045 * u, 0.012 + 0.01 * (1 - u)))); manoW.quaternion.copy(celW.quaternion); manoW.rotateZ(0.3); manoW.scale.setScalar(1.05);
  }
  if (pl[2] === "celD") {
    celD.visible = true; celD.position.set(5.9, 1.2, 3.0); celD.rotation.set(-0.3, -Math.PI / 2 + 0.2, 0, "YXZ");
    dibujarDaniel(t >= T.dpaga + 0.25 ? 2 : t >= T.dpaga ? 1 : 0);
    celInserto(celD);
    manoD.visible = true; celD.updateMatrixWorld(true);
    const u = eio(sg(t, T.dpaga - 0.3, T.dpaga)) * (1 - eio(sg(t, T.dpaga + 0.15, T.dpaga + 0.4)));
    manoD.position.copy(celD.localToWorld(V3(0.05 - 0.02 * u, -0.075 + 0.04 * u, 0.012 + 0.01 * (1 - u)))); manoD.quaternion.copy(celD.quaternion); manoD.rotateZ(0.3); manoD.scale.setScalar(1.05);
  }
  if (pl[2] === "celH") {
    celH.visible = true; celH.position.set(2.1, 1.3, -1.25); celH.rotation.set(-0.2, 0.25, 0, "YXZ");
    dibujarHugo(t >= T.noti ? 1 : 0);
    celInserto(celH, 0.152, 0.55);
    manoH.visible = true; celH.updateMatrixWorld(true);
    manoH.position.copy(celH.localToWorld(V3(0.045, -0.06, 0.012))); manoH.quaternion.copy(celH.quaternion); manoH.rotateZ(0.3); manoH.scale.setScalar(1.05);
  }
  if (pl[2] === "libreta") {
    LIBRETA.updateMatrixWorld(true);
    camPantalla(LIBRETA, V3(0, -0.005, 0.001), V3(0, 0, 1), LIB.H, 0.6, 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
  }
  if (pa === "Q3t" && oscar.raiz.visible) { tabletO.visible = true; tabletO.scale.setScalar(1.5); ponerEnManos(tabletO, oscar, 0.21, 0.06); tabletO.rotation.set(-0.08, oscar.raiz.rotation.y, 0, "YXZ"); const n = [0.15, 0.35, 0.55, 0.75].filter((d) => t >= T.q3t + d).length; dibujarPorCobrar(n, n >= 4 ? Math.round(lerp(71800, 0, eio(sg(t, T.q3t + 0.8, T.cero))) / 100) * 100 : 71800); }
  // la llave mira a la cámara (se recalcula con la cámara ya puesta)
  if (LLAVE.visible && oscar.raiz.visible) {
    const q = pa2.startsWith("Q1");
    const hO = oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const hW = walter.raiz.visible ? walter.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0)) : hO;
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.12 : T.suelta;
    if (tt < tA) ponerLlave(hO.clone().add(V3(0, 0.02, 0)), hO.clone().add(V3(0, -0.09, 0)));
    else if (tt < tS) ponerLlave(hO.clone().add(V3(0, 0.02, 0)), hW.clone().add(V3(0, 0.07, 0)));
    else ponerLlave(hW.clone().add(V3(0, 0.12, 0)), hW.clone().add(V3(0, 0.02, 0)));
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (VERM === "portada") { const c = CAM_K(); ponerCam([c[0] + 0.0, c[1] + 0.2, c[2] + 1.6, c[3], c[4] + 0.25, c[5], 44], t, true); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && VERM !== "portada") {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const dentro = (o) => (o && o[0] > 40 && o[0] < 1040 && o[1] > 0 && o[1] < 1900 ? o : null);
    const techo = (g, e, obj = null, y = 215) => ponerGlobo(g, 540, y + g.userData.H / 2, e, obj, 1);
    const abajo = (g, e, obj = null, y = 1640) => ponerGlobo(g, 540, y - g.userData.H / 2, e, obj, 1);
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 250, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, dx, minY, 1860, sobre); } };
    const voz = (k, t0, f) => t >= t0 - 0.04 && t < t0 + LEN[k] + 0.25 && f();
    const MINY1 = 560;   // con TALLERES MECÁNICOS arriba
    if (pa === "P1") { if (t < T.o2 - 0.02) habla("w1", walter, T.w1, { minY: MINY1 }); else if (t < T.w3 - 0.02) habla("o2", oscar, T.o2, { minY: MINY1 }); else habla("w3", walter, T.w3, { minY: 260 }); }
    if (pa === "P1k") { if (t < T.w3 + LEN.w3 + 0.1) techo(GL.w3, 1, null, 230); }
    if (pa === "P1r") habla("o4", oscar, T.o4, { dual: true, hasta: T.o4 + LEN.o4 + 0.3 });
    if (pa === "P2c") habla("g5", graciela, T.g5, { sobre: 90 });
    if (pa === "P2b" || pa === "P2d") { if (pa === "P2d" && t < T.g5 + LEN.g5 + 0.1) techo(GL.g5, 1); }
    if (pa === "P2e") habla("d6", daniel, T.d6, { sobre: 90 });
    if (pa === "P2f") { if (t < T.d6 + LEN.d6 + 0.1) techo(GL.d6, 1); rot("rep", T.rotRep, 1560); if (t >= T.rotRep) { const p = pizW(0.8, 0.94); const [x1, y1] = enPantalla(p); ponerGuia(GUIAS[0], 540, 1400, x1, y1, eo(sg(t, T.rotRep, T.rotRep + 0.2))); } }
    if (pa === "P3" || pa === "Q3") habla(pa === "P3" ? "m7" : "m7b", maxi, pa === "P3" ? T.m7 : T.m7b, { sobre: 100 });
    if (pa === "P3i" && t < T.m7 + LEN.m7 + 0.15) techo(GL.m7, 1);
    if (pa === "P3o") habla("o8", oscar, T.o8, { sobre: 100 });
    if (pa === "P4h") { habla("h9", hugo, T.h9, { hasta: T.rotCta + 0.1 }); rot("cta", T.rotCta, 1560, T.mira + 0.05); }
    if (pa === "P4o") habla("o10", oscar, T.o10, { sobre: 100 });
    if (pa === "P4u") habla("h11", hugo, T.h11, { sobre: 100 });
    if (pa === "Q1b") { if (t < T.o13 - 0.02) habla("w1b", walter, T.w1b, {}); else habla("o13", oscar, T.o13, {}); }
    if (pa === "Q1w") { if (t < T.o13 + LEN.o13 + 0.1) techo(GL.o13, 1); rot("q1", T.rotQ1, 1660); }
    if (pa === "Q1p") rot("q1", T.rotQ1, 1660);
    if (pa === "Q1k" && t >= T.o4b - 0.04) techo(GL.o4b, ent(T.o4b - 0.04), null, 230);
    if (pa === "Q1r") habla("o4b", oscar, T.o4b, { hasta: T.o4b + LEN.o4b + 0.3 });
    if (pa === "Q2d") { if (t >= T.d14 - 0.04) { const [g, e] = fase("d14", T.d14); techo(g, e); } rot("q2", T.rotQ2, 1620); }
    if (pa === "Q3t") habla("o15", oscar, T.o15, { dual: true, sobre: 90, minY: 230 });
    if (pa === "Q4") { if (t < T.o10b - 0.02) habla("h9b", hugo, T.h9b, {}); else habla("o10b", oscar, T.o10b, {}); }
    if (pa === "Q4h") habla("h16", hugo, T.h16, { dual: true, sobre: 100 });
  }
  renderer.render(scene, camera);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), hugo: cab(hugo) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
