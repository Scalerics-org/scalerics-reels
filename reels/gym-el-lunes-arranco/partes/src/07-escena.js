// =====================================================================================================
// LAS TARJETAS: burbujas, rótulos y etiquetas con guía
// =====================================================================================================
const ROJO = { fondo: "#a9483f", borde: C.cr };
const VERDE = { fondo: "#5ce611", borde: C.navy };
const GL = {
  l1: crearGlobo(["Mauro, el lunes", "[arranco.]"], 74), m2: crearGlobo(["Hoy es [lunes.]"], 88), l3: crearGlobo(["El [otro.]"], 104),
  p2a: crearGlobo(["El otro [lunes.]"], 84), p2b: crearGlobo(["El [otro.]"], 84), p2c: crearGlobo(["El [otro.]"], 84),
  l4a: crearGlobo(["¿De 9 a 12?"], 92), l4: crearGlobo(["[¡Llego!]"], 130),
  l5a: crearGlobo(["Anoche vine."], 80), l5: crearGlobo(["Anoche vine.", "Decía hasta las [12.]"], 78),
  m6a: crearGlobo(["Del mediodía."], 84), m6: crearGlobo(["Del mediodía.", "[¿Te anoto?]"], 84),
  l7a: crearGlobo(["No."], 100), l7: crearGlobo(["No.", "Ya [se me pasó.]"], 92),
  l1c: crearGlobo(["El lunes [arranco.]"], 76), m8: crearGlobo(["El [otro.]"], 104),
  l9: crearGlobo(["Este lunes."], 84), l10a: crearGlobo(["Uy."], 110), l10: crearGlobo(["Uy.", "[Este lunes.]"], 96),
  m11a: crearGlobo(["¿Leandro?"], 92), m11: crearGlobo(["¿Leandro?", "[¿Pagó?]"], 92),
  m12a: crearGlobo(["Este."], 104), m12: crearGlobo(["Este.", "Lo elegiste [vos.]"], 84),
  l13a: crearGlobo(["Mauro…"], 84), l13: crearGlobo(["Mauro… el lunes", "[vuelvo.]"], 82), m14: crearGlobo(["El [miércoles.]"], 88),
  ganas: crearRotulo([["Las ganas.", "#0b1220", 72]], 72, VERDE),
  plata1: crearRotulo([["9 preguntaron de noche", "#efeee5", 60], ["se anotaron 2", "#efeee5", 84]], 60, ROJO),
  plata2: crearRotulo([["7 sin anotarse × $ 1.900", "#efeee5", 56], ["$ 13.300", "#efeee5", 170], ["por mes que no entraron", "#efeee5", 58]], 56, ROJO),
  elige: crearRotulo([["Elige el día, paga", "#0b1220", 66], ["y queda reservado", "#0b1220", 66]], 62, VERDE),
  aviso: crearRotulo([["Inscripción nueva", "#efeee5", 58], ["Leandro", "#efeee5", 74], ["[$ 1.900 ✓]", null, 96]], 58),
  este: crearRotulo([["Este lunes", "#0b1220", 72], ["19:00 ✓", "#0b1220", 88]], 60, VERDE),
  clase: crearRotulo([["Leandro · clase 1 ✓", "#0b1220", 66]], 60, VERDE),
  prox: crearRotulo([["Próxima:", "#0b1220", 60], ["miércoles 19:00", "#0b1220", 78]], 60, VERDE),
};
const GUIA = crearGuia();
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

