
// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- la planilla de papel "CLASE DE PRUEBA · ENERO": hoja A4 crema, 12 renglones a birome (Caveat, apurada). Estados:
// aureola (0/1: el círculo de agua sobre el número de Flor), circ (0..1: los dos SOCIO ✓ rodeados en verde), cuenta (0..1:
// "12 → 2" y "$ 3.800 por mes" escritos en rojo apagado, fin de enero) ----
const PLW = 900, PLH = 1272;
const RENGLONES = [
  ["Flor?", "099 4", "spinning"], ["la de rosado", "098 3..", "spinning"], ["Lucas (amigo de Sole)", "—", "spin"], ["Seba", "sin cel", "spinning"],
  ["??", "091", ""], ["Tati", "099 51..", "SOCIA ✓"], ["Fede", "094 2..", "SOCIO ✓"], ["Romi", "092 ..", "spinning"],
  ["Juan P.", "09? 7", "spin"], ["Caro", "", "spinning"], ["Martín", "094 ..", "spin"], ["la mamá de Bruno", "—", "spinning"],
];
const PL_Y0 = 318, PL_DY = 76;   // el primer renglón y el paso (px de la textura)
const plaT = lienzo(PLW, PLH, () => {});
let cPla = "";
function dibujarPla({ aureola = 1, circ = 0, cuenta = 0 } = {}) {
  const k = `${aureola}|${Math.round(circ * 12)}|${Math.round(cuenta * 12)}`; if (k === cPla) return; cPla = k;
  const x = plaT.userData.x, w = PLW, h = PLH;
  x.fillStyle = "#f3f1e6"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "CLASE DE PRUEBA · ENERO", 800, 64, w - 90); x.fillText("CLASE DE PRUEBA · ENERO", 45, 92);
  x.fillStyle = "#0b1220"; x.fillRect(45, 140, w - 90, 7);
  x.fillStyle = "#3a4256"; x.font = F(800, 36); x.fillText("NOMBRE", 55, 210); x.fillText("CEL", 480, 210); x.fillText("CLASE", 680, 210);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 3;
  for (let i = 0; i <= 12; i++) { const y = PL_Y0 - 42 + i * PL_DY; x.beginPath(); x.moveTo(45, y); x.lineTo(w - 45, y); x.stroke(); }
  for (const xx of [460, 660]) { x.beginPath(); x.moveTo(xx, 245); x.lineTo(xx, PL_Y0 - 42 + 12 * PL_DY); x.stroke(); }
  semilla = 77;
  RENGLONES.forEach(([n, c, cl_], i) => {
    const y = PL_Y0 + i * PL_DY - 4, inc = (az() - 0.5) * 0.06;
    x.save(); x.translate(0, y); x.rotate(inc); x.fillStyle = "#1f3a7a"; x.font = CAV(n.length > 14 ? 52 : 62); x.fillText(n, 58, 0);
    x.font = CAV(60); x.fillText(c, 478, 2);
    if (cl_.includes("✓")) { x.fillStyle = "#1f3a7a"; x.font = CAV(56); x.fillText(cl_, 672, 0); } else { x.font = CAV(56); x.fillText(cl_, 678, 2); }
    x.restore();
  });
  // la aureola: el agua de la botella sobre el número de Flor (el trazo corrido y un anillo más oscuro)
  if (aureola) {
    const cx = 560, cy = PL_Y0 - 2, r = 74;
    x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.clip();
    x.fillStyle = "#e3dcc4"; x.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    x.filter = "blur(5px)"; x.fillStyle = "rgba(31,58,122,0.55)"; x.font = CAV(60); x.fillText("099 4", 478, PL_Y0 - 2); x.fillText("12 8", 560, PL_Y0 + 6); x.filter = "none";
    x.restore();
    x.strokeStyle = "rgba(150,132,96,0.75)"; x.lineWidth = 9; x.beginPath(); x.arc(cx, cy, r - 4, 0, 7); x.stroke();
    x.strokeStyle = "rgba(150,132,96,0.35)"; x.lineWidth = 5; x.beginPath(); x.arc(cx + 6, cy + 4, r - 16, 0.4, 3.6); x.stroke();
  }
  // los dos SOCIO ✓ rodeados en verde (P3)
  if (circ > 0) for (const i of [5, 6]) { const y = PL_Y0 + i * PL_DY; x.strokeStyle = "#3fa60a"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.ellipse(760, y, 118, 38, -0.04, -0.3, -0.3 + 6.6 * circ); x.stroke(); }
  // fin de enero: la cuenta en rojo apagado, abajo
  if (cuenta > 0) {
    x.save(); x.beginPath(); x.rect(0, 1188 - 140, 60 + 840 * cuenta, 260); x.clip();
    x.fillStyle = "#c7655b"; x.font = CAV(150); x.fillText("12 → 2", 70, 1150);
    x.font = CAV(78); x.fillText("$ 3.800 por mes", 470, 1166); x.restore();
  }
  plaT.needsUpdate = true;
}
dibujarPla({});
const PLA_W = 0.21, PLA_H = PLA_W * PLH / PLW;
// la hoja: plano vertical en su grupo (el centro en el origen, el texto mirando a +z, el título arriba = +y), dos tiras de
// cinta en las esquinas de arriba
const PLA = new THREE.Group(); scene.add(PLA);
{ const hoja = new THREE.Mesh(new THREE.PlaneGeometry(PLA_W, PLA_H), new THREE.MeshStandardMaterial({ map: plaT, roughness: 0.85, side: THREE.FrontSide })); hoja.receiveShadow = true; hoja.castShadow = true; PLA.add(hoja);
  const dorso = new THREE.Mesh(new THREE.PlaneGeometry(PLA_W, PLA_H), mat(0xe9e6d8, 0.9)); dorso.rotation.y = Math.PI; dorso.position.z = -0.0006; PLA.add(dorso);
  const cintaM = new THREE.MeshStandardMaterial({ color: 0xe8dfb8, roughness: 0.4, transparent: true, opacity: 0.78 });
  PLA.userData.cintas = [-1, 1].map((s) => { const c = mesh(new THREE.BoxGeometry(0.05, 0.022, 0.0015), cintaM, s * (PLA_W / 2 - 0.02), PLA_H / 2 - 0.004, 0.001); c.rotation.z = s * 0.5; PLA.add(c); return c; }); }
