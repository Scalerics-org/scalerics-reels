
// ================= EL MUNDO: dónde está cada uno =================
const CAR_Y = 1.5, H_ELEV = CAR_Y + 0.085;                // el auto arriba: la panza a 1,78 (Óscar entra parado debajo)
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true }); scene.add(autoW);
const CARTER = V3(0.0, 0.22, 0.78), TAPON = V3(0.1, 0.165, 0.78);   // el cárter y el tapón (espacio del auto)
{ autoW.add(caja(0.5, 0.1, 0.42, M.chasis, CARTER.x, CARTER.y, CARTER.z, 0.02)); autoW.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 10), M.acero, TAPON.x, TAPON.y - 0.01, TAPON.z)); autoW.add(caja(0.08, 0.1, 0.1, M.chasis, -0.32, 0.28, 0.95, 0.01)); sombras(autoW); }
const DREN = () => { autoW.updateMatrixWorld(true); return autoW.localToWorld(TAPON.clone()); };
const BALDE_P = V3(LX + 0.1, 0, LZ + 0.78);
const OSC_U = { x: LX + 0.5, z: LZ + 1.38 };              // Óscar debajo del auto (adelante, al lado del balde)
const WAL_S = { x: SILLA_P.x + 0.02, z: SILLA_P.z + 0.03, giro: SILLA_P.giro };   // Walter sentado
const MAX_E = { x: RFX + 0.55, z: HUECO.pos.z + 0.05 };   // Maxi en la estantería
const OSC_O = { x: -4.25, z: -0.55 };                     // Óscar en el remate (la pared de cajas atrás)
const WAL_W = { x: -3.3, z: 0.25 };                       // Walter de pie, con la llave (P5w, Q4)
const MAX_P5 = { x: -2.2, z: -1.0 };                      // Maxi al volver (P5w: detrás, con el casco)
const OSC_C = { x: BANCO.x + 0.1, z: BANCO.z + 0.72 };    // C: Óscar a cámara delante del banco
const CAS_P = { x: CASCO_PARED.x - 0.2, z: CASCO_PARED.z + 0.62 };   // Maxi en el gancho del casco
// la moto: estacionada adentro al lado del portón (parte 1) y en la vereda (parte 2)
const MOTO_IN = { x: PORTON.x1 - 0.55, z: ZF + 1.5, ry: Math.PI / 2 };   // mirando a -z (hacia el portón)
const MOTO_OUT = { x: PORTON.x1 + 0.6, z: ZF - 1.0, ry: Math.PI };
// ================= CÁMARA =================
const _m = new THREE.Vector3();
let planoActual = "P1";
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
// [px, py, pz, mx, my, mz, fov]
const CAM_P1a = [0.95, 0.62, 3.3, -2.25, 1.5, -2.1, 52], CAM_P1b = [0.35, 0.82, 2.25, -2.2, 1.35, -1.6, 46];
const CAM_P2a = [-3.75, 1.28, -0.35, -5.75, 1.18, -1.65, 44], CAM_P2b = [-3.9, 1.26, -0.5, -5.75, 1.2, -1.6, 42];
const CAM_P2O = [-3.85, 1.15, -0.55, -2.3, 1.35, -1.45, 44];
const CAM_P2Ka = [-4.35, 1.35, 0.55, -5.9, 1.22, -1.15, 42], CAM_P2Kb = [-4.45, 1.35, 0.25, -5.9, 1.22, -0.55, 42];
const CAM_P3a = [-2.25, 1.05, -1.25, -2.62, 0.18, -1.95, 40], CAM_P3b = [-2.3, 0.95, -1.35, -2.63, 0.2, -1.96, 38];
const CAM_P3M = [2.55, 1.3, -2.55, 3.85, 1.35, -4.4, 46];
const CAM_P4A = [-0.6, 1.05, 0.9, 1.45, 0.95, -5.6, 50];
const CAM_P4Ba = [2.55, 1.25, -0.1, -0.6, 2.0, -4.4, 50], CAM_P4Bb = [2.15, 1.35, -0.75, -0.75, 2.15, -4.5, 46];
const CAM_P4C = [-1.45, 1.05, 0.65, 1.4, 1.15, -4.8, 50];
const CAM_P5a = [-0.9, 1.2, 1.4, 1.2, 1.15, -4.0, 50], CAM_P5b = [-0.85, 1.2, 1.2, 0.8, 1.15, -3.0, 48];
const CAM_P5W = [-1.6, 1.25, 2.55, -4.3, 1.2, -0.9, 46];
const CAM_P5O = [-3.05, 1.33, 0.35, -4.25, 1.38, -0.55, 38];
const CAM_P6a = [-3.4, 1.3, 0.6, -5.4, 1.2, -1.1, 46], CAM_P6b = [-3.5, 1.3, 0.45, -5.6, 1.25, -1.35, 44];
const CAM_P6M = [-3.95, 1.25, -0.4, -5.2, 1.15, -1.1, 42];
const CAM_Q3C = [2.4, 1.3, -2.2, 4.0, 1.25, -5.6, 48];
const CAM_C = [BANCO.x + 0.15, 1.15, BANCO.z + 4.0, BANCO.x + 0.15, 1.08, BANCO.z + 0.6, 44];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1a], [T.o2, ...CAM_P1a], [T.p2, ...CAM_P1b]]],
  ["P2", T.p2, [[T.p2, ...CAM_P2a], [T.p2o, ...CAM_P2b]]],
  ["P2o", T.p2o, [[T.p2o, ...CAM_P2O], [T.p2k, ...L(CAM_P2O, [-3.75, 1.15, -0.65, -2.3, 1.35, -1.45, 42], 1)]]],
  ["P2k", T.p2k, [[T.p2k, ...CAM_P2Ka], [T.p3, ...CAM_P2Kb]]],
  ["P3", T.p3, [[T.p3, ...CAM_P3a], [T.p3m, ...CAM_P3b]]],
  ["P3m", T.p3m, [[T.p3m, ...CAM_P3M], [T.p4a, ...L(CAM_P3M, [2.65, 1.3, -2.75, 3.85, 1.4, -4.4, 44], 1)]]],
  ["P4a", T.p4a, [[T.p4a, ...CAM_P4A], [T.p4b, ...L(CAM_P4A, [-0.5, 1.0, 0.6, 1.45, 0.95, -5.6, 50], 1)]]],
  ["P4b", T.p4b, [[T.p4b, ...CAM_P4Ba], [T.p4c, ...CAM_P4Bb]]],
  ["P4c", T.p4c, [[T.p4c, ...CAM_P4C], [T.p5, ...L(CAM_P4C, [-1.35, 1.05, 0.45, 1.4, 1.15, -4.8, 48], 1)]]],
  ["P5", T.p5, [[T.p5, ...CAM_P5a], [T.p5w, ...CAM_P5b]]],
  ["P5w", T.p5w, [[T.p5w, ...CAM_P5W], [T.p5o, ...L(CAM_P5W, [-1.75, 1.25, 2.4, -4.3, 1.2, -0.9, 45], 1)]]],
  ["P5o", T.p5o, [[T.p5o, ...CAM_P5O], [T.p6, ...L(CAM_P5O, [-3.12, 1.33, 0.25, -4.25, 1.38, -0.55, 37], 1)]]],
  ["P6", T.p6, [[T.p6, ...CAM_P6a], [T.p6m, ...CAM_P6b]]],
  ["P6m", T.p6m, [[T.p6m, ...CAM_P6M], [P1, ...L(CAM_P6M, [-4.05, 1.25, -0.55, -5.2, 1.15, -1.1, 41], 1)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_P1a], [T.o2b, ...CAM_P1a], [T.q1m, ...CAM_P1b]]],
  ["Q1m", T.q1m, [[T.q1m, ...CAM_P2a], [T.q1i, ...CAM_P2b]]],
  ["Q1i", T.q1i, null],     // la tablet del banco: la orden del turno (zambullida)
  ["Q2", T.q2, null],       // la tablet de mano: el stock
  ["Q2o", T.q2o, null],     // el dedo de Óscar: "Enviar"
  ["Q3", T.q3, null],       // la tablet del banco: los turnos de mañana
  ["Q3c", T.q3c, [[T.q3c, ...CAM_Q3C], [T.q4, ...L(CAM_Q3C, [2.6, 1.3, -2.6, 4.1, 1.2, -5.8, 46], 1)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_P5W], [T.q4o, ...L(CAM_P5W, [-1.75, 1.25, 2.4, -4.3, 1.2, -0.9, 45], 1)]]],
  ["Q4o", T.q4o, [[T.q4o, ...CAM_P5O], [T.q5, ...L(CAM_P5O, [-3.12, 1.33, 0.25, -4.25, 1.38, -0.55, 37], 1)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_P6a], [T.q5t, ...CAM_P6b]]],
  ["Q5t", T.q5t, null],     // la tablet a cámara: el panel de repuestos
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...L(CAM_C, [BANCO.x + 0.15, 1.15, BANCO.z + 3.85, BANCO.x + 0.15, 1.08, BANCO.z + 0.6, 44], 1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const INSERTOS = ["P3", "Q1i", "Q2", "Q2o", "Q3", "Q5t"];