// =====================================================================================================
// PLANOS: [nombre, inicio, claves [t, px, py, pz, mx, my, mz, fov]] · Q3 usa EXACTAMENTE las cámaras de P1
// =====================================================================================================
const PLANOS = [];
const CAM_A = [XC + 0.02, 1.42, 5.15, XC + 0.02, 1.7, 0.4, 45];       // el plano a dos, cuerpo entero
const CAM_B = [XC + 0.02, 1.45, 4.8, XC + 0.02, 1.68, 0.4, 42];     // fin del push-in
const CAM_L = [XC + 1.38, 1.5, 3.1, XC - 0.36, 1.48, 1.0, 35];         // el contraplano de Leandro ("El otro.")
const CAM_S = [XG + 0.02, 1.2, 3.2, XG + 0.02, 1.17, -0.4, 41];       // el sillón (P3 y Q1)
const CAM_D = [XD + 1.0, 1.45, 1.6, XD + 0.52, 1.3, -1.7, 47];       // el dormitorio, la mesita en primer término
const CAM_E = [XD + 0.3, 1.42, 1.05, XD + 0.12, 1.47, -1.5, 41];        // Mauro sentado, de mañana
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  P("P1", 0, [[0, ...CAM_A], [T.sube, ...L2(CAM_A, CAM_B, 0.45)], [T.p1c, ...CAM_B]]);
  P("P1c", T.p1c, [[T.p1c, ...CAM_L], [T.p2, CAM_L[0] - 0.09, CAM_L[1], CAM_L[2] - 0.09, ...CAM_L.slice(3)]]);
  P("P2", T.p2, [[T.p2, ...CAM_A]]);
  P("P3", T.p3, [[T.p3, ...CAM_S], [T.p3i, CAM_S[0], CAM_S[1] + 0.02, CAM_S[2] - 0.3, CAM_S[3], CAM_S[4] + 0.02, CAM_S[5], CAM_S[6]]]);
  P("P3i", T.p3i, [[T.p3i, ...CAM_S]]);
  P("P3v", T.p3v, [[T.p3v, ...CAM_S]]);
  P("P3b", T.p3b, [[T.p3b, XC + 0.95, 1.5, 5.4, XC - 0.12, 1.36, 0.1, 42.5], [T.p4, XC + 0.85, 1.52, 5.05, XC - 0.1, 1.44, 0.1, 41.5]]);
  P("P4", T.p4, [[T.p4, ...L2(CAM_A, CAM_B, 0.75)], [T.p4m, ...CAM_B]]);
  P("P4m", T.p4m, [[T.p4m, XC + 0.1, 1.5, 4.1, XC + 0.2, 1.62, 0.4, 37], [T.p4l, XC + 0.11, 1.5, 3.95, XC + 0.2, 1.62, 0.4, 37]]);
  P("P4l", T.p4l, [[T.p4l, XC + 1.3, 1.48, 2.9, XC - 0.5, 1.5, 1.02, 32], [T.l7, XC + 1.2, 1.48, 2.8, XC - 0.5, 1.5, 1.02, 31.5], [T.p4i, XC + 1.18, 1.48, 2.78, XC - 0.5, 1.5, 1.02, 31.5]]);
  P("P4i", T.p4i, [[T.p4i, ...CAM_B]]);
  P("P4c", T.p4c, [[T.p4c, XC + 3.0, 1.5, 2.72, XC - 0.76, 1.5, 1.2, 45], [P1, XC + 2.95, 1.5, 2.7, XC - 0.76, 1.5, 1.2, 44.5]]);
  P("Q1", P2, [[P2, ...CAM_S], [T.q1i, CAM_S[0], CAM_S[1] + 0.02, CAM_S[2] - 0.3, CAM_S[3], CAM_S[4] + 0.02, CAM_S[5], CAM_S[6]]]);
  P("Q1i", T.q1i, [[T.q1i, ...CAM_S]]);
  P("Q1v", T.q1v, [[T.q1v, ...CAM_S], [T.l10 - 0.1, XG + 0.02, 1.24, 3.2, XG, 1.2, -0.4, 41], [T.l10 + CORTE.l10 + 0.3, XG + 0.0, 1.34, 1.85, XG - 0.04, 1.3, -0.4, 37], [T.q2, XG + 0.0, 1.34, 1.78, XG - 0.04, 1.3, -0.4, 37]]);
  P("Q2", T.q2, [[T.q2, ...CAM_D], [T.q2m, CAM_D[0] - 0.06, CAM_D[1] - 0.02, CAM_D[2] - 0.16, ...CAM_D.slice(3)]]);
  P("Q2m", T.q2m, [[T.q2m, ...CAM_E], [T.q2i, CAM_E[0], CAM_E[1] + 0.02, CAM_E[2] - 0.25, ...CAM_E.slice(3)]]);
  P("Q2i", T.q2i, [[T.q2i, ...CAM_E]]);
  P("Q3", T.q3, [[T.q3, ...CAM_A], [T.q3 + T.sube, ...L2(CAM_A, CAM_B, 0.45)], [T.q3c, ...CAM_B]]);
  P("Q3c", T.q3c, [[T.q3c, ...CAM_L], [T.q3m, CAM_L[0] - 0.09, CAM_L[1], CAM_L[2] - 0.09, ...CAM_L.slice(3)]]);
  P("Q3m", T.q3m, [[T.q3m, XC + 0.1, 1.5, 4.1, XC + 0.2, 1.62, 0.4, 37], [T.q3e, XC + 0.11, 1.5, 3.95, XC + 0.2, 1.62, 0.4, 37]]);
  P("Q3e", T.q3e, [[T.q3e, XC - 0.1, 1.08, 2.45, XC - 0.41, 0.86, 1.15, 38]]);
  P("Q3l", T.q3l, [[T.q3l, ...L2(CAM_A, CAM_B, 0.6)], [T.q4, ...CAM_B]]);
  P("Q4", T.q4, [[T.q4, 0.95, 1.95, -3.15, 1.66, 1.62, -0.2, 45], [T.q4b, 1.0, 1.92, -3.0, 1.68, 1.62, -0.2, 44]]);
  P("Q4b", T.q4b, [[T.q4b, 0.55, 1.85, -2.0, -0.12, 1.76, -4.35, 43], [T.c, 0.53, 1.85, -2.1, -0.12, 1.76, -4.35, 42.5]]);
  P("C", T.c, [[T.c, 0.12, 1.66, -6.75, 0.03, 1.26, -3.6, 40], [DUR, 0.1, 1.66, -6.62, 0.03, 1.26, -3.6, 39.6]]);
}
armarPlanos();
const LUGAR = { P1: "tarde", P1c: "tarde", P2: "tarde", P3: "living", P3i: "living", P3v: "living", P3b: "noche", P4: "manana", P4m: "manana", P4l: "manana", P4i: "manana", P4c: "manana", Q1: "living", Q1i: "living", Q1v: "living", Q2: "dormN", Q2m: "dormM", Q2i: "dormM", Q3: "tarde", Q3c: "tarde", Q3m: "tarde", Q3e: "tarde", Q3l: "tarde", Q4: "sala", Q4b: "sala", C: "sala" };
const esCalle = (l) => l === "tarde" || l === "noche" || l === "manana";
const INSERTO = { P3i: "P3i", P4i: "P4i", Q1i: "Q1i", Q2i: "Q2i" };

