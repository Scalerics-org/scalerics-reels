
// =====================================================================================================
// LUGARES Y PLANOS (px, py, pz, mx, my, mz, fov) · cada plano: claves [t, ...cámara] (Catmull-Rom) o null (inserto)
// =====================================================================================================
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const CAM_P1 = [XD + 2.25, 1.1, -0.12, XD + 0.72, 0.98, -0.98, 46];
const CAM_P3 = [XC + 0.55, 1.78, 6.2, XC + 0.0, 1.3, 0.8, 50];
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  P("P1", 0, [[0, ...CAM_P1], [T.para - 0.05, XD + 2.18, 1.1, -0.15, XD + 0.72, 0.99, -0.98, 45], [T.para + 0.4, XD + 2.2, 1.42, -0.12, XD + 0.75, 1.38, -0.95, 44], [T.p2, XD + 2.12, 1.43, -0.16, XD + 0.75, 1.4, -0.96, 43]]);
  P("P2", T.p2, [[T.p2, XD + 2.0, 1.5, -0.3, XD + 0.72, 1.55, -0.98, 40], [T.p2l, XD + 1.95, 1.5, -0.33, XD + 0.72, 1.56, -0.98, 39], [T.p3, XD + 1.85, 1.52, -0.38, XD + 0.72, 1.6, -0.98, 37]]);
  P("P3", T.p3, [[T.p3, ...CAM_P3.slice(0, 3), XC - 0.6, 1.3, 0.8, 50], [T.p3 + 1.0, XC + 0.5, 1.76, 6.05, XC + 0.15, 1.3, 0.8, 49], [T.p3b, XC + 0.5, 1.75, 5.95, XC + 0.15, 1.3, 0.8, 48.5]]);
  P("P3b", T.p3b, [[T.p3b, XC + 1.15, 1.72, 3.55, XC - 0.15, 1.3, 0.7, 44], [T.p3g, XC + 1.08, 1.72, 3.4, XC - 0.15, 1.3, 0.7, 43]]);
  P("P3g", T.p3g, [[T.p3g, XC - 0.02, 1.46, 2.35, XC - 0.05, 1.4, 1.0, 30], [T.p3m, XC - 0.02, 1.46, 2.25, XC - 0.05, 1.41, 1.0, 29]]);
  P("P3m", T.p3m, [[T.p3m, XC + 1.5, 1.6, 4.0, XC + 0.85, 1.45, 2.0, 40], [T.p4, XC + 1.45, 1.6, 3.85, XC + 0.85, 1.45, 2.0, 38]]);
  P("P4", T.p4, [[T.p4, 0.35, 2.0, 2.95, 0.0, 1.0, -3.6, 50], [T.p4b, 0.3, 1.95, 2.6, 0.0, 1.05, -3.6, 48]]);
  P("P4b", T.p4b, [[T.p4b, -0.62, 1.5, -1.25, 0.05, 1.42, -4.35, 34], [P1, -0.58, 1.5, -1.45, 0.05, 1.42, -4.35, 33]]);
  P("Q1", P2, [[P2, ...CAM_P1], [T.q1i - 0.42, XD + 2.18, 1.1, -0.15, XD + 0.72, 0.99, -0.98, 45]]);
  P("Q1i", T.q1i, [[T.q1i, XD + 1.5, 1.15, -0.55, XD + 0.72, 1.0, -0.98, 40]]);
  P("Q2", T.q2, [[T.q2, XG + 0.55, 1.45, 2.45, XG - 0.3, 1.22, 0.2, 40], [T.q2i, XG + 0.5, 1.45, 2.3, XG - 0.3, 1.24, 0.2, 39]]);
  P("Q2i", T.q2i, [[T.q2i, XG + 0.35, 1.45, 1.6, XG - 0.3, 1.35, 0.2, 40]]);
  P("Q2b", T.q2b, [[T.q2b, XG + 0.45, 1.45, 2.55, XG - 0.45, 1.2, 0.0, 42], [T.q3, XG + 0.42, 1.45, 2.42, XG - 0.45, 1.2, 0.0, 41]]);
  P("Q3", T.q3, [[T.q3, XD + 2.0, 1.4, 1.0, XD + 0.3, 0.8, -1.0, 44]]);
  P("Q3p", T.q3p, [[T.q3p, ...CAM_P3], [T.q3d, CAM_P3[0], CAM_P3[1], CAM_P3[2] - 0.15, ...CAM_P3.slice(3, 6), 49]]);
  P("Q3d", T.q3d, [[T.q3d, XD + 0.95, 1.95, CAMA.z0 + 1.65, XD + 0.12, 0.8, CAMA.z0 + 0.5, 36], [T.q4, XD + 0.9, 1.92, CAMA.z0 + 1.55, XD + 0.12, 0.8, CAMA.z0 + 0.5, 35]]);
  P("Q4", T.q4, [[T.q4, 2.45, 1.95, 0.9, -0.1, 1.05, -2.7, 50], [T.q4b, 2.35, 1.92, 0.7, -0.1, 1.05, -2.7, 48]]);
  P("Q4b", T.q4b, [[T.q4b, 0.72, 1.52, -2.15, 0.0, 1.42, -4.35, 34], [T.q4g, 0.68, 1.52, -2.3, 0.0, 1.42, -4.35, 33]]);
  P("Q4g", T.q4g, [[T.q4g, 0.28, 1.5, -2.95, 0.45, 1.36, -1.85, 32], [T.q4c, 0.3, 1.5, -2.85, 0.45, 1.36, -1.85, 31]]);
  P("Q4c", T.q4c, [[T.q4c, 0.6, 1.5, -2.4, 0.0, 1.42, -4.35, 34]]);
  P("C", T.c, [[T.c, 0.3, 1.52, -2.55, 0.0, 1.38, -4.35, 36], [DUR, 0.28, 1.52, -2.75, 0.0, 1.4, -4.35, 35]]);
}
armarPlanos();
const LUGAR = { P1: "dorm", P2: "dorm", Q1: "dorm", Q1i: "dorm", Q3: "dorm", Q3d: "dorm", P3: "calle", P3b: "calle", P3g: "calle", P3m: "calle", Q3p: "calle", P4: "salaM", P4b: "salaM", Q2: "living", Q2i: "living", Q2b: "living", Q4: "salaN", Q4b: "salaN", Q4g: "salaN", Q4c: "salaN", C: "salaN" };
const INSERTO = { P2: "P2", Q1i: "Q1i", Q2i: "Q2i", Q3: "Q3", Q4c: "Q4c" };