// punto de la textura (px) → punto del mundo sobre la hoja
const plaPunto = (px, py, sobre = 0.002) => { PLA.updateMatrixWorld(true); return PLA.localToWorld(V3((px / PLW - 0.5) * PLA_W, (0.5 - py / PLH) * PLA_H, sobre)); };
// apoyada en el mostrador de Mauro: acostada, el título hacia +z (la lee el que está del lado de los socios, -z)
const PLA_MOS = V3(-1.08, 0.82 + 0.0016, 0.52);
function plaEnMostrador() { PLA.position.copy(PLA_MOS); PLA.rotation.set(-Math.PI / 2, 0, Math.PI, "XYZ"); }

// ---- la birome navy atada con piolín crema al mostrador ----
const BIR = new THREE.Group(); scene.add(BIR);
{ BIR.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 10), M.navy3, 0, 0.075, 0)); BIR.add(mesh(new THREE.ConeGeometry(0.0055, 0.016, 10), M.cr3, 0, 0.002, 0).rotateX(Math.PI)); BIR.add(mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.022, 10), M.cr, 0, 0.142, 0)); BIR.scale.setScalar(1.5); sombras(BIR); }
const PIOLIN_A = V3(-0.82, 0.82 + 0.006, 0.4);   // el nudo, en el canto del mostrador (lado socios)
const piolinM = mat(0xe6dfc6, 0.9);
let PIOLIN = null;
function ponerPiolin(cola, visible = true) {
  if (PIOLIN) { scene.remove(PIOLIN); PIOLIN.geometry.dispose(); PIOLIN = null; }
  if (!visible) return;
  const a = PIOLIN_A, b = cola, m = a.clone().lerp(b, 0.5); const L = a.distanceTo(b); m.y -= Math.max(0.02, 0.38 - L) * 0.35;
  const cu = new THREE.CatmullRomCurve3([a, a.clone().lerp(m, 0.5).add(V3(0, -0.01, 0)), m, m.clone().lerp(b, 0.5), b]);
  PIOLIN = new THREE.Mesh(new THREE.TubeGeometry(cu, 24, 0.0022, 5, false), piolinM); PIOLIN.castShadow = true; scene.add(PIOLIN);
}
const birCola = () => BIR.localToWorld(V3(0, 0.15, 0));

