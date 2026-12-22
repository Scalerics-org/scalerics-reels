// la mano que sostiene los celulares en los insertos: dedos en el borde izquierdo, el pulgar apoyado en el borde derecho y unido a
// la palma, la muñeca y la manga con su puño
function manoCelular(piel, manga, puno) {
  const g = new THREE.Group(), m = mat(piel, 0.55), W = CEL.W, H = CEL.H, b = -H / 2;
  const el = (x, y, z, a, h, c, r = 0) => { const o = mesh(new THREE.SphereGeometry(1, 20, 14), m, x, y, z); o.scale.set(a, h, c); o.rotation.z = r; g.add(o); };
  el(0.004, b + 0.002, -0.03, 0.05, 0.045, 0.02); el(0.045, b + 0.004, -0.024, 0.018, 0.034, 0.014, 0.25); el(0.006, b - 0.04, -0.034, 0.034, 0.04, 0.024);
  const pul = mesh(new THREE.CapsuleGeometry(0.0085, 0.034, 5, 12), m, W / 2 + 0.0045, b + 0.044, 0.0035); pul.rotation.z = 0.12; g.add(pul);
  for (let i = 0; i < 3; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0076, 0.005, 4, 10), m, -W / 2 - 0.004, b + 0.026 + i * 0.0175, 0.0035); d.rotation.z = Math.PI / 2; g.add(d); }
  const mg = mesh(new THREE.CylinderGeometry(0.034, 0.05, 0.16, 20), mat(manga, 0.7), 0.012, b - 0.135, -0.042); mg.rotation.z = 0.08; g.add(mg);
  if (puno !== null) { const t = mesh(new THREE.TorusGeometry(0.034, 0.008, 10, 24), mat(puno, 0.7), 0.0065, b - 0.057, -0.042); t.rotation.set(Math.PI / 2, 0.08, 0); g.add(t); }
  g.traverse((o) => { o.castShadow = o.receiveShadow = false; }); scene.add(g); return g;
}
const manoRu = manoCelular(ELENCO.ruben.piel, C.navy2, C.navy3), manoCh = manoCelular(ELENCO.chela.piel, ELENCO.chela.camisa, C.cr), manoNi = manoCelular(ELENCO.empleado.piel, ELENCO.empleado.piel, null);
// la mano que agarra el paquete de costado (P4i): palma atrás, cuatro dedos por el frente a la derecha, el pulgar a la izquierda
const manoPaq = (() => { const g = new THREE.Group(), m = mat(ELENCO.chela.piel, 0.55), W = TAL.w; const pa = mesh(new THREE.SphereGeometry(1, 18, 12), m, 0.0, -0.09, -0.045); pa.scale.set(0.062, 0.055, 0.024); g.add(pa);
  for (let i = 0; i < 4; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0105, 0.03, 4, 10), m, W / 2 + 0.002, -0.066 - i * 0.0225, 0.012); d.rotation.set(0, 0.5, Math.PI / 2); g.add(d); }
  const p = mesh(new THREE.CapsuleGeometry(0.012, 0.04, 4, 10), m, -W / 2 - 0.001, -0.085, 0.016); p.rotation.z = -0.5; g.add(p);
  const mg = mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.24, 18), mat(ELENCO.chela.camisa, 0.75), 0.02, -0.24, -0.06); mg.rotation.z = 0.12; g.add(mg); g.add(mesh(new THREE.TorusGeometry(0.046, 0.011, 8, 20), M.cr, 0.006, -0.125, -0.058).rotateX(Math.PI / 2)); scene.add(g); return g; })();
