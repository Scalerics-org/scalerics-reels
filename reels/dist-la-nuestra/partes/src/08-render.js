// ================= RENDER =================
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.scale.set(k.endsWith("I") ? -e : e, e, e); P.translateY(-0.03 * e); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60); scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
// la costura de la partida: una franja navy con filo crema
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[22, C.navy, 34], [8, C.cr, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
// el precio del atril en cada plano: [el anterior (tachado), el actual, el nuevo, cuándo cambia]
const PRECIO = { P1: [540, 510], P1s: [540, 510], P1b: [540, 510, 480, T.baja1], P2: [510, 480], P2s: [510, 480], P2b: [510, 480, 450, T.baja2], P2c: [480, 450, 420, T.baja3], P2d: [450, 420] };
const FONDO = { rot: 0xe9e6d8, ofi: 0x4a6690 };
const SUELTOS = [APRETON, celN, celA, celR, celG, CEL_E, mate, CARP_M, CARP_N, CARP_A, PEDIDO];
// a Nati nunca se le fruncen las cejas: contenta, arqueadas y altas
const ponerP = (per, pr) => { if (pr) { if (per === nati && pr.cejas.ang < 0.35) pr.cejas = { alto: Math.max(pr.cejas.alto, 0.7), ang: 0.0 };   /* con su ceja fina, 0 queda apenas arqueada */ per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
function enOficina(t, pa) {
  const pr = ponerP(ruben, poseRuben(t, pa)); SILLA.visible = !!pr; SILLA.position.set(RUB.x, 0, RUB.z - 0.02);
  if (pr) {
    if (pa === "P1s" || pa === "P2s") { pr.manoD = alOido(ruben, celR, -1); pr.codoD = [-1, -0.5, -0.1]; ruben.poner(pr); alOido(ruben, celR, -1); }
    if (pr.mate) { mate.visible = true; mate.position.copy(manoPos(ruben, 0)).add(V3(0, -0.055, 0.045)); mate.rotation.set(0, 0, 0); }
  }
  for (const [per, k, carp] of [[nico, "nico", CARP_N], [nati, "nati", CARP_A]]) {
    if (["P1s", "P2s", "Q4", "Q5s"].includes(pa)) continue;   // en las partidas, Rubén solo
    const p = ponerP(per, poseOficina(t, pa, k)); if (!p) continue;
    carp.visible = true; carp.position.copy(per.cuerpo.localToWorld(V3(...p.carpeta))); per.cuerpo.getWorldQuaternion(carp.quaternion); carp.rotateX(-0.1);
    if (p.papel) { PEDIDO.visible = true; PEDIDO.position.copy(manoPos(per, 0)).add(V3(0.0, 0.215, -0.01)); PEDIDO.rotation.set(0, 0.12, 0.1 + 0.05 * Math.sin(t * 9)); }
  }
}
function enRotiseria(t, pa) {
  BIDON.visible = ATRIL.visible = true;
  const [an, v, n, c] = PRECIO[pa] ?? [null, 540], u = c === undefined ? -1 : t < c ? -1 : t < c + 0.16 ? sg(t, c, c + 0.16) * 0.999 : 1 + sg(t, c + 0.16, c + 0.36); dibujarAtril(an, v, n ?? v, u);
  const q = vendedorEn(pa), per = q === "nati" ? nati : nico, cel = q === "nati" ? celA : celN;
  if (pa === "P2d") { ATRIL.visible = false; BIDON.position.z = -1.95; ponerCarpetaM(1); CARP_M.position.z = -0.12; } else BIDON.position.z = -0.5;
  if (pa !== "Q5s" && pa !== "P2d") ponerCarpetaM(pa === "P2" ? sg(t, T.cae - 0.12, T.cae + 0.06) : 1);
  const pv = q ? ponerP(per, poseVendedor(t, pa)) : null, pg = ponerP(graciela, poseGraciela(t, pa));
  const haciaC = (cam, p, i) => cam.position.clone().sub(manoPos(p, i));
  if (pv) {
    if (pa === "P1s" || pa === "P2s") { pv.manoD = alOido(per, cel, -1); pv.codoD = [-1, -0.5, -0.1]; per.poner(pv); alOido(per, cel, -1);   // (r1) con la mano de afuera: el brazo no cruza la carpeta
 }
    if (pv.cel > 0.2) { cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(manoPos(per, 1)).add(V3(0.03, 0.08, 0.05)); cel.lookAt(per.cabeza.localToWorld(V3(0, 0.2, 0.2))); }
    if (pa === "P2d") {   // se dan la mano sobre el mostrador, a la altura del pecho
      const s = Math.sin((t - T.p2d - 0.18) * 13) * 0.02 * sg(t, T.p2d + 0.2, T.p2d + 0.3), e = eio(sg(t, T.p2d - 0.12, T.p2d + 0.17)), K = V3(0.0, 0.985 + s, ZD + 0.26);
      for (const [p, r, sx] of [[per, pv, -1], [graciela, pg, 1]]) { const w = aCuerpo(p, K.clone().add(V3(sx * 0.1, -0.005, 0))); r.manoD = lerpV([-0.2, 0.2, 0.3], w, e); r.codoD = [-0.5, -0.9, 0]; p.poner(r); if (e > 0.96) p.brazos[1].mano.visible = false; }
      if (e > 0.96) { APRETON.visible = true; APRETON.position.copy(K); APRETON.scale.setScalar(1.05); }
    }
    if (pv.palma) palma(q === "nati" ? "aD" : "nD", per, 1, 1.15, V3(0.1, 1, 0.1), haciaC(camera, per, 1));
  }
  if (pg) {
    if (pa === "Q5s") { pg.manoI = alOido(graciela, celG, 1); pg.codoI = [1, -0.5, -0.1]; graciela.poner(pg); alOido(graciela, celG, 1); if (pg.palma > 0.5) palma("gD", graciela, 1, 1.2, V3(-0.35, 0.9, 0.2), haciaC(camA, graciela, 1)); }
    else if (pg.palma > 0.5) palma("gI", graciela, 0, 1.2, V3(0.3, 0.95, 0.2), haciaC(camera, graciela, 0));
  }
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel", sp = Array.isArray(q) && typeof q[0] === "string"; planoActual = pa;
  const lugar = sp || cel ? null : /^(P1|P2|Q1|Q2)/.test(pa) ? "rot" : "ofi";
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false; BIDON.visible = ATRIL.visible = SILLA.visible = false;
  BARRAS.forEach((b, i) => (b.rotation.x = t * 0.9 + i)); CARTEL_TAPA.visible = LIMPIO; PUERTA.rotation.y = -1.25 * (pa === "P3" ? sg(t, T.p3 - 0.2, T.p3 + 0.1) : pa === "Q3" ? 1 : ["P3m", "P3n", "Q3n"].includes(pa) ? 1 : 0.0);
  // ---- cámaras ----
  camera.aspect = 1080 / 1920;
  if (sp) { ponerCamX(camA, q[1]); ponerCamX(camB, q[3]); ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); } else if (cel) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else ponerCam(catmull(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes y objetos ----
  if (lugar === "rot" || (sp && q[0] === "rot")) enRotiseria(t, pa);
  if (lugar === "ofi" || (sp && q[2] === "ofi")) enOficina(t, pa);
  if (["P3m", "P3n", "Q3n"].includes(pa)) { ruben.raiz.visible = mate.visible = SILLA.visible = false; }
  if (pa === "P5" || pa === "Q5") { const d = pl[1], v = en(t, d, d + 0.42) ? Math.sin(t * 150) * 0.006 : 0; CEL_E.visible = true; CEL_E.scale.setScalar(2.55); CEL_E.position.copy(CEL_POS()).add(V3(v, 0.112, 0)); CEL_E.rotation.set(-0.38, 0, 0);  }
  // ---- pantallas ----
  ponerCelu(cel); ponerPanel(pa === "Q4", 1.0);
  if (pa === "Q1c") {
    const paso = t < T.ambar ? 0 : t < T.avisado ? 1 : t < T.walter ? 2 : 3, t0 = [T.q1c, T.ambar, T.avisado, T.walter][paso]; dibujarCelNati(paso, paso ? sg(t, t0, t0 + 0.2) : 1, pu(sg(t, T.pasar - 0.05, T.pasar + 0.3)), pu(sg(t, T.avisar - 0.05, T.avisar + 0.3)));
  }
  if (pa === "Q2c") dibujarCelNico(sg(t, T.pedido, T.pedido + 0.2), pu(sg(t, T.pedido - 0.16, T.pedido + 0.14)));
  if (pa === "Q4") dibujarPanelV(sg(t, T.cero - 0.16, T.cero + 0.2));
  COSTURA.visible = sp; if (sp) { const k = halfK(); COSTURA.position.set(0, 0, -1); COSTURA.scale.setScalar(k); }
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  PROY = null;
  // ---- pasadas: la escena (capa 0; dos si está partida) y las tarjetas pegadas a la cámara (capa 1) ----
  const escena = (lug, cam) => {
    ROT.visible = lug === "rot"; OFI.visible = lug === "ofi"; ESCR.visible = lug === "ofi" && !["P3m", "P3n", "Q3n"].includes(pa); ponerLuces(lug); scene.background.setHex(FONDO[lug]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam);
  };
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true);
    if (q[0] !== "panel") { renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); escena(q[0], camA); }
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); escena(q[2], camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else if (lugar) escena(lugar, camera);
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 70, dual = false, minY = 330, dx = 0, hasta = 99, maxY = 1860 } = {}) => {
    if (t < t0 - 0.04 || t >= hasta) return; let g = GL[k], e = ent(t0 - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  // la burbuja de Graciela espera abajo del título y sube cuando el título se va
  if (pa === "P1") { const c = T.g1 + CORTE.g1, m = lerp(338, 250, eio(sg(t, T.sube + 0.01, T.sube + 0.16))); hablar(t < c ? GL.g1a2 : GL.g1, graciela, t < c ? 1 : 0.94 + 0.06 * bk(sg(t, c, c + 0.18)), 1, 0, m, 1860, 60); }
  if (pa === "P2") habla("g4", graciela, T.g4, { minY: 330 });
  if (pa === "P2c") rot("cuesta", T.p2c, 400); if (pa === "P2d") rot("cierra", T.p2d - 0.1, 400);
  if (pa === "P1s" || pa === "P2s") {
    const dos = pa === "P2s"; PROY = [camA, 0]; habla(dos ? "a5" : "n2", dos ? nati : nico, dos ? T.a5 : T.n2, { minY: 205, sobre: 40, hasta: (dos ? T.r6 : T.r3) - 0.04 });
    PROY = [camB, 1]; habla(dos ? "r6" : "r3", ruben, dos ? T.r6 : T.r3, { minY: 990, sobre: 40 }); PROY = null;
  }
  if (pa === "P3") { habla("n7", nico, T.n7, { hasta: T.a8 - 0.05, minY: 215, sobre: 45 }); habla("a8", nati, T.a8, { minY: 215, sobre: 45 }); }
  if (pa === "P3r") habla("r9", ruben, T.r9, { minY: 205 }); if (pa === "P3n") habla("n10", nico, T.n10);
  if (pa === "P4") { habla("r11", ruben, T.r11, { dual: true, minY: 205 }); rot("plata", T.rot, 1262); rot("plata2", T.rot2, 1504); }
  const llamada = (k, t0) => { if (t >= t0 - 0.04) ponerGlobo(GL[k], 540, 1000, ent(t0 - 0.04), [540, 1330], 1); };
  if (pa === "P5") llamada("g12", T.g12);
  if (pa === "Q1c" && t >= T.ambar && t < T.walter) rot("q1", T.ambar + 0.3, 1560);
  if (pa === "Q1b") habla("a15", nati, T.a15, { dual: true });
  if (pa === "Q2") habla("g1a2", graciela, T.g1a); if (pa === "Q2n") habla("n10", nico, T.n10b);
  if (pa === "Q3") habla("a16", nati, T.a16, { minY: 215, sobre: 45 }); if (pa === "Q3r") habla("r9", ruben, T.r9b, { minY: 205 }); if (pa === "Q3n") habla("a18", nati, T.a18);
  if (pa === "Q4") { PROY = [camB, 1]; habla("r17", ruben, T.r17, { dual: true, minY: 990, sobre: 40 }); PROY = null; rot("q4", T.cero + 0.3, 1650); }
  if (pa === "Q5") llamada("g12", T.g12b);
  if (pa === "Q5s") { PROY = [camB, 1]; habla("r19", ruben, T.r19, { dual: true, minY: 990, sobre: 40, hasta: T.g20 - 0.2 }); PROY = [camA, 0]; habla("g20", graciela, T.g20, { minY: 205, sobre: 40 }); PROY = null; }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