// =====================================================================================================
// LUCES POR LUGAR
// =====================================================================================================
const FONDO = { tarde: 0xf0c891, manana: 0xbfd8e6, noche: 0x0b1220, dormN: 0x0b1220, dormM: 0xe6dfcc, living: 0x2a241c, sala: 0x0b1220 };
let luzPuesta = "";
function luces(l, t) {
  if (l === luzPuesta) return; luzPuesta = l;
  scene.background.set(FONDO[l] ?? 0x0b1220);
  luzVelador.intensity = 0; luzVentana.intensity = 0; caraL.intensity = 0; luzCel.intensity = 0; luzLamp.intensity = 0; luzFarol.intensity = 0; rim.intensity = 0.4; PANT_M.emissiveIntensity = 0;
  cielo.color.set(0xf4f1ea); cielo.groundColor.set(0x2a3040); techoL.color.set(0xfff6ea); relleno.color.set(0xfff8ee); rim.color.set(0xdfe8ff);
  FAROL_M.color.set(l === "noche" ? 0xffe2a8 : 0x8d8c8c);
  for (const [m, n, d] of LUZ_CALLE) m.color.setScalar(l === "noche" ? n : d);
  const S = (env, ci, te, re, ri) => { scene.environmentIntensity = env; cielo.intensity = ci; techoL.intensity = te; relleno.intensity = re; rim.intensity = ri; };
  if (esCalle(l)) {
    if (l === "tarde") { S(0.42, 1.25, 2.1, 0.9, 0.5); techoL.color.set(0xffd3a0); cielo.color.set(0xffeeda); cielo.groundColor.set(0x6a5a50); }
    if (l === "manana") { S(0.5, 1.6, 1.7, 0.85, 0.4); techoL.color.set(0xfff4dc); cielo.color.set(0xe6f1fa); cielo.groundColor.set(0x5a6068); }
    if (l === "noche") { S(0.1, 0.62, 0.3, 0.42, 0.5); cielo.color.set(0x7f95c4); cielo.groundColor.set(0x1a2236); techoL.color.set(0x9fb4e0); relleno.color.set(0x9fb4e0); luzFarol.intensity = 42; }
    relleno.position.set(XC + 0.4, 2.4, 6.5); relleno.target.position.set(XC, 1.2, 0); relleno.target.updateMatrixWorld();
    const cx = XC - 0.4, cz = 0.9; techoL.position.set(cx + (l === "tarde" ? -2.6 : 2.2), l === "tarde" ? 4.6 : 6.0, cz + 4.6); techoL.target.position.set(cx, 0.6, cz); techoL.target.updateMatrixWorld(); return;
  }
  if (l === "living") { S(0.16, 0.85, 0.55, 0.75, 0.3); cielo.color.set(0xe4d2b8); cielo.groundColor.set(0x3a2c20); techoL.color.set(0xffe2b8); relleno.color.set(0xffe6c6); luzLamp.intensity = 9; relleno.position.set(XG + 0.6, 2.0, 5); relleno.target.position.set(XG, 1, -0.5); relleno.target.updateMatrixWorld(); ponerLuz(XG, -0.2); return; }
  if (l === "dormN") { S(0.08, 0.5, 0.16, 0.26, 0.15); cielo.color.set(0x7f93c0); techoL.color.set(0x9fb4e0); relleno.color.set(0x9fb4e0); luzVentana.intensity = 0.5; relleno.position.set(XD + 2, 1.8, 3); relleno.target.position.set(XD + 0.3, 1, -1.6); relleno.target.updateMatrixWorld(); ponerLuz(XD + 0.3, -1); return; }
  if (l === "dormM") { S(0.45, 1.8, 1.5, 0.9, 0.3); cielo.color.set(0xfdf3e0); luzVentana.intensity = 0.5; relleno.position.set(XD + 1, 1.8, 4); relleno.target.position.set(XD + 0.1, 1.1, -1.6); relleno.target.updateMatrixWorld(); ponerLuz(XD + 0.3, -0.6); return; }
  S(0.35, 1.55, 1.25, 0.65, 0.4); relleno.position.set(0.5, 2.6, 3); relleno.target.position.set(0, 1, -2); relleno.target.updateMatrixWorld(); ponerLuz(0, -1.5);
}
function lucesFinas(t, pa) {   // lo que cambia dentro del plano
  if (LUGAR[pa] === "dormN") { const on = t >= T.aviso ? 1 : 0; luzCel.position.set(XD + MESITA.x - 0.2, 0.95, MESITA.z + 0.35); luzCel.intensity = 2.6 * on; }
  else if (LUGAR[pa] === "living") { luzCel.intensity = 0.7; const m = manoMundo(leandroG, "D"); luzCel.position.set(m.x, m.y + 0.18, m.z + 0.12); }
  if (LUGAR[pa] === "sala") {   // en la clase: relleno desde la cámara
    const c = pa === "Q4" ? [1.0, 2.2, -4.2, 1.7, 1.3, -0.2] : pa === "C" ? [0.4, 2.2, -7, 0, 1.5, -3.8] : [0.5, 2.4, -1.4, 0, 1.6, -4.3];
    caraL.position.set(c[0], c[1], c[2]); caraL.target.position.set(c[3], c[4], c[5]); caraL.target.updateMatrixWorld(); caraL.intensity = pa === "Q4b" ? 0.5 : 1.0;
  }
}

