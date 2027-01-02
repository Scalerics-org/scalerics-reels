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
  { const L = x0 === XC ? 2.2 : 9, c = sol.shadow.camera; if (c.right !== L) { c.left = c.bottom = -L; c.right = c.top = L; c.updateProjectionMatrix(); } }   // (r2) en la casa, sombra más fina: el cuadro salía en escalones
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
// un poco más de polvo que cae de la caja del taladro (P5)
const CAEN = []; { semilla = 404; for (let i = 0; i < 26; i++) { const m = mesh(new THREE.DodecahedronGeometry(0.006 + az() * 0.009), LAD[i % 3]); m.castShadow = false; EST.add(m); CAEN.push({ m, t0: az() * 1.1, x: (az() - 0.5) * 0.5, v: (az() - 0.5) * 0.12, z: 0.05 + az() * 0.15 }); } }
CEL.traverse((o) => { o.castShadow = false; });
const SUELTOS = [0.0022, 0.0017].map((r) => { const m = mesh(new THREE.DodecahedronGeometry(r), LAD[0]); m.castShadow = false; m.visible = false; CASA.add(m); return m; });   // dos granitos que caen del agujero
const MANOS = [MG.puno, MG.cuI, MG.cuD, MG.ind, MG.indS, MS.walter, ...Object.values(PAL)];
const NADA = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of [...MANOS, TABLET, CEL, CUADRO, CAJA_T, CAJA_H, VAL_1, VAL_2, VAL_C, CHARCO, MANCHA, AGUJERO, CRUZ, NARIZ_G, ...GOTAS, FERR, CASA, EST]) o.visible = false; for (const L of [GRANOS_1, GRANOS_2, GRANOS_3, SALTAN, CAEN, MOTAS]) for (const p of L) p.m.visible = false; for (const L of [COPOS_1, NUBE]) for (const p of L) p.s.visible = false; };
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
    if (ps?.palD) { const b = susana.brazos[1]; susana.raiz.updateMatrixWorld(true); const e = susana.cuerpo.localToWorld(b.codo.position.clone()), m = susana.cuerpo.localToWorld(b.mano.position.clone()), d = m.sub(e).normalize(); ponerMano(MG.indS, susana, 1, d, V3(0.25, -0.5, -0.85)); }   // (r2) la mano sigue al antebrazo;
    if (pg?.toc > 0.25) ponerMano(MG.puno, gustavo, 1, V3(-0.15, -0.25, 1), V3(0, -1, -0.25));
    if (pg?.toc > 0.98) { MG.puno.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(MG.puno, true); MG.puno.position.y += MOS.h + 0.3535 + 0.085 * (1 - pg.golpe) - b.min.y; }   // los nudillos tocan la tapa justo en el golpe
    if (pg?.apoya) for (const i of [0, 1]) if (!(i === 1 && pg.toc > 0.02)) ponerManoAb(PAL["g" + i], gustavo, i, V3(i ? 0.28 : -0.12, -0.12, 1), V3(0, -1, -0.12)); }
  for (const o of FERR.userData.nombre) o.visible = pa !== "C" && pa !== "Q4g" && !LIMPIO;
  // ---- lo que hay en el mostrador ----
  if (pa === "P1" || pa === "P2" || pa === "P2w" || pa === "P4") poner3(CAJA_T, CJ.x + dxc, CJ.z, CJ.giro);
  if (pa === "P3") poner3(CAJA_H, CJ.x - 0.03, CJ.z - 0.02, -0.06);
  if (["Q2", "Q4", "Q4g", "Q4w", "Q4h", "Q4f"].includes(pa)) poner3(VAL_1, CJ.x + dxc, CJ.z, CJ.giro * 0.6);
  if (pa === "Q4g") { poner3(VAL_1, VT.x, VT.z, 0.04); for (const g of [T.toc, T.toc2]) { const d = (t - g) / 0.13; if (d > 0 && d < 1) VAL_1.position.y += 0.009 * Math.sin(Math.PI * d); } }
  if (pa === "Q2s") poner3(VAL_2, CJ.x + 0.01, CJ.z - 0.02, -0.05);
  // ---- EL POLVO ----
  const cj = TAPA_CJ(CAJA_T, 0.5, 0.2, 0.335);
  if (pa === "P1") { ponerGranos(GRANOS_1, t, T.niega, CAB_N, cj); ponerCopos(COPOS_1, t, T.niega, CAB_N, 0.9, 0.95, 0.22); mancha(-0.25, 0.235, 0.8, 0.95 * eio(sg(t, T.niega + 0.55, T.niega + 1.2))); if (LIMPIO) { mancha(-0.25, 0.235, 0.8, 0.9); } }
  if (pa === "P2" || pa === "P2w" || pa === "P4") { ponerGranos(GRANOS_1, 999, 0, CAB_N, cj); mancha(pa === "P2" ? 0.03 : -0.25, 0.235, 0.8, 0.95); }
  if (pa === "P3") mancha(-0.34, 0.255, 0.62, 0.85);      // la de Walter sigue ahí
  if (pa === "Q2") { ponerGranos(GRANOS_2, t, T.nube, CAB_N, TAPA_CJ(VAL_1, 0.5, 0.19, 0.352)); ponerGranos(GRANOS_3, t, T.nube + 0.1, V3(GUS.x - 0.06, CAB_N.y + 0.02, -0.28), null); ponerNube(t, T.nube, CAB_N); mancha(-0.2, 0.22, 1.05, eio(sg(t, T.nube + 0.6, T.nube + 1.2))); NARIZ_G.visible = t > T.nube + 0.35; }
  if (pa === "Q4f") { // LA MOTA: asoma en el borde del pelo, se queda 0,2 s, rueda, cae al mostrador y ahí queda
    walter.raiz.updateMatrixWorld(true); const H0 = walter.cabeza.localToWorld(V3(R0 * 1.03 * Math.cos(0.5), CC0 + R0 * 1.06 * Math.sin(0.5), 0.07)), FIN = V3(CAB_N.x + 0.35, MESA, 0.27);
    for (const p of MOTAS) { const d = t - T.mota - p.dt, k = sg(d, 0, 0.1), c = sg(d, 0.26, T.toca - T.mota), y0 = H0.y + p.r * 0.6; p.m.visible = d > 0; if (d <= 0) continue; const yf = MESA + p.r * 0.62, r_ = sg(c, 0, 0.22);
      p.m.scale.setScalar(p.r * k); p.m.position.set(H0.x + p.dx * 0.5 * (1 - c) + 0.045 * eo(r_) + (FIN.x + p.dx - H0.x - 0.045) * c, lerp(y0, yf, c * c), lerp(H0.z, FIN.z + p.dz, c)); p.m.rotation.set(c * 4, p.dx * 40, -c * 5); } }
  // ---- el agua ----
  if (pa === "P3" || pa === "Q2s") { ponerAgua(susana, t, pa === "P3" ? T.niega3 : null); CHARCO.visible = true; CHARCO.position.set(CJ.x + (pa === "P3" ? -0.06 : -0.04), MESA + 0.001, 0.15); CHARCO.scale.setScalar(pa === "P3" ? lerp(0.92, 1.06, sg(t, T.p3, T.p4)) : 1); }
  // ---- la casa ----
  if (casa) { AGUJERO.visible = ["P4i", "Q4i", "Q1"].includes(pa); AGUJERO.scale.setScalar(pa === "P4i" ? 1 : pa === "Q1" ? 3.6 : 2.9); CRUZ.visible = pa === "Q1"; if (pa === "Q4i") { CUADRO.visible = true; CUADRO.position.set(CRU.x, CRU.y, 0.02); CUADRO.rotation.set(0, 0, 0); } SUELTOS.forEach((m, i) => { const d = t - (T.p4i + [0.55, 0.8][i]); m.visible = pa === "P4i" && d > 0; if (m.visible) m.position.set(AGU.x + [0.004, -0.004][i], AGU.y - 0.008 - 0.9 * d * d, 0.004); }); }
  if (pa === "Q1") { const a = manoPos(walter, 0), b = manoPos(walter, 1), m = a.clone().add(b).multiplyScalar(0.5), g = walter.raiz.rotation.y; CUADRO.visible = true; CUADRO.position.copy(m).add(V3(Math.sin(g) * 0.03, 0.06, Math.cos(g) * 0.03)); CUADRO.rotation.set(-0.06, g, 0.0, "YXZ"); CUADRO.updateMatrixWorld(true);
    for (const [H, i, s] of [[MG.cuI, 0, 1], [MG.cuD, 1, -1]]) { const d = V3(0, 1, 0).transformDirection(CUADRO.matrixWorld), y = V3(0, 0, 1).transformDirection(CUADRO.matrixWorld), p = agarrar(H, walter, i, d, y, 0.016); H.position.add(CUADRO.localToWorld(V3(s * (QW / 2 - 0.004), -0.06, 0)).sub(p)); } }
  // ---- las pantallas ----
  if (modo === "estante") { // baja por los tres pisos y se abre: los seis, para "6 por mes"
    const a = eio(sg(t, T.p5 + 0.3, T.rot2 + 0.15)); ponerCam(lerpV(push(CAM_E1, 0.02 * sg(t, T.p5, T.p5 + 1)), push(CAM_E3, 0.07 * sg(t, T.rot2, P1)), a), t, true); EST.userData.cartel.position.set(XE, 1.72 + PISO_H + 0.06, 0.315); EST.userData.cartel.rotation.z = 0.012 * Math.sin(t * 2.2);
    GOTAS_E.forEach((m, i) => { const f = ((t + i * 0.41) % 0.82) / 0.82, q = f < 0.4 ? 0 : (f - 0.4) * 0.82; m.position.set(m.userData.x, 1.72 - 0.05 - 0.5 * 6 * q * q, 0.335); m.scale.set(0.015 * Math.min(1, f * 3), 0.024 * Math.min(1, f * 3), 0.015 * Math.min(1, f * 3)); m.visible = f > 0.03; });
    CAJAS_E.forEach((g, i) => { const d = (t - T.rot2 - 0.06 - i * 0.055) / 0.2; g.position.y = ESTY(i) + (d > 0 && d < 1 ? 0.028 * Math.sin(Math.PI * d) : 0); });
    CAEN.forEach((p) => { const d = (t - T.rot2 - p.t0 - 0.35); p.m.visible = d > 0 && d < 1; if (d > 0) p.m.position.set(ESTX(0) + p.x + p.v * d, ESTY(0) + 0.35 - 0.5 * 2.6 * d * d, 0.315 + p.z * d); }); }
  if (modo && ["catalogo", "dia", "reserva"].includes(modo)) { CEL.visible = true; CEL.position.set(XC - 0.5, 1.5, 1.2); CEL.rotation.set(0, 0, 0); const d = pl[1];
    if (modo === "catalogo") dibujarCatalogo(sg(t, T.toca1, T.toca1 + 0.34)); if (modo === "dia") dibujarDia(t >= T.toca2 + 0.05, t < T.toca2 + 0.16 ? 0 : t < T.toca2 + 0.3 ? 1 : 2, sg(t, T.toca2, T.toca2 + 0.3), sg(t, T.toca3, T.toca3 + 0.26)); if (modo === "reserva") dibujarReserva(eo(sg(t, d, d + 0.22)));
    camPantalla(CEL, V3(0, -0.005, 0), V3(0, 0, 1), CH * KC, lerp(0.875, 0.89, eio(sg(t, d, d + 2))), 40, t, modo === "catalogo" ? 0 : 0.05 * (1 - eo(sg(t, d, d + 0.25)))); if (modo === "catalogo") { CEL.position.y -= 0.75 * (1 - eo(sg(t, d - 0.05, d + 0.2))); CEL.updateMatrixWorld(true); }   // (r1) entra desde abajo
    const dedo = (X, Y, tt) => { const a = eo(sg(t, tt - 0.28, tt)), b = eio(sg(t, tt + 0.1, tt + 0.34)), q = 1 - a + b; if (q < 0.99) manoEn(MS.walter, CEL.localToWorld(V3((X - CW / 2) * KC, (CH / 2 - Y) * KC, 0.012)).addScaledVector(DIRC(0.35, -0.9, 0.2), 0.55 * q), DIRC(-0.3, 0.9, -0.42), DIRC(0, -0.4, -1), V3(0.043, 0.235, 0.003), 0.8); };
    if (modo === "catalogo") dedo(770, 1165, T.toca1); if (modo === "dia") { dedo(540, 712, T.toca2); dedo(800, 1425, T.toca3); } }
  if (modo === "alquiladas" || modo === "total") { TABLET.visible = true; TABLET.position.set(0, MOS.h, 0.0); TABLET.rotation.y = 0; const d = pl[1];
    if (modo === "alquiladas") dibujarAlquiladas(t < T.tilde1 ? 0 : t < T.tilde2 ? 1 : 2, t >= T.aviso); else { const k = t >= T.total ? 14 : Math.max(2, Math.round(14 * sg(t, T.q3b + 0.05, T.total))); dibujarTotal(k, t >= T.total); }
    TABLET.updateMatrixWorld(true); const [, H] = TABLET.userData.tam; camPantalla(TABLET.userData.pivote, V3(0, H * 0.53, 0.0065), V3(0, 0, 1), H, lerp(0.68, 0.72, sg(t, d, d + 2.4)), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.3)))); }
  if (pa === "C") { poner3(VAL_C, 0.195, -0.1, -0.16); VAL_C.scale.setScalar(0.9); };
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : ti < 0.2 ? 1 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 82, minY = 380, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, t0 < 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1640, sobre); };
    if (pa === "P1") { habla("w1", walter, T.w1, { dx: 90, hasta: T.g2 - 0.04 }); habla("g2", gustavo, T.g2, { dx: -40, hasta: T.w3 - 0.04 }); habla("w3", walter, T.w3, { dx: -60 }); }
    if (pa === "P2") habla("g4", gustavo, T.g4, { minY: 300 });
    if (pa === "P2w") habla("w5", walter, T.w5, { minY: 240 });
    if (pa === "P3") habla("s6", susana, T.s6, { dx: -50 });
    if (pa === "P4") habla("w7", walter, T.w7, { minY: 352 });
    if (pa === "P4i") { const u = eo(sg(t, T.p4i + 0.13, T.p4i + 0.26)); if (t > T.p4i + 0.12) { const [hx, hy] = enPantalla(AGU); ponerGuia(GUIA, 330, 1310, hx - 27, hy + 30, u); } rot("agu", T.p4i + 0.12, 1380); }
    if (pa === "P5") { rot("p5a", T.rot1, 1530, 540, T.rot2); rot("p5b", T.rot2, 1530); }
    if (pa === "Q2") { habla("w1", walter, T.w1b, { dx: 90, hasta: T.g2b - 0.04 }); habla("g2", gustavo, T.g2b, { dx: -40, hasta: T.w9 - 0.04 }); habla("w9", walter, T.w9, { dx: -10, hasta: T.rotv + 0.35 }); rot("q2", T.rotv, 1470, 720); }
    if (pa === "Q2s") habla("s10", susana, T.s10, { dx: 260, sobre: 105 });
    if (pa === "Q4") { habla("w1", walter, T.w1c, { dx: 90, hasta: T.g2c - 0.04 }); habla("g2", gustavo, T.g2c, { dx: -40, hasta: T.w3c - 0.04 }); habla("w3", walter, T.w3c, { dx: -60 }); }
    if (pa === "Q4g") habla("g11", gustavo, T.g11, { minY: 260 });
    if (pa === "Q4w") habla("w12", walter, T.w12, { minY: 300 });
    if (pa === "Q4i") ponerGlobo(GL.w12, 540, 305, 1, null, 1);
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
