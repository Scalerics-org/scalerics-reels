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
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const nico = mkP({ ...ELENCO.empleado, camisa: MARCA.g, mangas: "cortas", cuello: null, cuelloBotones: false, pantalon: MARCA.navy2, mejillasBajas: true, nucaSuave: true });
const ruso = mkP({ ...ELENCO.ruso, mejillasBajas: true, chalecoHombro: true });
const ruben = mkP(ELENCO.ruben);
const hector = mkP({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: 0xefeee5, cuello: 0xd9d7c9, cierre: 0xb4b2a3, abierta: true } });
const lucia = mkP({ ...ELENCO.jimena, nombre: "Lucía", peinado: "rodete", rodeteAtras: 0.42, pelo: 0x5a3a26, cejasColor: 0x4a3222, camisa: MARCA.navy3, mangas: "cortas", cuello: null, cuelloBotones: false, delantal: null, chaleco: { color: MARCA.cr, botones: MARCA.navy3 }, pantalon: MARCA.navy2, mejillasBajas: true, delineadoCorto: true, chalecoHombro: true });
const TODOS = [ruben, nico, ruso, hector, lucia];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// las dos franjas reflectivas crema del chaleco del Ruso (aros que siguen el torso, abiertos adelante)
{
  const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15 }), P = ELENCO.ruso.panza;
  // (r2) las franjas siguen la cáscara del chaleco (mismo torno, misma abertura adelante): ya no sobresalen como púas
  for (const [y, r] of [[0.14, 0.235 * P], [0.3, 0.2357]]) { const rr = r * 1.07 + 0.013; const f = mesh(new THREE.LatheGeometry([new THREE.Vector2(rr, y - 0.024), new THREE.Vector2(rr, y + 0.024)], 36, 0.34, Math.PI * 2 - 0.68), fm, 0, 0, 0); f.scale.z = 0.86; f.material.side = THREE.DoubleSide; ruso.cuerpo.add(f); }
}
// el pelo de Rubén: la herradura de bolitas canosas (de dist-comisiones, vía dist-descuento)
{
  const corona = ruben.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3);
  if (corona) {
    corona.visible = false; const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
    const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); ruben.cabeza.add(m); } };
    fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  }
}
const PALMAS = {}; for (const [k, per] of [["n", nico], ["r", ruben], ["u", ruso], ["h", hector], ["l", lucia]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPKr = (pr, ...ks) => { for (const [t0, k, f = 0.75] of ks) bocaVoz(pr, pr.t, t0, ENV[k], f); return pr; };
const AC = (c) => ({ x: c[0], z: c[2] }), VC = (c) => V3(c[0], c[1], c[2]);
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.4) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = { ...pr.cabeza, ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, lim = 0.34) { const pr = BASE(pos.x, pos.z, 0, t); pr.y = pos.y ?? 0; pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); ponMira(pr, mirarA(pr, m, lim)); return cara(pr, extra); }
const E_NEUTRA = { cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_AMABLE = { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_ALARMA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.5 }, boca: { sonrisa: -0.25, ancho: 0.88 } };
const E_TRIUNFO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.85, ang: 0.0 }, boca: { sonrisa: 0.95, ancho: 1.15 } };
const E_PENA = { ojos: { abiertos: 0.82, feliz: 0 }, cejas: { alto: 0.4, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.85 } };
const E_SECO = { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.0, ang: -0.05, asim: 0.35 }, boca: { sonrisa: -0.18, ancho: 0.88 } };
const E_PICADO = { ojos: { abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.1, ang: -0.5, asim: 0.4 }, boca: { sonrisa: 0.4, ancho: 1 } };
const E_HELADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.8 } };
const E_CULPA = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.55, ang: 0.65 }, boca: { sonrisa: -0.25, ancho: 0.72 } };
const parpado = (pr, t, ...ts) => { for (const q of ts) { const u = Math.abs(t - q); if (u < 0.09) pr.ojos.abiertos *= u / 0.09; } return pr; };
const LADO = (pr) => { pr.manoI = [0.29, -0.04, 0.07]; pr.manoD = [-0.29, -0.04, 0.07]; return pr; };
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// la mano de un personaje en un punto del mundo (la pose tiene que estar puesta)
const manoEn = (per, pr, cual, w) => { per.poner({ ...pr }); pr["mano" + cual] = aCuerpo(per, w); return pr; };
// el celular al oído (lado 1 = I, -1 = D): pegado a la cabeza; la mano, detrás
const _q = new THREE.Quaternion();
function alOido(per, cel, lado, sube = 0.17, z = 0.03, gira = -0.08) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.345, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.02)));
}
const E_FIRME = { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_INDIGNADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.2, ang: -0.55 }, boca: { sonrisa: -0.4, ancho: 0.9 } };
const E_PERITO = { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.15, ang: -0.1, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } };
const E_CAE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.8 } };
const E_RENDIDO = { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.3, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.88 } };
// ================= DÓNDE ESTÁ CADA UNO =================
const RUB = { x: 0, z: -2.72 }, NIC = { x: -0.73, z: -2.55 }, RUS = { x: 0.72, z: -2.55 };        // el encuadre madre (P1, P3, P6, Q3, Q5) y el del martes (P4, Q1)
const CX0 = CX, LUC = { x: CX0 - 0.47, y: VER, z: -1.45 }, HEC = { x: CX0 + 0.52, y: VER, z: -2.35 }, PAL_S = { x: CX0 + 0.38, z: -1.72 }, HEC_F = { x: CX0, y: VER, z: -1.7 };
const RUB_C = { x: 0, z: -2.3 };
const REM_P = V3(0.02, 1.06, -2.04);                                                              // el remito en las manos de Rubén, de frente
const APOYA = (pr) => { pr.manoI = [0.27, 0.27, 0.4]; pr.codoI = [1, -0.4, -0.3]; pr.manoD = [-0.27, 0.27, 0.4]; pr.codoD = [-1, -0.4, -0.3]; return pr; };
const cabezaDe = (p, y = 1.5) => V3(p.x, y, p.z);
const CEL_POS = V3(0.4, PAL.y, -1.52);                                                             // el celular en altavoz, parado arriba de las cajas
const nego = (u) => Math.sin(u * Math.PI * 2);
// ================= RUBÉN =================
function poseRuben(t, pa) {
  const cam = camDe(pa);
  if (["P1", "P2r", "P3", "P3n", "P5", "P6", "P6r", "Q3", "Q3r", "Q3h", "Q5", "Q5r"].includes(pa)) {
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_FIRME, 0.5); pr.giro = 0; pr.y = 0.07; LADO(pr);   // un poco más alto (los pies no se ven): la boca queda libre arriba del remito
   
    const CELU_ = mirarA(pr, CEL_POS, 0.5), HOJA = { cabeza: { giro: 0.02, asiente: 0.3, ladea: 0 }, ojos: { x: 0, y: -0.75 } }, aN = mirarA(pr, W2(NIC, 1.4), 0.75), aU = mirarA(pr, W2(RUS, 1.4), 0.75), CC = { cabeza: { giro: 0, asiente: 0.04, ladea: 0 }, ojos: { x: 0, y: 0 } };
    if (pa === "P1") { const v = eio(sg(t, T.r2 - 0.25, T.r2 + 0.02)), w = eio(sg(t, T.h3 + 0.12, T.h3 + 0.42)); ponMira(pr, mirarMix(mirarMix(CELU_, CELU_, v), HOJA, w)); cara(pr, w > 0.5 ? { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.95 } } : { ...E_FIRME, ojos: { ...pr.ojos, abiertos: 0.95 } }); pr.papel = lerp(0.0, 1, v); return SPKr(pr, [T.r2, "r2", 0.75]); }
    if (pa === "P2r") { const v = eio(sg(t, T.r6 + 0.2, T.r6 + 0.45)); ponMira(pr, mirarMix({ ...HOJA, cabeza: { ...HOJA.cabeza, asiente: 0.16 } }, CC, v)); cara(pr, { ...E_INDIGNADO, ojos: { ...pr.ojos, abiertos: 1, feliz: 0 } }); pr.papel = 1; return SPKr(pr, [T.r6, "r6", 0.8]); }
    if (pa === "P3") { ponMira(pr, HOJA); pr.cabeza.asiente = 0.2; cara(pr, { ...E_PERITO, ojos: { ...pr.ojos, abiertos: 0.85 } }); pr.papel = 1; return SPKr(pr, [T.r8, "r8", 0.8]); }
    if (pa === "P3n") { const v = eio(sg(t, T.n9 + 0.5, T.n9 + 0.85)); pr.papel = 1; ponMira(pr, mirarMix({ cabeza: { giro: -0.12, asiente: 0.2, ladea: 0 }, ojos: { x: -0.35, y: -0.75 } }, mirarA(pr, W2(NIC, 1.5), 0.6), v)); cara(pr, v > 0.4 ? { ...E_HELADO, ojos: { ...pr.ojos, abiertos: 1 } } : { ...E_PERITO, ojos: { ...pr.ojos } }); return pr; }
    if (pa === "P5") { const v = eio(sg(t, T.p5 + 0.02, T.p5 + 0.24)); ponMira(pr, mirarMix(CC, aU, v)); cara(pr, { ...E_CAE, ojos: { ...pr.ojos, abiertos: 1 } }); const w = eio(sg(t, T.u12 + 0.5, T.u12 + 0.8)); if (w > 0) ponMira(pr, mirarMix(aU, { cabeza: { giro: 0, asiente: 0.42, ladea: 0 }, ojos: { x: 0, y: -0.9 } }, w)); LADO(pr); if (t > T.cae - 0.1) { const e = eio(sg(t, T.cae - 0.1, T.cae + 0.14)); pr.manoD = lerpV([-0.12, 0.16, 0.55], [-0.36, 0.3, 0.38], e); pr.codoD = [-1, -0.5, -0.1]; pr.mate = 1; } return SPKr(parpado(pr, t, T.r11 + LEN.r11 + 0.25), [T.r11, "r11", 0.65]); }
    if (pa === "P6") { ponMira(pr, CELU_); cara(pr, { ...E_CAE, ojos: { ...pr.ojos, abiertos: 1 } }); pr.manoD = [-0.36, 0.3, 0.38]; pr.codoD = [-1, -0.5, -0.1]; pr.mate = 1; return pr; }
    if (pa === "P6r") { const v = eio(sg(t, T.r14 - 0.15, T.r14 + 0.12)); ponMira(pr, mirarMix({ cabeza: { giro: 0.1, asiente: 0.24, ladea: 0 }, ojos: { x: 0.1, y: -0.6 } }, { cabeza: { giro: 0, asiente: 0.08, ladea: 0.04 }, ojos: { x: 0, y: 0 } }, v)); cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: lerp(0.9, 0.66, v) } }); return SPKr(parpado(pr, t, T.r14 - 0.2), [T.r14, "r14", 0.65]); }
    if (pa === "Q3") { ponMira(pr, CELU_); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 } }); const v = eio(sg(t, T.h1b + LEN.h1 - 0.45, T.h1b + LEN.h1 - 0.1)); pr.manoI = lerpV([0.27, 0.27, 0.4], [0.3, 0.33, 0.56], v); pr.codoI = [1, -0.5, -0.2]; pr.dedoI = v; if (v > 0) ponMira(pr, mirarMix(CELU_, { cabeza: { giro: 0.12, asiente: 0.28, ladea: 0 }, ojos: { x: 0.2, y: -0.7 } }, v)); return pr; }
    if (pa === "Q3r") { const v = eio(sg(t, T.n18 - 0.05, T.n18 + 0.2)), L = { cabeza: { giro: 0.05, asiente: 0.24, ladea: 0 }, ojos: { x: 0.1, y: -0.65 } }; ponMira(pr, mirarMix(L, L, v)); cara(pr, v < 0.5 ? { ...E_PERITO, ojos: { ...pr.ojos, abiertos: 0.9 } } : { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.25 } }); pr.cejas = v < 0.5 ? { alto: 0.35, ang: -0.1, asim: 0.4 } : { alto: 0.5, ang: 0.05 }; pr.manoI = [0.02, 0.31, 0.46]; pr.codoI = [1, -0.5, -0.2]; pr.cel = 2; return SPKr(pr, [T.r6b, "r6", 0.8]); }
    if (pa === "Q3h") { ponMira(pr, CC); cara(pr, { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 } }); const v = eio(sg(t, T.h20 + LEN.h20 - 0.2, T.h20 + LEN.h20 + 0.15)); pr.boca.sonrisa = lerp(0.45, 0.95, v); pr.manoI = [0.2, 0.36, 0.42]; pr.codoI = [1, -0.5, -0.2]; pr.cel = 3; return parpado(pr, t, T.q3h + 0.5); }
    if (pa === "Q5") { ponMira(pr, mirarMix(CELU_, mirarA(pr, V3(0.1, 1.0, -1.8), 0.5), 1)); cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.9 } }); APOYA(pr); return SPKr(pr, [T.r8b, "r8", 0.8]); }
    if (pa === "Q5r") { const v = eio(sg(t, T.r21 + 0.25, T.r21 + 0.5)); ponMira(pr, mirarMix({ cabeza: { giro: 0, asiente: 0.26, ladea: 0 }, ojos: { x: 0, y: -0.8 } }, { cabeza: { giro: -0.35, asiente: 0.02, ladea: 0.03 }, ojos: { x: -0.4, y: 0 } }, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: lerp(0.15, 0.8, v), ang: 0, asim: 0.3 }, boca: { sonrisa: -0.1, ancho: 0.9 } }); pr.hojaV = 1; pr.manoI = [0.2, 0.3, 0.44]; pr.codoI = [1, -0.5, -0.2]; pr.manoD = [-0.2, 0.3, 0.44]; pr.codoD = [-1, -0.5, -0.2]; return SPKr(pr, [T.r21, "r21", 0.75]); }
  }
  if (["P4", "P4c", "Q1"].includes(pa)) {   // el martes a las 7: al teléfono, mirando para otro lado
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_NEUTRA, 0.4); pr.giro = -0.12; LADO(pr); pr.cabeza = { giro: -0.28, asiente: -0.02, ladea: -0.06 }; pr.ojos = { ...pr.ojos, x: -0.45, y: 0.15, abiertos: 0.92 }; pr.oreja = 1; pr.manoI = [0.24, 0.27, 0.42]; pr.codoI = [1, -0.5, -0.2];
    const hab = 0.12 + 0.16 * Math.max(0, Math.sin(t * 11)) * (Math.sin(t * 2.3) > -0.3 ? 1 : 0);
    if (pa === "P4") { pr.boca.abierta = t < T.u10 ? hab : 0; if (t > T.r8p - 0.1) { const v = eio(sg(t, T.r8p, T.r8p + 0.3)); pr.manoI = lerpV(pr.manoI, [0.12, 0.2, 0.5], v); } return SPKr(pr, [T.r8p, "r8", 0.8]); }
    if (pa === "P4c") { pr.boca.abierta = hab; return pr; }
    const v = eio(sg(t, T.r16 - 0.3, T.r16 - 0.02)), d = eio(sg(t, T.u10b + LEN.u10 - 0.2, T.u10b + LEN.u10 + 0.05)); pr.manoI = lerpV(lerpV([0.24, 0.27, 0.42], [0.2, 0.5, 0.46], d), [0.24, 0.27, 0.42], v); pr.dedoI = d * (1 - v); ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mirarA(pr, W2(RUS, 1.45), 0.7), v)); if (v > 0.4) cara(pr, { ...E_FIRME, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } }); return SPKr(pr, [T.r16, "r16", 0.75]);
  }
  if (pa === "C") { const pr = parado(RUB_C, t, cam, AC(cam), 0, VC(cam), { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); LADO(pr); return SPKr(parpado(pr, t, T.r23 + 1.7), [T.r23, "r23", 0.65]); }
  return null;
}
// ================= NICO =================
function poseNico(t, pa) {
  const cam = camDe(pa); if (!["P1", "P3", "P3n", "P5", "P6", "Q3", "Q3r", "Q5", "Q5n"].includes(pa)) return null;
  const pr = parado(NIC, t, cam, RUB, ["P3n", "Q3r"].includes(pa) ? 0.86 : 0.66, W2(RUB, 1.45), E_AMABLE, 0.5); APOYA(pr); pr.manoD = [-0.29, -0.04, 0.07]; pr.codoD = null; const mR = mirarA(pr, W2(RUB, 1.5), 0.7), mC = mirarA(pr, CEL_POS, 0.6), mH = mirarA(pr, REM_P, 0.7), mA = mirarA(pr, V3(-0.1, 0.95, -1.9), 0.6);
  if (pa === "P1") { ponMira(pr, mirarMix(mC, mH, eio(sg(t, T.h3 + 0.2, T.h3 + 0.5)))); return cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.95 } }); }
  if (pa === "P3") { const v = eio(sg(t, T.p3 - 0.1, T.p3 + 0.35)); ponMira(pr, mirarMix(mA, mR, eio(sg(t, T.n7 + 0.1, T.n7 + 0.4)))); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } }); pr.manoI = lerpV([0.1, 0.3, 0.4], [0.3, 0.28, 0.5], v); pr.pone = v; return SPKr(pr, [T.n7, "n7", 0.8]); }
  if (pa === "P3n") { const v = eio(sg(t, T.n9 - 0.15, T.n9 + 0.15)); ponMira(pr, mirarMix({ cabeza: { giro: 0.2, asiente: 0.36, ladea: 0 }, ojos: { x: 0.2, y: -0.85 } }, mR, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.45 }, boca: { sonrisa: -0.05, ancho: 0.9 } }); pr.sostiene = 1; return SPKr(pr, [T.n9, "n9", 0.8]); }
  if (pa === "P5") { ponMira(pr, mirarA(pr, W2(RUS, 1.4), 0.6)); return cara(pr, { ...E_CULPA, ojos: { ...pr.ojos, abiertos: 1 } }); }
  if (pa === "P6") { ponMira(pr, mC); return cara(pr, { ...E_CULPA, ojos: { ...pr.ojos, abiertos: 1 } }); }
  if (pa === "Q3") { ponMira(pr, mC); return cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 } }); }
  if (pa === "Q3r") { const v = eio(sg(t, T.n18 - 0.2, T.n18 + 0.05)), w = eio(sg(t, T.n18 + CORTE.n18 - 0.1, T.n18 + CORTE.n18 + 0.15)); ponMira(pr, mirarMix({ cabeza: { giro: 0.35, asiente: 0.2, ladea: 0 }, ojos: { x: 0.5, y: -0.5 } }, mR, eio(sg(t, T.n18 + LEN.n18 - 0.2, T.n18 + LEN.n18 + 0.05)))); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.1 } }); pr.manoI = lerpV([0.27, 0.27, 0.4], [0.36, 0.42 - 0.06 * w, 0.4], v); pr.codoI = [0.8, -0.7, -0.2]; pr.apunta = v; return SPKr(pr, [T.n18, "n18", 0.8]); }
  if (pa === "Q5") { ponMira(pr, mR); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } }); pr.manoI = [0.3, 0.28, 0.5]; return SPKr(pr, [T.n7b, "n7", 0.8]); }
  if (pa === "Q5n") { const v = eio(sg(t, T.n22 - 0.2, T.n22 + 0.05)); pr.giro = 0.22; pr.manoI = [0.29, -0.04, 0.07]; pr.codoI = null; ponMira(pr, mirarA(pr, W2(RUB, 1.5), 0.34)); pr.ojos.x = 0.12; cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: lerp(-0.35, 0.02, v), ang: 0.1 }, boca: { sonrisa: -0.05, ancho: 0.82 } }); return SPKr(parpado(pr, t, T.q5n + 0.2), [T.n22, "n22", 0.85]); }
  return null;
}
// ================= EL RUSO =================
function poseRuso(t, pa) {
  const cam = camDe(pa); if (!["P1", "P3", "P4", "P4c", "P5", "P6", "Q1", "Q3", "Q5", "Q1z"].includes(pa)) return null;
  const pr = parado(RUS, t, cam, RUB, ["P4", "Q1", "P5", "Q5"].includes(pa) ? 0.84 : 0.66, W2(RUB, 1.45), E_NEUTRA, 0.5); APOYA(pr); pr.manoI = [0.29, -0.04, 0.07]; pr.codoI = null; const mR = mirarA(pr, W2(RUB, 1.5), 0.7), mC = mirarA(pr, CEL_POS, 0.6), mH = mirarA(pr, REM_P, 0.7);
  if (pa === "P1") { ponMira(pr, mirarMix(mC, mH, eio(sg(t, T.h3 + 0.26, T.h3 + 0.56)))); return pr; }
  if (pa === "P3") { ponMira(pr, mH); return cara(pr, { ...E_PERITO, ojos: { ...pr.ojos, abiertos: 0.85 } }); }
  if (pa === "P4") { ponMira(pr, mR); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.1 } }); const v = eio(sg(t, T.u10 + 0.1, T.u10 + 0.6)); pr.manoD = lerpV([-0.2, 0.34, 0.42], [-0.44, 0.27, 0.46], v); pr.codoD = [-0.7, -0.7, -0.2]; pr.fajo = v; return SPKr(pr, [T.u10, "u10", 0.8]); }
  if (pa === "P4c") { const v = sg(t, T.p4c - 0.1, T.p4c + 0.95), e = v * v * 0.6 + v * 0.4; pr.giro = lerp(1.0, 1.35, sg(t, T.p4c, T.p4c + 0.3)); pr.x = RUS.x + 0.13 + 0.22 * e; pr.z = RUS.z - 0.2 * e; pr.paso = 1; pr.pasoVel = 10; ponMira(pr, { cabeza: { giro: -0.75, asiente: 0.0, ladea: 0 }, ojos: { x: -0.3, y: 0 } }); cara(pr, E_AMABLE); pr.manoD = [-0.12, 0.34, 0.4]; pr.codoD = [-1, -0.5, -0.2]; pr.carp = 1; return pr; }
  if (pa === "P5") { const g = sg(t, T.u12 - 0.42, T.u12 - 0.02), n = eio(sg(g, 0, 0.6)), v = eio(sg(t, T.u12 + 0.05, T.u12 + 0.3)), aC = mirarA(pr, V3(0.05, 0.9, -1.6), 0.6); ponMira(pr, mirarMix(mR, aC, n * (1 - 0.7 * v))); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.05 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.95 } }); return SPKr(pr, [T.u12, "u12", 0.8]); }
  if (pa === "P6") { ponMira(pr, mC); return cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.95 } }); }
  if (pa === "Q1") { ponMira(pr, mR); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.15 } }); const v = eio(sg(t, T.u10b + 0.05, T.u10b + 0.45)), w = eio(sg(t, T.r16 + LEN.r16 - 0.25, T.r16 + LEN.r16 + 0.02)); pr.manoD = lerpV(lerpV([-0.24, 0.38, 0.44], [-0.36, 0.36, 0.5], v), [-0.22, 0.38, 0.44], w); pr.codoD = [-0.7, -0.8, -0.2]; pr.cel = 1; if (w > 0) { pr.cabeza.asiente = lerp(pr.cabeza.asiente, 0.25, w); pr.ojos.y = lerp(pr.ojos.y, -0.6, w); } return SPKr(pr, [T.u10b, "u10", 0.8]); }
  if (pa === "Q1z") { const z = zorraEn(t); pr.x = 0; pr.z = z + 1.5; pr.giro = Math.PI; pr.paso = 1; pr.pasoVel = 11; pr.inclina = 0.2; pr.cabeza = { giro: 0, asiente: 0, ladea: 0 }; pr.manoI = [0.17, 0.42, 0.5]; pr.manoD = [-0.17, 0.42, 0.5]; return pr; }
  if (pa === "Q3" || pa === "Q5") { ponMira(pr, pa === "Q3" ? mC : mR); return cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.15 } }); }
  return null;
}
const zorraEn = (t) => lerp(-3.0, -6.2, Math.pow(sg(t, T.q1z - 0.1, T.q2 + 0.1), 1.25));
// ================= LA VEREDA: Lucía y Héctor =================
function poseLucia(t, pa) {
  if (pa !== "Q2" && pa !== "Q2f") return null; const cam = camDe(pa), pr = parado(LUC, t, cam, AC(cam), 0, VC(cam), E_CONTENTO); LADO(pr); pr.giro += 0.12; pr.manoI = [0.4, 0.33, 0.02]; pr.codoI = [1, -0.2, -0.4]; const v = pa === "Q2f" ? 1 : 0; cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.6, ang: 0.0 }, boca: { sonrisa: 0.7 + 0.2 * v, ancho: 1.05 } }); return parpado(pr, t, T.q2 + 0.3); }