// =====================================================================================================
// LOS OBJETOS, POR TIEMPO
// =====================================================================================================
const _a = new THREE.Vector3();
const _o3 = new THREE.Object3D();
// el celular en la mano `lado` de per, con la pantalla mirando a `mira` (la cara del que lo tiene, o la cámara)
function celEnMano(cel, per, lado, mira, alto = 0.07) { const m = manoMundo(per, lado, _a); cel.position.copy(m).add(V3(0, alto, 0)); _o3.position.copy(cel.position); _o3.lookAt(mira); cel.quaternion.copy(_o3.quaternion); }
const caraW = (per) => { per.cabeza.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.25, 0.3)); };
function ponerObjetos(t, pa) {
  const lug = LUGAR[pa], q3 = enQ3(t);
  // ---- la calle ----
  const m = q3 ? CART.ano : CART.ins; if (CART_M.map !== m) { CART_M.map = m; CART_M.needsUpdate = true; }
  CERRADO.visible = lug === "noche"; BICI_HALL.visible = esCalle(lug) && lug !== "noche";
  PUERTA_M.rotation.y = q3 ? -1.45 * eio(sg(t, T.entra - 0.05, T.entra + 0.3)) : 0;
  // ---- Leandro: el bizcocho, la etiqueta, el celular, el sudor ----
  const conBiz = enP1(t) || q3; const cual = !enP1(t) || t < T.p2 || t >= T.p2c ? "med" : t < T.p2b ? "can" : "gra";
  for (const k in BIZ) { BIZ[k].visible = conBiz && k === cual && pa !== "Q3e"; if (BIZ[k].visible) { leandroG.raiz.updateMatrixWorld(true); const h = leandroG.mano("D"); const w = h.localToWorld(V3(0.0, -0.13, 0.055)); BIZ[k].position.copy(w); BIZ[k].rotation.set(1.15, LP.giro - 0.5, 0, "YXZ"); } }
  ETQ.visible = leandroG.raiz.position.x < 400 && !(t >= T.q4); HILO.visible = false;
  if (ETQ.visible) {
    const mueve = pa === "P3v" ? 0.5 : pa === "Q3l" ? 0.14 : 0.07;
    leandroG.raiz.updateMatrixWorld(true);
    const HP = ETQ.children[ETQ.children.length - 1]; HP.visible = true;   // el hilito propio de la etiqueta
    if (q3 && t >= T.ras - 0.03) {   // arrancada: en los dedos de Mauro
      const h = pa === "Q3e" ? ripMano(t) : manoMundo(mauroG, "D", new THREE.Vector3());
      if (pa === "Q3e") { const u = sg(t, T.ras - 0.05, T.ras + 0.16); ETQ.position.set(h.x - 0.052, h.y + 0.2 - 0.05 * u, h.z - 0.005); ETQ.rotation.set(0, 0.1, -0.35 * Math.sin(Math.PI * u) - 0.1 * u); }
      else { ETQ.position.set(h.x - 0.04, h.y + 0.02, h.z + 0.06); ETQ.rotation.set(0, -0.25, 0.12 + 0.1 * Math.sin(t * 8)); }
    } else {
      const e = new THREE.Euler(-0.2 - (pa === "P3" || pa === "Q1" || pa === "Q1v" ? 0.1 : 0), -0.42, mueve * Math.sin(t * (pa === "P3v" ? 16 : 3.1)), "YXZ");
      ETQ.position.copy(ojalW()); ETQ.quaternion.copy(leandroG.cuerpo.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(e));
      if (pa === "Q3e" && t >= T.q3e) { const h = ripMano(t); ETQ.rotation.set(-0.05, 0.1, 0); ETQ.position.set(h.x - 0.052, h.y + 0.2, h.z - 0.005); }
      if (pa === "Q3e") { HP.visible = false; const o = ojalW(); ETQ.updateMatrixWorld(true); const d = ETQ.localToWorld(V3(0, -0.076, 0.007)).sub(o), L = d.length(); HILO.visible = true; HILO.position.copy(o).addScaledVector(d, 0.5); HILO.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); HILO.scale.y = L; }   // (r2 B3) un solo hilo recto, del ojal al agujero
    }
  }
  CEL_L.visible = pa === "P3" || pa === "P3v" || pa === "Q1"; CEL_L2.visible = pa === "Q1v"; if (CEL_L.visible || CEL_L2.visible) celEnMano(CEL_L2.visible ? CEL_L2 : CEL_L, leandroG, "D", caraW(leandroG).add(V3(0.1, 0, 0.35)));
  SUDOR.visible = t >= T.q4; for (const m of RUBOR) { m.color.set(t >= T.q4 ? 0xe0604e : 0xe8968a); m.opacity = t >= T.q4 ? 0.75 : 0.55; } VINCHA_L.visible = true;
  // ---- el sillón ----
  { const s = pa === "P3v" ? sg(t, T.p3v + 0.24, T.p3b - 0.12) : 0, r = eio(s); ALMO.position.set(XG + 0.5 - 0.06 * r, SOFA.y + lerp(0.21, 0.08, r) + 0.2 * Math.sin(Math.PI * s), -0.52 + 0.12 * r); ALMO.rotation.set(lerp(-0.25, -1.5, r), -0.2 + 0.2 * r, lerp(0.18, 0.5, r)); }   // (r2 B1) un saltito y queda apoyado en el asiento
  // ---- Mauro: mate, celulares, auriculares, la medialuna mordida ----
  MATE.visible = lug === "manana"; if (MATE.visible) { const h = manoMundo(mauroG, "I", _a); MATE.position.copy(h).add(V3(-0.02, -0.02, 0.055)); MATE.rotation.set(0, mauroG.raiz.rotation.y, 0); }
  CEL_M.visible = pa === "Q2" || pa === "Q2m";
  if (pa === "Q2") { CEL_M.position.set(XD + MESITA.x - 0.23, 0.77, MESITA.z + 0.1); CEL_M.rotation.set(-0.2, 0.1, 0); const v = t < T.aviso + 0.5 && t > T.aviso ? Math.sin(t * 95) * 0.03 : 0; CEL_M.rotation.z = v; }
  else if (CEL_M.visible) celEnMano(CEL_M, mauroP, "D", caraW(mauroP).add(V3(0.05, -0.32, -0.35)));
  if (CEL_M.visible) CEL_M.position.y += pa === "Q2" ? 0 : 0;
  CEL_M3.visible = q3 && t >= T.muestra - 0.1 && t < T.q3e; if (CEL_M3.visible) celEnMano(CEL_M3, mauroG, "D", camera.position.clone().setY(1.4).setX(XC - 0.4), 0.19);
  AUR.visible = lug === "sala"; PANT_M.emissiveIntensity = lug === "dormM" ? 0.1 : 0; FRAZ.visible = lug === "dormN" || lug === "dormM"; FRAZ.position.y = lug === "dormM" ? -0.1 : 0; FRAZ.position.z = CAMA.z0 + (lug === "dormM" ? 1.6 : 1.42);
  if (lug === "dormN") ponerDesp(23, 43); else ponerDesp(6, 10);
  ponerVidrio(VEN_DORM, lug === "dormM" ? "dia" : "noche"); ponerVidrio(VEN_LIV, "noche"); ponerVidrio(VEN_SALA, "noche");
  MED2.visible = lug === "sala"; if (MED2.visible) { if (pa === "C") { const h = mauroG.mano("D"); mauroG.raiz.updateMatrixWorld(true); MED2.position.copy(h.localToWorld(V3(0, -0.12, 0.04))); MED2.rotation.set(-1.1, 0.2, 0, "YXZ"); } else { MED2.position.set(BANCO.position.x + 0.0, BANCO.position.y + 0.79, BANCO.position.z + 0.04); MED2.rotation.set(0.35, 0.5, 0); } }
  BANCO.visible = lug === "sala" && pa !== "C";
  // ---- la clase ----
  if (lug === "sala") { ponerReloj(19, 50); for (const b of BICIS) { b.visible = !((pa === "Q4" && b.userData.num <= 2) || (pa === "Q4b" && b.userData.num <= 4)); ponerBici(b, 1.2); } for (const [, n] of EN_BICI) ponerBici(BICIS[n - 1], pedaleo(t, n, T.q4 - 2)); ponerBici(BICIS[4], pedaleo(t, 5, T.q4 - 2)); BICI_P.visible = pa !== "C"; ponerBici(BICI_P, pedaleo(t, 0, T.q4 - 2)); ASPAS.rotation.z = -t * 14; RELOJ.visible = pa !== "Q4b"; PARLANTE.visible = VENT.visible = pa !== "C"; }
}