// ---- la botella "ESTUDIO MAURO": deportiva crema, tapa verde de pico, franja navy con el nombre (Lexend 800 crema). El
// origen en la base; la etiqueta mira a +z local ----
const BOT_R = 0.038, BOT_H = 0.2;
const botT = lienzo(1024, 256, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 96); x.fillText("ESTUDIO", w / 2, 78); x.fillText("MAURO", w / 2, 182); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 10); x.fillRect(0, h - 10, w, 10); });
const BOTELLA = new THREE.Group(); scene.add(BOTELLA);
{ BOTELLA.add(mesh(new THREE.CylinderGeometry(BOT_R, BOT_R * 0.97, BOT_H, 28), mat(0xf3f1e6, 0.45), 0, BOT_H / 2, 0));
  BOTELLA.add(mesh(new THREE.CylinderGeometry(BOT_R * 0.78, BOT_R, 0.03, 28), mat(0xf3f1e6, 0.45), 0, BOT_H + 0.015, 0));
  const et = mesh(new THREE.CylinderGeometry(BOT_R + 0.0012, BOT_R + 0.0012, 0.085, 40, 1, true, -Math.PI * 0.55, Math.PI * 1.1), new THREE.MeshStandardMaterial({ map: botT, roughness: 0.5 }), 0, BOT_H * 0.52, 0); et.castShadow = false; BOTELLA.add(et);
  const etA = mesh(new THREE.CylinderGeometry(BOT_R + 0.001, BOT_R + 0.001, 0.085, 40, 1, true, Math.PI * 0.55, Math.PI * 0.9), M.navy, 0, BOT_H * 0.52, 0); BOTELLA.add(etA);
  BOTELLA.add(mesh(new THREE.CylinderGeometry(BOT_R * 0.8, BOT_R * 0.8, 0.032, 24), M.g, 0, BOT_H + 0.044, 0));
  BOTELLA.add(mesh(new THREE.CylinderGeometry(0.009, 0.012, 0.03, 12), M.g, 0, BOT_H + 0.074, 0));
  BOTELLA.add(mesh(new THREE.TorusGeometry(0.018, 0.0045, 6, 16), M.gd, BOT_R * 0.6, BOT_H + 0.05, 0).rotateY(Math.PI / 2));
  sombras(BOTELLA); }
BOTELLA.scale.setScalar(1.25);
// la mancha de agua que deja la base (P2i): un disco apenas más oscuro sobre la hoja (la textura ya tiene la aureola)

// ---- kettlebells (verde de marca y navy), cajón pliométrico de madera clara, colchonetas enrolladas ----
function crearKettle(color = M.g, k = 1) {
  const g = new THREE.Group();
  const b = mesh(new THREE.SphereGeometry(0.1, 24, 16), color, 0, 0.095, 0); b.scale.set(1, 0.9, 1); g.add(b);
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.02, 20), color, 0, 0.012, 0));
  const asa = mesh(new THREE.TorusGeometry(0.06, 0.016, 10, 24, Math.PI * 1.15), M.navy, 0, 0.17, 0); asa.rotation.z = -Math.PI * 0.075; g.add(asa);
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.05, 10), M.navy, s * 0.058, 0.16, 0));
  g.scale.setScalar(k); return sombras(g);
}
function crearCajon() {
  const g = new THREE.Group(), m = mat(0xd8b98a, 0.8), b = mat(0xb08a5e, 0.8);
  g.add(caja(0.6, 0.5, 0.75, m, 0, 0.25, 0, 0.02));
  for (const [x, z] of [[-0.3, 0], [0.3, 0]]) g.add(caja(0.012, 0.5, 0.75, b, x, 0.25, z, 0.004));
  const ag = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.62, 18).rotateZ(Math.PI / 2), mat(0x8a6542, 0.8), 0, 0.36, 0.33); ag.scale.set(1, 1, 0.35); g.add(ag);
  return sombras(g);
}
function crearColchoneta(color) { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.62, 22).rotateZ(Math.PI / 2), color, 0, 0.11, 0)); g.add(mesh(new THREE.TorusGeometry(0.112, 0.008, 6, 22).rotateY(Math.PI / 2), M.navy, 0.18, 0.11, 0)); g.add(mesh(new THREE.TorusGeometry(0.112, 0.008, 6, 22).rotateY(Math.PI / 2), M.navy, -0.18, 0.11, 0)); return sombras(g); }

