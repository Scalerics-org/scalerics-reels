// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
// la burbuja: (x, y) el centro; la cola va hasta cerca de la coronilla del que habla
function hablar(g, per, s, { x = null, dx = 0, y = null, orden = 1, aire = 60, min = 230, lado = 0, baja = 0, menton = 0 } = {}) {
  if (menton) { const m = enPantalla(per.cabeza.localToWorld(V3(0, -0.06, 0.1))); ponerGlobo(g, x, y, s, m, orden); return; }
  const [hx, hy] = coronillaPx(per), { H } = g.userData, cy = y ?? Math.max(hy - aire - H / 2, H / 2 + min);
  ponerGlobo(g, x ?? hx + dx, cy, s, [hx + lado, Math.max(hy + baja, cy + H / 2 + 30)], orden);
}
const camaraDe = (pl, t) => (pl[2].length === 1 ? pl[2][0].slice(1) : pl[2].length > 2 ? (() => { const c = pl[2]; let i = 0; while (i + 2 < c.length && c[i + 1][0] <= t) i++; return L2(c[i].slice(1), c[i + 1].slice(1), eio(sg(t, c[i][0], c[i + 1][0]))); })() : L2(pl[2][0].slice(1), pl[2][1].slice(1), sg(t, pl[2][0][0], pl[2][1][0])));
hornear();
const RUBOR = []; mauroS.cabeza.traverse((o) => { if (o.isMesh && o.material.transparent && Math.abs(o.material.opacity - 0.55) < 0.01 && !RUBOR.includes(o.material)) RUBOR.push(o.material); });
const PIEL_M = mauroS.cabeza.children.map((o) => o.material).find((m) => m && m.color && m.color.getHex() === ELENCO.mauro.piel), PIEL_M0 = new THREE.Color(ELENCO.mauro.piel);
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, cartel = en(tIn, P1, P2);
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, inserto_ = INSERTO[pa];
  const u = subida(t, pa), sit = SENTADO(pa);
  for (const k in ACTORES) { const per = ACTORES[k], p = inserto_ || (LIMPIO && VER && k === "mauro") ? null : POSES[k](t, pa); if (p && LIMPIO && VER && (k === "nacho" || k === "sole")) { const g = mira(p.x, p.z, p.giro, SILLA, 0.5); Object.assign(p, mz(E_.poker, ojea(g, 0.1, 0))); }   // la portada: sin Mauro, y la cola mira a Leandro
     per.raiz.visible = !!p; if (!p) continue; if (per === sit && p.sentado === 1) p.piernasRectas = u; per.poner(p); per.raiz.updateMatrixWorld(true); }
  ponerRelleno(t, inserto_ ? "" : pa); ponerMaquina(u);
  let v = camaraDe(pl, t); if (VER && VER.startsWith("cam:")) v = VER.slice(4).split(",").map(Number); if (window.__cam) v = window.__cam;
  ponerCam(v, VER || window.__cam ? 0 : 0); camera.updateMatrixWorld(true); luces(enDos(pa));
  // colorado y con gotas: Mauro después de 58 minutos; Leandro, apenas
  { const c = pa === "Q4b" ? 1 : 0; for (const m of RUBOR) { m.color.set(0xb8644e).lerp(new THREE.Color(0xdc4a3a), c); m.opacity = lerp(0.55, 0.8, c); } if (PIEL_M) PIEL_M.color.copy(PIEL_M0).lerp(new THREE.Color(0xd06a50), 0.3 * c); SUDOR_M.visible = c > 0; SUDOR_L.visible = false; }
  manosAbiertas(t);
  for (const k in ACTORES) if (ACTORES[k].raiz.visible && ACTORES[k].ojoLejano) ACTORES[k].ojoLejano(camera.position);
  dibujarInterfaz(t, pa); ponerMano(t, LIMPIO ? "" : pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && inserto_ === k;
  if (inserto_ && !LIMPIO) { const I = INS[inserto_], a = pl[1]; I.g.position.set(0, 0, -1); I.g.scale.setScalar(halfK() * PXK * lerp(0.975, 1.0, eo(sg(t, a, a + 0.18))) * lerp(1.0, 1.015, sg(t, a, a + 2.5))); }
  for (const k in GL) GL[k].visible = false;
  if (!LIMPIO && !cartel) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti - 0.04 ? 0 : 0.88 + 0.12 * bk(sg(t, ti - 0.04, ti + 0.13)));
  const di = (g, ti, hasta, per, o) => { if (t >= ti - 0.04 && t < hasta) hablar(g, per, ent(ti), o); };
  if (pa === "P1") { if (t < T.l2 - 0.06) hablar(GL.g1, graciela, 1, { x: 720, y: 560 }); else di(GL.l2, T.l2, 99, leandro, { x: 330, y: 560 }); }
  if (pa === "P1b") { di(GL.n3, T.n3, T.s4 - 0.06, nacho, { x: 340, y: 400 }); di(GL.s4, T.s4, 99, sole, { x: 560, y: 400 }); }
  if (pa === "P2") { di(GL.n5, T.n5, T.m6 - 0.1, nacho, { x: 480, y: 420 }); di(GL.m6, T.m6, T.m7 - 0.06, mauro, { x: 700, y: 440 }); di(GL.m7, T.m7, 99, mauro, { x: 700, y: 420 }); }
  if (pa === "P2s" || pa === "P2g") { hablar(GL.hora, pa === "P2s" ? sole : graciela, 1, { x: 330, y: 250, baja: 20 }); hablar(GL.m6, mauro, ent((pa === "P2s" ? T.p2s : T.p2g) + 0.02), { x: 760, y: 505 }); }
  if (pa === "P3") { if (t < T.s9 - 0.06) hablar(GL.l2m, leandro, 1, { x: 520, y: 1225, menton: 1 }); di(GL.n8, T.n8, T.s9 - 0.06, nacho, { x: 400, y: 400 }); di(GL.s9, T.s9, T.gira, sole, { x: 560, y: 400 }); di(GL.m10, T.m10, 99, mauro, { x: 360, y: 420 }); }
  if (pa === "P4") { if (t >= T.rot && t < T.w11 - 0.045) ponerGlobo(GL.plata, 670, 530, ent(T.rot + 0.04), null, 2); di(GL.n5, T.w11, fin("w11") + 0.35, walter, { x: 560, y: 420 }); di(GL.m12, T.m12, 99, mauro, { x: 320, y: 440 }); }
  if (pa === "P4d") di(GL.m7, T.m7b, 99, mauro, { x: 400, y: 420 });
  if (pa === "Q1") { di(GL.n5, T.n5b, T.m13 - 0.06, nacho, { x: 480, y: 420 }); di(GL.m13, T.m13, 99, mauro, { x: 690, y: 420 }); }
  if (pa === "Q1j" && t >= T.n14 - 0.04) ponerGlobo(GL.n14, 540, 138, ent(T.n14), null, 2);
  if (pa === "Q2") { di(GL.g1, T.g1b, T.m15 - 0.06, graciela, { x: 700, y: 430 }); di(GL.m15, T.m15, 99, mauro, { x: 300, y: 420 }); }
  if (pa === "Q2b") { if (t < T.l2b - 0.06) hablar(GL.falta, sole, 1, { x: 690, y: 480 }); else if (t < T.rotv) di(GL.l2, T.l2b, 99, leandro, { x: 540, y: 520 }); else ponerGlobo(GL.ult, 540, 480, ent(T.rotv), null, 2); }
  if (pa === "Q4") di(GL.m16, T.m16, 99, mauroS, { x: 740, y: 520 });
  if (pa === "Q4b") { di(GL.g1, T.g1c, T.m17 - 0.06, graciela, { x: 800, y: 500 }); di(GL.l2, T.m17, T.n18 - 0.06, mauroS, { x: 470, y: 470 }); di(GL.n18, T.n18, T.m19 - 0.45, nacho, { x: 740, y: 440 }); di(GL.m19, T.m19, 99, mauroS, { x: 520, y: 400 }); }
}
// la mano abierta: los dedos para arriba y la palma a la cámara
function manosAbiertas(t) {
  for (const per of Object.values(ACTORES)) { if (!per.raiz.visible) continue;
    for (const b of per.brazos) { const ab = b.dedo.visible && b.dedo.scale.y > 0.3; b.dedo.visible = ab; for (const o of b.cerrada) o.visible = !ab; if (!ab) continue;
      b.dedo.scale.set(1, 1, 1); per.raiz.updateMatrixWorld(true);
      const w = b.mano.getWorldPosition(new THREE.Vector3()), z = camera.position.clone().sub(w).setY(0).normalize(), der = V3(0, 1, 0).cross(z), inc = -b.s * 0.12 + 0.05 * Math.sin(t * 5), arr = V3(0, Math.cos(inc), 0).addScaledVector(der, Math.sin(inc)).normalize();
      const y = arr.clone().negate(), x = y.clone().cross(z).normalize(); z.copy(x.clone().cross(y)).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); b.mano.quaternion.copy(b.mano.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); b.mano.updateMatrixWorld(true); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const d = { plano: planoActual }; for (const [n, p] of Object.entries(ACTORES)) if (p.raiz.visible) { const q = enPantalla(p.cabeza.localToWorld(V3(0, 0.276, 0))), r = enPantalla(p.cabeza.localToWorld(V3(0, 0.576, 0))); d[n] = [...q.map(Math.round), Math.round(q[1] - r[1])]; } return d; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