// =====================================================================================================
// LUCES POR LUGAR
// =====================================================================================================
const FONDO = { dorm: 0x0b1220, calle: 0x8f98a6, salaM: 0x0b1220, salaN: 0x0b1220, living: 0xe6e1cf };
function luces(lugar) {
  scene.background = new THREE.Color(FONDO[lugar] ?? 0x0b1220);
  luzVelador.intensity = 0; luzVentana.intensity = 0; caraL.intensity = 0; rim.intensity = 0.4;
  cielo.color.set(0xf4f1ea); cielo.groundColor.set(0x2a3040); techoL.color.set(0xfff6ea);
  if (lugar === "dorm") {
    // las 6:10 con lluvia: casi a oscuras, el velador cálido y la luz azulada de la ventana
    scene.environmentIntensity = 0.12; cielo.intensity = 0.55; cielo.color.set(0x8fa0bf); techoL.intensity = 0.25; techoL.color.set(0xaab8d4); relleno.intensity = 0.35; rim.intensity = 0.15;
    luzVelador.intensity = 5.5; luzVentana.intensity = 0.55;
    relleno.position.set(XD + 3, 1.6, 1.5); relleno.target.position.set(XD + 0.6, 1, -1); relleno.target.updateMatrixWorld(); ponerLuz(XD + 0.4, -0.8); return;
  }
  if (lugar === "calle") {
    // mañana gris de lluvia: luz pareja de arriba, fría, sombras suaves
    scene.environmentIntensity = 0.5; cielo.intensity = 1.5; cielo.color.set(0xdfe6ef); cielo.groundColor.set(0x3a404c); techoL.intensity = 0.55; techoL.color.set(0xe8eef6); relleno.intensity = 0.7; rim.intensity = 0.3;
    relleno.position.set(XC, 3, 6); relleno.target.position.set(XC, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(XC, 1.0); return;
  }
  if (lugar === "living") {
    scene.environmentIntensity = 0.45; cielo.intensity = 1.6; techoL.intensity = 1.0; relleno.intensity = 0.55;
    relleno.position.set(XG + 0.5, 2.6, 6); relleno.target.position.set(XG, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(XG, 0.2); return;
  }
  scene.environmentIntensity = 0.35; cielo.intensity = 1.55; techoL.intensity = 1.25; relleno.intensity = 0.65; rim.intensity = 0.4;
  if (lugar === "salaM") { cielo.color.set(0xdde6f2); techoL.color.set(0xe6eef8); cielo.intensity = 1.45; techoL.intensity = 1.1; }   // luz fría de mañana
  relleno.position.set(0.5, 2.6, 3); relleno.target.position.set(0, 1, -2); relleno.target.updateMatrixWorld();
  ponerLuz(0, -1.5);
}

// =====================================================================================================
// LOS OBJETOS, POR TIEMPO
// =====================================================================================================
const _a = new THREE.Vector3(), _q = new THREE.Quaternion();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0)) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); };
function ponerObjetos(t, pa) {
  const lug = LUGAR[pa];
  // ---- el celular de Mauro: en la mano (P1, P2, Q1), boca abajo en la mesita (Q3d) ----
  CEL_M.visible = lug === "dorm" && pa !== "Q3";
  if (pa === "Q3d") { CEL_M.position.set(XD + MESITA.x + 0.02, 0.648, MESITA.z + 0.14); CEL_M.rotation.set(Math.PI / 2, 0, 0.5); }
  else if (CEL_M.visible) {
    const m = manoMundo(mauroP, "D", _a); CEL_M.position.copy(m).add(V3(0, 0.06, 0)); mauroP.cabeza.updateMatrixWorld(true);
    const o = new THREE.Object3D(); o.position.copy(CEL_M.position); o.lookAt(mauroP.cabeza.localToWorld(V3(0, 0.2, 0.3))); CEL_M.quaternion.copy(o.quaternion);
  }
  // ---- el paraguas (P3): en la derecha de Mauro, arriba de la cabeza; se da vuelta ----
  PARAGUAS.visible = t >= T.p3 && t < T.p4 && pa !== "P3g";
  if (PARAGUAS.visible) {
    const m = manoMundo(mauroP, "D", _a); PARAGUAS.position.copy(m).add(V3(0, 0.8, 0));
    const f = eio(sg(t, T.paraguas, T.paraguas + 0.3)), baja = eio(sg(t, T.p3b, T.p3b + 0.4));
    COPA.scale.set(1 + 0.15 * f, 1 - 2.1 * f, 1 + 0.15 * f); PARAGUAS.rotation.set(0.25 * f - 0.6 * baja, 0, -0.35 * f + 0.15 * Math.sin(t * 9) * (1 - baja) * f);
    if (baja > 0) PARAGUAS.position.copy(m).add(V3(0, 0.8 - 0.25 * baja, 0.1 * baja));
  }
  // ---- las llaves (P3m) ----
  LLAVES.visible = pa === "P3m"; if (LLAVES.visible) { enManoDe(LLAVES, mauroP, "I", V3(0, 0.03, 0.04)); LLAVES.rotation.set(0, 0.3, Math.sin(t * 7) * 0.15); }
  // ---- Graciela: capucha, bidón, piloto, celular, toallas, vincha ----
  const enP = enPuerta(t, pa);
  CAPUCHA.visible = enP;
  graciela.ponerCampera(enP || (t >= T.q2 && t < T.cuelga + 0.3));
  PILOTO_C.visible = lug === "living" && t >= T.cuelga + 0.3; PILOTO_C.position.set(PERCH.x + 0.1, 1.74, PERCH.z + 0.06); PILOTO_C.rotation.set(0, 0.5, 0);
  BIDON.visible = enP || lug === "living";
  if (enP || (lug === "living" && t < T.cuelga + 0.5)) { enManoDe(BIDON, graciela, "I", V3(0, -0.2, 0.0)); BIDON.rotation.set(0, graciela.raiz.rotation.y, 0); }
  else if (lug === "living") { BIDON.position.set(MESA_G.x - 0.12, MESA_G.y, MESA_G.z + 0.08); BIDON.rotation.set(0, 0.3, 0); }
  CEL_G.visible = lug === "living" && t < T.cuelga - 0.05;
  if (CEL_G.visible) { enManoDe(CEL_G, graciela, "D", V3(0, 0.05, 0)); const o = new THREE.Object3D(); o.position.copy(CEL_G.position); o.lookAt(graciela.cabeza.localToWorld(V3(0, 0.25, 0.3))); CEL_G.quaternion.copy(o.quaternion); const v = t >= T.vibraG && t < T.vibraG + 0.35 ? Math.sin((t - T.vibraG) * 90) * 0.04 : 0; CEL_G.rotateZ(v); }
  TOALLA_GC.visible = enSala1(t); TOALLA_GV.visible = enSala2(t); VINCHA_G.visible = enSala2(t);
  MOCHILA_N.visible = enP;
  for (const o of AUR_P) o.visible = enSala1(t);
  mauroP.ponerCampera(t >= T.p3 && t < T.p4);
  // ---- la sala: charquitos (P4), pedales de las bicis ocupadas ----
  CHARQUITOS.visible = enSala1(t);
  const lista = enSala1(t) ? EN_BICI_1 : enSala2(t) ? EN_BICI_2 : [];
  for (const b of BICIS) ponerBici(b, 1.2);
  for (const [, n] of lista) ponerBici(BICIS[n - 1], pedaleo(t, n, enSala1(t) ? T.p4 - 1.2 : T.q4 - 2) * (n === 2 ? 1 : 1));
  ponerBici(BICI_P, enSala1(t) ? pedaleo(t, 0, T.p4 - 1) : enSala2(t) ? pedaleo(t, 0, T.q4 - 2) : 1.2);
  ponerReloj(enSala1(t) ? 7 : 19, enSala1(t) ? 10 : 0);
  // ---- la calle: la lluvia y los anillos de los charcos ----
  LLUVIA.visible = lug === "calle"; if (LLUVIA.visible) LLUVIA.userData.poner(t);
  ponerAnillos(t, lug === "calle");
  // ---- las gotas que caen del borde de la capucha (P3g) ----
  GOTAS.forEach((g, i) => { g.visible = pa === "P3g"; if (!g.visible) return; graciela.cabeza.updateMatrixWorld(true); const b = graciela.cabeza.localToWorld(V3([-0.28, 0.05, 0.3][i], 0.08, [0.22, 0.38, 0.2][i])); const u = ((t * 1.6 + i * 0.37) % 1); g.position.copy(b).add(V3(0, -0.5 * u * u, 0)); g.scale.setScalar(1 - 0.3 * u); });
  // ---- las ventanas con lluvia ----
  if (lug === "dorm") VID_DORM.userData.poner(t); if (lug === "living") VID_LIV.userData.poner(t); if (lug === "salaM" || lug === "salaN") VID_SALA.userData.poner(t);
  MATE.position.set(XD + MESITA.x + 0.16, 0.64, MESITA.z + 0.14); MATE.visible = lug === "dorm";
}
// acostado (Q3d): la raíz rota -90° en x (la cabeza hacia la pared, la cara para arriba)
function acostar(per, on) {
  if (!on) { per.raiz.rotation.x = 0; per.raiz.rotation.z = 0; return; }
  per.raiz.position.set(XD + 0.12, 0.66, CAMA.z0 + 2.0); per.raiz.rotation.set(-Math.PI / 2, 0, 0);
}

