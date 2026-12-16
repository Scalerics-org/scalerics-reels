// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null (insertos) se arman en renderAt.
const AG1 = { x: EDX - 0.25, z: 0.42 };          // Agustina en la cocina (P1, P3, Q1b): al lado del balde
const AGC = { x: EDX + 0.39, z: -1.64 };         // Agustina en la hornalla, detrás de la isla (P4b, Q5)
const AGP = { x: EDX + 1.08, z: 0.88 };          // Agustina en la puerta (Q4b)
const JUL = { x: EDX + XW + 0.42, z: 0.3 };      // Julio en el palier (Q4b)
const VEC = { x: EDX - 0.32, z: 0.1 };           // el vecino del 2B
const C_P1 = (k) => [EDX + 0.2, Y3 + 0.95, lerp(3.75, 3.35, k), EDX - 0.5, Y3 + 1.42, -0.4, 50];
const C_P3 = (k) => [EDX - lerp(0.05, 0.15, k), Y3 + 1.0, lerp(3.45, 3.15, k), EDX - 0.7, Y3 + 1.3, -0.4, 50];
const C_P4b = (k) => [EDX + 0.42, Y3 + 1.5, lerp(1.0, 0.82, k), EDX + 0.4, Y3 + 1.38, -1.6, 46];
const C_P5a = [EDX + 0.15, Y3 + 1.5, 4.7, EDX - 0.35, Y3 + 1.05, -0.6, 50];
const C_P5z = [EDX + 0.15, 1.45, 3.9, EDX - 0.35, 1.15, -0.3, 50];
const C_Q4b = (k) => [EDX + lerp(0.15, 0.3, k), Y3 + 1.45, lerp(2.9, 2.75, k), EDX + 1.62, Y3 + 1.22, 0.32, 48];
const C_Q5 = (k) => [EDX + lerp(-0.4, -0.2, k), Y3 + 1.4, lerp(2.6, 2.3, k), EDX + lerp(0.75, 0.95, k), Y3 + 1.22, -0.5, 50];
const C_P2s = (k) => [lerp(0.6, 0.55, k), 1.3, lerp(2.75, 2.6, k), -0.55, 1.0, -0.3, 44];
const C_P2d = (k) => [-1.25, 1.24, lerp(0.75, 0.62, k), -1.62, 1.08, -1.25, 42];
const C_P4 = (k) => [0.25, 1.25, lerp(2.55, 2.4, k), 0.0, 1.05, 0.3, 42];
const C_P4n = (k) => [0.1, 1.2, lerp(1.8, 1.7, k), 0.0, 1.14, 0.3, 40];
const C_P5b = (k) => [lerp(0.66, 0.62, k), 1.12, lerp(2.2, 2.1, k), 0.2, 0.95, 0.6, 42];
const C_P5c = (k) => [0.06, 1.18, lerp(1.65, 1.5, k), 0.0, 1.13, 0.3, 38];
const C_Z = (k) => [0.12, 1.3, lerp(3.3, 3.2, k), 0.16, 0.72, 0.3, 48];
const dos = (a, b, f) => [[a, ...f(0)], [b, ...f(1)]];
const PLANOS = [
  ["P1", 0, dos(0, T.p2, C_P1)],
  ["P2i", T.p2, null],        // el celular de Silvana: los chats que hunden el de Agustina
  ["P2s", T.p2s, dos(T.p2s, T.p2d, C_P2s)],
  ["P2d", T.p2d, dos(T.p2d, T.p2di, C_P2d)],
  ["P2di", T.p2di, null],     // el celular de Diego: el PDF del lunes
  ["P3", T.p3, dos(T.p3, T.p4, C_P3)],
  ["P4", T.p4, dos(T.p4, T.a5 - 0.3, C_P4)],
  ["P4n", r2(T.a5 - 0.3), dos(T.a5 - 0.3, T.p4b, C_P4n)],
  ["P4b", T.p4b, dos(T.p4b, T.p5, C_P4b)],
  ["P5", T.p5, [[T.p5, ...C_P5a], [T.p5b, ...C_P5z]]],
  ["P5b", T.p5b, dos(T.p5b, T.queGotera - 0.06, C_P5b)],
  ["P5c", r2(T.queGotera - 0.06), dos(T.queGotera - 0.06, P1, C_P5c)],
  // ---- parte 2 ----
  ["Q1i", P2, null],          // el celular de Agustina: el link de reclamos
  ["Q1b", T.q1b, dos(T.q1b, T.q2, C_P1)],
  ["Q2", T.q2, dos(T.q2, T.d8 - 0.04, C_P2s)],
  ["Q2d", r2(T.d8 - 0.04), dos(T.d8 - 0.04, T.q2i, C_P2d)],
  ["Q2i", T.q2i, null],       // el monitor: "Reclamos abiertos"
  ["Q3", T.q3, null],         // el celular de don Alberto (su punto de vista)
  ["Q4i", T.q4, null],        // el celular de Agustina: el seguimiento
  ["Q4b", T.q4b, dos(T.q4b, T.q5, C_Q4b)],
  ["Q5", T.q5, dos(T.q5, T.a12 - 0.05, C_Q5)],
  ["Q5a", r2(T.a12 - 0.05), dos(T.a12 - 0.05, T.q5c, C_P4b)],
  ["Q5c", T.q5c, null],       // el monitor: "Reclamos abiertos: 0"
  ["Z", T.z, dos(T.z, DUR, C_Z)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.78) console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); if (d > 3.05) console.warn(`plano largo: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = (pa) => (["P1", "P3", "P4b", "P5", "Q1i", "Q1b", "Q4i", "Q4b", "Q5", "Q5a"].includes(pa) ? "ed" : pa === "Q3" ? "al" : "of");
const INSERTOS = ["P2i", "P2di", "Q1i", "Q2i", "Q3", "Q4i", "Q5c"];

// ================= LA GOTA =================
// cae cada `per` s; toca el agua en fase + k·per (el plic de gen.mjs suena ahí); se forma en el techo antes de caer
function gotaEn(t, gota, x, z, yTop, yHit, per = 0.7, fase = 0.55, rec = null) {
  const k = Math.ceil((t - fase) / per), th = fase + k * per, dt = th - t, CAE = 0.32;
  gota.visible = true;
  if (dt < CAE) { const u = 1 - dt / CAE; gota.position.set(x, yTop - (yTop - yHit) * u * u, z); gota.scale.set(0.75, 1.5, 0.75); }
  else { const s = sg(per - dt, 0, per - CAE); gota.position.set(x, yTop - 0.015 - 0.02 * s, z); gota.scale.set(0.5 + 0.35 * s, 0.5 + 0.55 * s, 0.5 + 0.35 * s); }
  if (rec) { const e = t - (th - per), an = rec.userData.anillo; an.visible = e >= 0 && e < 0.35; if (an.visible) { an.scale.setScalar(lerp(0.03, rec.userData.r1 * 0.8, e / 0.35)); an.material.opacity = 0.85 * (1 - e / 0.35); } }
}

// ================= POSES =================
const sentadaS = (extra = {}) => ({ ...pie(SIL.x, -0.08, SIL.z, 0, sonr(0.3, 0.1)), sentado: 1, inclina: 0.03, manoI: [0.2, 0.32, 0.36], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.32, 0.36], codoD: [-1, -0.6, -0.2], ...extra });
function poseSilvana(t, pa) {
  if (LUGAR(pa) !== "of" || pa === "P2d" || pa === "P2di" || pa === "Q2d") return null;
  let pr = sentadaS();
  pr.cabeza = { giro: 0, asiente: 0.06, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.1 };
  if (pa === "P2i" || pa === "P2s") {
    Object.assign(pr, BRAZOS.celular); pr.cabeza = { giro: 0.05, asiente: 0.3, ladea: 0.03 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.7, feliz: 0 }; pr.cejas = { alto: 0.3, ang: 0.4 }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.95 };
    if (pa === "P2s") { const u = sube(t, T.p2s + 0.05, 0.3); pr.cabeza = { giro: lerp(0.05, -0.75, u), asiente: lerp(0.3, 0.02, u), ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.7 * u, y: lerp(-0.7, 0, u), feliz: 0 }; pr.cejas = { alto: 0.45, ang: 0.35 }; }
  } else if (pa === "P4" || pa === "P4n") {
    // la noche del martes: el celular en la oreja derecha, preocupada; en "No." levanta las cejas, aliviada
    pr.manoD = [-0.17, 0.66, 0.12]; pr.codoD = [-1, -0.5, -0.1];
    pr.cabeza = { giro: -0.1, asiente: 0.08, ladea: -0.08 }; pr.ojos = { abiertos: 0.95, x: -0.1, y: -0.15, feliz: 0 }; pr.cejas = { alto: 0.4, ang: 0.55 }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.95 };
    if (t >= T.a5 - 0.02) { const u = sube(t, T.a5 - 0.02, 0.2); pr.cejas = { alto: lerp(0.4, 0.85, u), ang: lerp(0.55, 0.1, u) }; pr.boca = { sonrisa: lerp(-0.1, 0.35, u), abierta: 0, ancho: 1 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.25 * u }; }
  } else if (pa === "P5b" || pa === "P5c") {
    // el celular en el soporte (altavoz); se inclina hacia él; en "¿Qué gotera?" cierra los ojos
    pr.inclina = 0.1; pr.manoI = [0.24, 0.3, 0.38]; pr.manoD = [-0.2, 0.3, 0.38];
    pr.cabeza = { giro: -0.35, asiente: 0.18, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.5, y: -0.4, feliz: 0 }; pr.cejas = { alto: 0.55, ang: 0.4 }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.95 };
    if (t >= T.altavoz) { pr.manoD = lerpV([-0.2, 0.3, 0.38], [-0.32, 0.22, 0.5], sube(t, T.altavoz - 0.25, 0.2) * (1 - sube(t, T.altavoz + 0.1, 0.25))); }
    if (pa === "P5c") { const u = sube(t, T.queGotera + 0.2, 0.25); pr.cabeza = { giro: lerp(-0.25, -0.05, u), asiente: lerp(0.12, 0.2, u), ladea: 0.03 }; pr.ojos = { abiertos: lerp(1, 0.05, u), x: -0.3 * (1 - u), y: -0.2, feliz: 0 }; pr.cejas = { alto: lerp(0.6, 0.25, u), ang: lerp(0.45, 0.8, u) }; pr.boca = { sonrisa: lerp(-0.05, -0.4, u), abierta: 0, ancho: 0.9 }; }
  } else if (pa === "Q2") {
    pr = sentadaS(sonr(0.4, 0.2)); pr.cabeza = { giro: -0.75, asiente: 0.02, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.7, y: 0, feliz: 0.2 };
  } else if (pa === "Q2i" || pa === "Q5c") return null;
  else if (pa === "Z") { pr = sentadaS(); pr.cabeza = { giro: -0.04, asiente: 0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.35 }; pr.cejas = { alto: 0.15, ang: -0.12 }; pr.inclina = 0.06; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; pr.manoI = [0.16, 0.34, 0.4]; pr.manoD = [-0.16, 0.34, 0.4]; }
  bocaVoz(pr, t, T.s2, ENV.s2, 0.45); bocaVoz(pr, t, T.s4, ENV.s4, 0.45); bocaVoz(pr, t, T.s2b, ENV.s2, 0.45); bocaVoz(pr, t, T.s13, ENV.s13, 0.45);
  return pr;
}
function poseDiego(t, pa) {
  if (!["P2s", "P2d", "P2di", "Q2", "Q2d", "Z"].includes(pa)) return null;
  const pr = { ...pie(DG.x, -0.08, DG.z, 0, cara({ ojos: { abiertos: 1, y: -0.5 }, cejas: { alto: 0.1 }, boca: { sonrisa: 0.1 } })), sentado: 1, inclina: 0.05 };
  pr.manoI = [0.12, 0.3, 0.32]; pr.codoI = [0.7, -0.8, -0.3]; pr.manoD = [-0.2, 0.3, 0.36]; pr.codoD = [-1, -0.6, -0.2];
  pr.cabeza = { giro: 0.0, asiente: 0.25, ladea: 0.03 };
  if (pa === "P2s" || pa === "P2d" || pa === "P2di") {
    // P2: el tubo del fijo en el hombro derecho (la cabeza ladeada lo sostiene), el celular en la mano izquierda
    pr.cabeza = { giro: 0.15, asiente: 0.2, ladea: -0.22 }; pr.manoD = [-0.22, 0.22, 0.34];
    if (t >= T.d3 - 0.1) { pr.cabeza = { giro: 0.3, asiente: 0.05, ladea: -0.2 }; pr.ojos = { abiertos: 1, x: 0.3, y: 0, feliz: 0 }; pr.cejas = { alto: 0.35, ang: 0.2 }; }
    if (t >= T.loTengo - 0.15) { const u = sube(t, T.loTengo - 0.15, 0.3); pr.manoI = lerpV([0.12, 0.3, 0.32], [0.18, 0.42, 0.5], u); pr.cabeza = { giro: 0.25, asiente: 0.1, ladea: -0.2 }; pr.cejas = { alto: 0.55, ang: 0.45 }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.92 }; pr.ojos = { abiertos: 1, x: 0.2, y: -0.2, feliz: 0 }; }
  } else if (pa === "Q2" || pa === "Q2d") {
    // sin levantar la vista: señala el monitor
    pr.cabeza = { giro: 0.0, asiente: 0.3, ladea: 0.03 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.6, feliz: 0.2 }; Object.assign(pr, { boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } });
    if (t >= T.d8 - 0.2) { const u = sube(t, T.d8 - 0.2, 0.3); pr.manoD = lerpV([-0.2, 0.3, 0.36], [-0.05, 0.52, 0.6], u); pr.codoD = [-1, -0.3, -0.1]; pr.dedoD = 1; }
  } else if (pa === "Z") return null;
  bocaVoz(pr, t, T.d3, ENV.d3, 0.5); bocaVoz(pr, t, T.d8, ENV.d8, 0.5);
  return pr;
}
// Agustina: el balde y la nota de voz (P1, P3, Q1b) · la hornalla bajo el paraguas (P4b) y sin él (Q5) · la puerta (Q4b)
function poseAgustina(t, pa) {
  let pr;
  if (pa === "P1" || pa === "P3" || pa === "Q1b" || pa === "Q1i") {
    pr = pie(AG1.x, Y3, AG1.z, -0.3, cara({ ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.3, ang: 0.45 }, boca: { sonrisa: 0.05, ancho: 0.95 } }));
    // la nota de voz: el celular horizontal delante de la boca (mano izquierda); mira la mancha
    pr.manoI = [0.07, 0.58, 0.3]; pr.codoI = [0.9, -0.5, -0.3];
    pr.cabeza = { giro: -0.2, asiente: -0.22, ladea: 0.03 }; pr.ojos.x = -0.3; pr.ojos.y = 0.45;
    if (pa === "P3" && t >= T.lunes) { pr.manoI = [0.24, 0.12, 0.24]; pr.manoD = [-0.26, 0.15, 0.3]; pr.codoD = [-1, -0.6, -0.1]; pr.cabeza = { giro: -0.35, asiente: -0.3, ladea: 0.05 }; pr.cejas = { alto: 0.5, ang: 0.6 }; pr.boca = { sonrisa: -0.15, ancho: 0.9 }; }
    if (pa === "Q1i" || pa === "Q1b") {
      Object.assign(pr, BRAZOS.celular); pr.cabeza = { giro: 0.0, asiente: 0.3, ladea: 0.03 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.7, feliz: 0.2 };
      if (pa === "Q1b") { const u = sube(t, T.q1b + 0.1, 0.35); pr.manoI = lerpV(BRAZOS.celular.manoI, [0.2, 0.2, 0.28], u); pr.manoD = lerpV(BRAZOS.celular.manoD, MANO_D0, u); pr.cabeza = { giro: lerp(0, 0.15, u), asiente: lerp(0.3, 0.02, u), ladea: 0.04 }; Object.assign(pr, sonr(lerp(0.3, 0.7, u), 0.35)); pr.ojos.x = 0.2 * u; }
    }
  } else if (pa === "P4b" || pa === "Q5" || pa === "Q5a") {
    pr = pie(AGC.x, Y3, AGC.z, 0, cara({ ojos: { abiertos: 0.85, x: 0.1, y: 0.05 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.95 } }));
    pr.cabeza = { giro: 0.08, asiente: 0.05, ladea: -0.2 };   // el celular entre el hombro y la oreja
    if (pa === "P4b") { pr.manoI = [0.2, 0.34, 0.14]; pr.codoI = [1, -0.6, -0.2]; }   // el paraguas
    else { pr.manoI = [0.27, -0.02, 0.1]; Object.assign(pr, sonr(0.55, 0.35)); pr.cejas = { alto: 0.3, ang: 0 }; }
    if (pa === "Q5a") Object.assign(pr, sonr(0.7, 0.45));
  } else if (pa === "Q4b" || pa === "Q4i") {
    pr = pie(AGP.x, Y3, AGP.z, 1.05, sonr(0.6, 0.3)); pr.cabeza = { giro: 0.45, asiente: 0.0, ladea: 0.04 }; pr.ojos.x = 0.5;
    pr.manoI = [0.33, 0.36, 0.32]; pr.codoI = [1, -0.5, -0.1];
    Object.assign(pr, BRAZOS.celular);
    if (t >= T.a11 - 0.2) { Object.assign(pr, cara(CARA.feliz)); pr.cabeza = { giro: 0.4, asiente: -0.02, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: 0.45, y: 0.05, feliz: 0.5 }; pr.manoI = [0.4, 0.62, 0.22]; pr.codoI = [1, -0.4, -0.1]; pr.manoD = [-0.26, 0.05, 0.2]; }
  } else return null;
  bocaVoz(pr, t, T.a1, ENV.a1, 0.5); bocaVoz(pr, t, T.a1b, ENV.a1, 0.5); bocaVoz(pr, t, T.a5, ENV.a5, 0.5); bocaVoz(pr, t, T.a7, ENV.a7, 0.5);
  bocaVoz(pr, t, T.a11, ENV.a11, 0.55); bocaVoz(pr, t, T.a12, ENV.a12, 0.5);
  return pr;
}
function poseVecino(t, pa) {
  if (pa !== "P5") return null;
  const pr = pie(VEC.x, 0, VEC.z, 0.25, cara({ ojos: { abiertos: 1, y: 0.6 }, cejas: { alto: 0.75, ang: 0.35 }, boca: { sonrisa: -0.25, ancho: 0.85 } }));
  pr.manoI = [0.17, 0.12, 0.32]; pr.manoD = [-0.17, 0.12, 0.32]; pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1];
  pr.cabeza = { giro: -0.15, asiente: -0.45, ladea: 0.02 };
  return pr;
}
function poseJulio(t, pa) {
  if (pa !== "Q4b") return null;
  const pr = pie(JUL.x, Y3, JUL.z, -Math.PI / 2 + 0.35, sonr(0.65, 0.4)); pr.cabeza = { giro: -0.2, asiente: 0.02, ladea: 0.04 }; pr.ojos.x = -0.3;
  pr.manoD = [-0.3, -0.02, 0.08];   // la caja de herramientas
  if (t >= T.a11 + 0.3) Object.assign(pr, saludo(t, "I", 0.6));
  return pr;
}
function poseAlberto(t, pa) {
  if (pa !== "Q3") return null;
  const pr = { ...pie(ALX + 0.05, -0.08, 0.72, Math.PI, sonr(0.3, 0.1)), sentado: 1, inclina: 0.12, ...BRAZOS.celular };
  pr.manoI = [0.09, 0.36, 0.34]; pr.manoD = [-0.09, 0.36, 0.34];
  if (t >= T.toque - 0.25) { const u = sube(t, T.toque - 0.25, 0.2) * (1 - sube(t, T.okAl + 0.05, 0.2)); pr.manoD = lerpV(pr.manoD, [-0.04, 0.4, 0.37], u); }
  return pr;
}
// ---------- luces por lugar ----------
function ponerLuces(lug, noche) {
  for (const l of [solOf, cieloOf, rellenoOf]) l.visible = lug === "of";
  solOf.intensity = noche ? 0.12 : 1.5; cieloOf.intensity = noche ? 0.45 : 2.0; rellenoOf.intensity = noche ? 0.1 : 0.7; lamparaOf.intensity = lug === "of" && noche ? 5 : 0;
  calleM.color.setHex(noche ? 0x1b2d4f : 0xe6ebec); enfrenteM.color.setHex(noche ? 0x13213b : 0xcfd6da);
  for (const l of [solED, cieloED, frenteED, COC.luz, C2B.luz]) l.visible = lug === "ed";
  for (const l of [solAL, cieloAL]) l.visible = lug === "al";
}
const nocheED = COC.ventana.material.map;
const diaT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#cfe3ee"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d4c4"; x.fillRect(40, 200, 170, 312); x.fillRect(300, 150, 200, 362); x.fillStyle = "#8fa9bb"; for (const [a, b] of [[80, 260], [140, 260], [80, 360], [360, 210], [430, 210], [360, 330], [430, 330]]) x.fillRect(a, b, 40, 56); });
function diaCocina(dia) {
  for (const R of [COC, C2B]) { const m = R.ventana.material; const tx = dia ? diaT : nocheED; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } }
  cieloED.intensity = dia ? 2.2 : 1.25; frenteED.intensity = dia ? 1.5 : 0.9; COC.luz.intensity = dia ? 1.5 : 4.5; solED.color.setHex(dia ? 0xfff3e2 : 0xc8d6f0); solED.intensity = dia ? 1.6 : 0.5;
}
const _up = V3(0, 1, 0);
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lug = LUGAR(pa), p1 = t < P1;
  const portada = VERM === "portada";
  const noche = lug === "of" && t >= T.p4 && t < P1;
  ponerLuces(lug, noche);
  scene.background = new THREE.Color(lug === "of" ? (noche ? 0x0b1220 : 0x16243d) : lug === "ed" ? 0x0b1220 : 0xcfe3ee);
  OF.visible = lug === "of"; ED.visible = lug === "ed"; AL.visible = lug === "al";
  diaCocina(!p1 && t >= T.q4);
  // ---- pantallas ----
  dibujarPantS(t); dibujarPantDg(t); dibujarPantA(t); dibujarPantAl(t); dibujarMS(t);
  // ---- la cocina: la mancha, los recipientes, la puerta ----
  const dia = p1 ? (t < T.p3 ? 0 : t < T.lunes ? 1 : t < T.p4b ? 2 : 3) : -1;   // jueves · sábado · lunes · martes (P4b); -1 = parte 2
  const mk = [0.62, 0.85, 1.05, 1.15][dia] ?? (t < T.q2 ? 0.34 : 0);
  COC.mancha.visible = mk > 0; COC.mancha.scale.set(mk, mk, 1);
  COC.mancha.position.set(dia >= 1 ? -0.78 : -0.95, HAB - 0.004, dia >= 1 ? -0.4 : -0.35);
  COC.mancha2.visible = dia === 3; COC.mancha2.scale.set(0.95, 0.85, 1);
  balde.visible = lug === "ed" && (p1 || t < T.q2); olla.visible = p1 && dia >= 1; palangana.visible = p1 && dia >= 2;
  balde.userData.nivel([0.5, 0.72, 0.86, 0.94][dia] ?? 0.08); olla.userData.nivel([0, 0.35, 0.55, 0.7][dia] ?? 0); palangana.userData.nivel([0, 0, 0.18, 0.4][dia] ?? 0);
  if (pa === "P3") { olla.scale.setScalar(t < T.olla ? 0.001 : bk(sg(t, T.olla, T.olla + 0.2))); palangana.scale.setScalar(t < T.palangana ? 0.001 : bk(sg(t, T.palangana, T.palangana + 0.2))); } else { olla.scale.setScalar(1); palangana.scale.setScalar(1); }
  COC.filtra.visible = p1;
  COC.puerta.rotation.y = pa === "Q4b" ? -1.25 * eio(sg(t, T.abre, T.abre + 0.4)) : 0; COC.luzPal.intensity = pa === "Q4b" ? 6 : 0;
  C2B.mancha.visible = p1; C2B.mancha.scale.set(0.6, 0.6, 1);
  // ---- personajes ----
  const poses = [[silvana, poseSilvana], [diego, poseDiego], [agustina, poseAgustina], [vecino, poseVecino], [julio, poseJulio], [alberto, poseAlberto]];
  for (const [per, f] of poses) {
    const pr = f(t, pa);
    per.raiz.visible = !!pr;
    if (pr) { per.poner({ x: pr.x, y: pr.y, z: pr.z, giro: pr.giro, t }); per.poner({ ...callada(pr), t }); }
  }
  scene.updateMatrixWorld(true);
  // ---- utilería ----
  for (const o of [celA, celS, celD, celAl, tuboD, cajaH, paraguas, paraguasC, trapo, COC.cuchara]) o.visible = false;
  for (const g of [COC.gota, COC.gota2, C2B.gota, C2B.gota2]) g.visible = false;
  balde.userData.anillo.visible = false; olla.userData.anillo.visible = false; C2B.balde.userData.anillo.visible = false;
  const alOido = (cel, per, lado = -1) => { const c = per.cabeza.localToWorld(V3(lado * 0.27, 0.12, 0.06)); cel.visible = true; cel.position.copy(c); per.raiz.getWorldQuaternion(_q); cel.quaternion.copy(_q); cel.rotateY(lado * Math.PI / 2); cel.rotateX(-0.2); };
  // Agustina
  if (agustina.raiz.visible || pa === "Q1i" || pa === "Q4i") {
    if (pa === "P1" || (pa === "P3" && t < T.lunes)) { const h = manoW(agustina, 0); celA.visible = true; celA.position.copy(h).add(V3(-0.02, 0.05, 0.02)); celA.lookAt(V3(AG1.x - 0.5, Y3 + 2.4, AG1.z + 1.6)); celA.rotateZ(Math.PI / 2 - 0.2); }
    if (pa === "P3" && t >= T.lunes) { const h = manoW(agustina, 1); trapo.visible = true; trapo.position.copy(h).add(V3(0, -0.03, 0.02)); trapo.rotation.set(0.3, 0.4, 1.2); const hI = manoW(agustina, 0); celA.visible = true; celA.position.copy(hI).add(V3(0, 0.03, 0.03)); celA.lookAt(V3(AG1.x, Y3 + 1.9, AG1.z + 2)); }
    if (["Q1i", "Q1b", "Q4i", "Q4b"].includes(pa)) { celEnManos(celA, agustina, cabezaW(agustina).add(V3(0, 0.05, 0.1)), 0.06, 0.05); celA.visible = true; if (pa === "Q4b" && t >= T.a11 - 0.2) { const h = manoW(agustina, 0); celA.position.copy(h).add(V3(0, 0.05, 0.02)); } if (pa === "Q1b" && t > T.q1b + 0.2) { const h = manoW(agustina, 0); celA.position.copy(h).add(V3(0, 0.06, 0.02)); celA.lookAt(cabezaW(agustina)); } }
    if (pa === "P4b" || pa === "Q5" || pa === "Q5a") {
      alOido(celA, agustina, -1);
      // la cuchara en la olla (la mano derecha revuelve)
      const olla2 = mundo(COC.ollaG, V3(0, 0.12, 0)), u = t * 5.5;
      const pt = olla2.clone().add(V3(Math.cos(u) * 0.035, 0.0, Math.sin(u) * 0.035));
      COC.cuchara.visible = true; const hD = pt.clone().add(V3(-0.02, 0.3, 0.06)); COC.cuchara.position.copy(hD);
      COC.cuchara.quaternion.setFromUnitVectors(V3(0, -1, 0), pt.clone().sub(hD).normalize());
    }
    if (pa === "P4b") {
      const h = manoW(agustina, 0); paraguas.visible = true;
      const dir = V3(0.12, 1, -0.32).normalize(); paraguas.quaternion.setFromUnitVectors(_up, dir); paraguas.position.copy(h).addScaledVector(dir, -0.1);
    }
  }
  if (pa === "Q5" || pa === "Q5a") { paraguasC.visible = true; paraguasC.position.copy(COC.gancho).add(V3(EDX, 0, 0)); paraguasC.rotation.set(0, Math.PI / 2, 0); }
  // las manos con el celular: la nota de voz necesita la mano izquierda en la pose; en P4b/Q5 la derecha revuelve
  if (pa === "P4b" || pa === "Q5" || pa === "Q5a") {
    const pr = poseAgustina(t, pa); const olla2 = mundo(COC.ollaG, V3(0, 0.12, 0)), u = t * 5.5; const pt = olla2.clone().add(V3(Math.cos(u) * 0.035, 0.0, Math.sin(u) * 0.035));
    pr.manoD = aCuerpo(agustina, pt.add(V3(-0.02, 0.3, 0.06))); pr.codoD = [-1, -0.6, -0.2]; agustina.poner({ ...callada(pr), t }); scene.updateMatrixWorld(true);
  }
  // Silvana y Diego
  if (pa === "P2i" || pa === "P2s") { celEnManos(celS, silvana, cabezaW(silvana).add(V3(0, 0.05, 0.12)), 0.06, 0.05); celS.visible = true; }
  if (pa === "P4" || pa === "P4n") alOido(celS, silvana, -1);
  if (["P5b", "P5c", "Z", "Q2", "Q2i", "Q5c"].includes(pa) || (t >= T.p5b && lug === "of")) { celS.visible = true; celS.position.copy(SOP).add(V3(0, 0.1, -0.02)); celS.rotation.set(-0.3, 0, 0); if (t >= T.vibra && t < T.altavoz) celS.position.x += Math.sin(t * 90) * 0.004; }
  if (diego.raiz.visible && (pa === "P2s" || pa === "P2d" || pa === "P2di")) {
    const h = manoW(diego, 0); celD.visible = true; celD.position.copy(h).add(V3(0, 0.06, 0.02));
    const vuelta = sube(t, T.loTengo - 0.15, 0.3);
    celD.lookAt(cabezaW(diego).lerp(V3(-1.0, 1.25, 0.9), vuelta));
    const c = diego.cabeza.localToWorld(V3(-0.24, 0.03, 0.02)); tuboD.visible = true; tuboD.position.copy(c); diego.raiz.getWorldQuaternion(_q); tuboD.quaternion.copy(_q); tuboD.rotateZ(0.5); tuboD.rotateX(0.2);
  }
  if (pa === "P2di") { diego.raiz.visible = false; tuboD.visible = false; }
  // el vecino con su balde (el 2B), la gota del 2B
  if (vecino.raiz.visible) { const a = manoW(vecino, 0), b = manoW(vecino, 1); const m = a.add(b).multiplyScalar(0.5); C2B.balde.position.set(m.x - EDX, m.y - 0.2, m.z + 0.06); }
  else C2B.balde.position.set(-0.4, 0, -0.1);
  // Julio y su caja; don Alberto y su celular
  if (julio.raiz.visible) { const h = manoW(julio, 1); cajaH.visible = true; cajaH.position.copy(h).add(V3(0, -0.02, 0)); julio.raiz.getWorldQuaternion(_q); cajaH.quaternion.copy(_q); }
  if (pa === "Q3") { celEnManos(celAl, alberto, alberto.cabeza.localToWorld(V3(0, 0.25, 0.1)), 0.05, 0.06); celAl.visible = true; alberto.cabeza.visible = false; } else alberto.cabeza.visible = true;
  // los insertos: el dueño del celular no se ve (la cámara queda entre la cara y la pantalla)
  if (pa === "P2i") silvana.raiz.visible = false;
  if (pa === "Q1i" || pa === "Q4i") agustina.raiz.visible = false;
  scene.updateMatrixWorld(true);
  // ---- las gotas ----
  if (lug === "ed") {
    const yTop = HAB - 0.02;
    if (p1 && pa !== "P5") {
      const yb = balde.userData.nivel([0.5, 0.72, 0.86, 0.94][dia] ?? 0.5);
      gotaEn(t, COC.gota, balde.position.x, balde.position.z, yTop, yb, 0.7, 0.55, balde);
      if (dia >= 1 && pa === "P3") { const yo = olla.userData.nivel([0, 0.35, 0.55, 0.7][dia]); gotaEn(t, COC.gota2, olla.position.x, olla.position.z, yTop, yo, 0.7, 0.9, olla); }
      if (pa === "P4b" && paraguas.visible) { const top = paraguas.localToWorld(V3(0, paraguas.userData.altoTela, 0)); gotaEn(t, COC.gota2, top.x - EDX, top.z, yTop, top.y - Y3 + 0.01, 0.7, 0.9); }
    }
    if (pa === "Q1b") gotaEn(t, COC.gota, balde.position.x, balde.position.z, yTop, balde.userData.nivel(0.08), 1.4, T.gotaQ1, balde);
    if (pa === "P5") { const b = C2B.balde; const yb = b.position.y + b.userData.nivel(0.25); C2B.mancha.position.set(b.position.x, HAB - 0.004, b.position.z); gotaEn(t, C2B.gota, b.position.x, b.position.z, HAB - 0.02, yb, 0.7, 0.2, b); }
  }
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (portada) ponerCam([EDX + 0.2, Y3 + 1.0, 3.4, EDX - 0.6, Y3 + 1.2, -0.4, 50], t, true);
  const ins = (obj, centro, alto, llena, fov, t0, t1, empuje = 0.12, dy = 0) => {
    obj.updateMatrixWorld(true);
    const { v, up } = vistaPantalla(obj, centro, V3(0, 0, 1), alto, llena, fov, dy);
    const k = eo(sg(t, t0, t1)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * empuje * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  };
  if (pa === "P2i") ins(celS, V3(0, 0, 0.007), 0.18, 0.78, 40, T.p2, T.p2 + 0.4, 0.1);
  if (pa === "P2di") ins(celD, V3(0, 0, 0.007), 0.18, 0.74, 40, T.p2di, T.p2di + 0.4, 0.1, -0.006);
  if (pa === "Q1i") ins(celA, V3(0, 0, 0.007), 0.18, 0.78, 40, P2 - 0.25, P2 + 0.35, 0.1);
  if (pa === "Q4i") ins(celA, V3(0, 0, 0.007), 0.18, 0.78, 40, T.q4, T.q4 + 0.4, 0.1);
  if (pa === "Q3") ins(celAl, V3(0, 0, 0.007), 0.18, 0.6, 44, T.q3, T.q3 + 0.6, 0.12, -0.01);
  if (pa === "Q2i") ins(monS, monS.userData.centro, MS.H, 0.7, 40, T.q2i, T.q2i + 0.45, 0.1, -0.03);
  if (pa === "Q5c") ins(monS, monS.userData.centro, MS.H, 0.7, 40, T.q5c, T.q5c + 0.45, 0.1, -0.03);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const g of [...Object.values(ROT), CHAT3]) g.visible = false;
  for (const g of GUIAS) g.visible = false;
  RECTS.length = 0;
  if (!LIMPIO && !en(tIn, P1, P2) && !portada) { tarjetas(t, pa); controlCaras(); }
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const vivo = (a, len, b = Infinity) => t >= a - 0.04 && t < Math.min(b, a + len + 0.12);
  const dos = (ga, gb, per, t0, tb, len, dx = 0, minY = 250) => { if (!vivo(t0, len)) return; const g = t < tb ? ga : gb; hablar(g, per, t < tb ? ent(t0 - 0.04) : 1, 2, dx, minY); };
  const arriba = (g, t0, len, y = 330, b = Infinity) => { if (vivo(t0, len, b)) ponerGlobo(g, 540, y, ent(t0 - 0.04), null, 2); };
  const CH = 250, SIN = 90;
  // ---- parte 1 ----
  if (pa === "P1" && t < T.a1 + LEN.a1 + 0.15) hablar(GL.a1, agustina, 1, 2, 120, 450);   // desde el cuadro 0, al costado
  if (pa === "P2i") arriba(GL.s2, T.s2, LEN.s2, 340);
  if (pa === "P2s" && vivo(T.s2, LEN.s2)) hablar(GL.s2, silvana, 1, 2, 0, CH);
  if (pa === "P2d") dos(GL.d3a, GL.d3, diego, T.d3, T.loTengo, LEN.d3 + 0.2, 0, CH);
  if (pa === "P2di" && t >= T.rotPdf) ponerGlobo(ROT.pdf, 540, 1440, ent(T.rotPdf), null, 3);
  if (pa === "P3") {
    if (vivo(T.a1b, LEN.a1)) hablar(GL.a1b, agustina, ent(T.a1b - 0.04), 2, 120, CH);
    if (t >= T.chat3) ponerGlobo(CHAT3, 790, 1170, ent(T.chat3), null, 3, 0.85);
  }
  if (pa === "P4") { if (t >= T.rot5) ponerGlobo(ROT.r5, 540, 1440, ent(T.rot5), null, 3); if (vivo(T.s4, LEN.s4)) hablar(GL.s4, silvana, ent(T.s4 - 0.04), 2, 0, CH); }
  if (pa === "P4n" && vivo(T.a5, 0.45)) { const [cx, cy] = objPx(celS); ponerGlobo(GL.a5a, cx - 260, cy - 330, ent(T.a5 - 0.04), [cx - 40, cy - 60], 2); }
  if (pa === "P4b" && vivo(T.a5, LEN.a5)) hablar(GL.a5, agustina, 1, 2, 0, SIN);
  if (pa === "P5" && t >= T.rot2B) ponerGlobo(ROT.b2, 540, 330, ent(T.rot2B), null, 3);
  if (pa === "P5b" && vivo(T.al6, LEN.al6)) { const [cx, cy] = objPx(celS); const g = t < T.meLlamo ? GL.al6a : GL.al6b; ponerGlobo(g, 540, Math.min(cy - 420, 640), ent(T.al6 - 0.04), [cx, cy - 120], 2); }
  if (pa === "P5c") { if (vivo(T.queGotera, LEN.al6 - (T.queGotera - T.al6))) ponerGlobo(GL.al6, 540, 330, ent(T.queGotera - 0.04), null, 2); if (t >= T.rotA) ponerGlobo(ROT.al, 540, 1420, ent(T.rotA), null, 3); }
  // ---- parte 2 ----
  if (pa === "Q1i") arriba(GL.a7a, T.a7, LEN.a7, 330);
  if (pa === "Q1b" && vivo(T.a7, LEN.a7)) hablar(GL.a7, agustina, 1, 2, 120, CH);
  if (pa === "Q2" && vivo(T.s2b, LEN.s2)) hablar(GL.s2b, silvana, ent(T.s2b - 0.04), 2, 0, CH);
  if (pa === "Q2d") dos(GL.d8a, GL.d8, diego, T.d8, T.aLasDiez, LEN.d8, 0, SIN);
  if (pa === "Q2i") { arriba(GL.d8, T.d8, LEN.d8, 330); if (t >= T.rotQ2) ponerGlobo(ROT.q2, 540, 1470, ent(T.rotQ2), null, 3); }
  if (pa === "Q3") { if (vivo(T.al10, LEN.al10)) ponerGlobo(t < T.aprobado ? GL.al10a : GL.al10, 540, 340, ent(T.al10 - 0.04), null, 2); if (t >= T.rotQ3) ponerGlobo(ROT.q3, 540, 1470, ent(T.rotQ3), null, 3); }
  if (pa === "Q4b" && vivo(T.a11, LEN.a11 + 0.2)) hablar(GL.a11, agustina, ent(T.a11 - 0.04), 2, 0, CH);
  if (pa === "Q5" && vivo(T.s4b, LEN.s4)) { const [cx, cy] = objPx(celA); ponerGlobo(GL.s4t, 540, 360, ent(T.s4b - 0.04), [cx, cy - 40], 2); }
  if (pa === "Q5a") dos(GL.a12a, GL.a12, agustina, T.a12, T.guarde, LEN.a12, 0, SIN);
  if (pa === "Q5c") { if (t >= T.rotV1) ponerGlobo(ROT.v1, 540, 1310, ent(T.rotV1), null, 3); if (t >= T.rotV2) ponerGlobo(ROT.v2, 540, 1460, ent(T.rotV2), null, 3); }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
