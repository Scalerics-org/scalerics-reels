
// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- el cuaderno de retiros: A4 apaisado (a escala de dibujito), espiral arriba, tapas navy gastadas, la hoja de la cuenta
// de Mónica con columnas FECHA · MATERIAL · $ · RETIRÓ · FIRMA. El lienzo se dibuja en unidades de 2560 x 1828 (x1,2).
const CUA = { w: 0.56, d: 0.4 };
const LW = 2560, LH = 1828, LK = 1.2;
const TINTA = "#22325a";
const FILAS_C = [
  ["12/11", "40 bolsas portland", "20.800", "Pepe"],
  ["18/11", "12 hierros del 8", "4.560", "el del gorrito"],
  ["22/11", "3 m³ arena gruesa", "7.200", "ídem"],
  ["27/11", "2 m³ pedregullo", "5.800", "el de la camioneta"],
];
const filaY = (i) => 420 + i * 215;          // centro del renglón i (el 4 es el de Pepe del 30/11, abajo del total)
const FILA5_Y = 1500, TOTAL_Y = 1262;
const CAV_A = (x, txt, px, ancho) => { let s = px; x.font = CAV(s); while (x.measureText(txt).width > ancho && s > 40) { s -= 4; x.font = CAV(s); } return s; };
// la firma resorte: un garabato en espiral (cicloide alargada: bucles parados que avanzan), n vueltas y una cola; p = 0..1
function resorte(x, cx, cy, p = 1, { n = 7, ancho = 400, alto = 62, lw = 10, color = TINTA } = {}) {
  if (p <= 0) return;
  const S = Math.PI * 2 * n, a = ancho / S, b = 46, x0 = cx - ancho / 2 - 30;
  const pts = [[x0 - 40, cy + 30]];
  for (let i = 0; i <= 260; i++) { const s = (i / 260) * S; pts.push([x0 + a * s - b * Math.sin(s) + 20, cy - alto * Math.cos(s) * 0.9 + 8 * Math.sin(s * 0.5) * 0]); }
  const xf = pts[pts.length - 1][0]; pts.push([xf + 50, cy + 40], [xf + 120, cy + 20], [xf + 170, cy - 30]);
  const N = Math.max(2, Math.round(pts.length * cl(p)));
  x.strokeStyle = color; x.lineWidth = lw; x.lineCap = "round"; x.lineJoin = "round";
  x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < N; i++) x.lineTo(pts[i][0], pts[i][1]); x.stroke();
  return pts[N - 1];
}
// el punto de la birome mientras firma (en unidades del lienzo), para la mano de Pepe
function puntaResorte(cx, cy, p, n = 7, ancho = 400, alto = 62) {
  const S = Math.PI * 2 * n, a = ancho / S, b = 46, x0 = cx - ancho / 2 - 30, s = cl(p) * S;
  return [x0 + a * s - b * Math.sin(s) + 20, cy - alto * Math.cos(s) * 0.9];
}
const cuaT = lienzo(Math.round(LW * LK), Math.round(LH * LK), () => {});
let claveCua = "";
// e = { circ: [k0..k3], tacha: k, fila5: 0/1, firma5: k }
function dibujarCuaderno(e) {
  const k = JSON.stringify(e); if (k === claveCua) return; claveCua = k;
  const x = cuaT.userData.x; x.save(); x.setTransform(LK, 0, 0, LK, 0, 0);
  x.fillStyle = "#f1eee2"; x.fillRect(0, 0, LW, LH);
  // el polvo de portland (manchas grises) y la esquina gastada
  x.fillStyle = "rgba(140,138,128,0.16)"; for (const [cx, cy, r] of [[2380, 1700, 150], [160, 1640, 120], [980, 1690, 90], [2470, 260, 70]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.6, 0.4, 0, 7); x.fill(); }
  x.fillStyle = "rgba(140,138,128,0.1)"; x.beginPath(); x.ellipse(1700, 1380, 260, 90, -0.2, 0, 7); x.fill();
  // los agujeros de la espiral
  x.fillStyle = "#c9c6b8"; for (let i = 0; i < 22; i++) { x.beginPath(); x.arc(70 + i * 115, 34, 13, 0, 7); x.fill(); }
  // los renglones
  x.strokeStyle = "#a9b4c8"; x.lineWidth = 4; for (let y = 530; y < LH - 20; y += 215) { x.beginPath(); x.moveTo(30, y); x.lineTo(LW - 30, y); x.stroke(); }
  x.strokeStyle = "#d8a7a0"; x.lineWidth = 4; x.beginPath(); x.moveTo(300, 210); x.lineTo(300, LH - 20); x.stroke();
  // el encabezado impreso y la cuenta a mano
  x.fillStyle = "#16243d"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 78); x.fillText("RETIROS A CUENTA", 60, 128);
  x.fillStyle = TINTA; x.textAlign = "right"; x.font = CAV(118); x.fillText("Casa Mónica · Noviembre", LW - 60, 128);
  x.fillStyle = "#16243d"; x.textAlign = "left"; x.font = F(800, 50);
  for (const [t, cx] of [["FECHA", 60], ["MATERIAL", 330], ["$", 1250], ["RETIRÓ", 1400], ["FIRMA", 2030]]) x.fillText(t, cx, 268);
  x.fillStyle = "#16243d"; x.fillRect(30, 306, LW - 60, 7);
  // los renglones de noviembre
  const fila = ([f, m, pesos, ret], y, firma = 1, nFirma = 7) => {
    x.fillStyle = TINTA; x.textAlign = "left"; x.font = CAV(108); x.fillText(f, 50, y + 6);
    CAV_A(x, m, 108, 860); x.fillText(m, 330, y + 6);
    x.textAlign = "right"; x.font = CAV(112); x.fillText(pesos, 1360, y + 6);
    x.textAlign = "left"; CAV_A(x, ret, 108, 600); x.fillText(ret, 1400, y + 6);
    resorte(x, 2265, y + 2, firma, { n: nFirma });
  };
  FILAS_C.forEach((r, i) => fila(r, filaY(i)));
  // el total del mes
  x.fillStyle = "#16243d"; x.textAlign = "left"; x.font = F(900, 66); x.fillText("TOTAL", 330, TOTAL_Y + 4);
  x.fillStyle = TINTA; x.textAlign = "right"; x.font = CAV(150); x.fillText("38.360", 1360, TOTAL_Y + 8);
  x.strokeStyle = TINTA; x.lineWidth = 6; x.beginPath(); x.moveTo(980, TOTAL_Y + 70); x.lineTo(1380, TOTAL_Y + 66); x.stroke();
  // los círculos rojo apagado (P2): uno por renglón, trazo grueso
  (e.circ || []).forEach((p, i) => {
    if (p <= 0) return; const y = filaY(i);
    x.strokeStyle = "#c7655b"; x.lineWidth = 13; x.lineCap = "round";
    x.beginPath(); x.ellipse(1290, y + 4, 1255, 104, -0.012 * (i % 2 ? 1 : -1), Math.PI * 0.95, Math.PI * 0.95 + Math.PI * 2.06 * cl(p)); x.stroke();
  });
  // el tachón del total (P4): dos rayas
  if (e.tacha > 0) {
    x.strokeStyle = "#c7655b"; x.lineWidth = 20; x.lineCap = "round";
    const u1 = cl(e.tacha * 2), u2 = cl(e.tacha * 2 - 1);
    x.beginPath(); x.moveTo(930, TOTAL_Y + 40); x.lineTo(930 + 480 * u1, TOTAL_Y + 40 - 70 * u1); x.stroke();
    if (u2 > 0) { x.beginPath(); x.moveTo(930, TOTAL_Y - 30); x.lineTo(930 + 480 * u2, TOTAL_Y - 30 + 70 * u2); x.stroke(); }
  }
  // el renglón nuevo del 30/11 (P6): Pepe, y la firma que se dibuja
  if (e.fila5) fila(["30/11", "40 bolsas portland", "20.800", "Pepe"], FILA5_Y, e.firma5 ?? 0, 8);
  x.restore(); cuaT.needsUpdate = true;
}
dibujarCuaderno({ circ: [] });
const CUAD = new THREE.Group(); scene.add(CUAD);
{
  const tapa = mesh(rbox(CUA.w + 0.014, 0.012, CUA.d + 0.014, 0.005, 2), M.navy3, 0, -0.011, 0); CUAD.add(tapa);
  const hojas = mesh(rbox(CUA.w, 0.009, CUA.d, 0.003, 1), mat(0xe8e5d8, 0.9), 0, -0.004, 0); CUAD.add(hojas);
  const hoja = new THREE.Mesh(new THREE.PlaneGeometry(CUA.w, CUA.d), new THREE.MeshStandardMaterial({ map: cuaT, roughness: 0.85 })); hoja.rotation.x = -Math.PI / 2; hoja.position.y = 0.0008; hoja.receiveShadow = true; CUAD.add(hoja);
  // la esquina de la tapa doblada (abajo a la derecha, del lado de quien lee)
  const esq = mesh(new THREE.BoxGeometry(0.06, 0.004, 0.06), M.navy3, CUA.w / 2 - 0.012, -0.002, CUA.d / 2 + 0.006); esq.rotation.set(0.25, 0.785, 0.2); CUAD.add(esq);
  const mEsp = mat(0xb4b8bf, 0.35, { metalness: 0.5 });
  for (let i = 0; i < 22; i++) { const r = mesh(new THREE.TorusGeometry(0.012, 0.0024, 6, 16), mEsp, -CUA.w / 2 + (70 + i * 115) / LW * CUA.w, 0.0, -CUA.d / 2 - 0.004); r.rotation.y = Math.PI / 2; CUAD.add(r); }
  sombras(CUAD);
}
// punto del lienzo (unidades 2560 x 1828) → mundo, sobre la hoja
const cuaPunto = (px, py, sobre = 0.002) => { CUAD.updateMatrixWorld(true); return CUAD.localToWorld(V3((px / LW - 0.5) * CUA.w, sobre, (py / LH - 0.5) * CUA.d)); };
const CUA_NUDO = V3(CUA.w / 2 - 0.01, 0.0, -CUA.d / 2 - 0.006);   // el nudo del piolín en la última vuelta de la espiral
// el cuaderno cerrado en el estante (parte 2): tapa navy, la espiral y la birome colgando del piolín
const CUAD_C = new THREE.Group(); scene.add(CUAD_C);
// ---- la birome navy atada con piolín crema (de gym-prueba) ----
const BIR = new THREE.Group(); scene.add(BIR);
{ BIR.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 10), M.navy3, 0, 0.075, 0)); BIR.add(mesh(new THREE.ConeGeometry(0.0055, 0.016, 10), M.cr3, 0, 0.002, 0).rotateX(Math.PI)); BIR.add(mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.022, 10), M.cr, 0, 0.142, 0)); BIR.scale.setScalar(1.5); sombras(BIR); }
const piolinM = mat(0xe6dfc6, 0.9);
let PIOLIN = null;
function ponerPiolin(a, b, visible = true, cuelga = 0.38) {
  if (PIOLIN) { scene.remove(PIOLIN); PIOLIN.geometry.dispose(); PIOLIN = null; }
  if (!visible) return;
  const m = a.clone().lerp(b, 0.5); const L = a.distanceTo(b); m.y -= Math.max(0.015, cuelga - L) * 0.3;
  const cu = new THREE.CatmullRomCurve3([a, a.clone().lerp(m, 0.5).add(V3(0, -0.006, 0)), m, m.clone().lerp(b, 0.5), b]);
  PIOLIN = new THREE.Mesh(new THREE.TubeGeometry(cu, 24, 0.0024, 5, false), piolinM); PIOLIN.castShadow = true; scene.add(PIOLIN);
}
const birCola = () => { BIR.updateMatrixWorld(true); return BIR.localToWorld(V3(0, 0.15, 0)); };
// la birome apoyada en la mesada, al costado de la hoja (en coordenadas del cuaderno)
function birEnReposo() {
  CUAD.updateMatrixWorld(true);
  BIR.position.copy(CUAD.localToWorld(V3(CUA.w / 2 + 0.05, -0.01, 0.06)));
  BIR.rotation.set(Math.PI / 2, CUAD.rotation.y + 0.25, 0, "YXZ");
}
// la birome firmando: la punta sobre el punto del lienzo, inclinada hacia quien firma (dir: hacia dónde se inclina, mundo)
function birFirmando(px, py, inclY) {
  BIR.position.copy(cuaPunto(px, py, 0.0));
  BIR.rotation.set(0.5, inclY, 0, "YXZ");
}
{
  const c = CUAD_C;
  c.add(caja(CUA.w + 0.014, 0.03, CUA.d + 0.014, M.navy3, 0, 0.015, 0, 0.005));
  const tapaT = lienzo(512, 366, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(60, 120, w - 120, 120); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(78); x.fillText("Retiros", w / 2, 182); x.fillStyle = "rgba(200,198,188,0.25)"; x.beginPath(); x.ellipse(400, 300, 80, 40, 0.3, 0, 7); x.fill(); });
  const tp = plano(CUA.w, CUA.d, tapaT, 0, 0.0305, 0); tp.rotation.x = -Math.PI / 2; c.add(tp);
  const mEsp = mat(0xb4b8bf, 0.35, { metalness: 0.5 });
  for (let i = 0; i < 22; i++) { const r = mesh(new THREE.TorusGeometry(0.016, 0.0024, 6, 16), mEsp, -CUA.w / 2 + (70 + i * 115) / LW * CUA.w, 0.015, -CUA.d / 2 - 0.004); r.rotation.y = Math.PI / 2; c.add(r); }
  // la birome que cuelga del piolín por delante del estante
  const b2 = new THREE.Group(); b2.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 10), M.navy3, 0, 0.075, 0)); b2.add(mesh(new THREE.ConeGeometry(0.0055, 0.016, 10), M.cr3, 0, 0.002, 0).rotateX(Math.PI)); b2.scale.setScalar(1.5); b2.position.set(CUA.w / 2 - 0.03, -0.32, CUA.d / 2 + 0.03); c.add(b2);
  const cu = new THREE.CatmullRomCurve3([V3(CUA.w / 2 - 0.01, 0.015, -CUA.d / 2 - 0.006), V3(CUA.w / 2 + 0.005, 0.02, 0.0), V3(CUA.w / 2 - 0.01, 0.0, CUA.d / 2 + 0.03), V3(CUA.w / 2 - 0.03, -0.32 + 0.225, CUA.d / 2 + 0.03)]);
  c.add(new THREE.Mesh(new THREE.TubeGeometry(cu, 20, 0.0024, 5, false), piolinM));
  c.scale.setScalar(0.85); sombras(c);
}
// ---- el lápiz de carpintero en la mano de Gustavo (P4: tacha el total) ----
const LAPIZ_M = new THREE.Group(); scene.add(LAPIZ_M);
{ const cu = mesh(new THREE.BoxGeometry(0.018, 0.2, 0.009), mat(0xd9b44a, 0.6), 0, 0.1, 0); LAPIZ_M.add(cu); LAPIZ_M.add(mesh(new THREE.ConeGeometry(0.009, 0.03, 4), mat(0xe8dcc0, 0.7), 0, -0.015, 0).rotateX(Math.PI)); sombras(LAPIZ_M); }
// ---- la carretilla de Pepe: cuba navy, rueda negra adelante, mangos de madera; vacía o con bolsas de portland. Origen en
// el piso, debajo del eje de la rueda; adelante = +z; los mangos terminan en z -1,1 ----
function crearCarretilla(cargada = false) {
  const g = new THREE.Group(), cuerpo = new THREE.Group(); g.add(cuerpo);
  const mc = mat(0x1f3254, 0.45, { metalness: 0.25 }), mb = mat(0x2c4268, 0.45, { metalness: 0.25 });
  // la rueda
  const ru = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.085, 28), M.goma, 0, 0.17, 0); ru.rotation.z = Math.PI / 2; cuerpo.add(ru);
  const llanta = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.09, 18), M.cr3, 0, 0.17, 0); llanta.rotation.z = Math.PI / 2; cuerpo.add(llanta);
  // la cuba: fondo y cuatro paredes inclinadas
  const cz = -0.42, cy = 0.5, H = 0.3;
  cuerpo.add(caja(0.42, 0.025, 0.5, mc, 0, cy - H / 2, cz, 0.01));
  const pared = (w, h, x, y, z, rx, rz, ry = 0) => { const p = caja(w, h, 0.025, mc, x, y, z, 0.008); p.rotation.set(rx, ry, rz); cuerpo.add(p); return p; };
  pared(0.62, 0.36, 0, cy, cz + 0.33, -0.75, 0);                     // la de adelante, muy inclinada (la que vuelca)
  pared(0.56, 0.32, 0, cy, cz - 0.3, 0.25, 0);                        // la de atrás
  for (const s of [-1, 1]) { const p = caja(0.66, 0.32, 0.025, mc, s * 0.26, cy, cz, 0.008); p.rotation.set(0, Math.PI / 2, -s * 0.35, "ZYX"); cuerpo.add(p); }
  // el borde de arriba (más oscuro)
  for (const s of [-1, 1]) cuerpo.add(caja(0.035, 0.035, 0.86, mb, s * 0.33, cy + 0.16, cz + 0.06, 0.01));
  cuerpo.add(caja(0.7, 0.035, 0.035, mb, 0, cy + 0.16, cz - 0.38, 0.01)); cuerpo.add(caja(0.7, 0.035, 0.035, mb, 0, cy + 0.12, cz + 0.5, 0.01));
  // los mangos de madera (de la rueda hacia atrás) y los puños
  for (const s of [-1, 1]) {
    const L = 1.28, a = V3(s * 0.07, 0.2, 0.02), b = V3(s * 0.27, 0.5, -1.1);
    const m = mesh(new THREE.CylinderGeometry(0.019, 0.019, L, 10), M.madera, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    m.lookAt(m.position.clone().add(b.clone().sub(a))); m.rotateX(Math.PI / 2); cuerpo.add(m);
    const pu = mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.14, 10), M.goma, b.x, b.y, b.z + 0.04); pu.lookAt(pu.position.clone().add(b.clone().sub(a))); pu.rotateX(Math.PI / 2); cuerpo.add(pu);
    // la pata
    cuerpo.add(caja(0.03, 0.3, 0.03, mb, s * 0.21, 0.17, -0.62, 0.008));
  }
  if (cargada) for (let k = 0; k < 4; k++) { const b = crearBolsaPortland(); b.scale.setScalar(0.88); b.position.set(k % 2 ? 0.03 : -0.03, cy - 0.06 + k * 0.115, cz + (k % 2 ? 0.05 : -0.05)); b.rotation.y = k % 2 ? 0.08 : -0.06; cuerpo.add(b); }
  g.userData.cuerpo = cuerpo;
  return sombras(g);
}
const CARR = crearCarretilla(false); scene.add(CARR);
const CARR_L = crearCarretilla(true); scene.add(CARR_L);
// la pone delante de Pepe (dir = giro de Pepe) y la levanta (lev 0..1: los mangos a la altura de las manos)
function ponerCarretilla(c, x, z, giro, lev = 1) {
  c.position.set(x + Math.sin(giro) * 1.02, 0, z + Math.cos(giro) * 1.02); c.rotation.set(0, giro, 0);
  c.userData.cuerpo.rotation.x = -0.2 * lev;   // gira sobre el eje de la rueda: los mangos suben
}
const punos = (c) => { c.updateMatrixWorld(true); const cu = c.userData.cuerpo; return [cu.localToWorld(V3(0.27, 0.5, -1.1)), cu.localToWorld(V3(-0.27, 0.5, -1.1))]; };
// ---- la billetera de Tito (marrón genérica) ----
const BILLE = new THREE.Group(); scene.add(BILLE);
{ BILLE.add(caja(0.11, 0.022, 0.085, mat(0x6b4a33, 0.8), 0, 0, 0, 0.008)); BILLE.add(caja(0.08, 0.004, 0.02, M.cr2, 0.0, 0.013, 0.02, 0.002)); sombras(BILLE); }
