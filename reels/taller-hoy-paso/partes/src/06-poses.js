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
const graciela = mkP(ELENCO.clienta);
const TODOS = [oscar, maxi, walter, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (ya-que-estas r1) el cuello y el ruedo de la campera de Walter se cruzaban con la camisa
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
// las manos abiertas (reemplazan el puño donde se ve): D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
// ================= DÓNDE ESTÁ CADA UNO =================
// el encuadre del cuadro 0 (CAM_0, en 07): cámara adentro, el capó abajo, Óscar detrás de la trompa a la izquierda, Walter por la vereda
const OSC_0 = { x: 0.98, z: -4.2 }, Z_V = ZF - 0.62;                      // Óscar · la línea por donde pasa Walter (vereda)
const GRA_0 = { x: 2.22, z: ZF - 0.12 };                                   // Graciela en el portón (P3)
const X_IN = 3.6, X_OUT = 0.1;                                            // por donde se entra y se sale de cuadro
const OSC_M = { x: 1.15, z: -4.05 }, MAX_M = { x: 1.97, z: -4.05 };         // el plano de los dos con la vereda atrás (P1m, Q2m, Q3m, Q5h)
const GRA_5 = { x: 0.95, z: ZF - 0.95 }, WAL_5 = { x: 2.06, z: ZF - 0.95 }, OSC_5 = { x: 1.5, z: -4.3 };   // P5, de la calle para adentro
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]);
const AC = (c) => ({ x: c[0], z: c[2] });
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.3, lim = 0.34) {
  const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra);
}
const CINTURA = (pr) => { pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; };
const E_SERIO = { ojos: { abiertos: 0.86, feliz: 0 }, cejas: { alto: 0.0, ang: -0.18 }, boca: { sonrisa: -0.12, ancho: 0.86 } };                 // concentradísimo
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
const E_CANSADO = { ojos: { abiertos: 0.84, feliz: 0.05 }, cejas: { alto: 0.25, ang: 0.35 }, boca: { sonrisa: 0.12, ancho: 0.94 } };
const E_FELIZ = { ojos: { feliz: 0.4 }, cejas: { alto: 0.5, ang: 0.0 }, boca: { sonrisa: 0.8, ancho: 1.08 } };
const E_TRIUNFO = { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.75, ang: 0.0 }, boca: { sonrisa: 0.65, ancho: 1.06 } };
const E_PENA = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.45, ang: 0.6 }, boca: { sonrisa: -0.05, ancho: 0.82 } };
const E_ESCUCHA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.1, ang: -0.1, asim: 0.45 }, boca: { sonrisa: -0.1, ancho: 0.82 } };
const aCuerpoDe = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_SECO = { ojos: { abiertos: 0.68, feliz: 0 }, cejas: { alto: 0.02, ang: 0.1, asim: 0.35 }, boca: { sonrisa: -0.18, ancho: 0.88 } };
// ---- WALTER PASANDO: u 0..1 de punta a punta; dir -1 = hacia la izquierda, +1 = hacia la derecha ----
const RUTA = {   // [t de entrada, t de salida, dirección, qué lleva]
 P2: () => [T.p2 - 0.18, T.p3 - 0.05, 1, "bolsa"], P3: () => [T.w2c - 0.85, T.p4 - 0.02, -1, "paraguas"],
  Q5p: () => [T.q5p - 0.75, T.q5h + 1.45, -1],   // (llega al medio del portón: ahí la frenan)
};
function caminata(t, clave, quien = walter) {
  if (clave === "P1") {   // cruza la calle derecho hacia el taller… y en la vereda sigue de largo
    const tb = T.w2 - 0.12, vel = 1.42, b = [2.42, Z_V], a = [2.78, -7.75], u = sg(t, 0, tb), w = Math.max(0, t - tb), k = eio(sg(t, tb - 0.4, tb + 0.25));
    const pr = BASE(t < tb ? lerp(a[0], b[0], u) : b[0] - vel * w, t < tb ? lerp(a[1], b[1], u) : b[1], 0, t); pr.y = pr.z < -7 ? 0.0 : 0.12 * sg(pr.z, -7.0, -6.8); pr.paso = 1; pr.pasoVel = 9.5; pr.inclina = 0.06; pr.dir = -1; pr.giro = lerp(-0.28, -0.98, k); cara(pr, E_CONTENTO);
    const s = Math.sin(t * 9.5); pr.manoI = [0.31, 0.0, 0.05 - 0.2 * s]; pr.manoD = [-0.31, 0.0, 0.05 + 0.2 * s]; pr.codoI = [0.6, -0.3, -0.9]; pr.codoD = [-0.6, -0.3, -0.9]; return pr;
  }
  const [t0, t1, dir, lleva] = RUTA[clave](), u = sg(t, t0, t1), x = lerp(dir < 0 ? X_IN : X_OUT, dir < 0 ? X_OUT : X_IN, u);
  const pr = BASE(x, Z_V, 0, t); pr.y = 0.12; pr.paso = 1; pr.pasoVel = 9.5; pr.inclina = 0.06;
  pr.giro = dir * 0.98;   // tres cuartos: el cuerpo va para el costado, la cara se ve
  cara(pr, E_CONTENTO);
  const s = Math.sin(t * 9.5); pr.manoI = [0.31, 0.0, 0.05 - 0.2 * s]; pr.manoD = [-0.31, 0.0, 0.05 + 0.2 * s]; pr.codoI = [0.6, -0.3, -0.9]; pr.codoD = [-0.6, -0.3, -0.9];
  pr.lleva = lleva; pr.dir = dir; return pr;
}
// la cara y el saludo hacia Óscar (la cámara está del mismo lado). w = la línea; el brazo que da a la cámara saluda
function saluda(pr, t, w, len) {
  const v = eio(sg(t, w - 0.3, w - 0.02)) * (1 - eio(sg(t, w + len + 0.05, w + len + 0.4))), k = pr.dir < 0 ? "I" : "D", sx = pr.dir < 0 ? 1 : -1, osc = Math.sin((t - w) * 15) * 0.09;
  pr.cabeza = { giro: lerp(-0.12, -0.42, v) * pr.dir, asiente: 0.02, ladea: 0.04 }; pr.ojos.x = -0.45 * v * pr.dir;
  pr["mano" + k] = lerpV(pr["mano" + k], [sx * (0.6 + osc), 0.8, -0.04], v); pr["codo" + k] = lerpV(pr["codo" + k], [sx, -0.7, -0.1], v); pr.saludo = [k, v]; return pr;
}
function poseWalter(t, pa) {
  if (pa === "P1") return SPKr(saluda(caminata(t, "P1"), t, T.w2, LEN.w2), [T.w2, "w2", 0.9]);
  if (pa === "P2") { const pr = saluda(caminata(t, "P2"), t, T.w2b, LEN.w2); pr.manoI = [0.2, 0.2, 0.3]; pr.codoI = [1, -0.5, -0.2]; return SPKr(pr, [T.w2b, "w2", 0.9]); }
  if (pa === "P3") { if (t < T.w2c - 0.85) return null; const pr = saluda(caminata(t, "P3"), t, T.w2c, LEN.w2); pr.manoD = [-0.17, 0.36, 0.3]; pr.codoD = [-1, -0.6, 0]; return SPKr(pr, [T.w2c, "w2", 0.9]); }
  if (pa === "Q1w") {
    // viene igual que siempre; le vibra el celular en la mano y, por primera vez, FRENA y mira
    const x = lerp(3.45, 2.25, eo(sg(t, T.q1w - 0.35, T.vibra + 0.22))), pr = BASE(x, Z_V, -0.98, t); pr.y = 0.12; const f = eio(sg(t, T.vibra, T.vibra + 0.3)); pr.paso = 1 - f; pr.pasoVel = 9.5; pr.giro = lerp(-0.98, -0.3, f); cara(pr, E_CONTENTO);
    const s = Math.sin(t * 9.5) * (1 - f); pr.manoI = lerpV([0.31, 0.0, 0.05 - 0.2 * s], [0.12, 0.38, 0.4], f); pr.codoI = [0.9, -0.6, -0.2]; pr.manoD = [-0.31, 0.0, 0.05 + 0.2 * s]; pr.codoD = [-0.6, -0.3, -0.9];
    pr.cabeza = { giro: lerp(0.12, 0.12, f), asiente: 0.3 * f, ladea: 0 }; pr.ojos = { ...pr.ojos, y: -0.6 * f, feliz: 0.35 * (1 - f) }; pr.cel = f; return pr;
  }
  if (pa === "Q1p") {
    const v = eio(sg(t, T.q1p, T.q1p + 0.25)), x = 2.25 - 1.25 * sg(t, T.q1p + 0.05, T.q2m + 0.1), pr = BASE(x, Z_V, lerp(-0.3, -0.98, v), t); pr.y = 0.12; pr.paso = v; pr.pasoVel = 9.5; pr.dir = -1; cara(pr, E_CONTENTO);
    const s = Math.sin(t * 9.5); pr.manoI = [0.31, 0.0, 0.05 - 0.2 * s]; pr.manoD = [-0.31, 0.0, 0.05 + 0.2 * s]; pr.codoI = [0.6, -0.3, -0.9]; pr.codoD = [-0.6, -0.3, -0.9]; return SPKr(saluda(pr, t, T.w2d, LEN.w2), [T.w2d, "w2", 0.9]);
  }
  if (pa === "Q3") {
    // igual que siempre… y dobla: entra al taller, hasta el capó
    const A = V3(3.75, 0.12, Z_V), B = V3(2.2, 0.12, Z_V), D = V3(1.86, 0, -4.4), a = sg(t, T.q3 - 0.4, T.dobla), b = eio(sg(t, T.dobla, T.w13 - 0.05)), p = A.clone().lerp(B, a).lerp(D, b);
    const pr = BASE(p.x, p.z, 0, t); pr.y = p.y; pr.paso = 1 - sg(t, T.w13 - 0.3, T.w13 - 0.05); pr.pasoVel = 9.5; pr.giro = lerp(-0.98, -0.12, eio(sg(t, T.dobla - 0.1, T.dobla + 0.3))); cara(pr, E_CONTENTO);
    const s = Math.sin(t * 9.5) * pr.paso; pr.manoI = [0.31, 0.0, 0.05 - 0.2 * s]; pr.manoD = [-0.31, 0.0, 0.05 + 0.2 * s]; const q = eio(sg(t, T.w13 - 0.3, T.w13)); const mx = mirarA(pr, V3(OSC_0.x, 1.4, OSC_0.z + 0.6), 0.5); pr.cabeza = { giro: mx.cabeza.giro * q, asiente: 0.02, ladea: 0.04 * q }; pr.ojos = { ...pr.ojos, x: mx.ojos.x * q };
    pr.manoI = lerpV(pr.manoI, [0.34, 0.44, 0.32], q); pr.codoI = [1, -0.6, -0.1]; return SPKr(pr, [T.w13, "w13", 0.8]);
  }
  if (pa === "P5" || pa === "P5w") {
    const cam = pa === "P5" ? CAM_5 : CAM_5W, pr = parado(WAL_5, t, cam, GRA_5, 0.62, W2(GRA_5), E_CONTENTO); pr.y = 0.12;
    if (pa === "P5") { const v = eio(sg(t, T.w7 - 0.1, T.w7 + 0.15)); pr.manoD = lerpV([-0.29, 0, 0.06], [-0.36, 0.42, 0.34], v); pr.codoD = [-1, -0.6, 0]; if (t > T.w7 + CORTE.w7 - 0.05) { pr.cejas = { alto: 0.35, ang: 0.1 }; } }
    else { const v = eio(sg(t, T.p5w, T.p5w + 0.25)); cara(pr, { ojos: { abiertos: 0.88, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.4 }, boca: { sonrisa: 0.5, ancho: 1.0 } }); pr.manoD = lerpV([-0.3, 0.2, 0.3], [-0.42, 0.3 + 0.03 * Math.sin((t - T.p5w) * 9), 0.4], v); pr.codoD = [-1, -0.5, 0]; pr.cabeza.ladea = 0.08; }
    return SPKr(pr, [T.w7, "w7", 0.75], [T.w9, "w9", 0.7]);
  }
  if (pa === "Q3m") { const pr = parado({ x: 1.56, z: -4.95 }, t, CAM_H, AC(CAM_H), 0, VC(CAM_H), E_CONTENTO); const m = mirarA(pr, V3(OSC_M.x, 1.4, OSC_M.z), 0.4); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; }
  if (pa === "P5g") { const pr = parado({ x: 2.72, z: ZF - 0.72 }, t, CAM_5G, { x: 1.4, z: -4 }, 0.75, V3(1.4, 1.4, -3), E_CONTENTO); pr.y = 0.12; pr.manoI = [0.31, 0, 0.06]; return pr; }
  if (pa === "Q5" || pa === "Q5w") {
    const c = CAR_5(t), g = c.giro + 1.02, pos = AWc(c, 0.73, 0, 0.1), pr = BASE(pos.x, pos.z, 0, t); pr.y = -0.02; pr.sentado = 1; pr.giro = c.giro + Math.PI / 2 - (pa === "Q5w" ? 0.42 : 0.7); pr.inclina = 0.1; cara(pr, { ojos: { abiertos: 0.9, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.35 }, boca: { sonrisa: 0.55, ancho: 1.02 } });
    const cam = pa === "Q5w" ? CAM_5V : CAM_5S, u = sg(t, T.arranca - 0.05, T.arranca + 0.2); pr.cabeza = { giro: lerp(cl(ang(giroA(pos.x, pos.z, cam[0] - 0.9, cam[2]) - pr.giro), -0.6, 0.6), -0.55, u), asiente: 0.04, ladea: 0.07 * (1 - u) }; pr.ojos.x = lerp(0, -0.5, u); pr.manoI = [0.3, 0.3, 0.38]; pr.codoI = [1, -0.4, 0.2]; pr.manoD = [-0.25, 0.3, 0.34]; return SPKr(pr, [T.w9b, "w9", 0.7]);
  }
  return null;
}
const SPKr = (pr, ...ks) => { SPK(pr, ...ks); return pr; };
function poseOscar(t, pa) {
  const CP = V3(CAM_0[0], 1.5, CAM_0[2]);
  if (["P1", "P2", "P3", "Q1", "Q1w", "Q1p", "Q3", "Q4", "Q4b", "Q5p"].includes(pa)) {
    // detrás de la trompa, mirando a la vereda: el cuerpo de tres cuartos y la cabeza sigue al que pasa
    const quien = pa === "Q5p" ? poseGraciela(t, pa) : pa === "P3" && t < T.w2c ? { x: GRA_0.x, z: GRA_0.z } : poseWalter(t, pa) || { x: 3.6, z: Z_V };
    const pr = BASE(OSC_0.x, OSC_0.z, 1.15, t); cara(pr, pa === "P1" ? E_CONTENTO : pa === "P2" ? E_NEUTRA : pa === "P3" ? E_CANSADO : E_CONTENTO);
    const g = ang(giroA(OSC_0.x, OSC_0.z, quien.x, quien.z)); pr.giro = cl(g * 0.5, 0.2, 0.72); const m = mirar(pr.x, pr.z, pr.giro, V3(quien.x, 1.5, quien.z), 1.4, 0.42); m.cabeza.asiente = 0; pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos };
    pr.manoI = [0.29, 0.02, 0.1]; pr.codoI = [1, -0.2, -0.4]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35];
    if (pa === "P1") { pr.manoI = [0.31, 0.8, 0.3]; pr.codoI = [1, -0.6, 0]; const a = Math.exp(-Math.max(0, t) * 3) * 0.05 * Math.sin(t * 18); pr.manoI[0] += a; { const b = eio(sg(t, T.w2 + 0.1, T.w2 + 0.4)); pr.manoI = lerpV(pr.manoI, [0.34, 0.4, 0.36], b); }  if (t > T.w2) { const v = eio(sg(t, T.w2 + 0.15, T.w2 + 0.6)); pr.boca.sonrisa = lerp(0.75, 0.05, v); pr.cejas = { alto: 0.5, ang: 0.3 * v }; } SPK(pr, [T.o1, "o1", 0.85]); }
    if (pa === "P3") { SPK(pr, [T.o5, "o5", 0.65]); if (t > T.o5 - 0.1) pr.ojos.y = -0.2; }
    if (pa === "Q5p") { pr.boca = { sonrisa: 0.2, abierta: 0, ancho: 0.95 }; }
    return pr;
  }
  if (["P1m", "Q3m", "Q5h", "Q2m"].includes(pa)) {
    const pr = parado((pa === "Q5h" || pa === "Q3m") ? { x: OSC_M.x - 0.12, z: OSC_M.z } : OSC_M, t, CAM_M, MAX_M, 0.75, W2(MAX_M), E_SECO); CINTURA(pr);
    if (pa === "P1m") { pr.manoI = [0.3, 0.46, 0.36]; pr.codoI = [1, -0.6, 0]; const m = mirarA(pr, V3(0.4, 1.5, -6), 0.75), n = mirarA(pr, VC(CAM_M), 0.5), v = eio(sg(t, T.m3 + 0.25, T.m3 + 0.5)); const x = mirarMix(m, n, v); pr.cabeza = x.cabeza; pr.ojos = { ...pr.ojos, ...x.ojos }; }
    if (pa === "Q3m") { cara(pr, E_CONTENTO); const m = mirarA(pr, W2(MAX_M), 0.45); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; }
    if (pa === "Q2m") { cara(pr, E_NEUTRA); const v = eio(sg(t, T.o12 - 0.12, T.o12 + 0.06)), m = mirarMix(mirarA(pr, V3(CAR_M.x, 1.05, CAR_M.z), 0.5), mirarA(pr, W2(MAX_M), 0.5), v); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.o12, "o12", 0.65]); }
    if (pa === "Q5h") { const G = V3(GRA_H.x, 1.45, GRA_H.z), v = eio(sg(t, T.q5h + 0.12, T.q5h + 0.3)), w = eio(sg(t, T.q5h + 0.42, T.q5h + 0.6)); const m = mirarMix(mirarA(pr, W2(MAX_M), 0.5), { cabeza: { giro: 0.62, asiente: 0, ladea: 0 }, ojos: { x: 0.75, y: 0 } }, w); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.o17, "o17", 0.7]); }
    return pr;
  }
  if (pa === "P5" || pa === "P5o" || pa === "P5f") {
    const cam = pa === "P5" ? CAM_5 : CAM_5O, pr = parado(OSC_5, t, cam, AC(cam), 0, VC(cam), E_SECO); pr.manoD = [-0.17, 0.36, 0.36]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.mate = true;
    if (pa === "P5") { const v = eio(sg(t, T.w7 + CORTE.w7 + 0.1, T.w7 + CORTE.w7 + 0.35)); const m = mirarMix(mirarA(pr, W2(WAL_5), 0.35), mirarA(pr, W2(GRA_5), 0.35), 1 - v); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos, abiertos: 0.7 + 0.25 * v }; }
    if (pa === "P5o") { pr.ojos = { ...pr.ojos, abiertos: 0.98, x: 0, y: 0 }; pr.cejas = { alto: 0.55, ang: 0.25 }; pr.boca = { sonrisa: -0.1, ancho: 0.8, abierta: 0 }; pr.respira = 0; const m = mirarA(pr, W2(GRA_5), 0.35); pr.cabeza = m.cabeza; pr.ojos.x = m.ojos.x; }
    if (pa === "P5f") { const v = eio(sg(t, T.p5f + 0.06, T.p5f + 0.24)); const m = mirarMix(mirarA(pr, W2(WAL_5), 0.35), mirarA(pr, VC(CAM_5O), 0.4), v); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos, abiertos: 0.62 }; pr.cejas = { alto: 0.05, ang: 0.35 }; pr.boca = { sonrisa: -0.4, abierta: 0, ancho: 0.86 }; }
    return pr;
  }
  if (pa === "Q5o") {
    const pr = parado({ x: 1.28, z: -4.75 }, t, CAM_5D, GRA_5, 0.7, W2(GRA_5), E_CONTENTO); CINTURA(pr); pr.manoI = [0.34, 0.34, 0.34]; pr.codoI = [1, -0.6, 0]; return SPKr(pr, [T.o15, "o15", 0.7]);
  }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4);
    CINTURA(pr); return SPKr(pr, [T.o19, "o19", 0.6]);
  }
  return null;
}
function poseMaxi(t, pa) {
  if (["P1m", "Q3m", "Q5h", "Q2m"].includes(pa)) {
    const pr = parado((pa === "Q5h" || pa === "Q3m") ? { x: MAX_M.x + 0.12, z: MAX_M.z } : MAX_M, t, CAM_M, OSC_M, 0.75, W2(OSC_M), E_SECO); pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.29, -0.06, 0.08];
    if (pa === "P1m") { const v = eio(sg(t, T.m3 - 0.2, T.m3)), m = mirarMix({ cabeza: { giro: -0.75, asiente: 0, ladea: 0 }, ojos: { x: -0.6, y: 0 } }, mirarA(pr, W2(OSC_M), 0.35), v); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.m3, "m3", 0.6]); }
    if (pa === "Q3m") { cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.85, ang: 0.1 }, boca: { sonrisa: 0.4, ancho: 0.95 } }); const m = mirarA(pr, W2(OSC_M), 0.35); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.m3b, "m3", 0.7]); }
    if (pa === "Q2m") { cara(pr, E_ESCUCHA); const m = mirarA(pr, W2(OSC_M), 0.45); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.m11, "m11", 0.75]); }
    if (pa === "Q5h") { const w = eio(sg(t, T.q5h + 0.42, T.q5h + 0.6)); const m = mirarMix(mirarA(pr, W2(OSC_M), 0.5), { cabeza: { giro: -0.62, asiente: 0, ladea: 0 }, ojos: { x: -0.75, y: 0 } }, w); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.m18, "m18", 0.7]); }
    return pr;
  }
  if (pa === "Q5o") { const pr = parado({ x: 2.02, z: -4.75 }, t, CAM_5D, GRA_5, 0.72, W2(GRA_5), E_NEUTRA); CINTURA(pr); return pr; }
  return null;
}
const GRA_H = { x: 1.58, z: ZF - 0.85 };
function poseGraciela(t, pa) {
  if (pa === "P3") {
    const pr = parado(GRA_0, t, CAM_0, OSC_0, 0.5, W2(OSC_0), { ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.45, ancho: 1 } }); pr.y = 0.05; pr.manoI = [0.34, 0.3, 0.34]; pr.codoI = [1, -0.6, 0]; const v = eio(sg(t, T.o5, T.o5 + 0.2)); pr.manoI = lerpV(pr.manoI, [0.29, 0, 0.06], v);
    const w = eio(sg(t, T.w2c - 0.05, T.w2c + 0.2)); pr.cabeza.giro = lerp(pr.cabeza.giro, 0.5, w); pr.ojos.x = lerp(pr.ojos.x, 0.6, w); if (w > 0.4) { pr.cejas = { alto: 0.7, ang: 0.1 }; pr.boca = { sonrisa: 0, abierta: 0, ancho: 0.85 }; } return SPKr(pr, [T.g4, "g4", 0.75]);
  }
  if (pa === "P5" || pa === "P5w") {
    const cam = pa === "P5" ? CAM_5 : CAM_5W, pr = parado(GRA_5, t, cam, WAL_5, 0.62, W2(WAL_5), { ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.45, ancho: 1 } }); pr.y = 0.12;
    if (pa === "P5") { const v = eio(sg(t, T.w7 + CORTE.w7 + 0.25, T.w7 + CORTE.w7 + 0.5)); pr.cejas = { alto: lerp(0.4, 1, v), ang: 0 }; pr.boca = { sonrisa: lerp(0.45, -0.1, v), abierta: 0.25 * v, ancho: lerp(1, 0.8, v) }; pr.ojos.feliz = 0.2 * (1 - v); }
    else { cara(pr, { ojos: { abiertos: 0.9 }, cejas: { alto: 0.2, ang: -0.1, asim: 0.4 }, boca: { sonrisa: -0.25, ancho: 0.85 } }); const m = mirarA(pr, W2(WAL_5), 0.4); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; pr.manoI = [0.16, 0.26, 0.24]; pr.manoD = [-0.16, 0.3, 0.26]; pr.codoI = [1, -0.5, -0.1]; pr.codoD = [-1, -0.5, -0.1]; }
    return SPKr(pr, [T.g6, "g6", 0.75]);
  }
  if (pa === "P5g") {
    // gira la cabeza hacia Óscar: de frente a la cámara, indignada
    const v = eio(sg(t, T.p5g, T.p5g + 0.2)), pr = BASE(1.85, ZF - 0.5, lerp(0.7, 0.05, v), t); pr.y = 0.12; cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: -0.55 }, boca: { sonrisa: -0.3, ancho: 1.0 } }); pr.cabeza = { giro: lerp(0.4, -0.12, v), asiente: -0.03, ladea: 0 }; pr.ojos.x = -0.15 * v;
    pr.manoI = lerpV([0.29, 0, 0.06], [0.44, 0.5, 0.32], v); pr.manoD = lerpV([-0.29, 0, 0.06], [-0.44, 0.5, 0.32], v); pr.codoI = [1, -0.6, 0]; pr.codoD = [-1, -0.6, 0]; pr.palmas = v; return SPKr(pr, [T.g8, "g8", 1]);
  }
  if (pa === "Q5") { const pr = parado({ x: 1.38, z: ZF - 0.35 }, t, CAM_5S, AC(CAM_5S), 0.4, VC(CAM_5S), { ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.4, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.2, ancho: 0.95 } }); pr.y = 0.05; pr.manoI = [0.34, 0.36, 0.34]; pr.codoI = [1, -0.6, 0]; return SPKr(pr, [T.g14, "g14", 0.8]); }
  if (pa === "Q5p") { const pr = saluda(caminata(t, "Q5p"), t, T.g16, LEN.g16); return SPKr(pr, [T.g16, "g16", 0.9]); }
  if (pa === "Q5h") {   // se frenó en el portón: se da vuelta
    const v = eio(sg(t, T.o17 + 0.1, T.o17 + 0.35)), pr = BASE(GRA_H.x, GRA_H.z, lerp(-0.9, -0.05, v), t); pr.y = 0.12; cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: lerp(0.4, 0.9, v), ang: 0.1 }, boca: { sonrisa: lerp(0.5, 0.05, v), ancho: 0.9 } }); return pr;
  }
  return null;
}
