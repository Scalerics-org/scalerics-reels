// =====================================================================================================
// LO NUEVO DE taller-hoy-paso
// =====================================================================================================
const ROJO = "#e07c70", VERDE = "#5ce611";
const S_AUTO = 1.22;
// ---- los autos: el hatchback de Walter (el que se vuelve mueble) y el de Graciela ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, limpia: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const autoG = crearAuto(0xcbb78c, "SAF 2290", {}); autoG.scale.setScalar(S_AUTO); scene.add(autoG);
for (const a of [autoW, autoG]) for (const x of [-0.4, 0.4]) { const q = caja(0.05, 0.02, 0.92, a === autoW ? mat(0xd5d3c8, 0.5) : mat(0x9c8d70, 0.5), x, 0.037, 0.5, 0.009); q.rotation.y = -x * 0.12; a.userData.capot.add(q); }   // los pliegues del capó
for (const a of [autoW, autoG]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; a.add(s); a.userData.sombra = s; }
autoW.children.filter((o) => o.isMesh && Math.abs(o.position.y - 0.92) < 0.001 && o.position.z < -1).forEach((o) => (o.visible = false));   // (r3) el labio del portón de atrás flotaba al pasar de costado
// EL LUGAR: el auto en el piso del taller, de costado al portón, la trompa hacia la izquierda de la pantalla. AW(a, y, b): marco del
// auto en metros (a hacia el lado del conductor, que da a la cámara; b hacia la trompa)
const CARW = { x: 2.98, z: -2.2, giro: -1.3 };
const AWc = (c, a, y, b) => V3(c.x + a * Math.cos(c.giro) + b * Math.sin(c.giro), y, c.z - a * Math.sin(c.giro) + b * Math.cos(c.giro));
const AW = (a, y, b) => AWc(CARW, a, y, b);
// el lugar, pintado en el piso (se ve cuando queda vacío, Q4)
const LUGAR = new THREE.Group(); LUGAR.position.set(CARW.x, 0.008, CARW.z); LUGAR.rotation.y = CARW.giro; scene.add(LUGAR);
{ const f = (w, d, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: C.g })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); LUGAR.add(m); }; f(0.1, 4.2, -1.1, 0); f(0.1, 4.2, 1.1, 0); f(2.3, 0.1, 0, 2.1); f(2.3, 0.1, 0, -2.1); }
// el conductor de Q5: sin la butaca ni el vidrio de su ventanilla (abierta)
const Q5_FUERA = autoW.userData.cab.children.filter((o) => (o.material === ML.interior && o.position.z > 0) || (o.material === ML.vidrio && o.position.x > 0.5 && o.position.z > -0.1));
const Y_CAPO = 0.815 * S_AUTO;   // la chapa del capó
// ---- LO QUE SE VA JUNTANDO: MUEBLE cuelga del marco del auto ----
const MUEBLE = new THREE.Group(); MUEBLE.position.set(CARW.x, 0, CARW.z); MUEBLE.rotation.y = CARW.giro; scene.add(MUEBLE);
// el repasador a cuadros con el mate
const REPAS = new THREE.Group(); MUEBLE.add(REPAS);
{
  const t = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(63,166,10,0.55)"; for (let i = 0; i < 4; i++) { x.fillRect(i * 64 + 12, 0, 22, w); x.fillRect(0, i * 64 + 12, w, 22); } x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, w - 12); });
  const p = mesh(new RoundedBoxGeometry(0.46, 0.014, 0.36, 2, 0.006), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }), 0, 0.007, 0); REPAS.add(p);
  const m = crearMate(); m.scale.setScalar(1.45); m.position.set(0.02, 0.014, 0.0); REPAS.add(m); REPAS.userData.mate = m; sombras(REPAS);
}
const MATE_M = crearMate(); MATE_M.scale.setScalar(1.15); sombras(MATE_M); scene.add(MATE_M);   // el que tiene Óscar en la mano (P5)
// la campera de Maxi (verde de taller) colgada del espejo
const CAMP = crearCamperaColgada({ color: 0x3f7a2c, cuello: C.navy2, cierre: C.cr }); CAMP.scale.setScalar(1.05); MUEBLE.add(CAMP); sombras(CAMP);
// la planta en su cajón de madera: chica en noviembre, enorme en diciembre. Hojas acorazonadas con nervadura (semilla fija)
function crearPlanta(alto, n, ancho, hoja, sem) {
  const g = new THREE.Group(), mad = mat(0xb98d5e, 0.85), mad2 = mat(0x9c7442, 0.9), tierra = mat(0x4a3527, 1);
  for (let i = 0; i < 3; i++) { for (const s of [-1, 1]) { g.add(caja(0.46, 0.085, 0.022, i % 2 ? mad2 : mad, 0, 0.055 + i * 0.1, s * 0.17, 0.006)); g.add(caja(0.022, 0.085, 0.34, i % 2 ? mad : mad2, s * 0.22, 0.055 + i * 0.1, 0, 0.006)); } }
  g.add(caja(0.42, 0.02, 0.32, tierra, 0, 0.27, 0, 0.005)); g.add(caja(0.42, 0.02, 0.32, mad2, 0, 0.02, 0, 0.005));
  const v = [mat(0x3fa60a, 0.6), mat(0x2f7d10, 0.65), mat(0x57c61c, 0.6)], tallo = mat(0x4a7a2a, 0.7);
  for (const m of v) m.side = THREE.DoubleSide;
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.5, -0.28, 0.62, 0.35, 0, 1); sh.bezierCurveTo(-0.62, 0.35, -0.5, -0.28, 0, 0);
  const geo = new THREE.ShapeGeometry(sh, 10); { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i); p.setZ(i, 0.35 * Math.abs(X) - 0.32 * Y * Y); } geo.computeVertexNormals(); }
  semilla = sem;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + az() * 0.5, k = 0.35 + 0.65 * ((i + 0.5) / n), h = 0.27 + alto * k, r = ancho * (0.35 + 0.65 * az()) * (1.15 - 0.55 * k), x = Math.cos(a) * r, z = Math.sin(a) * r;
    const b = new THREE.QuadraticBezierCurve3(V3(Math.cos(a) * 0.05, 0.27, Math.sin(a) * 0.05), V3(x * 0.3, h * 0.95, z * 0.3), V3(x, h, z));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(b, 10, 0.009 + 0.004 * alto, 6), tallo));
    const l = new THREE.Mesh(geo, v[i % 3]); l.position.set(x, h, z); l.scale.setScalar(hoja * (0.75 + az() * 0.5)); l.rotation.set(1.05 + az() * 0.5, Math.PI / 2 - a, 0, "YXZ"); g.add(l);
  }
  sombras(g); fusionar(g); return g;
}
const PLANTA_1 = crearPlanta(0.42, 11, 0.24, 0.17, 31), PLANTA_2 = crearPlanta(1.35, 40, 0.62, 0.33, 77); MUEBLE.add(PLANTA_1, PLANTA_2);
// la telaraña: del espejo al marco del portón (se dibuja grande)
const TELA = crearTelarana(0.62, 0.0052, 5); MUEBLE.add(TELA);
const E_ESP = { a: -(1.5 / 2 + 0.04) * S_AUTO, y: 0.9 * S_AUTO, b: (3.05 / 2 - 1.07 - 0.03) * S_AUTO };   // el espejo del lado del portón (el otro, con a > 0)
{
  REPAS.position.set(-0.55, Y_CAPO, 0.98); REPAS.rotation.y = 1.45;
  CAMP.position.set(-E_ESP.a + 0.1, E_ESP.y + 0.05, E_ESP.b); CAMP.rotation.y = -CARW.giro;
  PLANTA_1.scale.setScalar(0.72); PLANTA_1.position.set(-0.45, Y_CAPO, 1.62); PLANTA_1.rotation.y = 0.3; PLANTA_2.scale.setScalar(0.85); PLANTA_2.position.set(-0.3, Y_CAPO, 1.5); PLANTA_2.rotation.y = 0.3;
  TELA.position.set(0.7 * S_AUTO, Y_CAPO + 0.005, 0.47 * S_AUTO); TELA.rotation.set(0, -Math.PI / 2, 0.3, 'YXZ');
}
// (r1) la lámpara y la cubierta colgadas de la viga: que se vea que es un taller
const COLG = new THREE.Group(); scene.add(COLG);
{ const c = crearCubierta(); c.rotation.set(Math.PI / 2, 0.0, 0.25); c.scale.setScalar(0.46); c.position.set(2.22, 2.66, -4.75); COLG.add(c); COLG.add(caja(0.012, 0.9, 0.012, M.acero, 2.22, 3.25, -4.75, 0.004)); COLG.add(caja(0.1, 0.05, 0.05, M.g, 2.22, 2.81, -4.7, 0.01)); sombras(COLG); }
// n = 0 nada · 1 el mate · 2 + campera y planta chica · 3 planta enorme y telaraña
function ponerMueble(n) { REPAS.position.set(n === 3 ? 0.35 : -0.55, Y_CAPO, n === 3 ? 1.12 : 0.98); MUEBLE.visible = n > 0; REPAS.visible = n >= 1; CAMP.visible = n >= 2; PLANTA_1.visible = n === 2; PLANTA_2.visible = TELA.visible = n >= 3; }
// ---- la llave del auto con su llavero verde y la etiqueta crema (P1: Óscar la tiene en alto) ----
const LLAVE_A = new THREE.Group(); scene.add(LLAVE_A);
{
  const aro = mesh(new THREE.TorusGeometry(0.026, 0.005, 8, 20), M.acero, 0, 0, 0); LLAVE_A.add(aro);
  LLAVE_A.add(caja(0.05, 0.075, 0.022, M.navy, -0.025, -0.062, 0, 0.01)); LLAVE_A.add(caja(0.02, 0.08, 0.008, mat(0xe4e8ee, 0.35, { emissive: 0x9aa4b0, emissiveIntensity: 0.35 }), -0.025, -0.135, 0, 0.002));
  LLAVE_A.add(caja(0.062, 0.1, 0.014, M.g, 0.036, -0.075, 0.004, 0.008)); LLAVE_A.add(caja(0.036, 0.012, 0.016, M.navy, 0.036, -0.06, 0.005, 0.002)); LLAVE_A.add(caja(0.036, 0.012, 0.016, M.navy, 0.036, -0.085, 0.005, 0.002));
  LLAVE_A.scale.setScalar(1.9); sombras(LLAVE_A);
}
// ---- la bolsa de pan de Walter (P2): papel kraft con dos flautas que asoman ----
const BOLSA = new THREE.Group(); scene.add(BOLSA);
{
  const k = mat(0xc49a63, 0.95), k2 = mat(0x9c7442, 0.95), pan = mat(0xd39a4f, 0.55), corte = mat(0xf0d29a, 0.7);
  BOLSA.add(caja(0.21, 0.3, 0.13, k, 0, 0.15, 0, 0.012)); BOLSA.add(caja(0.222, 0.035, 0.142, k2, 0, 0.292, 0, 0.008));
  for (const [x, z, r, h] of [[-0.05, 0.0, 0.1, 0.36], [0.045, 0.015, -0.13, 0.4], [0.0, -0.03, 0.02, 0.33]]) { const p = new THREE.Group(); p.position.set(x, 0.26, z); p.rotation.z = r; p.add(mesh(new THREE.CapsuleGeometry(0.036, h - 0.08, 6, 14), pan, 0, h * 0.3, 0)); for (let i = 0; i < 3; i++) { const c = caja(0.05, 0.012, 0.02, corte, 0, h * 0.2 + i * 0.07, 0.031, 0.004); c.rotation.z = 0.5; p.add(c); } BOLSA.add(p); }
  BOLSA.scale.setScalar(1.15); sombras(BOLSA);
}
// ---- el paraguas abierto (de inmobiliaria-reclamo), verde y crema para que se lea contra la calle; origen en el mango ----
const PARAG = new THREE.Group(); scene.add(PARAG);
{
  const gajos = lienzo(1024, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#efeee5" : "#3fa60a"; x.fillRect((i * w) / 8, 0, w / 8, h); x.fillStyle = "#16243d"; x.fillRect((i * w) / 8 - 3, 0, 6, h); } });
  const R = 0.56, TH = 1.15, SY = 0.8, T0 = 0.92 - R * SY;
  const tela = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 14, 0, Math.PI * 2, 0, TH), new THREE.MeshStandardMaterial({ map: gajos, roughness: 0.6, side: THREE.DoubleSide })); tela.scale.y = SY; tela.position.y = T0; PARAG.add(tela);
  { const rb = mesh(new THREE.TorusGeometry(R * Math.sin(TH), 0.012, 6, 48), M.navy2, 0, T0 + R * SY * Math.cos(TH), 0); rb.rotation.x = Math.PI / 2; PARAG.add(rb); }
  PARAG.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.98, 8), M.navy, 0, 0.47, 0)); { const j = mesh(new THREE.TorusGeometry(0.045, 0.014, 8, 20, Math.PI), M.navy, 0.045, -0.02, 0); j.rotation.z = Math.PI; PARAG.add(j); }
  sombras(PARAG);
}
// ---- la lluvia de noviembre: rayitas que caen afuera (función del tiempo, semilla fija) ----
const LLUVIA = (() => {
  const N = 340, g = new THREE.BoxGeometry(0.009, 0.24, 0.009), m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0xeef4fb, transparent: true, opacity: 0.7 }), N); semilla = 99; const p = []; for (let i = 0; i < N; i++) p.push([-1.5 + az() * 7.5, az() * 5, -5.7 - az() * 5, 0.85 + az() * 0.3]);
  m.frustumCulled = false; scene.add(m); const M4 = new THREE.Matrix4();
  m.userData.poner = (t) => { p.forEach(([x, y, z, v], i) => { M4.makeTranslation(x, ((((y - t * 7.5 * v) % 5) + 5) % 5), z); m.setMatrixAt(i, M4); }); m.instanceMatrix.needsUpdate = true; }; return m;
})();
// ---- el celular de Walter en la mano (Q1): vibra, él frena ----
const CELMANO = new THREE.Group(); scene.add(CELMANO);
{ CELMANO.add(caja(0.1, 0.19, 0.014, M.navy, 0, 0, 0, 0.014)); CELMANO.add(caja(0.086, 0.17, 0.004, new THREE.MeshBasicMaterial({ color: 0xefeee5 }), 0, 0, 0.008, 0.008)); CELMANO.add(caja(0.086, 0.04, 0.005, new THREE.MeshBasicMaterial({ color: 0x5ce611 }), 0, 0.06, 0.008, 0.004)); }
// ---- EL CARRITO DE HERRAMIENTAS (navy, bandeja crema, manijas verdes): el atril de la tablet va arriba. Frente a +z ----
const CAR_H = 0.84, CARRO = new THREE.Group(); scene.add(CARRO);
{
  const W = 0.7, D = 0.44;
  CARRO.add(caja(W, 0.05, D, M.cr2, 0, CAR_H - 0.025, 0, 0.015)); CARRO.add(caja(W + 0.03, 0.035, 0.02, M.navy, 0, CAR_H - 0.03, D / 2 + 0.005, 0.008));
  CARRO.add(caja(W - 0.05, 0.62, D - 0.05, M.navy3, 0, 0.48, 0, 0.02));
  for (let i = 0; i < 3; i++) { CARRO.add(caja(W - 0.12, 0.165, 0.02, M.edge, 0, 0.685 - i * 0.19, D / 2 - 0.018, 0.01)); CARRO.add(caja(0.26, 0.028, 0.03, M.g, 0, 0.72 - i * 0.19, D / 2 + 0.0, 0.008)); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.045, 20), M.goma, sx * (W / 2 - 0.09), 0.075, sz * (D / 2 - 0.08)); r.rotation.z = Math.PI / 2; CARRO.add(r); }
  sombras(CARRO);
}
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// ---- un brazo suelto (hombro, codo y muñeca donde se diga): para tocar la tablet POR DELANTE, que la cinemática del personaje no llega ----
function crearBrazoLibre(piel, manga, izq = false) {
  const g = new THREE.Group(), mg = mat(manga, 0.7), hueso = () => mesh(new THREE.CylinderGeometry(1, 1, 1, 18), mg), b = { g, a: hueso(), c: mesh(new THREE.SphereGeometry(0.058, 18, 14), mg), d: hueso(), h: mesh(new THREE.SphereGeometry(0.066, 18, 14), mg), puno: mesh(new THREE.TorusGeometry(0.05, 0.017, 10, 24), mg), mano: crearManoToque(piel, izq), izq };
  for (const o of [b.a, b.c, b.d, b.h, b.puno, b.mano]) g.add(o); scene.add(g); g.visible = false; return b;
}
const _Y = V3(0, 1, 0);
function ponerHueso(o, p, q, r) { const d = q.clone().sub(p), L = d.length(); o.position.copy(p).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(_Y, d.normalize()); o.scale.set(r, L, r); }
// S, E, W en el mundo; la mano apunta a `dir` con el dorso hacia `dorso`
function ponerBrazoLibre(b, S, E, W, dir, dorso, k = 1.15) {
  b.g.visible = true; b.h.position.copy(S); b.c.position.copy(E); ponerHueso(b.a, S, E, 0.056); ponerHueso(b.d, E, W, 0.05); b.puno.position.copy(W); b.puno.quaternion.setFromUnitVectors(V3(0, 0, 1), W.clone().sub(E).normalize());
  b.mano.position.copy(W); b.mano.scale.set((b.izq ? -1 : 1) * k, k, k); const y = dir.clone().normalize(), z = dorso.clone().addScaledVector(y, -dorso.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); b.mano.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// ---- (r2) la mano que AGARRA el termo (P3b): la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