function poseHector(t, pa) {
  if (pa === "Q2" || pa === "Q2f") {   // atrás, de espaldas, al teléfono; en la foto se da vuelta y mira a cámara
    const cam = camDe(pa), aC = giroA(HEC.x, HEC.z, cam[0], cam[2]), v = pa === "Q2" ? 0 : eio(sg(t, T.flash - 0.46, T.flash - 0.04)), pr = BASE(HEC.x, HEC.z, 0, t); pr.y = VER; pr.giro = lerp(aC + 2.55, aC + 0.15, v); LADO(pr); pr.cabeza = { giro: 0, asiente: lerp(0.06, 0.0, v), ladea: 0.05 }; pr.oreja = 1; cara(pr, { ojos: { abiertos: 0.9, feliz: 0, x: 0.1 * v }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.85, abierta: v < 0.3 ? 0.15 + 0.2 * Math.max(0, Math.sin(t * 12)) : 0.35 } }); return pr; }
  if (pa === "Q3h") { const cam = CAM_H, pr = parado(HEC_F, t, cam, AC(cam), 0, VC(cam), E_NEUTRA, 0.4); LADO(pr); const v = eio(sg(t, T.h20 - 0.2, T.h20 + 0.02)); pr.cabeza = { giro: lerp(0.1, 0.02, v), asiente: lerp(0.2, 0.05, v), ladea: 0.06 * v }; pr.ojos = { ...pr.ojos, x: 0.25 * (1 - v), y: lerp(-0.7, 0, v) }; cara(pr, v < 0.5 ? { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.4, ang: 0.0, asim: 0.3 }, boca: { sonrisa: 0.0, ancho: 0.88 } } : { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 } }); pr.manoI = [0.42, 0.47, 0.34]; pr.codoI = [1, -0.6, -0.2]; pr.cel = 1; return SPKr(pr, [T.h20, "h20", 0.8]); }
  return null;
}
