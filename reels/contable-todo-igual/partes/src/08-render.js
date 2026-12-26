// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const enPan = (pa) => ["P1b", "P5a", "P5", "P5i", "P5m", "P5x", "P5p", "P5f", "Q1", "Q1t", "Q1a", "Q4", "Q4r", "Q4p", "Q4n"].includes(pa);
fusionar(OF, [puertaG, MON, SOPORTE, PILA, TABLA, SILLA_A, TECLADO, PAPELES, TAZA]); fusionar(PAN, [FRENTE, PERCHA, BANDEJA_M, CANASTO]); fusionar(FRENTE, [hojaCalle, campanita]); fusionar(PERCHA);
const TORSO_M = (() => { const br = new Set(); for (const b of marcelo.brazos) for (const o of [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano]) for (let p = o; p && p !== marcelo.cuerpo; p = p.parent) br.add(p); return marcelo.cuerpo.children.filter((o) => !br.has(o) && o.visible); })();
function ponerMon(pa) {
  if (pa === "C") { MON.position.set(0.34, MESA_Y, 0.84); MON.rotation.y = -0.42; }
  else { MON.position.set(pa === "Q2" || pa === "Q2p" ? -0.68 : -0.98, MESA_Y, pa === "Q2" ? 1.16 : 0.98); MON.rotation.y = pa === "Q2p" ? 0 : Math.PI - 0.75; }
}
function camMon(t, t0) {
  MON.updateMatrixWorld(true); const c = MON.localToWorld(V3(0, MON_Y + MON_H / 2 - 0.035, 0.016)), alto = lerp(1.26, 1.21, eio(sg(t, t0, t0 + 1.8))), d = alto / (2 * Math.tan(18 * D2R)); ponerCam([c.x, c.y, c.z + d, c.x, c.y, c.z, 36], t, true);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], tipo = typeof pl[2] === "string" ? pl[2] : null; planoActual = pa;
  const pan = enPan(pa), est = !pan && tipo !== "cel"; luces(pan, pa === "Q4r"); OF.visible = est; PAN.visible = pan; FRENTE.visible = pa === "Q4r"; scene.background.setHex(pan ? 0xe9ece6 : 0xe9e6d8);
  // ---- el estudio ----
  if (est) {
    ponerMon(pa); PILA.visible = TABLA.visible = pa === "P4"; TECLADO.visible = pa !== "P4"; PAPELES.visible = pa !== "P4" && pa !== "Q2" && pa !== "Q2p"; TAZA.visible = pa !== "P4" && pa !== "C"; MON.visible = pa !== "P4";
    puertaG.rotation.y = pa === "Q3" ? 1.35 * eio(sg(t, T.sale + 0.08, T.sale + 0.4)) : 0; SOPORTE.visible = ESTUDIO_P.includes(pa); SOPORTE.position.set(CEL_E.x, MESA_Y, CEL_E.z); SOPORTE.rotation.y = -0.12;
    if (pa === "P4") PILA.children.forEach((g, i) => { const e = i < 2 ? 1 : eo(sg(t, T.p4 - 0.05, T.p4 + 0.22)); g.position.y = MESA_Y + 0.013 + i * 0.026 + (1 - e) * 0.5; });
    if (pa === "Q2p" || pa === "Q2" || pa === "C") dibujarPanel(pa === "C" ? 1 : pa === "Q2" ? 0 : t < T.hec ? 0 : Math.max(0.01, sg(t, T.hec, T.hec + 0.25))); else dibujarPanel(0);
  }
  if (pan) { BANDEJA_M.visible = pa !== "P5p"; CANASTO.visible = ["P5a", "P5", "Q4", "Q4n"].includes(pa); if (FRENTE.visible) { hojaCalle.rotation.y = -1.45 * eio(sg(t, T.q4r - 0.3, T.q4r + 0.2)); campanita.rotation.z = 0.5 * Math.sin((t - T.camp) * 22) * Math.exp(-Math.max(0, t - T.camp) * 2.6); } }
  // ---- cámara ----
  if (!tipo) ponerCam(catmull(pl[2], t), t, ["P2", "P3", "Q3", "Q1", "Q1t"].includes(pa));
  if (tipo === "panel") camMon(t, T.q2p);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const k in PALMAS) PALMAS[k].visible = false; for (const k in SOBRES) SOBRES[k].visible = false; for (const k in REC) REC[k].visible = false; celA.visible = celM.visible = BANDEJA_H.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
  if (tipo !== "cel" && tipo !== "panel" && pa !== "P4") {
    const adri = pa === "P5i" ? null : poseAdriana(t, pa), pA = ponerP(adriana, adri), pL = ponerP(lucas, poseLucas(t, pa)), pM = ponerP(marcelo, poseMarcelo(t, pa)), pB = ponerP(brian, poseBrian(t, pa)); ponerP(rodrigo, poseRodrigo(t, pa));
    for (const o of TORSO_M) o.visible = pa !== "P5i"; for (const o of marcelo.raiz.children[0].children) if (o !== marcelo.cuerpo) o.visible = pa !== "P5i";   // (r2) en el inserto quedan solo el brazo y la mano
    const cv = camera.position.clone(), haciaC = (per, i) => cv.clone().sub(manoPos(per, i));
    if (pL && pL.x > 2.1) lucas.raiz.visible = false; SILLA_A.visible = est; SILLA_A.position.set(ADR.x, 0, ADR.z - 0.02); if (pA) SILLA_A.rotation.y = pA.giro * 0.6;
    if (pA && pA.palmas) { palma("aI", adriana, 0, 1.15, V3(0.45, 0.85, 0.2), haciaC(adriana, 0)); palma("aD", adriana, 1, 1.15, V3(-0.45, 0.85, 0.2), haciaC(adriana, 1)); }
    if (pA && pA.pide > 0.01) { const u = pA.pide, d = V3(0, 0.05, 1).lerp(V3(0.75, 0.55, -0.35), u), f = V3(0, -1, 0).lerp(haciaC(adriana, 0).normalize(), Math.min(1, u * 1.4)); palma("aI", adriana, 0, lerp(0.95, 1.15, u), d, f); }   // (r2) sube desde el escritorio
    if (pM && pM.palmas) { palma("mI", marcelo, 0, 1.25, V3(0.45, 0.85, 0.2), haciaC(marcelo, 0)); palma("mD", marcelo, 1, 1.25, V3(-0.45, 0.85, 0.2), haciaC(marcelo, 1)); }
    // el sobre de Lucas: fijo delante del pecho, girado hacia la cámara
    if (pL && pL.sobre && lucas.raiz.visible) { const S = SOBRES[pL.sobre]; S.visible = true; S.position.copy(lucas.cuerpo.localToWorld(V3(0, pa === "P1" ? 0.1 : 0.19, 0.45))); S.rotation.set(-0.12, pL.sale ? pL.giro : pL.giro * 0.55, 0.03); }
    if (pL && pL.pica > 0) { const w = puertaG.localToWorld(V3(PTA.x1 - PTA.x0 - 0.17, 1.0, 0.12)); pL.manoI = lerpV(pL.manoI, aCuerpo(lucas, w), pL.pica); lucas.poner(pL); lucas.raiz.updateMatrixWorld(true); }
    // los recibos en las manos
    const enMano = (R, per, i, dy = 0.07, ry = 0, rz = 0, en = null) => {   // i = 0: la mano izquierda, agarra el borde derecho de la hoja (en pantalla)
      const s = en ?? (i === 0 ? 1 : -1), P = R.userData.pulgar; R.visible = true; R.position.copy(manoPos(per, i)).add(V3(-s * (REC_W / 2 - 0.035), dy, pa === "P5i" ? 0.135 : 0.1)); R.rotation.set(-0.06, ry, rz);
      P.forEach((m, k) => { m.visible = (k === 1) === (s > 0); m.material.color.setHex(per.cfg.piel); }); };
    if (pa === "P5a") { if (t < T.da) enMano(REC.brian, marcelo, 0, 0.09, 0.08, 0); else enMano(REC.brian, brian, 1, 0.09, -0.05, 0, 1); }
    if (pM && pM.recibo) { if (pM.recibo === "nov") enMano(REC.nov, marcelo, 0, 0.09, 0.04, -0.02); else { enMano(REC.nov, marcelo, 0, 0.07, 0, -0.02); enMano(REC.oct, marcelo, 1, 0.07, 0, 0.02); } }
    if (pM && pM.bandeja) { const a = manoPos(marcelo, 0), b = manoPos(marcelo, 1); BANDEJA_H.visible = true; BANDEJA_H.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0.02, 0.05, 0.05)); BANDEJA_H.rotation.set(0.16, pM.giro, 0); }
    // los celulares
    if (pa === "P1") { dibujarPantA("llamada"); celA.visible = true; celA.position.copy(manoPos(adriana, 1)).add(V3(0.0, 0.135, 0.05)); celA.rotation.set(-0.12, 0.42, 0.06); }
    if (ESTUDIO_P.includes(pa)) { const vib = pa === "P2" ? T.vib2 : pa === "P3" ? T.vib3 : T.vib4; dibujarPantA(t < vib ? (pa === "P3" ? "16:00" : "11:00") : "audio"); celA.visible = true; celA.position.set(CEL_E.x + (en(t, vib, vib + 0.45) ? 0.007 * Math.sin(t * 160) : 0), MESA_Y + 0.135, CEL_E.z + 0.005); celA.rotation.set(-0.3, -0.12, 0); }
    if (["P1b", "Q1", "Q4", "P5", "P5m"].includes(pa)) { dibujarPantM(pa === "P1b" ? "llamada" : t > T.vibq + 0.1 ? "mensaje" : "reposo"); celM.visible = pa === "P1b" || pa === "Q1"; celM.position.set(PX + 0.1 + (pa === "Q1" && en(t, T.vibq, T.vibq + 0.45) ? 0.008 * Math.sin(t * 160) : 0), MOST_Y + 0.1, 0.92); celM.rotation.set(-0.42, -0.1, 0); }
    if (pM && pM.cel) { dibujarPantM(pM.cel); celM.visible = true; celM.position.copy(manoPos(marcelo, 0)).add(V3(0.0, 0.1, 0.045)); const f = pa === "Q4n"; celM.rotation.set(-0.15, f ? 0.12 : -0.35, f ? -0.05 : 0.05); }
    SOPORTE_M.visible = pa === "P1b" || pa === "Q1";
  } else SILLA_A.visible = est && pa !== "P4";
  // ---- insertos ----
  ponerCelu(false);
  if (tipo === "recibo") { const R = REC.nov; R.updateMatrixWorld(true); camPantalla(R, V3(0.015, 0.03, 0.004), V3(0, 0, 1), REC_H, lerp(0.55, 0.575, eio(sg(t, T.p5i, T.p5m))), 38, t); }
  if (tipo === "cel") {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true); ponerCelu(true);
    if (pa === "Q1m") dibujarMensaje(pu(sg(t, T.abre - 0.03, T.abre + 0.34)));
    if (pa === "Q1n") dibujarLista(0, 1, -1);
    if (pa === "Q4i") t < T.q4i + 0.3 ? dibujarLista(0, 0, -1, -1, pu(sg(t, T.q4i + 0.12, T.q4i + 0.48)), 1) : dibujarLista(0, 0, -1, -1, -1, 2);
    if (pa === "Q1c") {
      const K = [T.k1, T.k2, T.k3, T.k4, T.k5, T.k6]; let n = 0; const ret = 0.14; while (n < 6 && t >= K[n] + ret) n++;
      if (t >= T.conf + 0.16) dibujarEnviado(sg(t, T.conf + 0.16, T.conf + 0.4));
      else if (n < 6) { const ab = n === 0 ? 1 : eo(sg(t, K[n - 1] + ret, K[n - 1] + ret + 0.14)); dibujarLista(n, ab, t >= K[n] - 0.03 ? Math.max(0, pu(sg(t, K[n] - 0.03, K[n] + 0.36))) : -1); }
      else dibujarLista(6, 0, -1, pu(sg(t, T.conf - 0.03, T.conf + 0.34)));
    }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
