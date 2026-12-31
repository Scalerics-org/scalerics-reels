// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const CAMV = () => camera.position.clone();
const DIRC = (x, y, z) => V3(x, y, z).applyQuaternion(camera.quaternion);   // direcciones de pantalla
const PINZA = V3(0.058, 0.155, 0.1);   // dónde se juntan el índice y el pulgar, en el espacio de la mano
function basis(H, y, z) { const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z); H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); }
// una mano suelta con la yema (o la pinza) en el punto P del mundo
function manoEn(H, P, y, z, local = PINZA, k = 1) { H.visible = true; H.scale.setScalar(k); basis(H, y, z); H.position.copy(P).sub(local.clone().multiplyScalar(k).applyQuaternion(H.quaternion)); }
const enEX = (x, y, z) => { EX.updateMatrixWorld(true); return EX.localToWorld(V3(x, y, z)); };
const acostada = (H, x, z, giro, k, y = 0.002) => { H.visible = true; H.userData.poner(k); H.rotation.set(-Math.PI / 2, 0, giro); H.position.set(x, MOS.h + y, z); H.scale.setScalar(1); };
function luces() {
  sol.position.set(2.6, 6, 6.5); sol.target.position.set(0, 0.8, -0.5); sol.color.set(0xfff6ea); sol.intensity = 1.5; cielo.color.set(0xf8faf6); cielo.groundColor.set(0x8a8678); cielo.intensity = 1.6; relleno.position.set(1, 3.5, 9); relleno.target.position.set(0, 1, 0); relleno.color.set(0xf4f6ff); relleno.intensity = 0.7; rim.intensity = 0.6; scene.environmentIntensity = 0.45;
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
const MANOS = [MG.indS, MG.pinS, MG.pinG, MG.pinR, MG.indR, ...MG.agN, MG.indG, ...MG.agG, MS.susana, MS.nahuel, MS.gustavo, ...MS.palmaS];
const NADA = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of [...MANOS, ...CANDM, ...ROLLOS, TABLET, IMP, EXT, MARCO, BILL, SUELTA, SUELTA2, HOJA, PILA, RIEL]) o.visible = false; };
const ponerP = (per, pr) => { per._pr = pr; if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
// la despegada n (1 a 4): k de la hoja y su salida con la mano. d = duración total
function despegar(n, t, t0, d) {
  const k = lerp(n === 1 ? 0.17 : 0.1, 1, ((x) => x * x * (3 - 2 * x))(sg(t, t0, t0 + d * 0.78))), s = sg(t, t0 + d * 0.66, t0 + d), q = s * s; if (t >= t0 + d) { ponerPila(n, null, 0); return; }
  if (t < t0 && n > 1) { ponerPila(n - 1, null, 0.1); } else ponerPila(n, k);
  HOJA.position.x = -0.62 * q; HOJA.position.y = -0.12 * q; HOJA.position.z += 0.18 * q; HOJA.rotation.set(0, 0, 0.35 * q);
  const p = doblar(EW - 0.03, 0.045, k); HOJA.updateMatrixWorld(true); PILA.updateMatrixWorld(true); EX.updateMatrixWorld(true); HOJA.updateMatrixWorld(true); const P = HOJA.localToWorld(V3(p[0], p[1], p[2])), e = eo(sg(t, t0 - 0.16, t0)), u = eio(sg(k, 0.15, 0.9));
  P.add(V3(0.06, -0.3, 0.12).multiplyScalar(1 - e)); manoEn(MS.susana, P, V3(lerp(0.12, -0.3, u), 1, lerp(-0.5, -0.35, u)), V3(-0.55, -0.2, -1));
}
// la burbuja a la altura del pecho, con la cola hacia arriba (el marco queda libre)
function hablarBajo(g, per, s, cy = 1500, dx = 0) { const [mx, my] = enPantalla(bocaW(per)); cy = Math.min(cy, 1650 - g.userData.H / 2); ponerGlobo(g, mx + dx, cy, s, [mx, Math.min(my, cy - g.userData.H / 2 - 50)], 1); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", etq = ["P2", "P2e", "P3e", "Q2", "Q3e"].includes(pa);
  NADA(); FERR.visible = true; luces();
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t, etq);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  if (!inserto && !etq && true) { ponerP(susana, poseSusana(t, pa)); ponerP(gustavo, poseGustavo(t, pa)); ponerP(rulo, poseRulo(t, pa)); ponerP(nahuel, poseNahuel(t, pa)); }
  // ---- el exhibidor, la pila, el riel, la caja, el marco ----
  EX.position.set(EXP.x, MOS.h, EXP.z); EX.rotation.y = EXP.giro; EX.scale.setScalar(1); REG.visible = true; EX.visible = !["P2g", "P4d", "P4n", "Q4", "Q4g", "Q4b"].includes(pa); REG.position.set(REP.x, MOS.h, REP.z); HOJA.position.set(0, 0, 0); HOJA.rotation.set(0, 0, 0); MARCO.visible = ["Q3", "Q3g", "Q4", "Q4g", "Q4b", "Q4d"].includes(pa); MARCO.position.copy(MARP); MARCO.scale.setScalar(["Q4", "Q4g", "Q4b"].includes(pa) ? 1.2 : 1); if (pa === "Q4b") MARCO.scale.setScalar(1.12); if (pa === "Q4b" || pa === "Q4g") MARCO.position.set(0.09, 2.28, MARP.z); if (pa === "Q4") MARCO.position.set(0.3, 2.3, MARP.z);
  EX.userData.cand[3].visible = !(pa === "P1" || t > T.p3);   // el de Susana y el de Rulo salieron de ahí
  EX.userData.cand[3].visible = true;
  if (!parte2) {
    if (pa === "P2") despegar(1, t, T.d1, 0.8); else if (pa === "P2e") despegar(2, t, T.d2, 0.78); else if (pa === "P3e") { if (t < T.d3 + 0.72) despegar(3, t, T.d3, 0.66); else despegar(4, t, T.d4, 0.72); }
    else { const n = t < T.p2 ? 0 : t < T.p2e ? 1 : t < T.p3e ? 2 : 4; ponerPila(n, null, n === 0 ? 0.17 : n === 4 ? 0 : 0.1); }
    ponerVisor(t < T.cobra ? "820" : "540", t < T.cobra ? "#efeee5" : "#ee9a90");
    if (pa === "P3" || pa === "P4b" || pa === "P4c" || pa === "P2e" || pa === "P3e") { /* las despegadas, sobre el mostrador */ if (false) { acostada(SUELTA2, 0.63, 0.24, 0.1, 0.1); acostada(SUELTA, 0.66, 0.28, -0.05, 0.14, 0.008); SUELTA.scale.setScalar(0.8); SUELTA2.scale.setScalar(0.8); } }
  } else {
    RIEL.visible = true; let xv = 0, xn = 0, vv = false, vn = true;
    if (pa === "Q1" || pa === "Q1i") { vv = true; vn = false; }
    if (pa === "Q2") { const a = eio(sg(t, T.sale, T.sale + 0.34)), b = eo(sg(t, T.entra, T.entra + 0.36)); xv = 0.56 * a; vv = a < 1; vn = b > 0; xn = 0.56 * (1 - b); const X = b > 0 ? xn : xv, fuera = eo(sg(t, T.entra + 0.42, T.entra + 0.66)), ent = 1 - eo(sg(t, T.sale - 0.22, T.sale)); manoEn(MS.nahuel, enEX(X + EW / 2 - 0.012 + 0.4 * (fuera + ent), YE + EH * 0.36 - 0.1 * (fuera + ent), 0.03 + 0.05 * (fuera + ent)), V3(-0.8, 0.55, -0.35), V3(-0.2, -0.5, -1)); }
    if (pa === "Q3e" || pa === "Q3g") { const a = pa === "Q3e" ? eio(sg(t, T.saca, T.saca + 0.4)) : 1; xn = -0.37 * a; const ent = pa === "Q3e" ? 1 - eo(sg(t, T.saca - 0.16, T.saca)) : 0; manoEn(MS.susana, enEX(xn - EW / 2 + 0.012 - 0.3 * ent, YE + EH * 0.4 - 0.1 * ent, 0.03 + 0.05 * ent), V3(0.75, 0.6, -0.35), V3(0.4, -0.5, -1)); }
    FICHAS[0].position.x = xv; FICHAS[1].position.x = xn; FICHAS[0].visible = vv; FICHAS[1].visible = vn;
    const nuevo = t >= T.salta; ponerVisor(nuevo ? "900" : "820", nuevo ? "#5ce611" : "#efeee5");
  }
  // ---- P1: el dedo · P2s: la de 540 en la mano ----
  if (pa === "P1") { if (LIMPIO) ponerPila(1, KP);  const m = manoPos(susana, 0), P = enEX(-EW / 2 + 0.02, YE + EH * 0.2, 0.09); ponerMano(MG.indS, susana, 0, P.clone().sub(m), V3(0.1, -1, 0.35)); }
  if (pa === "P2s") { // la mano por afuera de la esquina: el pulgar adelante, los dedos atrás, el puño verde a la vista
    const K = 0.8, giro = Math.PI + 0.12; SUELTA.visible = true; SUELTA.userData.poner(0); SUELTA.scale.setScalar(K); SUELTA.rotation.set(-0.12, giro, 0.05); const m = manoPos(susana, 0); const Y = V3(0, -1, 0).applyQuaternion(susana.brazos[0].mano.getWorldQuaternion(new THREE.Quaternion()));   // los dedos siguen al antebrazo: la muñeca entra en la manga
    ponerMano(MG.pinS, susana, 0, Y, V3(0.9, 0.05, 0.1)); const P = MG.pinS.localToWorld(PINZA.clone()); SUELTA.position.set(0, 0, 0); const v0 = SUELTA.localToWorld(V3(EW - 0.012, 0.185, 0)); SUELTA.position.copy(P).sub(v0); SUELTA.position.z -= 0.014; }
  // ---- P3 y Q3r: el candado de Rulo ----
  if (pa === "P3" || pa === "Q3r") { ponerMano(MG.pinR, rulo, 0, V3(0.1, 1, -0.35), V3(0.2, -0.2, -1)); const P = MG.pinR.localToWorld(PINZA.clone()), c = CANDM[0]; c.visible = true; c.position.copy(P).add(V3(0, -0.045, 0)); c.rotation.set(0, Math.atan2(camera.position.x - P.x, camera.position.z - P.z), 0.06 * Math.sin(t * 7)); c.scale.setScalar(1.3); const c2 = CANDM[1]; c2.visible = true; c2.position.copy(P).add(V3(0.085, -0.075, -0.02)); c2.rotation.copy(c.rotation); c2.rotation.z = -0.22 - c.rotation.z; c2.scale.setScalar(1.3); }
  // ---- P5: el taladro ----
  if (pa === "P5r") { EXT.visible = true; EXT.position.copy(TW5); EXT.rotation.y = 0.1; const k = 0.06 + 0.13 * eio(sg(t, T.p5r + 0.05, T.r12 + 0.3)); TALHOJA.userData.poner(k); EXT.updateMatrixWorld(true); const p = doblar(EW - 0.03, 0.03, k), P = TALHOJA.localToWorld(V3(...p)); P.y += 0.012 * Math.sin(t * 22) * (t < T.r12 ? 1 : 0); const m = manoPos(rulo, 0); ponerMano(MG.pinR, rulo, 0, V3(0.15, 0.8, -0.6), V3(0.1, -0.3, -1)); void m; }
  // ---- Q1: los rollos y la tablet · Q1i: la impresora ----
  if (pa === "Q1") { EX.visible = REG.visible = false; TABLET.visible = true; TABLET.position.copy(TQ); TABLET.rotation.y = Math.PI; dibujarLista(5); [0, 1].forEach((i) => { const p = agarrar(MG.agG[i], gustavo, i, V3(0, 1, 0), V3(0, 0, 1), 0.009), e = V3(TQ.x + (i ? -1 : 1) * 0.135, p.y, TQ.z + 0.035); MG.agG[i].position.add(e.sub(p)); }); [0, 1].forEach((i) => { const d = V3(1, 0, 0), p = agarrar(MG.agN[i], nahuel, i, d, V3(0, 0.55, 0.8), 0.03); const r = ROLLOS[i]; r.visible = true; r.position.copy(manoPos(nahuel, i)).add(V3(0, 0.12, 0.04)); r.rotation.set(0.15, i ? 0.5 : -0.4, 0.0); void p; }); }
  if (pa === "Q1i") { IMP.visible = true; IMP.position.copy(IMPP); IMP.rotation.y = 0.0; EX.visible = false; REG.visible = false; const s = sg(t, T.q1i + 0.04, T.q1i + 0.78), n = s * 4; IMP.userData.tira(0.04 + 0.37 * (Math.floor(n) + eio(n - Math.floor(n))) / 4); }
  if (pa === "Q2b") { TABLET.visible = true; TABLET.position.set(-0.075, MOS.h, 0.06); TABLET.rotation.y = 0.1; EX.visible = false; dibujarMostrador(t >= T.salta); const k = 1 + 0.05 * Math.sin(Math.PI * sg(t, T.salta, T.salta + 0.2)); TABLET.scale.setScalar(1.3 * k); REG.userData.visor.scale.setScalar(k); } else { TABLET.scale.setScalar(1); REG.userData.visor.scale.setScalar(1); }
  // ---- Q4: Susana señala el marco · Q4b: el billete en alto, tomado por la esquina, con Gustavo y el marco detrás · Q4d: sobre el mostrador ----
  if (pa === "Q4") { const m = manoPos(susana, 0), q = eio(sg(t, T.q4 + 0.14, T.q4 + 0.44)); if (q > 0.3) ponerMano(MG.indS, susana, 0, V3(0.42, 0.85, -0.42), V3(0.6, -0.6, -0.3)); }
  if (pa === "Q4b") { const u = eo(sg(t, T.apoya - 0.3, T.apoya + 0.06)), K = 1.24, w = 0.012 * Math.sin((t - T.apoya) * 5) * Math.exp(-(t - T.apoya) * 1.5) * (t > T.apoya ? 1 : 0); BILL.visible = true; BILL.scale.setScalar(K); BILL.rotation.set(Math.PI / 2 - 0.08, 0, 0.03 + w, "XYZ"); REG.visible = false; BILL.position.set(0.352, 1.205 - 0.5 * (1 - u), 0.86); BILL.updateMatrixWorld(true); const P = BILL.localToWorld(V3(0.142, 0.001, 0.106)); manoEn(MS.susana, P, V3(-0.22, 1, -0.25), V3(-0.3, -0.25, -1), PINZA, 0.76); }
  if (pa === "Q4d") { BILL.visible = true; BILL.scale.setScalar(0.85); BILL.rotation.set(0, 0.05, 0); BILL.position.set(0.17, MOS.h + 0.003, 0.245); }
  if (pa === "C") { EX.position.set(-0.225, 1.19, -0.1); EX.rotation.y = 0.12; EX.scale.setScalar(0.78); REG.visible = false; MARCO.visible = false; }
  if (inserto) { TABLET.visible = true; TABLET.position.set(-0.9, MOS.h, 0.0); TABLET.rotation.y = 0; const d = pl[1];
    if (pl[2] === "lista") dibujarLista(t < T.cam + 0.45 ? 1 : t < T.cam + 0.62 ? 2 : t < T.cam + 0.79 ? 3 : t < T.cam + 0.96 ? 4 : 5, Math.round(38 * eo(sg(t, T.q1t + 0.02, T.cam)))); else dibujarCosto(t >= T.toca + 0.1);
    TABLET.updateMatrixWorld(true); const [, H] = TABLET.userData.tam; camPantalla(TABLET.userData.pivote, V3(0, H * 0.545, 0.0065), V3(0, 0, 1), H, lerp(0.67, 0.69, eio(sg(t, d, d + 2))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.3))));
    if (pl[2] === "costo") { const a = eo(sg(t, T.toca - 0.3, T.toca)), b = eio(sg(t, T.toca + 0.12, T.toca + 0.4)), P = TABLET.userData.pivote.localToWorld(V3(0.035, H * 0.15, 0.012)), q = 1 - a + b; if (q < 0.99) manoEn(MS.gustavo, P.addScaledVector(DIRC(0.25, -0.9, 0.25), 0.3 * q), DIRC(-0.25, 0.9, -0.42), DIRC(0, -0.4, -1), V3(0.043, 0.235, 0.003), 0.72); } }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : ti < 0.2 ? 1 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 80, minY = 285, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, t0 < 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1640, sobre); };
    const voff = (k, t0, y, x = 540, cola = null, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], x, y, ent(t0 - 0.04), cola, 1); };
    const bajo = (k, per, t0, cy, dx = 0) => { if (t >= t0 - 0.04) hablarBajo(GL[k], per, ent(t0 - 0.04), cy, dx); };
    if (pa === "P1") habla("s1", susana, T.s1, { minY: 480 });
    if (pa === "P1g") habla("g2", gustavo, T.g2, { minY: 402 });
    if (pa === "P2s") habla("s3", susana, T.s3);
    if (pa === "P2g") habla("g4", gustavo, T.g4);
    if (pa === "P2e") voff("s5", T.s5, 330, 440, [100, 640]);
    if (pa === "P3") habla("r6", rulo, T.r6);
    if (pa === "P3e") { if (t < T.s7 + CORTE.s7) voff("s7a", T.s7, 330, 330, [100, 640]); else voff("s7", T.s7 - 1, 330, 440, [100, 640]); }
    if (pa === "P4b") { habla("g8", gustavo, T.g8); rot("n18", T.g8 + 0.1, 1520); }
    if (pa === "P4n") { habla("n9", nahuel, T.n9, { hasta: T.g10 - 0.04 }); habla("g10", gustavo, T.g10); rot("n18", T.g8 - 1, 1520); }
    if (pa === "P4c") habla("s11", susana, T.s11);
    if (pa === "P5" || pa === "P5r") { if (pa === "P5") rot("p5a", T.cobra + 0.1, 1530); else rot("p5b", T.p5r + 0.02, 1530); if (pa === "P5r") habla("r12", rulo, T.r12); }
    if (pa === "Q1") habla("n14", nahuel, T.n14, { minY: 420 });
    if (pa === "Q1t") voff("g15", T.g15, 285);
    if (pa === "Q2") rot("q2a", T.entra + 0.34, 1480);
    if (pa === "Q2b") rot("q2b", T.salta + 0.1, 1590);
    if (pa === "Q3") habla("s16", susana, T.s16, { minY: 430 });
    if (pa === "Q3e") voff("s17", T.s17, 330, 440, [100, 640]);
    if (pa === "Q3g") bajo("g18", gustavo, T.g18, 1560);
    if (pa === "Q3r") habla("r19", rulo, T.r19);
    if (pa === "Q4") bajo("s1", susana, T.s1b, 1560, 60);
    if (pa === "Q4g") bajo("g2", gustavo, T.g2b, 1600, 60);
    if (pa === "Q4b") habla("g20", gustavo, T.g20, { sobre: 30, dx: 150 });
  }
  renderer.render(scene, camera);
}
const BP = V3(0.02, MOS.h, 0.2);   // el billete sobre el mostrador
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