// ---- los celulares 3D (pantalla con textura chica) y la tablet de Vera ----
const celLlamaT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 36); x.fillText("Llamando…", w / 2, 150); x.font = F(900, 46); x.fillText("099 4??", w / 2, 220); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 480, 46, 0, 7); x.fill(); });
const celComT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 80); x.fillStyle = "#d9d7c9"; for (let i = 0; i < 4; i++) rr(x, 20, 120 + i * 90, w - 40, 64, 14); x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 4; x.beginPath(); x.roundRect(14, 500, w - 28, 70, 35); x.fill(); x.stroke(); });
const CEL_M = crearCelular(celLlamaT, 0x1f3254, 0.075, 0.155); CEL_M.scale.setScalar(1.3); scene.add(CEL_M);
const celFT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 64); x.fillText("10:00", w / 2, 110); x.fillStyle = "#efeee5"; rr(x, 16, 190, w - 32, 170, 24); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(64, 240, 28, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 30); x.fillText("V", 64, 242); x.textAlign = "left"; x.font = F(800, 30); x.fillText("Estudio Vera", 104, 240); x.fillStyle = "#16243d"; for (let i = 0; i < 2; i++) x.fillRect(36, 290 + i * 34, i ? 150 : 220, 14); });
const CEL_F = crearCelular(celFT, 0x365f28, 0.075, 0.155); CEL_F.scale.setScalar(1.3); scene.add(CEL_F);
const celVT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 38); x.fillText("Pilar", w / 2, 150); x.font = F(700, 30); x.fillText("en llamada", w / 2, 205); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 470, 46, 0, 7); x.fill(); });
const CEL_V = crearCelular(celVT, 0x0b1220, 0.075, 0.155); CEL_V.scale.setScalar(1.3); scene.add(CEL_V);
const TW = 1000, TH = 1300;
const tabT = lienzo(TW / 2, TH / 2, () => {});
const TABLET = crearTablet(tabT, 0.2, 0.26, 0.42); TABLET.scale.setScalar(1.35); scene.add(TABLET);
const MATE = crearMate(); scene.add(MATE); const TERMO = crearTermo(); scene.add(TERMO);
const TAZA = new THREE.Group(); { TAZA.add(mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.09, 20), M.cr, 0, 0.045, 0)); TAZA.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.004, 20), mat(0x5a3a26, 0.4), 0, 0.085, 0)); TAZA.add(mesh(new THREE.TorusGeometry(0.022, 0.007, 6, 14), M.cr, 0.046, 0.05, 0)); scene.add(sombras(TAZA)); }
const TAZA2 = TAZA.clone(); scene.add(TAZA2);