// el soporte del celular de Marcelo, en el mostrador
const SOPORTE_M = SOPORTE.clone(); SOPORTE_M.position.set(PX + 0.1, MOST_Y, 0.9); scene.add(SOPORTE_M);
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
  const habla = (k, per, t0, { sobre = 90, dual = false, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
  const audio = (k, t0, ka, tc, cy = 1520) => { if (t < t0 - 0.04) return; const g = ka && t < tc ? GL[ka] : GL[k]; ponerGlobo(g, 540, cy, ka && t >= tc ? 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)) : ent(t0 - 0.04), null, 1); };
  if (pa === "P1") { const y = lerp(502, 330, eio(sg(t, T.sube, T.sube + 0.15))); if (t < T.a1 + CORTE.a1) hablar(GL.a1a, adriana, 1, 1, 0, y, 1860, 60); else habla("a1", adriana, T.a1, { dual: true, minY: y, sobre: 60 }); }
  if (pa === "P1b") habla("m2", marcelo, T.m2);
  if (pa === "P2") audio("u3", T.m3, "u3a", T.nota2);
  if (pa === "P3") audio("u4", T.m4);
  if (pa === "P4") { rot("p4a", T.rot, 1150); rot("p4b", T.rot2, 1508); }
  if (pa === "P5") habla("m5", marcelo, T.m5);
  if (pa === "P5i") { if (t >= T.a6 - 0.04) ponerGlobo(GL.a6, 540, 330, ent(T.a6 - 0.04), [1080, 640], 1); }
  if (pa === "P5m") habla("m7", marcelo, T.m7);
  if (pa === "P5x") habla("a8", adriana, T.a8, { dual: true });
  if (pa === "P5p") habla("m9", marcelo, T.m9, { dual: true, minY: 210, sobre: 60 });
  if (pa === "Q1t") habla("m2", marcelo, T.m2b);
  if (pa === "Q1a") habla("m11", marcelo, T.m11);
  if (pa === "Q2") habla("a12", adriana, T.a12);
  if (pa === "Q2p") { rot("q2", T.q2p + 0.3, 1500); if (t < T.l13 + 0.75) ponerGlobo(GL.l13, 690, 330, ent(T.l13 - 0.03), [1080, 520], 1); }
  if (pa === "Q3") { if (t < T.sale + 0.08) audio("u14", T.m14, "u14a", T.biz); else rot("q3", T.sale + 0.1, 1470); }
  if (pa === "Q4") habla("m15", marcelo, T.m15, { minY: 352 });
  if (pa === "Q4r") habla("r16", rodrigo, T.r16);
  if (pa === "Q4n") habla("m17", marcelo, T.m17, { dual: true });
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
