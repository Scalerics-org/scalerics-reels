
// ================= RENDER =================
const _a = new THREE.Vector3();
const manoW = (per, i, off = [0, 0, 0]) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(...off)); };
// el celular entre las dos manos, con las manos en sus bordes (la pantalla hacia `mira`)
function celDosManos(cel, per, pp, mira) {
  const y = (pp.manoI[1] + pp.manoD[1]) / 2, z = pp.manoI[2]; per.raiz.updateMatrixWorld(true);
  cel.visible = true; cel.position.copy(per.cuerpo.localToWorld(V3(0, y + 0.09, z + 0.05))); cel.lookAt(mira); cel.updateMatrixWorld(true);
  const W2 = (0.08 * CEL_K) / 2 + 0.012, a = aCuerpo(per, cel.localToWorld(V3(W2, -0.045, -0.004))), b = aCuerpo(per, cel.localToWorld(V3(-W2, -0.045, -0.004))), [i, d] = a[0] > b[0] ? [a, b] : [b, a];
  pp.manoI = i; pp.manoD = d; pp.codoI = [0.9, -0.7, -0.1]; pp.codoD = [-0.9, -0.7, -0.1]; per.poner(pp);
}
// el celular en una mano (i: 0 izquierda, 1 derecha), parado sobre la palma y mirando a la cara
// (r1) `cel` apoyado en la palma: la mano (sin su pulgar) queda detrás y el agarre asoma por los bordes
function apoyarCel(cel, per, i, mira, gira = 0) {
  const ag = cel === celM ? AGARRE_M : AGARRE_P, b = per.brazos[i], m = b.mano.localToWorld(V3(0, -0.045, 0)); ag.visible = true; ag.scale.x = i ? -1 : 1; if (gira) 0; b.mano.children.forEach((o, k) => { if (k !== 0 && k !== 2) o.visible = false; });   // (r2) sin pulgar ni nudillos: atravesaban el vidrio
  cel.visible = true; cel.position.copy(m); cel.lookAt(mira); cel.rotateZ(gira); cel.updateMatrixWorld(true); const n = V3(0, 0, 1).transformDirection(cel.matrixWorld), u = V3(0, 1, 0).transformDirection(cel.matrixWorld);
  cel.position.addScaledVector(n, 0.082).addScaledVector(u, 0.052); cel.updateMatrixWorld(true);
}
function celUnaMano(cel, per, i) { per.raiz.updateMatrixWorld(true); const c = caraDe(per), q = camPlano ? c.clone().lerp(camPlano, 0.3) : c; q.y -= 0.03; apoyarCel(cel, per, i, q); }
let camPlano = null;
const ACOSTADO = new THREE.Matrix4().makeBasis(V3(0, 0, 1), V3(1, 0, 0), V3(0, 1, 0));   // acostado en el mostrador, para leer desde el lado de Paola
const acostar = (o, x, z, y = 0.012, gira = 0) => { o.visible = true; o.quaternion.setFromRotationMatrix(ACOSTADO); o.position.set(x, TOP + y, z); if (gira) o.rotateZ(gira); };
const enMano = (obj, per, i, dir, off = 0) => { const m = manoW(per, i, [0, -0.07, 0.02]); obj.visible = true; obj.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().normalize()); obj.position.copy(m).addScaledVector(dir.clone().normalize(), off); };
const duna = new Set(["P1", "P1c", "P2e", "P3v", "P4c", "P4e", "Q1", "Q1i", "Q1v", "Q1p", "Q1b", "Q1r"]), pantallaM = new Set(["Q1i", "Q1p", "Q1r"]);
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, parte2 = t >= P2;
  paola.cabeza.visible = true;
  const pl = planoEn(t), pa = pl[0], k = sg(t, pl[1], pl[3]); planoActual = pa; camPlano = pl[2] ? V3(...pl[2](k).slice(0, 3)) : null;  const dun = duna.has(pa);
  LOC.visible = !dun; DUNA.visible = dun; for (const l of [cieloDep, tubos, relleno]) l.visible = !dun; for (const l of [cieloN, luna, contra, luzCel]) l.visible = dun;
  scene.background = new THREE.Color(dun ? 0x0e1830 : 0xdcdad0);
  for (const o of [...TODOS.map((p) => p.raiz), camello.raiz, celP, celM, cuaderno, lapicera, marcador]) o.visible = false;
  BOCADO.visible = pa === "QC"; DESPEINE.visible = t >= T.p3 && !parte2; cuaHoja.visible = true;
  PULSO.visible = false; AGARRE_M.visible = AGARRE_P.visible = DEDOS_MARCA.visible = false; for (const p of [paola, melchor]) for (const b of p.brazos) b.mano.children.forEach((o, k) => { if (k !== 2) o.visible = true; });
  if (dun) {    if (!pantallaM.has(pa)) {
      const pm = poseMelchor(t, pa); melchor.raiz.visible = gaspar.raiz.visible = baltasar.raiz.visible = camello.raiz.visible = true;
      melchor.poner(pm); gaspar.poner(poseGaspar(t, pa)); baltasar.poner(poseBaltasar(t, pa)); camello.poner(poseCamello(t, pa));
      { melchor.raiz.updateMatrixWorld(true); const c = caraDe(melchor); apoyarCel(celM, melchor, 0, V3(c.x + 0.42, c.y + 0.02, c.z + 0.62), -0.08); }
      luzCel.position.copy(caraDe(melchor)).add(V3(0.14, -0.28, 0.34)); luzCel.intensity = pa === "P4c" ? 0.3 : 0.5;
      if (pa === "P4c" || pa === "Q1b") camello.raiz.visible = false;   // (r2) el camello queda fuera de estos planos: agachado se leía como un error
      if (pa === "P4e") { melchor.raiz.visible = gaspar.raiz.visible = baltasar.raiz.visible = celM.visible = false; }
      dibujarCelM(!parte2 ? "audio" : pa === "Q1b" ? "artigas" : pa === "Q1v" ? "rivera" : "ficha", 0);
    } else {
      if (pa === "Q1i") { if (t < T.elegir) dibujarCelM("ficha", t >= T.elegir - 0.14 ? 1 : 0); else if (t < T.web2) dibujarCelM("menu", t >= T.rivera - 0.05 ? 2 : 1); else dibujarCelM("rivera", 0); }
      else if (pa === "Q1p") { if (t < T.pago) dibujarCelM("rivera", 1); else if (t < T.lista) dibujarCelM("pagado"); else if (t < T.artigas + 0.1) dibujarCelM("compras", Math.min(18, Math.floor(2 + 16 * sg(t, T.lista + 0.03, T.artigas - 0.22)))); else dibujarCelM("artigas", 0); }
      else dibujarCelM(t < T.retira + 0.1 ? "artigas" : "retirar", t >= T.retira - 0.08 ? 1 : 0);
      ponerPulso(t, [[T.elegir, 514, 816], [T.rivera, 480, 641], [T.pago, 532, 843], [T.retira, 532, 799]]);
      celM.visible = true; celM.position.set(DX, 3.2, 3.0); celM.rotation.set(0, 0, 0); luzCel.intensity = 0;
    }
  } else {
    dibujarTabL(!parte2 ? "off" : t < T.q3 ? "q2" : "q3"); dibujarAlm(t < T.marca ? 0 : sg(t, T.marca, T.marca + TRAZO));
    PEDIDOS.visible = parte2 && t < T.q3; tabL.visible = parte2; MESA.visible = pa === "P2c"; MONOS.visible = t >= T.q3 && pa !== "QC" && pa !== "Q3t"; if (pa === "Q3m") tabL.visible = false; mono2.visible = t < T.q3r; BALDE.visible = PASTO.visible = t >= T.q3;
    cuaFrente.map = t >= T.p3 && !parte2 ? (t >= T.siete && pa !== "P3" ? cuaRivT : cuaRiv0T) : cuaTodosT;
    const pp = posePaola(t, pa); paola.raiz.visible = true; paola.poner(pp);
    if (pp.escribe) { acostar(cuaderno, 0.02, 0.1); enMano(lapicera, paola, 1, V3(-0.35, 1, 0.25), 0); lapicera.position.y = TOP + 0.03; const g = lapicera.position.clone().add(V3(-0.035, 0.1, 0.025)); pp.manoD = aCuerpo(paola, g); paola.poner(pp); celUnaMano(celP, paola, 0); }
    if (pp.enAlto) { const m = manoW(paola, 1); cuaderno.visible = true; cuaderno.position.copy(m).add(V3(-0.02, 0.17, 0.0)); const [cx, cz] = dirC(PA, 0.95, 2.5); cuaderno.lookAt(cx, 1.6, cz); cuaderno.rotateZ(0.09); cuaderno.updateMatrixWorld(true); pp.manoD = aCuerpo(paola, cuaderno.localToWorld(V3(0.0, -CUA_H / 2 - 0.0, -0.035))); paola.poner(pp); celUnaMano(celP, paola, 0); }
    if (pp.marca) { // (r1) la mano va AL marcador: se corrige hasta que el puño queda alrededor del cuerpo
      const u = sg(t, T.marca, T.marca + TRAZO), q = Math.min(1, u / 0.86), [X, Y] = flechaAlm(t < T.marca ? 0 : q), sale = sg(t, T.marca + TRAZO, T.marca + TRAZO + 0.27), tip = enAlm(X, Y, 0.004 + 0.05 * (1 - sg(t, T.p4, T.marca))), d = V3(-0.7, -0.42, 0.55).normalize();
      tip.add(V3(-0.62 * suave(sale), -0.3 * suave(sale), 0.1 * suave(sale)));   // terminado el trazo, la mano sale y deja la flecha limpia
      // primer plano del almanaque: Paola queda fuera de cuadro a la izquierda y entra solo el brazo (el hombro acompaña a la mano)
      const agarre = tip.clone().addScaledVector(d, 0.13), obj = agarre.clone(); Object.assign(pp, { x: agarre.x - 0.3 - 0.215, y: agarre.y - 0.26 - 1.0, z: agarre.z + 0.22, giro: Math.PI, inclina: 0, codoD: [-0.5, -0.9, 0.0], manoI: [0.24, 0, 0.1] }); paola.cabeza.visible = false;
      paola.poner(pp); for (let i = 0; i < 4; i++) { pp.manoD = aCuerpo(paola, obj); paola.poner(pp); const c = manoW(paola, 1, [0, -0.05, 0.0]); obj.add(agarre.clone().sub(c)); }
      const c = manoW(paola, 1, [0, -0.05, 0.0]); marcador.visible = true; { const e = c.clone().sub(tip), L = e.length(); marcador.position.copy(tip); marcador.quaternion.setFromUnitVectors(V3(0, 1, 0), e.normalize()); DEDOS_MARCA.position.y = L - 0.139; }   // la punta SIEMPRE en la línea y el cuerpo por adentro del puño
      DEDOS_MARCA.visible = true; window.__errMarca = c.distanceTo(agarre); }
    if (pp.marcaMano) { DEDOS_MARCA.position.y = -0.1; enMano(marcador, paola, 1, V3(0.25, 1, 0.2), -0.035); celUnaMano(celP, paola, 0); }
    const enMica = ["P2", "Q2", "Q3", "Q3p", "Q3r", "Q3e"].includes(pa);
    if (enMica) { const pm = poseMica(t < T.p2 ? T.p2 - 0.2 : t, pa); mica.raiz.visible = true; mica.poner(pm); if (pm.celular) celDosManos(celP, mica, pm, caraDe(mica)); }
    if (pa === "P2") { celP.visible = true; }
    if (t >= T.q3) {
      const vis = pa !== "Q3b" && pa !== "Q3p" && pa !== "QC"; const pm = poseMelchor(t, pa);
      if (vis) { melchor.raiz.visible = pa !== "Q3e"; gaspar.raiz.visible = baltasar.raiz.visible = pa !== "Q3m" && pa !== "Q3e"; melchor.poner(pm); gaspar.poner(poseGaspar(t, pa)); baltasar.poner(poseBaltasar(t, pa)); }
      if (pm.monta) { mono2.visible = true; mono2.position.set(pm.x - 0.2, 0, pm.z); mono2.rotation.y = -Math.PI / 2; mono2.updateMatrixWorld(true); const [a, b] = mono2.userData.manos.map((v) => aCuerpo(melchor, mono2.localToWorld(v.clone()).add(V3(0.04, 0.03, 0)))); pm.manoI = a; pm.manoD = b; pm.codoI = [0.9, -0.6, -0.2]; pm.codoD = [-0.9, -0.6, -0.2]; melchor.poner(pm); }
      else { mono2.position.set(0.58, 0, 1.16); mono2.rotation.y = 0.42; }
      camello.raiz.visible = pa !== "Q3b" && pa !== "Q3m" && pa !== "Q3t"; camello.poner(poseCamello(t, pa));     }
  }
  camello.lomo.visible = dun;
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2]) ponerCam(pl[2](k), t);
  if (pantallaM.has(pa)) inserto(celM, CEL_H, 0.76, 40, k, 0);
  if (pa === "P2c") { AGARRE_P.visible = false; paola.raiz.visible = lapicera.visible = false; acostar(cuaderno, 0.0, -0.05, 0.016, 0.03); acostar(celP, -0.14, 0.16, 0.018, -0.08); camera.up.set(1, 0, 0); camera.position.set(-0.02, lerp(2.26, 2.2, k), 0.012); camera.fov = 40; camera.updateProjectionMatrix(); camera.lookAt(0.165, TOP, 0.012); }
  if (pa === "P3i") { LOC.visible = false; scene.background.set(0x16243d); paola.raiz.visible = celP.visible = false; cuaderno.position.set(0.3, 1.35, 3.4); cuaderno.rotation.set(0, 0, 0.03); cuaderno.updateMatrixWorld(true); inserto(cuaderno, CUA_H, 0.7, 40, k, 0); }
  if (pa === "Q2i") { for (const p of TODOS) p.raiz.visible = false; PEDIDOS.visible = false; inserto(tabL.userData.pantalla, TAB_H * 0.88, 0.68, 40, k, 0.045); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // la portada (r1): un poco más de luz en el camello y un contraluz en la barba de Baltasar
  const port = !!(VERM && VERM.startsWith("cam:")); luzPort.visible = luzPort2.visible = port;
  // ---- globos y rótulos ----
  for (const g of [...Object.values(GL), ...Object.values(ROT)]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const dice = (q, per, tv = T[q], dx = 0, minY = 200, hasta = 1e9) => { if (t >= tv - 0.04 && t < hasta) hablar(GL[q], per, ent(tv - 0.04), 1, dx, minY); };
  if (pa === "P1") dice("me1", melchor, T.me1, 0, 505);
  if (pa === "P1b") dice("pa2", paola, T.pa2, 0, 330); if (pa === "P1c") dice("me3", melchor); if (pa === "P1d") dice("pa4", paola);
  if (pa === "P2") dice("mi5", mica); if (pa === "P2b") dice("pa4b", paola, T.pa4b);
  if (pa === "P2c") { if (t >= T.plata) ponerGlobo(ROT.plata, 540, 690, 0.91 * ent(T.plata), null, 2); }
  if (pa === "P2e") { const [x, y] = objPx(celM, V3(0, CEL_H / 2, 0)); ponerGlobo(GL.esc, 380, 480, ent(T.p2e + 0.05), null, 1); }
  if (pa === "P3") { if (t < T.pa6 + CORTE.pa6) dice("pa6", paola, T.pa6, 0, 320); else hablar(GL.pa6b, paola, 1, 1, 0, 320); } if (pa === "P3v") dice("me7", melchor);
  if (pa === "P4b") dice("pa8", paola); if (pa === "P4c") dice("ba9", baltasar);
  if (pa === "Q1") dice("me1", melchor, T.me1b, 0, 320); if (pa === "Q1v") dice("me10", melchor, T.q1v);
  if (pa === "Q1p" && t >= T.rotA) ponerGlobo(ROT.antes, 540, 1500, ent(T.rotA), null, 2);
  if (pa === "Q1b") dice("ba12", baltasar);
  if (pa === "Q2") dice("mi13", mica, T.mi13, 0, 320); if (pa === "Q2i") ponerGlobo(GL.pa14, 540, 250, ent(T.pa14 - 0.04), null, 1);
  if (pa === "Q3") dice("me15", melchor, T.me15, 60, 320); if (pa === "Q3b") dice("pa16", paola); if (pa === "Q3m") dice("me17", melchor);
  if (pa === "Q3p") ponerGlobo(ROT.retira, 540, 1440, ent(T.q3p + 0.05), null, 2);
  if (pa === "Q3e") dice("pa18", paola, T.pa18, 0, 140); if (pa === "Q3t") { if (t < T.me19 + CORTE.me19) dice("me19a", melchor, T.me19); else hablar(GL.me19, melchor, 1 + 0.06 * (1 - sg(t, T.me19 + CORTE.me19, T.me19 + CORTE.me19 + 0.14)), 1, 0, 200); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, err: window.__errMarca, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