// =====================================================================================================
// LA FOTO DE NACHO (P2, 6:58): la puerta con los ocho bajo el alero (Nacho la saca), en un render target. Se dibuja una sola
// vez, la primera vez que hace falta, siempre igual (función de un tiempo fijo).
// =====================================================================================================
const camFoto = new THREE.PerspectiveCamera(48, 620 / 520, 0.05, 100); scene.add(camFoto);
function renderFoto() {
  const tF = T.p3 + 0.02;
  graciela.poner(poseGraciela(tF, "P2f")); RELLENO.forEach((r, i) => r.poner(poseSocio(r, i, tF, "P2f")));
  const vis = TODOS.map((p) => p.raiz.visible); mauroP.raiz.visible = mauroG.raiz.visible = nacho.raiz.visible = false;
  for (const p of TODOS) p.raiz.updateMatrixWorld(true);
  ponerObjetos(tF, "P2f"); PARAGUAS.visible = false; LLAVES.visible = false;
  camFoto.position.set(XC + 0.35, 1.62, 3.1); camFoto.lookAt(XC + 0.05, 1.3, 0.6); camFoto.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camFoto.position);
  luces("calle");
  renderer.setRenderTarget(FOTO_RT); renderer.render(scene, camFoto); renderer.setRenderTarget(null);
  TODOS.forEach((p, i) => (p.raiz.visible = vis[i]));
  fotoLista = true;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
