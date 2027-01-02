// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const DIRC = (x, y, z) => V3(x, y, z).applyQuaternion(camera.quaternion);   // direcciones de pantalla
function basis(H, y, z) { const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z); H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); }
function manoEn(H, P, y, z, local, k = 1) { H.visible = true; H.scale.setScalar(k); basis(H, y, z); H.position.copy(P).sub(local.clone().multiplyScalar(k).applyQuaternion(H.quaternion)); }
const centroCab = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, CC0, 0)); };
// el centro de la cabeza de Walter en el encuadre madre, quieto (el polvo no depende de la pose de cada cuadro)
const CAB_N = V3(CLI.x, 0.56 + 0.54 + CC0, CLI.z + 0.03);
function luces(x0, frente) {
  sol.position.set(x0 + (frente ? 2.4 : 1.6), 6, frente ? 6.5 : -5); sol.target.position.set(x0, 0.9, -0.2); sol.color.set(0xfff6ea); sol.intensity = 1.6; cielo.color.set(0xf8faf6); cielo.groundColor.set(0x8a8678); cielo.intensity = 1.55; relleno.position.set(x0 - 1.2, 3.2, frente ? 9 : -9); relleno.target.position.set(x0, 1, 0); relleno.color.set(0xf4f6ff); relleno.intensity = 0.75; rim.position.set(x0 - 3, 4.5, frente ? -7 : 7); rim.intensity = 0.8; scene.environmentIntensity = 0.45;
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
// un poco más de polvo que cae de la caja del taladro (P5)
const CAEN = []; { semilla = 404; for (let i = 0; i < 26; i++) { const m = mesh(new THREE.DodecahedronGeometry(0.006 + az() * 0.009), LAD[i % 3]); m.castShadow = false; EST.add(m); CAEN.push({ m, t0: az() * 1.1, x: (az() - 0.5) * 0.5, v: (az() - 0.5) * 0.12, z: 0.05 + az() * 0.15 }); } }
const MANOS = [MG.puno, MG.cuI, MG.cuD, MG.ind, MS.walter, ...Object.values(PAL)];
const NADA = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of [...MANOS, TABLET, CEL, CUADRO, CAJA_T, CAJA_H, VAL_1, VAL_2, CHARCO, MANCHA, MOTA, AGUJERO, CRUZ, NARIZ_G, ...GOTAS, FERR, CASA, EST]) o.visible = false; for (const L of [GRANOS_1, GRANOS_2, SALTAN, CAEN]) for (const p of L) p.m.visible = false; for (const L of [COPOS_1, NUBE]) for (const p of L) p.s.visible = false; };
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
const poner3 = (o, x, z, giro) => { o.visible = true; o.position.set(x, MOS.h, z); o.rotation.y = giro; };
const TAPA_CJ = (o, W, D, H) => { void o; return { x0: CJ.x - W / 2, x1: CJ.x + W / 2, z0: CJ.z - D / 2, z1: CJ.z + D / 2, y: MOS.h + H }; };
function mancha(x, z, k, op) { MANCHA.visible = op > 0.01; MANCHA.position.set(x, MESA + 0.0015, z); MANCHA.scale.setScalar(k); MANCHA.material.opacity = op; }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], modo = typeof pl[2] === "string" ? pl[2] : null; planoActual = pa;
  const casa = ["P4i", "Q4i", "Q1", "Q1a", "Q1b", "Q1c"].includes(pa), contra = ["P2w", "P4", "Q4w"].includes(pa);
  NADA(); FERR.visible = !casa && pa !== "P5"; CASA.visible = casa; EST.visible = pa === "P5"; luces(casa ? XC : pa === "P5" ? XE : 0, !contra);
  if (Array.isArray(pl[2])) ponerCam(pl[2].length > 2 ? lineal(pl[2], t) : catmull(pl[2], t), t, casa);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const dxc = contra ? 0.17 : ["P2", "Q4h"].includes(pa) ? -0.2 : 0;
  const N0 = ["P1", "P3", "Q2", "Q2s", "Q4", "Q4f"].includes(pa);
  const nivel = ["P1", "P2w", "P4"].includes(pa) ? 1 : pa === "Q2" ? 2 : 0; ensuciar(nivel);
  if (!modo) { ponerP(walter, poseWalter(t, pa)); const ps = ponerP(susana, poseSusana(t, pa)), pg = ponerP(gustavo, poseGustavo(t, pa));
    if (ps?.palD) ponerManoAb(PAL.s1, susana, 1, V3(-0.5, 0.75, 0.3), V3(0.3, 0.2, 1));
    if (pg?.toc > 0.25) ponerMano(MG.puno, gustavo, 1, V3(-0.15, -0.25, 1), V3(0, -1, -0.25));
    if (pg?.apoya) for (const i of [0, 1]) if (!(i === 1 && pg.toc > 0.02)) ponerManoAb(PAL["g" + i], gustavo, i, V3(i ? 0.28 : -0.12, -0.12, 1), V3(0, -1, -0.12)); }
  for (const o of FERR.userData.nombre) o.visible = pa !== "C" && pa !== "Q4g" && !LIMPIO;
  // ---- lo que hay en el mostrador ----
  if (pa === "P1" || pa === "P2" || pa === "P2w" || pa === "P4") poner3(CAJA_T, CJ.x + dxc, CJ.z, CJ.giro);
  if (pa === "P3") poner3(CAJA_H, CJ.x + 0.01, CJ.z - 0.02, -0.06);
  if (["Q2", "Q4", "Q4g", "Q4w", "Q4h", "Q4f"].includes(pa)) poner3(VAL_1, CJ.x + dxc, CJ.z, CJ.giro * 0.6);
  if (pa === "Q4g") poner3(VAL_1, VT.x, VT.z, 0.04);
  if (pa === "Q2s") poner3(VAL_2, CJ.x + 0.01, CJ.z - 0.02, -0.05);
  // ---- EL POLVO ----
  const cj = TAPA_CJ(CAJA_T, 0.5, 0.2, 0.335);
  if (pa === "P1") { ponerGranos(GRANOS_1, t, T.niega, CAB_N, cj); ponerCopos(COPOS_1, t, T.niega, CAB_N, 0.9, 0.8, 0.24); mancha(-0.25, 0.235, 0.8, 0.95 * eio(sg(t, T.niega + 0.55, T.niega + 1.2))); if (LIMPIO) { mancha(-0.25, 0.235, 0.8, 0.9); } }
  if (pa === "P2" || pa === "P2w" || pa === "P4") { ponerGranos(GRANOS_1, 999, 0, CAB_N, cj); mancha(-0.25, 0.235, 0.8, 0.95); }
  if (pa === "P3") mancha(-0.34, 0.255, 0.62, 0.85);      // la de Walter sigue ahí
  if (pa === "Q2") { ponerGranos(GRANOS_2, t, T.nube, CAB_N, TAPA_CJ(VAL_1, 0.5, 0.19, 0.352)); ponerNube(t, T.nube, CAB_N); mancha(-0.2, 0.22, 1.05, eio(sg(t, T.nube + 0.6, T.nube + 1.2))); NARIZ_G.visible = t > T.nube + 0.35; }
  if (pa === "Q4f") { const d = t - T.mota, X0 = CAB_N.x + 0.315, Y0 = CAB_N.y + 0.13; if (d > 0) { MOTA.visible = true; const q = Math.min(d, 0.62), e = q / 0.62; MOTA.position.set(X0 + 0.045 * Math.sin(e * 5.5), lerp(Y0, MESA + 0.018, e * e * 0.55 + e * 0.45), lerp(CAB_N.z, 0.3, e)); MOTA.rotation.set(q * 5, q * 4, 0); } }
  // ---- el agua ----
  if (pa === "P3" || pa === "Q2s") { ponerAgua(susana, t, pa === "P3" ? T.niega3 : null); CHARCO.visible = true; CHARCO.position.set(CJ.x + (pa === "P3" ? -0.06 : -0.04), MESA + 0.001, 0.15); CHARCO.scale.setScalar(pa === "P3" ? lerp(0.92, 1.06, sg(t, T.p3, T.p4)) : 1); }
  // ---- la casa ----
  if (casa) { AGUJERO.visible = pa === "P4i" || pa === "Q4i"; CRUZ.visible = pa === "Q1"; }
  if (pa === "Q1") { const a = manoPos(walter, 0), b = manoPos(walter, 1), m = a.clone().add(b).multiplyScalar(0.5), g = walter.raiz.rotation.y; CUADRO.visible = true; CUADRO.position.copy(m).add(V3(Math.sin(g) * 0.03, 0.06, Math.cos(g) * 0.03)); CUADRO.rotation.set(-0.06, g, 0.0, "YXZ"); CUADRO.updateMatrixWorld(true);
    for (const [H, i, s] of [[MG.cuI, 0, 1], [MG.cuD, 1, -1]]) { const d = V3(0, 1, 0).transformDirection(CUADRO.matrixWorld), y = V3(0, 0, 1).transformDirection(CUADRO.matrixWorld), p = agarrar(H, walter, i, d, y, 0.016); H.position.add(CUADRO.localToWorld(V3(s * (QW / 2 - 0.004), -0.06, 0)).sub(p)); } }
  // ---- las pantallas ----
  if (modo === "estante") { // baja por los tres pisos y se abre: los seis, para "6 por mes"
    const a = eio(sg(t, T.p5 + 0.9, T.rot2 + 0.1)); ponerCam(lerpV(push(CAM_E1, 0.02 * sg(t, T.p5, T.p5 + 1)), push(CAM_E3, 0.04 * sg(t, T.rot2, P1)), a), t, true); EST.userData.cartel.position.set(XE, 1.72 + PISO_H + 0.06, 0.315); EST.userData.cartel.rotation.z = 0.012 * Math.sin(t * 2.2);
    GOTAS_E.forEach((m, i) => { const f = ((t + i * 0.41) % 0.82) / 0.82, q = f < 0.4 ? 0 : (f - 0.4) * 0.82; m.position.set(m.userData.x, 1.72 - 0.05 - 0.5 * 6 * q * q, 0.335); m.scale.set(0.015 * Math.min(1, f * 3), 0.024 * Math.min(1, f * 3), 0.015 * Math.min(1, f * 3)); m.visible = f > 0.03; });
    CAEN.forEach((p) => { const d = (t - T.rot2 - p.t0 - 0.35); p.m.visible = d > 0 && d < 1; if (d > 0) p.m.position.set(ESTX(0) + p.x + p.v * d, ESTY(0) + 0.35 - 0.5 * 2.6 * d * d, 0.315 + p.z * d); }); }
  if (modo && ["catalogo", "dia", "reserva"].includes(modo)) { CEL.visible = true; CEL.position.set(XC - 0.5, 1.5, 1.2); CEL.rotation.set(0, 0, 0); const d = pl[1];
    if (modo === "catalogo") dibujarCatalogo(sg(t, T.toca1, T.toca1 + 0.34)); if (modo === "dia") dibujarDia(t >= T.toca2 + 0.05, t < T.toca2 + 0.16 ? 0 : t < T.toca2 + 0.3 ? 1 : 2, sg(t, T.toca2, T.toca2 + 0.3), sg(t, T.toca3, T.toca3 + 0.26)); if (modo === "reserva") dibujarReserva(eo(sg(t, d, d + 0.22)));
    camPantalla(CEL, V3(0, -0.005, 0), V3(0, 0, 1), CH * KC, lerp(0.875, 0.89, eio(sg(t, d, d + 2))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.25))));
    const dedo = (X, Y, tt) => { const a = eo(sg(t, tt - 0.28, tt)), b = eio(sg(t, tt + 0.1, tt + 0.34)), q = 1 - a + b; if (q < 0.99) manoEn(MS.walter, CEL.localToWorld(V3((X - CW / 2) * KC, (CH / 2 - Y) * KC, 0.012)).addScaledVector(DIRC(0.35, -0.9, 0.2), 0.55 * q), DIRC(-0.3, 0.9, -0.42), DIRC(0, -0.4, -1), V3(0.043, 0.235, 0.003), 0.8); };
    if (modo === "catalogo") dedo(770, 1165, T.toca1); if (modo === "dia") { dedo(540, 712, T.toca2); dedo(800, 1425, T.toca3); } }
  if (modo === "alquiladas" || modo === "total") { TABLET.visible = true; TABLET.position.set(0, MOS.h, 0.0); TABLET.rotation.y = 0; const d = pl[1];
    if (modo === "alquiladas") dibujarAlquiladas(t < T.q3 + 0.34 ? 0 : t < T.q3 + 0.56 ? 1 : 2, t >= T.aviso); else { const k = t >= T.total ? 14 : Math.max(2, Math.round(14 * sg(t, T.q3b + 0.05, T.total))); dibujarTotal(k, t >= T.total); }
    TABLET.updateMatrixWorld(true); const [, H] = TABLET.userData.tam; camPantalla(TABLET.userData.pivote, V3(0, H * 0.53, 0.0065), V3(0, 0, 1), H, lerp(0.69, 0.71, eio(sg(t, d, d + 2))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.3)))); }
  if (pa === "C") { poner3(VAL_1, 0.215, -0.1, -0.16); VAL_1.scale.setScalar(0.86); } else VAL_1.scale.setScalar(1);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : ti < 0.2 ? 1 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 60, minY = 380, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, t0 < 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1640, sobre); };
    if (pa === "P1") { habla("w1", walter, T.w1, { dx: 90, hasta: T.g2 - 0.04 }); habla("g2", gustavo, T.g2, { dx: -40, hasta: T.w3 - 0.04 }); habla("w3", walter, T.w3, { dx: -60 }); }
    if (pa === "P2") habla("g4", gustavo, T.g4, { minY: 300 });
    if (pa === "P2w") habla("w5", walter, T.w5, { minY: 240 });
    if (pa === "P3") habla("s6", susana, T.s6, { dx: -50 });
    if (pa === "P4") habla("w7", walter, T.w7, { minY: 300 });
    if (pa === "P4i") { const u = eo(sg(t, T.p4i + 0.16, T.p4i + 0.4)); if (t > T.p4i + 0.12) { const [hx, hy] = enPantalla(AGU); ponerGuia(GUIA, 330, 1310, hx - 46, hy + 52, u); } rot("agu", T.p4i + 0.12, 1380); }
    if (pa === "P5") { rot("p5a", T.rot1, 1530, 540, T.rot2); rot("p5b", T.rot2, 1530); }
    if (pa === "Q2") { habla("w1", walter, T.w1b, { dx: 90, hasta: T.g2b - 0.04 }); habla("g2", gustavo, T.g2b, { dx: -40, hasta: T.w9 - 0.04 }); habla("w9", walter, T.w9, { dx: -10, hasta: T.rotv + 0.35 }); rot("q2", T.rotv, 1470, 720); }
    if (pa === "Q2s") habla("s10", susana, T.s10, { dx: 260 });
    if (pa === "Q4") { habla("w1", walter, T.w1c, { dx: 90, hasta: T.g2c - 0.04 }); habla("g2", gustavo, T.g2c, { dx: -40, hasta: T.w3c - 0.04 }); habla("w3", walter, T.w3c, { dx: -60 }); }
    if (pa === "Q4g") habla("g11", gustavo, T.g11, { minY: 260 });
    if (pa === "Q4w") habla("w12", walter, T.w12, { minY: 300 });
    if (pa === "Q4i") ponerGlobo(GL.w12, 540, 430, 1, null, 1);
    if (pa === "Q4h") habla("g13", gustavo, T.g13, { minY: 300 });
    if (pa === "Q4f") habla("w14", walter, T.w14, { dx: 60 });
  }
  renderer.render(scene, camera);
}
function ponerManoAb(H, per, i, y, z) { per.raiz.updateMatrixWorld(true); const b = per.brazos[i]; b.mano.visible = false; H.visible = true; H.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z); H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); H.updateMatrixWorld(true); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
