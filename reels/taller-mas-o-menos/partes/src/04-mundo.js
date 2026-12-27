// =====================================================================================================
// LO NUEVO DE taller-mas-o-menos
// =====================================================================================================
const ROJO = "#e07c70", VERDE = "#5ce611";
const S_AUTO = 1.22;
// ---- el hatchback de Walter, a la izquierda, con la trompa hacia los tres. cap: 1 = capó abierto, 0 = cerrado ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, limpia: true, vano: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
for (const x of [-0.4, 0.4]) { const q = caja(0.05, 0.02, 0.92, mat(0xd5d3c8, 0.5), x, 0.037, 0.5, 0.009); q.rotation.y = -x * 0.12; autoW.userData.capot.add(q); }
{ // la cara de adentro del capó (se ve abierto): gris con refuerzos
  const c = autoW.userData.capot, m = mat(0xb9bbb6, 0.7), n = mat(0x9da19e, 0.7); c.add(caja(1.3, 0.02, 0.92, m, 0, -0.045, 0.52, 0.01)); for (const x of [-0.4, 0, 0.4]) c.add(caja(0.07, 0.025, 0.8, n, x, -0.06, 0.52, 0.01)); c.add(caja(1.1, 0.025, 0.07, n, 0, -0.06, 0.2, 0.01)); c.add(caja(1.1, 0.025, 0.07, n, 0, -0.06, 0.84, 0.01)); sombras(c); }
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; autoW.add(s); }
const CARW = { x: -1.95, z: -4.1, giro: 1.2 };
function ponerAuto(on, abierto) { autoW.visible = on; if (!on) return; autoW.position.set(CARW.x, 0, CARW.z); autoW.rotation.set(0, CARW.giro, 0); autoW.userData.capot.rotation.x = abierto ? -1.02 : 0; autoW.userData.vano.visible = autoW.userData.varilla.visible = abierto; }
// ---- LA BOMBA DE AGUA (~15 cm): cuerpo gris con brida y agujeros, la polea dentada adelante (+z) y el rotor de paletas atrás ----
const BOMBA = new THREE.Group(); scene.add(BOMBA);
{
  const al = mat(0xb9bec6, 0.35, { metalness: 0.55 }), osc = mat(0x59616c, 0.4, { metalness: 0.5 }), cil = (r, h, m, z, s = 32) => { const c = mesh(new THREE.CylinderGeometry(r, r, h, s), m, 0, 0, z); c.rotation.x = Math.PI / 2; return c; };
  const sh = new THREE.Shape(); for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI * 2, r = 0.066 + 0.02 * Math.pow(Math.max(0, Math.cos(1.5 * (a - 0.5))), 6) + 0.02 * Math.pow(Math.abs(Math.cos(1.5 * (a - 0.5))), 10); i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const br = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 2 }), al, 0, 0, -0.024); BOMBA.add(br);
  for (let k = 0; k < 3; k++) { const a = 0.5 + (k * 2 * Math.PI) / 3; const t = cil(0.009, 0.004, M.navy, -0.005, 14); t.position.x = Math.cos(a) * 0.082; t.position.y = Math.sin(a) * 0.082; BOMBA.add(t); }
  BOMBA.add(cil(0.045, 0.04, al, 0.0)); BOMBA.add(cil(0.05, 0.034, osc, 0.04)); for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, d = caja(0.0085, 0.0085, 0.034, osc, Math.cos(a) * 0.052, Math.sin(a) * 0.052, 0.04, 0.002); d.rotation.z = a; BOMBA.add(d); }
  BOMBA.add(cil(0.058, 0.004, al, 0.021)); BOMBA.add(cil(0.022, 0.012, al, 0.058)); BOMBA.add(cil(0.009, 0.01, M.navy, 0.063, 6));
  const cn = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 18), al, -0.062, 0.05, -0.012); cn.rotation.z = 0.9; BOMBA.add(cn); BOMBA.add(cil(0.04, 0.02, al, -0.036)); BOMBA.add(cil(0.046, 0.004, osc, -0.048));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, p = caja(0.032, 0.005, 0.02, osc, Math.cos(a) * 0.026, Math.sin(a) * 0.026, -0.06, 0.002); p.rotation.z = a + 0.45; BOMBA.add(p); }
  sombras(BOMBA);
}
// ---- LA HOJA DE 2021, clavada en la pared, y la boleta de hoy que cae encima (P2i) ----
const hojaT = lienzo(1000, 1300, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#f0e2ae"); g.addColorStop(1, "#dcc88a"); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(120,90,40,0.4)"; x.lineWidth = 14; x.strokeRect(0, 0, w, h);
  x.strokeStyle = "rgba(92,60,30,0.38)"; x.lineWidth = 20; x.beginPath(); x.arc(835, 640, 105, 0.3, 6.1); x.stroke();
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#16243d"; x.font = F(900, 92); x.fillText("LISTA DE PRECIOS", w / 2, 175); x.font = F(900, 270); x.fillText("2021", w / 2, 375);
  x.fillStyle = "#16243d"; x.fillRect(60, 520, w - 120, 8); x.textAlign = "left"; x.font = F(800, 82); x.fillText("Kit de correa", 70, 620); x.font = F(900, 128); x.fillText("$ 5.600", 70, 745);
  x.fillStyle = "rgba(22,36,61,0.28)"; for (let i = 0; i < 4; i++) { x.fillRect(70, 885 + i * 100, 430 - (i % 2) * 90, 34); x.fillRect(720, 885 + i * 100, 200, 34); }
});
const HOJA = new THREE.Group(); scene.add(HOJA); { const p = plano(0.5, 0.65, hojaT, 0, 0, 0.004); HOJA.add(p); HOJA.add(caja(0.5, 0.65, 0.004, mat(0xd9c78e, 0.9), 0, 0, 0, 0.001)); HOJA.add(mesh(new THREE.SphereGeometry(0.016, 16, 12), M.red, 0, 0.295, 0.014)); }
const boletaT = lienzo(1000, 620, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 84); x.fillText("BOLETA DE HOY", 50, 80);
  x.fillStyle = "#0b1220"; x.font = F(800, 90); x.fillText("Kit de correa", 50, 260); x.font = F(900, 200); x.fillText("$ 7.200", 50, 440);
});
const BOLETA = new THREE.Group(); scene.add(BOLETA); { BOLETA.add(plano(0.5, 0.31, boletaT, 0, 0, 0.004, true)); BOLETA.add(caja(0.505, 0.315, 0.004, M.blanco, 0, 0, 0, 0.001)); sombras(BOLETA); }
// ---- el trapo de Óscar (de taller-el-rayon), ancho entre las dos manos ----
const trapoT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(58,63,74,0.55)"; for (const [cx, cy, r] of [[70, 80, 34], [170, 160, 26], [120, 200, 18]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.7, 0.5, 0, 7); x.fill(); } x.strokeStyle = "#3fa60a"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, w - 16); });
const TRAPO = new THREE.Group(); scene.add(TRAPO);
{ const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24, 10, 10), new THREE.MeshStandardMaterial({ map: trapoT, roughness: 0.95, side: THREE.DoubleSide })), pp = tp.geometry.attributes.position; for (let i = 0; i < pp.count; i++) { const X = pp.getX(i), Y = pp.getY(i); pp.setZ(i, Math.sin(X * 42) * 0.014 + Math.cos(Y * 24) * 0.012); pp.setY(i, Y - 0.05 * Math.cos(X * 13)); } tp.geometry.computeVertexNormals(); tp.position.y = -0.08; TRAPO.add(tp); sombras(TRAPO); }
// ---- el billete de $ 100 (genérico) ----
const BILLETE = crearBillete(0.44, 0.2, "100"); scene.add(BILLETE);
// ---- el celular de Walter en la mano (Q4), con el presupuesto aprobado ----
const CELMANO = new THREE.Group(); scene.add(CELMANO);
{ const t = lienzo(172, 340, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 60); x.fillStyle = "#5ce611"; rr(x, 14, 84, w - 28, 236, 24); tilde(x, w / 2, 202, 92, "#0b1220", 24); });
  CELMANO.add(caja(0.1, 0.19, 0.014, M.navy, 0, 0, 0, 0.014)); CELMANO.add(plano(0.086, 0.17, t, 0, 0, 0.0085, true)); }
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
// ---- la mano que AGARRA: la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
