// ================= RENDER =================
const LUCES = { ofi: [sol, cielo, relleno, luzDep], dep: [luzDepS, cieloDep, rellenoDep], rot: [luzRot, cieloRot], cal: [luzCal, cieloCal] };
const INTENS = new Map(); for (const k in LUCES) for (const l of LUCES[k]) INTENS.set(l, l.intensity);
function ponerLuces(lugar) { for (const key in LUCES) for (const l of LUCES[key]) { l.visible = key === lugar; l.intensity = INTENS.get(l); } }
const FONDO = { ofi: 0x34507a, dep: 0x34507a, rot: 0xf4f4ef, cal: 0xe7eef3 };
const GRUPOS = { ofi: [OF, FUERA, GUIRNALDAS], rot: [ROT], cal: [CAL] };
function verLugares(L) { for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = L.some((l) => (l === "dep" ? "ofi" : l) === k); }
const camI = new THREE.PerspectiveCamera(30, 1, 0.02, 160); scene.add(camI);
const INSET = { x: 610, y: 440, w: 420, h: 420 };
const SUELTOS = [celR, celG, celH, celN, tablet, mate, zorra, camion, palS, palB, palC, fibraO, pilaGris, bolsaM];
function tabletEnBrazo(per) {
  const m = manoW(per, 0); per.cuerpo.updateMatrixWorld(true);
  const p = per.cuerpo.localToWorld(per.cuerpo.worldToLocal(m.clone()).add(V3(-0.07, 0.05, -0.05)));
  tablet.visible = true; tablet.scale.setScalar(1); tablet.position.copy(p);
  tablet.lookAt(per.cabeza.localToWorld(V3(0, 0.15, 0.25))); tablet.rotateZ(-0.12);
}
function mateEnMano(per, i = 0) { mate.visible = true; mate.position.copy(manoW(per, i)).add(V3(0, -0.07, 0)); mate.rotation.set(0, per.raiz.rotation.y + Math.PI / 2, 0); }
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa], sp = SPLIT[pa];
  let cp = pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  if (pa === "P3o") cp = ORB(anguloOrb(t));
  let cA = null, cB = null;
  if (sp) { const k = sg(t, pl[1], pl[1] + 2.5); cA = pa === "P5" ? CAM_H(k) : pa === "Q5" ? CAM_HEC5(k) : CAM_ROT(k); cB = pa === "P5" ? CAM_RUB5(k) : pa === "Q5" ? CAM_OFI(k) : CAM_NICO(k); }
  const insetHasta = pa === "P1" ? T.h1 + LEN.h1 + 0.12 : pa === "Q1" ? T.h1b + LEN.h1 + 0.04 : -1;
  const conInset = t < insetHasta;
  verLugares(sp ? sp : conInset ? [lugar, "cal"] : [lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) p.raiz.visible = false;
  dibujarCelR(t); dibujarCelN(t); dibujarCelG(); dibujarCelH(); dibujarTab(); dibujarMon(t);
  for (const [i, b] of spiedoBarras.entries()) b.rotation.x = t * 1.6 + i * 0.9;
  const enDep = lugar === "dep" || (sp && sp[1] === "dep");
  // ---- el pallet: cartones (parte 1) y etiquetas (parte 2) ----
  palS.position.set(SID.x, DEP_Y, SID.z); palS.rotation.set(0, 0, 0); palS.visible = enDep; palS.updateMatrixWorld(true);
  const { cart, etq } = palS.userData;
  for (const k in cart) { cart[k].visible = false; cart[k].scale.setScalar(1); cart[k].position.copy(CARA_LOC[k].p); cart[k].rotation.set(0, CARA_LOC[k].ry, k === "hector" ? 0.05 : k === "graciela" ? -0.02 : -0.03); }
  if (!parte2) {
    cart.hector.visible = true; cart.hector.userData.prog(sg(t, T.esc1, T.esc1f));
    if (t >= T.pega1) cart.hector.scale.setScalar(1 + 0.06 * Math.sin(Math.PI * sg(t, T.pega1, T.pega1 + 0.2)));
    if (t >= T.p2) { cart.graciela.visible = true; cart.graciela.userData.prog(1); }
    if (t >= T.esc3 - 0.15) { cart.marta.visible = true; cart.marta.userData.prog(sg(t, T.esc3, T.esc3f)); if (t < T.esc3) cart.marta.scale.setScalar(0.85 + 0.15 * bk(sg(t, T.esc3 - 0.15, T.esc3))); }
  }
  etq.forEach((e, i) => { const ti = T.etq + [0, 0.32, 0.16, 0.48][i]; e.visible = parte2 && t >= ti; e.scale.setScalar(t < ti + 0.2 ? 0.6 + 0.4 * bk(sg(t, ti, ti + 0.2)) : 1); });
  for (const [p, P] of [[palB, SID_B], [palC, SID_C]]) { p.visible = enDep && parte2 && t >= T.q4; p.position.set(P.x, DEP_Y, P.z); p.rotation.set(0, 0, 0); p.userData.etq.forEach((e) => (e.visible = true)); }
  // ================= EL DEPÓSITO =================
  if (enDep) {
    const cpD = sp ? cB : cp;
    // ---- Rubén ----
    if (["P1", "Q1", "Q1p", "P4", "P4n", "P4r", "P5", "C"].includes(pa)) {
      ruben.raiz.visible = pa !== "P4n"; const pr = poseRuben(t, pa, cpD); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
      if (pa === "P1") {
        // el celular en la oreja derecha; la izquierda escribe con la fibra en el cartón (y lo aprieta al pegarlo)
        celR.visible = true; celR.scale.setScalar(1.35); pr.manoD = alOido(ruben, celR, -1, 0.15, 0.17, 0.15); pr.codoD = [-1, -0.2, -0.3];
        const c = cart.hector, n = V3(0, 0, 1);
        let punta;
        if (t < T.pega1 - 0.1) { punta = c.localToWorld(c.userData.punta(sg(t, T.esc1, T.esc1f))); if (t < T.esc1) punta = c.localToWorld(c.userData.punta(0)).add(V3(-0.02, 0.04, 0.05)); if (t > T.esc1f) punta.add(V3(0, 0, 0.05 * sg(t, T.esc1f, T.esc1f + 0.2))); }
        else punta = c.localToWorld(V3(0.2, 0.1, 0.03));
        pr.manoI = aCuerpo(ruben, punta.clone().addScaledVector(n, 0.07).add(V3(-0.05, -0.05, 0))); pr.codoI = [1, -0.6, -0.1];
        ruben.poner(pr); alOido(ruben, celR, -1, 0.15, 0.17, 0.15);
        if (t < T.pega1 - 0.1) ponerFibra(punta, V3(-0.6, 0.6, 1)); else { fibraO.visible = true; fibraO.position.copy(manoW(ruben, 0)).add(V3(0.0, -0.02, 0.03)); fibraO.rotation.set(0.6, 0, -0.9); }
      } else if (pa === "P5") {
        celR.visible = true; celR.scale.setScalar(1.35); pr.manoD = alOido(ruben, celR, -1, 0.15, 0.17, 0.15); pr.codoD = [-1, -0.2, -0.3]; ruben.poner(pr); alOido(ruben, celR, -1, 0.15, 0.17, 0.15);
        mateEnMano(ruben, 0);
      } else if (pa === "Q1" || pa === "Q1p") {
        celR.visible = true; celR.scale.setScalar(1.35); pr.manoD = celEnMano(celR, ruben, ruben.cabeza.localToWorld(V3(0, 0.1, 0.45)), V3(-0.08, 0.42, 0.36), 0); pr.codoD = [-1, -0.6, -0.2]; ruben.poner(pr); celEnMano(celR, ruben, ruben.cabeza.localToWorld(V3(0, 0.1, 0.45)), V3(-0.08, 0.42, 0.36), 0);
        mateEnMano(ruben, 0);
      } else mateEnMano(ruben, 0);
    }
    // ---- Nico ----
    if (["P2", "Q2", "P4", "P4n", "P4r", "Q4"].includes(pa)) {
      nico.raiz.visible = pa !== "P4r"; const pn = poseNico(t, pa, cpD); nico.poner(pn); nico.raiz.updateMatrixWorld(true);
      if (pa === "P2") {
        // el celular en la oreja izquierda (hacia la cámara); la derecha lleva el cartón GRACIELA atrás y lo pega sin mirar
        celN.visible = true; celN.scale.setScalar(1.35); pn.manoI = alOido(nico, celN, 1, 0.12, 0.15, 0.12); pn.codoI = [1, -0.2, -0.3];
        const c = cart.graciela, dest = caraW(palS, "graciela", V3(0.1, -0.05, 0.03));
        const u = eio(sg(t, T.pega2 - 0.35, T.pega2));
        const desde = nico.cuerpo.localToWorld(V3(-0.32, 0.05, 0.08));
        pn.manoD = aCuerpo(nico, desde.clone().lerp(dest, u)); pn.codoD = [-1, -0.1, 0.2];
        nico.poner(pn); alOido(nico, celN, 1, 0.12, 0.15, 0.12);
        if (t < T.pega2) { c.visible = true; c.userData.prog(1); const m = manoW(nico, 1); c.position.copy(palS.worldToLocal(m.clone().add(V3(0, 0.02, 0)))); c.rotation.set(0, CARA_LOC.graciela.ry - (1 - u) * 0.9, 0.2 * (1 - u)); }
        else c.scale.setScalar(1 + 0.06 * Math.sin(Math.PI * sg(t, T.pega2, T.pega2 + 0.2)));
      }
      if (pa === "Q2") { celN.visible = true; celN.scale.setScalar(1.35); pn.manoD = celEnMano(celN, nico, nico.cabeza.localToWorld(V3(0, 0.1, 0.45)), V3(-0.06, 0.42, 0.34), 0); pn.codoD = [-1, -0.6, -0.2]; nico.poner(pn); celEnMano(celN, nico, nico.cabeza.localToWorld(V3(0, 0.1, 0.45)), V3(-0.06, 0.42, 0.34), 0); }
      if ((pa === "P4n" || t >= T.rodea1) && pa !== "Q4") { const blanco = caraW(palS, "liso", V3(0.15, 0.05, 0.02)); pn.manoI = aCuerpo(nico, blanco.clone().lerp(nico.cuerpo.localToWorld(V3(0.4, 0.45, 0.2)), 0.35)); nico.poner(pn); }
    }
    // ---- Darío ----
    if (["P3", "P3o", "Q3", "P4", "P4n", "P4r", "Q4"].includes(pa)) {
      dario.raiz.visible = pa !== "P4r"; const pd = poseDario(t, pa, cpD); dario.poner(pd); dario.raiz.updateMatrixWorld(true);
      if (pa === "P3" || pa === "P3o") {
        // escribe MARTA con la derecha en su costado y lo aprieta
        const c = cart.marta;
        if (t >= T.esc3 - 0.25 && t < T.pega3 + 0.3) {
          let punta = c.localToWorld(c.userData.punta(sg(t, T.esc3, T.esc3f)));
          if (t < T.esc3) punta = c.localToWorld(c.userData.punta(0)).add(V3(0.05, 0.05, 0));
          if (t >= T.pega3 - 0.05) punta = c.localToWorld(V3(0.0, 0.0, 0.02));
          const n = V3(1, 0, 0);
          pd.manoD = aCuerpo(dario, punta.clone().addScaledVector(n, 0.07).add(V3(0, -0.04, 0.03))); pd.codoD = [-1, -0.5, -0.1];
          pd.cabeza = { giro: -0.75, asiente: 0.2, ladea: 0 }; pd.ojos = { ...pd.ojos, x: -0.6, y: -0.3 };
          dario.poner(pd);
          if (t < T.pega3 - 0.05) ponerFibra(punta, V3(1, 0.7, 0.3));
        }
        zorra.visible = true; zorra.rotation.order = "YXZ"; zorra.rotation.set(0, -2.4, 0); zorra.position.set(DAR3.x + 0.25, DEP_Y, DAR3.z - 0.55);
      }
      if (pa === "Q3") {
        pd.manoI = [0.1, 0.27, 0.3]; pd.codoI = [1, -0.7, -0.1];
        if (t >= T.senala) { const blanco = caraW(palS, "marta", V3(0.0, 0.1, 0.04)); pd.manoD = aCuerpo(dario, blanco.clone().lerp(dario.cuerpo.localToWorld(V3(-0.2, 0.4, 0.4)), 0.35)); pd.codoD = [-1, -0.4, -0.2]; pd.dedoD = 1; }
        dario.poner(pd); tabletEnBrazo(dario);
      }
      if (pa === "P4" || pa === "P4n" || pa === "P4r" || pa === "Q4") {
        const fwd = V3(Math.sin(pd.giro), 0, Math.cos(pd.giro)), izq = V3(Math.cos(pd.giro), 0, -Math.sin(pd.giro));
        zorra.visible = true; zorra.rotation.order = "YXZ"; zorra.rotation.set(-0.3, pd.giro, 0);
        zorra.position.set(pd.x, DEP_Y, pd.z).addScaledVector(fwd, 0.5).addScaledVector(izq, -0.42); zorra.updateMatrixWorld(true);
        pd.manoD = aCuerpo(dario, zorra.localToWorld(V3(0.0, 1.2, -0.02))); pd.codoD = [-1, -0.4, -0.2]; dario.poner(pd);
      }
    }
    // ---- Marta ----
    if (pa === "P3" || pa === "P3o" || pa === "Q3") {
      marta.raiz.visible = true; const pm = poseMarta(t, pa, cp); marta.poner(pm); marta.raiz.updateMatrixWorld(true);
      bolsaM.visible = true; bolsaM.position.copy(manoW(marta, 0)).add(V3(0, -0.36, 0)); bolsaM.rotation.set(0, marta.raiz.rotation.y, 0);
    }
  }
  // ---- la oficina (Q3i, Q4m, Q5 abajo, Q5i): Rubén sentado con el mate; el celular en la oreja (Q5) ----
  if (lugar === "ofi" || (sp && sp[1] === "ofi")) {
    ruben.raiz.visible = pa === "Q5"; const pr = poseRuben(t, pa, cp); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
    if (pa === "Q5") { celR.visible = true; celR.scale.setScalar(1.5); pr.manoD = alOido(ruben, celR, -1, 0.14, 0.2, 0.1); pr.codoD = [-1, -0.2, -0.3]; ruben.poner(pr); alOido(ruben, celR, -1, 0.14, 0.2, 0.1); mateEnMano(ruben, 0); }
  }
  // ---- la rotisería (P2, Q2 arriba) ----
  if (sp && sp[0] === "rot") {
    graciela.raiz.visible = true; const pg = poseGraciela(t, pa); graciela.poner(pg);
    celG.visible = true; celG.scale.setScalar(1.45); pg.manoI = alOido(graciela, celG, 1, 0.12, 0.17, 0.12); pg.codoI = [1, -0.2, -0.3]; graciela.poner(pg); alOido(graciela, celG, 1, 0.12, 0.17, 0.12);
  }
  // ---- la vereda (la llamada de P1 / Q1, P5, P5h, Q5 arriba) ----
  if (conInset || (sp && sp[0] === "cal") || lugar === "cal") {
    hector.raiz.visible = true; const ph = poseHector(t, pa, cp); hector.poner(ph);
    celH.visible = true; celH.scale.setScalar(1.5); ph.manoD = alOido(hector, celH, -1, 0.14, 0.18, 0.12); ph.codoD = [-1, -0.2, -0.3]; hector.poner(ph); alOido(hector, celH, -1, 0.14, 0.18, 0.12);
    pilaGris.visible = pa === "P5" || pa === "P5h";
    if (pa === "Q5") { camion.visible = true; camion.rotation.set(0, -Math.PI / 2, 0); camion.position.set(CX + lerp(14, 1.2, eo(sg(t, T.camion, T.camion + 1.6))), 0, 1.75); }
  }
  // ---- cámara ----
  if (!sp) ponerCam(cp, t);
  if (pa === "Q1i" || pa === "Q3i" || pa === "Q5i") {
    celR.visible = true; celR.scale.setScalar(1);
    if (pa === "Q1i") { celR.position.set(SID.x - 0.45, DEP_Y + 1.3, SID.z + 1.75); celR.rotation.set(-0.08, 0.15, 0.02); }
    else { celR.position.set(-0.3, 1.05, -0.05); celR.rotation.set(-0.08, 0.12, 0.02); }
    camPantalla(celR, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172, 0.6, 36, t, 0.025 * (1 - eo(sg(t, pl[1], pl[1] + 0.45))), -0.012);
  }
  if (pa === "Q2i") {
    celN.visible = true; celN.scale.setScalar(1); celN.position.set(SID.x - 1.75, DEP_Y + 1.32, SID.z + 0.15); celN.rotation.set(-0.06, -Math.PI / 2 + 0.12, 0.02);
    camPantalla(celN, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172, 0.6, 36, t, 0.025 * (1 - eo(sg(t, pl[1], pl[1] + 0.45))), -0.012);
  }
  if (pa === "Q4m") {
    monitor.updateMatrixWorld(true);
    const u = eio(sg(t, pl[1], pl[1] + 0.45));
    camPantalla(monitor, monitor.userData.centro.clone(), V3(0, 0, 1), MON.W / (1080 / 1920), lerp(0.74, 0.8, u), 40, t, 0, 0);
  }
  if (sp) { ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.aspect = 1080 / 1920; camera.updateProjectionMatrix(); camera.lookAt(0, 0, -1); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  if (conInset) ponerCamX(camI, CAM_INSET);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano((sp ? (p === hector || p === graciela ? camA : camB) : camera).position);
  bigoteSegunCamara(sp ? (sp[1] === "dep" || sp[1] === "ofi" ? camB : camA) : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  ponerCostura(false);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const fijo = (k, x, y, ti, fin, obj = null) => { if (t >= ti - 0.04 && t < fin) ponerGlobo(GL[k], x, y, ent(ti - 0.04), obj, 1); };
    const rot = (k, y, ti, fin) => { if (t >= ti && t < fin) ponerGlobo(ROTU[k], 540, y, ent(ti), null, 2); };
    const alto = (g) => g.userData.H;
    if (pa === "P1") { fijo("h1", 320, INSET.y + alto(GL.h1) / 2 + 10, T.h1, T.r1, [INSET.x + 30, INSET.y + 200]); di("r1", ruben, T.r1, T.p2, 1, 0, 400); }
    if (sp) {
      PROY = [camA, 0];
      if (pa === "P2") di("g1", graciela, T.g1, T.p3, 1, 0, 230, 930);
      if (pa === "Q2") di("g1b", graciela, T.g1b, T.q2i, 1, 0, 230, 930);
      if (pa === "P5") { di("h2", hector, T.h2, T.r3 - 0.04, 1, 0, 230, 930); di("h3", hector, T.h3, T.p5h, 1, 0, 230, 930); }
      if (pa === "Q5") { di("h2b", hector, T.h2b, T.r4 - 0.04, 1, 0, 230, 930); di("h5", hector, T.h5, T.q5i, 1, 0, 230, 930); }
      PROY = [camB, 1];
      if (pa === "P2") di("n1", nico, T.n1, T.p3, 1, 0, 990);
      if (pa === "P5") di("r3", ruben, T.r3, T.h3 + 0.3, 1, 0, 990);
      if (pa === "Q5") di("r4", ruben, T.r4, T.h5 - 0.04, 1, 0, 990);
      PROY = null;
      ponerCostura(true);
    }
    if (pa === "P3") { di("m1", marta, T.m1, T.d1 - 0.04, 1, 0, 230); di("d1", dario, T.d1, T.orb0, 1, 0, 230); }
    if (pa === "P3o") rot("uno", 330, T.rotUno, T.p4);
    if (pa === "P4") { di("r2", ruben, T.r2, T.d2 - 0.04, 1, 0, 230); di("d2", dario, T.d2, T.n2 - 0.04, 1, 0, 230); di("n2", nico, T.n2, T.grua0 + 0.35, 1, 0, 230); rot("prom", 330, T.rotProm, T.p4n); }
    if (pa === "P4n") dos("n3", nico, T.n3, CORTE.n3, T.p4r, 1, 0, 230);
    if (pa === "P5h") { di("h4", hector, T.h4, T.rotPlata, 1, 0, 230); rot("plata", 1560, T.rotPlata, P1); }
    if (pa === "Q1") fijo("h1b", 320, INSET.y + alto(GL.h1b) / 2 + 10, T.h1b, T.q1i, [INSET.x + 30, INSET.y + 200]);
    if (pa === "Q1i") fijo("r1b", 540, 300, T.r1b, T.q1p);
    if (pa === "Q1p") rot("res", 330, T.rotRes, T.q2);
    if (pa === "Q2i") { fijo("n4", 540, 300, T.n4, T.q3); rot("ve", 1690, T.rotVe, T.q3); }
    if (pa === "Q3") { di("m1b", marta, T.m1b, T.d3 - 0.04, 1, 0, 230); di("d3", dario, T.d3, T.q3i, 1, 0, 230); }
    if (pa === "Q3i") rot("avisa", 1690, T.rotAvisa, T.q4);
  }
  // ---- pasadas: el 3D (capa 0), el recuadro de la llamada, las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  if (sp) {
    renderer.setScissorTest(true);
    ponerLuces(sp[0]); scene.background = new THREE.Color(FONDO[sp[0]]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camA.position);
    bigoteSegunCamara(camA);
    renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); renderer.render(scene, camA);
    ponerLuces(sp[1]); scene.background = new THREE.Color(FONDO[sp[1]]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camB.position);
    bigoteSegunCamara(camB);
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); renderer.render(scene, camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    tarjetas();
  } else {
    ponerLuces(lugar); scene.background = new THREE.Color(FONDO[lugar]);
    camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
    if (conInset) {
      ponerLuces("cal"); scene.background = new THREE.Color(FONDO.cal);
      hector.ojoLejano && hector.ojoLejano(camI.position);
      const vy = 1920 - INSET.y - INSET.h;
      renderer.autoClear = false; renderer.setScissorTest(true); renderer.setViewport(INSET.x, vy, INSET.w, INSET.h); renderer.setScissor(INSET.x, vy, INSET.w, INSET.h);
      renderer.setClearColor(FONDO.cal, 1); renderer.clear(true, true, true); renderer.render(scene, camI);
      renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920); renderer.autoClear = true;
    }
    tarjetas();
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
