// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
// la burbuja arriba del que habla, la cola hacia su coronilla. y: fuerza la altura del centro
function hablar(g, per, s, { dx = 0, y = null, orden = 1, aire = 70, min = 200 } = {}) {
  const [hx, hy] = coronillaPx(per), { H } = g.userData; const cy = y ?? Math.max(hy - aire - H / 2, H / 2 + min);
  ponerGlobo(g, hx + dx, cy, s, [hx, Math.max(hy, cy + H / 2 + 30)], orden);
}
const camaraDe = (pl, t) => (pl[2].length === 1 ? pl[2][0].slice(1) : catmull(pl[2], t));
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lug = LUGAR[pa];
  leandroG.poner(poseLeandroG(t, pa)); leandroC.poner(poseLeandroC(t, pa)); mauroG.poner(poseMauroG(t, pa)); mauroP.poner(poseMauroP(t));
  RELLENO.forEach((r, i) => r.poner(poseSocio(r, i, t, pa)));
  for (const p of TODOS) { p.raiz.visible = p.raiz.position.x < 400 && !(p === mauroG && (pa === "P1c" || pa === "Q3c")); if (p.raiz.visible) p.raiz.updateMatrixWorld(true); }
  let v = camaraDe(pl, t);
  if (VER && VER.startsWith("cam:")) v = VER.slice(4).split(",").map(Number);
  if (window.__cam) v = window.__cam;
  ponerCam(v, VER || window.__cam ? 0 : pa === "Q3" ? t - T.q3 : t); camera.updateMatrixWorld(true);
  ponerObjetos(t, pa);
  manosAbiertas(t, pa);
  if (SUDOR.visible) for (const g of GOTAS_L) { const w = g.getWorldPosition(new THREE.Vector3()), c = leandroG.cabeza.localToWorld(V3(0, 0.276, 0)); g.visible = w.clone().sub(c).normalize().dot(camera.position.clone().sub(c).normalize()) > 0.42; }   // (r1 M3) ninguna gota afuera del contorno
  for (const p of TODOS) if (p.raiz.visible && p.ojoLejano) p.ojoLejano(camera.position);
  // solo se dibuja el lugar del plano
  SET.visible = lug === "sala"; CALLE.visible = PUERTA_M.visible = FAROL.visible = esCalle(lug); DORM.visible = VEN_DORM.visible = DESP.visible = lug === "dormN" || lug === "dormM"; LIV.visible = VEN_LIV.visible = ALMO.visible = lug === "living";
  for (const o of [PARLANTE, VENT, RELOJ, PUERTA_G, BICI_P, VEN_SALA, ...BICIS]) if (lug !== "sala") o.visible = false; if (lug === "sala") PUERTA_G.visible = VEN_SALA.visible = true;
  LETRERO.visible = esCalle(lug) && !(t < T.sube) && !(pa === "Q3" && t < T.q3 + T.sube) && pa !== "P2" && pa !== "P4m" && pa !== "Q3m";
  if (VER) CARTEL.visible = ETQ.visible = false;   // la portada: el sello GIMNASIOS lo tapaba a medias
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && INSERTO[pa] === k;
  const I = INS[INSERTO[pa]];
  if (I && I.g.visible) { const kk = halfK(), ch = pa === "P3i"; I.g.position.set(0, ch ? -75 * kk : 0, -1); I.g.scale.setScalar(kk * PXK * (ch ? 0.88 : 1) * lerp(0.965, 1.0, eo(sg(t, pl[1], pl[1] + 0.18))) * lerp(1.0, 1.02, sg(t, pl[1], pl[1] + 2.5))); }
  for (const k in GL) GL[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    // una línea en dos tiempos: primero la mitad `a`, y al llegar el corte de la voz, entera
    const etapas = (k, ti, per, o = {}) => { if (t < ti - 0.04) return; const cs = CORTE[k]; const b = !GL[k + "a"] || t >= ti + cs - 0.05; const g = b ? GL[k] : GL[k + "a"]; hablar(g, per, b && GL[k + "a"] ? 0.95 + 0.05 * bk(sg(t, ti + cs - 0.05, ti + cs + 0.12)) : ent(ti - 0.04), o); };
    if (pa === "P1") { if (t < T.m2 - 0.06) hablar(GL.l1, leandroG, ent(T.l1 - 0.04), { dx: 60, y: t < T.sube ? 582 : 566 }); else hablar(GL.m2, mauroG, ent(T.m2 - 0.06), { dx: -80, y: 560 }); }
    if (pa === "Q3") { if (t < T.m2b - 0.06) hablar(GL.l1, leandroG, ent(T.l1b - 0.04), { dx: 60, y: 566 }); else hablar(GL.m2, mauroG, ent(T.m2b - 0.06), { dx: -80, y: 560 }); }
    if (pa === "P1c") hablar(GL.l3, leandroG, ent(T.l3 - 0.04), { dx: 40 }); if (pa === "Q3c") hablar(GL.l3, leandroG, ent(T.l3b - 0.04), { dx: 40 });
    if (pa === "P2") { const [g, ti] = t < T.p2b ? [GL.p2a, T.p2] : t < T.p2c ? [GL.p2b, T.p2b] : [GL.p2c, T.p2c]; hablar(g, leandroG, 0.94 + 0.06 * bk(sg(t, ti, ti + 0.14)), { dx: t < T.p2b ? 60 : 0, y: 610 }); }
    if (pa === "P3" || pa === "Q1") { const a = pa === "P3" ? T.p3 : P2; if (t >= a + 0.3) { const [cx, cy] = coronillaPx(leandroG); ponerGlobo(GL.ganas, 300, 480, ent(a + 0.3), null, 2); ponerGuia(GUIA, 330, 550, cx - 40, cy + 40, eo(sg(t, a + 0.36, a + 0.55))); } }
    if (pa === "P3i") etiquetaVoz(GL.l4a, ent(T.l4 - 0.04), t < T.l4 + CORTE.l4 - 0.05);
    if (pa === "P3v" && t >= T.l4 + CORTE.l4 - 0.05 && t < T.p3v + 0.62) { const [hx, hy] = coronillaPx(leandroG); ponerGlobo(GL.l4, 540, 250, ent(T.l4 + CORTE.l4 - 0.05), hx > 330 ? [hx, Math.max(hy, 380)] : null, 2); }   // (r1 M6) se va con él
    if (pa === "P4") etapas("l5", T.l5, leandroC, { dx: 150, y: 556 });
    if (pa === "P4m") etapas("m6", T.m6, mauroG, { dx: -60, y: 330 });
    if (pa === "P4l") etapas("l7", T.l7, leandroC, { dx: 60 });
    if (pa === "P4i") { if (t < T.rot2) ponerGlobo(GL.plata1, 540, 1620, ent(T.rot1), null, 2); else ponerGlobo(GL.plata2, 540, 1580, 0.94 + 0.06 * bk(sg(t, T.rot2, T.rot2 + 0.16)), null, 2); }
    if (pa === "P4c") { if (t < T.m8 - 0.06) hablar(GL.l1c, leandroC, ent(T.l1c - 0.04), { dx: 60 }); else hablar(GL.m8, mauroG, ent(T.m8 - 0.06), { dx: -60 }); }
    if (pa === "Q1i") { if (t >= T.l9 - 0.04 && t < T.web3) void 0; if (t >= T.rotQ1) ponerGlobo(GL.elige, 540, 1640, ent(T.rotQ1), null, 2); }
    if (pa === "Q1v") etapas("l10", T.l10, leandroG, {});
    if (pa === "Q2" && t >= T.aviso + 0.12) { const c = objPx(CEL_M, V3(0, 0.03, 0.01)); ponerGlobo(GL.aviso, 540, 380, ent(T.aviso + 0.12), null, 2); ponerGuia(GUIA, 760, 550, c[0], c[1], eo(sg(t, T.aviso + 0.16, T.aviso + 0.36))); }
    if (pa === "Q2m") etapas("m11", T.m11, mauroP, { dx: 100, aire: 50 });
    if (pa === "Q3m") { etapas("m12", T.m12, mauroG, { dx: -60, y: 320 }); if (t >= T.muestra + 0.05) { const c = objPx(CEL_M3, V3(0, -0.02, 0.01)); ponerGlobo(GL.este, 330, 1600, ent(T.muestra + 0.05), null, 2); ponerGuia(GUIA, Math.min(480, c[0]), 1480, c[0], c[1] + 60, eo(sg(t, T.muestra + 0.1, T.muestra + 0.3))); } }
    if (pa === "Q4") { etapas("l13", T.l13, leandroG, { dx: -30, min: 330 }); ponerGlobo(GL.clase, 540, 1500, ent(T.rotQ4), null, 2); }
    if (pa === "Q4b") { hablar(GL.m14, mauroG, ent(T.m14 - 0.04), {}); if (t >= T.prox) ponerGlobo(GL.prox, 540, 1620, ent(T.prox), null, 2); }
  }
  luces(lug, t); lucesFinas(t, pa);
  renderer.render(scene, camera);
}
// la voz en off arriba de un inserto: la burbuja sin cola, en el borde de arriba
function etiquetaVoz(g, s, on) { if (on) ponerGlobo(g, 540, 235, s, [540, 480], 3); }

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const av = []; const d = { plano: planoActual }; for (const [n, p] of Object.entries({ leandroG, leandroC, mauroG, mauroP })) if (p.raiz.visible) { const q = enPantalla(p.cabeza.localToWorld(V3(0, 0.276, 0))), r = enPantalla(p.cabeza.localToWorld(V3(0, 0.576, 0))); d[n] = [...q.map(Math.round), Math.round(q[1] - r[1])]; } d.avisos = av; return d; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__pick = (t, px, py) => { renderAt(t); const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(px / 540 - 1, 1 - py / 960), camera); rc.layers.set(0); const h = rc.intersectObjects(scene.children, true).slice(0, 4); return h.map((i) => ({ d: +i.distance.toFixed(2), p: i.point.toArray().map((v) => +v.toFixed(2)), color: i.object.material?.color?.getHexString?.() })); };
// (r1 A1) la mano abierta: los dedos para arriba (apenas abiertos hacia afuera) y la palma a la cámara; de espaldas (P4c), el dorso y saludando
function manosAbiertas(t, pa) {
  for (const per of [leandroG, leandroC]) { if (!per.raiz.visible) continue;
    for (const b of per.brazos) { const ab = b.dedo.visible && b.dedo.scale.y > 0.3; b.dedo.visible = ab; for (const o of b.cerrada) o.visible = !ab; if (!ab) continue;
      b.dedo.scale.set(1, 1, 1); per.raiz.updateMatrixWorld(true);
      const w = b.mano.getWorldPosition(new THREE.Vector3()), z = camera.position.clone().sub(w).setY(0).normalize(); if (pa === "P4c") z.negate();
      const der = V3(0, 1, 0).cross(camera.position.clone().sub(w).setY(0).normalize());   // la derecha de la pantalla
      const inc = pa === "P4c" ? -0.1 + 0.3 * Math.sin((t - T.l1c) * 9) : 0.16 + 0.07 * Math.sin(t * 5), arr = V3(0, Math.cos(inc), 0).addScaledVector(der, Math.sin(inc)).normalize();
      const y = arr.clone().negate(), x = y.clone().cross(z).normalize(); z.copy(x.clone().cross(y)).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); b.mano.quaternion.copy(b.mano.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); b.mano.updateMatrixWorld(true); } }
}
