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
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, corbata: null });
const graciela = mkP({ ...ELENCO.clienta, sinPatillas: true });
const TODOS = [oscar, maxi, walter, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (ya-que-estas r1) el cuello y el ruedo de la campera de Walter se cruzaban con la camisa
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
maxi.cuerpo.add(MOCHILA); MOCHILA.position.set(0, 0.3, -0.27); MOCHILA.rotation.y = Math.PI; MOCHILA.children.filter((o) => o.geometry.type === "TorusGeometry").forEach((o) => (o.visible = false));
const TIRAS = new THREE.Group(); maxi.cuerpo.add(TIRAS); for (const s of [-1, 1]) TIRAS.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(s * 0.12, 0.4, -0.2), V3(s * 0.13, 0.5, -0.06), V3(s * 0.13, 0.485, 0.08), V3(s * 0.125, 0.38, 0.185), V3(s * 0.13, 0.24, 0.225), V3(s * 0.17, 0.13, 0.19), V3(s * 0.22, 0.12, 0.02), V3(s * 0.17, 0.13, -0.18)]), 40, 0.017, 8), M.navy));
// las manos que reemplazan el puño donde se ven: D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const PULGAR_O = crearManoPulgar(ELENCO.oscar.piel, true); scene.add(PULGAR_O);
const MANO_G = crearManoInserto(ELENCO.walter.piel, MARCA.cr2); scene.add(MANO_G);   // la que cuelga la llave (Q2g)
// ================= DÓNDE ESTÁ CADA UNO =================
// CAM_0, el encuadre madre (P1, P5, Q1, Q2, Q3, Q5): el que pregunta a la izquierda, el que contesta a la derecha, el pasillo en el medio
const IZQ = { x: -0.53, z: 3.0 }, DER = { x: 0.53, z: 3.0 };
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
const SPKr = (pr, ...ks) => { SPK(pr, ...ks); return pr; };
const cabezaA = (pr, w, lim = 0.45, u = 1, alto = 1.35) => { const m = mirar(pr.x, pr.z, pr.giro, w, alto, lim); pr.cabeza = { giro: lerp(pr.cabeza.giro, m.cabeza.giro, u), asiente: lerp(pr.cabeza.asiente, m.cabeza.asiente, u), ladea: pr.cabeza.ladea ?? 0.02 }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, m.ojos.x, u), y: lerp(pr.ojos.y, m.ojos.y, u) }; return pr; };
const RELAJ = (pr) => { pr.manoI = [0.29, -0.04, 0.08]; pr.manoD = [-0.29, -0.04, 0.08]; pr.codoI = [1, -0.2, -0.4]; pr.codoD = [-1, -0.2, -0.4]; return pr; };
const TROMPA = V3(0, 0.9, -0.6);
// en el encuadre madre: el de la izquierda y el de la derecha, de tres cuartos hacia la cámara
const enMadre = (t, izq, ex, k = 0.72) => RELAJ(parado(izq ? IZQ : DER, t, CAM_0, izq ? DER : IZQ, k, W2(izq ? DER : IZQ), ex, 1.35, 0.5));
// EMPUJANDO / APOYADO: los dos brazos a un punto del mundo (muñecas A y B), con el cuerpo inclinado
const alMundo = (per, pr, A, B) => { pr.manoI = aCuerpoDe(per, pr, A); pr.manoD = aCuerpoDe(per, pr, B); return pr; };
// P4 y Q3m: de costado a la trompa, las dos manos sobre el capó del auto que está en z0 (del lado izquierdo de la pantalla)
const ZT = (z0) => z0 + 1.55 * S_AUTO;
const MANOS_CAPO = (z0, k = 0) => [V3(-0.66, Y_CAPO + 0.045, ZT(z0) - 0.6 + k), V3(-0.62, Y_CAPO + 0.045, ZT(z0) - 0.2 + k)];
function enCapo(t, z0, u, ex, inc = 0.2) {   // u: 0 parado, 1 apoyado
  const pr = BASE(-1.22, ZT(z0) - 0.16, 1.02, t); cara(pr, ex); pr.inclina = 0.03 + inc * u; RELAJ(pr);
  const [A, B] = MANOS_CAPO(z0), a = aCuerpoDe(walter, pr, A), b = aCuerpoDe(walter, pr, B); pr.manoI = lerpV(pr.manoI, a, u); pr.manoD = lerpV(pr.manoD, b, u); { const h = 0.3 * Math.sin(Math.PI * u); pr.manoI[1] += h; pr.manoD[1] += h; pr.manoI[2] -= h * 0.5; pr.manoD[2] -= h * 0.5; } pr.codoI = [1, -0.3, -0.6]; pr.codoD = [-1, -0.3, -0.6]; pr.capo = u; return pr;
}
function poseWalter(t, pa) {
  if (pa === "P1") { const pr = enMadre(t, true, E_CONTENTO); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; const v = eio(sg(t, T.o2 + 0.7, T.o2 + 1.0)); cabezaA(pr, V3(0.1, 1.2, -4), 0.75, v); return SPKr(pr, [T.w1, "w1", 0.85]); }
  if (pa === "P3b") {
    const c = patio(t, pa).d, w = (t - T.p3b) * 7.5, pr = BASE(c.x - 1.65 * S_AUTO - 0.62, c.z + 0.02, Math.PI / 2, t); pr.paso = 0.55; pr.pasoVel = 7.5; pr.inclina = 0.42 + 0.03 * Math.sin(w);
    cara(pr, { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.35, ang: 0.45 }, boca: { sonrisa: -0.05, ancho: 1 } }); const xr = c.x - (1.65 + 0.0) * S_AUTO - 0.045;
    alMundo(walter, pr, V3(xr, 1.0, c.z - 0.24), V3(xr, 1.0, c.z + 0.26)); pr.codoI = [0.8, -0.5, -0.4]; pr.codoD = [-0.8, -0.5, -0.4];
    pr.cabeza = { giro: -0.72, asiente: -0.3, ladea: 0.0 }; pr.ojos.x = -0.5; pr.empuja = 1; return SPKr(pr, [T.w5, "w5", 0.8]);
  }
  if (pa === "P4o") { const pr = enCapo(t, ZL[3], 1, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.2, asim: 0.3 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); cabezaA(pr, V3(OSC_P4.x, 1.45, OSC_P4.z), 0.75, 1); return pr; }
  if (pa === "P4") { const pr = enCapo(t, ZL[3], 1, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.95 } }); const c = VC(CAM_P4), v = 1; cabezaA(pr, V3(0.4, 1.0, ZL[3] + 1), 0.7, 1); cabezaA(pr, c.setX(0.9), 0.75, v); return SPKr(pr, [T.w6, "w6", 0.8]); }
  if (pa === "Q1") {   // llega con su llave en la mano y se encuentra con el azul
    const e = eo(sg(t, P2 - 0.1, P2 + 0.32)), pr = enMadre(t, true, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.2, ancho: 0.95 } }); pr.x = lerp(-1.2, IZQ.x, e); pr.paso = 1 - e; pr.manoI = [0.17, 0.32, 0.38]; pr.codoI = [1, -0.6, 0]; pr.llave = LL_W;
    const v = eio(sg(t, T.w6b - 0.2, T.w6b + 0.05)); cabezaA(pr, TROMPA, 0.85, 1); cabezaA(pr, W2(DER), 0.45, v); return SPKr(pr, [T.w6b, "w6", 0.8]);
  }
  if (pa === "Q2") { const pr = enMadre(t, true, E_CONTENTO, 0.62), v = eio(sg(t, T.q2 - 0.05, T.q2 + 0.22)); pr.manoI = lerpV([0.2, 0.2, 0.3], [0.1, 0.36, 0.46], v); pr.codoI = [1, -0.6, 0]; pr.llave = LL_W; const m = eio(sg(t, T.o12, T.o12 + 0.25)); cabezaA(pr, V3(0.35, 1.0, 3.3), 0.5, m); return SPKr(pr, [T.w11, "w11", 0.85]); }
  if (pa === "Q3") { const pr = enMadre(t, true, E_CONTENTO); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; return SPKr(pr, [T.w1b, "w1", 0.85]); }
  if (pa === "Q3m") { const u = eio(sg(t, T.q3m + 0.12, T.apoya)), pr = enCapo(t, ZL[0], u, { ojos: { abiertos: 0.8, feliz: 0.05 }, cejas: { alto: 0.25, ang: 0.4 }, boca: { sonrisa: 0.05, ancho: 0.95 } }); cabezaA(pr, V3(0.9, 1.45, 2.6), 0.75, 1); return SPKr(pr, [T.w13, "w13", 0.85]); }
  if (pa === "Q3w") {   // mira el capó: es blanco, es el suyo. Levanta las manos
    const u = 1 - eio(sg(t, T.q3w + 0.3, T.q3w + 0.48)), pr = enCapo(t, ZL[0], u, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.9, ang: 0.25 }, boca: { sonrisa: 0.15, ancho: 0.8 } }, 0.04); if (u < 1) { pr.manoI = lerpV(pr.manoI, [0.36, 0.5, 0.3], 1 - u); pr.manoD = lerpV(pr.manoD, [-0.36, 0.5, 0.3], 1 - u); pr.codoI = [1, -0.7, -0.1]; pr.codoD = [-1, -0.7, -0.1]; }
    pr.arriba = 1 - u; cabezaA(pr, V3(-0.35, 0.95, ZT(ZL[0]) + 0.25), 0.8, 1); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.24); pr.ojos.y = -0.7; const v = eio(sg(t, T.q3w + 0.42, T.q3w + 0.58)); cabezaA(pr, VC(CAM_Q3M), 0.6, v); if (v > 0.5) { pr.boca = { sonrisa: 0.75, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.8, ang: 0.3 }; } return pr;
  }
  return null;
}
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "P5") {
    const w = pa === "P1" ? T.o2 : T.o2b, pr = enMadre(t, false, E_CONTENTO); pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35];
    if (pa === "P5") {   // la pausa: abre la boca, la cierra, mira al pasillo
      const g = r(T.g8 + LEN.g8), a = sg(t, g + 0.12, g + 0.28) * (1 - sg(t, g + 0.36, g + 0.48)), v = eio(sg(t, g + 0.46, g + 0.62)), b = eio(sg(t, w - 0.12, w + 0.02)); if (t > g) { pr.boca = { sonrisa: -0.1, abierta: 0.32 * a, ancho: 0.85 }; pr.cejas = { alto: 0.5, ang: 0.4 }; pr.ojos.feliz = 0; } cabezaA(pr, V3(0, 1.15, -4), 0.95, v); cabezaA(pr, W2(IZQ), 0.5, b);
    }
    const p = eio(sg(t, w + CORTE.o2 - 0.3, w + CORTE.o2 - 0.08)); pr.manoD = lerpV([-0.27, 0.06, 0.1], [-0.42, 0.44, 0.2], p); pr.codoD = [-1, -0.6, -0.1]; pr.pulgar = p; return SPKr(pr, [w, "o2", 0.65]);
  }
  if (["P2o", "P4o", "Q1o", "Q3k"].includes(pa)) {
    const mio = pa === "P4o", cm = mio ? CAM_MIO : CAM_MO, pr = parado(mio ? OSC_P4 : OSC_M, t, cm, AC(cm), 0, mio ? V3(cm[0], 1.4, cm[2]) : V3(-0.4, 1.4, 5.0), E_SECO, 1.35, 0.35); RELAJ(pr);
    if (pa === "P2o") { pr.manoD = [-0.27, 0.06, 0.06]; SPK(pr, [T.o4, "o4", 0.6]); }
    if (pa === "P4o") {   // mira el auto, mira a Walter, baja la mano y vuelve con la llave
      cara(pr, { ojos: { abiertos: 0.98, feliz: 0 }, cejas: { alto: 0.4, ang: 0.3 }, boca: { sonrisa: -0.12, ancho: 0.82 } }); pr.respira = 0.3; const a = eio(sg(t, T.p4o + 0.3, T.p4o + 0.48)), b = eio(sg(t, T.saca, T.saca + 0.22)); pr.giro += 0; pr.cabeza.giro = lerp(-0.75, -0.18, a); pr.ojos.x = lerp(-0.8, -0.3, a); if (a >= 1) { pr.ojos.y = -0.1; }
      pr.manoI = lerpV([0.26, -0.12, 0.12], [0.34, 0.5, 0.36], b); pr.manoI[2] += 0.2 * Math.sin(Math.PI * b); pr.codoI = [1, -0.6, 0]; if (b > 0.12) pr.llave = LL_O; SPK(pr, [T.o7, "o7", 0.55]); if (t > T.o7 + LEN.o7) { pr.boca = { sonrisa: -0.3, abierta: 0, ancho: 0.8 }; pr.ojos.x = 0.25; }
    }
    if (pa === "Q1o") { cara(pr, E_CANSADO); pr.manoD = [-0.2, 0.05, 0.34]; pr.codoD = [-1, -0.4, -0.2]; pr.tab = 1; const b = eio(sg(t, T.q1o - 0.3, T.q1o - 0.02)); pr.manoI = lerpV([0.28, 0.1, 0.2], [0.38, 0.54, 0.34], b); pr.codoI = [1, -0.6, 0]; pr.llave = LL_O; SPK(pr, [T.o10, "o10", 0.6]); }
    if (pa === "Q3k") { cara(pr, { ojos: { abiertos: 0.86, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05, asim: 0.3 }, boca: { sonrisa: 0.35, ancho: 0.98 } }); pr.manoI = [0.38, 0.58, 0.34]; pr.codoI = [1, -0.6, 0]; pr.llave = LL_1M; pr.dedoLl = 1; SPK(pr, [T.o14, "o14", 0.6]); if (t > T.o14 + LEN.o14 - 0.1) pr.boca.sonrisa = 0.6; }
    return pr;
  }
  if (pa === "Q1") { const pr = enMadre(t, false, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.25 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); pr.manoD = [-0.3, 0.07, 0.36]; pr.codoD = [-1, -0.4, -0.2]; pr.tab = 1; const v = eio(sg(t, T.w6b + 0.75, T.w6b + 0.95)); cabezaA(pr, V3(0.35, 0.95, 3.6), 0.6, v, 1.4); return pr; }
  if (pa === "Q2") { const pr = enMadre(t, false, E_CONTENTO); const v = eio(sg(t, T.o12 - 0.15, T.o12 + 0.08)); pr.manoD = lerpV([-0.3, 0.07, 0.36], [-0.24, 0.13, 0.42], v); pr.codoD = [-1, -0.4, -0.2]; pr.tab = 1 + v; return SPKr(pr, [T.o12, "o12", 0.65]); }
  if (pa === "Q3") { const pr = enMadre(t, false, E_CONTENTO); pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; return SPKr(pr, [T.o2c, "o2c", 0.65]); }
  if (pa === "Q5") {   // ahora el que pregunta es él, parado donde estaba Walter
    const pr = enMadre(t, true, E_CANSADO); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; const f = r(T.m16 + LEN.m16), v = eio(sg(t, f - 0.05, f + 0.18)); cabezaA(pr, V3(0.1, 1.2, -6), 0.95, v); return SPKr(pr, [T.o15, "o15", 0.75]);
  }
  if (pa === "Q5a") { const u = t - T.q5a, pr = BASE(0.35, -1.0 - 1.9 * u, Math.PI, t); pr.paso = 1; pr.pasoVel = 9; const s = Math.sin(t * 9); pr.manoI = [0.31, 0.0, 0.05 - 0.18 * s]; pr.manoD = [-0.31, 0.0, 0.05 + 0.18 * s]; return pr; }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.45, ancho: 1.0 } }, 1.4);
    pr.manoI = [0.17, 0.12, -0.2]; pr.manoD = [-0.17, 0.12, -0.2]; pr.codoI = [1, -0.1, -0.4]; pr.codoD = [-1, -0.1, -0.4]; return SPKr(pr, [T.o18, "o18", 0.6]);
  }
  return null;
}
const r = (n) => Math.round(n * 100) / 100;
function poseMaxi(t, pa) {
  if (pa === "P2") {   // la lata contra el pecho, una llave en alto: la mira de los dos lados
    const pr = parado(MAX_M, t, CAM_MM, AC(CAM_MM), 0, V3(0.5, 1.4, 4.6), E_ESCUCHA, 1.35, 0.35); pr.manoD = [-0.26, 0.16, 0.36]; pr.codoD = [-1, -0.3, 0]; pr.manoI = [0.4, 0.54, 0.34]; pr.codoI = [1, -0.6, 0]; pr.lata = 1; pr.llave = LL_M;
    const v = eio(sg(t, T.m3 + 0.42, T.m3 + 0.62)), L = V3(MAX_M.x + 0.4, 1.3, MAX_M.z + 0.6); cabezaA(pr, L, 0.5, 1 - v); return SPKr(pr, [T.m3, "m3", 0.8]);
  }
  if (pa === "Q5") { const pr = enMadre(t, false, E_CONTENTO); pr.manoI = [0.15, 0.34, 0.14]; pr.codoI = [1, -0.6, 0]; pr.mochila = 1; const f = r(T.m16 + LEN.m16), v = eio(sg(t, f + 0.05, f + 0.28)); cabezaA(pr, V3(0, 1.2, -6), 0.95, v); return SPKr(pr, [T.m16, "m16", 0.75]); }
  if (pa === "Q5m") { const pr = parado(OSC_M, t, CAM_MO, AC(CAM_MO), 0, V3(-0.4, 1.4, 5), { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.1, ancho: 0.92 } }, 1.35, 0.35); RELAJ(pr); pr.mochila = 1; const v = eio(sg(t, T.m17 - 0.22, T.m17 - 0.04)); pr.cabeza.giro = lerp(0.5, pr.cabeza.giro, v); pr.ojos.x = lerp(0.6, pr.ojos.x, v); SPK(pr, [T.m17, "m17", 0.75]); if (t > T.m17 + LEN.m17 - 0.1) pr.boca.sonrisa = 0.45; return pr; }
  return null;
}
function poseGraciela(t, pa) {
  if (pa === "P5") { const pr = enMadre(t, true, { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.6, ancho: 1 } }, 0.88); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; const v = eio(sg(t, T.o2b + 0.7, T.o2b + 1.0)); cabezaA(pr, V3(0.1, 1.2, -4), 0.75, v); return SPKr(pr, [T.g8, "g8", 0.8]); }
  return null;
}