// =====================================================================================================
// LA CALLE (x = 60): la puerta de Estudio Mauro (z = 0), la calle, y enfrente VERA · FUNCIONAL (vidriera en z = 8,5)
// =====================================================================================================
const XC = 60;                 // el origen de la calle
const ZV = 8.5;                // la línea de la vidriera de Vera
const YV = 0.95;               // el alto del mostrador de Vera
const CALLE = new THREE.Group(); CALLE.position.set(XC, 0, 0); scene.add(CALLE);
const VIDRIO = new THREE.MeshBasicMaterial({ color: 0xcfe0e8, transparent: true, opacity: 0.1, depthWrite: false });
const VIDRIO_M = new THREE.MeshBasicMaterial({ color: 0x9fb4c8, transparent: true, opacity: 0.16, depthWrite: false });
// un cartel de texto (canvas) en un plano, con material básico (no lo apaga la noche)
const cartelTex = (w, h, dibujo) => lienzo(w, h, dibujo);
{
  const add = (o) => { CALLE.add(o); return o; };
  const plano2 = (w, h, m, x, y, z, ry = 0, rx = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z); p.rotation.set(rx, ry, 0); p.castShadow = false; return add(p); };
  // ---- el piso: vereda de Mauro, cordón, calle, cordón, vereda de Vera ----
  const veredaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#8f8b80"; x.fillRect(0, 0, w, h); x.fillStyle = "#7d7a70"; x.fillRect(0, 0, w, 6); x.fillRect(0, 0, 6, h); });
  veredaT.wrapS = veredaT.wrapT = THREE.RepeatWrapping; veredaT.repeat.set(24, 4);
  plano2(24, 1.7, new THREE.MeshStandardMaterial({ map: veredaT, roughness: 0.95 }), 0, 0.0, 0.85, 0, -Math.PI / 2);
  const v2 = veredaT.clone(); v2.needsUpdate = true; v2.repeat.set(24, 4);
  plano2(24, 1.7, new THREE.MeshStandardMaterial({ map: v2, roughness: 0.95 }), 0, 0.0, ZV - 0.85, 0, -Math.PI / 2);
  plano2(24, 5.2, mat(0x2a2d34, 0.95), 0, -0.1, (1.7 + ZV - 1.7) / 2, 0, -Math.PI / 2);
  for (let i = -6; i <= 6; i++) plano2(0.9, 0.1, mat(0xd9d7c9, 0.8), i * 1.8, -0.098, ZV / 2, 0, -Math.PI / 2);
  for (const z of [1.7, ZV - 1.7]) add(caja(24, 0.12, 0.14, mat(0xa9a59a, 0.9), 0, -0.05, z, 0.01));
  // ---- la fachada de Estudio Mauro (z = 0): pared navy, la puerta de vidrio abierta hacia adentro, una ventana, el cartel ----
  const facM = mat(0x16243d, 0.85), marcoM = M.navy3;
  add(caja(3.5, 3.4, 0.2, facM, -2.3, 1.7, -0.1, 0.01)); add(caja(3.5, 3.4, 0.2, facM, 2.3, 1.7, -0.1, 0.01)); add(caja(1.1, 1.15, 0.2, facM, 0, 2.825, -0.1, 0.01));
  for (const s of [-1, 1]) add(caja(0.08, 2.25, 0.24, marcoM, s * 0.55, 1.125, -0.1, 0.01)); add(caja(1.18, 0.08, 0.24, marcoM, 0, 2.25, -0.1, 0.01));
  // la ventana a la derecha (vidrio oscuro con marco crema) y un banco de bici de spinning adentro, en silueta
  add(caja(1.9, 1.4, 0.06, mat(0x0e1626, 0.3), 1.95, 1.45, -0.06, 0.01)); for (const [w, h, x, y] of [[1.98, 0.06, 1.95, 2.18], [1.98, 0.06, 1.95, 0.72], [0.06, 1.44, 0.98, 1.45], [0.06, 1.44, 2.92, 1.45]]) add(caja(w, h, 0.08, M.cr, x, y, -0.03, 0.01));
  // el cartel de arriba: ESTUDIO MAURO (crema sobre navy3, barra verde), con luz propia
  const cmT = cartelTex(1100, 300, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillText("ESTUDIO MAURO", w / 2, 140); x.fillStyle = "#5ce611"; x.fillRect(80, h - 44, w - 160, 22); });
  add(caja(2.3, 0.66, 0.08, M.navy, 0, 2.86, 0.06, 0.02)); plano2(2.2, 0.6, new THREE.MeshBasicMaterial({ map: cmT, toneMapped: false }), 0, 2.86, 0.105);
  // el hall de adentro (z < 0): pared del fondo navy con la franja crema, piso grafito, una luz de techo
  plano2(4, 3, mat(0x0b1220, 0.85), 0, 1.5, -2.6); plano2(4, 2.6, mat(0x3a3f4a, 0.9), 0, 0.001, -1.3, 0, -Math.PI / 2);
  for (const s of [-1, 1]) plano2(2.6, 3, mat(0x16243d, 0.85), s * 1.9, 1.5, -1.3, -s * Math.PI / 2);
  { const f = mesh(new THREE.PlaneGeometry(6, 0.5), mat(0xefeee5, 0.85), 0, 1.4, -2.58); f.rotation.z = 0.42; f.castShadow = false; add(f); }
  plano2(1.2, 0.3, new THREE.MeshBasicMaterial({ color: 0xf6f2e4 }), 0, 2.99, -1.2, 0, Math.PI / 2);
  // ---- el farol (luz cálida), el árbol low-poly con la bici atada ----
  { const fx = -2.7, fz = 1.35; add(cil(0.05, 0.07, 3.6, M.navy, 22)).position.set(fx, 1.8, fz); add(cil(0.03, 0.03, 0.7, M.navy, 10)).position.set(fx + 0.32, 3.55, fz); CALLE.children.at(-1).rotation.z = Math.PI / 2;
    const cab = add(caja(0.34, 0.12, 0.22, M.navy, fx + 0.62, 3.5, fz, 0.03)); const luz = plano2(0.28, 0.16, new THREE.MeshBasicMaterial({ color: 0xffe2a8 }), fx + 0.62, 3.435, fz, 0, Math.PI / 2); }
  { const ax = 2.8, az_ = 1.25; add(cil(0.07, 0.1, 2.1, mat(0x4a3a2c, 0.9), 10)).position.set(ax, 1.05, az_);
    const copa = add(mesh(new THREE.IcosahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: 0x24402a, roughness: 0.9, flatShading: true }), ax, 2.55, az_)); copa.scale.set(1, 0.85, 1);
    add(caja(0.9, 0.04, 0.9, mat(0x2a2d34, 0.9), ax, 0.02, az_, 0.01));
    // la bici atada (cuadro verde apagado, ruedas navy), apoyada contra el árbol
    const bici = new THREE.Group(); bici.position.set(ax - 0.75, 0, az_ + 0.1); bici.rotation.y = 0.15; add(bici);
    for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.3, 0.025, 8, 28), M.navy, s * 0.5, 0.32, 0); bici.add(r); }
    const tubo = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), m = mesh(new THREE.CylinderGeometry(0.018, 0.018, L, 8), M.verdeA, (x0 + x1) / 2, (y0 + y1) / 2, 0); m.rotation.z = Math.atan2(x0 - x1, y1 - y0); bici.add(m); };
    tubo(-0.5, 0.32, -0.05, 0.36); tubo(-0.05, 0.36, 0.38, 0.72); tubo(-0.12, 0.72, 0.38, 0.72); tubo(-0.5, 0.32, -0.12, 0.72); tubo(-0.05, 0.36, -0.12, 0.72); tubo(0.5, 0.32, 0.38, 0.72); tubo(0.38, 0.72, 0.42, 0.86);
    bici.add(caja(0.18, 0.04, 0.07, M.navy, -0.14, 0.76, 0, 0.015)); bici.add(caja(0.04, 0.03, 0.4, M.navy, 0.42, 0.87, 0, 0.01)); sombras(bici); }
  // ---- la fachada de VERA · FUNCIONAL (z = ZV, mira a -z): la vidriera grande, la puerta, el vinilo arriba ----
  const fvM = mat(0x0b1220, 0.85);
  add(caja(5.4, 3.6, 0.2, fvM, -5.3, 1.8, ZV + 0.1, 0.01)); add(caja(5.4, 3.6, 0.2, fvM, 5.2, 1.8, ZV + 0.1, 0.01));
  add(caja(5.1, 0.35, 0.2, fvM, -0.05, 0.175, ZV + 0.1, 0.01)); add(caja(5.3, 0.9, 0.2, fvM, -0.05, 3.15, ZV + 0.1, 0.01));
  add(caja(0.4, 2.35, 0.2, fvM, 1.2, 1.525, ZV + 0.1, 0.01));
  for (const [w, h, x, y] of [[3.72, 0.07, -0.8, 2.66], [3.72, 0.07, -0.8, 0.38], [0.07, 2.35, -2.63, 1.52], [0.07, 2.35, 1.03, 1.52], [0.07, 2.3, -0.8, 1.52]]) add(caja(w, h, 0.1, M.cr, x, y, ZV + 0.02, 0.01));
  for (const [w, h, x, y] of [[1.08, 0.07, 1.94, 2.33], [0.07, 2.33, 1.42, 1.17], [0.07, 2.33, 2.46, 1.17]]) add(caja(w, h, 0.1, M.cr, x, y, ZV + 0.02, 0.01));
  plano2(3.62, 2.24, VIDRIO, -0.8, 1.52, ZV + 0.02, Math.PI);
  plano2(1.0, 2.26, VIDRIO, 1.94, 1.16, ZV + 0.02, Math.PI);
  add(caja(0.05, 0.4, 0.05, M.g, 1.58, 1.1, ZV - 0.03, 0.015));
  // el vinilo VERA · FUNCIONAL, arriba de la vidriera, mirando a la calle (de adentro no se ve: queda arriba del cuadro)
  const vvT = cartelTex(1400, 260, (x, w, h) => { x.clearRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); const a = "VERA", b = " · FUNCIONAL"; x.font = F(900, 150); const wa = x.measureText(a).width, wb = x.measureText(b).width; const x0 = w / 2 - (wa + wb) / 2; x.textAlign = "left"; x.lineWidth = 16; x.strokeStyle = "#0b1220"; x.strokeText(a, x0, h / 2); x.strokeText(b, x0 + wa, h / 2); x.fillStyle = "#5ce611"; x.fillText(a, x0, h / 2); x.fillStyle = "#efeee5"; x.fillText(b, x0 + wa, h / 2); });
  const vv = plano2(3.4, 0.63, new THREE.MeshBasicMaterial({ map: vvT, transparent: true, toneMapped: false, depthWrite: false }), -0.8, 2.98, ZV - 0.005, Math.PI); vv.renderOrder = 2;
  // ---- adentro de lo de Vera (z de ZV a ZV + 6): piso de goma grafito, paredes de los costados crema, la del fondo navy
  // claro con la franja diagonal verde y el cartel; el techo con paneles de luz ----
  const ZF = ZV + 6;
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#3a3f4a"; x.fillRect(0, 0, w, h); x.fillStyle = "#2a2f39"; x.fillRect(0, 0, w, 8); x.fillRect(0, 0, 8, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(8, 6);
  plano2(8, 6, new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), 0, 0.001, ZV + 3, 0, -Math.PI / 2);
  const parC = mat(0xeae4d2, 0.9);
  plano2(6, 3.4, parC, -4, 1.7, ZV + 3, Math.PI / 2); plano2(6, 3.4, parC, 4, 1.7, ZV + 3, -Math.PI / 2);
  plano2(8, 3.4, mat(0x16243d, 0.85), 0, 1.7, ZF, Math.PI);
  { const f = mesh(new THREE.PlaneGeometry(11, 0.55), mat(0x5ce611, 0.7), -0.4, 1.55, ZF - 0.01); f.rotation.set(0, Math.PI, -0.42); f.castShadow = false; add(f); }
  plano2(8, 6, mat(0xe9e4d4, 0.9), 0, 3.3, ZV + 3, 0, Math.PI / 2);
  for (const z of [ZV + 1.4, ZV + 3.4, ZV + 5.2]) for (const x of [-2, 0.6]) plano2(1.6, 0.4, new THREE.MeshBasicMaterial({ color: 0xfff6e2 }), x, 3.29, z, 0, Math.PI / 2);
  const vfT = cartelTex(1200, 420, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#5ce611"; x.font = F(900, 190); x.fillText("VERA", w / 2, 150); x.fillStyle = "#efeee5"; x.font = F(800, 96); x.fillText("FUNCIONAL", w / 2, 320); });
  { const c = new THREE.Group(); c.position.set(1.7, 2.35, ZF - 0.04); c.rotation.y = Math.PI; add(c); c.add(caja(1.5, 0.56, 0.05, M.navy3, 0, 0, -0.01, 0.02)); c.add(plano(1.42, 0.497, vfT, 0, 0, 0.02, true)); }
  // el mostrador: cuerpo navy, frente crema (mira a la sala, -z), mesada navy3, el canto verde
  const MX0 = 0.85, MX1 = 2.65, MZ = ZF - 1.75;
  add(caja(MX1 - MX0, YV - 0.05, 0.6, M.navy, (MX0 + MX1) / 2, (YV - 0.05) / 2, MZ, 0.02));
  add(caja(MX1 - MX0 + 0.06, 0.05, 0.68, M.navy3, (MX0 + MX1) / 2, YV - 0.025, MZ, 0.012));
  add(caja(MX1 - MX0 - 0.12, YV - 0.25, 0.02, M.cr, (MX0 + MX1) / 2, (YV - 0.05) / 2 + 0.02, MZ - 0.31, 0.01));
  add(caja(MX1 - MX0 + 0.06, 0.035, 0.02, M.g, (MX0 + MX1) / 2, YV - 0.07, MZ - 0.345, 0.006));
  // la fila de kettlebells contra la pared de la izquierda, las colchonetas en el estante, el cajón, una barra de pesas
  semilla = 21;
  for (let i = 0; i < 7; i++) { const k = crearKettle(i % 2 ? M.navy3 : M.g, 0.9 + (i % 3) * 0.12); k.position.set(-3.55, 0, ZV + 1.0 + i * 0.5); k.rotation.y = Math.PI / 2 + (az() - 0.5) * 0.4; add(k); }
  add(caja(1.6, 0.04, 0.34, M.cr, -3.75, 1.35, ZV + 4.2, 0.01)).rotation.y = Math.PI / 2;
  for (let i = 0; i < 4; i++) { const c = crearColchoneta(i % 2 ? M.g : M.navy3); c.position.set(-3.72, 1.37, ZV + 3.6 + i * 0.27); c.rotation.y = Math.PI / 2; add(c); }
  { const c = crearCajon(); c.position.set(-2.4, 0, ZF - 1.0); c.rotation.y = 0.3; add(c); }
  // una luz cálida adentro (que se vea desde la calle) y la del hall de Mauro
  sombras(CALLE);
  CALLE.traverse((o) => { if (o.isMesh && o.material === VIDRIO) { o.castShadow = false; o.receiveShadow = false; } });
}
const VERA_MOS = { x0: XC + 0.85, x1: XC + 2.65, z: ZV + 6 - 1.75 };   // el mostrador de Vera (mundo)
fusionar(CALLE);
// la puerta de vidrio de Mauro: bisagra en x = -0,55 (mundo XC - 0,55), abre hacia adentro (-z)
const PUERTA_M = new THREE.Group(); PUERTA_M.position.set(XC - 0.52, 0, -0.06); scene.add(PUERTA_M);
{ const w = 1.02, h = 2.2; PUERTA_M.add(caja(w, 0.07, 0.05, M.navy3, w / 2, h - 0.035, 0, 0.01)); PUERTA_M.add(caja(w, 0.07, 0.05, M.navy3, w / 2, 0.035, 0, 0.01));
  for (const x of [0.035, w - 0.035]) PUERTA_M.add(caja(0.07, h, 0.05, M.navy3, x, h / 2, 0, 0.01));
  const v = mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), VIDRIO, w / 2, h / 2, 0); v.castShadow = false; PUERTA_M.add(v);
  PUERTA_M.add(caja(0.04, 0.34, 0.06, M.g, w - 0.12, 1.05, 0.04, 0.015)); PUERTA_M.add(caja(w - 0.1, 0.08, 0.004, M.g, w / 2, 1.42, 0.003, 0.002)); sombras(PUERTA_M); }
