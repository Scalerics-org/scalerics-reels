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
const miniTabT = lienzo(300, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 70); x.fillStyle = "#5ce611"; rr(x, 20, 90, w - 40, 110, 18); x.fillStyle = "#a5473d"; rr(x, 20, 215, w - 40, 110, 18); x.fillStyle = "#0b1220"; x.font = F(900, 60); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("4", w / 2, 148); x.fillStyle = "#fff"; x.fillText("5", w / 2, 273); });
// la tablet en las manos de Maxi (Q2o): sin atril; origen en el centro, pantalla hacia +z
const TAB_M = new THREE.Group(); scene.add(TAB_M); TAB_M.add(caja(0.36, 0.48, 0.016, M.navy, 0, 0, 0, 0.007)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.332, 0.443), new THREE.MeshBasicMaterial({ map: miniTabT, toneMapped: false })); p.position.z = 0.0095; TAB_M.add(p); const v = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), M.g); v.position.z = -0.0095; v.rotation.y = Math.PI; TAB_M.add(v); }
// ================= DÓNDE ESTÁ CADA UNO =================
const WAL_0 = { x: -0.5, z: -2.6 }, OSC_0 = { x: 0.56, z: -2.6 }, MAX_0 = { x: 0.09, z: -3.5 };   // el encuadre madre (P1, Q4)
const WAL_1 = { x: -0.38, z: -2.6 }, OSC_1 = { x: 0.41, z: -2.6 };                                // a dos (P1o, P1c, P4, Q4w)
const WAL_3 = { x: -0.5, z: -2.6 }, OSC_3 = { x: 0.5, z: -2.6 }, MAX_3 = { x: 0.02, z: -3.5 };  // P3, los tres con el disco
const MAX_2 = { x: 0.1, z: -2.7 };                                                                 // P2m
const MAX_Q = { x: -0.38, z: -2.6 }, OSC_Q = { x: 0.42, z: -2.6 };                                 // Q2o
const WAL_K = { x: KX - 0.02, z: -0.78 };                                                          // la cocina, detrás de la mesa
const WAL_6 = { x: -0.44, z: -3.0 }, OSC_6 = { x: 0.42, z: -2.75 };                                 // Q6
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
const E_PIENSA = { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.1, ang: -0.1, asim: 0.55 }, boca: { sonrisa: -0.08, ancho: 0.86 } };
const E_CAE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.55 }, boca: { sonrisa: -0.12, ancho: 0.8 } };
const E_ORGULLO = { ojos: { abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.45, ang: -0.05 }, boca: { sonrisa: 0.85, ancho: 1.1 } };
const sube = (t, a, d = 0.32) => bk(sg(t, a, a + d)) * (t > a ? 1 : 0);
const BAJA = (pr) => { pr.manoI = [0.29, 0.0, 0.08]; pr.manoD = [-0.29, 0.0, 0.08]; };
// la caja en las manos: centro (en el cuerpo) y las dos palmas a los costados. rot: giro propio de la caja
function conCaja(pr, c, rot = [0, 0, 0]) { pr.caja = { c, rot }; pr.manoI = [c[0] + CAJA_W / 2 + 0.035, c[1] - 0.05, c[2] - 0.0]; pr.manoD = [c[0] - CAJA_W / 2 - 0.035, c[1] - 0.05, c[2] - 0.0]; pr.codoI = [1, -0.9, -0.3]; pr.codoD = [-1, -0.9, -0.3]; }
const CJ = [0, 0.33, 0.37];   // la caja contra el pecho, en alto
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q4") {
    const pr = parado(WAL_0, t, CAM_0, OSC_0, 0.88, W2(OSC_0, 1.5), E_ORGULLO, 1.45, 0.22), t0 = pa === "P1" ? T.w1 : T.w1c, l = Math.sin(cl((t - t0) / 0.5) * Math.PI) * 0.05 + (pa === "P1" ? Math.sin(cl((t - t0 - CORTE.w1) / 0.4) * Math.PI) * 0.035 : 0);
    conCaja(pr, [CJ[0], CJ[1] + l, CJ[2]], [0, 0, 0.02]); return SPKr(pr, [T.w1, "w1", 0.8], [T.w1c, "w1c", 0.8]);
  }
  if (pa === "P1o") { const pr = parado(WAL_1, t, CAM_1, OSC_1, 0.66, W2(OSC_1, 1.5), E_ORGULLO, 1.45, 0.45); conCaja(pr, CJ); return pr; }
  if (pa === "P1w") {   // la caja contra el pecho con la derecha; la izquierda levanta el celular
    const pr = parado(WAL_1, t, CAM_1W, OSC_1, 0.72, W2(OSC_1, 1.5), E_CONTENTO, 1.45, 0.45), v = eio(sg(t, T.p1w, T.p1w + 0.24)); conCaja(pr, [-0.07, 0.27, 0.36], [0, 0.0, 0.05]); pr.manoD = [-0.2, 0.17, 0.5]; pr.codoD = [-1, -0.6, -0.2]; pr.manoI = lerpV([0.3, 0.2, 0.3], [0.37, 0.52, 0.36], v); pr.codoI = [1, -0.8, 0]; pr.cel = 1; return SPKr(pr, [T.w3, "w3", 0.8]);
  }
  if (pa === "P1c") {   // aparta la caja, amable
    const pr = parado(WAL_1, t, CAM_1, OSC_1, 0.66, W2(OSC_1, 1.5), E_AMABLE, 1.45, 0.45), v = eio(sg(t, T.w4 - 0.06, T.w4 + 0.26)); conCaja(pr, lerpV(CJ, [-0.07, 0.31, 0.36], v), [0, -0.1 * v, 0.07 * v]); pr.torso = -0.14 * v; pr.cabeza.giro += 0.14 * v; if (t > T.w4 + CORTE.w4 - 0.05) cara(pr, E_CONTENTO); return SPKr(pr, [T.w4, "w4", 0.8]);
  }
  if (pa === "P3") {
    const pr = parado(WAL_3, t, CAM_3, OSC_3, 0.8, V3(0.0, 1.25, -2.2), E_NEUTRA, 1.45, 0.45), v = eio(sg(t, T.w7 - 0.25, T.w7 + 0.05)); BAJA(pr); pr.manoI = lerpV(pr.manoI, [0.2, 0.47, 0.42], v); pr.codoI = [1, -0.7, 0]; pr.cel = v > 0.25 ? 1 : 0; if (v > 0.3) { cara(pr, E_CONTENTO); poneMirada(pr, mirarA(pr, W2(OSC_3, 1.5), 0.45)); } return SPKr(pr, [T.w7, "w7", 0.8]);
  }
  if (pa === "P3w") {   // celular, auto, celular; se da cuenta
    const pr = parado(WAL_W, t, CAM_3W, AC(CAM_3W), 0, VC(CAM_3W), E_PIENSA, 1.45, 0.5); pr.giro += 0.18; pr.manoD = [-0.29, 0.0, 0.08]; pr.manoI = [0.1, 0.33, 0.42]; pr.codoI = [1, -0.7, 0]; pr.cel = 2;
    const C_ = { cabeza: { giro: -0.05, asiente: 0.3, ladea: 0 }, ojos: { x: 0.1, y: -0.85 } }, A_ = { cabeza: { giro: 0.75, asiente: -0.2, ladea: 0 }, ojos: { x: 0.75, y: 0.35 } }, F_ = { cabeza: { giro: -0.12, asiente: 0.07, ladea: 0.05 }, ojos: { x: 0, y: -0.1 } };
    poneMirada(pr, mirarMix(mirarMix(C_, A_, eio(sg(t, T.mira - 0.02, T.mira + 0.16))), C_, eio(sg(t, T.vuelve - 0.04, T.vuelve + 0.12)))); if (t > T.w8 - 0.12) { cara(pr, E_CAE); const f = eio(sg(t, T.w8 + 0.12, T.w8 + 0.4)); poneMirada(pr, mirarMix(C_, F_, f)); } return SPKr(pr, [T.w8, "w8", 0.6]);
  }
  if (pa === "P4") {
    const pr = parado(WAL_1, t, CAM_4, OSC_1, 0.6, W2(OSC_1, 1.5), E_CONTENTO, 1.45, 0.45); BAJA(pr); pr.manoI = [0.16, 0.4, 0.42]; pr.codoI = [1, -0.7, 0]; pr.cel = 1;
    const v = eio(sg(t, T.w9 + CORTE.w9 - 0.15, T.w9 + CORTE.w9 + 0.05)); if (v < 1) poneMirada(pr, mirarMix({ cabeza: { giro: 0.0, asiente: 0.26, ladea: 0 }, ojos: { x: 0.1, y: -0.8 } }, mirarA(pr, W2(OSC_1, 1.5), 0.45), v));
    if (t > T.o10 + 0.3) { cara(pr, t < T.w11 - 0.05 ? E_PIENSA : E_AMABLE); const g = eio(sg(t, T.w11 - 0.05, T.w11 + 0.2)); pr.manoI = lerpV(pr.manoI, [0.34, 0.36, 0.34], g); pr.palma = g; pr.cel = g > 0.4 ? 0 : 1; if (t > T.w11 + CORTE.w11) cara(pr, E_CONTENTO); } return SPKr(pr, [T.w9, "w9", 0.8], [T.w11, "w11", 0.8]);
  }
  if (pa === "Q1" || pa === "Q1f") {
    const pr = parado(WAL_K, t, CAM_K, AC(CAM_K), 0, VC(CAM_K), E_NEUTRA, 1.45, 0.4); poneMirada(pr, { cabeza: { giro: 0.02, asiente: 0.24, ladea: 0 }, ojos: { x: 0, y: -0.7 } }); pr.manoI = [0.2, 0.2, 0.34]; pr.manoD = [-0.2, 0.2, 0.34];
    if (pa === "Q1f") { const v = eio(sg(t, T.w13 - 0.06, T.w13 + 0.16)); const w = eio(sg(t, T.flash + 0.06, T.flash + 0.24)); pr.manoI = lerpV([0.1, 0.61, 0.4], [0.2, 0.3, 0.3], w); pr.manoD = lerpV([-0.1, 0.61, 0.4], [-0.24, 0.3, 0.3], w); pr.codoI = [1, -0.7, -0.1]; pr.codoD = [-1, -0.7, -0.1]; pr.cel = w < 0.5 ? 3 : 0; cara(pr, v > 0.3 ? E_AMABLE : E_NEUTRA); poneMirada(pr, { cabeza: { giro: 0.02, asiente: 0.2, ladea: 0 }, ojos: { x: 0, y: -0.55 } }); }
    return SPKr(pr, [T.w13, "w13", 0.8]);
  }
  if (pa === "Q3w") {
    const pr = parado(WAL_K, t, CAM_KW, AC(CAM_KW), 0, VC(CAM_KW), E_PIENSA, 1.45, 0.4), v = eio(sg(t, T.palm - 0.3, T.palm - 0.02)), f = eio(sg(t, T.w4c + 0.1, T.w4c + 0.35)), D = { cabeza: { giro: 0.0, asiente: 0.3, ladea: 0 }, ojos: { x: 0, y: -0.8 } };
    pr.manoI = [0.27, 0.18, 0.3]; pr.manoD = [-0.3, 0.14, 0.24]; if (t > T.w8b - 0.1) cara(pr, E_CAE); if (t > T.palm - 0.1) cara(pr, E_CONTENTO);
    const pk = Math.max(0, Math.sin(cl((t - T.palm) / 0.24) * Math.PI)) * 0.07; pr.manoI = lerpV(pr.manoI, [0.12, 0.6 + pk, 0.43], v); pr.codoI = [1, -0.2, -0.2]; pr.palmaCaja = v; poneMirada(pr, mirarMix(D, { cabeza: { giro: 0, asiente: 0.06, ladea: 0.05 }, ojos: { x: 0, y: -0.05 } }, f)); return SPKr(pr, [T.w8b, "w8", 0.6], [T.w4c, "w4c", 0.8]);
  }
  if (pa === "Q4w") { const pr = parado(WAL_1, t, CAM_1W, OSC_1, 0.72, W2(OSC_1, 1.5), E_ORGULLO, 1.45, 0.45); conCaja(pr, CJ); pr.cabeza.ladea = 0.08; return SPKr(pr, [T.w15, "w15", 0.8]); }
  if (pa === "Q6") {   // apunta con el control, a dos metros
    const pr = parado(WAL_6, t, CAM_6, { x: 1.2, z: -3.4 }, 0.5, V3(0.9, 1.25, -2.4), E_NEUTRA, 1.45, 0.25), c1 = Math.max(0, 1 - Math.abs(t - T.cl1 - 0.03) / 0.07), c2 = Math.max(0, 1 - Math.abs(t - T.cl2 - 0.03) / 0.07); BAJA(pr); pr.manoI = [0.26, 0.42 - 0.015 * (c1 + c2), 0.5 + 0.02 * (c1 + c2)]; pr.codoI = [1, -0.6, 0]; pr.llave = "apunta";
    if (t > T.cl2 + 0.1) { cara(pr, E_PIENSA); poneMirada(pr, mirarMix(mirarA(pr, V3(0.9, 1.25, -2.4), 0.25), mirarA(pr, V3(WAL_6.x + 0.35, 1.0, WAL_6.z + 0.45), 0.5), eio(sg(t, T.w16 + 0.1, T.w16 + 0.35)))); } return SPKr(pr, [T.w16, "w16", 0.8]);
  }
  if (pa === "Q6o") { const pr = parado(WAL_6, t, CAM_6O, OSC_6, 0.62, V3(0.0, 1.1, -2.3), E_PIENSA, 1.45, 0.45); BAJA(pr); pr.manoI = [0.24, 0.36, 0.4]; pr.codoI = [1, -0.7, 0]; pr.llave = "muestra"; return pr; }
  if (pa === "Q6w") {   // la mira; "Del anterior."; saca la otra y queda quieto
    const pr = parado(WAL_W, t, CAM_6W, AC(CAM_6W), 0, VC(CAM_6W), E_PIENSA, 1.45, 0.5), D = { cabeza: { giro: 0.2, asiente: 0.26, ladea: 0 }, ojos: { x: 0.3, y: -0.8 } }, F_ = { cabeza: { giro: 0, asiente: 0.03, ladea: 0.04 }, ojos: { x: 0, y: -0.05 } }, v = eio(sg(t, T.w8c + 0.3, T.w8c + 0.62)); pr.manoI = [0.17, 0.49, 0.42]; pr.codoI = [1, -0.7, 0]; pr.llave = "dos"; pr.manoD = lerpV([-0.24, -0.06, 0.1], [-0.15, 0.49, 0.42], v); pr.codoD = [-1, -0.7, 0]; pr.sale = v;
    poneMirada(pr, D); if (t > T.w8c - 0.12) { cara(pr, E_CAE); poneMirada(pr, mirarMix(D, F_, eio(sg(t, T.w8c + 0.1, T.w8c + 0.34)))); } return SPKr(pr, [T.w8c, "w8", 0.6]);
  }
  return null;
}
const WAL_W = { x: -0.12, z: -2.6 };   // Walter solo, primer plano (P3w, Q6w)
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "Q4") { const pr = parado(OSC_0, t, CAM_0, WAL_0, 0.84, V3(WAL_0.x + 0.12, 1.02, -2.25), E_NEUTRA, 1.45, 0.3); BAJA(pr); if (pa === "Q4") { cara(pr, E_AMABLE); poneMirada(pr, mirarA(pr, W2(WAL_0, 1.45), 0.3)); } return SPKr(pr, [T.o2b, "o2", 0.75]); }
  if (pa === "P1o" || pa === "P1c") {
    const pr = parado(OSC_1, t, CAM_1, WAL_1, 0.66, W2(WAL_1, 1.45), E_NEUTRA, 1.45, 0.45); BAJA(pr); if (pa === "P1c") { const v = eio(sg(t, T.mano, T.mano + 0.24)) * (1 - 0.75 * eio(sg(t, T.w4 + 0.3, T.w4 + 0.65))); pr.manoD = lerpV(pr.manoD, [-0.33, 0.44, 0.38], v); pr.codoD = [-1, -0.7, 0]; pr.dedoD = v > 0.3 ? 1 : 0; poneMirada(pr, mirarMix(mirarA(pr, V3(WAL_1.x + 0.1, 1.05, -2.25), 0.5), mirarA(pr, W2(WAL_1, 1.45), 0.45), eio(sg(t, T.w4 + 0.2, T.w4 + 0.45)))); if (t > T.w4 + 0.25) cara(pr, E_SORPRESA); if (t > T.w4 + CORTE.w4 + 0.3) cara(pr, E_NEUTRA); } return SPKr(pr, [T.o2, "o2", 0.75]);
  }
  if (pa === "P3") { const pr = parado(OSC_3, t, CAM_3, WAL_3, 0.76, V3(0.05, 1.2, -2.1), E_NEUTRA, 1.45, 0.45); pr.manoD = [-0.24, 0.24, 0.42]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.29, 0.0, 0.08]; pr.disco = 1; pr.cejas = { alto: 0.4, ang: 0.1 }; poneMirada(pr, mirarMix(mirarA(pr, V3(0.05, 1.2, -2.1), 0.45), mirarA(pr, W2(WAL_3, 1.45), 0.45), eio(sg(t, T.o6 + 0.7, T.o6 + 1.0)))); return SPKr(pr, [T.o6, "o6", 0.7]); }
  if (pa === "P4") {
    const pr = parado(OSC_1, t, CAM_4, WAL_1, 0.62, W2(WAL_1, 1.45), E_NEUTRA, 1.45, 0.45); BAJA(pr); const u = eio(sg(t, T.o10 - 0.25, T.o10 + 0.05)) * (1 - eio(sg(t, T.w11 - 0.3, T.w11))), S_ = eio(sg(t, T.sting - 0.05, T.sting + 0.12)); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.5, u); pr.ojos.y = lerp(pr.ojos.y, 0.9, u); if (t > T.w11 + 0.5) cara(pr, E_SECO); poneMirada(pr, mirarMix(pr, mirarA(pr, VC(CAM_4), 0.7), S_)); if (S_ > 0.5) { cara(pr, E_SECO); pr.ojos.abiertos = 0.74; } return SPKr(pr, [T.o10, "o10", 0.75]);
  }
  if (pa === "Q2o") { const pr = parado(OSC_Q, t, CAM_1, MAX_Q, 0.62, V3(MAX_Q.x + 0.1, 1.0, -2.2), E_AMABLE, 1.45, 0.45); BAJA(pr); poneMirada(pr, mirarMix(mirarA(pr, V3(MAX_Q.x + 0.15, 0.95, -2.2), 0.45), mirarA(pr, W2(MAX_Q, 1.45), 0.45), eio(sg(t, T.o14, T.o14 + 0.25)))); return SPKr(pr, [T.o14, "o14", 0.75]); }
  if (pa === "Q6o") { const pr = parado(OSC_6, t, CAM_6O, WAL_6, 0.64, V3(-0.15, 1.05, -2.3), E_NEUTRA, 1.45, 0.5); BAJA(pr); pr.cejas = { alto: 0.4, ang: 0.1 }; pr.cabeza.asiente += 0.08; return SPKr(pr, [T.o6b, "o6", 0.7]); }
  if (pa === "C") { const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4); BAJA(pr); return SPKr(pr, [T.o17, "o17", 0.6]); }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P1" || pa === "Q4") { const pr = parado(MAX_0, t, CAM_0, AC(CAM_0), 0, W2(WAL_0, 1.2), pa === "Q4" ? E_AMABLE : E_NEUTRA, 1.45, 0.5); CINTURA(pr); poneMirada(pr, mirarA(pr, V3(WAL_0.x + 0.1, 1.1, -2.3), 0.5)); return pr; }
  if (pa === "P2m") { const pr = parado(MAX_2, t, CAM_2M, { x: 0.9, z: -1.6 }, 0.5, V3(0.9, 1.5, -1.6), E_NEUTRA, 1.45, 0.4); pr.cejas = { alto: 0.55, ang: 0.3 }; pr.manoI = [0.2, 0.27, 0.42]; pr.manoD = [-0.2, 0.27, 0.42]; pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1]; pr.disco = 1; return SPKr(pr, [T.m5, "m5", 0.8]); }
  if (pa === "P3") { const pr = parado(MAX_3, t, CAM_3, AC(CAM_3), 0, V3(0.05, 1.2, -2.1), E_NEUTRA, 1.45, 0.5); CINTURA(pr); poneMirada(pr, mirarMix(mirarA(pr, V3(0.1, 1.15, -2.1), 0.4), mirarA(pr, W2(WAL_3, 1.45), 0.55), eio(sg(t, T.w7 - 0.1, T.w7 + 0.15)))); return pr; }
  if (pa === "Q2o") { const pr = parado(MAX_Q, t, CAM_1, OSC_Q, 0.66, V3(MAX_Q.x + 0.15, 0.9, -2.1), E_NEUTRA, 1.45, 0.45); pr.manoD = [-0.19, 0.2, 0.36]; pr.manoI = [0.19, 0.2, 0.36]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; pr.tab = 1; const m = eio(sg(t, T.o14 + 0.05, T.o14 + 0.25)) * (1 - eio(sg(t, T.no - 0.35, T.no - 0.15))), v = Math.max(0, 1 - Math.abs(t - T.no) / 0.22); poneMirada(pr, mirarMix({ cabeza: { giro: 0.05, asiente: 0.3, ladea: 0 }, ojos: { x: 0, y: -0.8 } }, mirarA(pr, W2(OSC_Q, 1.45), 0.45), m)); pr.manoI = lerpV(pr.manoI, [0.1, 0.3, 0.42], eio(v)); pr.dedoI = v > 0.2 ? 1 : 0; return SPKr(pr, [T.m5b, "m5", 0.8]); }
  return null;
}
