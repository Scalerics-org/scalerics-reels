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
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03, camisa: 0x36568c, cuello: 0x27406b, cuelloBotones: false });   // azul más claro que siempre: contra la pared navy se perdía
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true });   // (r1) las ojeras rosadas y el rubor pisaban el blanco de los ojos al mirar para arriba
const graciela = mkP({ ...ELENCO.clienta, sinPatillas: true });
const TODOS = [oscar, maxi, walter, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (ya-que-estas r1) el cuello y el ruedo de la campera de Walter se cruzaban con la camisa
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
// las manos abiertas (reemplazan el puño donde se ve): D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
PALMAS.wP = crearManoAgarra(ELENCO.walter.piel, false, 0.12, 0.28, 0.2); scene.add(PALMAS.wP);   // la palmada al auto: palma abajo, los dedos caen sobre el borde
// ================= DÓNDE ESTÁ CADA UNO =================
const OSC_0 = { x: -0.425, z: 0.3 }, WAL_0 = { x: 0.425, z: 0.3 }, Y_0 = 0.2;   // Y_0: 20 cm más altos (los pies no se ven): caras grandes debajo del escape y lugar para la burbuja
//           // el encuadre madre, a cada lado del moñito
const OSC_M = { x: -0.95, z: 0.9 }, MAX_M = { x: -0.7, z: 0.9 }, CAR_M = { x: -0.5, z: 1.42, g: 0.0 }, CAR_X = { x: -0.2, z: 1.3, g: -0.12 };                        // los planos medios (P3, Q1m, Q1o)
const CARG = { x: 4.9, z: -2.75, giro: -0.24 }, GRA_4 = { x: 5.72, z: 0.75 };                                          // el beige en el portón; Graciela de pie (Q4)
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
const E_ESCANDALO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.35, ang: -0.5 }, boca: { sonrisa: -0.45, ancho: 0.95 } };
const E_DUDA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.1, asim: 0.35 }, boca: { sonrisa: -0.1, ancho: 0.8 } };
const E_ORGULLO = { ojos: { abiertos: 0.86, feliz: 0.45 }, cejas: { alto: 0.55, ang: 0, asim: 0.4 }, boca: { sonrisa: 0.75, ancho: 1.04 } };
const E_CALMA = { ojos: { abiertos: 0.92, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.35, ancho: 1.0 } };
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
// en el encuadre madre: el cuerpo a la cámara, corrido hacia el centro. arriba = cuánto mira el escape (0 al otro, 1 arriba)
const AL_OTRO = 0.29, ARR = { cabeza: { giro: 0.14, asiente: -0.27, ladea: 0.05 }, ojos: { x: 0.45, y: 0.95 } };
function madre(pos, t, lado, arriba, extra) {   // lado: +1 Óscar (mira hacia +x), -1 Walter
  const pr = BASE(pos.x, pos.z, lado * 0.3, t); pr.y = Y_0 + (lado < 0 ? 0.05 : 0); const o = { cabeza: { giro: lado * AL_OTRO, asiente: 0.0, ladea: 0.02 }, ojos: { x: lado * 0.72, y: 0 } }, a = { cabeza: { giro: lado * ARR.cabeza.giro, asiente: ARR.cabeza.asiente, ladea: -lado * ARR.cabeza.ladea }, ojos: { x: lado * ARR.ojos.x, y: ARR.ojos.y } };
  const m = mirarMix(o, a, arriba); m.cabeza.ladea = lerp(0.02, a.cabeza.ladea, arriba); Object.assign(pr, m); return cara(pr, extra);
}
const REPOSO = (pr) => { pr.manoI = [0.27, -0.06, 0.08]; pr.manoD = [-0.27, -0.06, 0.08]; };
const MADRES = ["P1", "P2o", "P5", "Q1", "Q5"];
function poseOscar(t, pa) {
  if (pa === "P1") { const pr = madre(OSC_0, t, 1, 1 - eio(sg(t, T.o1 + 0.96, T.o1 + 1.2)) + 0.0, E_ESCANDALO); if (t > T.w2 + 0.12) cara(pr, E_DUDA); CINTURA(pr); pr.cabeza.ladea += 0.05 * Math.sin(Math.min(t, 1) * 14) * (1 - sg(t, 0, 1)); SPK(pr, [T.o1, "o1", 0.85]); return pr; }
  if (pa === "P1b") {
    // la pausa: a Walter → al moñito → le cambia la cara: orgullo
    const u = eio(sg(t, T.p1b + 0.3, T.p1b + 0.5)), v = eio(sg(t, T.p1b + 0.56, T.p1b + 0.78)), w = eio(sg(t, T.o3 + 0.55, T.o3 + 0.75)); const pr = madre(OSC_0, t, 1, u * (1 - w), mezE(E_DUDA, E_ORGULLO, v)); CINTURA(pr); SPK(pr, [T.o3, "o3", 0.7]); return pr;
  }
  if (pa === "P2o" || pa === "Q1") { const t0 = pa === "P2o" ? T.o5 : T.o5c, pr = madre(OSC_0, t, 1, 0, E_CALMA); CINTURA(pr); if (pa === "Q1") { pr.manoI = [0.27, -0.06, 0.08]; pr.codoI = null; } SPK(pr, pa === "P2o" ? [T.o5, "o5", 0.75] : [T.o5c, "o5c", 0.75]); return pr; }
  if (pa === "P3o") {
    const pr = parado(OSC_M, t, CAM_3O, AC(CAM_3O), 0, VC(CAM_3O), E_SEGURO); pr.giro += 0.1; pr.cabeza = { giro: -0.02, asiente: 0.0, ladea: -0.04 }; pr.ojos = { ...pr.ojos, x: 0.0, y: 0.05 }; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o8, "o8", 0.75]); return pr;
  }
  if (pa === "P5") { const v = eio(sg(t, T.p5 + 0.1, T.p5 + 0.35)), pr = madre(OSC_0, t, 1, 0.0, E_CALMA); CINTURA(pr); pr.manoI = lerpV(aCuerpoDe(oscar, pr, V3(-0.12, 0.72, 0.62)), aCuerpoDe(oscar, pr, V3(-0.045, 1.32, 0.6)), v); pr.codoI = lerpV([1, -0.1, -0.35], [0.7, -0.8, 0.1], v); SPK(pr, [T.o5b, "o5", 0.75]); return pr; }
  if (pa === "Q1o") {
    const pr = parado(OSC_M, t, CAM_1T, AC(CAM_1T), 0, VC(CAM_1T), E_SEGURO), w = eio(sg(t, T.baja, T.toc - 0.04)); pr.cabeza = { giro: lerp(0, 0.3, w), asiente: lerp(-0.02, 0.2, w), ladea: -0.03 }; pr.ojos = { ...pr.ojos, x: lerp(0, 0.4, w), y: lerp(0.05, -0.6, w) }; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o8b, "o8", 0.75]); return pr;
  }
  if (pa === "Q5") { const u = 1 - eio(sg(t, T.o13 + 1.25, T.o13 + 1.5)), pr = madre(OSC_0, t, 1, u, { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.7, ang: 0, asim: 0.2 }, boca: { sonrisa: 0.45, ancho: 1.0 } }); CINTURA(pr); SPK(pr, [T.o13, "o13", 0.8]); return pr; }
  if (pa === "Q5o") { const v = eio(sg(t, T.q5o + 0.28, T.q5o + 0.55)), pr = madre(OSC_0, t, 1, 0.55 * (1 - eio(sg(t, T.q5o + 0.1, T.q5o + 0.35))), mezE(E_CALMA, { ...E_ORGULLO, ojos: { abiertos: 0.84, feliz: 0.55 }, boca: { sonrisa: 0.6, ancho: 1.0 } }, v)); CINTURA(pr); SPK(pr, [T.o14, "o14", 0.6]); return pr; }
  if (pa === "C") { const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4); pr.y = 0.16; pr.cabeza.asiente = 0.04; pr.ojos.y = 0; CINTURA(pr); SPK(pr, [T.o16, "o16", 0.65]); return pr; }
  return null;
}
const E_SEGURO = { ojos: { abiertos: 0.88, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0, asim: 0.2 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_WAL = { ojos: { abiertos: 0.98, feliz: 0.15 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.3, ancho: 1.0 } };
function poseWalter(t, pa) {
  if (pa === "P1") { const pr = madre(WAL_0, t, -1, 1 - eio(sg(t, T.o1 + 1.15, T.o1 + 1.45)), { ...E_WAL, ojos: { abiertos: 1, feliz: 0.05 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); REPOSO(pr); SPK(pr, [T.w2, "w2", 0.75]); return pr; }
  if (pa === "P2o" || pa === "P5" || pa === "Q1") { const tw = { P2o: T.w6, P5: T.w6b, Q1: T.w6c }[pa], pr = madre(WAL_0, t, -1, 0, E_WAL); REPOSO(pr); const u = eio(sg(t, tw - 0.1, tw + 0.1)); pr.boca.sonrisa = lerp(0.3, 0.6, u); pr.cejas.alto = lerp(0.3, 0.6, u); pr.cabeza.asiente = 0.07 * Math.sin(Math.PI * sg(t, tw + 0.1, tw + 0.7)); SPK(pr, [tw, "w6", 0.8]); return pr; }
  if (pa === "Q5") { const pr = madre(WAL_0, t, -1, 1 - eio(sg(t, T.o13 + 1.5, T.o13 + 1.8)), { ...E_WAL, ojos: { abiertos: 1, feliz: 0.1 } }); REPOSO(pr); SPK(pr, [T.w2b, "w2", 0.75]); return pr; }
  if (pa === "Q5w") { const u = eio(sg(t, T.q5w, T.q5w + 0.3)), pr = madre(WAL_0, t, -1, 1 - u, E_PENA); pr.cabeza.giro = lerp(-0.1, -0.3, u); REPOSO(pr); SPK(pr, [T.w15, "w15", 0.75]); return pr; }
  if (pa === "Q5l") { const u = eio(sg(t, T.q5l + 0.18, T.q5l + 0.42)), pr = parado(WAL_L, t, CAM_L, AC(CAM_L), 0, VC(CAM_L), mezE(E_PENA, { ojos: { abiertos: 1, feliz: 0.4 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1.02 } }, u)); pr.cabeza = { giro: -0.12, asiente: 0.02, ladea: 0.05 * u }; pr.ojos = { ...pr.ojos, x: -0.45, y: -0.25 }; if (u > 0.4) pr.boca.abierta = 0.35 * u; REPOSO(pr); return pr; }
  if (pa === "Q2w") { const u = eio(sg(t, T.w11 + 0.6, T.w11 + 0.8)), pr = parado({ x: KX - 0.05, z: 0 }, t, CAM_K, AC(CAM_K), 0, VC(CAM_K), mezE({ ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.85 } }, { ojos: { abiertos: 0.9, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.4 }, boca: { sonrisa: 0.45, ancho: 1.0 } }, u)); pr.cabeza = { giro: 0.2, asiente: 0.16, ladea: 0.03 }; pr.ojos = { ...pr.ojos, x: 0.5, y: -0.55 }; pr.manoI = [0.3, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.27, -0.06, 0.08]; SPK(pr, [T.w11, "w11", 0.75]); return pr; }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P3") { const pr = parado(MAX_M, t, CAM_3, AC(CAM_3), 0, VC(CAM_3), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.1, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.92 } }); const u = eio(sg(t, T.m7 + 0.12, T.m7 + 0.35)); pr.cabeza = { giro: lerp(0.18, 0.32, u), asiente: lerp(0.22, 0.0, u), ladea: 0.04 }; pr.ojos = { ...pr.ojos, x: lerp(0.3, 0.6, u), y: lerp(-0.8, 0.05, u) }; pr.manoI = [0.2, 0.17, 0.38]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.2, 0.17, 0.38]; pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.m7, "m7", 0.75]); return pr; }
  if (pa === "Q1m") { const pr = parado(MAX_M, t, CAM_3, AC(CAM_3), 0, VC(CAM_3), { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.5, ang: 0.05, asim: 0.4 }, boca: { sonrisa: 0.1, ancho: 0.95 } }); const u = eio(sg(t, T.m7b + 0.1, T.m7b + 0.3)); pr.cabeza = { giro: lerp(0.1, 0.32, u), asiente: lerp(0.22, 0, u), ladea: 0.04 }; pr.ojos = { ...pr.ojos, x: lerp(0.3, 0.6, u), y: lerp(-0.8, 0.05, u) }; CINTURA(pr); SPK(pr, [T.m7b, "m7", 0.75]); return pr; }
  return null;
}
function poseGraciela(t, pa) {
  if (pa === "P4") {
    const c = CAR_G(t), pos = AWc(c, 0.63, 0, 0.04), pr = BASE(pos.x, pos.z, 0, t); pr.y = 0.3; pr.sentado = 1; pr.giro = c.giro + Math.PI / 2 - 0.5; pr.inclina = 0.4;   // (r1) sentada adentro y volcada hacia afuera: el torso entero sale por la ventanilla
    cara(pr, { ojos: { abiertos: 0.98, feliz: 0.05 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.05, ancho: 0.95 } });
    const g = ang(giroA(pos.x, pos.z, CAM_G[0] - 0.7, CAM_G[2]) - pr.giro), u = eio(sg(t, T.g9 + 0.7, T.g9 + 0.95)); pr.cabeza = { giro: cl(g, -0.6, 0.6), asiente: -0.32 + 0.06 * u, ladea: 0.06 }; pr.ojos = { ...pr.ojos, x: -0.3, y: -0.5 * u }; pr.manoI = [0.3, 0.3, 0.38]; pr.codoI = [1, -0.4, 0.2]; pr.manoD = [-0.2, 0.02, 0.12]; SPK(pr, [T.g9, "g9", 0.85]); return pr;
  }
  if (pa === "Q4") { const pr = parado(GRA_4, t, CAM_4, AC(CAM_4), 0, VC(CAM_4), { ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.7, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.05 } }); pr.cabeza = { giro: -0.12, asiente: 0.0, ladea: 0.05 }; pr.manoD = [-0.47, 0.4, 0.34]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, -0.04, 0.1]; SPK(pr, [T.g12, "g12", 0.85]); return pr; }
  return null;
}
// el beige entra por el portón y frena: el paragolpes golpea
function CAR_G(t) { const u = 1 - Math.pow(1 - sg(t, T.p4, T.frena), 2.2), d = 3.4 * (1 - u); return { x: CARG.x + d * Math.sin(-CARG.giro) * 0.3, z: CARG.z - d, giro: CARG.giro * lerp(0.55, 1, u) }; }
