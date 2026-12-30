// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
// la burbuja: (x, y) el centro; la cola va hasta cerca de la coronilla del que habla
function hablar(g, per, s, { x = null, dx = 0, y = null, orden = 1, aire = 70, min = 230, lado = 0 } = {}) {
  const [hx, hy] = coronillaPx(per), { H } = g.userData; const cy = y ?? Math.max(hy - aire - H / 2, H / 2 + min);
  ponerGlobo(g, x ?? hx + dx, cy, s, [hx + lado, Math.max(hy, cy + H / 2 + 30)], orden);
}
const camaraDe = (pl, t) => { const L = pl[2]; if (L.length === 1) return L[0].slice(1); let i = 0; while (i + 1 < L.length - 1 && L[i + 1][0] <= t) i++; const a = L[i], b = L[i + 1] || a, u = sg(t, a[0], b[0]), e = u * u * (3 - 2 * u); return a.slice(1, 8).map((v, j) => lerp(v, b[j + 1], e)); };   // con suavizado entre claves (catmull se pasaba de largo en los tramos quietos)
const INSERTO = { Q1i: 1, Q3: 1, Q4i: 1 };
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, B = barra(t, pa);
  for (const p of TODOS) p.agarre = null;
  nacho.poner(poseNacho(t, pa, B)); mauro.poner(poseMauro(t, pa, B));
  for (const p of TODOS) { p.raiz.visible = p.raiz.position.x < 400; if (p.raiz.visible) p.raiz.updateMatrixWorld(true); }
  let v = camaraDe(pl, t).slice();
  for (const [a, k] of [[T.pum, 1], [T.cae, 0.5]]) if (t >= a && t < a + 0.2) { const d = 0.02 * k * Math.cos((t - a) * 62) * (1 - (t - a) / 0.2); v[1] += d; v[4] += d; }   // la cámara tiembla con el ¡PUM!
  if (VER && VER.startsWith("cam:")) v = VER.slice(4).split(",").map(Number);
  if (window.__cam) v = window.__cam;
  ponerCam(v, VER || window.__cam ? 0 : pa === "Q4" ? 0 : t); camera.updateMatrixWorld(true);
  ponerObjetos(t, pa, B); manosAbiertas(t, pa);
  if (SUDOR.visible) for (const g of GOTAS_N) { const w = g.getWorldPosition(new THREE.Vector3()), c = nacho.cabeza.localToWorld(V3(0, 0.276, 0)); g.visible = w.clone().sub(c).normalize().dot(camera.position.clone().sub(c).normalize()) > 0.42; }
  for (const p of TODOS) if (p.raiz.visible && p.ojoLejano) p.ojoLejano(camera.position);
  dibujarInterfaz(t, pa); ponerMano(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && !!INSERTO[pa] && k === pa;
  if (INSERTO[pa] && !LIMPIO) { const I = INS[pa], kk = halfK(); I.g.position.set(0, 0, -1); I.g.scale.setScalar(kk * PXK * lerp(0.97, 1.0, eo(sg(t, pl[1], pl[1] + 0.18))) * lerp(1.0, 1.015, sg(t, pl[1], pl[1] + 2.4))); }
  for (const k in GL) GL[k].visible = false; TIL.forEach((g) => (g.visible = false));
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const dura = (k, a, b, per, o) => { if (t >= a - 0.04 && t < b) hablar(GL[k], per, ent(a - 0.04), o); };
    // una línea en dos tiempos: primero la mitad `a`, y al llegar el corte de la voz, la otra
    const etapas = (k, ti, hasta, per, o = {}, oa = o) => { if (t < ti - 0.04 || t >= hasta) return; const cs = CORTE[k], b = t >= ti + cs - 0.05; hablar(b ? GL[k] : GL[k + "a"], per, b ? 0.95 + 0.05 * bk(sg(t, ti + cs - 0.05, ti + cs + 0.12)) : ent(ti - 0.04), b ? o : oa); };
    const X = 1e9;
    if (pa === "P1" || pa === "Q4") { const q = pa === "Q4", ti = q ? T.n1c : T.n1; if (q) dura("n1a", ti, X, nacho, { x: 440, y: 468 }); else if (t < T.n1 + CORTE.n1 - 0.05) hablar(GL.n1a, nacho, 1, { x: 440, y: 468 }); else if (t < T.p1b) hablar(GL.n1, nacho, 0.95 + 0.05 * bk(sg(t, T.n1 + CORTE.n1 - 0.05, T.n1 + CORTE.n1 + 0.12)), { x: 450, y: 480 }); }
    if (pa === "P1b") { dura("m2", T.m2, T.n3 - 0.05, mauro, { x: 640, y: 350 }); dura("n3", T.n3, T.m4 - 0.05, nacho, { x: 400, y: 330 }); dura("m4", T.m4, X, mauro, { x: 760, y: 400 }); }
    if (pa === "P2") { dura("n5", T.n5, X, nacho, { x: 270, y: 330 }); dura("m6", T.m6, X, mauro, { x: 800, y: 330 }); }
    if (pa === "P3") { dura("m7", T.m7, T.n8 - 0.05, mauro, { x: 680, y: 330 }); dura("n8", T.n8, X, nacho, { x: 400, y: 330 }); }
    if (pa === "P3m") dura("m9", T.m9, X, mauro, { x: 540, y: 330 });
    if (pa === "P3f") dura("n10", T.n10, X, nacho, { x: 460, y: 470 });
    if (pa === "P4") dura("n11", T.n11, T.sale + 0.04, nacho, { x: 440, y: 410 });
    if (pa === "P4r" && t >= T.rot) ponerGlobo(GL.plata, 540, 300, ent(T.rot - 0.05), null, 2);
    if (pa === "P4u") dura("m12", T.m12, X, mauro, { x: 540, y: 350 });
    if (pa === "Q1") dura("n13a", T.n13, X, nacho, { x: 420, y: 480 });
    if (pa === "Q1b") { if (t < T.m14 - 0.05) hablar(GL.n13, nacho, 0.95 + 0.05 * bk(sg(t, T.q1b, T.q1b + 0.15)), { x: 340, y: 462 }); etapas("m14", T.m14, X, mauro, { x: 720, y: 440 }, { x: 760, y: 440 }); }
    if (pa === "Q1i") ponerGlobo(GL.celu, 540, 206, ent(T.q1i - 0.06), null, 2);
    if (pa === "Q3") ponerGlobo(GL.panel, 540, 212, ent(T.q3 - 0.06), null, 2);
    if (pa === "Q4i") ponerGlobo(GL.histo, 540, 206, ent(T.q4i - 0.06), null, 2);
    if (/^Q2/.test(pa)) { const n = pa === "Q2" ? 1 : pa === "Q2b" ? 2 : 3, ti = [T.q2, T.q2b, T.q2c]; for (let i = 0; i < n; i++) ponerGlobo(TIL[i], 550 + i * 178, 330, ent(ti[i] + 0.1), null, 1 + i); }
    if (pa === "Q4b") { dura("m7", T.m7b, T.n15 - 0.05, mauro, { x: 660, y: 330 }); dura("n15", T.n15, T.m16 - 0.05, nacho, { x: 400, y: 330 }); dura("m16", T.m16, X, mauro, { x: 780, y: 330 }); }
    if (pa === "Q4e") dura("n17", T.n17, X, nacho, { x: 500, y: 245 });
    if (pa === "Q5") { dura("n18", T.n18, T.m19 - 0.05, nacho, { x: 420, y: 330 }); dura("m19", T.m19, T.n20 - 0.05, mauro, { x: 640, y: 340 }); dura("n20", T.n20, T.p5 + 0.1, nacho, { x: 400, y: 340 }); dura("m21", T.m21, X, mauro, { x: 600, y: 320 }); }
  }
  renderer.render(scene, camera);
}
// la mano abierta: los dedos para arriba y la palma a la cámara
function manosAbiertas(t, pa) {
  for (const per of TODOS) { if (!per.raiz.visible) continue;
    for (const b of per.brazos) { const ab = b.dedo.visible && b.dedo.scale.y > 0.3; b.dedo.visible = ab; for (const o of b.cerrada) o.visible = !ab; if (!ab) continue;
      b.dedo.scale.set(1, 1, 1); per.raiz.updateMatrixWorld(true);
      const w = b.mano.getWorldPosition(new THREE.Vector3()), z = camera.position.clone().sub(w).setY(0).normalize(), der = V3(0, 1, 0).cross(z);
      const inc = -b.s * 0.12 + 0.05 * Math.sin(t * 5), arr = V3(0, Math.cos(inc), 0).addScaledVector(der, Math.sin(inc)).normalize();
      const y = arr.clone().negate(), x = y.clone().cross(z).normalize(); z.copy(x.clone().cross(y)).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); b.mano.quaternion.copy(b.mano.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); b.mano.updateMatrixWorld(true); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const d = { plano: planoActual, avisos: [] }; for (const [n, p] of Object.entries({ nacho, mauro })) if (p.raiz.visible) { const q = enPantalla(p.cabeza.localToWorld(V3(0, 0.276, 0))), r = enPantalla(p.cabeza.localToWorld(V3(0, 0.576, 0))); d[n] = [...q.map(Math.round), Math.round(q[1] - r[1])]; } return d; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
