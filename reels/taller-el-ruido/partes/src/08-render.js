// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
// en qué set pasa cada plano
const LUGAR = (pa) => (["P2", "P2o", "P2w", "P3w", "Q1"].includes(pa) ? "cab" : ["P3b", "P3i", "Q1c", "Q5"].includes(pa) ? "asi" : ["P3c", "Q5c"].includes(pa) ? "esq" : pa === "P1p" ? "pap" : pa === "P3" ? "ver" : "tal");
const TALLER = [SET, ESTANTE, CAJAS_FIJAS, ELEV.g, CAJON, luzPorton, CARRO];
function luces(l) {
  if (l === "tal" || l === "ver") { sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5); sol.intensity = 1.55; relleno.position.set(2, 3.5, 9); relleno.target.position.set(0, 1, 0); relleno.intensity = l === "ver" ? 1.3 : 0.95; }
  else { const X = { cab: CX, asi: AX, esq: EX, pap: PX }[l]; sol.position.set(X + (l === "asi" ? -2.2 : 3), l === "cab" ? 5 : 7, l === "cab" ? 8 : 6); sol.target.position.set(X, 0.7, 0); sol.intensity = l === "esq" ? 1.9 : 1.35; relleno.position.set(X - 3, 3, 7); relleno.target.position.set(X, 1, 0); relleno.intensity = 0.7; }
  const s = l === "esq" ? 14 : l === "tal" || l === "ver" ? 9 : 4; if (sol.shadow.camera.right !== s) { Object.assign(sol.shadow.camera, { left: -s, right: s, top: s, bottom: -s }); sol.shadow.camera.updateProjectionMatrix(); }
}
function ponerAuto(a, c, y = 0, rz = 0) { a.position.set(c.x, y, c.z); a.rotation.set(0, c.giro, rz); a.updateMatrixWorld(true); }
const CAM_VISOR = [AX - 0.6, 1.5, 1.75, AX + 0.14, 0.84, -0.2, 58];
// el brazo de Walter que acuesta el termo en el asiento (P3b): mano abierta apoyada arriba y la manga de la campera
const BRAZO_A = new THREE.Group(); ASI.parent.add(BRAZO_A); BRAZO_A.visible = false;
{ const m = crearManoAbierta(ELENCO.walter.piel, true); BRAZO_A.add(m); const cr = mat(0xd9d7c9, 0.8); BRAZO_A.add(mesh(new THREE.CylinderGeometry(0.058, 0.075, 0.9, 20), cr, 0, -0.49, -0.005)); const pu = mesh(new THREE.TorusGeometry(0.052, 0.02, 10, 24), mat(0xb4b2a3, 0.8), 0, -0.03, -0.005); pu.rotation.x = Math.PI / 2; BRAZO_A.add(pu); BRAZO_A.scale.setScalar(1.5); sombras(BRAZO_A); }
// el estado del asiento de atrás: dónde está el termo en cada plano (t)
function asiento(t, pa) {
  BRAZO_A.visible = false; CINTO.visible = false; PUERTA_A.position.x = XP; let incl = 0;
  if (pa === "P3b") { const u = eio(sg(t, T.p3b, T.p3b + 0.34)); ponerTermoAsiento(X_INI, 0); TERMO.position.y += 0.42 * (1 - u); const v = eio(sg(t, T.p3b + 0.34, T.p3b + 0.58)); BRAZO_A.visible = true; BRAZO_A.position.copy(TERMO.position).add(V3(0.03 + 0.75 * v, RTER + 0.035 + 0.5 * v, 0.02)); orientar(BRAZO_A, V3(-0.82, -0.5, 0.12), V3(-0.3, -1, 0)); }
  else if (pa === "P3i") { const { x, y, giro } = rueda(t, T.tac1); ponerTermoAsiento(x, giro); TERMO.position.y += y; incl = 0.13 * eio(sg(t, T.p3i, T.tac1)) * (1 - 0.35 * sg(t, T.tac1 + 0.8, T.p3w)); let g = 0; for (const a of TAC.real) g = Math.max(g, t >= T.tac1 + a ? Math.exp(-(t - T.tac1 - a) * 16) : 0); PUERTA_A.position.x = XP + 0.03 * g; }
  else if (pa === "Q1c") { const { x, giro } = rueda(t, T.tac3); ponerTermoAsiento(x, giro, 0.06 + 0.4 * eio(sg(t, T.tac3 + 0.06, T.tac3 + 0.34))); }   // cruza un instante el borde de abajo del visor y se va
  else if (pa === "Q5") cinturon();
  return incl;
}
const PIERNAS_M = []; maxi.raiz.traverse((o) => { if (!o.isMesh && Math.abs(o.position.y - maxi.CADERA) < 1e-6 && Math.abs(Math.abs(o.position.x) - 0.1) < 1e-6) PIERNAS_M.push(o); });   // en la cabina (P2) las piernas de Maxi quedan detrás de la consola
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const L = LUGAR(pa), taller = L === "tal" || L === "ver"; luces(L);
  for (const o of TALLER) o.visible = taller; CAB.visible = L === "cab"; ASI.visible = L === "asi"; ESQ.visible = L === "esq"; PAPEL.visible = L === "pap"; RELOJ.visible = taller;
  scene.background.setHex(taller ? 0xe9ece6 : 0xa9c3dc);
  // ---- la calle que corre por las ventanillas: al doblar corre de costado ----
  if (L === "cab" || L === "asi") {
    const dobla = pa === "P3w" ? 0.4 : pa === "P3i" ? eio(sg(t, T.p3i, T.p3i + 0.4)) : pa === "Q1" ? eio(sg(t, T.q1, T.q1 + 0.2)) * (1 - eio(sg(t, T.tac2 + 1.0, T.tac2 + 1.4))) : pa === "Q1c" ? 1 : 0;
    calleT.offset.x = 0.12 + 0.02 * t - 0.16 * dobla * (pa === "Q1" ? sg(t, T.q1, T.tac2 + 1.4) : sg(t, pl[1], pl[1] + 1.5)); calleT.repeat.set(0.62, 1); calleT2.offset.x = (t * 0.34) % 1; calleT2.repeat.set(0.8, 1);
  }
  // ---- autos y elevador ----
  const eleva = pa === "Q4e", sube = eleva ? eio(sg(t, T.q4e - 0.15, T.q4p + 0.1)) : ["Q4p", "Q5", "Q5c", "C"].includes(pa) ? 1 : 0, hE = lerp(0.12, H_ELEV, sube);
  ponerElevador(eleva || pa === "C" ? hE : 0.06, eleva || pa === "C" ? 0 : 1); autoS.visible = eleva || pa === "C"; if (autoS.visible) { ponerAuto(autoS, { x: LX, z: LZ, giro: 0 }, hE + 0.17 - 0.255 * S_AUTO); autoS.userData.sombra.visible = false; }
  const uw = autoW.userData, abierto = !parte2; autoW.visible = L === "tal" || L === "ver" || L === "esq";
  const motor = ["P1", "P1o", "P1w", "P4b", "P4c", "P4d", "P4e", "P4f", "Q3"].includes(pa) ? 0.0016 * Math.sin(t * 92) : 0;
  if (L === "esq") { const u = pa === "P3c" ? lerp(0.08, 0.52, sg(t, T.p3c, T.p3i)) : lerp(0.08, 0.5, sg(t, T.q5c, T.c)), e = enEsquina(u); ponerAuto(autoW, e, 0, 0.045 * Math.sin(Math.PI * sg(u, 0.2, 0.9))); }
  else ponerAuto(autoW, L === "ver" ? CARV : CARW, motor);
  uw.capot.rotation.x = abierto && L === "tal" ? -1.02 : 0; uw.vano.visible = uw.varilla.visible = abierto && L === "tal"; uw.sombra.visible = true;
  RELOJ.userData.poner(pa[0] === "P" && pa[1] === "4" ? 10 : pa.startsWith("Q2") ? 8 : 9, pa[0] === "P" && pa[1] === "4" ? 30 : pa.startsWith("Q2") ? 55 : 0, 0);
  // ---- el atril (parte 2) ----
  { const c = pa === "Q4" ? CAR_4 : pa === "Q2o" ? CAR_2O : pa === "C" ? CAR_C : CAR_Q3; CARRO.visible = tablet.visible = parte2 && taller && !["Q4e", "Q3w", "Q3t", "Q4o"].includes(pa); if (pa === "Q3t") CARRO.visible = tablet.visible = false; CARRO.position.set(c.x, 0, c.z); CARRO.rotation.y = c.g; CARRO.updateMatrixWorld(true); const p = CARRO.localToWorld(V3(0, CAR_H, -0.02)); tablet.position.copy(p); tablet.rotation.set(0, c.g, 0); tablet.scale.setScalar(pa === "Q3" ? 0.84 : 1); }
  // ---- cámara ----
  const inserto = typeof pl[2] === "string";
  if (!inserto) ponerCam(catmull(pl[2], t), t, P0.includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const k in PALMAS) PALMAS[k].visible = false; TERMO.visible = BRAZO_A.visible = false; CELMESA.visible = false; LINTERNA.visible = false; VOLANTE.rotation.z = 0; CAB.rotation.z = 0;
  PIERNAS_M.forEach((o) => (o.visible = pa !== "P2"));
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } };
  if (!inserto) {
    ponerP(oscar, poseOscar(t, pa)); ponerP(maxi, poseMaxi(t, pa)); ponerP(walter, poseWalter(t, pa)); ponerP(graciela, poseGraciela(t, pa));
    const cv = CAMV();
    if (P0.includes(pa) || ["P1w", "P4", "P4e", "Q3t", "Q3w", "P3"].includes(pa)) { termoEn(walter, T_BRAZO); if (pa !== "P3") { const d = V3(-0.35, 0.94, 0.1); if (pa === "P4e") palma("wD", walter, 1, 1.25, V3(-0.75, 0.1, -0.35), V3(0, -1, 0.15)); else if (pa === "Q3w") palma("wD", walter, 1, 1.2, V3(0.9, 0.12, 0.25), V3(0.1, -0.2, -1)); else if (pa !== "Q3t" || t < T.o14 + 0.2) palma("wD", walter, 1, 1.28, d, cv.clone().sub(manoPos(walter, 1))); } }
    if (["P2", "P2w"].includes(pa)) termoEn(walter, { p: [-0.02, 0.24, 0.27], r: [-0.12, 0, -0.16], k: 1.34 });
    if (pa === "Q1") { TERMO.visible = true; TERMO.scale.setScalar(1.3); const { x } = rueda(t, T.tac2); TERMO.position.set(CX + 0.0 + (x - X_INI) * 0.12, 0.86, -1.05); TERMO.rotation.set(0.2, 0, 0.5); TERMO.visible = false; ponerCelMesa(t); }
    if (pa === "C") palma("oD", oscar, 1, 1.35, V3(-0.45, 0.85, 0), cv.clone().sub(manoPos(oscar, 1)));
    if (pa === "Q4") palma("mD", maxi, 1, 1.15, V3(0.15, 0.95, 0.2), V3(0.1, 0.2, -1));
    if (pa === "Q3") { const d = Math.sin(Math.PI * sg(t, T.play - 0.42, T.play + 0.36)); if (d > 0.2) palma("oI", oscar, 0, 1.15, V3(-0.95, 0.25, 0.1), V3(0, 0.1, -1)); }
    if (pa === "Q4o") { LINTERNA.visible = true; LINTERNA.scale.setScalar(1.35); LINTERNA.position.copy(manoPos(oscar, 0)); orientar(LINTERNA, V3(-0.35, 0.9, 0.5), V3(0, 0, 1)); LINTERNA.translateY(0.05); }
    if (L === "cab") { const d = pa === "P3w" ? 0.35 * (1 - eo(sg(t, T.p3w, T.p3w + 0.5))) : pa === "Q1" ? eio(sg(t, T.q1, T.q1 + 0.25)) * (1 - eio(sg(t, T.tac2 + 1.0, T.tac2 + 1.35))) : 0; VOLANTE.rotation.z = 0.75 * d; }
  }
  LLAVE_A.visible = pa === "P3"; if (LLAVE_A.visible) { LLAVE_A.position.copy(manoPos(oscar, 0)).lerp(manoPos(walter, 1), 0.5 * eio(sg(t, T.p3 + 0.25, T.p3 + 0.5))).add(V3(0, 0.05, 0.05)); LLAVE_A.rotation.set(1.2, 0.2, 0.5); }
  // ---- pantallas ----
  if (parte2 && taller) {
    if (pa === "Q3" && t >= T.play - 0.06 && t < T.w13 - 0.1) dibujarOrden(t >= T.play + 0.06 ? "suena" : "quieta", t, pu(sg(t, T.play - 0.06, T.play + 0.4)));
    else if (pa === "Q3i") dibujarFrenado(eio(sg(t, T.circ, T.circ + 0.32)));
    else if (pa === "Q4") { const c = t < T.clac ? 0 : Math.min(3, Math.floor((t - T.clac) / 0.22) + 1); dibujarDesliza(eio(sg(t, T.desliza, T.desliza + 0.26)), c, t); }
    else if (pa === "Q4o" || pa === "Q4e") dibujarDesliza(1, 0, 0);
    else if (pa === "Q4p" || pa === "C") dibujarPanel(pa === "C" ? 1 : sg(t, T.q4p - 0.3, T.q4p + 0.02), pa === "C" ? 1 : sg(t, T.q4p + 0.16, T.q4p + 0.42));
    else dibujarOrden("quieta");
  }
  ponerCelu(false);
  if (inserto) {
    const d = pl[1];
    if (pl[2] === "tablet") {
      tablet.updateMatrixWorld(true); const piv = tablet.userData.pivote, [, H] = tablet.userData.tam, fin2 = { Q2: T.q2o, Q3i: T.q3t, Q4p: T.q5 }[pa];
      camPantalla(piv, V3(0, H / 2 + (pa === "Q2" ? -0.012 : pa === "Q4p" ? -0.06 : 0.01), 0.0065), V3(0, 0, 1), H, lerp(pa === "Q3i" ? 0.63 : 0.575, pa === "Q3i" ? 0.72 : 0.6, eio(sg(t, d, fin2))), 40, t);
    } else if (pl[2] === "papel") {
      const u = eio(sg(t, d, T.p2)); ponerCam([PX, 1.04, lerp(2.2, 2.05, u), PX, 1.06, 0, 44], t, true);
      const n = t < d + 0.06 ? 1 : t < d + 0.26 ? 2 : 3; dibujarPapel(n); ponerBirome(sg(t, d, d + 0.5));
    } else if (pl[2] === "asiento") {
      const incl = asiento(t, pa), C5 = [AX + 0.02, 1.2, 1.62, AX + 0.01, 0.68, -0.1, 42], pan = 0.3 * eio(sg(t, T.tac1 - 0.4, T.tac1 + 0.1)), C3 = push([CAM_3B[0], CAM_3B[1], CAM_3B[2], CAM_3B[3] + pan, CAM_3B[4], CAM_3B[5], CAM_3B[6]], 0.05 * eio(sg(t, T.p3i, T.p3w))); ponerCam(pa === "Q5" ? push(C5, 0.05 * eio(sg(t, d, T.q5c))) : C3, t, true);
      if (incl) { camera.up.set(Math.sin(incl), Math.cos(incl), 0); camera.lookAt(_m.set(C3[3], C3[4], C3[5])); }
    } else if (pl[2] === "cel") {
      asiento(t, pa); const c = CAM_VISOR.slice(); c[0] += 0.01 * Math.sin(t * 7); c[1] += 0.008 * Math.sin(t * 9.1); ponerCam(c, t, true); ponerCelu(true);
      if (t < T.q1d) { const rec = t >= T.graba + 0.06; dibujarCelGraba(rec, rec ? Math.min(8, 1 + Math.floor((t - T.graba) / 0.16)) : 0, pu(sg(t, T.graba - 0.04, T.graba + 0.4))); }
      else if (t < T.q1e) dibujarCelCuando(t >= T.tocaD + 0.05, pu(sg(t, T.tocaD - 0.04, T.tocaD + 0.4)));
      else dibujarCelEnviado(sg(t, T.q1e, T.q1e + 0.24));
    }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo, TAC gigantes y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; for (const g of GUIAS) g.visible = false; for (const s of TACS) s.visible = false; IMPACTO.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const cuantos = (t0, L) => L.filter((a) => t >= t0 + a - 0.03).length;
  const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
  const habla = (k, per, t0, { sobre = 100, dual = false, minY = 372, dx = 0, hasta = 99, g = null } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [g ?? GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
  const tac = (t0, pos, k = 1, vida = 9) => TAC.real.forEach((a, i) => { const u = t - t0 - a; if (u < -0.01 || u > vida) return; const [x, y, r] = pos[i]; ponerSprite(TACS[i], x, y, k * (0.6 + 0.4 * bk(cl((u + 0.02) / 0.13)) + 0.16 * Math.exp(-u * 11)), r, 60 + i); });
  const MP1 = lerp(512, 330, eio(sg(t, T.sube + 0.01, T.sube + 0.16)));   // cuando se va el cartel del rubro, la burbuja sube
  if (pa === "P1") { GL.w1.userData.fase(cuantos(T.w1, TAC.w1)); habla("w1", walter, T.w1, { minY: MP1, sobre: 60, dx: -110 }); }
  if (pa === "P1o") { GL.o2.userData.fase(cuantos(T.o2, TAC.o2)); habla("o2", oscar, T.o2, { minY: 250 }); }
  if (pa === "P1w") { GL.w3.userData.fase(cuantos(T.w3, TAC.w3)); habla("w3", walter, T.w3, { minY: 250 }); }
  if (pa === "P2o") { if (t < T.o5 - 0.04) { GL.w4.userData.fase(cuantos(T.w4, TAC.w4)); if (t >= T.w4 - 0.02) { ponerGlobo(GL.w4, 60, 330, ent(T.w4 - 0.02), null, 1); GL.w4.position.x -= 90 * halfK(); } } else habla("o5", oscar, T.o5, { minY: 230 }); }
  if (pa === "P2w") habla("w6", walter, T.w6, { dual: true, minY: 250 });
  if (pa === "P3") habla("o7", oscar, T.o7, { minY: 250, dx: 60 });
  if (pa === "P3i") tac(T.tac1, [[290, 300, 0.05], [600, 500, -0.04], [300, 700, 0.05]], 0.9);
  if (pa === "P3i") TAC.real.forEach((a, i) => { const u = (t - T.tac1 - a) / 0.2; if (u >= -0.05 && u < 1) { const [x, y] = enPantalla(V3(AX + XP - 0.05, YS + RTER * 1.6, 0.12)); ponerSprite(IMPACTO, x, y, [1, 0.85, 0.7][i] * (0.55 + 0.6 * eo(cl(u))), 0, 58); } });
  if (pa === "P3w") habla("w8", walter, T.w8, { minY: 240 });
  if (pa === "P4") habla("w9", walter, T.w9, { dual: true, minY: 250 });
  if (pa === "P4e") habla("w10", walter, T.w10, { minY: 250 });
  if (t >= T.rot && t < T.p4f) rot("plata", T.rot, 1400, 440);
  if (pa === "Q1") { tac(T.tac2, [[205, 1540, 0.06], [540, 1510, -0.04], [875, 1540, 0.05]], 0.58, t < T.g12 ? 9 : 0); habla("w8", walter, T.w8b, { minY: 372, hasta: T.g12 - 0.04 }); habla("g12", graciela, T.g12, { minY: 372 }); }
  if (pa === "Q1c" && t < T.q1d) tac(T.tac3, [[330, 760, 0.08], [600, 700, -0.05], [330, 760, 0.06]], 0.62, 0.36);
  if (pa === "Q2") rot("q2", T.q2 + 0.42, 1600);
  if (pa === "Q3") { GL.w1.userData.fase(cuantos(T.w1b, TAC.w1)); habla("w1", walter, T.w1b, { minY: 372, sobre: 60, dx: -120, hasta: T.play - 0.02 }); if (t < T.w13 - 0.06) tac(T.tac4, [[205, 440, 0.06], [540, 400, -0.04], [875, 440, 0.05]], 0.58); habla("w13", walter, T.w13, { minY: 372, sobre: 60, dx: -60 }); }
  if (pa === "Q3t") habla("o14", oscar, T.o14, { dual: true, minY: 250, hasta: T.q3w });
  if (pa === "Q3w") habla("w10", walter, T.w10b, { minY: 250 });
  if (pa === "Q4") habla("m15", maxi, T.m15, { minY: 250 });
  if (pa === "Q4o") habla("o16", oscar, T.o16, { minY: 250 });
  if (pa === "Q4e") habla("o16b", oscar, T.o16 + CORTE.o16, { minY: 250 });
  if (pa === "Q4p") rot("q4", T.q4p + 0.42, 1530);
  if (["Q5", "Q5c"].includes(pa)) rot("q5", T.q5 + 0.5, 1530);
}
// el celular de Graciela en la cabina (Q1): en el soporte del tablero y después en la mano de ella
const CELMESA = new THREE.Group(); scene.add(CELMESA);
{ CELMESA.add(caja(0.16, 0.3, 0.022, M.navy, 0, 0, 0, 0.02)); CELMESA.add(caja(0.145, 0.28, 0.006, mat(0x5b78a6, 0.4), 0, 0, 0.011, 0.012)); CELMESA.add(caja(0.05, 0.05, 0.012, M.navy3, 0.04, 0.105, 0.016, 0.012)); CELMESA.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.01, 16).rotateX(Math.PI / 2), M.cr, 0.04, 0.105, 0.024)); sombras(CELMESA); }
function ponerCelMesa(t) {
  CELMESA.visible = true; const v = sg(t, T.mano + 0.24, T.mano + 0.25), mesa = V3(CX - 0.06, 0.98, 0.62);
  if (v < 1) { CELMESA.position.copy(mesa); CELMESA.rotation.set(-0.2, 0, 0); } else { const m = manoPos(graciela, 0); CELMESA.position.copy(m).add(V3(0.0, 0.1, 0.05)); CELMESA.rotation.set(-0.05, 0.1, -0.08); }
}
// Q5 · el termo PARADO en el asiento con el cinturón abrochado
const CIN = {};
{
  const nv = mat(0x24375c, 0.6), hv = mat(0x5ce611, 0.45), curva = (pts, w) => { const c = new THREE.CatmullRomCurve3(pts), n = 40, pos = [], idx = []; for (let i = 0; i <= n; i++) { const p = c.getPoint(i / n), tg = c.getTangent(i / n), nor = V3(p.x - 0.0, 0, p.z - CZ).normalize(); nor.set(cl(p.x / 0.13, -1, 1) * 0.8, 0, 1).normalize(); const lado = new THREE.Vector3().crossVectors(tg, nor).normalize().multiplyScalar(w / 2); pos.push(p.x + lado.x, p.y + lado.y, p.z + lado.z, p.x - lado.x, p.y - lado.y, p.z - lado.z); if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = nv.clone(); m.side = THREE.DoubleSide; return mesh(g, m); };
  const CZ = 0.02, r = RTER + 0.012, h0 = YS + 0.16, h1 = YS + 0.42;
  // la banda de falda: del anclaje izquierdo, por delante del termo, a la hebilla; la cruzada: de arriba a la derecha, por delante, a la hebilla
  CINTO.add(curva([V3(-0.4, YS + 0.0, -0.2), V3(-0.24, h0 - 0.05, -0.04), V3(-r * 0.8, h0, CZ + r * 0.72), V3(0, h0 + 0.004, CZ + r + 0.004), V3(r * 0.85, h0, CZ + r * 0.7), V3(0.2, h0 - 0.06, 0.03)], 0.075));
  CINTO.add(curva([V3(-0.46, YS + 0.95, -0.36), V3(-0.28, YS + 0.68, -0.18), V3(-r * 0.75, h1 + 0.03, CZ + r * 0.7), V3(0.0, h1 - 0.06, CZ + r + 0.01), V3(r * 0.85, h0 + 0.08, CZ + r * 0.72), V3(0.2, h0 - 0.05, 0.035)], 0.075));
  const heb = new THREE.Group(); heb.position.set(0.215, h0 - 0.075, 0.05); heb.rotation.set(-0.1, 0.35, 0.5); heb.add(caja(0.1, 0.14, 0.05, hv, 0, 0, 0, 0.02)); heb.add(caja(0.06, 0.03, 0.01, M.navy, 0, -0.03, 0.026, 0.006)); heb.add(caja(0.045, 0.16, 0.03, M.navy, 0, -0.12, -0.005, 0.01)); CINTO.add(heb); CIN.heb = heb; CIN.z = CZ; sombras(CINTO);
}
function cinturon() { CINTO.visible = true; TERMO.visible = true; TERMO.scale.setScalar(K_TER); TERMO.position.set(AX, YS + 0.206 * K_TER, CIN.z); TERMO.rotation.set(0, -0.25, 0); TERMO.userData.asa.visible = true; }
// la birome de Maxi escribiendo los "TAC" de la orden
{ BIROME.add(crearManoInserto(ELENCO.maxi.piel, C.gd)); BIROME.children[0].scale.setScalar(3.0); BIROME.children[0].userData.pulgar.visible = false; { const mg = BIROME.children[0].children.at(-1); mg.scale.y = 2.6; mg.position.set(0.095, -0.375, -0.035); } { const th = mesh(new THREE.CapsuleGeometry(0.038, 0.1, 6, 14), mat(ELENCO.maxi.piel, 0.55), 0.0, 0.17, 0.17); th.rotation.z = 1.0; BIROME.add(th); BIROME.userData.th = th; } const b = new THREE.Group(); b.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.5, 16), M.navy3, 0, 0, 0)); b.add(mesh(new THREE.ConeGeometry(0.022, 0.07, 16).rotateX(Math.PI), M.cr2, 0, -0.285, 0)); b.add(caja(0.012, 0.16, 0.02, M.g, 0, 0.15, 0.024, 0.004)); b.rotation.set(0.35, 0, -0.5); BIROME.add(b); BIROME.userData.b = b; sombras(BIROME); }
function ponerBirome(u) { const x = lerp(-0.02, 0.2, u) + 0.012 * Math.sin(u * 40), y = -0.02 + 0.045 * Math.sin(u * 34) * (1 - sg(u, 0.9, 1)); const s = eio(sg(u, 0.55, 1)); BIROME.position.set(x + 0.62 * s, y - 0.42 * s, 0.06 + 0.1 * s); BIROME.userData.b.position.set(0.1, 0.2, 0.1); BIROME.children[0].position.set(-0.06, 0.19, 0.03); }
// ---- las miniaturas de los videos: se sacan una vez con la misma escena ----
function capturar(k, prep, cam, alto) {
  prep(); for (const p of TODOS) p.raiz.visible = false; for (const o in GL) GL[o].visible = false; for (const o in ROT_) ROT_[o].visible = false; for (const o of TACS) o.visible = false; for (const g of GUIAS) g.visible = false; for (const o in PALMAS) PALMAS[o].visible = false; BRAZO_A.visible = IMPACTO.visible = CELU.visible = LINTERNA.visible = CELMESA.visible = false;
  ponerCam(cam, 0, true); camera.updateMatrixWorld(true); renderer.render(scene, camera);
  const c = document.createElement("canvas"); c.width = 1080; c.height = alto; c.getContext("2d").drawImage(renderer.domElement, 0, 960 - alto / 2, 1080, alto, 0, 0, 1080, alto); MINI[k] = c; return c;
}
{
  const solo = (s) => { for (const o of TALLER) o.visible = false; CAB.visible = ASI.visible = ESQ.visible = PAPEL.visible = autoW.visible = autoS.visible = tablet.visible = RELOJ.visible = CARRO.visible = false; s.visible = true; TERMO.visible = false; CINTO.visible = false; scene.background.setHex(0xa9c3dc); };
  calleT.repeat.set(0.62, 1); calleT2.repeat.set(0.8, 1);
  capturar("a", () => { solo(ASI); luces("asi"); }, CAM_VISOR, 690);
  const CT = [AX - 0.42, 1.36, 1.5, AX + 0.14, 0.6, -0.02, 46];
  capturar("t", () => { solo(ASI); luces("asi"); ponerTermoAsiento(0.12, -5.2); }, CT, 960);
  { const p = enPantalla(TERMO.position.clone()), px = p[0], py = p[1] - (960 - 480), e = Math.max(900 / 1080, 800 / 960); MINI.pt = [30 + (900 - 1080 * e) / 2 + px * e, 280 + (800 - 960 * e) / 2 + py * e]; }
  capturar("s", () => { solo(ESQ); luces("esq"); autoS.visible = true; ponerAuto(autoS, { x: EX - 1.0, z: 0.0, giro: -0.35 }); for (const r of autoS.userData.ruedas) r.rotation.y = r.userData.sz > 0 ? -0.55 : 0; }, [EX - 3.3, 0.62, 2.1, EX - 2.1, 0.5, 1.0, 46], 690);
  for (const r of autoS.userData.ruedas) r.rotation.y = 0;
}
// la escena quieta del taller, fusionada por material (menos dibujos)
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
