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
const XZ = (v) => ({ x: v.x, z: v.z });
const WAL_1 = { x: 0.6, z: 0.5 }, OSC_1 = { x: -0.88, z: -0.5 }, MAX_1 = { x: 0.42, z: -0.72 };   // el cuadro 0
const OSC_Q3 = { x: 0.02, z: 0.1 }, MAX_Q3 = { x: -0.44, z: 0.04 }, CAR_Q3 = { x: -0.42, z: 0.66, g: 0.16 }, OSC_4O = { x: -0.38, z: 0.04 };           // el mismo encuadre, con el atril
const VER_O = { x: 0.35, z: ZF - 0.95 }, VER_W = { x: 1.35, z: ZF - 1.05 }, CARV = { x: 2.3, z: ZF - 3.0, giro: -Math.PI / 2 };   // la vereda
const SIL = { m: 0.5, y: 0.12, z: 0.02 };                                                                              // sentados en la cabina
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
// el golpe de la mano en cada tac: 1 en el golpe y cae
const golpe = (t, t0, lista) => { let k = 0; for (const a of lista) { const u = t - t0 - a; if (u > -0.1 && u < 0.24) k = Math.max(k, u < 0 ? eio(1 + u / 0.1) : 1 - eio(u / 0.24)); } return k; };
// Walter con el termo ABAJO DEL BRAZO IZQUIERDO (el que da a la cámara): el codo lo aprieta contra el costado y la mano lo sostiene de abajo
const T_BRAZO = { p: [0.31, 0.2, 0.17], r: [0.2, 0, -0.1], k: 1.36 };
const BRAZO_T = (pr) => { pr.manoI = [0.4, -0.06, 0.17]; pr.codoI = [1, -0.35, -0.6]; };
function termoEn(per, { p, r, k }) { per.raiz.updateMatrixWorld(true); TERMO.visible = true; TERMO.scale.setScalar(k); TERMO.position.copy(per.cuerpo.localToWorld(V3(...p))); TERMO.quaternion.copy(per.cuerpo.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...r))); TERMO.userData.asa.visible = true; }
const P0 = ["P1", "P1w", "P4b", "P4c", "P4d", "Q3"];   // los planos con el encuadre del cuadro 0
const enCab = (lado, t, y = SIL.y, quien = null) => { const pr = BASE(CX + lado * SIL.m, SIL.z, 0, t); pr.quien = quien; pr.sentado = 1; pr.y = y; pr.inclina = 0; return pr; };
// (r1) un punto del aro del volante (ángulo desde arriba, + = hacia -x), corrido `s` hacia el que maneja: ahí va la muñeca
const aroW = (a, s = 0) => { const an = -a; return VOLANTE.localToWorld(V3(0.2 * Math.sin(an), 0.2 * Math.cos(an), -s)); };
const CO_I = [0.9, -0.7, -0.1], CO_D = [-0.9, -0.7, -0.1];
function maneja(pr, t) { const per = pr.quien; pr.manoI = aCuerpoDe(per, pr, aroW(-0.92, 0.055)); pr.manoD = aCuerpoDe(per, pr, aroW(0.92, 0.055)); pr.codoI = CO_I; pr.codoD = CO_D; return pr; }
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "P1w" || P0.slice(2, 5).includes(pa)) {
    // la oreja en el motor: el cuerpo entero volcado hacia el vano, la cara a la cámara
    const tt = pa[0] === "P" && pa[1] === "4" ? 0 : t, pr = BASE(OSC_1.x, OSC_1.z, 0.42, tt); pr.ladea = -0.5; pr.inclina = 0.12; pr.cabeza = { giro: -0.2, asiente: 0.0, ladea: -0.34 }; cara(pr, E_SERIO);
    pr.ojos.x = pa === "P1" && t > T.w1 + TAC.w1[0] ? 0.75 : pa === "P1w" ? 0.75 : 0.1; pr.ojos.y = pa[1] === "4" ? -0.5 : 0; pr.manoI = [0.34, -0.1, 0.24]; pr.codoI = [0.8, -0.2, -0.6]; pr.manoD = [-0.28, 0.0, 0.1]; pr.codoD = [-1, -0.1, -0.4]; return pr;
  }
  if (pa === "P1o") {
    const pr = parado({ x: OSC_1.x + 0.1, z: OSC_1.z + 0.2 }, t, CAM_1O, WAL_1, 0.6, W2(WAL_1), E_SERIO); pr.cabeza.ladea = -0.08; pr.manoD = [-0.3, 0.44 + 0.07 * golpe(t, T.o2, TAC.o2), 0.34]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o2, "o2", 0.75]); return pr;
  }
  if (pa === "P2") { const pr = maneja(enCab(1, t, SIL.y, oscar), t); cara(pr, E_ESCUCHA); const u = t - T.p2; pr.ojos = { ...pr.ojos, x: u < 0.45 ? 0 : u < 0.95 ? 0.75 : -0.8, y: 0.1 }; return pr; }
  if (pa === "P2o") {
    const pr = maneja(enCab(1, t, SIL.y, oscar), t); cara(pr, E_ESCUCHA); const u = eo(sg(t, T.o5 - 0.12, T.o5)); const k = t < T.w4 ? 0 : t < T.o5 - 0.12 ? 1 : 2;
    pr.cabeza = { giro: -0.05 + 0.05 * u, asiente: lerp(0.06, -0.1, u), ladea: lerp(-0.13, 0, u) }; pr.ojos = { ...pr.ojos, x: k === 0 ? 0.5 : k === 1 ? -0.45 : 0, y: k === 1 ? -0.35 : 0, abiertos: 0.95 + 0.05 * u }; pr.cejas = { alto: lerp(0.1, 1, u), ang: 0, asim: 0.45 * (1 - u) }; if (k === 2) pr.boca = { sonrisa: 0.1, ancho: 0.95, abierta: 0.12 };
    SPK(pr, [T.o5, "o5", 0.95]); return pr;
  }
  if (pa === "P3") {
    const pr = parado(VER_O, t, CAM_3, VER_W, 0.62, W2(VER_W), E_CANSADO); pr.y = 0.12; CINTURA(pr); const u = eio(sg(t, T.p3 + 0.05, T.p3 + 0.35)); pr.manoI = lerpV([0.22, 0.3, 0.3], [0.3, 0.36, 0.46], u); pr.codoI = [0.9, -0.6, -0.1]; SPK(pr, [T.o7, "o7", 0.65]); return pr;
  }
  if (pa === "P4f") {
    const pr = parado(OSC_1F, t, CAM_4F, AC(CAM_4F), 0, VC(CAM_4F), { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.0, ang: 0.4 }, boca: { sonrisa: -0.35, ancho: 0.86 } });
    const u = eio(sg(t, T.p4f + 0.02, T.p4f + 0.22)); pr.giro += 0.35; const mx = mirarMix(mirarA(pr, V3(1.6, 1.3, 0.2), 0.7), mirarA(pr, VC(CAM_4F), 0.6), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; CINTURA(pr); return pr;
  }
  if (pa === "Q2o") {
    const pr = parado(OSC_2, t, CAM_2O, AC(CAM_2O), 0, VC(CAM_2O), { ojos: { abiertos: 0.7, tension: 0, feliz: 0 }, cejas: { alto: 0.3, ang: 0, asim: 0.3 }, boca: { sonrisa: -0.02, ancho: 0.8 } });
    const u = eio(sg(t, T.q2o, T.q2o + 0.5)); pr.inclina = 0.1 + 0.2 * u; pr.cabeza.asiente = 0.06 * u; pr.cabeza.giro = -0.3; pr.ojos = { ...pr.ojos, x: -0.55, y: -0.3, feliz: 0, abiertos: lerp(0.95, 0.66, eio(sg(t, T.q2o + 0.12, T.q2o + 0.3))) }; pr.manoI = [0.27, 0.2, 0.34]; pr.manoD = [-0.27, 0.2, 0.34]; return pr;
  }
  if (pa === "Q3") {
    const pr = parado(OSC_Q3, t, CAM_0, WAL_1, 0.78, W2(WAL_1), E_SERIO); const tab = V3(CAR_Q3.x, 1.1, CAR_Q3.z), u = eio(sg(t, T.play - 0.5, T.play - 0.25)), v = eio(sg(t, T.w13 - 0.05, T.w13 + 0.15));
    const mx = mirarMix(mirarMix(mirarA(pr, W2(WAL_1)), mirarA(pr, tab, 0.6), u), mirarA(pr, W2(WAL_1)), v); pr.cabeza = mx.cabeza; pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.14); pr.ojos = { ...pr.ojos, ...mx.ojos }; CINTURA(pr);
    const d = Math.sin(Math.PI * sg(t, T.play - 0.42, T.play + 0.36)); pr.manoI = lerpV(pr.manoI, aCuerpoDe(oscar, pr, V3(-0.17, 1.04, 0.66)), eio(d)); pr.codoI = lerpV(pr.codoI, [1, -0.4, 0], d); return pr;
  }
  if (pa === "Q3t") {
    // "No. Fue el termo.": a Walter, y la vista baja al termo
    const pr = parado(OSC_T, t, CAM_3T, WAL_T, 0.8, W2(WAL_T), { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.05, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); const u = eio(sg(t, T.miran - 0.12, T.miran + 0.12)); const mx = mirarMix(mirarA(pr, W2(WAL_T), 0.4), mirarA(pr, TERMO_T, 0.5), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; if (u > 0.5) pr.ojos.y = -0.7; CINTURA(pr); SPK(pr, [T.o14, "o14", 0.65]); return pr;
  }
  if (pa === "Q4o") {
    const pr = parado(OSC_4O, t, CAM_4O, AC(CAM_4O), 0, VC(CAM_4O), { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.0, ang: -0.2, asim: 0.2 }, boca: { sonrisa: -0.02, ancho: 0.92 } }); pr.giro += 0.22; const mx = mirarA(pr, V3(-1.1, 1.3, 0.9), 0.5); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; pr.manoI = [0.26, 0.4, 0.26]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; SPK(pr, [T.o16, "o16", 0.65]); return pr;
  }
  if (pa === "Q4e") {
    // "Al elevador.": al lado de la columna, la mano en el botón
    const pr = parado(OSC_E, t, CAM_4E, { x: LX, z: LZ }, 0.55, V3(LX + 0.4, 1.4, LZ + 0.8), E_SERIO); pr.manoD = aCuerpoDe(oscar, pr, V3(COL[1] + 0.06, 1.3, LZ + 0.42)); pr.codoD = [-0.9, -0.5, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o16, "o16", 0.65]); return pr;
  }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4);
    pr.manoD = [-0.36, 0.52, 0.26]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o19, "o19", 0.6]); return pr;
  }
  return null;
}
const aCuerpoDe = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
function poseMaxi(t, pa) {
  if (pa === "P1" || pa === "P1w" || P0.slice(2, 5).includes(pa)) {
    const tt = pa[1] === "4" ? 0 : t, pr = BASE(MAX_1.x, MAX_1.z, -0.3, tt); pr.ladea = 0.55; pr.inclina = 0.05; pr.y = 0.3; pr.cabeza = { giro: 0.2, asiente: 0.0, ladea: 0.32 }; cara(pr, E_ESCUCHA);
    pr.ojos.x = pa === "P1" && t > T.w1 + TAC.w1[0] ? 0.8 : pa === "P1w" ? 0.8 : 0.1; pr.ojos.y = pa[1] === "4" ? -0.4 : 0.1; pr.manoI = [0.36, -0.16, 0.2]; pr.codoI = [0.8, -0.2, -0.6]; pr.manoD = [-0.28, 0.02, 0.1]; pr.codoD = [-1, -0.1, -0.4]; return pr;
  }
  if (pa === "P2") { const pr = BASE(CX, -0.78, 0, t); pr.sentado = 1; pr.y = 0.34; pr.inclina = 0.12; cara(pr, E_ESCUCHA); const u = t - T.p2; pr.ojos = { ...pr.ojos, x: u < 0.6 ? 0.6 : u < 1.1 ? -0.7 : 0.7, y: 0.15 }; pr.manoI = [0.3, 0.2, 0.3]; pr.manoD = [-0.3, 0.2, 0.3]; return pr; }
  if (pa === "Q3") {
    const pr = parado(MAX_Q3, t, CAM_0, WAL_1, 0.72, W2(WAL_1), E_ESCUCHA); pr.y = 0.2; const u = eio(sg(t, T.play - 0.4, T.play - 0.1)), v = eio(sg(t, T.w13, T.w13 + 0.2)); const mx = mirarMix(mirarMix(mirarA(pr, W2(WAL_1)), mirarA(pr, V3(CAR_Q3.x, 1.1, CAR_Q3.z), 0.6), u), mirarA(pr, W2(WAL_1)), v); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; return pr;
  }
  if (pa === "Q3t") {
    const pr = parado(MAX_T, t, CAM_3T, WAL_T, 0.7, W2(WAL_T), E_ESCUCHA); const u = eio(sg(t, T.miran, T.miran + 0.2)); const mx = mirarMix(mirarA(pr, W2(OSC_T), 0.4), mirarA(pr, TERMO_T, 0.22), u); pr.cabeza = mx.cabeza; pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.2); pr.ojos = { ...pr.ojos, ...mx.ojos }; if (u > 0.5) pr.ojos.y = -0.7; return pr;
  }
  if (pa === "Q4") {
    const pr = parado(MAX_4, t, CAM_4, AC(CAM_4), 0, VC(CAM_4), { ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.3, ang: 0, asim: 0.6 }, boca: { sonrisa: 0.35, ancho: 1.0 } }); const u = eio(sg(t, T.m15 - 0.2, T.m15 + 0.05));
    const mx = mirarMix(mirarA(pr, V3(CAR_4.x, 1.0, CAR_4.z + 0.2), 0.5), mirarA(pr, V3(1.5, 1.35, 1.9), 0.45), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; pr.inclina = 0.08;
    const d = sg(t, T.desliza - 0.06, T.desliza + 0.3), s = Math.sin(Math.PI * d); pr.manoD = lerpV([-0.27, 0.12, 0.1], aCuerpoDe(maxi, pr, V3(CAR_4.x + lerp(0.12, -0.16, eio(d)), 1.16, CAR_4.z + 0.05)), Math.pow(s, 0.4)); pr.codoD = [-1, -0.4, 0]; SPK(pr, [T.m15, "m15", 0.7]); return pr;
  }
  return null;
}
function poseWalter(t, pa) {
  if (P0.includes(pa) || pa === "P1w") {
    const congelado = ["P4c", "P4d"].includes(pa) || pa === "P4b", tt = congelado ? 0 : t, cam = CAM_0, a = pa === "Q3" ? OSC_Q3 : { x: -0.5, z: -0.6 };
    const pr = parado({ x: WAL_1.x - 0.07, z: WAL_1.z }, tt, cam, a, 0.8, W2(a, 1.3), congelado ? E_TRIUNFO : E_SERIO, 1.3, 0.26); BRAZO_T(pr);
    const t0 = pa === "P1" ? T.w1 : pa === "P1w" ? T.w3 : pa === "Q3" ? T.w1b : -9, L = pa === "P1w" ? TAC.w3 : TAC.w1, g = golpe(t, t0, L);
    if (pa === "Q3") { const v = eio(sg(t, T.w13 - 0.3, T.w13 - 0.02)); if (v > 0) cara(pr, { ojos: { abiertos: 1, feliz: 0.2 * v }, cejas: { alto: 0.8 * v, ang: 0 }, boca: { sonrisa: 0.75 * v, ancho: 1.05 } }); if (en(t, T.play, T.w13 - 0.05)) cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0, ancho: 0.85 } }); pr.manoD = lerpV([-0.3, 0.42, 0.36], [-0.34, 0.4, 0.36], v); }
    else pr.manoD = [-0.3, 0.42, 0.36];
    pr.manoD[1] -= 0.13 * g; pr.manoD[2] += 0.05 * g; pr.codoD = [-1, -0.8, 0];
    if (congelado) { pr.cabeza.ladea = 0.1; pr.ojos.y = 0.2; pr.boca = { sonrisa: 0.1, abierta: 0.0, ancho: 0.9 }; pr.ojos.x = -0.3; }
    pr.cabeza.asiente += 0.07 * g; SPK(pr, [T.w1, "w1", 0.8], [T.w3, "w3", 0.8], [T.w1b, "w1", 0.8], [T.w13, "w13", 0.8]); return pr;
  }
  if (pa === "P2" || pa === "P2w") {
    const pr = enCab(-1, t); cara(pr, pa === "P2" ? E_ESCUCHA : E_PENA); const u = t - T.p2; pr.ojos = { ...pr.ojos, x: pa === "P2w" ? 0.6 : u < 0.7 ? 0.7 : u < 1.05 ? 0 : -0.7, y: pa === "P2w" ? -0.1 : 0.15 };
    if (pa === "P2w") { pr.cabeza = { giro: 0.16, asiente: 0.1, ladea: 0.05 }; const v = eio(sg(t, T.w6 + CORTE.w6 - 0.1, T.w6 + CORTE.w6 + 0.25)); pr.ojos.y = lerp(0, -0.35, v); pr.cabeza.asiente += 0.06 * v; }
    pr.manoI = [0.05, 0.2, 0.36]; pr.codoI = [1, -0.5, 0]; pr.manoD = [-0.1, 0.34, 0.34]; pr.codoD = [-1, -0.5, 0]; SPK(pr, [T.w6, "w6", 0.75]); return pr;
  }
  if (pa === "P3") { const pr = parado(VER_W, t, CAM_3, VER_O, 0.6, W2(VER_O), { ojos: { abiertos: 0.95 }, cejas: { alto: 0.4, ang: 0.45 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); pr.y = 0.12; BRAZO_T(pr); const u = eio(sg(t, T.p3 + 0.2, T.p3 + 0.45)); pr.manoD = lerpV([-0.29, 0.0, 0.1], [-0.28, 0.3, 0.42], u); pr.codoD = [-0.9, -0.6, -0.1]; return pr; }
  if (pa === "P3w" || pa === "Q1") {
    const pr = maneja(enCab(1, t, SIL.y, walter), t), t0 = pa === "P3w" ? T.w8 : T.w8b, u = eo(sg(t, t0 - 0.12, t0 + 0.06)); cara(pr, u > 0.5 ? E_TRIUNFO : { ojos: { abiertos: 0.95 }, cejas: { alto: 0.2, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } });
    pr.cabeza = { giro: 0, asiente: -0.08 * u, ladea: 0.04 * u }; pr.ojos = { ...pr.ojos, x: u > 0.5 ? 0 : 0.6, y: u > 0.5 ? 0.1 : 0.2 };
    if (pa === "Q1") {   // estira la mano hacia el celular; ella se lo gana y la mano vuelve al volante
      const v = eio(sg(t, T.mano, T.mano + 0.3)) * (1 - eio(sg(t, T.g12 + 0.3, T.g12 + 0.6))); pr.manoD = lerpV(pr.manoD, [-0.42, 0.24, 0.38], v); pr.cabeza.giro = -0.3 * eio(sg(t, T.mano, T.mano + 0.2)) * (1 - eio(sg(t, T.g12 + 0.55, T.g12 + 0.8))); pr.ojos.x = lerp(pr.ojos.x, -0.6, v);
    }
    SPK(pr, [T.w8, "w8", 0.85], [T.w8b, "w8", 0.85]); return pr;
  }
  if (pa === "P4") {
    // baja apurado con el termo: lo trae en la mano y se lo calza abajo del brazo en el mismo gesto
    const u = eio(sg(t, T.p4, T.p4 + 0.5)), pr = parado({ x: lerp(1.9, 1.22, u), z: lerp(-0.75, 0.1, u) }, t, CAM_4, { x: -0.4, z: 0.3 }, 0.72, V3(-0.4, 1.35, 0.3), E_TRIUNFO); pr.paso = 1 - sg(t, T.p4 + 0.3, T.p4 + 0.5); BRAZO_T(pr);
    const v = eio(sg(t, T.w9 + CORTE.w9 - 0.15, T.w9 + CORTE.w9 + 0.1)); pr.manoD = lerpV([-0.3, 0.1, 0.2], [-0.38, 0.72, 0.26], v); pr.codoD = [-1, -0.7, 0]; SPK(pr, [T.w9, "w9", 0.9]); return pr;
  }
  if (pa === "P4e") {
    // le palmea el capó: dos veces, tierno
    const pr = parado(WAL_4E, t, CAM_4E2, AC(CAM_4E2), 0, VC(CAM_4E2), { ojos: { abiertos: 0.85, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.4 }, boca: { sonrisa: 0.35, ancho: 0.98 } }); pr.giro = -0.42; const mx = mirarA(pr, V3(0.2, 0.95, -0.5), 0.45); pr.cabeza = mx.cabeza; pr.cabeza.ladea = 0.1; pr.ojos = { ...pr.ojos, ...mx.ojos }; BRAZO_T(pr);
    const h = palmadas(t, T.w10); pr.manoD = aCuerpoDe(walter, pr, PAT_AUTO.clone().add(V3(0.07, 0.075 + 0.16 * h, 0.05))); pr.codoD = [-1, -0.2, 0.1]; SPK(pr, [T.w10, "w10", 0.75]); return pr;
  }
  if (pa === "Q3t") {
    // orgulloso todavía; baja la vista despacio a su propio brazo
    const pr = parado(WAL_T, t, CAM_3T, OSC_T, 0.62, W2(OSC_T), E_FELIZ); BRAZO_T(pr); const u = eio(sg(t, T.miran + 0.34, T.miran + 0.85)); const mx = mirarMix(mirarA(pr, W2(OSC_T), 0.4), { cabeza: { giro: 0.5, asiente: 0.42 }, ojos: { x: 0.5, y: -0.9 } }, u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos };
    const v = eio(sg(t, T.o14, T.o14 + 0.3)); pr.boca = { sonrisa: lerp(0.8, 0.0, v), abierta: 0, ancho: lerp(1.08, 0.82, v) }; pr.cejas = { alto: lerp(0.5, 0.6, v), ang: 0.35 * v }; pr.ojos.feliz = 0.4 * (1 - v); pr.manoD = lerpV([-0.34, 0.4, 0.36], [-0.3, 0.02, 0.1], eio(sg(t, T.o14 + 0.05, T.o14 + 0.5))); pr.codoD = lerpV([-1, -0.8, 0], [-0.6, -0.8, -0.3], v); return pr;
  }
  if (pa === "Q3w") {
    const pr = parado(WAL_T, t, CAM_3W, AC(CAM_3W), 0, VC(CAM_3W), { ojos: { abiertos: 0.85, feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.4 }, boca: { sonrisa: 0.4, ancho: 0.98 } }); pr.giro += -0.12; BRAZO_T(pr); pr.cabeza = { giro: 0.38, asiente: 0.24, ladea: 0.06 }; pr.ojos = { ...pr.ojos, x: 0.45, y: -0.7 };
    const h = palmadas(t, T.w10b); pr.manoD = [0.24 - 0.02 * h, 0.34 + 0.07 * h, 0.27 + 0.12 * h]; pr.codoD = [-0.9, -0.5, 0.5]; SPK(pr, [T.w10b, "w10", 0.75]); return pr;
  }
  return null;
}
// dos palmadas: h = 1 arriba, 0 apoyada
// arriba hasta la primera, sube y vuelve en la segunda
function palmadas(t, t0) { const u = t - t0; if (u < PALM[0]) return 1 - Math.pow(sg(u, PALM[0] - 0.16, PALM[0]), 2); if (u < PALM[1]) { const a = eio(sg(u, PALM[0] + 0.3, PALM[1] - 0.18)); return a * (1 - Math.pow(sg(u, PALM[1] - 0.15, PALM[1]), 2)); } return 0; }
function poseGraciela(t, pa) {
  if (pa !== "Q1") return null;
  const pr = enCab(-1, t); const u = eio(sg(t, T.w8b, T.w8b + 0.25)), v = eio(sg(t, T.mano + 0.02, T.mano + 0.26)), w = eio(sg(t, T.g12 + 0.5, T.g12 + 0.85));
  cara(pr, { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0, asim: 0.2 }, boca: { sonrisa: 0.3, ancho: 1.0 } }); pr.cabeza = { giro: 0.36 * u, asiente: 0.04, ladea: 0 }; pr.ojos = { ...pr.ojos, x: 0.5 * u, y: -0.1 * v };
  // la mano izquierda (la del medio) agarra el celular del tablero y lo levanta
  pr.manoI = lerpV(lerpV([0.16, 0.12, 0.3], [0.3, 0.26, 0.42], v), [0.3, 0.3, 0.38], w); pr.codoI = [0.9, -0.7, 0]; pr.manoD = [-0.16, 0.12, 0.3]; pr.codoD = CO_D; SPK(pr, [T.g12, "g12", 0.8]); return pr;
}
