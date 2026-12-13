// =====================================================================================================
// LO NUEVO DE taller-te-transfiero: la llave con llavero de cartón, la orden de papel, la pizarra "ME TRANSFIEREN", los
// celulares (app del banco, WhatsApp de Walter, recordatorio de Daniel, la transferencia de Óscar, la notificación de
// Hugo), la tablet del banco (orden 1.612 → Pagado) y la de mano (panel "Por cobrar"), la libreta y la factura de Hugo,
// el furgón de reparto, el auto de Graciela y la camioneta de Daniel.
// =====================================================================================================
const CAVF = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
// ---- la llave con el llavero de cartón (el de todos los talleres): la llave cuelga de un piolín y abajo el cartón ----
const tagT = lienzo(256, 360, (x, w, h) => {
  x.fillStyle = "#e9dcbc"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#b99d68"; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8);
  x.fillStyle = "#6f5a3a"; x.beginPath(); x.arc(w / 2, 44, 16, 0, 7); x.fill();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
  x.font = CAVF(104); x.fillText("SBC", w / 2, 150); x.font = CAVF(112); x.fillText("4127", w / 2, 262);
});
const cartonM = mat(0xd9c9a2, 0.9);
function crearLlaveCarton() {
  const g = new THREE.Group();
  const key = new THREE.Group(); g.add(key);   // origen: el aro (donde ata el piolín); la llave cuelga para abajo
  key.add(mesh(new THREE.TorusGeometry(0.012, 0.0028, 6, 16), M.acero, 0, 0, 0));
  key.add(caja(0.042, 0.05, 0.016, M.navy, 0, -0.035, 0, 0.012));
  key.add(caja(0.013, 0.006, 0.017, M.g, 0, -0.035, 0.0005, 0.002));
  key.add(caja(0.013, 0.058, 0.005, M.acero, 0, -0.088, 0, 0.002));
  const tag = new THREE.Group(); g.add(tag);   // origen: el agujero del cartón; cuelga para abajo
  tag.add(caja(0.074, 0.104, 0.003, cartonM, 0, -0.045, 0, 0.004));
  const cara = plano(0.072, 0.101, tagT, 0, -0.045, 0.0018); cara.castShadow = false; tag.add(cara);
  const dorso = plano(0.072, 0.101, tagT, 0, -0.045, -0.0018); dorso.rotation.y = Math.PI; dorso.castShadow = false; tag.add(dorso);
  const piolin = mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 1, 6), mat(0xe8e2d0, 0.9)); piolin.castShadow = false; g.add(piolin);
  g.userData = { key, tag, piolin };
  return sombras(g);
}
const LLAVE = crearLlaveCarton(); scene.add(LLAVE);
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
// la llave en el aro pK (mundo) y el cartón en pT, los dos de frente a la cámara; el piolín entre los dos
function ponerLlave(pK, pT, s = 1) {
  const { key, tag, piolin } = LLAVE.userData;
  LLAVE.position.set(0, 0, 0); LLAVE.rotation.set(0, 0, 0); LLAVE.scale.setScalar(1);
  key.position.copy(pK); tag.position.copy(pT);
  const yaw = Math.atan2(camera.position.x - pK.x, camera.position.z - pK.z);
  key.rotation.set(0, yaw, 0); tag.rotation.set(0, yaw, 0); key.scale.setScalar(s); tag.scale.setScalar(s);
  _a.subVectors(pT, pK); const L = Math.max(0.002, _a.length());
  piolin.position.copy(pK).addScaledVector(_a, 0.5); piolin.scale.set(s, L, s);
  piolin.quaternion.setFromUnitVectors(V3(0, 1, 0), _a.normalize());
}
// ---- la orden de trabajo de papel (en la mano de Óscar) ----
const ordenT = lienzo(300, 420, (x, w, h) => {
  x.fillStyle = "#f6f5f0"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 56);
  x.fillStyle = "#efeee5"; x.font = F(800, 30); x.textBaseline = "middle"; x.fillText("ORDEN 1.612", 20, 29);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(20, 110 + i * 46); x.lineTo(w - 20, 110 + i * 46); x.stroke(); }
  x.fillStyle = "#16243d"; x.font = CAVF(40); x.fillText("Pastillas y discos", 22, 96); x.fillText("Mano de obra", 22, 142);
  x.font = CAVF(54); x.fillStyle = "#0b1220"; x.fillText("$ 18.400", 70, 360);
});
const ORDEN = new THREE.Group(); scene.add(ORDEN);
{ const p = plano(0.12, 0.168, ordenT, 0, 0, 0); p.material.side = THREE.DoubleSide; ORDEN.add(p); }
// ---- la factura de Hugo (papel) ----
const facturaT = lienzo(300, 420, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.font = F(900, 40); x.textBaseline = "middle"; x.fillText("FACTURA", 22, 46);
  x.font = F(700, 24); x.fillStyle = "#1f3254"; x.fillText("Hugo · Repuestos", 22, 90);
  x.strokeStyle = "#d9d7c9"; x.lineWidth = 3; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(22, 140 + i * 40); x.lineTo(w - 22, 140 + i * 40); x.stroke(); }
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("$ 64.000", 22, 372);
});
const FACTURA = new THREE.Group(); scene.add(FACTURA);
{ const p = plano(0.13, 0.182, facturaT, 0, 0, 0); p.material.side = THREE.DoubleSide; FACTURA.add(p); }
// ---- la carpeta de facturas de Hugo (bajo el brazo) ----
const CARPETA = caja(0.25, 0.32, 0.025, M.navy3, 0, 0, 0, 0.01); scene.add(CARPETA);
// ---- la pizarra "ME TRANSFIEREN" (pared del fondo, arriba del banco): blanca, marco de aluminio; se escribe por t ----
const PIZ = { x: 4.8, y: 1.78, z: ZF + 0.125, W: 1.78, H: 1.12 };
const PIZ_LINEAS = [["Walter", "18.400"], ["Graciela", "9.200"], ["Daniel", "31.500"], ["Sergio", "12.700"]];
const pizT = lienzo(1600, 1008, () => {});
let clavePiz = "";
// n renglones escritos, el renglón n a medio escribir (frac), total (0..1), borrado (0..1: la manga pasa de izq. a der.)
function dibujarPizarra(n, frac, total, borrado) {
  const k = `${n}|${frac.toFixed(2)}|${total.toFixed(2)}|${borrado.toFixed(2)}`; if (k === clavePiz) return; clavePiz = k;
  const { x } = pizT.userData, w = 1600, h = 1008;
  x.fillStyle = "#fbfbf8"; x.fillRect(0, 0, w, h);
  x.textBaseline = "alphabetic"; x.textAlign = "left";
  x.fillStyle = "#16243d"; x.font = CAVF(150); x.fillText("ME TRANSFIEREN", 90, 160);
  x.fillRect(90, 186, 940, 12);
  const ren = (i, u) => {
    const [a, b] = PIZ_LINEAS[i], y = 318 + i * 136;
    x.save(); x.beginPath(); x.rect(0, y - 130, 140 + 1360 * u, 160); x.clip();
    x.fillStyle = "#16243d"; x.font = CAVF(124); x.fillText(a, 120, y); x.textAlign = "right"; x.fillText("$ " + b, 1490, y); x.textAlign = "left";
    x.fillStyle = "#5d6b80"; x.fillRect(560, y - 34, 520, 7);
    x.restore();
  };
  for (let i = 0; i < Math.min(n, 4); i++) ren(i, 1);
  if (n < 4 && frac > 0) ren(n, frac);
  if (total > 0) {
    x.save(); x.beginPath(); x.rect(0, 0, 140 + 1400 * total, h); x.clip();
    x.fillStyle = "#c7655b"; x.fillRect(900, 862, 600, 10);
    x.font = CAVF(132); x.textAlign = "right"; x.fillText("TOTAL $ 71.800", 1500, 976); x.textAlign = "left";
    x.restore();
  }
  if (borrado > 0) {
    // la manga barre de izquierda a derecha: queda un velo gris de marcador mal borrado
    const bx = w * borrado;
    x.fillStyle = "#fbfbf8"; x.fillRect(0, 0, bx, h);
    x.fillStyle = "rgba(93,107,128,0.10)"; for (let i = 0; i < 9; i++) x.fillRect(0, 120 + i * 98, bx, 22);
  }
  pizT.needsUpdate = true;
}
const PIZARRA = new THREE.Group(); PIZARRA.position.set(PIZ.x, PIZ.y, PIZ.z); scene.add(PIZARRA);
{
  PIZARRA.add(caja(PIZ.W + 0.08, PIZ.H + 0.08, 0.03, mat(0xb4b8bf, 0.35, { metalness: 0.5 }), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(PIZ.W, PIZ.H), new THREE.MeshStandardMaterial({ map: pizT, roughness: 0.35 })); p.position.z = 0.017; p.receiveShadow = true; PIZARRA.add(p);
  PIZARRA.add(caja(PIZ.W * 0.6, 0.03, 0.07, mat(0xb4b8bf, 0.35, { metalness: 0.5 }), 0, -PIZ.H / 2 - 0.04, 0.04, 0.008));   // la bandejita
  sombras(PIZARRA);
}
const pizW = (u, v) => V3(PIZ.x + (u - 0.5) * PIZ.W, PIZ.y + (0.5 - v) * PIZ.H, PIZ.z + 0.02);   // u, v del lienzo (0..1) → mundo
// el marcador (navy con tapa verde) en la mano de Maxi
const MARCADOR = new THREE.Group(); scene.add(MARCADOR);
{ MARCADOR.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 12), M.navy, 0, 0, 0)); MARCADOR.add(mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.035, 12), M.g, 0, 0.065, 0)); MARCADOR.add(mesh(new THREE.ConeGeometry(0.009, 0.02, 10), M.navy, 0, -0.068, 0).rotateX(Math.PI)); sombras(MARCADOR); }
// el mate de Maxi
const MATE = crearMate(); scene.add(MATE);
// ---- la libreta de bolsillo de Hugo: tapa gris, espiral arriba, la hoja con el mismo título ----
const libT = lienzo(600, 820, () => {});
let claveLib = "";
const LIB_N = ["Taller Carlos", "Gomería Pepe", "Mecánica Luis", "Taller Néstor"];
function dibujarLibreta(oscarU, tacha) {
  const k = `${oscarU.toFixed(2)}|${tacha.toFixed(2)}`; if (k === claveLib) return; claveLib = k;
  const { x } = libT.userData, w = 600, h = 820;
  x.fillStyle = "#fbf8ec"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#c9d3e2"; x.lineWidth = 3; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(30, 250 + i * 86); x.lineTo(w - 30, 250 + i * 86); x.stroke(); }
  x.textBaseline = "alphabetic"; x.fillStyle = "#16243d"; x.font = CAVF(84); x.textAlign = "center"; x.fillText("ME TRANSFIEREN", w / 2, 150); x.fillRect(70, 168, w - 140, 7);
  x.textAlign = "left"; x.font = CAVF(70);
  LIB_N.forEach((n, i) => { x.fillStyle = "#1f3254"; x.fillText(`${i + 1}. ${n}`, 46, 238 + i * 86); });
  if (oscarU > 0) { x.save(); x.beginPath(); x.rect(0, 238 + 4 * 86 - 80, 46 + 470 * oscarU, 110); x.clip(); x.fillStyle = "#0b1220"; x.font = CAVF(82); x.fillText("5. Óscar", 46, 238 + 4 * 86 + 4); x.restore(); }
  if (tacha > 0) { x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(40, 238 + 4 * 86 - 22); x.lineTo(40 + 300 * tacha, 238 + 4 * 86 - 26); x.stroke(); }
  libT.needsUpdate = true;
}
const LIBRETA = new THREE.Group(); scene.add(LIBRETA);
const LIB = { W: 0.1, H: 0.137 };
{
  LIBRETA.add(caja(LIB.W + 0.008, LIB.H + 0.006, 0.006, mat(0x8f969f, 0.7), 0, 0, -0.004, 0.004));
  const hoja = plano(LIB.W, LIB.H, libT, 0, 0, 0.0005); hoja.castShadow = false; LIBRETA.add(hoja); LIBRETA.userData.hoja = hoja;
  for (let i = 0; i < 9; i++) LIBRETA.add(mesh(new THREE.TorusGeometry(0.0045, 0.0012, 5, 10), M.acero, -LIB.W / 2 + 0.01 + i * 0.01, LIB.H / 2 + 0.002, 0));
  sombras(LIBRETA);
}
const BIROME = crearLapicera(); scene.add(BIROME);
// ---- autos de afuera: el de Graciela (sedán crema), la camioneta de Daniel, el furgón de Hugo ("REPUESTOS") ----
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); scene.add(autoG);
const autoD = crearAuto(0x9fb3cc, "SDA 6182", { util: true }); scene.add(autoD);
const furgon = crearAuto(0xf2f2ee, "SDB 3381", { util: true }); scene.add(furgon);
{
  const repT = lienzo(512, 120, (x, w, h) => { x.fillStyle = "#f2f2ee"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "REPUESTOS", 900, 96, w - 30); x.fillText("REPUESTOS", w / 2, h / 2 + 4); x.fillStyle = "#5ce611"; x.fillRect(30, h - 14, w - 60, 10); });
  const L2 = furgon.userData.L;
  for (const sx of [-1, 1]) { const p = plano(1.35, 0.32, repT, sx * (0.756), 1.05, -L2 / 2 + 0.84); p.rotation.y = sx * Math.PI / 2; furgon.add(p); }
}
// ---- el auto de Walter (abajo, adentro, mirando al portón) ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true }); scene.add(autoW);
const CAR_P = { x: 1.15, z: -3.15 };
// ---- la silla de plástico (Graciela espera en Q2) ----
const SILLA_P = { x: 2.35, z: -2.75, giro: 0.35 };
const silla = crearSilla(); silla.position.set(SILLA_P.x, 0, SILLA_P.z); silla.rotation.y = SILLA_P.giro; scene.add(silla);

// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const pantOT = lienzo(600, 1200, () => {}), pantWT = lienzo(600, 1200, () => {}), pantDT = lienzo(600, 1200, () => {}), pantHT = lienzo(600, 1200, () => {});
const celO = crearCelular(pantOT, MARCA.navy3, 0.075, 0.152); scene.add(celO);
const celW = crearCelular(pantWT, 0x3a3f4a, 0.075, 0.152); scene.add(celW);
const celD = crearCelular(pantDT, MARCA.gd, 0.075, 0.152); scene.add(celD);
const celH = crearCelular(pantHT, 0x6b3f2e, 0.075, 0.152); scene.add(celH);
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const barraCel = (x, w) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 44); x.fillStyle = "#efeee5"; x.font = F(700, 26); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("18:30", 22, 23); };
// ---- Óscar · la app del banco (genérica, sin marca): el circulito de actualizar gira y el contenido baja con el pulgar ----
function dibujarBanco(ang, baja) {
  const k = `b|${Math.round(ang * 10)}|${Math.round(baja)}`; if (yaDib(pantOT, k)) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); barraCel(x, w);
  x.fillStyle = "#16243d"; x.fillRect(0, 44, w, 150); x.fillStyle = "#efeee5"; x.font = F(900, 54); x.textBaseline = "middle"; x.fillText("Mi banco", 30, 120);
  const y0 = 194 + baja;
  // el circulito
  if (baja > 4 || ang > 0) { const cx = w / 2, cy = 194 + Math.max(40, baja * 0.55); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, 30, ang, ang + 4.6); x.stroke(); }
  x.fillStyle = "#ffffff"; rr(x, 22, y0 + 30, w - 44, 210, 26);
  x.fillStyle = "#1f3254"; x.font = F(700, 36); x.fillText("Saldo", 50, y0 + 84);
  x.fillStyle = "#c7655b"; x.font = F(900, 92); x.fillText("$ 9.300", 50, y0 + 176);
  x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("Movimientos", 30, y0 + 300);
  const mov = (i, a, b, c) => { const y = y0 + 340 + i * 150; x.fillStyle = "#ffffff"; rr(x, 22, y, w - 44, 132, 22); x.fillStyle = "#5d6b80"; x.font = F(700, 30); x.fillText(a, 46, y + 38); x.fillStyle = "#0b1220"; x.font = F(800, 36); x.fillText(b, 46, y + 92); x.textAlign = "right"; x.fillStyle = "#c7655b"; x.font = F(900, 38); x.fillText(c, w - 46, y + 92); x.textAlign = "left"; };
  mov(0, "Jue 26/11", "Pago a proveedor", "−$ 12.400"); mov(1, "Mié 25/11", "Luz", "−$ 3.180"); mov(2, "Mar 24/11", "Alquiler", "−$ 38.000");
  pantOT.needsUpdate = true;
}
// ---- Óscar · transferir $ 64.000 a Hugo (Q4) ----
function dibujarTransferir(enviado) {
  if (yaDib(pantOT, `t|${enviado}`)) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); barraCel(x, w);
  x.fillStyle = "#16243d"; x.fillRect(0, 44, w, 150); x.fillStyle = "#efeee5"; x.font = F(900, 54); x.textBaseline = "middle"; x.fillText("Transferir", 30, 120);
  x.fillStyle = "#ffffff"; rr(x, 22, 230, w - 44, 300, 26); x.fillStyle = "#1f3254"; x.font = F(700, 36); x.fillText("A: Hugo · Repuestos", 50, 290);
  x.fillStyle = "#0b1220"; x.font = F(900, 96); x.fillText("$ 64.000", 50, 420);
  if (!enviado) { x.fillStyle = "#5ce611"; rr(x, 40, 600, w - 80, 130, 65); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.textAlign = "center"; x.fillText("Confirmar", w / 2, 667); x.textAlign = "left"; }
  else { x.fillStyle = "#5ce611"; rr(x, 40, 600, w - 80, 130, 30); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Enviado", 80, 667); tick(x, 80 + x.measureText("Enviado").width + 50, 667, 30); }
  pantOT.needsUpdate = true;
}
// ---- un chat genérico (no es WhatsApp: sin logo ni su verde): cabecera "Mecánica Óscar" y burbujas ----
function chatCab(x, w) {
  barraCel(x, w); x.fillStyle = "#16243d"; x.fillRect(0, 44, w, 120);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(70, 104, 38, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 34); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MÓ", 70, 106);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 42); x.fillText("Mecánica Óscar", 126, 104);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 164, w, 1036);
}
// ---- Walter · el detalle de la orden con "Pagar" (Q1) · estado: 0 detalle, 1 el botón apretado, 2 "Pago recibido ✓" ----
function dibujarWalter(estado) {
  if (yaDib(pantWT, `w|${estado}`)) return;
  const { x } = pantWT.userData, w = 600;
  chatCab(x, w);
  x.fillStyle = "#ffffff"; rr(x, 22, 196, w - 70, 744, 28);
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textBaseline = "middle"; x.fillText("Tu auto está pronto", 46, 252); tick(x, 506, 252, 22);
  x.fillStyle = "#1f3254"; x.font = F(700, 32); x.fillText("SBC 4127 · Orden 1.612", 46, 310);
  const fila = (y, a, b) => { x.fillStyle = "#1f3254"; x.font = F(700, 34); x.fillText(a, 46, y); x.textAlign = "right"; x.fillStyle = "#0b1220"; x.font = F(800, 36); x.fillText(b, w - 72, y); x.textAlign = "left"; };
  fila(380, "Pastillas y discos", "$ 9.800"); fila(436, "Mano de obra", "$ 8.600");
  x.fillStyle = "#d9d7c9"; x.fillRect(46, 474, w - 118, 4);
  x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Total", 46, 530); x.textAlign = "right"; x.fillText("$ 18.400", w - 72, 530); x.textAlign = "left";
  x.fillStyle = estado >= 1 ? "#3fa60a" : "#5ce611"; rr(x, 46, 584, w - 118, 120, 60); x.fillStyle = "#0b1220"; x.font = F(900, 54); x.textAlign = "center"; x.fillText("Pagar", (w - 24) / 2, 646);
  x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(46, 728, w - 118, 104, 52); x.stroke(); x.font = F(800, 34); x.fillStyle = "#16243d"; x.fillText("Datos para transferir", (w - 24) / 2, 782); x.textAlign = "left";
  if (estado >= 2) { x.fillStyle = "#5ce611"; rr(x, 70, 970, w - 92, 150, 28); x.fillStyle = "#0b1220"; x.font = F(900, 48); x.fillText("Pago recibido", 100, 1026); tick(x, 100 + x.measureText("Pago recibido").width + 40, 1026, 26); x.font = F(700, 32); x.fillText("$ 18.400 · Orden 1.612", 100, 1084); }
  pantWT.needsUpdate = true;
}
// ---- Daniel · el recordatorio amable (Q2) · 0, 1 apretado, 2 pagado ----
function dibujarDaniel(estado) {
  if (yaDib(pantDT, `d|${estado}`)) return;
  const { x } = pantDT.userData, w = 600;
  chatCab(x, w);
  x.fillStyle = "#ffffff"; rr(x, 22, 196, w - 70, 640, 28);
  x.fillStyle = "#0b1220"; x.font = F(800, 42); x.textBaseline = "middle";
  ["Hola Daniel, ¿cómo anda", "la camioneta?", "Te quedó pendiente la", "orden 1.598:"].forEach((l, i) => x.fillText(l, 46, 254 + i * 58));
  x.font = F(900, 74); x.fillText("$ 31.500", 46, 520);
  x.font = F(700, 36); x.fillStyle = "#1f3254"; x.fillText("Cuando puedas:", 46, 604);
  x.fillStyle = estado >= 1 ? "#3fa60a" : "#5ce611"; rr(x, 46, 660, w - 118, 120, 60); x.fillStyle = "#0b1220"; x.font = F(900, 54); x.textAlign = "center"; x.fillText("Pagar", (w - 24) / 2, 722); x.textAlign = "left";
  if (estado >= 2) { x.fillStyle = "#5ce611"; rr(x, 70, 880, w - 92, 150, 28); x.fillStyle = "#0b1220"; x.font = F(900, 48); x.fillText("Pago recibido", 100, 936); tick(x, 100 + x.measureText("Pago recibido").width + 40, 936, 26); x.font = F(700, 32); x.fillText("$ 31.500 · Orden 1.598", 100, 994); }
  pantDT.needsUpdate = true;
}
// ---- Hugo · la notificación de la transferencia (Q4) ----
function dibujarHugo(llego) {
  if (yaDib(pantHT, `h|${llego}`)) return;
  const { x } = pantHT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(300, 150); x.fillText("9:01", w / 2, 230); x.font = F(700, 34); x.fillText("lunes 30 de noviembre", w / 2, 330);
  if (llego) {
    x.fillStyle = "#efeee5"; rr(x, 28, 440, w - 56, 330, 34);
    x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 34); x.fillText("Mi banco · ahora", 60, 500);
    x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("Transferencia recibida", 60, 570);
    x.font = F(900, 84); x.fillText("$ 64.000", 60, 662); x.font = F(700, 36); x.fillStyle = "#1f3254"; x.fillText("Mecánica Óscar", 60, 730); tick(x, 60 + x.measureText("Mecánica Óscar").width + 40, 730, 24);
  }
  x.textAlign = "left"; pantHT.needsUpdate = true;
}
// ---- la tablet del banco (en el atril): la orden 1.612 · Cerrar orden y enviar → Enviada → Pagado ✓; 1.613; Por cobrar $ 0 ----
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); scene.add(tabletBanco);
function dibujarOrdenTablet(estado, orden = "1.612") {
  // estado: 0 abierta (botón), 1 apretado, 2 enviada (esperando pago), 3 pagado
  if (yaDib(pantBancoT, `o|${estado}|${orden}`)) return;
  const { x } = pantBancoT.userData, w = 960, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  const g = orden === "1.613";
  cabecera(x, w, 200, `Orden ${orden}`, g ? "Graciela · aceite y filtros" : "SBC 4127 · Walter");
  const fila = (y, a, b) => { x.fillStyle = "#ffffff"; rr(x, 26, y, w - 52, 130, 26); x.fillStyle = "#0b1220"; x.font = F(800, 54); x.textBaseline = "middle"; x.fillText(a, 56, y + 66); x.textAlign = "right"; x.font = F(900, 58); x.fillText(b, w - 56, y + 66); x.textAlign = "left"; };
  if (g) { fila(240, "Aceite y filtros", "$ 5.100"); fila(390, "Mano de obra", "$ 4.100"); } else { fila(240, "Pastillas y discos", "$ 9.800"); fila(390, "Mano de obra", "$ 8.600"); }
  x.fillStyle = "#16243d"; rr(x, 26, 540, w - 52, 150, 26); x.fillStyle = "#efeee5"; x.font = F(900, 70); x.fillText("Total", 56, 616); x.textAlign = "right"; x.fillText(g ? "$ 9.200" : "$ 18.400", w - 56, 616); x.textAlign = "left";
  if (estado <= 1) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 40, 760, w - 80, 190, 95); x.fillStyle = "#0b1220"; x.font = F(900, 64); x.textAlign = "center"; x.fillText("Cerrar orden", w / 2, 830); x.font = F(800, 50); x.fillText("y enviar al cliente", w / 2, 892); x.textAlign = "left"; }
  else if (estado === 2) { x.fillStyle = "#ffffff"; rr(x, 26, 760, w - 52, 300, 30); x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("Enviada al cliente", 60, 840); tick(x, 60 + x.measureText("Enviada al cliente").width + 56, 840, 34); x.fillStyle = "#5d6b80"; x.font = F(700, 52); x.fillText("Esperando el pago…", 60, 950); }
  else { x.fillStyle = "#5ce611"; rr(x, 26, 760, w - 52, 330, 30); x.fillStyle = "#0b1220"; x.font = F(900, 120); x.fillText("Pagado", 66, 880); tick(x, 66 + x.measureText("Pagado").width + 80, 880, 62); x.font = F(800, 56); x.fillText(g ? "18:41 · ya podés dar la llave" : "18:31 · ya podés dar la llave", 66, 1010, w - 120); }
  pantBancoT.needsUpdate = true;
}
function dibujarCeroTablet() {
  if (yaDib(pantBancoT, "cero")) return;
  const { x } = pantBancoT.userData, w = 960, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cabecera(x, w, 200, "Por cobrar", "Noviembre");
  x.fillStyle = "#16243d"; rr(x, 26, 250, w - 52, 460, 30); x.fillStyle = "#5ce611"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 260); x.fillText("$ 0", w / 2, 480); x.textAlign = "left";
  x.fillStyle = "#ffffff"; rr(x, 26, 750, w - 52, 170, 30); x.fillStyle = "#0b1220"; x.font = F(800, 60); x.fillText("Pagadas", 56, 836); x.textAlign = "right"; x.font = F(900, 70); x.fillText("4 de 4", w - 140, 836); x.textAlign = "left"; tick(x, w - 86, 836, 34);
  pantBancoT.needsUpdate = true;
}
// ---- la tablet de mano (Q3): el panel "Por cobrar": cada renglón pasa a Pagado, el total baja a $ 0 ----
const pantTabT = lienzo(900, 1280, () => {});
const tabletO = new THREE.Group(); scene.add(tabletO);
{ tabletO.add(caja(0.235, 0.33, 0.014, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.31), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0075; tabletO.add(p); sombras(tabletO); }
const COBRAR = [["Walter", 18400], ["Graciela", 9200], ["Daniel", 31500], ["Sergio", 12700]];
function dibujarPorCobrar(n, total) {
  if (yaDib(pantTabT, `p|${n}|${total}`)) return;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 170, "Por cobrar");
  COBRAR.forEach(([nom, m], i) => {
    const y = 196 + i * 172, ok = i < n;
    x.fillStyle = ok ? "#dff7cf" : "#ffffff"; rr(x, 24, y, w - 48, 154, 28);
    x.fillStyle = "#0b1220"; x.font = F(900, 62); x.textBaseline = "middle"; x.fillText(nom, 50, y + 54);
    x.fillStyle = "#1f3254"; x.font = F(700, 48); x.fillText("$ " + pesos(m), 50, y + 116);
    if (ok) { x.fillStyle = "#3fa60a"; x.font = F(900, 56); x.textAlign = "right"; x.fillText("Pagado", w - 120, y + 80); x.textAlign = "left"; tick(x, w - 76, y + 80, 34); }
    else { x.fillStyle = "#c7655b"; x.font = F(800, 50); x.textAlign = "right"; x.fillText("debe", w - 56, y + 80); x.textAlign = "left"; }
  });
  x.fillStyle = "#16243d"; x.fillRect(0, 900, w, 380);
  x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(800, 58); x.fillText("Te deben", w / 2, 970);
  x.fillStyle = total > 0 ? "#c7655b" : "#5ce611"; x.font = F(900, 170); x.fillText("$ " + pesos(total), w / 2, 1110);
  if (total === 0) { x.fillStyle = "#efeee5"; x.font = F(700, 44); x.fillText("Repuestos que pusiste vos: recuperados ✓", w / 2, 1222, w - 40); }
  x.textAlign = "left"; pantTabT.needsUpdate = true;
}
