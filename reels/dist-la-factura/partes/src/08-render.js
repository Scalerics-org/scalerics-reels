// ================= RENDER =================
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60); scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[22, C.navy, 34], [8, C.cr, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
// la mano que toca la pantalla (capa 1, con su luz): la de Héctor, con su puño
const MANO_L = crearManoToque(PIEL.clara), PUNO = []; { const p = mat(PIEL.clara, 0.55); MANO_L.add(mesh(new THREE.CylinderGeometry(0.043, 0.047, 0.2, 20), p, 0, -0.09, -0.004)); for (const c of [HEC_CAMP]) { const q = new THREE.Group(), m = mat(c, 0.75); q.add(mesh(new THREE.CylinderGeometry(0.062, 0.078, 1.0, 24), m, 0, -0.66, -0.004)); const a = mesh(new THREE.TorusGeometry(0.056, 0.016, 10, 28), m, 0, -0.17, -0.004); a.rotation.x = Math.PI / 2; q.add(a); MANO_L.add(q); PUNO.push(q); } camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0x1f3254, cal: 0xdfe9f0 };
const SUELTOS = [AGARRE.r, PALS, PILA, HOJAS, ABIERTO, LONA, SOGA, NUDO, YERBA, CEL_O, CEL_H, CEL_A, TABLET, mate, PINZA, MANO_L];
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const cabW = (per, y = 0.27) => per.cabeza.localToWorld(V3(0, y, 0));
const enMundo = (per, x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);
// el mate: en la mano derecha (1) o en la izquierda (2); la bombilla siempre hacia la boca
function ponerMate(per, m) { mate.visible = true; const i = m === 2 ? 0 : 1; mate.position.copy(manoPos(per, i)).add(V3(i ? 0.07 : -0.07, -0.05, 0.035)); mate.rotation.set(0, i ? 0 : Math.PI, 0); }
// la tablet en la mano: apoyada en la palma, de cara al que la mira (y un poco a la cámara)
// (r1) el borde de la tablet queda EN la mano: agarre con el pulgar por delante del bisel
function ponerTablet(per, rot, cual, e = 1) {
  dibujarTab(); TABLET.visible = true; TABLET.scale.setScalar(e); TABLET.rotation.set(rot[0], rot[1], rot[2] ?? 0, "YXZ"); const g = AGARRE[cual], b = V3(0.135, -0.09, 0); TABLET.position.copy(manoPos(per, 0)).sub(b.clone().multiplyScalar(e).applyEuler(TABLET.rotation)); TABLET.updateMatrixWorld(true);
  g.visible = true; g.scale.setScalar(1.12 * e); g.position.copy(TABLET.localToWorld(b)); g.quaternion.copy(TABLET.quaternion); per.brazos[0].mano.visible = false;
}
const conCel = (per, pr, cel) => { const z = pr.orejaZ ?? 0.03; pr.manoD = alOido(per, cel, -1, 0.17, z); pr.codoD = [-1, -0.5, -0.1]; per.poner(pr); alOido(per, cel, -1, 0.17, z); };
function ponerYerba(per) { YERBA.visible = true; YERBA.scale.setScalar(1.15); const m = manoPos(per, 0), g = per.raiz.rotation.y; YERBA.rotation.set(-0.06, g * 0.5, 0.05); YERBA.position.copy(m).add(V3(-0.1, 0.05, 0.05)); YERBA.updateMatrixWorld(true); const a = AGARRE.r; a.visible = true; per.brazos[0].mano.visible = false; a.scale.setScalar(1.2); a.position.copy(YERBA.localToWorld(V3(0.098, -0.03, 0.03))); a.quaternion.copy(YERBA.quaternion); }
// ---- el depósito de Rubén (la mitad de abajo de las partidas) ----
function enDeposito(t, pa) {
  PALS.visible = true; const pr = ponerP(ruben, poseRuben(t, pa)), pn = ponerP(nico, poseNico(t, pa));
  if (pr.oreja) conCel(ruben, pr, CEL_O);
  if (pr.mate) ponerMate(ruben, pr.mate);
  if (pr.tablet) { ponerTablet(ruben, [-0.42, -0.12, 0.04], "r", 1.08); PILA.visible = CEL_A.visible = true; PILA.position.set(-0.56, 0, -1.25); CEL_A.scale.setScalar(2); CEL_A.position.set(-0.5, 1.2 + 0.2, -1.12); CEL_A.rotation.set(-0.16, 0.16, 0); }
  if (pn && pn.pinza > 0.25) { PINZA.visible = true; PINZA.scale.setScalar(1.75); PINZA.position.copy(manoPos(nico, 1)); nico.brazos[1].mano.visible = false; orientar(PINZA, V3(-0.12, 1, 0.05), V3(0.05, 0, 1)); }
}
// ---- la vereda del súper ----
// (r2) la soga baja POR AFUERA de la cabeza: a la altura de la cabeza ya está en la vertical de la mano, `sep` m hacia afuera del cuerpo
function tomarSoga(per, pr, sep) {
  const x = pr.x - sep, z = pr.z + 0.12, w = V3(x, pr.y + pr.sogaY, z); pr.manoD = aCuerpo(per, w); pr.codoD = [-1, -0.7, -0.1]; per.poner(pr); per.raiz.updateMatrixWorld(true); const m = manoPos(per, 1);
  ponerSoga([V3(CX - LW / 2 - 0.12, LY - 0.02, LZ + 0.06), V3(lerp(x, CX - LW / 2 - 0.12, 0.45), pr.y + 3.0, -0.75), V3(x, pr.y + 2.2, z), V3(x, pr.y + 1.75, z + 0.01), m.clone().add(V3(-0.005, 0.12, 0)), m.clone().add(V3(0, -0.1, 0.01)), V3(m.x - 0.01, Math.max(m.y - 0.62, pr.y + 0.12), m.z + 0.03)]);
}
const sacude = (t, t0) => (t < t0 ? 0 : 0.055 * Math.exp(-(t - t0) * 3.2));
function enVereda(t, pa) {
  for (const h of hojasSuper) { h.rotation.y = 0; h.scale.y = pa === "C" || pa === "P5" ? 0.35 : 1; }   // (r1) atrás de la lona, la puerta baja: su canto se colaba como una raya de 1 px
 
  const p2 = pa[0] === "Q" || pa === "C"; HOJAS.visible = pa === "P1" || pa === "P1b"; ABIERTO.visible = ["Q1", "Q2", "Q3"].includes(pa);
  if (pa === "P2") { const u = sg(t, T.cae, T.cae + 0.5); ponerLona("h", Math.pow(u, 1.7), t, sacude(t, T.cae + 0.5)); return; }
  if (["P3", "P4", "P4b", "P5"].includes(pa)) { const g = pa === "P3" ? Math.max(0, Math.sin(sg(t, T.golpe, T.golpe + 0.16) * Math.PI), Math.sin(sg(t, T.golpe + 0.2, T.golpe + 0.36) * Math.PI)) : 0; ponerLona(LIMPIO ? "p" : pa === "P5" ? "b" : "h", 1, t, sacude(t, T.cae + 0.5), g > 0 ? [0.12, 1.55, 0.09 * g] : null); }
  if (pa === "Q4") { const u = sg(t, T.tira, T.tira + 0.42); ponerLona("y", Math.pow(u, 1.7), t, sacude(t, T.tira + 0.42)); }
  lonaP.receiveShadow = pa !== "C"; FONDO_C.visible = pa === "C"; if (pa === "C") ponerLona("y", 1, t, 0);
  const pr = ponerP(ruben, PARTS[pa] ? null : poseRuben(t, pa)), pn = ponerP(nico, PARTS[pa] ? null : poseNico(t, pa)), ph = ponerP(hector, poseHector(t, pa));
  if (ph && ph.oreja) conCel(hector, ph, CEL_H);
  if (pr) { if (pr.oreja) conCel(ruben, pr, CEL_O); if (pr.mate) ponerMate(ruben, pr.mate); if (pr.yerba) ponerYerba(ruben); }
  if (pn && pn.soga === 1) tomarSoga(nico, pn, 0.42);
  if (pn && pn.soga === 2) { const m = manoPos(nico, 0); ponerSoga([V3(m.x - 0.62, 0.35, m.z - 0.1), V3(m.x - 0.4, 0.75, m.z - 0.05), m.clone().add(V3(-0.1, -0.04, 0)), m.clone().add(V3(0.1, 0.03, 0.01)), m.clone().add(V3(0.2, -0.02, 0.03))]); }
  if (ph && ph.soga) tomarSoga(hector, ph, 0.54);
}
const LUGAR = { cal: enVereda, dep: enDeposito };
const lugarDe = () => "cal";
function verLugar(l) { DEP.visible = l === "dep"; CAL.visible = l === "cal"; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of SUELTOS) o.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
// la mano en la pantalla: la yema en (px, py) de la pantalla; s = 0 afuera, 1 apoyada
function tocar(px, py, s, quien) { if (s < 0.01) return; const z = 0.8, k = halfK() * z, e = 1.0; MANO_L.visible = true; PUNO.forEach((p, i) => (p.visible = i === quien)); MANO_L.scale.setScalar(e); MANO_L.rotation.set(-0.25, 0, 0.5); const pt = MANO_L.userData.punta.clone().multiplyScalar(e).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const dedo = (t, tc, x, y, sale = 0.12) => { const s = eio(sg(t, tc - 0.34, tc - 0.04)) * (1 - eio(sg(t, tc + sale, tc + sale + 0.24))); if (s > 0.01 && t > tc - 0.36 && t < tc + sale + 0.28) tocar(x, y, s, 0); };
const puls = (t, tc) => pu(sg(t, tc - 0.01, tc + 0.3));
function pantallas(t, pa) {
  ponerPant(CELU, true);
  if (pa === "Q1c") { dibujarPortal(sg(t, T.toc1 + 0.08, T.toc1 + 0.46), sg(t, T.toc2 + 0.1, T.toc2 + 0.4), puls(t, T.toc1), puls(t, T.toc2), 1, sg(t, T.toc2 + 0.24, T.toc2 + 0.46)); dedo(t, T.toc1, 800, TAR[0].y + 170, 0.08); dedo(t, T.toc2, BOT_PDF[0] + 212, BOT_PDF[1] + 85, 0.04); }
  if (pa === "Q2t") { dibujarVisto(sg(t, T.q2t, T.q2t + 0.22), t < T.q2t + 0.15 ? 0 : t < T.q2t + 0.35 ? 1 : t < T.q2t + 0.55 ? 2 : 3); CELU.scale.multiplyScalar(1 + 0.02 * sg(t, T.q2t, T.q2h)); }
  if (pa === "Q3c") { dibujarPago(sg(t, T.toc3 + 0.06, T.toc3 + 0.42), Math.round(lerp(228, 84, eo(sg(t, T.sald, T.sald + 0.32)))), puls(t, T.toc3)); dedo(t, T.toc3, 700, 1196); }
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel", sp = q === "partida"; planoActual = pa; limpiar();
  camera.aspect = 1080 / 1920;
  if (cel || sp) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else ponerCam(pa === "P3" || pa === "Q4" ? lineal(q, t) : catmull(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const lugar = lugarDe(pa);
  if (sp) { const k = 0.05 * sg(t, T[pa.toLowerCase()], T[{ P1b: "p2", Q1: "q1c", Q2: "q2t", Q3: "q3c" }[pa]]); ponerCamX(camA, push(CAM_HA, k, 0)); ponerCamX(camB, push(CAM_RB, k, 0)); }
  if (!cel && !sp) LUGAR[lugar](t, pa);
  // ---- pantallas ----
  ponerPant(CELU, false); ponerPant(CELU2, false);
  if (cel) pantallas(t, pa);
  COSTURA.visible = sp; if (sp) pegar(COSTURA);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  camera.updateMatrixWorld(true);
  // ---- pasadas: la escena (capa 0; dos si está partida) y las tarjetas pegadas a la cámara (capa 1) ----
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true);
    ["cal", "dep"].forEach((lg, i) => { limpiar(); COSTURA.visible = true; const y = i ? 0 : 960; renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); LUGAR[lg](t, pa); verLugar(lg); const cam = i ? camB : camA; if (!LIMPIO) { PROY = [cam, i]; globos(t, pa, i); PROY = null; } pasada3D(cam); });
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else { if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa); if (!cel) { verLugar(lugar); pasada3D(camera); } }
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function globos(t, pa, mitad) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 70, dual = false, minY = 300, dx = 0, hasta = 99, maxY = 1860, ya = false, gl = k } = {}) => {
    if ((t < t0 - 0.04 && !ya) || t >= hasta) return; let g = GL[gl], e = ya && t < t0 + 0.2 ? 1 : ent(t0 - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  const suelta = (k, t0, cy, hasta = 99, cx = 540, obj = null) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), obj, 2); };
  const tras = (k, t0, x, y, cx, cy, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), [x, Math.max(y, cy + GL[k].userData.H / 2 + 90)], 2); };   // la burbuja del que está atrás de la lona: la cola entra en la lona
  if (pa === "P1") { const [mx, my] = aPx(bocaW(hector)); ponerGlobo(GL.h1, 262, 566, 1, [mx, my], 1); }
  if (pa === "P1b") { if (mitad === 0) { if (t < T.r2 + 0.1) habla("h1", hector, T.h1, { ya: true, minY: 208, sobre: 16, gl: "h1p" }); habla("h3", hector, T.h3, { minY: 208, sobre: 16 }); } else { habla("r2", ruben, T.r2, { hasta: T.h3 + 0.2, minY: 1000, sobre: 16 }); habla("r4", ruben, T.r4, { minY: 1000, sobre: 16, dual: true }); } }
  if (pa === "P3") { const [lx, ly] = enPantalla(V3(CX + 0.02, 1.0, LZ + 0.1)); tras("h1b", T.h1b, lx, ly, 558, 1130, T.r5 - 0.06); habla("r5", ruben, T.r5, { hasta: T.h6 - 0.1, sobre: 24 }); tras(t < T.h6 + CORTE.h6 ? "h6a" : "h6", T.h6, lx, ly, 562, 1085); }
  if (pa === "P4") habla("h7", hector, T.h7, { sobre: 70 });
  if (pa === "P4b") habla("h8", hector, T.h8, { sobre: 60 });
  if (pa === "P5") { habla("n10", nico, T.n10, { sobre: 60, minY: 215 }); rot("plata", T.p5, 1400); }
  if (pa === "Q1") { if (mitad === 0) habla("h1", hector, T.h1c, { minY: 208, sobre: 16, gl: "h1p" }); else habla("r9", ruben, T.r9, { minY: 1000, sobre: 16, dual: true }); }
  if (pa === "Q1c" && t >= T.h12 - 0.04) { PISO_G = 1760; suelta("h12", T.h12, 1650, T.toc2 - 0.3); PISO_G = 1650; }
  if (pa === "Q2" && mitad === 0) habla("h13", hector, T.h13, { minY: 208, sobre: 16 });
  if (pa === "Q2t") { PISO_G = 1668; suelta("r14", T.r14, 1640); PISO_G = 1650; }
  if (pa === "Q2h") habla("h15", hector, T.h15, { sobre: 60 });
  if (pa === "Q3") { if (mitad === 0) habla("h16", hector, T.h16, { minY: 208, sobre: 16, hasta: T.r17 + 99 }); else habla("r17", ruben, T.r17, { minY: 1000, sobre: 16 }); }
  if (pa === "Q4") { habla("r18", ruben, T.r18, { hasta: T.tira - 0.05, sobre: 60 }); const [lx, ly] = enPantalla(V3(RUBQ.x, 1.6, LZ + 0.1)); tras("r19", T.r19, lx, ly, 640, 1100); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
