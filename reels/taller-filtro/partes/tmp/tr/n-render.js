
// ================= RENDER =================
const CAM_PORTADA = [-3.55, 1.22, 0.85, -5.0, 1.12, -1.25, 46];
const ELEV_ARRIBA = ["P1", "P2", "P2o", "P2k", "P3", "P3m", "P4a", "P4b", "P4c", "Q1", "Q1m", "Q1i", "Q2", "Q2o", "Q3", "Q3c"];
const HORA = (h, m) => h * 60 + m;
function horaReloj(t) {
  // parte 1: 8:00 → 8:20 (sale la moto) → 9:30 (P4c) → 9:50 (vuelve) → 9:55 · parte 2: 8:00 → 8:20 (Q4)
  const K = t < P2 ? [[0, HORA(8, 0)], [T.p4a, HORA(8, 20)], [T.p4c, HORA(9, 30)], [T.p5, HORA(9, 50)], [T.p5w, HORA(9, 55)], [P1, HORA(9, 56)]] : [[P2, HORA(8, 0)], [T.q3c, HORA(8, 12)], [T.q4, HORA(8, 20)], [DUR, HORA(8, 21)]];
  let i = 0; while (i + 1 < K.length - 1 && K[i + 1][0] <= t) i++;
  const [a, ma] = K[i], [b, mb] = K[i + 1]; return lerp(ma, mb, eio(sg(t, a, b)));
}
const _q = new THREE.Quaternion();
function ponerEnManos(obj, per, dy = 0, dz = 0.06, rotY = 0) {
  per.raiz.updateMatrixWorld(true);
  const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3());
  const c = a.clone().add(b).multiplyScalar(0.5);
  const fw = V3(Math.sin(per.raiz.rotation.y), 0, Math.cos(per.raiz.rotation.y));
  obj.position.copy(c).addScaledVector(fw, dz); obj.position.y += dy; obj.rotation.set(0, per.raiz.rotation.y - Math.PI / 2 + rotY, 0);
  return c;
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const PORT = VERM === "portada";
  const pa = PORT ? "P2" : planoActual;
  const tt = PORT ? T.abre + 0.42 : t;
  const camPre = pl[2] ? catmull(pl[2], tt) : null;
  const cp = PORT ? CAM_PORTADA : camPre || CAM_P1a;
  SET.userData.cartelIn.visible = SET.userData.cartelAf.visible = ["P4a", "P4c", "P5"].includes(pa);
  // ---- el auto en el elevador: arriba (parte 1 hasta que vuelve Maxi; parte 2 hasta Q3) o abajo ----
  const arriba = ELEV_ARRIBA.includes(pa);
  ponerElevador(arriba ? H_ELEV : 0, 0.85);
  autoW.position.set(LX, arriba ? CAR_Y : 0, LZ); autoW.rotation.set(0, 0, 0);
  autoW.userData.capot.rotation.x = 0; autoW.userData.puerta.rotation.y = 0;
  // ---- el aceite: el hilo del cárter al balde (P1, P2o, P3, Q1); en P3 termina de caer ----
  const d = DREN();
  BALDE.visible = arriba; BALDE.position.copy(BALDE_P);
  const nivel = parte2 ? 0.17 : lerp(0.17, 0.22, sg(t, 0, T.p3m));
  aceiteSup.position.y = nivel;
  const corta = parte2 ? 0 : sg(tt, T.p3 + 0.35, T.p3 + 0.95);
  HILO.visible = arriba && corta < 1 && ["P1", "P2o", "P3", "Q1"].includes(pa);
  { const top = d.y - 0.01, bot = nivel + 0.005, len = (top - bot) * (1 - corta), cy = top - (top - bot) * corta - len / 2; HILO.position.set(d.x, cy, d.z); HILO.scale.set(1 - 0.5 * corta, Math.max(0.001, len), 1 - 0.5 * corta); }
  GOTA.visible = arriba && pa === "P3" && corta >= 1; if (GOTA.visible) { const f = ((tt - (T.p3 + 0.95)) * 1.6) % 1; GOTA.position.set(d.x, lerp(d.y - 0.02, nivel, f * f), d.z); }
  // ---- la estantería: la caja del filtro, las tocadas, la llena (parte 2), la vacía de Q5 ----
  CAJA_F.visible = !parte2; CAJA_F2.visible = parte2; CAJA_V.visible = false; filtroCaja.visible = false;
  for (const c of [CAJA_F, CAJA_F2, CAJA_V]) { c.position.copy(HUECO.pos); c.rotation.set(0, 0, 0); c.scale.set(1, 1, 1); if (c.userData.tapa) c.userData.tapa.rotation.z = 0; }
  TOCADAS.forEach((c, i) => { const a = T.toc[i]; const k = !parte2 && tt >= a && tt < a + 0.25 ? Math.sin(((tt - a) / 0.25) * Math.PI * 3) * (1 - (tt - a) / 0.25) : 0; c.rotation.set(0, 0, k * 0.05); c.position.set(RACK.x + 0.02 + k * 0.012, HUECO.y, c.position.z); });
  if (parte2) { CAJA_F2.userData.tapa.rotation.z = -1.9; filtroCaja.visible = CAJA_F2.visible; }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  celW.visible = false; tabletO.visible = false; manoDedoO.visible = false; manoBolsa.visible = false; BOLSA.visible = false; filtroNuevo.visible = false; filtroViejo.visible = false;
  const inserto = INSERTOS.includes(pa);
  const conOscar = ["P1", "Q1", "P2o", "P5w", "P5o", "Q4", "Q4o", "P6", "P6m", "Q5", "C"].includes(pa) || (pa === "Q5t");
  const conWalter = ["P1", "Q1", "P4b", "P4c", "P5w", "Q4", "P2o"].includes(pa);
  const conMaxi = ["P2", "Q1m", "P2k", "P3m", "P4a", "P5", "P5w", "P6", "P6m", "Q5"].includes(pa) || PORT;
  if (conWalter) { walter.raiz.visible = true; walter.poner(poseWalter(tt, pa, cp)); }
  if (conMaxi) { maxi.raiz.visible = true; maxi.poner(poseMaxi(tt, pa, cp)); }
  if (conOscar) { oscar.raiz.visible = true; oscar.poner(poseOscar(tt, pa, cp)); }
  if (conWalter) walter.poner(poseWalter(tt, pa, cp));
  llave.visible = conWalter;
  trapoHombro.visible = conOscar && (parte2 || pa === "P5w" || pa === "P5o" || pa === "P6" || pa === "P6m");
  // el casco: en el gancho o en la cabeza de Maxi (desde que se lo pone en P3m hasta P5w)
  const conCasco = !parte2 && ((pa === "P3m" && tt >= T.p3m + 0.45) || ["P4a", "P5", "P5w"].includes(pa));
  cascoCab.visible = conCasco && maxi.raiz.visible; for (const o of peloMaxi) o.visible = !cascoCab.visible;
  casco.visible = !conCasco && !(pa === "P3m" && tt >= T.p3m + 0.2);
  casco.position.copy(CASCO_PARED); casco.rotation.set(0.25, 0.3, 0);
  if (pa === "P3m" && tt >= T.p3m + 0.2 && tt < T.p3m + 0.45) { casco.visible = true; maxi.raiz.updateMatrixWorld(true); casco.position.copy(maxi.brazos[1].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.16, 0)); casco.rotation.set(0.4, 0.5, 0.2); casco.scale.setScalar(1); }
  // el celular de Walter sentado
  if (walter.raiz.visible && ["P1", "Q1", "P4b", "P4c", "P2o"].includes(pa)) { celW.visible = true; walter.raiz.updateMatrixWorld(true); celW.position.copy(walter.brazos[0].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.05, 0)); celW.rotation.set(-1.1, walter.raiz.rotation.y, 0, "YXZ"); }
  // el filtro viejo en la mano de Óscar (debajo del auto)
  if (oscar.raiz.visible && ["P1", "Q1", "P2o"].includes(pa)) { filtroViejo.visible = true; oscar.raiz.updateMatrixWorld(true); filtroViejo.position.copy(oscar.brazos[0].mano.localToWorld(V3(0, -0.1, 0.05))); filtroViejo.rotation.set(0.3, 0, 0.5); }
  // la moto: adentro (parte 1 hasta que sale), sale (P4a), afuera en la vereda (después y en la parte 2)
  MOTO.visible = true; MOTO.position.set(MOTO_IN.x, 0, MOTO_IN.z); MOTO.rotation.set(0, MOTO_IN.ry, 0);
  if (parte2 || ["P5", "P5w", "P5o", "P6", "P6m"].includes(pa)) { MOTO.position.set(MOTO_OUT.x, 0.12, MOTO_OUT.z); MOTO.rotation.set(0, MOTO_OUT.ry, 0); }
  if (pa === "P4a") {
    const u = sg(tt, T.p4a, T.p4b), z = lerp(MOTO_IN.z, ZF - 3.2, eio(u) * 0.75 + u * 0.25);
    const vuelta = sg(z, ZF - 1.6, ZF - 3.2);
    MOTO.position.set(lerp(MOTO_IN.x, MOTO_IN.x - 1.4, eio(vuelta)), z < ZF - 0.3 ? 0.12 : 0, z); MOTO.rotation.set(0, MOTO_IN.ry + vuelta * 0.9, -0.12 * vuelta);
    for (const r of ruedasMoto) r.rotation.z = -tt * 14;
    maxi.raiz.visible = true; MOTO.updateMatrixWorld(true);
    const s = MOTO.localToWorld(MOTO.userData.asiento.clone());
    const pr = poseMaxi(tt, "P4a", cp); pr.x = s.x; pr.z = s.z; pr.y = s.y - 0.56 + 0.06; pr.giro = MOTO.rotation.y - Math.PI / 2 + Math.PI;
    pr.giro = MOTO.rotation.y + Math.PI / 2; maxi.poner(pr);
  }
  RELOJ.userData.poner(Math.floor(horaReloj(t) / 60), horaReloj(t) % 60);
  sedan.visible = pa === "P4c"; if (sedan.visible) { const u = eo(sg(tt, T.p4c, T.bocina)); sedan.position.set(PCX - 0.3, 0.12, lerp(ZF - 3.6, ZF - 2.3, u)); }
  // la bolsita con el filtro nuevo (Maxi, mano derecha)
  if (maxi.raiz.visible && (pa === "P5" || pa === "P5w")) { BOLSA.visible = filtroNuevo.visible = true; maxi.raiz.updateMatrixWorld(true); const h = maxi.brazos[1].mano.getWorldPosition(new THREE.Vector3()); BOLSA.position.copy(h).add(V3(0, -0.24, 0)); BOLSA.rotation.set(0, 0.4, 0.05); filtroNuevo.position.copy(BOLSA.position).add(V3(0, 0.08, 0)); filtroNuevo.rotation.set(0, 0, Math.PI); filtroNuevo.scale.setScalar(1); }
  // la caja del filtro en las manos de Maxi (P2: no pesa; Q1m: pesa) y en P6 (de Maxi a Óscar, al estante)
  if (pa === "P2" || PORT) {
    const c = CAJA_F, k = eo(sg(tt, T.sube, T.sube + 0.2));
    if (tt >= T.sube) {
      const mano = ponerEnManos(new THREE.Object3D(), maxi);
      maxi.raiz.updateMatrixWorld(true);
      const dst = mano.clone().add(V3(Math.sin(maxi.raiz.rotation.y) * 0.16, -0.12, Math.cos(maxi.raiz.rotation.y) * 0.16));
      const sobre = Math.sin(sg(tt, T.sube, T.sube + 0.35) * Math.PI) * 0.16;   // sube de más: no pesa nada
      c.position.lerpVectors(HUECO.pos, dst, k); c.position.y += sobre;
      c.rotation.set(0, lerp(0, maxi.raiz.rotation.y - Math.PI / 2, k), 0);
      const sac = tt >= T.sube + 0.35 && tt < T.abre - 0.05 ? Math.sin((tt - T.sube) * 38) * 0.12 : 0;   // la sacude
      c.rotation.z += sac;
      c.userData.tapa.rotation.z = -1.95 * eio(sg(tt, T.abre, T.abre + 0.2));
      const inc = eio(sg(tt, T.abre + 0.15, T.abre + 0.4)) * (1 - eio(sg(tt, T.vuelca, T.vuelca + 0.3)));
      c.rotateZ(inc * 0.95);   // la boca a cámara: adentro, nada
      const vu = eio(sg(tt, T.vuelca, T.vuelca + 0.3)); c.rotateZ(vu * Math.PI * 0.92); c.position.y += vu * 0.12;
    }
  }
  if (pa === "P2k") { const c = CAJA_F; maxi.raiz.updateMatrixWorld(true); c.position.copy(maxi.brazos[0].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, -0.08, 0)); c.rotation.set(0, maxi.raiz.rotation.y - Math.PI / 2, 0); c.userData.tapa.rotation.z = -1.95; }
  if (["P3", "P3m", "P4a", "P4b", "P4c", "P5", "P5w", "P5o"].includes(pa)) CAJA_F.visible = false;
  if (pa === "P6" || pa === "P6m") {
    const c = CAJA_F; c.userData.tapa.rotation.z = -1.95 * (1 - eio(sg(tt, T.pone - 0.25, T.pone)));
    if (tt < T.saca) ponerEnManos(c, maxi, -0.12, 0.16);
    else if (tt < T.pone - 0.05) { ponerEnManos(c, oscar, -0.12, 0.18); const u = eio(sg(tt, T.saca, T.saca + 0.15)); }
    if (tt >= T.pone - 0.35) { const u = eio(sg(tt, T.pone - 0.35, T.pone)); const p0 = c.position.clone(); if (u < 1) { ponerEnManos(c, oscar, -0.12, 0.18); c.position.lerp(HUECO.pos, u); c.rotation.y = lerp(c.rotation.y, 0, u); } else { c.position.copy(HUECO.pos); c.rotation.set(0, 0, 0); } }
    if (pa === "P6m") { c.position.copy(HUECO.pos); c.rotation.set(0, 0, 0); c.userData.tapa.rotation.z = 0; }
  }
  if (pa === "Q1m") {
    const c = CAJA_F2, k = eo(sg(tt, T.sube2, T.sube2 + 0.35));
    if (tt >= T.sube2) {
      const mano = ponerEnManos(new THREE.Object3D(), maxi);
      const dst = mano.clone().add(V3(Math.sin(maxi.raiz.rotation.y) * 0.16, -0.14 - 0.05 * Math.sin(sg(tt, T.sube2 + 0.2, T.sube2 + 0.6) * Math.PI), Math.cos(maxi.raiz.rotation.y) * 0.16));
      c.position.lerpVectors(HUECO.pos, dst, k); c.rotation.set(0, lerp(0, maxi.raiz.rotation.y - Math.PI / 2, k), 0);
    }
  }
  if (filtroCaja.visible) { const c = CAJA_F2; c.updateMatrixWorld(true); filtroCaja.position.copy(c.localToWorld(V3(0, HUECO.dims[1] - 0.02, 0))); filtroCaja.quaternion.copy(c.quaternion); }
  if (pa === "Q5" || pa === "Q5t") {
    // la última caja vacía: Maxi la aplasta y la tira al tacho; Óscar con la tablet
    const c = CAJA_V; c.visible = pa === "Q5" && tt < T.tira + 0.3;
    if (c.visible) { ponerEnManos(c, maxi, -0.12, 0.16); const a = eio(sg(tt, T.aplasta, T.aplasta + 0.25)); c.scale.set(1, 1, 1 - 0.8 * a); c.userData.tapa.rotation.z = -1.95 * (1 - a); if (tt >= T.tira) { const b = eio(sg(tt, T.tira, T.tira + 0.3)); c.position.lerp(TACHO_P.clone().setY(0.7), b); c.rotation.x += b * 1.2; } }
    tabletO.visible = true; oscar.raiz.updateMatrixWorld(true); ponerEnManos(tabletO, oscar, 0.08, 0.04); tabletO.rotation.set(-0.35, oscar.raiz.rotation.y, 0, "YXZ"); dibujarStock(T.envia + 1);
  }
  tabletBanco.visible = parte2;
  if (parte2) { if (pa === "Q1i" || pa === "Q1" || pa === "Q1m") dibujarOrdenTurno(pa === "Q1i" ? sg(t, T.q1i + 0.35, T.q1i + 0.4) : 0); else dibujarManana(pa === "Q3" ? t : T.cero + 1); }
  // ---- cámara ----
  if (pl[2]) { ponerCam(camPre, t); camera.updateMatrixWorld(true); }
  if (pa === "Q1i" || pa === "Q3") {
    tabletBanco.updateMatrixWorld(true);
    const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, 0.6, 40, t, 0.08 * (1 - eo(sg(t, pl[1], pl[1] + 0.6))));
  }
  if (pa === "Q2" || pa === "Q2o") {
    tabletO.visible = true; tabletO.position.set(MAX_E.x + 0.3, 1.25, MAX_E.z + 0.2); tabletO.rotation.set(-0.3, Math.PI / 2 + 0.2, 0, "YXZ");
    dibujarStock(t);
    camPantalla(tabletO, V3(0, pa === "Q2o" ? -0.03 : 0, 0.0075), V3(0, 0, 1), 0.33, pa === "Q2o" ? 0.62 : 0.6, 40, t, 0.04 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    if (pa === "Q2o") {
      manoDedoO.visible = true; tabletO.updateMatrixWorld(true);
      const btn = tabletO.localToWorld(V3(0, -0.075, 0.012)), u = eio(sg(t, T.q2o, T.envia)), sal = eio(sg(t, T.envia + 0.25, T.envia + 0.55));
      const off = V3(0.05, -0.16, 0.09).applyQuaternion(tabletO.quaternion);
      manoDedoO.quaternion.copy(camera.quaternion); manoDedoO.rotateZ(0.5);
      const punta = manoDedoO.userData.punta.clone().applyQuaternion(manoDedoO.quaternion);
      manoDedoO.position.copy(btn).sub(punta).addScaledVector(off, (1 - u) + sal * 1.2);
    }
  }
  if (pa === "Q5t") {
    oscar.raiz.visible = true; oscar.poner(poseOscar(tt, "Q5", CAM_P6b)); tabletO.visible = true; ponerEnManos(tabletO, oscar, 0.1, 0.06); tabletO.rotation.set(0, giroA(tabletO.position.x, tabletO.position.z, CAM_P6b[0], CAM_P6b[2]), 0, "YXZ"); dibujarRepuestos();
    camPantalla(tabletO, V3(0, 0, 0.0075), V3(0, 0, 1), 0.33, 0.5, 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (PORT) ponerCam(CAM_PORTADA, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  CONT.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const dentro = (o) => (o && o[0] > 40 && o[0] < 1040 && o[1] > 0 && o[1] < 1900 ? o : null);
    const fija = (g, e, cx, abajo, obj) => ponerGlobo(g, cx, abajo - g.userData.H / 2, e, dentro(obj), 1);
    const techo = (g, e, obj = null) => ponerGlobo(g, 540, 215 + g.userData.H / 2, e, obj, 1);
    const habla = (k, per, t0, sobre = 110, dual = false, minY = 250) => { if (t >= t0 - 0.04) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, 0, minY, 1860, sobre); } };
    const guia = (i, x0, y0, w, u = 1) => { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, u); };
    if (pa === "P1" || pa === "Q1") {
      const q = pa === "Q1";
      if (t < (q ? T.o2b : T.o2) - 0.02) habla(q ? "w1b" : "w1", walter, q ? T.w1b : T.w1, 120);
      else { const k = q ? "o2b" : "o2", t0 = q ? T.o2b : T.o2; if (t >= t0 - 0.04) { const [g, e] = fase(k, t0, CORTE.o2); hablar(g, oscar, e, 1, 0, 470, 1860, 95); } }
    }
    if (pa === "P2") habla("m3", maxi, T.m3, 120, true);
    if (pa === "Q1m") habla("m10", maxi, T.m10, 120, true);
    if (pa === "P2o") habla("o4", oscar, T.o4, 100, true);
    if (pa === "P2k") { rot("nadie", T.rotNadie, 1560); if (t >= T.rotNadie) { const p = TOCADAS[1].position.clone().add(V3(0.2, 0.14, 0)); guia(0, 540, 1420, p, eo(sg(t, T.rotNadie, T.rotNadie + 0.2))); } if (t < T.o4 + LEN.o4 + 0.1) { const [g, e] = fase("o4", T.o4); techo(g, e); } }
    if (pa === "P3") { rot("aceite", T.rotAceite, 300); }
    if (pa === "P4a" || pa === "P4b" || pa === "P4c" || (pa === "P5" && t < T.p5 + 0.5)) {
      const min = Math.round(Math.max(0, horaReloj(t) - HORA(8, 20)));
      if (t >= T.p4a + 0.12) { dibujarCont(Math.min(90, min)); ponerGlobo(CONT, 540, pa === "P4c" ? 330 : 330, ent(T.p4a + 0.12), null, 3); }
    }
    if (pa === "P4b" || pa === "P4c") habla("w6", walter, T.w6, 110, false, 560);
    if (pa === "P4c") rot("turno", T.rotTurno, 1580);
    if (pa === "P5") { rot("plata", T.rotPlata, 1560); if (t >= T.rotPlata) guia(0, 540, 1440, BOLSA.position.clone().add(V3(0, 0.1, 0)), eo(sg(t, T.rotPlata, T.rotPlata + 0.2))); }
    if (pa === "P5w") habla("w7", walter, T.w7, 110);
    if (pa === "Q4") { if (t < T.w7b - 0.05) { if (t >= T.w14 - 0.04) { const [g, e] = fase("w14", T.w14); hablar(g, walter, e, 1, 0, 250, 1860, 110); } if (t >= T.o15 - 0.04) hablar(GL.o15, oscar, ent(T.o15 - 0.04), 2, 0, 250, 1860, 110); } else habla("w7b", walter, T.w7b, 110); }
    if (pa === "P5o") { if (t >= T.o8 - 0.04) fija(GL.o8, ent(T.o8 - 0.04), 540, BUR5, enPantalla(bocaW(oscar))); }
    if (pa === "Q4o") { if (t >= T.o16 - 0.04) fija(GL.o16, ent(T.o16 - 0.04), 540, BUR5, enPantalla(bocaW(oscar))); }
    if (pa === "P6") habla("o9", oscar, T.o9, 110, true);
    if (pa === "Q1i") { if (t >= T.o11 - 0.04) techo(GL.o11, ent(T.o11 - 0.04)); rot("q1", T.rotQ1, 1640); }
    if (pa === "Q2") { if (t >= T.m12 - 0.04) techo(GL.m12, ent(T.m12 - 0.04)); }
    if (pa === "Q2o") { if (t >= T.o13 - 0.04) techo(GL.o13, ent(T.o13 - 0.04)); rot("q2", T.rotQ2, 1660); }
    if (pa === "Q3") rot("q3", T.rotQ3, 250);
    if (pa === "Q5t") { if (t >= T.o17 - 0.04) techo(GL.o17, ent(T.o17 - 0.04)); }
  }
  renderer.render(scene, camera);
}
const BUR5 = 560;   // dónde van las burbujas de los dos remates espejados (el borde de abajo)
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
