// ================= RENDER =================
const manoW = (per, i, off = [0, 0, 0]) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(...off)); };
// el celular entre las dos manos, con las manos en sus bordes
function celDosManos(cel, per, pp, mira) {
  const y = (pp.manoI[1] + pp.manoD[1]) / 2, z = pp.manoI[2]; per.raiz.updateMatrixWorld(true);
  cel.visible = true; cel.position.copy(per.cuerpo.localToWorld(V3(0, y + 0.09, z + 0.05))); cel.lookAt(mira); cel.updateMatrixWorld(true);
  const W2 = (0.08 * CEL_K) / 2 + 0.012, a = aCuerpo(per, cel.localToWorld(V3(W2, -0.045, -0.004))), b = aCuerpo(per, cel.localToWorld(V3(-W2, -0.045, -0.004))), [i, d] = a[0] > b[0] ? [a, b] : [b, a];
  pp.manoI = i; pp.manoD = d; pp.codoI = [0.9, -0.7, -0.1]; pp.codoD = [-0.9, -0.7, -0.1]; per.poner(pp);
}
const frente = (g) => V3(Math.sin(g), 0, Math.cos(g));
let luzEn = null;
// la lámpara en las dos manos, a la altura de la panza; la etiqueta cuelga adelante y mira a la cámara (dirE)
function lampDos(per, pp, { y = 0.25, z = 0.37, etq = null, prendida = true } = {}) {
  const k = per.cfg.alto ?? 1; per.poner(pp); per.raiz.updateMatrixWorld(true); const b = per.cuerpo.localToWorld(V3(0, y, z)); LUNA.visible = true; LUNA.position.copy(b); LUNA.rotation.set(0, pp.giro, 0); prender(prendida); luzEn = prendida ? b.clone().add(V3(0, LUY, 0)).addScaledVector(frente(pp.giro), 0.2) : null;
  pp.manoI = [0.125, y + 0.0, z + 0.01]; pp.manoD = [-0.125, y + 0.0, z + 0.01]; pp.codoI = [0.9, -0.7, -0.1]; pp.codoD = [-0.9, -0.7, -0.1]; per.poner(pp);
  if (etq !== null) colgarEtq(0.075, 0.115, frente(etq));
}
// en una mano (i): la base apoyada en la palma
function lampUna(per, pp, mano, { etq = null, prendida = true, i = 0 } = {}) {
  pp[i ? "manoD" : "manoI"] = mano; pp[i ? "codoD" : "codoI"] = i ? [-0.9, -0.75, -0.1] : [0.9, -0.75, -0.1]; per.poner(pp); const m = manoW(per, i, [0, -0.05, 0]); LUNA.visible = true; LUNA.position.copy(m).add(V3(0, 0.055, 0)); LUNA.rotation.set(0, pp.giro, 0); prender(prendida); luzEn = prendida ? LUNA.position.clone().add(V3(0, LUY, 0.22)) : null; if (etq !== null) colgarEtq(0.11, 0.1, frente(etq));
}
// la mano que corre la tela: agarra la tela en el punto s (a la altura y) y se suelta hacia el gesto de "pasá"
const S_MANO = 0.16, Y_MANO = 1.0, INVITA = [-0.47, 0.36, 0.24];
function manoTela(per, pp, u, i = 1, s = pp.s ?? S_MANO) {
  per.poner(pp); const q = aCuerpo(per, cortPt(s, Y_MANO, u).add(V3(0, 0, 0.05))), n = i ? "manoD" : "manoI"; const base = pp[n]; let m = L3(base, q, cl(pp.toma ?? 1)); m = L3(m, INVITA, pp.suelta ?? 0);
  pp[n] = m; pp[i ? "codoD" : "codoI"] = [i ? -0.9 : 0.9, -0.6, 0.0]; per.poner(pp);
}
const PORT = !!(VERM && VERM.startsWith("cam:"));
const gente = (t, pa) => {   // quién está en cada plano del local
  const S = { P1: "pg", P1p: "pg", P2: "pgw", P3: "pwf", P3v: "pwf", P4: "pm", P4c: "p", P4b: "pm", P4p: "pm", Q2: "pw", Q2b: "pw", Q3: "mp", Q3b: "p", Q4a: "pg", Q4: "pgwm", QC: "p" }[pa] ?? "";
  return S;
};
const esRin = (pa) => pa[0] === "S", esLiv = (pa) => pa[0] === "Q" && pa[1] === "1";
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, parte2 = t >= P2;
  const pl = planoEn(t), pa = pl[0], k = sg(t, pl[1], pl[3]); planoActual = pa;
  const rin = esRin(pa), liv = esLiv(pa), loc = !rin && !liv;
  LOC.visible = loc; RIN.visible = rin; LIV.visible = liv; for (const l of LUCES_L) l.visible = loc; for (const l of LUCES_R) l.visible = rin; for (const l of LUCES_V) l.visible = liv;
  scene.background = new THREE.Color(rin ? 0x0e1830 : liv ? 0xcfd6dc : 0xdcdad0);
  for (const o of [...TODOS.map((p) => p.raiz), celG, LUNA, ETQ, hilos[0], hilos[1], VASO, CAJAG, tabL]) o.visible = false;
  DESPEINE.visible = t >= T.p3 && !parte2; PULSO.visible = false; luzEn = null; luzLuna.visible = loc || rin; luzLuna.intensity = 0;
  etqF.map = parte2 ? etqPrecio : etqPriv; etqD.map = parte2 ? etqPriv : etqDorso;   // (r1) en la parte 2, atrás quedó la vieja: al girarla aparece el precio
  if (rin) {
    const ot = pa === "S1" ? graciela : EXTRAS[{ Sa: 4, Sb: 2, Sc: 6 }[pa]], pr = pa === "S1" ? poseGraciela(t, pa) : oyente(RX, t, { Sa: 0, Sb: 1, Sc: 2 }[pa]);
    ot.raiz.visible = true; lampDos(ot, pr, { y: 0.24, z: 0.36, etq: 0.0 }); luzEn = null;
    const pp = posePaola(t, pa); paola.raiz.visible = true; paola.poner(pp);
    // la mano al costado de la boca, del lado de la cámara y por delante de los labios
    const o = aCuerpo(paola, paola.cabeza.localToWorld(V3(0, 0, 0))); pp.manoI = [0.17, 0.28, 0.24]; pp.codoI = [0.8, -0.8, -0.1]; pp.manoD = [-0.19, o[1] + 0.07, 0.45]; pp.codoD = [-0.7, -0.9, 0.0]; paola.poner(pp);
  } else if (liv) {
    if (pa !== "Q1i") { const pr = poseGraciela(t, pa); graciela.raiz.visible = true; graciela.poner(pr); celDosManos(celG, graciela, pr, caraDe(graciela)); dibujarCelG(pa === "Q1" ? "ficha" : "pagado"); }
    else { celG.visible = true; celG.position.set(LX - 0.15, 1.45, 1.6); celG.rotation.set(0, 0, 0); celG.updateMatrixWorld(true); if (t < T.ent) dibujarCelG("ficha", 0, t >= T.tocC - 0.05 ? 1 : 0); else if (t < T.pag) dibujarCelG("entrega", t >= T.tocR ? 1 : 0, t >= T.tocP - 0.05 ? 1 : 0); else dibujarCelG("pagado"); ponerPulso(t, [[T.tocC, 528, 991], [T.tocR, 96, 580], [T.tocP, 500, 960]]); }
  } else if (PORT) {   // la portada: Paola asoma con el dedo en los labios, Graciela al lado
    cortina.userData.poner(0.46); ESTQ.visible = false; MERC.visible = true; const g = BASE(-0.56, 0.62, 0.2, t, E_.duda); g.cabeza = { giro: 0.1, asiente: 0.0, ladea: 0.05 }; g.ojos.x = 0.5; g.cejas = { alto: 1.0, ang: 0.35 }; g.boca = { sonrisa: 0, abierta: 0.3, ancho: 0.5 }; graciela.raiz.visible = true; lampDos(graciela, g, { y: 0.3, etq: 0.05 }); colgarEtq(0.03, 0.13, frente(0.05));
    const p = BASE(0.2, 0.44, -0.12, t, E_.amable); p.cabeza = { giro: 0.0, asiente: 0.02, ladea: -0.08 }; p.cejas = { alto: 0.8, ang: 0.2, asim: 0.4 }; p.dedoD = 1; p.ojos.x = -0.5; p.boca = { sonrisa: 0.5, abierta: 0, ancho: 0.8 }; paola.poner(p); p.manoD = aCuerpo(paola, paola.cabeza.localToWorld(V3(0.01, -0.03, 0.38))); p.codoD = [-0.5, -1, 0.15]; paola.raiz.visible = true; paola.poner(p); { const b = paola.brazos[1], m = b.mano; m.quaternion.setFromEuler(new THREE.Euler(0.12, 0, Math.PI - 0.16)); b.dedo.position.x = 0.046; b.dedo.scale.set(1, 1.05, 1); }   /* el índice, del lado del pulgar, e inclinado: en el medio del puño se leía como otra seña */   // (r1) el dedo derecho sobre los labios: shh
  } else {
    const u = cortU(t), vel = (cortU(t) - cortU(t - 0.07)) * 0.16; cortina.userData.poner(cl(u), -vel);
    ESTQ.visible = parte2 && pa !== "Q3i"; CAJAG.userData.hueco = 0; MERC.visible = !parte2; BOXG.visible = t < T.q4; MESG.position.set(pa === "Q4" || pa === "Q4a" ? -0.9 : pa === "Q2b" ? -0.4 : pa === "Q3" || pa === "Q3b" ? 0.03 : parte2 ? 0.07 : 0, 0, 0);
    for (const n of LETRERO) n.visible = pa !== "Q4a";   // (r2) en ese plano asomaba cortado por arriba
    const S = gente(t, pa), pq = pa === "Q4a" ? "Q4" : pa;
    if (S.includes("g")) {
      const pr = poseGraciela(t, pq); graciela.raiz.visible = true;
      if (pr.lampara) lampDos(graciela, pr, { etq: t < T.ab1 + PASA[0] ? 0.12 : pr.giro }); else if (pr.caja) {
        pr.manoI = [0.1, 0.17, 0.36]; pr.codoI = CODO_I; pr.manoD = [-0.17, 0.3, 0.38]; pr.codoD = CODO_D;
        manoTela(graciela, pr, u); graciela.raiz.updateMatrixWorld(true); CAJAG.visible = true; CAJAG.position.copy(graciela.cuerpo.localToWorld(V3(0.03, 0.19, 0.36))); CAJAG.rotation.set(0, pr.giro, 0); }
      else graciela.poner(pr);
      if (pa === "P1p") { LUNA.visible = false; ETQ.visible = hilos[0].visible = hilos[1].visible = false; }
    }
    if (S.includes("m")) { const pr = poseMica(t, pa); mica.raiz.visible = true; if (pr.lampara) lampDos(mica, pr, { prendida: false, etq: t < T.ab4 + PASA[0] ? 0.12 : pr.giro }); else if (pr.tiron !== undefined) { pr.toma = pr.tiron; pr.suelta = 0; manoTela(mica, pr, u, 0, 0.0); } else mica.poner(pr); }
    if (S.includes("w")) { const pr = poseWalter(t, pa); walter.raiz.visible = true; walter.poner(pr); if (pr.tapa > 0.25) { pr.boca.ancho = 0.3; pr.boca.sonrisa = 0; pr.manoD = L3([-0.27, 0.05, 0.16], aCuerpo(walter, walter.cabeza.localToWorld(V3(0.0, 0.13, 0.4))), pr.tapa); walter.poner(pr); } }
    if (S.includes("f")) EXTRAS.forEach((e, i) => { e.raiz.visible = true; e.poner(poseFila(i, t, pa)); });
    if (S.includes("p")) {
      const pp = posePaola(t, pq); paola.raiz.visible = true;
      if (pp.lleva) { lampUna(paola, pp, [0.12, 0.2, 0.36], { etq: pp.toma ? 0.0 : pp.giro }); }
      if (pp.vaso) { pp.manoI = [0.2, 0.3, 0.32]; pp.codoI = [0.9, -0.75, -0.1]; }
      if (pp.toma !== undefined && !pp.etiq) manoTela(paola, pp, u); else paola.poner(pp);
      if (pp.vaso) { const m = manoW(paola, 0, [0, -0.06, 0.02]); VASO.visible = true; VASO.position.copy(m).add(V3(0, -0.045, 0.05)); }
      if (pp.cierre) lampUna(paola, pp, [0.47, 0.72, 0.26], { etq: 0.0 });
      if (pp.etiq) { ponerLampMesa(t); const an = Math.min(1.0, Math.PI * eio(sg(t, T.gira - 0.02, T.gira + 0.32))), q = aCuerpo(paola, ETQ.localToWorld(V3(Math.cos(an) * ETW * 0.5 + 0.015, -ETH * 0.5, Math.sin(an) * ETW * 0.5 + 0.055)));   /* (r1) la mano en el borde derecho, por delante, acompaña el giro y suelta */
        pp.manoD = L3([-0.1, 0.27, 0.3], q, pp.etiq); pp.codoD = L3(CODO_D, [-0.4, -0.5, 0.6], pp.etiq); paola.poner(pp); }
    }
    if (pa === "Q2" || pa === "Q2b" || pa === "Q2i" || pa === "Q3" || pa === "Q3b" || pq === "Q4") ponerLampMesa(t);
    if (pa === "Q3i") { tabL.visible = true; tabL.position.set(0.3, 1.0, 2.6); tabL.rotation.set(0, 0, 0); }
  }
  if (luzEn) { luzLuna.position.copy(luzEn); luzLuna.intensity = rin ? 0 : 0.5; }
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2]) ponerCam(pl[2](k));
  if (pa === "Q1i") inserto(celG, CEL_H, 0.7, 40, k, -0.03);
  if (pa === "Q2i") inserto(ETQ, ETH, 0.36, 36, k, 0.03, V3(0, -ETH / 2, 0));
  if (pa === "Q3i") inserto(tabL.userData.pantalla, TAB_H * 0.88, 0.67, 40, k, 0);
  if (window.__cam) ponerCam(window.__cam);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const g of [...Object.values(GL), ...Object.values(ROT)]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t, pa);
  renderer.render(scene, camera);
}
// la lámpara en la mesa (parte 2): la etiqueta cuelga adelante, dada vuelta hasta que Paola la gira
function ponerLampMesa(t) { const ex = MESG.position.x, ez = MESG.position.z; LUNA.visible = true; LUNA.position.set(MES.x + ex, MES.y, MES.z + ez); LUNA.rotation.set(0, 0, 0); prender(true); luzEn = V3(MES.x + ex, MES.y + LUY, MES.z + ez + 0.2); const g = eio(sg(t, T.gira - 0.02, T.gira + 0.32)); colgarEtq(0.1, 0.285, V3(0, 0, 1), Math.PI * (1 - g), 0.02 * Math.sin((t - T.gira) * 9) * Math.exp(-3 * Math.max(0, t - T.gira))); }
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const dice = (q, per, tv = T[q], dx = 0, minY = 200, hasta = 1e9) => { if (t >= tv - 0.04 && t < hasta) hablar(GL[q], per, ent(tv - 0.04), 1, dx, minY); };
  const sale = (q, v = q) => T[q] + LEN[v] + 0.2;
  if (pa === "P1") { dice("g1", graciela, T.g1, 0, 505, T.pa2 - 0.04); dice("pa2", paola, T.pa2, 0, 500, T.ab1 + SIGUE[0]); }
  if (pa === "S1") { dice("pa3", paola, T.pa3, 30, 200, T.g4 - 0.04); if (t >= T.g4 - 0.04) { if (t < T.g4 + CORTE.g4) dice("g4a", graciela, T.g4); else hablar(GL.g4, graciela, 1, 1, 0, 200); } }
  if (pa === "P2") { dice("w5", walter, T.w5, 0, 330, T.g6 - 0.12); dice("g6", graciela, T.g6, 0, 330, T.pa2b - 0.04); dice("pa2", paola, T.pa2b, 0, 330); }
  if (pa === "Sa") dice("s1", paola, T.pa3b, 30); if (pa === "Sb") dice("s2", paola, T.sb, 30); if (pa === "Sc") dice("s3", paola, T.sc, 30);
  if (pa === "P3v" && t >= T.rotP) ponerGlobo(ROT.plata, 540, 650, ent(T.rotP), null, 2);
  if (pa === "P4") dice("mi7", mica, T.mi7, 60, 330); if (pa === "P4c") dice("pa8", paola); if (pa === "P4b") dice("mi9", mica, T.mi9, 60, 330, T.mira);
  if (pa === "Q1") dice("g1", graciela, T.g1b, 0, 330); if (pa === "Q1i") { if (t >= T.g10 - 0.04 && t < T.tocC - 0.1) ponerGlobo(GL.g10, 540, 310, ent(T.g10 - 0.04), null, 1); if (t >= T.rotQ && t < T.pag) ponerGlobo(ROT.precio, 540, 1728, ent(T.rotQ), null, 2); }
  if (pa === "Q2") dice("w5", walter, T.w5b, 0, 330); if (pa === "Q2i") ponerGlobo(GL.w11, 540, 1530, ent(T.w11 - 0.04), null, 1);
  if (pa === "Q2b") { dice("w12", walter, T.w12, 0, 200, T.pa13 - 0.04); dice("pa13", paola, T.pa13); }
  if (pa === "Q3") dice("mi14", mica, T.mi14, 60, 330); if (pa === "Q3b") dice("pa15", paola, T.pa15, -60);
  if (pa === "Q4" || pa === "Q4a") { const Y = pa === "Q4a" ? 250 : 330; if (t < T.g16 + CORTE.g16) dice("g16a", graciela, T.g16, 0, Y); else if (t < T.pa17 - 0.04) hablar(GL.g16, graciela, 1, 1, 0, Y); if (t < T.pa17 + CORTE.pa17) dice("pa17a", paola, T.pa17, 0, Y); else if (t < T.pau) hablar(GL.pa17, paola, 1, 1, 0, Y); dice("g18", graciela, T.g18, 0, 330, T.ab5 + SIGUE[0]);
    if (t >= T.pa19 - 0.04) ponerGlobo(GL.pa19, 400, 560, ent(T.pa19 - 0.04), enPantalla(V3(D_IN.x + 0.14, 1.5, CZ)), 1); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
