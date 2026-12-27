// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const CAMV = () => camera.position.clone();
const DIRC = (x, y, z) => V3(x, y, z).applyQuaternion(camera.quaternion);   // direcciones de pantalla
// el tarro colgado del asa: el puño agarra el mango (horizontal), el tarro cuelga derecho con la etiqueta hacia cámara
function colgar(T_, H, per, i, k = 1) {
  const m = manoPos(per, i), f = CAMV().sub(m).setY(0).normalize(), lado = V3(f.z, 0, -f.x), y = V3(0, 0.75, 0).addScaledVector(f, 0.66); if (i === 0) lado.negate();
  const p = agarrar(H, per, i, lado, y, 0.0135); T_.visible = true; T_.scale.setScalar(k); T_.rotation.set(0, Math.atan2(f.x, f.z), 0); T_.position.copy(p).add(V3(0, -T_.userData.yAsa * k, 0)); asa(T_, false);
}
const apoyar = (T_, p, giro = 0) => { T_.visible = true; T_.scale.setScalar(1); T_.position.copy(p); T_.rotation.set(0, giro, 0); asa(T_, true); if (T_.userData.etiq) T_.userData.etiq.visible = true; };
function luces(liv) {
  if (liv) { sol.position.set(XL - 2.2, 4.6, 6.5); sol.target.position.set(XL, 1.4, -0.5); sol.color.set(0xffffff); sol.intensity = 0.95; cielo.color.set(0xffffff); cielo.groundColor.set(0xe6e4de); cielo.intensity = 1.55; relleno.position.set(XL + 1, 3, 9); relleno.target.position.set(XL, 1.4, 0); relleno.color.set(0xffffff); relleno.intensity = 0.62; rim.intensity = 0; scene.environmentIntensity = 0.4; }
  else { sol.position.set(2.6, 6, 6.5); sol.target.position.set(0, 0.8, -0.5); sol.color.set(0xfff6ea); sol.intensity = 1.55; cielo.color.set(0xf8faf6); cielo.groundColor.set(0x8a8678); cielo.intensity = 1.75; relleno.position.set(2, 3.5, 9); relleno.target.position.set(0, 1, 0); relleno.color.set(0xf4f6ff); relleno.intensity = 0.8; rim.intensity = 0.6; scene.environmentIntensity = 0.45; }
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
const NADA = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of [...Object.values(MG), ...Object.values(TAR), ...TAPAS, ...LITROS, manoCel, ROD, CEL, TABLET]) o.visible = false; };
const ponerP = (per, pr) => { per._pr = pr; if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
const enLiv = (pa) => ["P1v", "P2", "P2b", "Q3l", "FOTO"].includes(pa);
// ---- las dos fotos: la escena del living renderizada una vez a un lienzo ----
function sacarFoto(k, n, marcos) {
  NADA(); FERR.visible = false; LIV.visible = SOF.visible = true; BANCO.visible = false; pared(n, marcos); luces(true); ponerP(susana, poseSusana(0, "FOTO"));
  for (const k2 in GL) GL[k2].visible = false; for (const k2 in ROT_) ROT_[k2].visible = false;
  const W = 720, H = 1220, a0 = camera.aspect; camera.aspect = W / H; ponerCam([XL, 1.62, 3.9, XL, 1.42, ZP, 38], 0, true); camera.updateMatrixWorld(true); if (susana.ojoLejano) susana.ojoLejano(camera.position);
  const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4 }); renderer.setRenderTarget(rt); renderer.render(scene, camera); const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px); renderer.setRenderTarget(null); rt.dispose(); camera.aspect = a0; camera.updateProjectionMatrix();
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d"), im = x.createImageData(W, H), aS = (v) => { v /= 255; return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); };
  for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const a = ((H - 1 - y) * W + i) * 4, o = (y * W + i) * 4; for (let c = 0; c < 3; c++) im.data[o + c] = aS(px[a + c]); im.data[o + 3] = 255; }
  x.putImageData(im, 0, 0); FOTOS[k] = cv;
}
// la burbuja en el living: a la altura del pecho, con la cola hacia arriba (la pared queda libre)
function hablarBajo(g, per, s, cy = 1555, dx = 0) { const [mx] = enPantalla(bocaW(per)); const [, my] = enPantalla(bocaW(per)); cy = Math.min(cy, 1650 - g.userData.H / 2); ponerGlobo(g, mx + dx, cy, s, [mx, Math.min(my, cy - g.userData.H / 2 - 50)], 1); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", liv = enLiv(pa);
  NADA(); FERR.visible = !liv; LIV.visible = liv; luces(liv);
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t, pa === "P2" || pa === "P2b" || pa === "Q3l");
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  if (!inserto && pa !== "P1v" && pa !== "Q1e" && pa !== "Q3") { ponerP(susana, poseSusana(t, pa)); ponerP(gustavo, poseGustavo(t, pa)); ponerP(graciela, poseGraciela(t, pa)); }
  // ---- el living ----
  if (liv) {
    const n = pa === "P1v" ? 0 : pa === "Q3l" ? -1 : pa === "P2b" ? 5 : t < T.l2 ? 1 : t < T.l3 ? 2 : t < T.l4 ? 3 : t < T.l5 ? 4 : 5; pared(n); SOF.visible = pa === "P1v"; BANCO.visible = pa === "P2" || pa === "P2b"; if (BANCO.visible) { const L = LITROS[n - 1]; L.visible = true; L.position.set(XL, 0.96, 0.12); L.rotation.y = 0; }
    if (pa === "P2") { const t0 = [T.p2, T.l2, T.l3, T.l4, T.l5][n - 1]; PARCHES[n - 1].scale.setScalar(0.86 + 0.14 * bk(sg(t, t0, t0 + 0.16))); }
    if (gustavo.raiz.visible) { // el rodillo en la mano derecha
      const u = gustavo._pr._ap ?? 0, atras = pa === "P2b", d = atras ? V3(0.2, 1, -0.15) : V3(0.12, 1, 0.15).lerp(V3(-0.62, 0.5, -0.62), u), fr = atras ? V3(0, 0.15, 1) : V3(0, 0, 1); const p = agarrar(MG.rod, gustavo, 1, d, atras ? V3(-0.6, 0, -0.8) : V3(-0.75, 0.1, 0.65), 0.02); ROD.visible = true; orientar(ROD, d, fr); ROD.position.copy(p);
      
    }
  }
  // ---- el tarro de Susana ----
  if (pa === "P1" || pa === "Q2") colgar(pa === "P1" ? TAR.sin : TAR.con, MG.asaS, susana, 0);
  if (pa === "Q1") { apoyar(TAR.nuevo, TN, 0.12); TAR.nuevo.userData.etiq.visible = false; }
  if (pa === "Q1e") { apoyar(TAR.nuevo, V3(-0.12, MOS.h, 0), 0.0); const u = sg(t, T.pega - 0.2, T.pega), e = TAR.nuevo.userData.etiq; e.position.set(0, 0.29 * 0.47 + 0.05 * (1 - u), 0.22 * (1 - eo(u))); e.scale.setScalar(1 + 0.25 * (1 - eo(u))); e.visible = t > T.pega - 0.2; if (t >= T.pega) { const k = 1 + 0.05 * Math.sin(Math.PI * sg(t, T.pega, T.pega + 0.16)); e.scale.setScalar(k); } } else { const e = TAR.nuevo.userData.etiq; e.position.set(0, 0.29 * 0.47, 0); e.scale.setScalar(1); }
  if (pa === "Q2d") apoyar(TAR.con, V3(0.03, MOS.h, 0.06), 0.3);
  if (pa === "C") { apoyar(TAR.apoyo, V3(-0.215, MOS.h, -0.1), 0); apoyar(TAR.grac, V3(-0.215, MOS.h + 0.285, -0.1), 0.12); }
  // ---- las tapas en abanico ----
  if (pa === "P1f") { const e = bk(sg(t, T.p1f - 0.1, T.p1f + 0.18)), c = gustavo.cuerpo.localToWorld(V3(0, 0.36, 0.42)), R = 0.3; for (let i = 0; i < 3; i++) { const a = (i - 1) * e, o = TAPAS[i]; o.visible = true; o.scale.setScalar(0.92); o.position.set(c.x + a * 0.272, c.y + 0.225 - 0.05 * Math.abs(a), c.z + (i === 1 ? 0.03 : 0)); o.rotation.set(-0.08, 0, -a * 0.14); } }
  // ---- el celular de Graciela ----
  if (pa === "P3" || pa === "Q4") { dibujarCel(pa === "P3" ? "parches" : "lisa"); const m = manoPos(graciela, 0), g = V3(GUS_1.x, 1.4, GUS_1.z).sub(m).normalize(); CEL.visible = manoCel.visible = true; CEL.scale.setScalar(1.7); orientar(CEL, V3(0, 1, 0).addScaledVector(g, -0.1), g.lerp(DIRC(1, 0, 0), 0.35)); CEL.position.copy(m).sub(V3(0.006, -0.112, -0.03).multiplyScalar(1.7).applyQuaternion(CEL.quaternion)); graciela.brazos[0].mano.visible = false; manoCel.scale.copy(CEL.scale); manoCel.quaternion.copy(CEL.quaternion); manoCel.position.copy(CEL.position); manoCel.userData.manga.visible = false; }
  // ---- la tablet (solo parte 2) ----
  if (parte2 && !liv && pa !== "C") {
    TABLET.visible = pa !== "Q1e" && !inserto || ["nuevo", "busca", "nombre"].includes(pl[2]); TABLET.position.copy(TAB_POS); TABLET.scale.setScalar(1); TABLET.rotation.set(0, inserto ? 0 : Math.PI - 0.25, 0);
    if (pa === "Q3") { TABLET.position.set(0.735, MOS.h, -0.02); TABLET.rotation.y = Math.PI - 0.06; dibujarRepetir(t >= T.listo); }
    else if (pa === "Q1t") { const u = t - T.q1t; dibujarNuevo(u < 0.12 ? 0 : u < 0.36 ? 1 : u < 0.98 ? 2 : u < 1.15 ? 3 : u < 1.32 ? 4 : u < 1.49 ? 5 : 6, Math.min(6, Math.max(0, Math.floor((u - 0.36) / 0.09) + 1)), t >= T.guarda); }
    else if (pa === "Q2b") { if (t < T.abre) dibujarBusca(Math.min(6, Math.floor(sg(t, T.busca, T.busca + 0.38) * 6.99)), t < T.salen ? 0 : t < T.salen + 0.1 ? 1 : 2, t >= T.toca ? 0 : -1); else dibujarFicha(); }
    else if (pa === "Q4i") dibujarNombre(...(t < T.borra ? [0, 1] : t < T.escribe ? [1, 1 - sg(t, T.borra, T.escribe - 0.03)] : t < T.guarda2 ? [2, sg(t, T.escribe, T.escribe + 0.42)] : [3, 1]));
    else if (t < T.q2b) dibujarBusca(0, 0, -1); else dibujarFicha();
  }
  if (pa === "Q3") { TAR.chico.visible = true; TAR.chico.scale.setScalar(1); const u = bk(sg(t, T.listo - 0.05, T.listo + 0.2)); TAR.chico.position.set(0.455, MOS.h + 0.25 * (1 - u), -0.12); TAR.chico.rotation.set(0, Math.PI - 0.15, 0); TAR.chico.visible = t > T.listo - 0.05; }
  if (inserto) {
    const d = pl[1]; FERR.visible = true;
    if (pl[2] === "foto") { dibujarCel(pa === "P3f" ? "parches" : "lisa"); CEL.visible = manoCel.visible = true; CEL.scale.setScalar(1.35); CEL.position.set(-0.1, 1.35, 0.95); CEL.rotation.set(-0.05, 0.0, 0.025); camPantalla(CEL, V3(0, 0.003, 0.0068), V3(0, 0, 1), 0.174 * 1.35, lerp(0.8, 0.84, eio(sg(t, d, d + 1.2))), 34, t, 0.03 * (1 - eo(sg(t, d, d + 0.3)))); manoCel.quaternion.copy(CEL.quaternion); manoCel.scale.copy(CEL.scale); manoCel.position.copy(CEL.position); manoCel.userData.manga.visible = true; }
    else { TABLET.updateMatrixWorld(true); const [, H] = TABLET.userData.tam; camPantalla(TABLET.userData.pivote, V3(0, H * 0.572, 0.0065), V3(0, 0, 1), H, lerp(0.62, 0.64, eio(sg(t, d, d + 1.8))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.35)))); }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : ti < 0.2 ? 1 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 80, minY = 285, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, t0 < 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1640, sobre); };
    const bajo = (k, per, t0, hasta = 99, cy) => { if (t >= t0 - 0.04 && t < hasta) hablarBajo(GL[k], per, ent(t0 - 0.04), cy); };
    const voff = (k, t0, y, x = 540, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], x, y, ent(t0 - 0.04), null, 1); };
    if (pa === "P1") habla("s1", susana, T.s1, { minY: 620, sobre: 60 });
    if (pa === "P1t") { bajo("g2", gustavo, T.g2, 99, 1420); rot("r14", T.r14, 385); }
    if (pa === "P1s") habla("s3", susana, T.s3);
    if (pa === "P1f") habla("g4", gustavo, T.g4);
    if (pa === "P1c") habla("s5", susana, T.s5);
    if (pa === "P2") { const n = t < T.l2 ? 1 : t < T.l3 ? 2 : t < T.l4 ? 3 : t < T.l5 ? 4 : 5; rot("l" + n, n === 1 ? T.p2 - 1 : [0, T.p2, T.l2, T.l3, T.l4, T.l5][n], 368); bajo("s6", susana, T.s6, T.g7 - 0.04); bajo("g7", gustavo, T.g7, T.l2); bajo("s8", susana, T.s8, T.g7b - 0.04); bajo("g7", gustavo, T.g7b, T.l3); bajo("s10", susana, T.s10, T.g11 - 0.2); bajo("g11", gustavo, T.g11); }
    if (pa === "P2b") { rot(t < T.rot2 ? "p2a" : "p2b", t < T.rot2 ? T.rot1 : T.rot2, 1480); }
    if (pa === "P3") habla("c9", graciela, T.c9, { minY: 420 });
    if (pa === "P3f") voff("c12", T.c12, 1530);
    if (pa === "P3g") habla("g13", gustavo, T.g13);
    if (pa === "P3c") rot("p3", T.rot0, 1440);
    if (pa === "Q1") habla("g15", gustavo, T.g15, { minY: 420 });
    if (pa === "Q1t") voff("s16", T.s16, 365);
    if (pa === "Q2") habla("s1", susana, T.s1b, { minY: 430, sobre: 60 });
    if (pa === "Q2t") bajo("g2", gustavo, T.g2b, 99, 1420);
    if (pa === "Q2s") habla("s3", susana, T.s3b);
    if (pa === "Q2b") { if (t < T.g17 - 0.04) rot("q2", T.rotQ2, 385); voff("g17", T.g17, 375); }
    if (pa === "Q2d") { if (t < fin_("g17")) habla("g17", gustavo, T.g17); habla("s5", susana, T.s5b); }
    if (pa === "Q3") rot("q3a", T.q3 + 0.1, 1480);
    if (pa === "Q3l") { if (t < T.rotQ3b) rot("q3a", 0, 400); else rot("q3b", T.rotQ3b, 420); bajo("s18", susana, T.s18, T.g19 - 0.04); bajo("g19", gustavo, T.g19, T.s20 - 0.3); bajo("s20", susana, T.s20); }
    if (pa === "Q4") habla("c9", graciela, T.c9b, { minY: 420 });
    if (pa === "Q4f") voff("c21", T.c21, 1530);
    if (pa === "Q4g") { voff("c21", T.c21, 345, 400, T.g22 - 0.04); habla("g22", gustavo, T.g22); }
    if (pa === "Q4d") { habla("c23", graciela, T.c23, { hasta: T.g24 - 0.3 }); habla("g24", gustavo, T.g24); }
  }
  renderer.render(scene, camera);
}
sacarFoto("parches", 5, true); sacarFoto("lisa", -1, false); pared(0);
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => (p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null); return { plano: planoActual, avisos: AVISOS.slice(), gus: cab(gustavo), sus: cab(susana), gra: cab(graciela) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
