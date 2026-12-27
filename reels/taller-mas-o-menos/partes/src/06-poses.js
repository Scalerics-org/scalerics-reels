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
const oscar = mkP({ ...ELENCO.oscar, nucaSuave: true, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, nucaSuave: true, mangas: "largas" });
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, corbataAlta: true });
const TODOS = [oscar, maxi, walter];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (ya-que-estas r1) el cuello y el ruedo de la campera de Walter se cruzaban con la camisa
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
// las manos abiertas (reemplazan el puño donde se ve): D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
// la tablet en las manos de Óscar (Q1): sin atril; origen en el centro, pantalla hacia +z
const TAB_M = new THREE.Group(); scene.add(TAB_M); TAB_M.add(caja(0.36, 0.48, 0.016, M.navy, 0, 0, 0, 0.007)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.332, 0.443), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0095; TAB_M.add(p); const v = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), M.g); v.position.z = -0.0095; v.rotation.y = Math.PI; TAB_M.add(v); }
// ================= DÓNDE ESTÁ CADA UNO =================
const WAL_0 = { x: -0.57, z: -2.6 }, OSC_0 = { x: 0.53, z: -2.6 }, MAX_0 = { x: -0.03, z: -3.35 };   // el encuadre madre (P1, Q1, Q5): Maxi en el hueco
const WAL_3 = { x: -0.43, z: -2.6 }, OSC_3 = { x: 0.44, z: -2.6 };                                // a dos (P3, Q4)
const MAX_2 = { x: 0.02, z: -2.9 };                                                                // Maxi junto al motor con la bomba (P2m, Q3)
const OSC_4 = { x: -0.28, z: -2.6 }, MAX_4 = { x: 0.44, z: -2.8 };                                // el billete (P4)
const OSC_A = { x: 0.43, z: -2.95 }, CAR_A = { x: -0.25, z: -2.35 };                                // Óscar y el atril (Q3o)
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPKr = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); return p; };
const VC = (c) => V3(c[0], c[1], c[2]), AC = (c) => ({ x: c[0], z: c[2] }), W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const poneMirada = (pr, m) => { pr.cabeza = { ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = { ...cejas }; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.3, lim = 0.34) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra); }
const CINTURA = (pr) => { pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; };
const E_AMABLE = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.45, ancho: 1 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_NEUTRA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.12, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
const E_SORPRESA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: -0.05, ancho: 0.82 } };
const E_COMPRENDE = { ojos: { abiertos: 0.92, feliz: 0.2 }, cejas: { alto: 0.4, ang: 0.45 }, boca: { sonrisa: 0.3, ancho: 0.95 } };
const E_INCOMODO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.6 }, boca: { sonrisa: -0.05, ancho: 0.85 } };
const E_SECO = { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.02, ang: 0.15, asim: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.88 } };
// ---- EL GESTO: mirar el techo como quien lee. Todos con el MISMO rumbo en el mundo (paralelo): cabeza levantada y girada a la derecha del cuadro ----
const TECHO = { giro: 0.36, asiente: -0.6 };
function alTecho(pr, u, { leyendo = true } = {}) {
  if (u <= 0) return pr; const lee = leyendo ? Math.sin(pr.t * 5.2) * 0.07 : 0;   // leyendo: los ojos van y vienen apenas
  pr.cabeza = { giro: lerp(pr.cabeza.giro, TECHO.giro - pr.giro, u), asiente: lerp(pr.cabeza.asiente, TECHO.asiente, u), ladea: lerp(pr.cabeza.ladea, 0, u) };
  pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, 0.42 + lee, u), y: lerp(pr.ojos.y, 0.95, u), abiertos: 1, feliz: lerp(pr.ojos.feliz ?? 0, 0, u) }; pr.cejas = { alto: lerp(pr.cejas.alto, 0.55, u), ang: lerp(pr.cejas.ang, 0.1, u) }; pr.inclina = lerp(pr.inclina, -0.05, u);
  pr.boca = { ...pr.boca, sonrisa: lerp(pr.boca.sonrisa, 0.0, u), ancho: lerp(pr.boca.ancho, 0.85, u) }; return pr;
}
const sube = (t, a, d = 0.32) => bk(sg(t, a, a + d)) * (t > a ? 1 : 0);
// la mirada a un punto con la cabeza muy levantada (P1c: la cámara está en el techo)
function aPunto(pr, w, u = 1) { const dx = w.x - pr.x, dz = w.z - pr.z, g = ang(Math.atan2(dx, dz) - pr.giro), a = -Math.atan2(w.y - 1.5, Math.hypot(dx, dz)); pr.cabeza = { giro: lerp(pr.cabeza.giro, cl(g, -0.9, 0.9), u), asiente: lerp(pr.cabeza.asiente, Math.max(-0.8, a * 0.92), u), ladea: 0 }; pr.ojos = { ...pr.ojos, x: 0, y: lerp(pr.ojos.y, 0.25, u), abiertos: 1, feliz: 0 }; return pr; }
const MADRE = ["P1", "P1w", "P1m", "P1x", "Q1", "Q1w", "Q5"];
function poseWalter(t, pa) {
  if (MADRE.includes(pa) || pa === "P1c") {
    const pr = parado(WAL_0, t, CAM_0, OSC_0, 0.68, W2(OSC_0, 1.5), E_AMABLE, 1.45, 0.4); pr.manoI = [0.27, 0.04, 0.12]; pr.manoD = [-0.29, 0, 0.06];
    if (pa === "P1" || pa === "Q1") { const v = pa === "P1" ? 1 : eio(sg(t, T.q1, T.q1 + 0.2)); pr.manoI = lerpV(pr.manoI, [0.34, 0.34, 0.36], v); pr.codoI = [1, -0.6, 0]; return SPKr(pr, [T.w1, "w1", 0.8], [T.w1b, "w1", 0.8]); }
    if (pa === "P1w") alTecho(pr, sube(t, T.alzaW)); if (pa === "P1m") alTecho(pr, 1); if (pa === "P1c") aPunto(pr, VC(CAM_1C));
    if (pa === "P1x") { cara(pr, E_CONTENTO); alTecho(pr, 1 - eio(sg(t, T.p1x - 0.05, T.p1x + 0.2))); const v = eio(sg(t, T.p1x, T.p1x + 0.25)); pr.manoI = lerpV(pr.manoI, [0.36, 0.42, 0.42], v); pr.codoI = [1, -0.6, 0]; pr.palma = v; return SPKr(pr, [T.w6, "w6", 0.8]); }
    if (pa === "Q1w") { const b = eio(sg(t, T.gira, T.gira + 0.3)); if (b > 0) { cara(pr, E_CONTENTO); poneMirada(pr, mirarA(pr, V3(0.35, 1.15, -2.0), 0.6)); } alTecho(pr, sube(t, T.alzaB) * (1 - b)); return SPKr(pr, [T.w3b, "w3", 0.8]); }
    if (pa === "Q5") { const m = mirarMix(mirarA(pr, W2(MAX_0, 1.5), 0.6), mirarA(pr, W2(OSC_0, 1.5), 0.5), eio(sg(t, T.o2b - 0.2, T.o2b + 0.05))); poneMirada(pr, m); alTecho(pr, sube(t, T.alzaW5)); }
    return SPKr(pr, [T.w3, "w3", 0.8]);
  }
  if (["P3", "P3w", "Q4", "Q4w"].includes(pa)) {
    const q = pa[0] === "Q", cam = pa === "P3" || pa === "Q4" ? CAM_3 : pa === "Q4w" ? CAM_4W : CAM_3W, pr = parado(WAL_3, t, cam, OSC_3, 0.64, W2(OSC_3, 1.5), E_AMABLE, 1.45, 0.5); pr.manoD = [-0.29, 0, 0.06]; pr.manoI = [0.28, 0.02, 0.1];
    if (q) { pr.manoI = [0.2, 0.5, 0.38]; pr.codoI = [1, -0.6, -0.1]; pr.cel = 1; }
    if (pa === "P3" && t > T.w10 - 0.35) cara(pr, E_SORPRESA);
    if (pa === "P3w") { cara(pr, E_COMPRENDE); const n = Math.sin(sg(t, T.p3w + 0.1, T.p3w + 0.5) * Math.PI * 2) * 0.09 * (t < T.p3w + 0.5 ? 1 : 0); pr.cabeza.asiente += 0.04 + Math.abs(n); if (t > T.w12 + CORTE.w12) { pr.cabeza.ladea = 0.1; pr.manoI = lerpV(pr.manoI, [0.33, 0.36, 0.34], eio(sg(t, T.w12 + CORTE.w12 - 0.1, T.w12 + CORTE.w12 + 0.15))); pr.codoI = [1, -0.6, 0]; pr.palma = 1; } }
    if (pa === "Q4") { if (t > T.o9b + LEN.o9 - 0.1 && t < T.o15b + 0.3) cara(pr, { ojos: { abiertos: 0.84, feliz: 0 }, cejas: { alto: 0.05, ang: -0.15, asim: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.86 } }); else if (t >= T.o15b + 0.3) cara(pr, E_AMABLE); }
    if (pa === "Q4w") { cara(pr, E_CONTENTO); const v = eio(sg(t, T.q4w - 0.1, T.q4w + 0.2)); pr.manoI = lerpV([0.32, 0.5, 0.38], [0.36, 0.58, 0.38], v); pr.codoI = [1, -0.7, 0]; pr.cel = 2; }
    return SPKr(pr, [T.w10, "w10", 0.85], [T.w12, "w12", 0.75], [T.w21, "w21", 0.8], [T.w17, "w17", 0.75]);
  }
  return null;
}
function poseOscar(t, pa) {
  if (MADRE.includes(pa) || ["P1c", "Q1o"].includes(pa)) {
    const pr = parado(OSC_0, t, pa === "Q1o" ? CAM_Q1O : CAM_0, WAL_0, pa === "Q1o" ? 0.75 : 0.7, W2(WAL_0, 1.5), E_AMABLE, 1.45, 0.4);
    if (pa[0] === "P") { const f = Math.sin(t * 11) * (t < 1.3 ? 1 : 0.0); pr.manoI = [0.1 + 0.03 * f, 0.26 + 0.02 * f, 0.36]; pr.manoD = [-0.09 + 0.03 * f, 0.24 - 0.02 * f, 0.38]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; pr.trapo = true; }
    else if (pa !== "Q5") { pr.manoI = [0.17, 0.2, 0.36]; pr.manoD = [-0.17, 0.2, 0.36]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; pr.tab = 1; }
    else { pr.manoI = [0.29, 0.0, 0.08]; pr.manoD = [-0.29, 0.0, 0.08]; }
    if (pa === "P1") alTecho(pr, sube(t, T.alza)); if (pa === "P1w" || pa === "P1m") alTecho(pr, 1); if (pa === "P1c") aPunto(pr, VC(CAM_1C)); if (pa === "P1x") alTecho(pr, 1 - eio(sg(t, T.p1x + 0.1, T.p1x + 0.4)));
    if (pa === "Q1o") { cara(pr, E_NEUTRA); const L = mirarA(pr, V3(0.5, 0.95, -2.05), 0.4), v = eio(sg(t, T.o18 + CORTE.o18 + 0.1, T.o18 + CORTE.o18 + 0.4)); L.cabeza.asiente = 0.32; L.ojos.y = -0.7; poneMirada(pr, mirarMix(L, mirarA(pr, W2(WAL_0, 1.5), 0.5), v)); if (v > 0.5) cara(pr, E_AMABLE); }
    if (pa === "Q1w") { const g = eio(sg(t, T.gira - 0.05, T.gira + 0.25)); pr.tab = 1 + g; pr.manoI = lerpV(pr.manoI, [0.27, 0.16, 0.42], g); pr.manoD = lerpV(pr.manoD, [-0.25, 0.16, 0.42], g); if (g > 0.3) cara(pr, E_CONTENTO); }
    if (pa === "Q5") { const v = eio(sg(t, T.m22 + CORTE.m22, T.m22 + CORTE.m22 + 0.3)); if (v > 0) { poneMirada(pr, mirarMix(mirarA(pr, W2(WAL_0, 1.5), 0.5), mirarA(pr, W2(MAX_0, 1.5), 0.75), v)); cara(pr, E_INCOMODO); } alTecho(pr, sube(t, T.alza5)); if (t > T.o2b) { pr.cejas = { alto: 0.6, ang: 0.65 }; const r = eio(sg(t, T.o2b, T.o2b + 0.4)); pr.manoI = lerpV(pr.manoI, [0.35, 0.06, 0.16], r); pr.manoD = lerpV(pr.manoD, [-0.35, 0.06, 0.16], r); pr.codoI = [1, -0.2, -0.4]; pr.codoD = [-1, -0.2, -0.4]; pr.encoge = r; } }
    return SPKr(pr, [T.o2, "o2", 0.7], [T.o4, "o4", 0.75], [T.o18, "o18", 0.7], [T.o19, "o19", 0.75], [T.o2b, "o2", 0.7]);
  }
  if (pa === "P2o") { const pr = parado(OSC_0, t, CAM_2O, MAX_0, 0.8, V3(0.0, 1.4, -2.4), E_NEUTRA, 1.4, 0.4); alTecho(pr, sube(t, T.alza2)); if (t > T.o8 - 0.12) { pr.cejas = { alto: 0.3, ang: 0.75 }; pr.boca.sonrisa = -0.15; } return SPKr(pr, [T.o8, "o8", 0.6]); }
  if (["P3", "P3o", "Q4"].includes(pa)) {
    const cam = pa === "P3o" ? CAM_3O : CAM_3, pr = parado(OSC_3, t, cam, WAL_3, 0.64, W2(WAL_3, 1.5), pa === "Q4" ? E_AMABLE : E_NEUTRA, 1.45, 0.5); pr.manoI = [0.29, 0, 0.08]; pr.manoD = [-0.28, 0.02, 0.1];
    if (pa === "P3o") { cara(pr, E_INCOMODO); const v = eio(sg(t, T.o11, T.o11 + 0.25)); pr.manoD = lerpV(pr.manoD, [-0.36, 0.4, 0.36], v); pr.codoD = [-1, -0.6, 0]; pr.palma = v; }
    return SPKr(pr, [T.o9, "o9", 0.7], [T.o9b, "o9", 0.7], [T.o11, "o11", 0.7], [T.o15b, "o15", 0.75]);
  }
  if (pa === "P4") {
    const pr = parado(OSC_4, t, CAM_4, AC(CAM_4), 0.0, V3(-0.36, 1.0, -2.0), E_SECO, 1.4, 0.4); pr.manoI = [0.29, 0.42, 0.37]; pr.manoD = [-0.29, 0.42, 0.37]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; pr.billete = true;
    const B = { cabeza: { giro: 0, asiente: 0.24, ladea: 0 }, ojos: { x: 0, y: -0.8 } }, M_ = mirarA(pr, W2(MAX_4, 1.5), 0.6), Cc = mirarA(pr, VC(CAM_4), 0.3), a = eio(sg(t, T.m14 + 0.25, T.m14 + 0.5)), b = eio(sg(t, T.sting - 0.02, T.sting + 0.16)); poneMirada(pr, mirarMix(mirarMix(B, M_, a), Cc, b)); if (b > 0.5) pr.ojos.abiertos = 0.72; return SPKr(pr, [T.o13, "o13", 0.6], [T.o15, "o15", 0.75]);
  }
  if (pa === "Q3o") { const pr = parado(OSC_A, t, CAM_A, AC(CAM_A), 0, VC(CAM_A), E_CONTENTO, 1.4, 0.4); pr.giro -= 0.25; const v = eio(sg(t, T.q3o, T.q3o + 0.2)); poneMirada(pr, mirarMix(mirarA(pr, V3(CAR_A.x, 1.05, CAR_A.z), 0.5), mirarA(pr, VC(CAM_A), 0.4), eio(sg(t, T.o20 + 0.25, T.o20 + 0.5)))); pr.manoD = lerpV([-0.28, 0.1, 0.2], [-0.34, 0.3, 0.36], v); pr.codoD = [-1, -0.4, -0.1]; pr.dedoD = v; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; return SPKr(pr, [T.o20, "o20", 0.75]); }
  if (pa === "C") { const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4); pr.manoI = [0.17, 0.12, -0.2]; pr.manoD = [-0.17, 0.12, -0.2]; pr.codoI = [1, -0.1, -0.4]; pr.codoD = [-1, -0.1, -0.4]; return SPKr(pr, [T.o24, "o24", 0.6]); }
  return null;
}
function poseMaxi(t, pa) {
  if (MADRE.includes(pa) || pa === "P1c") {
    const pr = parado(MAX_0, t, CAM_0, AC(CAM_0), 0, W2(OSC_0, 1.5), E_NEUTRA, 1.45, 0.5); CINTURA(pr); poneMirada(pr, mirarA(pr, W2(pa === "P1" && t < T.o2 || pa === "Q1" ? WAL_0 : OSC_0, 1.5), 0.55));
    if (pa === "P1c") aPunto(pr, VC(CAM_1C), eio(sg(t, T.p1c - 0.05, T.p1c + 0.2))); if (pa === "P1m") alTecho(pr, 1); if (pa === "P1x") alTecho(pr, 1 - eio(sg(t, T.p1x + 0.15, T.p1x + 0.45)));
    if (pa === "Q5") { cara(pr, { ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.7, ang: 0.2 }, boca: { sonrisa: 0.5, ancho: 0.98 } }); alTecho(pr, sube(t, T.alzaM5)); if (t > T.m23 - 0.05) pr.cejas = { alto: 0.4, ang: 0.2, asim: 0.3 }; }
    return SPKr(pr, [T.m5, "m5", 0.75], [T.m22, "m22", 0.8], [T.m23, "m23", 0.75]);
  }
  if (pa === "P2m" || pa === "Q3") { const pr = parado(MAX_2, t, CAM_2M, { x: 0.8, z: -1.6 }, 0.45, V3(0.9, 1.5, -1.6), E_NEUTRA, 1.45, 0.4); pr.cejas = { alto: 0.5, ang: 0.15 }; pr.manoI = [0.29, 0.02, 0.08]; pr.manoD = [-0.23, 0.42, 0.42]; pr.codoD = [-1, -0.6, 0]; pr.bomba = true; return SPKr(pr, [T.m7, "m7", 0.8], [T.m7b, "m7", 0.8]); }
  if (pa === "P4") { const pr = parado(MAX_4, t, CAM_4, OSC_4, 0.7, W2(OSC_4, 1.2), E_NEUTRA, 1.4, 0.5); CINTURA(pr); poneMirada(pr, mirarMix(mirarA(pr, V3(-0.36, 1.05, -2.1), 0.6), mirarA(pr, W2(OSC_4, 1.5), 0.6), eio(sg(t, T.m14 - 0.15, T.m14 + 0.05)))); if (t > T.m14 - 0.1) pr.cejas = { alto: 0.7, ang: 0.25 }; return SPKr(pr, [T.m14, "m14", 0.8]); }
  return null;
}