// la burbuja arriba del que habla (borde de abajo ~90 px sobre la coronilla, la cola a la coronilla)
function hablar(g, per, s, orden = 1, dx = 0, minArriba = 140) {
  const [hx, hy] = coronillaPx(per); const { H } = g.userData;
  const cy = Math.max(hy - 90 - H / 2, H / 2 + minArriba);
  ponerGlobo(g, hx + dx, cy, s, [hx, hy + 6], orden);
}
function camaraDe(pl, t) {
  const claves = pl[2];
  if (pl[0] === "Q1" && t >= T.q1i - 0.42) {
    // la zambullida al celular de Mauro
    const a = claves[claves.length - 1].slice(1), k = eio(sg(t, T.q1i - 0.42, T.q1i));
    CEL_M.updateMatrixWorld(true); const c = CEL_M.getWorldPosition(new THREE.Vector3()), n = V3(0, 0, 1).applyQuaternion(CEL_M.getWorldQuaternion(new THREE.Quaternion()));
    const b = [c.x + n.x * 0.32, c.y + n.y * 0.32 + 0.02, c.z + n.z * 0.32, c.x, c.y, c.z, 40];
    return L2(a, b, k);
  }
  if (claves.length === 1) return claves[0].slice(1);
  return catmull(claves, t);
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  if (!fotoLista && t >= T.p2f && t < T.p3) renderFoto();
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lug = LUGAR[pa];
  // ---- personajes ----
  mauroP.poner(poseMauroP(t, pa)); acostar(mauroP, pa === "Q3d");
  mauroG.poner(poseMauroG(t, pa)); graciela.poner(poseGraciela(t, pa)); nacho.poner(poseSocio(nacho, 0, t, pa));
  RELLENO.forEach((r, i) => r.poner(poseSocio(r, i + 1, t, pa)));
  for (const p of TODOS) { p.raiz.visible = true; p.raiz.updateMatrixWorld(true); }
  ponerObjetos(t, pa);
  // ---- cámara ----
  const v = camaraDe(pl, t);
  ponerCam(v, t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam(CAM_PORTADA, t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camera.position);
  // ---- insertos ----
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && INSERTO[pa] === k;
  const I = INS[INSERTO[pa]];
  if (I && I.g.visible) { const kk = halfK(), k0 = sg(t, pl[1], pl[1] + 1.4); const pop0 = pa === "Q1i" ? 0.55 + 0.45 * eo(sg(t, pl[1], pl[1] + 0.2)) : 0.9 + 0.1 * eo(sg(t, pl[1], pl[1] + 0.16)); I.g.position.set(0, 0, -1); I.g.scale.setScalar(kk * PXK * pop0 * lerp(1.0, 1.03, eo(k0))); }
  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of [AUDIO, CONT3, CONT_Q4, RELOJ_L, ...CHIPS_G, ...GUIAS]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const etapas = (k, ti, per, cs = CORTE[k.replace(/b$/, "")] || []) => {
      if (t < ti - 0.04) return; let i = 0; while (i < cs.length && GL[k + "a"] && t >= ti + cs[i]) i++;
      const g = GL[k + "a"] && i === 0 ? GL[k + "a"] : GL[k], t0 = i === 0 ? ti - 0.04 : ti + cs[i - 1];
      hablar(g, per, i === 0 ? ent(t0) : 0.97 + 0.03 * bk(sg(t, t0, t0 + 0.16)), 1);
    };
    const mic = (g, ti) => { if (t >= ti - 0.04) ponerGlobo(g, 540, 360, ent(ti - 0.04), null, 3); };
    if (pa === "P1") { if (t < T.m2 - 0.1) ponerAudio(t, T.r1, LEN.r1, 1460); else etapas("m2", T.m2, mauroP); }
    if (pa === "P2") {
      if (t >= T.rotAviso && t < T.p2l) ponerGlobo(GL.rotAviso, 540, 200, ent(T.rotAviso), null, 2);
      if (t >= T.p2l && t < T.p2f) { ponerRelojL(t); ponerRotLista(t); }
    }
    if (pa === "P3") ponerCont3(t, 790, 300);
    if (pa === "P3b") { if (t < T.m4 - 0.05) etapas("g3", T.g3, graciela); else etapas("m4", T.m4, mauroP); }
    if (pa === "P3g") etapas("g5", T.g5, graciela);
    if (pa === "P3m") CHIPS_G.forEach((g, i) => { if (t >= T.chips[i]) ponerGlobo(g, 760, 360 + i * 150, ent(T.chips[i]), null, 2 + i); });
    if (pa === "P4") etapas("n6", T.n6, nacho);
    if (pa === "P4b") mic(GL.m7, T.m7);
    if (pa === "Q1") { if (t < T.m2b - 0.1) ponerAudio(t, T.r1b, R1_CORTO, 1460); else etapas("m2", T.m2b, mauroP); }
    if (pa === "Q1i" && t >= T.rotQ1) ponerGlobo(GL.rotQ1, 540, 1800, ent(T.rotQ1), null, 2);
    if (pa === "Q2i" && t >= T.rotQ2) ponerGlobo(GL.rotQ2, 540, 1800, ent(T.rotQ2), null, 2);
    if (pa === "Q2b") etapas("g9", T.g9, graciela);
    if (pa === "Q3" && t >= T.filas[2]) ponerGlobo(GL.rotQ3, 540, 1800, ent(T.filas[2]), null, 2);
    if (pa === "Q3p") ponerGlobo(GL.rotPuerta, 540, 1250, ent(T.q3p + 0.12), null, 2);
    if (pa === "Q4") { ponerGlobo(CONT_Q4, 790, 300, ent(T.q4 + 0.05), null, 2); etapas("g10", T.g10, graciela); }
    if (pa === "Q4b") mic(GL.m11, T.m11);
    if (pa === "Q4g") etapas("g5", T.g5b, graciela);
    if (pa === "Q4c") mic(GL.m12, T.m12);
  }
  // ---- dibujar ----
  luces(lug ?? "dorm");
  renderer.render(scene, camera);
}
const CAM_PORTADA = [XC + 1.25, 1.62, 4.4, XC + 0.2, 1.42, 0.9, 42];

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, mauroP: bocaPx(mauroP).map(Math.round), graciela: bocaPx(graciela).map(Math.round), mauroG: bocaPx(mauroG).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__pick = (t, px, py) => { renderAt(t); const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(px / 540 - 1, 1 - py / 960), camera); rc.layers.set(0); const h = rc.intersectObjects(scene.children, true).slice(0, 4); return h.map((i) => ({ d: +i.distance.toFixed(2), p: i.point.toArray().map((v) => +v.toFixed(2)), color: i.object.material?.color?.getHexString?.() })); };
