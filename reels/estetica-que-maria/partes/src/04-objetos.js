// ================= MANOS (de taller-el-ruido) =================
const ROJO = "#c7655b", VERDE = "#5ce611";
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ================= OBJETOS =================
const GRUPO = (padre = scene) => { const g = new THREE.Group(); padre.add(g); return g; };
// ---- el cuaderno de Lorena: abierto, tapas verdes, espiral; la página derecha es LA textura ----
const cuaT = lienzo(CUA.W, CUA.H, (x) => dibujarCuaderno(x));
function crearCuaderno() {
  const g = GRUPO(); const W = 0.26, H = 0.3;
  g.add(caja(W * 2 + 0.03, H + 0.03, 0.012, M.gd, 0, 0, -0.012, 0.006)); for (const s of [-1, 1]) g.add(caja(W, H, 0.012, M.cr, s * (W / 2 + 0.004), 0, 0, 0.004));
  g.add(plano(W - 0.01, H - 0.01, cuaT, W / 2 + 0.004, 0, 0.0068)); for (let i = 0; i < 7; i++) g.add(caja(W * 0.8, 0.003, 0.001, M.cr3, -W / 2, H * 0.32 - i * 0.035, 0.0065, 0.0005));
  for (let i = 0; i < 9; i++) { const r = mesh(new THREE.TorusGeometry(0.011, 0.003, 6, 14), M.acero, 0, H / 2 - 0.03 - i * 0.03, 0.004); r.rotation.y = Math.PI / 2; r.rotation.x = 0.25; g.add(r); }
  return sombras(g);
}
const CUADERNO = crearCuaderno();
// ---- la revista de Mario: abierta, la tapa navy con una flor (sin título ni caras) ----
const REVISTA = GRUPO();
{
  const tapa = lienzo(512, 680, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(34, 40, w - 68, 26); x.fillRect(34, 84, (w - 68) * 0.6, 16); x.save(); x.translate(w / 2, h * 0.56); for (let i = 0; i < 8; i++) { x.rotate(Math.PI / 4); x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(0, -112, 48, 92, 0, 0, 7); x.fill(); } x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 58, 0, 7); x.fill(); x.restore(); });
  const contra = lienzo(512, 680, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#3b5a8c"; x.fillRect(60, 90, w - 120, 300); x.fillStyle = "#efeee5"; for (let i = 0; i < 4; i++) x.fillRect(60, 440 + i * 46, (w - 120) * (i === 3 ? 0.5 : 1), 16); });
  const W = 0.23, H = 0.31; for (const [s, tx] of [[-1, contra], [1, tapa]]) { const p = new THREE.Group(); p.rotation.y = s * 0.3; REVISTA.add(p); p.add(caja(W, H, 0.007, M.cr, s * W / 2, 0, -0.004, 0.003)); p.add(plano(W, H, tx, s * W / 2, 0, 0.0006)); }
  sombras(REVISTA);
}
// ---- la tablet de Lorena (la de la agenda) ----
const agendaT = lienzo(960, 1200, () => {});
const TABLET = GRUPO(); TABLET.add(caja(0.3, 0.38, 0.016, M.navy, 0, 0, 0, 0.02)); TABLET.add(plano(0.272, 0.34, agendaT, 0, 0, 0.0088, true)); sombras(TABLET); TABLET.children[1].castShadow = false;
// ---- el bol y el pincel de Vale ----
const VERDEM = 0x8fb87a, MASC = mat(VERDEM, 0.85);
const BOL = GRUPO(); { const b = mesh(new THREE.LatheGeometry([[0.0, 0], [0.05, 0.004], [0.08, 0.035], [0.095, 0.075], [0.09, 0.078]].map(([r, y]) => new THREE.Vector2(r, y)), 28), mat(0xefeee5, 0.3, { side: THREE.DoubleSide })); BOL.add(b); const c = mesh(new THREE.SphereGeometry(0.083, 24, 10, 0, 7, 0, 1.2), MASC, 0, 0.05, 0); c.scale.y = 0.28; BOL.add(c); sombras(BOL); }
const PINCEL = GRUPO(); { PINCEL.add(mesh(new THREE.CylinderGeometry(0.009, 0.012, 0.17, 12), M.navy3, 0, 0, 0)); PINCEL.add(mesh(new THREE.CylinderGeometry(0.016, 0.012, 0.03, 12), M.acero, 0, 0.095, 0)); const p = mesh(new THREE.CapsuleGeometry(0.019, 0.045, 5, 12), MASC, 0, 0.135, 0); p.scale.z = 0.55; PINCEL.add(p); sombras(PINCEL); }
// ---- el celular de María Noel ----
const CELM = GRUPO(); { CELM.add(caja(0.105, 0.21, 0.014, M.navy, 0, 0, 0, 0.016)); CELM.add(caja(0.04, 0.045, 0.006, M.navy3, 0.024, 0.07, -0.009, 0.008)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.093, 0.196), new THREE.MeshBasicMaterial({ color: 0xdfe8d8 })); p.position.z = 0.0075; CELM.add(p); sombras(CELM); }
