// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
// la burbuja: (x, y) el centro; la cola va hasta cerca de la coronilla del que habla
function hablar(g, per, s, { x = null, dx = 0, y = null, orden = 1, aire = 70, min = 230, lado = 0 } = {}) {
  const [hx, hy] = coronillaPx(per), { H } = g.userData; const cy = y ?? Math.max(hy - aire - H / 2, H / 2 + min);
  ponerGlobo(g, x ?? hx + dx, cy, s, [hx + lado, Math.max(hy, cy + H / 2 + 30)], orden);
}
const camaraDe = (pl, t) => (pl[2].length === 1 ? pl[2][0].slice(1) : catmull(pl[2], t));
// qué número está en pantalla en t: [clave, cuándo entró]
function numeroEn(t, pa) {
  if (VER && LIMPIO) return [10, -9];
  const L = pa === "P1" ? [[8, -1], [9, T.n9], [10, T.n10], [11, T.n11], [12, T.n12]] : pa === "P2" ? [[15, T.p2 - 0.03]] : pa === "P2b" ? [[19, T.p2b - 0.03]] : pa === "P2c" ? [[24, T.p2c - 0.03]] : pa === "P4g" ? [[1, T.uno]] : pa === "Q4" ? [[8, T.q4 + 0.05], [9, T.n9b], [10, T.n10b], ["ok", T.ok]] : pa === "Q5g" ? [[9, T.g9 + 0.04], [10, T.g10]] : [];
  let r = null; for (const x of L) if (t >= x[1] - 0.05) r = x; return r;
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual;
  leandro.poner(poseLeandro(t, pa)); mauro.poner(poseMauro(t, pa)); { const p = poseGraciela(t, pa); p.cejas = { ...p.cejas, ang: Math.max(p.cejas.ang, 0.5), alto: Math.max(p.cejas.alto, 0.55) }; graciela.poner(p); } RELLENO.forEach((r, i) => r.poner(poseSocio(r, i, t, pa)));
  for (const p of TODOS) { p.raiz.visible = p.raiz.position.x < 400 && !(p === leandro && (pa === "P3m" || pa === "P3e")) && !(p === mauro && pa === "P3l") && !(p === graciela && (pa === "P4m" || pa === "Q5m")); if (p.raiz.visible) p.raiz.updateMatrixWorld(true); }
  let v = camaraDe(pl, t);
  if (VER && VER.startsWith("cam:")) v = VER.slice(4).split(",").map(Number);
  if (window.__cam) v = window.__cam;
  ponerCam(v, VER || window.__cam ? 0 : pa === "Q4" ? t - T.q4 : t); camera.updateMatrixWorld(true);
  ponerObjetos(t, pa); manosAbiertas(t, pa);
  if (SUDOR.visible) for (const g of GOTAS_L) { const w = g.getWorldPosition(new THREE.Vector3()), c = leandro.cabeza.localToWorld(V3(0, 0.276, 0)); g.visible = w.clone().sub(c).normalize().dot(camera.position.clone().sub(c).normalize()) > 0.42; }
  for (const p of TODOS) if (p.raiz.visible && p.ojoLejano) p.ojoLejano(camera.position);
  for (const k in NUM) NUM[k].visible = false;
  { const n = pa === "P1" && t >= T.cuo - 0.04 && t < T.n10 - 0.07 ? null : numeroEn(t, pa);   // "la cuota" ocupa el lugar del número: 8, 9, la cuota, 10
     if (n && !en(tIn, P1, P2)) { const s = n[1] < 0 ? 1 + 0.12 * bump(t, T.n8, 0.12, 0.2) : 0.55 + 0.45 * bk(sg(t, n[1] - 0.05, n[1] + 0.15)); if (VER && LIMPIO) { ponerNumero("ok", 574, 474, 152, -0.75, 1, 0); NUM.ok.userData.tilde.visible = false; } else ponerNumero(n[0], n[0] === "ok" ? NPX.x - 155 : NPX.x, NPX.y, NPX.alto, pa === "P4g" || pa === "Q5g" ? -1.45 : -0.75, s, t); }
    if ((pa === "P3") && !en(tIn, P1, P2) && !LIMPIO) ponerNumero(24, 800, 430, 170, -1.2, 1, t); }
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && INSERTO[pa] === k;
  const I = INS[INSERTO[pa]];
  if (I && I.g.visible) { const kk = halfK(); I.g.position.set(0, 0, -1); I.g.scale.setScalar(kk * PXK * lerp(0.97, 1.0, eo(sg(t, pl[1], pl[1] + 0.18))) * lerp(1.0, 1.02, sg(t, pl[1], pl[1] + 2.5))); }
  for (const k in GL) GL[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    // una línea en dos tiempos: primero la mitad `a`, y al llegar el corte de la voz, la otra
    const etapas = (k, ti, per, o = {}, oa = o) => { if (t < ti - 0.04) return; const cs = CORTE[k], b = t >= ti + cs - 0.05; hablar(b ? GL[k] : GL[k + "a"], per, b ? 0.95 + 0.05 * bk(sg(t, ti + cs - 0.05, ti + cs + 0.12)) : ent(ti - 0.04), b ? o : oa); };
    const IZQ = { x: 300, y: 292 }, DER = { x: 780, y: 292 };
    if (pa === "P1") { if (t >= T.cuo - 0.04 && t < T.n10 - 0.07) ponerGlobo(GL.cuota, 570, 565, ent(T.cuo - 0.04), [800, 740], 2); if (t >= T.l2 - 0.04 && t < T.m3 - 0.08) hablar(GL.l2, leandro, ent(T.l2 - 0.04), IZQ); }
    if (pa === "P2") { if (t < T.p2 + 0.4) hablar(GL.mu1, mauro, 1, DER); else hablar(GL.mu2, mauro, ent(T.p2 + 0.4), { ...DER, x: 700, lado: 50 }); }
    if (pa === "P2b") hablar(GL.mu1, mauro, 1, DER); if (pa === "P2c") hablar(GL.mu3, mauro, 1, { ...DER, x: 880, lado: 95 });
    if (pa === "P3") { if (t >= T.l4 - 0.04) etapas("l4", T.l4, leandro, { x: 320, y: 535 }, { x: 320, y: 630 }); }
    if (pa === "P3m") hablar(GL.m5, mauro, ent(T.m5 - 0.04), { y: 400 }); if (pa === "P3l") hablar(GL.l6, leandro, ent(T.l6 - 0.04), { y: 350 });
    if (pa === "P3d" && t >= T.m7 - 0.04) hablar(GL.m7a, mauro, ent(T.m7 - 0.04), { y: 470 }); if (pa === "P3e") hablar(GL.m7, mauro, 0.95 + 0.05 * bk(sg(t, T.p3e, T.p3e + 0.15)), { y: 390 });
    if (pa === "P4") hablar(GL.g8, graciela, ent(T.g8 - 0.04), { x: 640, y: 440 });
    if (pa === "P4i" && t >= T.rot) ponerGlobo(GL.plata, 540, 1500, ent(T.rot), null, 2);
    if (pa === "P4m" && t >= T.m9 - 0.04) etapas("m9", T.m9, mauro, { y: 380 }, { y: 420 });
    if (pa === "Q1i") { if (t >= T.l10 - 0.04) { const b = t >= T.l10 + CORTE.l10 - 0.05; ponerGlobo(b ? GL.l10 : GL.l10a, 540, 268, b ? 0.95 + 0.05 * bk(sg(t, T.l10 + CORTE.l10 - 0.05, T.l10 + CORTE.l10 + 0.1)) : ent(T.l10 - 0.04), null, 2); } ponerGlobo(GL.aviso, 540, 1632, ent(T.q1i + 0.35), null, 2); }
    if (pa === "Q2i") { if (t >= T.g11 - 0.04) ponerGlobo(GL.g11a, 540, 268, ent(T.g11 - 0.04), null, 2); ponerGlobo(GL.recuerda, 540, 1632, ent(T.q2i + 0.35), null, 2); }
    if (pa === "Q2g") { if (t < T.pago13) hablar(GL.g11, graciela, ent(T.q2g + 0.0), { y: 420 }); else ponerGlobo(GL.pago13, 540, 1650, ent(T.pago13), null, 2); }
    if (pa === "Q4") {
      if (t >= T.l2b - 0.04 && t < T.m12 - 0.06) hablar(GL.l2, leandro, ent(T.l2b - 0.04), IZQ);
      else if (t >= T.m12 - 0.04) etapas("m12", T.m12, mauro, { ...DER, x: 800, lado: 90 }, { ...DER, x: 850, lado: 90 }); }
    if (pa === "Q5") hablar(GL.g8, graciela, ent(T.g8b - 0.04), { x: 640, y: 440 });
    if (pa === "Q5m") etapas("m15", T.m15, mauro, { y: 380 }, { y: 420 });
    if (pa === "Q5g" && t >= T.listo - 0.04) hablar(GL.listo, graciela, ent(T.listo - 0.04), { x: 850, y: 292, lado: 110 });
  }
  luces(ZONA(pa));
  renderer.render(scene, camera);
}
// la mano abierta: los dedos para arriba y la palma a la cámara
function manosAbiertas(t, pa) {
  for (const per of [leandro, mauro, graciela]) { if (!per.raiz.visible) continue;
    for (const b of per.brazos) { const ab = b.dedo.visible && b.dedo.scale.y > 0.3; b.dedo.visible = ab; for (const o of b.cerrada) o.visible = !ab; if (!ab) continue;
      b.dedo.scale.set(1, 1, 1); per.raiz.updateMatrixWorld(true);
      const w = b.mano.getWorldPosition(new THREE.Vector3()), z = camera.position.clone().sub(w).setY(0).normalize(), der = V3(0, 1, 0).cross(z);
      const inc = -b.s * 0.12 + 0.05 * Math.sin(t * 5), arr = V3(0, Math.cos(inc), 0).addScaledVector(der, Math.sin(inc)).normalize();
      const y = arr.clone().negate(), x = y.clone().cross(z).normalize(); z.copy(x.clone().cross(y)).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); b.mano.quaternion.copy(b.mano.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); b.mano.updateMatrixWorld(true); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const d = { plano: planoActual, avisos: [] }; for (const [n, p] of Object.entries({ leandro, mauro, graciela })) if (p.raiz.visible) { const q = enPantalla(p.cabeza.localToWorld(V3(0, 0.276, 0))), r = enPantalla(p.cabeza.localToWorld(V3(0, 0.576, 0))); d[n] = [...q.map(Math.round), Math.round(q[1] - r[1])]; } return d; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
