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
  CARTEL.m.visible = !(LIMPIO && VER) && pa === "C";   // (r2) solo donde no hay chips ni rótulos: con ellos chocaba
   ponerRelleno(t, inserto_ ? "" : pa); ponerMaquina(u);
  let v = camaraDe(pl, t); if (VER && VER.startsWith("cam:")) v = VER.slice(4).split(",").map(Number); if (window.__cam) v = window.__cam;
  ponerCam(v, VER || window.__cam ? 0 : 0); camera.updateMatrixWorld(true); luces(enDos(pa));
  // colorado y con gotas: Mauro después de 58 minutos; Leandro, apenas
  { const c = pa === "Q4b" ? 1 : 0; for (const m of RUBOR) { m.color.set(0xb8644e).lerp(new THREE.Color(0xdc4a3a), c); m.opacity = lerp(0.55, 0.8, c); } if (PIEL_M) PIEL_M.color.copy(PIEL_M0).lerp(new THREE.Color(0xd06a50), 0.3 * c); SUDOR_M.visible = c > 0; if (c) gotear(t); SUDOR_L.visible = false; }
  manosAbiertas(t);
  for (const k in ACTORES) if (ACTORES[k].raiz.visible && ACTORES[k].ojoLejano) ACTORES[k].ojoLejano(camera.position);
  dibujarInterfaz(t, pa); ponerMano(t, LIMPIO ? "" : pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && inserto_ === k;
  if (inserto_ && !LIMPIO) { const I = INS[inserto_], a = pl[1]; I.g.position.set(0, 0, -1); I.g.scale.setScalar(halfK() * PXK * lerp(0.975, 1.0, eo(sg(t, a, a + 0.18))) * lerp(1.0, 1.015, sg(t, a, a + 2.5))); }
  for (const k in GL) GL[k].visible = false;
  if (!LIMPIO && !cartel) globos(t, pa);
  renderer.render(scene, camera);
}
// (r1) tres gotas asimétricas que bajan despacio
function gotear(t) { const G = [[-0.98, 0.3, 0.021, 0.0], [0.86, 0.02, 0.018, 0.9], [-0.66, -0.1, 0.016, 1.7]]; SUDOR_M.children.forEach((m, i) => { m.visible = i < 3; if (i > 2) return; const [a, e0, r, f] = G[i], q = ((t * 0.24 + f) % 1), el = e0 - 0.5 * q; m.position.set(Math.sin(a) * Math.cos(el) * 0.306, 0.276 + Math.sin(el) * 0.306, Math.cos(a) * Math.cos(el) * 0.306); const k = Math.min(1, q * 8, (1 - q) * 8); m.scale.set(r * 0.8 * k, r * 1.4 * k, r * 0.6 * k); }); }
function globos(t, pa) {
  const ent = (ti) => (t < ti - 0.04 ? 0 : 0.88 + 0.12 * bk(sg(t, ti - 0.04, ti + 0.13)));
  const di = (g, ti, hasta, per, o) => { if (t >= ti - 0.04 && t < hasta) hablar(g, per, ent(ti), o); };
  if (pa === "P1") { if (t < T.l2 - 0.06) hablar(GL.g1, graciela, 1, { x: 720, y: 560 }); else di(GL.l2, T.l2, 99, leandro, { x: 330, y: 560 }); }
  if (pa === "P1b") { di(GL.n3, T.n3, T.s4 - 0.06, nacho, { x: 370, y: 360 }); di(GL.s4, T.s4, 99, sole, { x: 560, y: 360 }); }
  if (pa === "P2") { di(GL.n5, T.n5, T.m6 - 0.1, nacho, { x: 480, y: 420 }); di(GL.m6, T.m6, T.m7 - 0.06, mauro, { x: 700, y: 440 }); di(GL.m7, T.m7, 99, mauro, { x: 700, y: 420 }); }
  if (pa === "P2s" || pa === "P2g") { hablar(GL.hora, pa === "P2s" ? sole : graciela, 1, { x: 330, y: 250, baja: 20 }); hablar(GL.m6, mauro, ent((pa === "P2s" ? T.p2s : T.p2g) + 0.02), { x: 760, y: 505 }); }
  if (pa === "P3") { if (t < T.n8 - 0.06) hablar(GL.l2m, leandro, 1, { x: 470, y: 1265, menton: 1 }); di(GL.n8, T.n8, T.s9 - 0.06, nacho, { x: 400, y: 378 }); di(GL.s9, T.s9, T.gira, sole, { x: 560, y: 378 }); di(GL.m10, T.m10, T.rot - 0.05, mauro, { x: 330, y: 378 }); if (t >= T.rot - 0.04) { const n = 1 + (t >= T.rotb) + (t >= T.rotc), a = [T.rot, T.rotb, T.rotc][n - 1]; ponerGlobo(GL["plata" + n], 540, 146 + [112, 190, 330][n - 1] / 2, n === 1 ? ent(T.rot) : 1 + 0.035 * bump(t, a + 0.05, 0.05, 0.12), null, 2); } }
  if (pa === "P4") { di(GL.n5, T.w11, fin("w11") + 0.35, walter, { x: 560, y: 420 }); di(GL.m12, T.m12, 99, mauro, { x: 320, y: 440 }); }
  if (pa === "P4d") di(GL.m7, T.m7b, 99, mauro, { x: 400, y: 420 });
  if (pa === "Q1") { di(GL.n5, T.n5b, T.m13 - 0.06, nacho, { x: 480, y: 420 }); di(GL.m13, T.m13, 99, mauro, { x: 690, y: 420 }); }
  if (pa === "Q1j" && t >= T.n14 - 0.04) ponerGlobo(GL.n14, 540, 134, ent(T.n14), null, 2);
  if (pa === "Q2") { di(GL.g1, T.g1b, T.m15 - 0.06, graciela, { x: 700, y: 430 }); di(GL.m15, T.m15, 99, mauro, { x: 300, y: 420 }); }
  if (pa === "Q2b") { hablar(GL.falta, sole, 1, { x: 800, y: 372, orden: 1 }); di(GL.l2, T.l2b, 99, leandro, { x: 440, y: 612, orden: 2 }); }
  if (pa === "Q2c" && t >= T.rotv - 0.04) ponerGlobo(GL.ult, 540, 420, ent(T.rotv), null, 2);
  if (pa === "Q4") di(GL.m16, T.m16, 99, mauroS, { x: 740, y: 520 });
  if (pa === "Q4b") { di(GL.g1, T.g1c, T.m17 - 0.06, graciela, { x: 800, y: 500 }); di(GL.l2, T.m17, T.n18 - 0.06, mauroS, { x: 430, y: 390, lado: 62 }); di(GL.n18, T.n18, T.m19 - 0.45, nacho, { x: 740, y: 350 }); di(GL.m19, T.m19, T.rep, mauroS, { x: 520, y: 330, lado: 62 }); }
}
// la mano abierta: los dedos para arriba y la palma a la cámara
function manosAbiertas(t) {
  for (const per of Object.values(ACTORES)) { if (!per.raiz.visible) continue;
    for (const b of per.brazos) { const ab = b.dedo.visible && b.dedo.scale.y > 0.3; b.dedo.visible = ab; for (const o of b.cerrada) o.visible = !ab; if (!ab) continue;
      b.dedo.scale.set(1, 1, 1); per.raiz.updateMatrixWorld(true);
      const w = b.mano.getWorldPosition(new THREE.Vector3()), z = camera.position.clone().sub(w).setY(0).normalize(), der = V3(0, 1, 0).cross(z), canto = (planoActual[0] === "P" && planoActual !== "P3" && planoActual !== "P1b" && (per === mauro)) ? b.s * 0.95 : 0; if (canto) { z.applyAxisAngle(V3(0, 1, 0), canto); der.copy(V3(0, 1, 0).cross(z)); } const inc = canto ? b.s * 0.12 : -b.s * 0.12 + 0.05 * Math.sin(t * 5), arr = V3(0, Math.cos(inc), 0).addScaledVector(der, Math.sin(inc)).normalize();
      if (planoActual === "Q2c") { arr.set(0.86, -0.1, -0.5).normalize(); z.set(0, 1, 0.25).addScaledVector(arr, -arr.dot(V3(0, 1, 0.25))).normalize(); }   // (r2) palma hacia arriba, apuntando al asiento
      const y = arr.clone().negate(), x = y.clone().cross(z).normalize(); z.copy(x.clone().cross(y)).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); b.mano.quaternion.copy(b.mano.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); b.mano.updateMatrixWorld(true); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const d = { plano: planoActual }; for (const [n, p] of Object.entries(ACTORES)) if (p.raiz.visible) { const q = enPantalla(p.cabeza.localToWorld(V3(0, 0.276, 0))), r = enPantalla(p.cabeza.localToWorld(V3(0, 0.576, 0))); d[n] = [...q.map(Math.round), Math.round(q[1] - r[1])]; } return d; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
