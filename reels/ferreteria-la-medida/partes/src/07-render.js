// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const CAMV = () => camera.position.clone();
const dirDe = (per, x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);
function luces(l) {
  // ent: la luz de la calle entra por la puerta (contraluz) y el local rellena de frente · most: luz de frente · casa: noche, cálida
  sol.color.set(0xfff6ea); cielo.color.set(0xf8faf6); cielo.groundColor.set(0x8a8678); relleno.color.set(0xf4f6ff); scene.environmentIntensity = 0.45;
  const X = l === "most" ? XG : l === "sierra" ? XS : l === "casa" || l === "hueco" ? XL : 0;
  if (l === "hueco") { sol.position.set(X + 1.2, 4.2, -4.5); sol.target.position.set(X, 1, 0.4); sol.intensity = 1.2; sol.color.set(0xffe9c8); cielo.intensity = 1.5; relleno.position.set(X - 1, 2.5, -6); relleno.target.position.set(X, 1.3, 0); relleno.intensity = 0.8; rim.position.set(X - 2, 4, 5); rim.intensity = 0.4; }
  else { sol.position.set(X + 2.4, 5.4, 6.4); sol.target.position.set(X, 0.9, -0.3); sol.intensity = l === "casa" ? 1.35 : 1.5; if (l === "casa") sol.color.set(0xffe9c8); cielo.intensity = 1.7; relleno.position.set(X + 1.5, 3.2, 9); relleno.target.position.set(X, 1, 0); relleno.intensity = 0.8; rim.position.set(X - 3, 5, -8); rim.intensity = 0.6; }
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld(); rim.target.position.set(X, 1, 0); rim.target.updateMatrixWorld();
}
scene.add(rim.target);
const NADA = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of [...Object.values(MG), ...Object.values(PAL), ...Object.values(TB), ...RAYAS, ATRIL, CORTA.a, CORTA.b, ASERRIN, CINTA, HOJA, CEL, TABLET]) o.visible = false; ENT.visible = MOST.visible = SIE.visible = LIV.visible = false; };
const ponerP = (per, pr) => { per._pr = pr; if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
const LUGAR_DE = (pa) => ["P1g", "P4", "P4g", "Q2t", "Q2g", "Q2e", "Q3g", "Q3o", "Q4g", "Q4p", "C"].includes(pa) ? "most" : ["P3", "P3k"].includes(pa) ? "sierra" : pa === "Q1" ? "hueco" : ["Q1b", "Q1c", "Q1d", "Q3h"].includes(pa) ? "casa" : "ent";
const off = (per, x, y, z) => V3(x, y, z).applyQuaternion(per.cuerpo.getWorldQuaternion(new THREE.Quaternion()));   // sin normalizar
// la cinta en la mano i de per: el cuerpo asoma arriba del puño
function cintaEnMano(per, i, H, sub = 0.05) { ponerMano(H, per, i, dirDe(per, 0, 0.75, 0.65), dirDe(per, i === 0 ? -1 : 1, 0, 0.2)); CINTA.visible = true; const p = H.localToWorld(V3(0, 0.1, 0.055)); CINTA.position.copy(p); CINTA.quaternion.copy(per.cuerpo.getWorldQuaternion(new THREE.Quaternion())); CINTA.position.y += sub; }
// la tabla parada que Walter lleva abajo del brazo izquierdo
function tablaAlBrazo(T_, sube = 0) { T_.visible = true; walter.raiz.updateMatrixWorld(true); T_.position.copy(walter.cuerpo.localToWorld(V3(0.43, 0.26 + sube, -0.1))); T_.quaternion.copy(walter.cuerpo.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2 - 0.12))); ponerMano(MG.tab, walter, 0, dirDe(walter, 0.42, -0.25, -0.9), dirDe(walter, -1, 0, -0.35), 1.1); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", lugar = LUGAR_DE(pa);
  NADA(); luces(lugar); ENT.visible = lugar === "ent"; MOST.visible = lugar === "most"; SIE.visible = lugar === "sierra"; LIV.visible = lugar === "casa" || lugar === "hueco"; LIVF.visible = lugar === "casa"; LIVO.visible = lugar === "hueco"; LIV.scale.x = lugar === "hueco" ? -1 : 1; LIV.position.x = lugar === "hueco" ? 2 * XL : 0; LIV.updateMatrixWorld(true);   // visto desde adentro del hueco va espejado: la heladera queda del mismo lado que en el corte siguiente
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t, ["P1", "P2", "P2u", "P2b", "P3w", "P3x", "P4f", "Q3", "Q3w", "Q3s", "Q3e", "Q4", "Q4a"].includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  if (!inserto) { ponerP(walter, poseWalter(t, pa)); ponerP(susana, poseSusana(t, pa)); ponerP(graciela, poseGraciela(t, pa)); ponerP(gustavo, poseGustavo(t, pa)); }
  const W = walter._pr, G = gustavo._pr, S = susana._pr;
  // ---- las manos ----
  if (walter.raiz.visible) { if (W.palma != null) ponerPalmas("w", walter, W); if (W.pinza) ponerMano(MG.pin, walter, 1, dirDe(walter, -0.12, 1, 0.12), dirDe(walter, 0.2, 0.0, 1), 1.4); if (W.tabla) tablaAlBrazo(pa === "P3w" ? TB.crudo : TB.corta, pa === "P3d" ? 0.12 : 0); }
  if (susana.raiz.visible) { if (S.palma0 != null) ponerPalmas("s", susana, S); if (S.altura) { ponerMano(PAL.s0, susana, 0, dirDe(susana, -0.75, 0, 0.66), dirDe(susana, 0, 1, 0.15), 1.15); ponerMano(PAL.s1, susana, 1, dirDe(susana, 0.75, 0, 0.66), dirDe(susana, 0, -1, 0.15), 1.15); } }
  if (graciela.raiz.visible) ponerPalmas("c", graciela, graciela._pr, 1.35);
  if (gustavo.raiz.visible) {
    if (G.cinta) cintaEnMano(gustavo, 1, MG.cin); if (G.cintaI) cintaEnMano(gustavo, 0, MG.cin);
    if (G.indice === 1) ponerMano(MG.ind, gustavo, 1, dirDe(gustavo, 0.12, 1, 0.05), dirDe(gustavo, 0.3, 0, -1)); if (G.indice === 0) ponerMano(MG.ind, gustavo, 0, DEDO_D, DEDO_N.clone().negate(), 1.05);
    if (G.ofrece) { for (const i of [0, 1]) ponerMano(PAL["g" + i], gustavo, i, dirDe(gustavo, i ? 0.15 : -0.15, 0.75, 0.65), dirDe(gustavo, i ? 1 : -1, 0, 0.2), 1.2); const b = TB.walter; b.visible = true; b.position.copy(gustavo.cuerpo.localToWorld(V3(0, 0.0, 0.5))); b.position.y = (PAL.g0.localToWorld(V3(0, 0.1, 0)).y + PAL.g1.localToWorld(V3(0, 0.1, 0)).y) / 2; b.scale.set(0.86, 1, 1); b.rotation.set(-0.1, 0, 0); }
    if (G.tablon) [["crudo", 0], ["corta", 1]].forEach(([k, i]) => { const b = TB[k]; b.visible = true; b.position.set(XG + 0.42 - i * 0.06, MOS.h + 0.02 + i * 0.034, -0.08 + i * 0.02); b.rotation.set(-Math.PI / 2, 0, 0.12 - i * 0.2); });
  }
  const palma = (k, i) => PAL[k + i].localToWorld(V3(0, 0.1, 0.03));
  // ---- la medida en el aire: de palma a palma mientras se cuida; se cae cuando levanta los brazos. En Q4 no está: es un abrazo ----
  if (["P1", "P1w", "P1d", "P2", "P4f"].includes(pa)) rayas(0, palma("w", 1), palma("w", 0));
  if (pa === "P2u" && t < T.p2u + 0.75) { const m = MEDIDA(), f = (v) => walter.cuerpo.localToWorld(V3(v[0], v[1] + 0.07, v[2] + 0.07)); rayas(0, f([-0.4, 0.4, 0.36]), f([0.4, 0.4, 0.36]), sg(t, T.p2u, T.p2u + 0.7)); void m; }
  if (pa === "P4f") { rayas(1, palma("c", 1), palma("c", 0)); rayas(2, palma("s", 0), palma("s", 1)); }
  // ---- la cinta entre las palmas ----
  if (pa === "P2i" || pa === "Q4a") { const c = cajaCinta(pa), b = palma("w", 0); CINTA.visible = true; CINTA.position.copy(c); CINTA.rotation.set(0, 0, 0); CINTA.scale.setScalar(1.15); const a = c.clone().add(V3(0.066, -0.02, 0)), f = V3(b.x, a.y, c.z); hoja(a, a.clone().lerp(f, Math.max(0.06, G._saca)), 0.075); } else CINTA.scale.setScalar(1);
  if (pa === "Q1b") { const u = eo(sg(t, T.q1b + 0.02, T.q1b + 0.24)), y = 1.05, z = 0.06; hoja(V3(XL - GAP, y, z), V3(XL - GAP + 2 * GAP * u, y, z), 0.075); ponerMano(MG.cinW, walter, 0, V3(0.3, 0.8, -0.4), V3(0.6, 0, -0.8)); CINTA.visible = true; CINTA.position.set(XL - GAP + 0.0, y + 0.02, z + 0.07); CINTA.rotation.set(0, 0, 0); }
  // ---- el estante entre las manos (Q3e): Gustavo se lo alcanza en Q3o y acá ya lo tiene ----
  if (pa === "Q3e") { const b = TB.walter; b.visible = true; b.scale.set(1, 1, 1); b.position.copy(walter.cuerpo.localToWorld(V3(0, 0.468, 0.45))); b.rotation.set(-0.12, 0, 0); }
  // ---- la sierra ----
  if (lugar === "sierra") {
    const a = pl[1], k = pa === "P3" ? T.cae1 : T.cae2, u = sg(t, a - 0.1, k); DISCO.rotation.z = -t * 41; const z = lerp(0.3, -0.06, eio(u)); CORTA.a.visible = CORTA.b.visible = true; CORTA.a.position.set(XC - 0.012 - 0.35, YM + 0.017, z); CORTA.a.rotation.set(0, 0, 0);
    // el pedacito salta, cae sobre la mesa, rebota una vez y queda ahí
    const c = sg(t, k, k + 0.24), d = sg(t, k + 0.24, k + 0.36); CORTA.b.position.set(XC + 0.048 + 0.17 * eo(c) + 0.03 * d, YM + 0.019 + 0.075 * 4 * c * (1 - c) + 0.016 * 4 * d * (1 - d), z + 0.14 * c); CORTA.b.rotation.set(0, 0.5 * c + 0.12 * d, -0.55 * Math.sin(Math.PI * c));
    ASERRIN.visible = true; const m4 = new THREE.Matrix4(); semilla = 333; for (let i = 0; i < 40; i++) { const f = az(), v = az(), w = az(), L = 0.36, n = Math.floor((t - a) / L + f), ini = a + (n - f) * L, q = (t - ini) / L, on = ini < k ? 1 : 0; m4.makeScale(on, on, on); m4.setPosition(XC + (v - 0.5) * 0.2 * (0.3 + q), YM + 0.03 + 0.34 * q * (0.5 + w * 0.5) - 0.3 * q * q, 0.1 + 0.42 * q); ASERRIN.setMatrixAt(i, m4); } ASERRIN.instanceMatrix.needsUpdate = true;
  }
  // ---- Q2e: los tres estantes con su etiqueta, uno arriba del otro ----
  if (pa === "Q2e") { ATRIL.visible = true; ["walter", "susana", "graciela"].forEach((k, i) => { const b = TB[k], u = eo(sg(t, T.cae3[i] - 0.12, T.cae3[i])); b.visible = u > 0.02; b.scale.set(1, 1, 1); b.position.set(XG, YE[k] + b.userData.h / 2 + 0.12 * (1 - u), 0.075); b.rotation.set(-0.03, 0, 0); }); }
  // ---- Q3h: el estante entra en el hueco ----
  for (const k in TB) if (TB[k].userData.etiq) TB[k].userData.etiq.visible = pa !== "Q3h";   // de canto la etiqueta no se lee: la medida la dice el rótulo
  if (pa === "Q3h") { const u = eo(sg(t, T.q3h, T.toc)), b = TB.walter; b.visible = true; b.scale.set(0.998, 1, 1); b.position.set(XL, 1.2, lerp(0.4, -0.32, u)); b.rotation.set(-Math.PI / 2, 0, 0); }
  if (pa === "C") { const b = TB.vert; b.visible = true; b.position.set(XG - 0.225, MOS.h + 0.41, -0.1); b.rotation.set(-0.06, 0.12, 0); }
  // ---- la tablet y el celular ----
  if (pa === "Q2t" || pa === "Q2g") { TABLET.visible = true; if (pa === "Q2g") ponTabPared(); else { TABLET.position.copy(TAB_POS); TABLET.rotation.set(0, 0, 0); TABLET.scale.setScalar(1); TABLET.userData.pivote.rotation.x = -0.3; } dibujarOrden(pa === "Q2g" ? 2 : t < T.q2t + 0.2 ? 0 : t < T.q2t + 0.38 ? 1 : 2); }
  if (inserto) {
    const d = pl[1];
    if (pa === "Q2t") { TABLET.updateMatrixWorld(true); const [, H] = TABLET.userData.tam; camPantalla(TABLET.userData.pivote, V3(0, H * 0.55, 0.0065), V3(0, 0, 1), H, lerp(0.64, 0.66, eio(sg(t, d, d + 1.2))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.3)))); }
    else { CEL.visible = true; CEL.position.set(XL, 1.45, 1.4); CEL.rotation.set(0, 0, 0); camPantalla(CEL, V3(0, 0, 0), V3(0, 0, 1), CH * KC, 0.885, 40, t, 0.04 * (1 - eo(sg(t, d, d + 0.28))));
      if (pa === "Q1c") dibujarMedida("82".slice(0, t < T.anc ? 0 : t < T.anc + 0.12 ? 1 : 2), "25".slice(0, t < T.fon ? 0 : t < T.fon + 0.12 ? 1 : 2), Math.round(12 * eio(sg(t, T.anc + 0.14, T.anc + 0.4))) / 12, Math.round(12 * eio(sg(t, T.fon + 0.14, T.fon + 0.4))) / 12);
      else dibujarCompra(1, t < T.toca ? 0 : Math.max(0.02, Math.round(10 * sg(t, T.toca, T.toca + 0.3)) / 10), t >= T.listo); }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : ti < 0.2 ? 1 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 80, minY = 285, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, t0 < 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1640, sobre); };
    if (pa === "P1") habla("w1", walter, T.w1, { minY: 495, sobre: 46 });
    if (pa === "P1g") habla("g2", gustavo, T.g2);
    if (pa === "P1w") habla("w3", walter, T.w3);
    if (pa === "P2") habla("s4", susana, T.s4, { dx: -60 });
    if (pa === "P2u") habla("w5", walter, T.w5, { sobre: 190, hasta: fin_("w5") + 0.12 });
    if (pa === "P2b") habla("w6", walter, T.w6);
    if (pa === "P2s") habla("s7", susana, T.s7);
    if (pa === "P2i") rot("r84", T.p2i + 0.3, 1500);
    if (pa === "P3w") habla("w8", walter, T.w8, { minY: 400 });
    if (pa === "P3x") habla("w9", walter, T.w9, { minY: 400 });
    if (pa === "P3d") { habla("g10", gustavo, T.g10); rot("plata", T.rot, 1540); }
    if (pa === "P4") habla("g11", gustavo, T.g11);
    if (pa === "Q1b") habla("w13", walter, T.w13);
    if (pa === "Q2g") habla("g14", gustavo, T.g14);
    if (pa === "Q3w") habla("w15", walter, T.w15, { minY: 420 });
    if (pa === "Q3s") habla("s4", susana, T.s4b, { dx: -60 });
    if (pa === "Q3e") habla("w6", walter, T.w6b, { minY: 420 });
    if (pa === "Q3h") rot("hueco", T.toc + 0.1, 1480);
    if (pa === "Q4g") habla("g16", gustavo, T.g16);
    if (pa === "Q4w") habla("w17", walter, T.w17);
    if (pa === "Q4p") habla("g18", gustavo, T.g18);
  }
  renderer.render(scene, camera);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => (p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null), ma = (H) => (H.visible ? enPantalla(H.localToWorld(V3(0, 0.09, 0))).map((v) => Math.round(v)) : null); return { plano: planoActual, avisos: AVISOS.slice(), wal: cab(walter), gus: cab(gustavo), sus: cab(susana), gra: cab(graciela), palI: ma(PAL.w0), palD: ma(PAL.w1) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