const manoMon = (() => { const g = manoPaq.clone(), k = MON_.w / TAL.w; for (const o of g.children) if (o.geometry.type === "CapsuleGeometry") { o.position.x += Math.sign(o.position.x) * 0.034; o.position.y += 0.012; } else o.position.y -= 0.0; g.children[0].scale.x *= 1.5; scene.add(g); return g; })();
// las ondas del altavoz (tres arcos verdes al costado del celular)
const ONDAS = new THREE.Group(); scene.add(ONDAS); for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.02 + i * 0.019, 0.0048, 8, 20, 1.5), new THREE.MeshBasicMaterial({ color: C.g, transparent: true, toneMapped: false })); m.rotation.z = Math.PI - 0.75; ONDAS.add(m); }
const SUELTOS = [ONDAS, celR, celC, celN, celH, mate, mateM, fardo, fardoAb, paqT, paqM, PALLET, BOLSA, ATRIL, manoRu, manoCh, manoNi, manoPaq, manoMon];
const _q = new THREE.Quaternion();
// la bolsa cuelga del antebrazo derecho de Chela
function colgarBolsa() { chela.raiz.updateMatrixWorld(true); const b = chela.brazos[1], a = (b.codo || b.mano).getWorldPosition(V3(0, 0, 0)), m = b.mano.getWorldPosition(V3(0, 0, 0)); BOLSA.visible = true; BOLSA.position.copy(m).add(V3(0, 0.012, 0)); BOLSA.rotation.set(0, chela.raiz.rotation.y + 0.5, chela._paso ? Math.sin(chela._t * 13) * 0.12 : 0); }
function ponerChela(t, pa) {
  chela.raiz.visible = true; const pr = poseChela(t, pa); const primer = ["P1", "Q1", "P2c", "Q1c"].includes(pa); pr.manoD = primer ? [-0.3, 0.12, 0.2] : [-0.31, 0.08, 0.16]; pr.codoD = [-1, -0.3, -0.4];
  const fuera = ["P1", "Q1", "P2c", "Q1c"].includes(pa);
  chela.poner(pr);
  if (fuera) {   // el celular al costado de la boca (a la derecha del cuadro), inclinado, con el micrófono hacia ella
    const habla = !(pa === "P1" && t > T.r2 - 0.05 && t < T.c3 - 0.15);
    sostener(chela, pr, "I", celC, bocaW(chela).add(V3(-0.1, 0.25, 0.25)), habla ? V3(0.3, 0.6, 0.32) : V3(0.36, 0.66, 0.2), 1.45, V3(0, -0.062, -0.032));
  }
  else if (pa === "P4" || pa === "P4x") sostener(chela, pr, "I", celC, bocaW(chela).add(V3(0, 0, -2)), V3(0.26, 0.42, 0.3), 1.45, V3(0, -0.062, -0.032));
  else if (pa === "P4c") { const m = V3(0.13, 0.36, 0.34); paqT.visible = true; sostener(chela, pr, "I", paqT, chela.cuerpo.localToWorld(V3(0.0, 0.42, 3)), m, 1.35, V3(0.03, -0.1, -0.02)); }
  else if (pa === "Q4" || pa === "Q4h") { paqM.visible = true; sostener(chela, pr, "I", paqM, V3(CX - 0.1, 1.2, FZ + 6), V3(0.16, 0.42, 0.33), 1.45, V3(0.04, -0.09, -0.03)); }
  else if (pa === "Q4s") { const w = Math.sin(t * 15) * 0.06; const k = sg(t, T.q4s + 0.2, T.q4s + 0.55); pr.manoI = [lerp(0.44, 0.56, k) + w * 0.5, lerp(0.72, 0.66, k), lerp(0.24, 0.12, k)]; pr.codoI = [1, -0.6, -0.2]; chela.poner(pr); }
  chela._paso = pr.paso; chela._t = t; colgarBolsa();
  if (pa === "Q4s") { paqM.visible = true; paqM.scale.setScalar(0.98); paqM.position.copy(BOLSA.position).add(V3(0.02, -0.185, 0)); paqM.rotation.set(0, BOLSA.rotation.y, BOLSA.rotation.z + 0.1); }   // asoma de la bolsa
}
function ponerNico(t, pa, cp) {
  nico.raiz.visible = true; const pn = poseNico(t, pa); nico.poner(pn);
  if (["P3", "P3d", "P3n"].includes(pa)) { sostener(nico, pn, "D", celN, cabezaW(nico).add(V3(0.05, 0.1, 0.1)), V3(-0.12, 0.34, 0.36), 1.45, V3(0, -0.062, -0.032)); }
  if (pa === "Q2d") { sostener(nico, pn, "D", celN, V3(cp[0], cp[1] - 0.2, cp[2]).lerp(cabezaW(ruben), 0.25), V3(-0.17, 0.5, 0.42), 1.6, V3(0, -0.062, -0.032)); }
}
// ================= RENDER =================
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] || "ofi", sp = PARTIDA.has(pa);
  const camFija = window.__cam || (VERM && VERM.startsWith("cam:") ? VERM.slice(4).split(",").map(Number) : null);
  const cp = pl[2] ? catmull(pl[2], t) : [0.4, 1.5, 1.7, 0.4, 1.2, -1.5, 46];
  verLugares([lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) p.raiz.visible = false;
  dibujarR(t, pa); dibujarC(t, pa); dibujarN(t, pa); dibujarMon(t, pa);
  const ofi = lugar === "ofi"; CHAPAD.visible = pa === "P2";
  { const m = pa === "Q4r" ? 20 : t >= T.p3 && !parte2 ? 90 : t >= T.q2 ? 5 : 2; agujaM.rotation.z = -((m % 60) / 60) * Math.PI * 2; agujaH.rotation.z = -((10 + m / 60) / 12) * Math.PI * 2; }
  ponerPersiana(pa === "P4" ? (0.19 * eio(sg(t, T.sube, T.sube + 0.14)) + 0.81 * eio(sg(t, T.sube + 0.27, T.tope))) : lugar === "dep" ? 1 : 0);
  // ================= LA OFICINA =================
  if (ofi) {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa); ruben.poner(pr);
    termo.visible = true; termo.position.set(-0.8, DESK.y, -1.2); termo.rotation.set(0, 0, 0); mateM.visible = false;
    if (!parte2) {
      fardo.visible = true; fardo.position.set(-0.32, DESK.y, -0.76); fardo.rotation.set(0, 0.2, 0); fardo.scale.setScalar(0.88); if (pa === "P3r" || pa === "P3n" || pa === "P3" || pa === "P3d") { fardo.visible = false; } if (pa === "P3n" || pa === "P3") { ruben.raiz.visible = false; }
      // el mate en la derecha; el celular en la izquierda, a la altura del pecho
      if (pa === "P2") { const k = eio(sg(t, T.r4 - 0.05, T.r4 + 0.25)) * (1 - 0.35 * eio(sg(t, T.r4 + CORTE.r4 + 0.35, T.p2c))); pr.manoD = [lerp(-0.25, -0.42, k), lerp(0.32, 0.42, k), lerp(0.34, 0.42, k)]; pr.cabeza.giro = lerp(0, -0.3, k); }
      const cam = sp ? V3(...CAM_B.slice(0, 3)) : V3(cp[0], cp[1], cp[2]);
      if (["P1", "P2"].includes(pa)) sostener(ruben, pr, "I", celR, cabezaW(ruben).add(V3(0.02, 0.05, 0.1)), V3(0.17, 0.46, 0.38), 1.45, V3(0, -0.062, -0.032)); else ruben.poner(pr);
      mateEnMano(ruben, 1); if (!ruben.raiz.visible) mate.visible = false;
    } else {
      // el celular solo en su atril, de frente a cámara
      ATRIL.visible = true; { const e = pa === "Q1" ? 1.22 : 0.8; ATRIL.position.set(pa === "Q1" ? 0.68 : 0.48, DESK.y, -0.72); ATRIL.rotation.y = 0.05; ATRIL.scale.setScalar(1.7 * e); }
      celR.visible = true; { const e = pa === "Q1" ? 1.22 : 0.8; celR.scale.setScalar(2.1 * e); celR.position.set(ATRIL.position.x, DESK.y + 0.255 * e, -0.72 + 0.02); } celR.rotation.set(-0.22, 0.05, 0);
      if (pa === "Q1") {   // ceba: el termo en la derecha se inclina sobre el mate en la izquierda
        const k = 1 * (1 - eio(sg(t, P2 + 1.5, P2 + 1.8)));
        pr.manoI = [0.1, 0.4, 0.42]; pr.codoI = [1, -0.7, -0.2]; pr.manoD = [-0.22, lerp(0.42, 0.56, k), 0.42]; ruben.poner(pr); mateEnMano(ruben, 0);
        termo.visible = true; const h = manoW(ruben, 1); termo.position.copy(h).add(V3(-0.02 - 0.13 * k, -0.17 + 0.06 * k, 0.05)); termo.rotation.set(0, 0, -1.2 * k);
      } else { pr.manoI = [0.2, 0.26, 0.3]; ruben.poner(pr); mateEnMano(ruben, 1); termo.position.set(-0.8, DESK.y, -1.2); termo.rotation.set(0, 0, 0); if (pa === "Q2r" || pa === "Q4r" || pa === "Q2s") { ATRIL.visible = celR.visible = false; pr.manoD = [-0.2, 0.3, 0.34]; ruben.poner(pr); mateEnMano(ruben, 1); } }
    }
    if (["P1", "P2", "P2i", "P3", "P3d", "P3n", "Q2d"].includes(pa) || pa === "P3i") ponerNico(t, pa, cp);
  }
  if (sp) { chela.raiz.visible = false; }
  if (["P2c", "Q1c"].includes(pa)) ponerChela(t, pa);
  // ================= P4: el portón =================
  if (lugar === "dep") {
    if (pa === "P4x") ponerChela(t, pa);
    if (pa === "P4") {
      ponerChela(t, pa);
      nico.raiz.visible = true; const pn = pose(PX + 1.12, 0, DOCK.z - 0.46, -1.2, t); cara(pn, { ...CARA.sorpresa, ojos: { x: -0.5, y: 0, abiertos: 1 }, boca: { sonrisa: 0, abierta: 0.1, ancho: 0.8 } }); pn.inclina = 0.22 * (1 - sg(t, T.sube + 0.2, T.tope - 0.15)); pn.cabeza = { giro: -0.25, asiente: t < T.sube + 0.3 ? 0.2 : -0.05, ladea: 0.03 };
            nico.poner(pn); const y = cl(PERS.position.y + 0.1, 0.45, 1.62), k = 1 - eio(sg(t, T.tope - 0.06, T.tope + 0.14));
      const des = aCuerpo(nico, V3(pn.x - 0.52, y, DOCK.z - 0.1)); pn.manoD = des.map((v, i) => lerp([-0.29, 0.0, 0.1][i], v, k)); { const d2 = aCuerpo(nico, V3(pn.x - 0.5, y, DOCK.z - 0.36)); pn.manoI = d2.map((v, i) => lerp([0.29, 0.0, 0.1][i], v, k)); } nico.poner(pn);
      fardoAb.visible = false;
    }
    if (pa === "P4b") {
      ruben.raiz.visible = true; const pr = pose(RB.x, 0, RB.z, Math.PI - 0.5, t); cara(pr, { ...CANSADO, ojos: { x: -0.3, y: -0.2, abiertos: 0.75, tension: 0.2 } }); pr.cabeza = { giro: -0.2, asiente: 0.06, ladea: 0.04 };
      ponerChela(t, pa); const u = eio(sg(t, T.p4b, T.p4b + 0.28)), a = ruben.cuerpo.localToWorld(V3(0, 0, 0)), p0 = V3(RB.x + 0.16, 0.84, RB.z - 0.4), p1 = V3((RB.x + CB.x) / 2 + 0.02, 1.08, RB.z - 0.32);
      paqT.visible = true; paqT.scale.setScalar(1.35); paqT.position.copy(p0.lerp(p1, u)); paqT.rotation.set(0, Math.PI, lerp(-0.35, -0.15, u)); paqT.updateMatrixWorld(true);
      ruben.poner(pr); pr.manoD = aCuerpo(ruben, paqT.localToWorld(V3(0.05, -0.1, -0.02))); pr.codoD = [-1, -0.6, -0.2]; ruben.poner(pr);
      const pc = poseChela(t, pa); pc.manoD = [-0.31, 0.08, 0.16]; pc.codoD = [-1, -0.3, -0.4]; chela.poner(pc); const m1 = aCuerpo(chela, paqT.localToWorld(V3(-0.05, -0.02, -0.02))), k = eio(sg(t, T.p4b + 0.1, T.p4b + 0.36)); pc.manoI = m1.map((v, i) => lerp([0.27, 0.1, 0.2][i], v, k)); pc.codoI = [1, -0.6, -0.2]; chela.poner(pc);
    }
    if (pa === "P4c") { ponerChela(t, pa); }
    if (pa === "P4r" || pa === "C") {
      ruben.raiz.visible = true; const Cc = pa === "C", O = Cc ? RC : RB, pr = pose(O.x, 0, O.z, Math.PI, t);
      if (Cc) { cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.4, ang: -0.05, asim: 0.3 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } }); bocaVoz(pr, t, T.r17, ENV.r17, 0.6); pr.manoD = [-0.2, 0.36, 0.3]; pr.codoD = [-1, -0.5, -0.2]; ruben.poner(pr); mateEnMano(ruben, 1); PALLET.visible = true; PALLET.position.set(RC.x + 0.76, 0, RC.z + 1.35); PALLET.rotation.y = Math.PI - 0.08; }
      else { cara(pr, { ...CARA.resignado, ojos: { x: 0, y: 0, abiertos: 0.72, tension: 0.35 }, cejas: { alto: 0.35, ang: 0.7 }, boca: { sonrisa: -0.45, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: 0, asiente: 0.06, ladea: 0.05 }; paqT.visible = true; ruben.poner(pr); sostener(ruben, pr, "D", paqT, V3(cp[0], 1.2, cp[2]), V3(-0.1, 0.32, 0.36), 1.35, V3(-0.03, -0.1, -0.02)); }
    }
  }
  // ================= Q4: la vereda del Súper Héctor =================
  if (lugar === "cal") {
    for (const h of hojasSuper) h.rotation.y = h.userData.s > 0 ? 0 : 1.2;
    hector.raiz.visible = true; const ph = poseHector(t, pa); hector.poner(ph);
    if (pa !== "Q4h") ponerChela(t, pa);
    // el celular en la oreja (izquierda de él); en Q4h la otra mano hace de pantalla al costado de la boca
    const oreja = hector.cabeza.localToWorld(V3(0.31, 0.24, 0.1)); 
    if (pa === "Q4h") { ph.manoD = [-0.24, 0.62, 0.36]; ph.codoD = [-1, -0.8, 0.0]; }
    if (pa === "Q4s") { ph.manoD = [-0.3, 0.02, 0.1]; ph.codoD = [-1, -0.2, -0.2]; }
    celH.visible = true; celH.scale.setScalar(1.3); hector.poner(ph); const oy = hector.cabeza.localToWorld(V3(0.37, 0.25, 0.15)); celH.position.copy(pa === "Q4h" ? oy : hector.cuerpo.localToWorld(V3(0.16, 0.36, 0.34)));
    if (pa === "Q4h") { celH.quaternion.copy(hector.cabeza.getWorldQuaternion(_q)); celH.rotateY(-Math.PI / 2 - 0.75); celH.rotateZ(0.16); } else { celH.lookAt(cabezaW(hector).add(V3(0, 0.1, 0))); }
    celH.updateMatrixWorld(true); ph.manoI = aCuerpo(hector, celH.localToWorld(pa === "Q4h" ? V3(0, -0.085, -0.03) : V3(0, -0.06, -0.034))); ph.codoI = [1, -0.7, -0.1]; hector.poner(ph);
  }
  // ---- cámara ----
  ponerCam(cp, t);
  const ins = (obj, centro, alto, llena, fov = 36, dy = 0, extra = 0, n = V3(0, 0, 1)) => camPantalla(obj, centro, n, alto, llena, fov, t, extra, dy);
  // un celular en la mano, de frente a cámara: el lugar queda atrás, chico
  const insCel = (cel, mano, x, y, z, ry, t0, llena = 0.66, dy = 0.0) => {
    cel.visible = true; cel.scale.setScalar(1); cel.position.set(x, y, z); cel.rotation.set(-0.05, ry, 0.015); cel.updateMatrixWorld(true);
    mano.visible = true; mano.position.copy(cel.position); mano.quaternion.copy(cel.quaternion);
    ins(cel, V3(0, 0, 0.0075), CEL.H, llena, 40, dy, 0.02 * (1 - eo(sg(t, t0, t0 + 0.35))));
    for (const p of TODOS) p.raiz.visible = false; mate.visible = fardo.visible = termo.visible = BOLSA.visible = false; if (cel !== celR) { ATRIL.visible = celR.visible = false; }   // detrás, solo el lugar
  };
  if (pa === "P2i") {   // (r1) el celular quedó en el escritorio, recostado contra el termo, al lado del mate: vibra y ellos se miran entre ellos
    const v = [T.sergio, T.medio].some((k) => t >= k && t < k + 0.3) ? Math.sin(t * 150) * 0.006 : 0;
    celR.visible = true; celR.scale.setScalar(3.3); celR.position.set(0.42 + v, DESK.y + 0.2, -0.6); celR.rotation.set(-0.42, 0.0, v * 2); mate.visible = false; mateM.visible = true; mateM.scale.setScalar(1.1); mateM.position.set(0.06, DESK.y, -0.78); termo.position.set(0.36, DESK.y, -0.86); nico.raiz.position.x = 0.71; termo.rotation.set(0, 0, 0); fardo.visible = false;
    const k = sg(t, T.p2i, T.p3); ponerCam([0.4, 1.62, lerp(0.1, 0.05, k), 0.4, 1.14, -1.0, 62], t, true);
  }
  if (pa === "Q2s") {   // (r1) el celular de Nico en altavoz, en primer término; atrás, Rubén escucha
    nico.raiz.visible = false; celN.visible = true; celN.scale.setScalar(1.75); celN.position.set(0.66, 1.18, -0.5); celN.rotation.set(-0.06, -0.06, -0.05); celN.updateMatrixWorld(true);
    manoNi.visible = true; manoNi.scale.setScalar(1.75); manoNi.position.copy(celN.position); manoNi.quaternion.copy(celN.quaternion);
    ONDAS.visible = true; ONDAS.position.copy(celN.localToWorld(V3(-0.052, 0.02, 0.004))); ONDAS.quaternion.copy(celN.quaternion); ONDAS.children.forEach((o, i) => { const u = (t * 2.2 + 1 - i / 3) % 1; o.visible = t >= T.s13; o.material.opacity = 0.35 + 0.65 * (1 - u); });
  } else manoNi.scale.setScalar(1);
  if (pa === "P3i") insCel(celR, manoNi, 0.5, 1.36, 0.3, 0.0, T.p3i, 0.66, -0.006);
  if (pa === "Q1i" || pa === "Q1j") { insCel(celC, manoCh, CHE.x, 1.35, CHE.z + 0.5, 0.0, pa === "Q1i" ? T.q1i : T.q1j, 0.66, 0.0145); }
  if (pa === "Q2i") { insCel(celR, manoRu, 0.5, 1.33, 0.2, 0.0, T.q2, 0.66, 0.012); manoRu.visible = false; ATRIL.visible = true; ATRIL.scale.setScalar(0.62); ATRIL.position.set(0.5, 1.33 - 0.105, 0.19); }
  if (pa === "Q2f") {   // la ficha vuela al celular de Nico: entra desde abajo y crece
    const u = eo(sg(t, T.q2f - 0.02, T.q2f + 0.24)); nico.raiz.visible = false; insCel(celN, manoNi, 0.75, 1.36, 0.25, 0.0, T.q2f, 0.66, lerp(0.1, 0.0145, u)); celN.rotation.z += 0.25 * (1 - u); manoNi.quaternion.copy(celN.quaternion);
  }
  if (pa === "P4i") {
    manoPaq.visible = true; paqT.visible = true; paqT.scale.setScalar(1); paqT.position.set(PX, 1.25, DOCK.z - 1.6); paqT.rotation.set(-0.05, Math.PI + 0.12 - 0.3 * sg(t, T.p4i, T.p4c), 0.1); paqT.updateMatrixWorld(true); manoPaq.position.copy(paqT.position); manoPaq.quaternion.copy(paqT.quaternion);
    ponerCam([PX, 1.24, DOCK.z - 2.22 + 0.04 * sg(t, T.p4i, T.p4c), PX, 1.225, DOCK.z - 1.6, 44], t, true);
  }
  if (pa === "Q4i") {   // las moñitas en la mano de Chela, la vereda atrás
    hector.raiz.visible = chela.raiz.visible = celH.visible = BOLSA.visible = false; paqM.visible = true; paqM.scale.setScalar(1); paqM.position.set(CX - 0.35, 1.3, FZ + 2.6); paqM.rotation.set(-0.05, 0.12 - 0.3 * sg(t, T.q4, T.q4a), -0.06); paqM.updateMatrixWorld(true);
    manoMon.visible = true; manoMon.position.copy(paqM.position); manoMon.quaternion.copy(paqM.quaternion);
    ponerCam([CX - 0.35, 1.3, FZ + 3.16 - 0.03 * sg(t, T.q4, T.q4a), CX - 0.35, 1.275, FZ + 2.6, 44], t, true);
  }
  if (pa === "Q3") { ruben.raiz.visible = false; celR.visible = false; ins(monitor, monitor.userData.centro, MON.H, lerp(0.565, 0.59, eo(sg(t, T.q3, T.q3 + 1.4))), 36, -0.03, 0.12 * (1 - eo(sg(t, T.q3, T.q3 + 0.4)))); }
  if (camFija && !sp) ponerCam(camFija, t, true);
  const cA = [...CAM_A], cB = [...CAM_B];
  if (sp) {
    const kA = parte2 ? eio(sg(t, T.c1b, fin("c1b"))) : eio(sg(t, 0.3, 2.0)) * (1 - eio(sg(t, T.r2 - 0.1, T.r2 + 0.3))) + eio(sg(t, T.c3 - 0.1, T.c3 + 0.5));
    const kB = parte2 ? 0.4 : eio(sg(t, T.r2 - 0.05, T.r2 + 0.5)) * (1 - eio(sg(t, T.c3, T.c3 + 0.4)));
    cA[6] *= 1 - 0.08 * kA; cB[6] *= 1 - 0.08 * kB; ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.updateProjectionMatrix(); camera.up.set(0, 1, 0); camera.lookAt(0, 0, -1);
  }
  camera.updateMatrixWorld(true);
  const verCara = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); bigoteSegunCamara(cam); };
  verCara(sp ? camB : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  ponerCostura(sp);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fn, orden = 1, dx = 0, minY = 250, maxY = 1600, sobre = 90, m = 0.75) => { if (t >= ti - 0.04 && t < fn) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fn, dx = 0, minY = 250, sobre = 90, orden = 1) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fn, orden, dx, minY, 1600, sobre); else di(k, per, ti + corte, fn, orden, dx, minY, 1600, sobre, 1); };
    const fijo = (k, x, y, ti, fn, obj = null, m = 0.75) => { if (t >= ti - 0.04 && t < fn) ponerGlobo(GL[k], x, y, ent(ti - 0.04, m), obj, 1); };
    const rot = (k, y, ti, fn, x = 540, obj = null) => { if (t >= ti && t < fn) ponerGlobo(ROTU[k], x, y, ent(ti), obj, 2); };
    if (pa === "P1") {
      // la de Chela: debajo del mentón, a la izquierda; la cola a su boca
      const bA = enPantallaCam(chelaBoca(t, pa), camA, 0);
      if (t < T.r2 - 0.05) fijo("c1", 390, 780, -0.5, T.r2, [bA[0] - 60, bA[1] + 40]);
      PROY = [camB, 1]; di("r2", ruben, T.r2, T.c3 - 0.03, 1, 60, 985, 1700, 50); PROY = null;
      if (t < T.c3 + CORTE.c3 - 0.04) fijo("c3a", 300, 800, T.c3, T.p2, [bA[0] - 60, bA[1] + 40]); else fijo("c3", 420, 800, T.c3 + CORTE.c3, T.p2, [bA[0] - 60, bA[1] + 40], 1);
    }
    if (pa === "P2") dos("r4", ruben, T.r4, CORTE.r4, T.p2c);
    if (pa === "P2c") di("c5", chela, T.c5, T.p2i, 1, 0, 250, 1600, 70);
    if (pa === "P3") di("n6", nico, T.n6, T.p3r, 1, 0, 400, 1600, 100);
    if (pa === "P3r") dos("r7", ruben, T.r7, CORTE.r7, T.p3d);
    if (pa === "P3n") dos("n8", nico, T.n8, CORTE.n8, T.p3i, 0, 230, 60);
    if (pa === "P3i") rot("otro", 1420, T.rotOtro, T.p4);
    if (pa === "P4x") di("c9", chela, T.c9, T.p4b, 1, 0, 250, 1600, 80);
    if (pa === "P4c") dos("c10", chela, T.c10, CORTE.c10, T.p4r, 0, 230, 60);
    if (pa === "P4r") rot("cero", 300, T.p4r + 0.08, P1);
    if (pa === "Q1") { const bA = enPantallaCam(chelaBoca(t, pa), camA, 0); fijo("c1", 390, 790, T.c1b, T.q1i, [bA[0] - 60, bA[1] + 40]); }
    if (pa === "Q1i") fijo("c3m", 540, 262, T.c3b, T.q1c, null);
    if (pa === "Q1c") fijo("c3z", 540, 330, T.q1c, T.q1j, enPantalla(chela.cabeza.localToWorld(V3(0, 0.6, 0))));
    if (pa === "Q1j") rot("momento", 290, T.q1j + 0.3, T.q1s);
    if (pa === "Q2f") fijo("n12a", 540, 262, T.n12, T.q2d, null);
    if (pa === "Q2d") { if (t < T.n12 + CORTE.n12 - 0.04) di("n12a", nico, T.q2d - 0.2, T.q2s, 1, 0, 250, 1600, 90, 1); else di("n12", nico, T.n12 + CORTE.n12, T.q2s); }
    if (pa === "Q2s") {   // la burbuja sale del celular en altavoz, no de Nico
      celN.updateMatrixWorld(true); const c = enPantalla(celN.localToWorld(V3(0, 0.09, 0))), u = [c[0], c[1] - 30];
      if (t < T.s13 + CORTE.s13 - 0.04) fijo("s13a", 600, 360, T.s13 - 0.03, T.q2r, u); else fijo("s13", 560, 360, T.s13 + CORTE.s13, T.q2r, u, 1);
    }
    if (pa === "Q2r") { di("r14", ruben, T.r14, T.q3, 1, 0, 230, 1600, 60); rot("sergio", 1500, T.rotSer, T.q3); }
    if (pa === "Q4") di("c5b", chela, T.c5b, T.q4h, 1, 0, 250, 1600, 60);
    if (pa === "Q4h") dos("h15", hector, T.h15, CORTE.h15, T.q4r, 0, 230, 60);
    if (pa === "Q4r") di("r16", ruben, T.r16, T.q4s, 1, 0, 250, 1600, 80);
    if (pa === "Q4s") rot("repone", 600, T.q4s + 0.16, T.c);
  }
  // ---- pasadas: el 3D (capa 0), las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  if (sp) {
    // abajo la oficina, arriba Chela contra la chapa (cada mitad con su lugar y su luz)
    camA.layers.set(0); camB.layers.set(0); renderer.setScissorTest(true);
    const mitad = (cam, y, l) => { ponerLuces(l, t); scene.background = new THREE.Color(FONDO[l]); renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); renderer.render(scene, cam); };
    mitad(camB, 0, "ofi");
    verLugares(["chapa"]); for (const o of SUELTOS) o.visible = false; ruben.raiz.visible = nico.raiz.visible = false; ponerChela(t, pa); verCara(camA);
    mitad(camA, 960, "chapa");
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920); chela.raiz.visible = false; verLugares([]); BOLSA.visible = celC.visible = false; tarjetas(); return;
  }
  ponerLuces(lugar, t); scene.background = new THREE.Color(FONDO[lugar]);
  camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
  tarjetas();
}
function chelaBoca(t, pa) { chela.poner(poseChela(t, pa)); return bocaW(chela); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
