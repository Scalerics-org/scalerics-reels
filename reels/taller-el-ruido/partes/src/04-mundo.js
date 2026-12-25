// =====================================================================================================
// LO NUEVO DE taller-el-ruido
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.22;
// ---- los autos: el hatchback de Walter (vano motor y capó que abre) y el de Sergio (celeste grisáceo, va al elevador) ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, vano: true, limpia: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const autoS = crearAuto(0x6f8fbe, "SAF 7713", {}); autoS.scale.setScalar(S_AUTO); scene.add(autoS);
autoW.userData.capot.add(caja(1.36, 0.02, 0.98, M.navy2, 0, -0.045, 0.52, 0.01));
for (const x of [-0.42, 0, 0.42]) autoW.userData.capot.add(caja(0.06, 0.025, 0.86, M.navy3, x, -0.055, 0.52, 0.01));
{ const v = new THREE.MeshStandardMaterial({ color: 0x9db4d6, roughness: 0.2, transparent: true, opacity: 0.22, depthWrite: false }); autoW.userData.para.material = v; autoS.userData.para.material = v; }
for (const a of [autoW, autoS]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; a.add(s); a.userData.sombra = s; }
// dónde está el auto de Walter en cada lugar: x, z, giro (la trompa hacia +z cuando giro = 0)
const CARW = { x: -0.06, z: -1.95, giro: -0.1 };
const LA = autoW.userData.L, WAU = autoW.userData.W;
// AW(a, y, b): en el marco del auto en el taller; a metros hacia el lado del conductor, b hacia la trompa
const AWc = (c, a, y, b) => V3(c.x + a * Math.cos(c.giro) + b * Math.sin(c.giro), y, c.z - a * Math.sin(c.giro) + b * Math.cos(c.giro));
const AW = (a, y, b) => AWc(CARW, a, y, b);
const H_ELEV = 1.42;
// ---- EL TERMO: acero mate, banda verde, tapa-vaso y pico navy. Eje +y, origen en el centro del cuerpo. Radio 0,06 y largo 0,42 (x 1) ----
const TR = 0.062, TL = 0.42;
function crearTermoAcero() {
  const g = new THREE.Group(), ac = new THREE.MeshStandardMaterial({ color: 0xb9c0c9, roughness: 0.32, metalness: 0.45 }), nv = mat(0x16243d, 0.45), nv2 = mat(0x2c4268, 0.45);
  const cil = (r1, r2, h, y, m) => { const o = mesh(new THREE.CylinderGeometry(r1, r2, h, 36), m, 0, y, 0); g.add(o); return o; };
  cil(TR, TR, 0.27, -0.045, ac); cil(TR * 1.04, TR * 1.04, 0.035, -0.187, nv);                     // cuerpo y base
  cil(TR * 1.025, TR * 1.025, 0.05, 0.03, M.g);                                                   // la banda verde
  cil(TR * 0.78, TR, 0.03, 0.105, ac);                                                             // hombro
  cil(TR * 0.8, TR * 0.8, 0.075, 0.155, nv); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.add(caja(0.007, 0.06, 0.007, nv2, Math.cos(a) * TR * 0.8, 0.155, Math.sin(a) * TR * 0.8, 0.002)); }   // la tapa con sus estrías
  cil(TR * 0.5, TR * 0.62, 0.022, 0.203, nv2);                                                     // el botón del cebador
  { const p = mesh(new THREE.CylinderGeometry(0.0105, 0.015, 0.07, 14), nv2, 0, 0.2, TR * 0.95); p.rotation.x = 0.95; g.add(p); }   // el pico
  { const a = mesh(new THREE.TorusGeometry(0.062, 0.0105, 10, 22, Math.PI), nv, 0, -0.03, -TR * 0.92); a.rotation.set(0, Math.PI / 2, 0); a.rotation.z = Math.PI / 2; a.name = "asa"; a.scale.set(1.35, 0.9, 1); g.add(a); g.userData.asa = a; }   // el asa (atrás)
  // el disco de la base (se ve cuando está acostado)
  { const d = mesh(new THREE.CylinderGeometry(TR * 0.7, TR * 0.7, 0.004, 28), nv2, 0, -0.206, 0); g.add(d); }
  return sombras(g);
}
const TERMO = crearTermoAcero(); scene.add(TERMO);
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
// ---- LA LINTERNA de Óscar (Q4o): cuerpo navy con aro verde. Eje +y (la luz hacia +y) ----
const LINTERNA = new THREE.Group(); scene.add(LINTERNA);
{ LINTERNA.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.16, 20), M.navy, 0, 0, 0)); LINTERNA.add(mesh(new THREE.CylinderGeometry(0.042, 0.028, 0.05, 24), M.navy3, 0, 0.1, 0)); LINTERNA.add(mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.014, 24), M.g, 0, 0.128, 0)); LINTERNA.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.004, 24), new THREE.MeshBasicMaterial({ color: 0xfff6d8 }), 0, 0.136, 0)); sombras(LINTERNA); }
// ---- el fondo del taller (z = 8,8; se ve en algún contraplano) ----
{
  const g = new THREE.Group(); SET.add(g);
  g.add(caja(1.5, 1.9, 0.5, M.navy3, -1.2, 0.95, 8.5, 0.03)); for (const s of [-1, 1]) { g.add(caja(0.7, 1.74, 0.03, M.edge, -1.2 + s * 0.36, 0.95, 8.24, 0.02)); g.add(caja(0.03, 0.2, 0.04, M.g, -1.2 + s * 0.06, 1.0, 8.22, 0.008)); }
}
// la fachada que corre por las ventanillas (cabina y asiento): cielo, casas de colores de marca, vereda. Se desplaza con offset.x
function crearCalleT() {
  const t = lienzo(2048, 512, (x, w, h) => {
    x.fillStyle = "#a9c3dc"; x.fillRect(0, 0, w, h);
    const cs = ["#efeee5", "#4a658f", "#d9d7c9", "#7f9cc4", "#efeee5", "#3b5580", "#cfd8d0", "#5b78a6"]; let X = 0, i = 0;
    for (const W of [280, 220, 300, 240, 260, 230, 290, 228]) {
      const H = [300, 360, 260, 330, 290, 380, 270, 340][i]; x.fillStyle = cs[i]; x.fillRect(X, h - 70 - H, W, H); x.fillStyle = "#1f3254"; x.fillRect(X, h - 70 - H, W, 14);
      const osc = [1, 3, 5, 7].includes(i); for (let k = 0; k < 2; k++) { x.fillStyle = osc ? "#dfe8ef" : "#24365a"; x.fillRect(X + 34 + k * (W / 2 - 10), h - 70 - H + 56, W / 2 - 60, 92); }
      if (i % 3 === 0) { x.fillStyle = "#3fa60a"; x.fillRect(X + 16, h - 190, W - 32, 26); } x.fillStyle = "#16243d"; x.fillRect(X + W / 2 - 34, h - 164, 68, 94); X += W; i++;
    }
    x.fillStyle = "#3fa60a"; for (const a of [250, 820, 1420, 1900]) { x.beginPath(); x.arc(a, h - 200, 62, 0, 7); x.fill(); x.fillStyle = "#6b4a32"; x.fillRect(a - 8, h - 150, 16, 90); x.fillStyle = "#3fa60a"; }
    x.fillStyle = "#c9c6b8"; x.fillRect(0, h - 70, w, 34); x.fillStyle = "#50545c"; x.fillRect(0, h - 36, w, 36);
  });
  t.wrapS = THREE.RepeatWrapping; return t;
}
const calleT = crearCalleT(), calleT2 = calleT.clone(); calleT2.needsUpdate = true;
const planoCalle = (w, h, tex) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex })); return m; };
// ---- LA CABINA DE FRENTE (P2, P3w, Q1): set aparte en x = 60. Se mira hacia -z desde el capó, sin parabrisas. El que maneja va en +x (a la
// derecha de la pantalla). Piso de asientos en y = 0,42 ----
const CX = 60, CAB = new THREE.Group(); CAB.position.x = CX; scene.add(CAB);
const VERDE_B = mat(0x4b8f3a, 0.8), VERDE_O = mat(0x3c7530, 0.85), INT = mat(0x24375c, 0.9), INT2 = mat(0x1a2947, 0.9), CHAPA = mat(0xf3f2ec, 0.45);
let VOLANTE; const CAB_AT = {};
{
  const A = 1.14, YT = 2.12;   // medio ancho y alto del techo (generoso: entran tres cabezas)
  for (const sx of [-1, 1]) {
    CAB.add(caja(0.1, 0.72, 2.7, INT, sx * A, 0.5, -0.5, 0.03)); CAB.add(caja(0.05, 0.06, 2.6, M.navy3, sx * (A - 0.06), 0.88, -0.5, 0.02));
    CAB.add(caja(0.11, 1.28, 0.1, CHAPA, sx * A, 1.5, 0.78, 0.03)); CAB.add(caja(0.09, 1.28, 0.14, INT2, sx * A, 1.5, -0.72, 0.03)); CAB.add(caja(0.09, 1.28, 0.16, INT2, sx * A, 1.5, -1.8, 0.03));
    CAB.add(caja(0.16, 0.12, 0.26, CHAPA, sx * (A + 0.2), 1.0, 0.95, 0.05)); CAB.add(caja(0.12, 0.08, 0.02, M.navy3, sx * (A + 0.2), 1.0, 0.815, 0.02));   // espejos
  }
  CAB.add(caja(2 * A + 0.12, 0.14, 2.75, CHAPA, 0, YT + 0.1, -0.5, 0.06)); CAB.add(caja(2 * A - 0.04, 0.05, 2.6, INT2, 0, YT, -0.5, 0.02));
  CAB.add(caja(2 * A + 0.02, 0.12, 0.12, CHAPA, 0, YT + 0.03, 0.8, 0.04));
  for (const sx of [-1, 1]) CAB.add(caja(0.62, 0.15, 0.03, INT, sx * 0.56, YT - 0.09, 0.72, 0.02));   // parasoles
  { const e = caja(0.34, 0.1, 0.03, M.navy, 0, YT - 0.14, 0.76, 0.03); CAB.add(e); CAB.add(caja(0.03, 0.08, 0.03, M.navy, 0, YT - 0.06, 0.76, 0.01)); }
  CAB.add(caja(2 * A - 0.1, 0.5, 0.1, INT, 0, 0.6, -1.78, 0.03));   // la bandeja de atrás
  CAB.add(caja(2 * A, 0.04, 2.6, INT2, 0, 0.1, -0.5, 0.01));
  // las butacas de adelante y el asiento de atrás, verde apagado
  for (const sx of [-1, 1]) { CAB.add(caja(0.56, 0.16, 0.56, VERDE_B, sx * 0.54, 0.4, 0.0, 0.06)); const r = caja(0.56, 0.86, 0.16, VERDE_B, sx * 0.54, 0.86, -0.36, 0.07); r.rotation.x = -0.1; CAB.add(r); const r2 = caja(0.4, 0.66, 0.02, VERDE_O, sx * 0.54, 0.86, -0.275, 0.03); r2.rotation.x = -0.1; CAB.add(r2); }
  CAB.add(caja(1.9, 0.18, 0.5, VERDE_B, 0, 0.42, -1.2, 0.06)); CAB.add(caja(1.9, 0.7, 0.16, VERDE_B, 0, 0.82, -1.52, 0.07));
  // tablero, volante, consola (tapa las piernas de Maxi)
  CAB.add(caja(0.34, 0.62, 1.0, INT2, 0, 0.42, -0.1, 0.06)); CAB.add(caja(0.2, 0.05, 0.3, M.navy, 0, 0.74, 0.1, 0.02)); CAB.add(caja(0.05, 0.05, 0.14, M.g, 0, 0.78, 0.22, 0.02));
  CAB.add(caja(2 * A, 0.3, 0.34, M.navy3, 0, 0.62, 0.86, 0.08)); CAB.add(caja(2 * A - 0.1, 0.05, 0.3, INT2, 0, 0.785, 0.84, 0.02)); CAB.add(caja(0.42, 0.13, 0.2, M.navy, 0.54, 0.83, 0.82, 0.05));
  VOLANTE = new THREE.Group(); VOLANTE.position.set(0.5, 0.94, 0.46); VOLANTE.rotation.x = -0.42; CAB.add(VOLANTE);
  VOLANTE.add(mesh(new THREE.TorusGeometry(0.2, 0.024, 12, 36), M.navy, 0, 0, 0)); VOLANTE.add(caja(0.36, 0.05, 0.03, M.navy, 0, 0, 0, 0.012)); VOLANTE.add(caja(0.05, 0.19, 0.03, M.navy, 0, -0.09, 0, 0.012)); VOLANTE.add(mesh(new THREE.SphereGeometry(0.05, 16, 12).scale(1, 1, 0.5), M.navy3, 0, 0, 0));
  // el capó blanco abajo, con los limpiaparabrisas
  { const c = caja(2 * A + 0.26, 0.3, 1.5, CHAPA, 0, 0.42, 1.72, 0.1); c.rotation.x = 0.05; CAB.add(c); CAB.add(caja(2 * A + 0.02, 0.05, 0.12, M.navy, 0, 0.6, 1.0, 0.02)); }
  for (const x of [-0.75, 0.25]) { const l = caja(0.8, 0.025, 0.03, M.navy, x + 0.2, 0.655, 1.02, 0.008); l.rotation.z = 0.03; CAB.add(l); }
  // la calle: atrás (se achica) y a los costados (corre)
  const at = planoCalle(5.2, 2.6, calleT); at.position.set(0, 1.45, -3.6); CAB.add(at); CAB_AT.at = at;
  for (const sx of [-1, 1]) { const p = planoCalle(14, 3.5, calleT2); p.position.set(sx * 3.4, 1.35, -2.5); p.rotation.y = -sx * 1.05; CAB.add(p); }
  { const ci = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), new THREE.MeshBasicMaterial({ color: 0xa9c3dc })); ci.position.set(0, 4, -7); CAB.add(ci); const pi = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), new THREE.MeshBasicMaterial({ color: 0x50545c })); pi.rotation.x = -Math.PI / 2; pi.position.y = -0.4; CAB.add(pi); }
  CAB.traverse((o) => { if (o.isMesh && !(o.material instanceof THREE.MeshBasicMaterial)) { o.castShadow = true; o.receiveShadow = true; } });
}
// ---- EL ASIENTO DE ATRÁS (P3b, P3i, el visor de Q1, el video de Q3, el cinturón de Q5): set aparte en x = 80. Se mira hacia -z desde entre las
// butacas; la puerta (navy) a la derecha en x = XP ----
const AX = 80, ASI = new THREE.Group(); ASI.position.x = AX; scene.add(ASI);
const YS = 0.46, XP = 0.66, K_TER = 1.42, RTER = TR * K_TER;   // alto del asiento, la cara de la puerta, escala y radio del termo acá
const PUERTA_A = new THREE.Group(); let CINTO;
{
  ASI.add(caja(2.2, 0.26, 0.72, VERDE_B, -0.42, YS - 0.13, 0.0, 0.07));                                       // la banqueta
  for (const x of [-0.98, -0.42, 0.14]) ASI.add(caja(0.02, 0.008, 0.62, VERDE_O, x, YS + 0.001, 0.0, 0.003));   // costuras
  { const r = caja(2.2, 0.82, 0.18, VERDE_B, -0.42, YS + 0.4, -0.42, 0.08); r.rotation.x = -0.14; ASI.add(r); for (const x of [-0.98, -0.42, 0.14]) { const c = caja(0.02, 0.66, 0.012, VERDE_O, x, YS + 0.42, -0.328, 0.004); c.rotation.x = -0.14; ASI.add(c); } }
  ASI.add(caja(2.3, 0.3, 0.12, VERDE_O, -0.4, YS + 0.02, -0.42, 0.02));   // sin luz entre el asiento y el respaldo
  for (const x of [-0.7, 0.2]) ASI.add(caja(0.34, 0.2, 0.14, VERDE_B, x, YS + 0.94, -0.52, 0.06));              // apoyacabezas
  ASI.add(caja(2.6, 0.05, 1.6, INT2, -0.3, 0.05, 0.5, 0.01)); ASI.add(caja(2.2, 0.2, 0.1, VERDE_O, -0.42, 0.24, 0.32, 0.03));
  // la puerta, a la derecha: tapizado navy con apoyabrazos, manija verde y parlante
  PUERTA_A.position.set(XP, 0, 0); ASI.add(PUERTA_A);
  PUERTA_A.add(caja(0.12, 0.98, 1.7, M.navy2, 0.06, 0.52, 0.2, 0.03)); PUERTA_A.add(caja(0.03, 0.36, 1.3, mat(0x6f86ad, 0.85), -0.008, 0.62, 0.2, 0.03));
  PUERTA_A.add(caja(0.07, 0.07, 0.5, M.navy, -0.02, 0.84, 0.28, 0.025)); PUERTA_A.add(caja(0.03, 0.05, 0.17, M.g, -0.022, 0.93, 0.12, 0.012));
  { const p = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 28), M.navy, -0.012, 0.3, 0.55); p.rotation.z = Math.PI / 2; PUERTA_A.add(p); }
  for (const z of [-0.62, 1.0]) ASI.add(caja(0.1, 0.9, 0.12, INT2, XP + 0.06, 1.42, z, 0.03));
  ASI.add(caja(0.12, 0.1, 1.8, INT2, XP + 0.05, 1.86, 0.2, 0.03)); ASI.add(caja(2.6, 0.05, 1.8, INT2, -0.35, 1.92, 0.2, 0.02));
  // la bandeja y la luneta de atrás
  ASI.add(caja(2.5, 0.07, 0.36, INT, -0.35, 1.02, -0.72, 0.03)); for (const x of [-1.5, 0.62]) ASI.add(caja(0.12, 0.9, 0.12, INT2, x, 1.44, -0.86, 0.03));
  const at = planoCalle(6.4, 2.2, calleT); at.position.set(-0.3, 1.5, -2.6); ASI.add(at);
  const la = planoCalle(7, 2.4, calleT2); la.position.set(XP + 1.5, 1.35, -0.6); la.rotation.y = -Math.PI / 2 + 0.25; ASI.add(la);
  { const ci = new THREE.Mesh(new THREE.PlaneGeometry(24, 10), new THREE.MeshBasicMaterial({ color: 0xa9c3dc })); ci.position.set(0, 3, -4.5); ASI.add(ci); }
  ASI.traverse((o) => { if (o.isMesh && !(o.material instanceof THREE.MeshBasicMaterial)) { o.castShadow = true; o.receiveShadow = true; } });
  // EL CINTURÓN de Q5: la cinta de falda y la cruzada sobre el termo parado, con la hebilla verde (se ajusta con u)
  CINTO = new THREE.Group(); ASI.add(CINTO);
}
// ---- LA ESQUINA (P3c, Q5c): set aparte en x = 110. El auto viene hacia la cámara y dobla a su derecha (a la izquierda de la pantalla) ----
const EX = 110, ESQ = new THREE.Group(); ESQ.position.x = EX; scene.add(ESQ);
{
  const pl = (w, d, x, z, m, y = 0) => { const p = mesh(new THREE.PlaneGeometry(w, d), m, x, y, z); p.rotation.x = -Math.PI / 2; p.castShadow = false; ESQ.add(p); };
  pl(60, 60, 0, 0, M.asfalto);
  const veredaM = mat(0xd9d7c9, 0.9), cuadra = (x, z, w, d) => { ESQ.add(caja(w, 0.14, d, veredaM, x, 0.07, z, 0.05)); };
  // dos calles que se cruzan: la que viene (ancho 5, eje x = 0) y la que cruza (ancho 5, eje z = 1,2)
  cuadra(-12.6, -11.4, 20, 20); cuadra(12.6, -11.4, 20, 20); cuadra(-12.6, 13.8, 20, 20); cuadra(12.6, 13.8, 20, 20);
  for (let i = 0; i < 6; i++) { pl(0.12, 1.1, 0, -3.4 - i * 2.4, M.cr, 0.004); pl(1.1, 0.12, -4.4 - i * 2.4, 1.2, M.cr, 0.004); pl(1.1, 0.12, 4.4 + i * 2.4, 1.2, M.cr, 0.004); }
  for (let i = 0; i < 6; i++) pl(0.42, 1.2, -2.0 + i * 0.8, -2.1, M.cr, 0.005);   // la cebra
  const casa = (x, z, w, h, d, m, rot = 0, toldo = null) => {
    const g = new THREE.Group(); g.position.set(x, 0.14, z); g.rotation.y = rot; ESQ.add(g); g.add(caja(w, h, d, m, 0, h / 2, 0, 0.03)); g.add(caja(w + 0.12, 0.16, d + 0.12, M.navy3, 0, h + 0.04, 0, 0.03));
    for (let i = 0; i < 2; i++) for (let j = 0; j < Math.floor(h / 1.7); j++) { if (j === 0 && i === 0) { g.add(caja(0.8, 1.5, 0.05, M.navy2, -w / 4, 0.75, d / 2 + 0.01, 0.03)); continue; } g.add(caja(0.9, 0.9, 0.05, mat(0x24365a, 0.3), (i ? 1 : -1) * w / 4, 0.95 + j * 1.65, d / 2 + 0.01, 0.03)); }
    if (toldo) { const t = caja(w * 0.9, 0.06, 0.6, toldo, 0, 1.75, d / 2 + 0.28, 0.02); t.rotation.x = 0.35; g.add(t); }
  };
  casa(-5.2, -4.9, 3.6, 3.6, 3.4, mat(0xefeee5, 0.85), 0, M.g); casa(-9.2, -5.1, 3.8, 5.0, 3.6, mat(0x4a658f, 0.85)); casa(-13.4, -5.0, 3.8, 3.4, 3.6, mat(0xd9d7c9, 0.85), 0, M.navy3);
  casa(5.4, -4.9, 3.8, 5.0, 3.4, mat(0x7f9cc4, 0.85), 0, M.cr); casa(9.6, -5.0, 3.8, 3.5, 3.6, mat(0xefeee5, 0.85)); casa(-5.4, -9.5, 3.6, 5.4, 3.6, mat(0xd9d7c9, 0.85)); casa(5.4, -9.6, 3.6, 3.6, 3.6, mat(0x4a658f, 0.85));
  for (const [x, z] of [[-3.0, -2.6 - 1.2], [3.1, -5.2], [-7.2, -2.4]]) { const g = new THREE.Group(); g.position.set(x, 0.14, z); ESQ.add(g); g.add(mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.5, 8), mat(0x6b4a32, 0.9), 0, 0.75, 0)); semilla = 5 + Math.round(x * 3 + 40); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.IcosahedronGeometry(0.5 + az() * 0.16, 1), i % 2 ? M.gd : mat(0x4fb81a, 0.8), (az() - 0.5) * 0.6, 1.8 + az() * 0.45, (az() - 0.5) * 0.45)); }
  sombras(ESQ); ESQ.traverse((o) => { if (o.isMesh && o.geometry.type === "PlaneGeometry") o.castShadow = false; });
  { const ci = new THREE.Mesh(new THREE.PlaneGeometry(90, 40), new THREE.MeshBasicMaterial({ color: 0xa9c3dc })); ci.position.set(0, 14, -26); ESQ.add(ci); }
}
// el auto en la esquina: u 0..1 a lo largo del recorrido (recta hacia +z y curva a su derecha). Devuelve x, z, giro
function enEsquina(u) {
  const R = 2.5, L1 = 2.0, L2 = (Math.PI / 2) * R, L3 = 2.2, s = u * (L1 + L2 + L3), x0 = 1.15 - 2.3, z0 = -2.45;   // va por su derecha: x0 a la izquierda de la pantalla
  if (s < L1) return { x: EX + x0, z: z0 - L1 + s, giro: 0 };
  if (s < L1 + L2) { const a = (s - L1) / R; return { x: EX + x0 - R * (1 - Math.cos(a)), z: z0 + R * Math.sin(a), giro: -a }; }
  return { x: EX + x0 - R - (s - L1 - L2), z: z0 + R, giro: -Math.PI / 2 };
}
// ---- el termo que rueda por el asiento (t0 = primer golpe). Devuelve x del centro en el set y el ángulo de giro sobre su eje ----
const X_TOPE = XP - 0.022 - RTER, X_INI = -0.16;
function rueda(t, t0) {
  const [, b, c] = TAC.real, r1 = 0.27, r2 = 0.16; let x, y = 0;
  const salto = (u, r) => X_TOPE - r * 4 * u * (1 - u);   // entre golpe y golpe rebota una distancia r y vuelve
  if (t < t0) { const u = cl((t - (t0 - 0.4)) / 0.4); x = lerp(X_INI, X_TOPE, u * u * (0.6 + 0.4 * u)); }
  else if (t < t0 + b) { const u = (t - t0) / b; x = salto(u, r1); y = 0.05 * Math.max(0, Math.sin(Math.PI * cl(u * 2.2))); }
  else if (t < t0 + c) { const u = (t - t0 - b) / (c - b); x = salto(u, r2); y = 0.03 * Math.max(0, Math.sin(Math.PI * cl(u * 2.2))); }
  else x = X_TOPE - 0.025 * (1 - Math.exp(-(t - t0 - c) * 9));
  return { x, y, giro: -(x - X_INI) / RTER };
}
function ponerTermoAsiento(x, giro, z = 0.06) { TERMO.visible = true; TERMO.scale.setScalar(K_TER); TERMO.position.set(AX + x, YS + RTER + 0.004, z); TERMO.quaternion.setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)).premultiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), giro)); TERMO.userData.asa.visible = false; }   // acostado: la tapa hacia la cámara
// ---- el reloj, en la columna derecha del elevador (de frente al taller) ----
const RELOJ = crearReloj(0.27); RELOJ.position.set(COL[1] + 0.04, 2.3, LZ + 0.24); scene.add(RELOJ);
// la llave del auto con su llavero verde (P3: Óscar se la devuelve)
const LLAVE_A = new THREE.Group(); scene.add(LLAVE_A);
{ LLAVE_A.add(caja(0.066, 0.02, 0.046, M.navy, 0, 0.011, 0, 0.009)); LLAVE_A.add(caja(0.075, 0.008, 0.015, M.acero, 0.066, 0.011, 0, 0.002)); LLAVE_A.add(caja(0.075, 0.012, 0.038, M.g, -0.08, 0.008, 0.0, 0.008)); LLAVE_A.scale.setScalar(1.5); sombras(LLAVE_A); }
// la correa y la manguera del vano: negras y sueltas, se leían como una "L" sobre el buzo de Maxi (asoma adentro del motor)
autoW.userData.vano.children.forEach((o) => { if (o.isMesh && o.material === M.goma) o.visible = false; });
// ======================= (r1) =======================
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
// ---- puño cerrado SOBRE el aro del volante: el aro pasa por adentro. Eje +x = tangente del aro, +y = hacia afuera del aro, +z = hacia el parabrisas ----
function crearPunoVolante(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.115, 0.075, 0.07, 0.03, 4), m, 0, 0.008, -0.022));
  for (let i = 0; i < 4; i++) { const f = mesh(new THREE.TorusGeometry(0.036, 0.0165, 8, 16, Math.PI * 1.15), m, -0.042 + i * 0.028, 0.0, 0.004); f.rotation.set(0, Math.PI / 2, 0); f.rotateZ(-0.55); g.add(f); if (i) g.add(caja(0.003, 0.03, 0.006, som, -0.056 + i * 0.028, 0.012, 0.052, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0165, 0.05, 5, 12), m, 0, -0.03, 0.03); p.rotation.z = Math.PI / 2 - 0.25; g.add(p);
  return sombras(g);
}
// ---- el cinturón de los que van en la cabina: cinta cruzada pegada al pecho (se calca con rayos sobre el torso) y el tramo que sube al parante ----
function crearCinturon(per, lado, color, ancla = [V3(lado * 0.43, 0.84, -0.33), V3(lado * 0.6, 1.12, -0.56), V3(lado * 0.64, 1.5, -0.6), V3(lado * 0.64, 1.95, -0.6)]) {   // lado = de qué hombro sale (+1: +x del personaje)
  per.poner({}); per.raiz.updateMatrixWorld(true);
  const torso = []; per.cuerpo.traverse((o) => { if (!o.isMesh) return; let p = o; while (p && p !== per.cuerpo) { if (p === per.cabeza || per.brazos.some((b) => p === b.mano || p === b.bola || p === b.sup1 || p === b.codo || p === b.ante || p === b.puno)) return; p = p.parent; } torso.push(o); });
  const ray = new THREE.Raycaster(), L2W = (x, y, z) => per.cuerpo.localToWorld(V3(x, y, z)), dz = L2W(0, 0, 0).sub(L2W(0, 0, 1)).normalize();
  const z = (x, y) => { ray.set(L2W(x, y, 1), dz); const h = ray.intersectObjects(torso, false)[0]; return h ? per.cuerpo.worldToLocal(h.point.clone()).z : null; };
  // (r2) UNA sola cinta: del anclaje en el parante al hombro y de ahí cruzada por el pecho, con el ancho calculado sobre todo el recorrido (sin rendija)
  const A = [lado * 0.165, 0.475], B = [-lado * 0.185, 0.03], N = 26, w = 0.036, n = [-(B[1] - A[1]), B[0] - A[0]], nl = Math.hypot(...n), cen = []; let zp = 0.1;
  for (let i = 0; i <= N; i++) { const u = i / N, x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u), zs = [-1, 0, 1].map((k) => z(x + (k * w * n[0]) / nl, y + (k * w * n[1]) / nl)).filter((v) => v !== null), zz = zs.length ? Math.max(...zs) + 0.014 : zp; zp = zz; cen.push(V3(x, y, zz)); }
  const c = new THREE.CatmullRomCurve3([cen[2], cen[0], V3(lado * 0.232, 0.565, 0.045), ...ancla]), alto = []; for (let i = 0; i <= 40; i++) alto.unshift(c.getPoint(i / 40));
  const L = [...alto.filter((q) => q.distanceTo(cen[2]) > 1e-4 && (q.y > cen[0].y + 0.004)), ...cen], pos = [], idx = [];
  L.forEach((q, i) => { const a = L[Math.max(0, i - 2)], b = L[Math.min(L.length - 1, i + 2)], tx = b.x - a.x, ty = b.y - a.y, h = Math.hypot(tx, ty) || 1; for (const k of [-1, 1]) pos.push(q.x - (k * w * ty) / h, q.y + (k * w * tx) / h, q.z); if (i < L.length - 1) { const e = i * 2; idx.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = mat(color, 0.6); m.side = THREE.DoubleSide; const G = new THREE.Group(); G.add(mesh(g, m));
  per.cuerpo.add(G); G.visible = false; return G;
}
// ---- (r2) la mano que AGARRA el termo (P3b): la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
