// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
function palma(P, per, i, k, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.set(k, k, k); P.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); orientar(P, dir, frente); P.translateY(-0.03 * k); }
const PCAR = V3(0, 0, 0);
function ponerCarrito(pa) { const [a, b, g] = CARR_DE(pa), p = AW(a, 0, b); CARRO.position.set(p.x, 0, p.z); CARRO.rotation.y = g; CARRO.updateMatrixWorld(true); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string";
  sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5);
  // ---- autos y elevador ----
  ponerElevador(H_ELEV, 0); autoG.position.set(LX, Y_GRAC, LZ);
  const uw = autoW.userData; let yW = 0, rzW = 0;
  { const tc = pa === "P2c" ? T.crac : pa === "Q3c" ? T.crac2 : null; if (tc !== null) { const u = sg(t, tc + 0.42, tc + 0.95); if (u > 0 && u < 1) yW = -0.012 * Math.exp(-u * 4) * Math.sin(u * 20); } }
  autoW.position.set(CARW.x, yW, CARW.z); autoW.rotation.set(0, CARW.giro, rzW); autoW.updateMatrixWorld(true);
  uw.patentes.forEach((o) => (o.visible = true));
  pilotoI(!["P1", "P1o", "Q1", "Q1o", "Q1t", "Q2"].includes(pa) || (pa === "P1" && (en(t, T.push + 0.42, T.push + 0.5) || en(t, T.push + 0.58, T.push + 0.62))), t < T.q4);   // el falso contacto: amaga a prender y se apaga
  // el vidrio: abajo salvo en P2d / P2o y sus gemelas; los de la puerta y el lateral de adelante no se dibujan (los reemplaza VID)
  const cerrado = ["P2d", "P2o", "Q3d", "Q3o"].includes(pa); VID.visible = cerrado; uw.puerta.children[1].visible = false;
  const abreP = pa === "P2c" || pa === "Q3c"; ABIERTO.visible = abreP; MACIZA.visible = PISO_OSC.visible = !abreP; uw.puerta.rotation.y = abreP ? -1.28 : 0; VOL.visible = pa !== "P3w"; APOYA.forEach((o) => (o.visible = !(pa === "P2a" || pa === "Q3a")));   /* (r1) el gag del asiento, con la puerta abierta */ VIDRIO_W.forEach((v, i) => (v.visible = i > 0));
  // los limpiaparabrisas: en P2a barren como locos, a destiempo; en Q3a parejos
  if (pa === "P2a") ponerLimpia(-0.25 + 0.85 * Math.sin((t - T.p2a) * 10.6), -0.1 + 1.0 * Math.sin((t - T.p2a) * 8.3 + 1.7));
  else if (pa === "Q3a") { const u = Math.sin((t - T.q3a) * 8.2); ponerLimpia(0.7 * u - 0.1, 0.7 * u - 0.1); }
  else ponerLimpia(REPOSO_L, REPOSO_L);
  RELOJ.userData.poner(parte2 ? (t >= T.q4 ? 12 : 9) : t >= T.p3 ? 12 : 9, t >= T.q4 ? 20 : 0, 0);
  // ---- el carrito, el bidón, la llave, la tablet ----
  ponerCarrito(pa);
  const abierto = parte2 && t >= T.q3a; BIDON.visible = !abierto; BIDON_AB.visible = TAPA_AB.visible = PREC_AB.visible = abierto;
  BIDON.position.set(-0.27, CAR_H, 0.02); BIDON.rotation.y = 0.0;
  BIDON_AB.position.set(-0.1, CAR_H + 0.151, 0.0); TAPA_AB.position.set(-0.05, CAR_H + 0.029, 0.17); PREC_AB.position.set(0.06, CAR_H, 0.17);
  if (pa === "C") BIDON_AB.visible = false;   // quedaba detrás del cuello de Óscar
  LLAVE_A.position.set(0.02, CAR_H, 0.165); LLAVE_A.rotation.y = 0.35; LLAVE_A.visible = !abierto;
  tablet.visible = parte2; { const p = CARRO.localToWorld(V3(0.24, CAR_H, 0.0)); tablet.position.copy(p); tablet.rotation.set(0, CARRO.rotation.y - 0.1, 0); }
  cel.visible = false; CARRO.visible = true;
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  NUCA.visible = pa === "Q5e" || pa === "Q5"; PALMA_O.visible = PALMA_OD.visible = PALMA_WD.visible = false; RESP.rotation.x = 0;
  const ponerP = (per, pr, k = 1) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.raiz.scale.setScalar(k); per.poner(pr); } };
  if (!inserto) {
    ponerP(oscar, poseOscar(t, pa)); ponerP(maxi, poseMaxi(t, pa));
    const kw = pa.startsWith("P2") || pa.startsWith("Q3") ? ESC_W : 1; walter.raiz.rotation.set(0, 0, 0); walter.raiz.scale.setScalar(kw); ponerP(walter, poseWalter(t, pa), kw);
    if (abreP) RESP.rotation.x = -0.02 - caidaDe(t, pa === "P2c" ? T.crac : T.crac2);
  }
  if (pa === "Q5" && en(t, T.w20 + 0.68, T.seva + 0.14)) palma(PALMA_WD, walter, 1, 1.3, V3(0.22 * Math.sin(t * 14), 1, 0), CAMV().sub(manoPos(walter, 1)));
  if (pa === "C") palma(PALMA_OD, oscar, 1, 1.35, V3(-0.45, 0.85, 0), CAMV().sub(manoPos(oscar, 1)));
  // ---- pantallas ----
  if (parte2) {
    if (t < T.q2) dibujarSuma(sg(t, T.fila - 0.02, T.fila + 0.26), sg(t, T.gira, T.gira + 0.4));
    else if (t < T.q4) { t12 = false; dibujarLista(t >= T.t3 ? 5 : t >= T.t2 ? 4 : t >= T.t1 ? 3 : 2, 0); }
    else if (t < T.q5t) { t12 = true; const n = Math.min(5, Math.floor((t - T.lista) / 0.14) + 1); dibujarLista(Math.max(1, n), sg(t, T.totalQ4 - 0.04, T.totalQ4 + 0.2), n < 5 ? sg(t, T.lista + (n - 1) * 0.14, T.lista + n * 0.14) : sg(t, T.lista + 0.56, T.lista + 0.7), sg(t, T.pavQ4, T.pavQ4 + 0.22)); }
    else dibujarCobrado(sg(t, T.cero - 0.02, T.cero + 0.2));
  }
  if (inserto) {
    const d = pl[1];
    if (pl[2] === "tablet") {
      tablet.updateMatrixWorld(true); const piv = tablet.userData.pivote, [, H] = tablet.userData.tam;
      const q4 = pa === "Q4", llena = q4 ? lerp(0.64, 0.7, eio(sg(t, d + 0.6, d + 1.8))) : pa === "Q5t" ? 0.68 : 0.66;
      camPantalla(piv, V3(0, H / 2 + (q4 ? 0.055 : pa === "Q1t" ? -0.03 : 0.0), 0.0065), V3(0, 0, 1), H, llena, 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.5))));
    } else if (pl[2] === "cel") {
      const p = AW(2.6, 1.32, -0.2); cel.visible = true; CARRO.visible = tablet.visible = false; cel.scale.setScalar(1); cel.position.copy(p); cel.rotation.set(-0.08, 0.12, 0, "YXZ");
      dibujarChat(t >= T.conf + 0.24 ? 2 : t >= T.conf ? 1 : 0, t < T.conf - 0.14 ? -1 : pu(sg(t, T.conf - 0.14, T.conf + 0.32)), sg(t, T.conf + 0.24, T.conf + 0.44));
      camPantalla(cel, V3(0, -0.006, 0.007), V3(0, 0, 1), 0.152, 0.7, 40, t, 0.03 * (1 - eo(sg(t, d, d + 0.5))));
    } else {   // "bidon": el inserto del precinto
      const c = CARRO.localToWorld(V3(-0.25, CAR_H + 0.2, 0.02)), k = eio(sg(t, d, T.p3w)), p = CARRO.localToWorld(V3(-0.2, CAR_H + 0.33, 0.02 + lerp(1.12, 1.0, k)));
      ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, 40], t, true);
    }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const guia = (i, ti, x0, y0, w) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 404, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const desde = (k, t0, cx, cy, w) => { if (t >= t0 - 0.04) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), w ? enPantalla(w) : null, 1); };   // la cola a un punto (el hueco de la ventanilla)
    const MQ = 520;   // debajo del total de la parte 2
    const MP1 = lerp(650, 372, eio(sg(t, T.sube + 0.01, T.sube + 0.16)));   // cuando se va el cartel del rubro, la burbuja sube y libera la cara
    if (pa === "P1" && t < T.push + 0.14) { habla("w1", walter, T.w1, { dual: true, minY: MP1, sobre: 92, hasta: T.w2 - 0.12 }); habla("w2", walter, T.w2, { dual: true, minY: MP1, sobre: 92 }); }
    else if (pa === "P1") { const [g, e] = fase("w2", T.w2); ponerGlobo(g, 540, 420, e, null, 1); }
    if (pa === "P1o") habla("o3", oscar, T.o3, { sobre: 100 });
    if (pa === "P2a") habla("w4", walter, T.w4, { dual: true, sobre: 90 });
    const crac = (tc, hasta) => { if (t >= tc && t < hasta) ponerGlobo(GL.crac, 250, pa === "Q3c" ? 640 : 545, ent(tc), enPantalla(AW(0.55, 0.62, -0.4)), 2); };
    const mano = (k, t0, cy) => { if (t >= t0 - 0.04) ponerGlobo(GL[k], 330, cy, ent(t0 - 0.04), enPantalla(bocaW(walter)), 1); };   // la voz sale de adentro
    if (pa === "P2c") { if (t < T.crac) habla("w5", walter, T.w5, { sobre: 80 }); crac(T.crac, T.w6 - 0.04); mano("w6", T.w6, 560); }
    if (pa === "P2d") { if (t < T.m8 - 0.04) habla("w7", walter, T.w7, { sobre: 120 }); else habla("m8", maxi, T.m8, { sobre: 90 }); if (t >= T.n4) { rot("vent", T.n4, 1380, 540); guia(0, T.n4, 540, 1380 - ROT_.vent.userData.H / 2 - 6, AW(0.95, 1.08, -0.02)); } }
    if (pa === "P2o") habla("o9", oscar, T.o9, { sobre: 100 });
    if (pa === "P3") habla("w10", walter, T.w10, { sobre: 100, minY: 330 });
    if (pa === "P3o") habla("o11", oscar, T.o11, { dual: true, sobre: 100, minY: 250 });
    if (pa === "P3m") habla("m12", maxi, T.m12, { dual: true, sobre: 100, minY: 250 });
    if (t >= T.rot && t < T.rotfin && !parte2) rot("rojo", T.rot, 1420);
    if (pa === "P3w") habla("w13", walter, T.w13, { dual: true, sobre: 100, minY: 250 });
    if (pa === "P3x") rot("cero", T.p3x + 0.02, 1445);
    if (pa === "Q1") habla("w2", walter, T.w2b, { dual: true, sobre: 70, minY: 360 });
    if (pa === "Q1o") habla("o15", oscar, T.o15, { sobre: 100, minY: 250 });
    if (pa === "Q1t") rot("q1", T.rotQ1, 1630);
    if (pa === "Q2") { if (t >= T.w16 - 0.04) ponerGlobo(GL.w16, 540, 1560, ent(T.w16 - 0.04), [420, 1990], 1); };
    if (pa === "Q3c") { crac(T.crac2, T.w17 - 0.04); mano("w17", T.w17, 650); }
    if (pa === "Q3d") { if (t < T.m8b - 0.04) habla("w7", walter, T.w7b, { sobre: 100, minY: MQ }); else habla("m8", maxi, T.m8b, { sobre: 80, minY: MQ }); }
    if (pa === "Q3o") habla("o18", oscar, T.o18, { sobre: 90, minY: MQ });
    if (pa === "Q4" && t >= T.m19 - 0.04) { const [g, e] = fase("m19", T.m19); ponerGlobo(g, 540, 330, e, [200, 20], 1); }   // la cola sale de cuadro: habla Maxi, afuera
    if (pa === "Q5") habla("w20", walter, T.w20, { dual: true, sobre: 100, minY: 250 });
    if (pa === "Q5o") habla("o21", oscar, T.o21, { dual: true, sobre: 100, minY: 250 });
    if (pa === "Q5p") habla("o22", oscar, T.o22, { sobre: 100, minY: 250 });
    if (pa === "Q5w") habla("w23", walter, T.w23, { dual: true, sobre: 100, minY: 250 });
  }
  renderer.render(scene, camera);
}
const VIDRIO_W = []; autoW.userData.cab.children.forEach((o) => { if (o.isMesh && o.material === ML.vidrio && o.position.x > 0.5) VIDRIO_W.push(o); });
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