PUERTA_M.rotation.y = 1.75;   // abierta hacia adentro
// luces de los interiores de la calle (sin sombras): la sala de Vera, el hall de Mauro, el farol
const luzVera = new THREE.PointLight(0xffe6c4, 0, 9, 1.3); luzVera.position.set(XC - 0.6, 2.9, ZV + 2.2); scene.add(luzVera);
const luzVera2 = new THREE.PointLight(0xfff0dc, 0, 8, 1.3); luzVera2.position.set(XC + 1.4, 2.9, ZV + 4.6); scene.add(luzVera2);
const luzHall = new THREE.PointLight(0xfff0dc, 0, 5, 1.4); luzHall.position.set(XC, 2.7, -1.0); scene.add(luzHall);
const luzFarol = new THREE.PointLight(0xffd59a, 0, 7, 1.4); luzFarol.position.set(XC - 2.1, 3.3, 1.35); scene.add(luzFarol);

// =====================================================================================================
// LA OFICINA DE FLOR (x = 40): pared crema lisa, escritorio crema, monitor genérico, la taza y la botella de Mauro
// =====================================================================================================
const OF = new THREE.Group(); OF.position.set(40, 0, 0); scene.add(OF);
const ESC_Y = 0.74;
{
  const p = mesh(new THREE.PlaneGeometry(8, 6), mat(0x9a8a70, 0.9), 0, 0, 0.5); p.rotation.x = -Math.PI / 2; p.castShadow = false; OF.add(p);
  OF.add(mesh(new THREE.BoxGeometry(8, 3.4, 0.2), mat(0xe6e1cf, 0.92), 0, 1.7, -1.35));
  OF.add(caja(8, 0.1, 0.03, mat(0xd9d2bb, 0.9), 0, 0.05, -1.24, 0.01));
  // una ventana con persiana (navy claro) y un cuadro liso
  OF.add(caja(1.1, 0.9, 0.04, M.navy2, 1.25, 1.75, -1.23, 0.01)); for (let i = 0; i < 6; i++) OF.add(caja(1.02, 0.05, 0.02, M.cr2, 1.25, 1.42 + i * 0.13, -1.2, 0.005));
  OF.add(caja(0.5, 0.36, 0.03, M.navy3, -0.95, 1.75, -1.23, 0.01)); OF.add(caja(0.42, 0.28, 0.01, M.cr, -0.95, 1.75, -1.21, 0.005)); OF.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.01, 24).rotateX(Math.PI / 2), M.g, -0.95, 1.75, -1.2));
  // el escritorio (la tapa crema y patas navy)
  OF.add(caja(1.5, 0.04, 0.72, M.cr, 0, ESC_Y - 0.02, -0.05, 0.01)); for (const [x, z] of [[-0.7, -0.38], [0.7, -0.38], [-0.7, 0.28], [0.7, 0.28]]) OF.add(caja(0.05, ESC_Y - 0.04, 0.05, M.navy, x, (ESC_Y - 0.04) / 2, z, 0.01));
  // el monitor de espaldas (mira a Flor, del lado de la pared), corrido a la izquierda del cuadro
  const mo = new THREE.Group(); mo.position.set(-0.45, ESC_Y, 0.05); mo.rotation.y = Math.PI + 0.35; OF.add(mo);
  mo.add(caja(0.58, 0.36, 0.03, M.navy, 0, 0.36, 0, 0.012)); mo.add(caja(0.05, 0.18, 0.04, M.navy3, 0, 0.12, 0.03, 0.01)); mo.add(caja(0.22, 0.015, 0.16, M.navy3, 0, 0.008, 0.03, 0.006));
  // la silla navy (detrás de Flor)
  const si = new THREE.Group(); si.position.set(0.05, 0, -0.75); OF.add(si);
  si.add(caja(0.48, 0.07, 0.46, M.navy2, 0, 0.47, 0, 0.03)); si.add(caja(0.48, 0.55, 0.06, M.navy2, 0, 0.82, -0.22, 0.03)); si.add(cil(0.03, 0.03, 0.42, M.navy, 8)).position.set(0, 0.22, 0);
  sombras(OF);
}
fusionar(OF);
