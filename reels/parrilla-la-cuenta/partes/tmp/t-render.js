// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const ZOOM_I = { carolina: 1.06, falta: 1.06, entre6: 1.1, pagado: 1.1 };
const FILETE = SET.children.filter((o) => o.isMesh && o.material === M.g);   // el filete verde del mostrador asomaba suelto en el cierre
const CAMV = () => camera.position.clone();
const haciaC = (p) => CAMV().sub(p).normalize();
function palma(P, per, i, k, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.set((P.scale.x < 0 ? -1 : 1) * k, k, k); P.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); orientar(P, dir, frente); P.translateY(-0.03 * k); }
const frenteDe = (per) => (per.raiz.updateMatrixWorld(true), V3(0, 0, 1).transformDirection(per.cuerpo.matrixWorld));
// un celular en la mano (o entre las dos), la pantalla hacia `f`
function celEn(c, per, i, f, up = V3(0, 1, 0), sube = 0.05) { const h = i === 2 ? manoPos(per, 0).add(manoPos(per, 1)).multiplyScalar(0.5) : manoPos(per, i); c.visible = true; orientar(c, up, f); c.position.copy(h).addScaledVector(up, sube).addScaledVector(f, 0.045); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string";
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (pa === "P2i") { camera.up.set(0, 0, -1); camera.lookAt(0.02, 0.76, camera.position.z - 0.1); }
  camera.updateMatrixWorld(true);
  // ---- luz, fuego, humo ----
  const enPuerta = ["P3", "P3f", "P3s", "P5", "Q4d"].includes(pa); if (pa === "C") ponerSol(-1.3, -0.4); else ponerSol(enPuerta ? 1.2 : 0, enPuerta ? -1.6 : 1.0);
  brasaL.intensity = 2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17);
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = pa !== "C"; });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = f < 0.8; });
  // ---- la puerta ----
  PUERTA_HOJA.rotation.y = pa === "P3s" ? 1.75 * eo(sg(t, T.p3s - 0.3, T.p3s + 0.15)) : pa === "P5" ? 1.6 : 0;
  ESPERAN.visible = ["P1", "Q1", "P1m", "P2t", "Q3t"].includes(pa);
  // ---- la mesa ----
  const nueva = parte2 && t >= T.q5;
  TECHO.visible = camera.position.y < 2.6; PARED_ALTA.visible = !TECHO.visible;
  const conMesa = !inserto; MESA8.visible = conMesa; USADA.visible = !nueva; PROVO.visible = !nueva; TENS.forEach((o) => (o.visible = !nueva)); COPA_L.visible = COPA_S.visible = !nueva;
  CARTELITO.visible = parte2 && pa !== "Q3c" && pa !== "Q5g" && pa !== "Q2"; { const g = pa === "Q1c"; CARTELITO.scale.setScalar(g ? 1.35 : 1); CARTELITO.position.set(g ? -0.02 : -0.2, TY, g ? 1.45 : 1.86); CARTELITO.rotation.y = g ? 2.88 : 0; USADA.visible = !nueva && !g; if (g) { COPA_L.visible = COPA_S.visible = false; PROVO.visible = false; TENS.forEach((o) => (o.visible = false)); TEN_P.visible = false; } } BILLETE.visible = !parte2 && pa !== "P2i"; BILLETE.rotation.y = pa === "P4" ? 2.6 : -0.35; CALC_P.material.map = !parte2 && t > T.f10 + 0.35 ? CALC_B : CALC_A; LAMPG.visible = !["C", "P3", "Q4d"].includes(pa); LUCES.forEach((l) => (l.visible = LAMPG.visible)); SILLAS_ARRIBA.visible = false; TEN_P.visible = parte2 && !nueva && pa !== "Q1c";
  BOTE8.visible = pa !== "P4s" && pa !== "P2e" && pa !== "Q3c" && pa !== "Q2"; SILLAS8.perez.visible = pa !== "Q3c"; SILLAS8.walter.visible = pa !== "C"; SILLAS8.jimena.visible = !nueva;  SIFON8.visible = !["P4", "P2i", "Q3c", "Q1c"].includes(pa);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [PALMA_G, PALMA_F, PALMA_P, PINZA, TICKET, CALC, LIBRETITA, PROV_LL, VAPOR, COPA_W, ...CELS.map((c) => c[1])]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  if (!inserto) {
    const quienes = { P1: CINCO, Q1: CINCO, P1m: CINCO, P2t: CINCO, Q3t: CINCO, P1w: ["walter"], Q1w: ["walter"], P2s: ["susana"], P4s: ["susana"], P2e: ["susana"] }[pa] || [];
    for (const k of quienes) ponerP(PJ[k], poseMesa(k, t, pa));
    ponerP(fabian, poseFabian(t, pa)); ponerP(raul, poseRaul(t, pa)); ponerP(perez, posePerez(t, pa));
    if (["P3", "P3s", "Q4d", "Q5"].includes(pa)) for (const k of Object.keys(FILA)) ponerP(k === "graciela" && pa === "Q5" ? gracSent : PJ[k], poseFila(k, t, pa));
    if (pa === "Q5g") ponerP(graciela, poseFila("graciela", t, pa));
  }
  // ---- utilería en las manos ----
  const fabTicket = ["P1", "P1f", "P2", "P2d", "P3", "P3f", "P5f"].includes(pa);
  if (fabTicket) {
    const h = manoPos(fabian, 1), f = haciaC(h); TICKET.visible = true; TICKET.position.copy(h).addScaledVector(f, 0.02).add(V3(0, -0.05, 0)); orientar(TICKET, V3(0.03 * Math.sin(t * 2.3), 1, 0), f);
    const c = manoPos(fabian, 0), fc = V3(0, 0.45, 0).add(haciaC(c)).normalize(); CALC.visible = true; CALC.position.copy(c).add(V3(0, 0.09, 0)).addScaledVector(fc, 0.05); orientar(CALC, V3(0, 1, 0), fc);
  }
  if (["Q3f", "Q3p", "Q3c", "Q5", "Q5f"].includes(pa)) celEn(CEL.fabian, fabian, 2, frenteDe(fabian).multiplyScalar(1).add(V3(0, 0.25, 0)).multiplyScalar(-1).normalize(), V3(0, 1, 0).addScaledVector(frenteDe(fabian), 0.3).normalize(), 0.11);
  if (pa === "Q5x") celEn(CEL.fabian, fabian, 1, haciaC(manoPos(fabian, 1)).multiplyScalar(-1), V3(0.12, 1, 0), 0.09);
  if (pa === "Q1c") palma(PALMA_F, fabian, 1, 1.2, V3(0.85, -0.35, -0.25), V3(0.2, 0.8, -0.6));
  if (pa === "Q1" || pa === "Q3t") celEn(CEL.perez, perez, 2, frenteDe(perez).multiplyScalar(-1).add(V3(0, 0.5, 0)).normalize(), V3(0, 1, 0), 0.08);
  if (pa === "Q4d" && t > T.f20 - 0.02) palma(PALMA_F, fabian, 1, 1.25, V3(0.2, 0.1, 1), V3(0.2, 1, 0.2));
  if (pa === "Q5g") palma(PALMA_G, graciela, 1, 1.25, V3(0, 1, 0), haciaC(manoPos(graciela, 1)));
  if (pa === "Q2") { const h = manoPos(perez, 1); celEn(CEL.perez, perez, 1, haciaC(h), V3(0, 1, 0), 0.15); }
  // la copa de Walter: en la mano (P1 y P1w) y después detrás del sifón
  const COPA_FIN = V3(-0.17, TY, 0.44);
  if (USADA.visible && conMesa) {
    COPA_W.visible = true; COPA_W.rotation.set(0, 0, 0);
    const enMano = ((pa === "P1" || pa === "P1w") && t < T.baja + 0.3) || pa === "Q1w";
    if (enMano) COPA_W.position.copy(manoPos(walter, 1)).add(V3(0.0, -0.09, 0)).addScaledVector(haciaC(manoPos(walter, 1)), 0.055); else COPA_W.position.copy(COPA_FIN);
    if (enMano) COPA_W.position.y = Math.max(COPA_W.position.y, TY);
    if (pa === "P1w" && enMano) COPA_W.position.lerp(COPA_FIN, eio(sg(t, T.baja + 0.14, T.baja + 0.3)));
  }
  if (pa === "Q3t") for (const k of CINCO) { const c = CEL[k]; if (!c) continue; const s = LADO[k]; c.visible = true; c.position.set(s ? s * 0.28 : -0.2, TY + 0.012, ASI[k].z + (s ? -0.2 : 0.4)); c.rotation.set(-Math.PI / 2, 0, s * 1.3); }
  if (pa === "P4" || pa === "P4r") { const h = manoPos(raul, 1); PINZA.visible = true; PINZA.position.copy(h); orientar(PINZA, V3(-0.15, 1, 0), haciaC(h)); }
  if (pa === "C") { const h = manoPos(raul, 0); PROV_LL.visible = true; PROV_LL.scale.setScalar(0.9); PROV_LL.position.copy(h).add(V3(0.0, 0.07, 0.03)); PROV_LL.rotation.set(0.72, 0, 0); VAPOR.visible = true; VAPOR.scale.setScalar(1.7); VAPOR.position.copy(PROV_LL.position).add(V3(0, 0.08, 0)); VAPOR.userData.actualizar(t, 0.8); }
  FILETE.forEach((m) => (m.visible = pa !== "C"));
  PROV_PORT.visible = LIMPIO && pa === "C"; if (PROV_PORT.visible) { PROV_LL.visible = VAPOR.visible = false; PROV_PORT.position.copy(manoPos(raul, 0)).add(V3(0.03, 0.1, 0.1)); PROV_PORT.rotation.set(1.0, 0, 0); PROV_PORT.scale.setScalar(1.05); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) { ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true); ponerInserto(pl[2], { carolina: dibCarolina, falta: dibFalta, entre6: dibEntre6, pagado: dibPagado }[pl[2]], t, ZOOM_I[pl[2]] + 0.02 * eio(sg(t, pl[1], pl[1] + 1.6))); }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of [...GUIAS, TJ_PEREZ, TJ_PAGO]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const guia = (i, ti, x0, y0, w) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 100, dual = false, minY = 240, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const off = (g, e, y) => ponerGlobo(g, 540, y, e, null, 1);
    if (pa === "P1" && t >= T.l1 - 0.04) hablarAbajo(GL.l1, leandro, ent(T.l1 - 0.04), 1570, -150);
    if (pa === "P1f") habla("f2", fabian, T.f2);
    if (pa === "P1m") habla("c3", carolina, T.c3);
    if (pa === "P1w") habla("w4", walter, T.w4);
    if (pa === "P2") habla("f5", fabian, T.f5);
    if (pa === "P2s") habla("s6", susana, T.s6);
    if (pa === "P2d") habla("f7", fabian, T.f7);
    if (pa === "P2e") habla("s8", susana, T.s8);
    if (pa === "P3") habla("g9", graciela, T.g9, { minY: 330, sobre: 230 });
    if (pa === "P3f") { habla("f10", fabian, T.f10, { hasta: T.rot1 }); rot("faltan", T.rot1, 1500); }
    if (pa === "P3s") rot("fila", T.rot2, 1440);
    if (pa === "P4") habla("r11", raul, T.r11);
    if (pa === "P4s") habla("s12", susana, T.s12);
    if (pa === "P4r") habla("r13", raul, T.r13);
    if (pa === "P5") habla("p14", perez, T.p14, { dual: true });
    if (pa === "Q1" && t >= T.l1b - 0.04) hablarAbajo(GL.l1, leandro, ent(T.l1b - 0.04), 1570, -200);
    if (pa === "Q1c") { habla("f16", fabian, T.f16); rot("codigo", T.rotC, 1560, 770); }
    if (pa === "Q1w") { habla("w17", walter, T.w17, { dual: true }); rot("vino", T.rotV, 1480); }
    if (pa === "Q2") { if (t >= T.pago - 0.04) ponerGlobo(TJ_PAGO, 540, 1430, ent(T.pago - 0.04), null, 2); }
    if (pa === "Q3") rot("mozo", T.falta + 0.4, 1540);
    if (pa === "Q3f") habla("f5", fabian, T.f5b);
    if (pa === "Q3t") { if (t >= T.marcaP - 0.02) ponerGlobo(TJ_PEREZ, 445, 1510, ent(T.marcaP - 0.02), null, 2); }
    if (pa === "Q3p") habla("f18", fabian, T.f18);
    if (pa === "Q3c") habla("f19", fabian, T.f19);
    if (pa === "Q4d") { habla("g9", graciela, T.g9b, { minY: 330, sobre: 210, hasta: T.f20 - 0.05 }); habla("f20", fabian, T.f20, { minY: 330, sobre: 170 }); rot("q4", T.rotQ4, 1560); }
    if (pa === "Q5" && t >= T.g21 - 0.04) hablarAbajo(GL.g21, gracSent, ent(T.g21 - 0.04), 1570, -150);
    if (pa === "Q5f") habla("f5", fabian, T.f5c);
    if (pa === "Q5g") habla("g22", graciela, T.g22, { dual: true });
    if (pa === "Q5x") habla("f23", fabian, T.f23);
  }
  renderer.render(scene, camera);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
