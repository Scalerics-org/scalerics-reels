
// =====================================================================================================
// EL LOCAL DE "CASA PAO · IMPORTADOS" (piso y = 0)
//   el mostrador a lo largo de z en el origen (0,6 × 1,9; tapa a 0,99): Paola detrás (x = -0,6), el cliente delante (x = 0,72)
//   la pared de la izquierda (x = -1,9) con el estante: las freidoras exhibidas (z -0,8..0,8) y el stock (z -2,4..-0,8)
//   la pared del fondo (z = -3,3) con la puerta a la calle (x -0,55..0,79), por donde asoma el camello; el almanaque a la derecha de la puerta
// =====================================================================================================
const MENTA = 0x8fc7a0, KRAFT = 0xc49a6c, AZULF = 0x2c4268;
const LOC = new THREE.Group(); scene.add(LOC);
const TOP = 0.99, PX0 = -1.9, PX1 = 3.3, PZ0 = -3.3, PZ1 = 7.6, ALTO = 3.4;
const PUERTA = { x: 0.12, w: 1.34, h: 2.36 };
const nombreT = lienzo(2048, 256, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CASA PAO · IMPORTADOS", 900, 170, w - 160); x.fillText("CASA PAO · IMPORTADOS", w / 2, h / 2 + 8);
});
const paredM = mat(0xe9e7dc, 0.92);
{
  // piso de baldosa crema
  const bal = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#e4e0d2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c9c4b2"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo((i * w) / 4, 0); x.lineTo((i * w) / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, (i * h) / 4); x.lineTo(w, (i * h) / 4); x.stroke(); } });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(4, 10);
  const piso = plano(PX1 - PX0, PZ1 - PZ0, bal, (PX0 + PX1) / 2, 0, (PZ0 + PZ1) / 2); piso.rotation.x = -Math.PI / 2; piso.material.roughness = 0.85; LOC.add(piso);
  // paredes: izquierda (x = PX0), derecha (x = PX1), frente (z = PZ1), fondo (z = PZ0) con el vano de la puerta
  const pa = mesh(new THREE.PlaneGeometry(PZ1 - PZ0, ALTO), paredM, PX0, ALTO / 2, (PZ0 + PZ1) / 2); pa.rotation.y = Math.PI / 2; LOC.add(pa);
  const pr = mesh(new THREE.PlaneGeometry(PZ1 - PZ0, ALTO), paredM, PX1, ALTO / 2, (PZ0 + PZ1) / 2); pr.rotation.y = -Math.PI / 2; LOC.add(pr);
  const pf = mesh(new THREE.PlaneGeometry(PX1 - PX0, ALTO), paredM, (PX0 + PX1) / 2, ALTO / 2, PZ1); pf.rotation.y = Math.PI; LOC.add(pf);
  const xa = PUERTA.x - PUERTA.w / 2, xb = PUERTA.x + PUERTA.w / 2;
  LOC.add(mesh(new THREE.PlaneGeometry(xa - PX0, ALTO), paredM, (PX0 + xa) / 2, ALTO / 2, PZ0));
  LOC.add(mesh(new THREE.PlaneGeometry(PX1 - xb, ALTO), paredM, (xb + PX1) / 2, ALTO / 2, PZ0));
  LOC.add(mesh(new THREE.PlaneGeometry(PUERTA.w, ALTO - PUERTA.h), paredM, PUERTA.x, (ALTO + PUERTA.h) / 2, PZ0));
  // el marco navy de la puerta y la puerta de vidrio abierta hacia adentro
  for (const x of [xa, xb]) LOC.add(caja(0.1, PUERTA.h, 0.14, M.navy3, x, PUERTA.h / 2, PZ0, 0.01));
  LOC.add(caja(PUERTA.w + 0.1, 0.1, 0.14, M.navy3, PUERTA.x, PUERTA.h + 0.05, PZ0, 0.01));
  { const hoja = new THREE.Group(); hoja.position.set(xb - 0.03, 0, PZ0 + 0.05); hoja.rotation.y = -1.35; LOC.add(hoja);
    for (const [w, h, x, y] of [[0.07, 2.2, 0.035, 1.1], [0.07, 2.2, -1.16, 1.1], [1.2, 0.07, -0.56, 2.17], [1.2, 0.12, -0.56, 0.06]]) hoja.add(caja(w, h, 0.04, M.navy3, x, y, 0, 0.008));
    hoja.add(mesh(new THREE.PlaneGeometry(1.1, 2.05), M.vidrio, -0.56, 1.13, 0)); hoja.add(caja(0.03, 0.3, 0.06, M.gris, -1.0, 1.1, 0.04, 0.008)); }
  // la calle: vereda clara, la fachada de enfrente (navy2 lejos) y el cielo
  const vereda = mesh(new THREE.PlaneGeometry(9, 3), mat(0xc9ccd2, 0.9), PUERTA.x, -0.01, PZ0 - 1.5); vereda.rotation.x = -Math.PI / 2; LOC.add(vereda);
  const cielo = mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshBasicMaterial({ color: 0xcfe0ee }), PUERTA.x, 2.5, PZ0 - 3.0); cielo.castShadow = false; LOC.add(cielo);
  LOC.add(mesh(new THREE.PlaneGeometry(9, 1.5), new THREE.MeshBasicMaterial({ color: 0xb9cde0 }), PUERTA.x, 0.75, PZ0 - 2.98));
  // techo y tubos
  const techo = mesh(new THREE.PlaneGeometry(PX1 - PX0, PZ1 - PZ0), new THREE.MeshBasicMaterial({ color: 0xd6d4c8 }), (PX0 + PX1) / 2, ALTO, (PZ0 + PZ1) / 2); techo.rotation.x = Math.PI / 2; LOC.add(techo);
  const tuboM = new THREE.MeshBasicMaterial({ color: 0xfbfbf4, toneMapped: false });
  for (const z of [5.0, 2.6, 0.2, -2.2]) for (const x of [-0.6, 1.8]) { LOC.add(caja(1.3, 0.06, 0.16, M.cr2, x, ALTO - 0.04, z, 0.01)); const tb = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.2, 10).rotateZ(Math.PI / 2), tuboM, x, ALTO - 0.09, z); tb.castShadow = false; LOC.add(tb); }
  // la franja navy con el nombre (pared del fondo, a la izquierda de la puerta) y el zócalo verde
  LOC.add(mesh(new THREE.PlaneGeometry(PX1 - PX0, 0.5), M.navy, (PX0 + PX1) / 2, 2.95, PZ0 + 0.006));
  const nom = plano(2.6, 0.325, nombreT, 0.6, 2.95, PZ0 + 0.012); nom.material.roughness = 0.8; LOC.add(nom);
  LOC.add(mesh(new THREE.PlaneGeometry(PZ1 - PZ0, 0.5), M.navy, PX0 + 0.006, 2.95, (PZ0 + PZ1) / 2).rotateY(Math.PI / 2));
  { const n2 = plano(2.6, 0.325, nombreT, PX0 + 0.012, 2.95, -0.2); n2.rotation.y = Math.PI / 2; n2.material.roughness = 0.8; LOC.add(n2); }
  LOC.add(mesh(new THREE.PlaneGeometry(PZ1 - PZ0, 0.5), M.navy, PX1 - 0.006, 2.95, (PZ0 + PZ1) / 2).rotateY(-Math.PI / 2));
  // la pared de la derecha: tres cuadritos de líneas y una repisa baja con cajas
  const cuadroT = lienzo(300, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(60, 300); x.bezierCurveTo(100, 100, 200, 340, 240, 110); x.stroke(); x.fillStyle = "#1f3254"; x.beginPath(); x.arc(215, 95, 34, 0, 7); x.fill(); });
  for (const z of [1.2, 0.3, -0.6]) { const c = caja(0.03, 0.62, 0.48, M.navy, PX1 - 0.02, 1.75, z, 0.008); LOC.add(c); const p = plano(0.4, 0.54, cuadroT, PX1 - 0.04, 1.75, z); p.rotation.y = -Math.PI / 2; LOC.add(p); }
  LOC.add(caja(0.4, 0.05, 3.4, M.navy3, PX1 - 0.22, 0.8, -1.3, 0.01)); for (const z of [-2.9, -1.3, 0.3]) LOC.add(caja(0.36, 0.8, 0.05, M.navy3, PX1 - 0.22, 0.4, z, 0.01));
}
// ---- el mostrador crema con la tapa navy ----
LOC.add(caja(0.6, 0.95, 1.9, M.cr, 0, 0.475, 0, 0.03)); LOC.add(caja(0.7, 0.04, 2.0, M.navy3, 0, 0.97, 0, 0.012)); LOC.add(caja(0.62, 0.08, 1.92, M.g, 0, 0.12, 0, 0.01));
const kraftM = mat(KRAFT, 0.9), cintaM = mat(C.g, 0.45), cintaOscM = mat(C.gd, 0.5);
// el moño (dos lazos y el nudo, las dos puntas), con el origen en la tapa de la caja
function crearMono(m, k = 1, nudoM = m) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.03 * k, 0.011 * k, 8, 18), m, s * 0.03 * k, 0.022 * k, 0); l.rotation.set(Math.PI / 2 - 0.5, s * 0.5, 0); l.scale.set(1.3, 1, 1); g.add(l); }
  g.add(mesh(new THREE.SphereGeometry(0.017 * k, 12, 8), nudoM, 0, 0.014 * k, 0));
  for (const s of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.022 * k, 0.005, 0.07 * k), m, s * 0.022 * k, 0.004, 0.045 * k); c.rotation.y = s * 0.5; g.add(c); }
  return g;
}
// una caja de regalo: papel + cinta cruzada + moño
function crearRegalo(w, h, d, papelM, cinM, conMono = true, kMono = 1.2) {
  const g = new THREE.Group();
  g.add(mesh(rbox(w, h, d, 0.008, 2), papelM, 0, h / 2, 0));
  g.add(mesh(new THREE.BoxGeometry(w + 0.006, h + 0.006, 0.036), cinM, 0, h / 2, 0)); g.add(mesh(new THREE.BoxGeometry(0.036, h + 0.006, d + 0.006), cinM, 0, h / 2, 0));
  if (conMono) { const mo = crearMono(cinM, kMono); mo.position.y = h + 0.003; g.add(mo); }
  g.userData.alto = h; return sombras(g);
}
// ---- el estante de la pared de la izquierda (mira a +x): juguetes y regalos ----
const EST = { x: PX0 + 0.21, y: [0.06, 0.66, 1.26, 1.86] };
{
  const G0 = new THREE.Group(); LOC.add(G0);
  for (const y of EST.y) G0.add(caja(0.42, 0.04, 3.7, M.navy3, EST.x, y - 0.02, -0.65, 0.008));
  for (const z of [-2.5, -0.65, 1.2]) G0.add(caja(0.42, 1.86, 0.04, M.navy3, EST.x, 0.93, z, 0.008));
  G0.add(caja(0.02, 1.86, 3.7, M.navy2, PX0 + 0.012, 0.93, -0.65, 0.004));
  const P0 = [mat(C.cr, 0.8), mat(C.celeste, 0.8), mat(0x3f5f8f, 0.75), kraftM, mat(C.cr2, 0.8)], CI = [cintaM, mat(C.navy2, 0.5), mat(C.cr, 0.5), cintaM, mat(C.navy3, 0.5)];
  semilla = 19;
  for (let n = 0; n < 3; n++) for (let i = 0; i < 9; i++) {
    const z = -2.28 + i * 0.41, k = (i * 2 + n * 3) % 5, h = [0.26, 0.2, 0.32, 0.24, 0.3][(i + n) % 5];
    if (n === 1 && i % 3 === 1) { const p = mesh(new THREE.SphereGeometry(0.13, 28, 20), P0[(i + 1) % 3], EST.x, EST.y[n] + 0.13, z); G0.add(p); const a = mesh(new THREE.TorusGeometry(0.131, 0.012, 8, 36), CI[k], EST.x, EST.y[n] + 0.13, z); a.rotation.y = 0.5 + i; G0.add(a); continue; }
    if (n === 2 && i % 4 === 2) { // un camioncito
      const t = new THREE.Group(); t.position.set(EST.x + 0.02, EST.y[n], z); t.rotation.y = Math.PI / 2; G0.add(t);
      t.add(caja(0.3, 0.1, 0.15, P0[2], -0.02, 0.11, 0, 0.02)); t.add(caja(0.1, 0.13, 0.15, P0[0], 0.13, 0.18, 0, 0.025)); t.add(caja(0.17, 0.09, 0.14, cintaM, -0.07, 0.2, 0, 0.015));
      for (const x of [-0.1, 0.1]) for (const zz of [-0.075, 0.075]) t.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 20).rotateX(Math.PI / 2), M.navy, x, 0.047, zz)); continue; }
    const g = crearRegalo(0.26 + 0.06 * az(), h, 0.27, P0[k], CI[k], n < 2 || h < 0.3, 1.0); g.position.set(EST.x, EST.y[n], z); g.rotation.y = Math.PI / 2 + (az() - 0.5) * 0.25; G0.add(g);
  }
  sombras(G0); fusionar(G0);
}
// ---- la tablet del mostrador (vertical, en su atril), mirando a Paola ----
const pantL = lienzo(800, 1120, () => {});
const TAB_W = 0.25, TAB_H = 0.35;
const tabL = crearTablet(pantL, TAB_W, TAB_H, 0.5); tabL.position.set(0.12, TOP, -0.76); tabL.rotation.y = -Math.PI / 2 + 0.35; LOC.add(tabL);
// ---- el almanaque de enero de 2027 (viernes 1, miércoles 6 en un círculo, lunes 11) en la pared del fondo ----
const ALM = { x: 1.78, y: 1.52, w: 0.78, h: 0.92 };
const almT = lienzo(1020, 1204, () => {});
const ALM_C = (d) => { const i = d + 3; return [90 + (i % 7) * 140, 470 + Math.floor(i / 7) * 150]; };   // enero de 2027 arranca un viernes (columna 4, lunes = 0)
let claveAlm = "";
function dibujarAlm(u) {   // u 0..1: la flecha del 6 al 11
  const k = Math.round(u * 60); if (String(k) === claveAlm) return; claveAlm = String(k);
  const { x } = almT.userData, w = 1020, h = 1204;
  x.fillStyle = "#f6f4ea"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 250); x.fillStyle = "#5ce611"; x.fillRect(0, 250, w, 14);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(900, 170); x.fillText("ENERO", w / 2, 136);
  x.fillStyle = "#5b6472"; x.font = F(800, 60); ["L", "M", "M", "J", "V", "S", "D"].forEach((d, i) => x.fillText(d, 90 + i * 140, 340));
  for (let d = 1; d <= 31; d++) { const [X, Y] = ALM_C(d); x.fillStyle = d === 6 ? "#0b1220" : (d + 3) % 7 === 6 ? "#a9574e" : "#3a4250"; x.font = F(d === 6 || d === 11 ? 900 : 700, d === 6 ? 104 : 72); x.fillText(String(d), X, Y + 4); }
  { const [X, Y] = ALM_C(6); x.strokeStyle = "#3fa60a"; x.lineWidth = 15; x.beginPath(); x.ellipse(X, Y, 72, 70, -0.1, 0, 6.6); x.stroke(); x.fillStyle = "#3fa60a"; x.save(); x.translate(X + 4, Y - 122); x.rotate(-0.05); x.fillStyle = "#2f8206"; x.font = CAV(100); x.fillText("REYES", 0, 0); x.restore(); }
  if (u > 0) {
    const P = flechaAlm; x.strokeStyle = "#c7455b"; x.strokeStyle = "#b9473d"; x.lineWidth = 20; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath();
    const q = Math.min(1, u / 0.86); for (let i = 0; i <= 40 * q; i++) { const [a, b] = P(i / 40); i ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke();
    if (u > 0.86) { const [a, b] = P(1), v = (u - 0.86) / 0.14; x.beginPath(); x.moveTo(a + 62 * v, b - 28 * v); x.lineTo(a, b); x.lineTo(a - 10 * v, b - 68 * v); x.stroke(); const [X, Y] = ALM_C(11); x.beginPath(); x.ellipse(X, Y, 74 * v, 70 * v, 0, 0, 6.3); x.stroke(); }
  }
  almT.needsUpdate = true;
}
// la curva de la flecha: sale de abajo del 6, baja y vuelve hacia el lunes 11
const flechaAlm = (u) => { const [ax, ay] = ALM_C(6), [bx, by] = ALM_C(11), p0 = [ax - 10, ay + 78], p1 = [ax - 30, ay + 170], p2 = [bx + 190, by - 40], p3 = [bx + 84, by - 24], v = 1 - u; return [0, 1].map((k) => v ** 3 * p0[k] + 3 * v * v * u * p1[k] + 3 * v * u * u * p2[k] + u ** 3 * p3[k]); };
const almanaque = new THREE.Group(); almanaque.position.set(ALM.x, ALM.y, PZ0 + 0.03); LOC.add(almanaque);
{ const b = mat(0xf6f4ea, 0.9); almanaque.add(mesh(new THREE.BoxGeometry(ALM.w, ALM.h, 0.012), [b, b, b, b, new THREE.MeshStandardMaterial({ map: almT, roughness: 0.85 }), b]));
  almanaque.add(caja(ALM.w + 0.02, 0.035, 0.03, M.navy3, 0, ALM.h / 2 + 0.005, 0.004, 0.008)); for (let i = 0; i < 9; i++) { const a = mesh(new THREE.TorusGeometry(0.014, 0.004, 6, 14), M.gris, -0.32 + i * 0.08, ALM.h / 2 + 0.02, 0.012); a.rotation.y = Math.PI / 2; almanaque.add(a); } }
const enAlm = (X, Y, z = 0.012) => V3(ALM.x + (X / 1020 - 0.5) * ALM.w, ALM.y - (Y / 1204 - 0.5) * ALM.h, PZ0 + 0.03 + z);
// ---- el marcador (la punta en el origen, el cuerpo hacia +y) ----
function crearMarcador() { const g = new THREE.Group(); g.add(mesh(new THREE.ConeGeometry(0.008, 0.02, 12).rotateX(Math.PI).translate(0, 0.01, 0), mat(0xb9473d, 0.6))); g.add(mesh(new THREE.CylinderGeometry(0.014, 0.012, 0.03, 16), mat(C.cr, 0.5), 0, 0.032, 0)); g.add(mesh(new THREE.CylinderGeometry(0.0175, 0.0175, 0.17, 18), mat(0xb9473d, 0.45), 0, 0.13, 0)); return g; }
const marcador = crearMarcador(); scene.add(marcador);
// ---- el cuaderno de departamentos: "todos" (los 19, con las cuentas tachadas) y "rivera" ----
const CUA_W = 0.3, CUA_H = 0.39;
const DEPTOS = ["Artigas", "Canelones", "Cerro Largo", "Colonia", "Durazno", "Flores", "Florida", "Lavalleja", "Maldonado", "Montevideo", "Paysandú", "Río Negro", "Rivera", "Rocha", "Salto", "San José", "Soriano", "Tacuarembó", "Treinta y Tres"];
const hojaCua = (x, w, h) => { x.fillStyle = "#f8f5e8"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c3d3e4"; x.lineWidth = 3; for (let y = 150; y < h; y += 60) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } x.strokeStyle = "#d98f86"; x.lineWidth = 4; x.beginPath(); x.moveTo(96, 0); x.lineTo(96, h); x.stroke(); };
const raya = (x, a, b, c, d, color = "#b9473d", lw = 8) => { x.strokeStyle = color; x.lineWidth = lw; x.lineCap = "round"; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2, (b + d) / 2 - 10, c, d); x.stroke(); };
const cuaTodosT = lienzo(1000, 1300, (x, w, h) => {
  hojaCua(x, w, h); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = CAV(96); x.fillText("¿Cuándo llega?", 120, 82);
  const N = ["5", "31", "4 o 5", "4", "4", "¿4?", "4", "4", "31", "31", "4", "4", "5", "4", "4", "31", "4", "¿6?", "4"], TA = [0, 2, 5, 8, 12, 14, 17];
  DEPTOS.forEach((d, i) => { const y = 180 + i * 59.5; x.fillStyle = "#16243d"; x.font = CAV(66); x.fillText(d, 118, y); x.fillText(N[i], 520, y); if (TA.includes(i)) { raya(x, 510, y + 4, 640, y - 6); x.fillStyle = "#b9473d"; x.fillText(["¿7?", "", "¿5?", "", "", "4", "", "", "¿31 o 4?", "", "", "", "¿5 o 7?", "", "¿5?", "", "", "4", ""][i], 665, y); } });
  x.strokeStyle = "#16243d"; x.lineWidth = 7; x.beginPath(); x.ellipse(250, 180 + 12 * 59.5, 160, 36, -0.03, 0, 6.6); x.stroke();
});
const cuaRiv = (con7) => lienzo(1000, 1300, (x, w, h) => {
  hojaCua(x, w, h); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = CAV(230); x.fillText("Rivera", 120, 200); raya(x, 120, 310, 640, 296, "#16243d", 12);
  x.font = CAV(120); x.fillStyle = "#3a4250"; x.fillText("ayer: llegaba el 5", 120, 470); raya(x, 118, 482, 860, 462, "#7b8494", 9);
  x.font = CAV(140); x.fillStyle = "#16243d"; x.fillText("hoy: llega el", 120, 760); if (!con7) return; x.fillStyle = "#b9473d"; x.font = CAV(470); x.textAlign = "center"; x.fillText("7", 716, 990); x.textAlign = "left"; x.strokeStyle = "#b9473d"; x.lineWidth = 16; x.beginPath(); x.ellipse(730, 985, 180, 200, 0.1, 0, 6.7); x.stroke();
});
const cuaRivT = cuaRiv(true), cuaRiv0T = cuaRiv(false);
const cuaderno = new THREE.Group(); scene.add(cuaderno);
const cuaFrente = new THREE.MeshStandardMaterial({ map: cuaTodosT, roughness: 0.9 }), cuaTapaT = lienzo(500, 650, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(70, 120, w - 140, 170, 16); x.fill(); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(110); x.fillText("ENVÍOS", w / 2, 210); });
const cuaHoja = mesh(new THREE.PlaneGeometry(CUA_W, CUA_H), cuaFrente, 0, 0, 0.0125);
{ const bl = mat(0xe9e6d8, 0.9), ta = new THREE.MeshStandardMaterial({ map: cuaTapaT, roughness: 0.7 }); cuaderno.add(caja(CUA_W, CUA_H, 0.018, bl, 0, 0, 0.002, 0.003)); cuaderno.add(caja(CUA_W + 0.012, CUA_H + 0.012, 0.006, M.navy3, 0, 0, -0.009, 0.002)); const d = plano(CUA_W, CUA_H, cuaTapaT, 0, 0, -0.0125); d.rotation.y = Math.PI; cuaderno.add(d); cuaderno.add(cuaHoja);
  for (let i = 0; i < 13; i++) { const a = mesh(new THREE.TorusGeometry(0.0125, 0.0028, 6, 14), M.gris, -CUA_W / 2, CUA_H / 2 - 0.03 - i * 0.0275, 0); a.rotation.x = Math.PI / 2; cuaderno.add(a); } }
// ---- la tapa del mostrador para el plano desde arriba (P2c) ----
const MESA = mesh(new THREE.PlaneGeometry(2.4, 2.4), M.navy3, 0, TOP + 0.003, 0); MESA.rotation.x = -Math.PI / 2; MESA.castShadow = false; LOC.add(MESA);
// ---- lapicera ----
const lapicera = new THREE.Group(); scene.add(lapicera); lapicera.add(mesh(new THREE.ConeGeometry(0.006, 0.018, 12).rotateX(Math.PI).translate(0, 0.009, 0), M.gris)); lapicera.add(mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.14, 14), M.navy2, 0, 0.088, 0)); lapicera.add(mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.02, 14), cintaM, 0, 0.16, 0));
// ---- parte 2: las cajas con moño verde, los dos monopatines, el balde y el pasto ----
const PEDIDOS = new THREE.Group(); LOC.add(PEDIDOS);
const etiqEnvio = (t1, t2) => lienzo(600, 300, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 24); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, t1, 900, 110, w - 50); x.fillText(t1, w / 2, 112); x.fillStyle = "#2f8206"; ajustar(x, t2, 900, 84, w - 50); x.fillText(t2, w / 2, 218); });
{
  const ks = [[-0.08, -0.12, 0.3, 0.15, 0.32, "Salto", "llega lunes 4", 0.1], [0.06, 0.78, 0.26, 0.15, 0.3, "Rivera", "llega martes 5", -0.05], [0.02, 0.36, 0.3, 0.17, 0.32, "Canelones", "llega jueves 31", -0.06]];
  for (const [x, z, w, h, d, a, b, r, y = 0] of ks) { const g = crearRegalo(w, h, d, kraftM, cintaM, true, 1.35); g.position.set(x, TOP + y, z); g.rotation.y = r; PEDIDOS.add(g);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(h * 1.5, h * 0.75), new THREE.MeshStandardMaterial({ map: etiqEnvio(a, b), roughness: 0.8 })); p.position.set(w / 2 + 0.005, h * 0.47, 0); p.rotation.y = Math.PI / 2; g.add(p); }
}
const MONOS = new THREE.Group(); LOC.add(MONOS);
const mono1 = crearMonopatin(cintaM, cintaOscM), mono2 = crearMonopatin(cintaM, cintaOscM); MONOS.add(mono1, mono2);
mono1.position.set(0.0, 0, 1.46); mono1.rotation.y = 0.42; mono2.position.set(0.56, 0, 1.4); mono2.rotation.y = 0.42;
{ // la etiqueta de cartón "Artigas" colgada del manubrio
  const t = lienzo(700, 340, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 16; x.strokeRect(12, 12, w - 24, h - 24); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 158); x.fillText("Artigas", w / 2, h / 2 + 6); });
  const b = mat(0xdedbcb, 0.9), e = mesh(new THREE.BoxGeometry(0.3, 0.146, 0.006), [b, b, b, b, new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), b], 0, 0.5, 0.29); e.rotation.x = -0.14; mono1.add(e); mono1.userData.etq = e;
  for (const s of [-1, 1]) { const h = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.3, 6), mat(C.cr2, 0.8), s * 0.055, 0.71, 0.232); h.rotation.set(0.33, 0, s * 0.18); mono1.add(h); }
}
const BALDE = new THREE.Group(); LOC.add(BALDE); BALDE.position.set(1.3, 0, PZ0 + 0.5);
{ const g = grilla(32, 6, (u, v) => { const a = u * Math.PI * 2, r = lerp(0.12, 0.165, v); return [Math.sin(a) * r, 0.3 * v, Math.cos(a) * r]; }, 0x6f8fbc, { cerrada: true, rough: 0.4 }); BALDE.add(g); const ag = mesh(new THREE.CircleGeometry(0.155, 28), mat(0x9fc6e6, 0.1), 0, 0.26, 0); ag.rotation.x = -Math.PI / 2; BALDE.add(ag); const as = mesh(new THREE.TorusGeometry(0.17, 0.008, 8, 30, Math.PI), M.gris, 0, 0.3, 0); as.rotation.x = 0.9; BALDE.add(as); }
const PASTO = new THREE.Group(); LOC.add(PASTO); PASTO.position.set(0.95, 0, PZ0 + 0.5);
{ semilla = 5; const p1 = mat(0x86a83c, 0.9), p2 = mat(0xa8b85a, 0.9); for (let i = 0; i < 60; i++) { const a = az() * 6.28, r = Math.sqrt(az()) * 0.1, m = mesh(new THREE.ConeGeometry(0.012, 0.42 + az() * 0.12, 5), i % 2 ? p1 : p2, Math.cos(a) * r, 0.22, Math.sin(a) * r); m.rotation.set(Math.sin(a) * r * 3.2, 0, -Math.cos(a) * r * 3.2); PASTO.add(m); } const c = mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 26), mat(C.cr, 0.7), 0, 0.17, 0); c.rotation.x = Math.PI / 2; PASTO.add(c); }

// =====================================================================================================
// LA DUNA (x = 60): arena en penumbra, cielo navy con estrellas de semilla fija y una más grande
// =====================================================================================================
const DX = 60;
const DUNA = new THREE.Group(); scene.add(DUNA);
{
  const alto = (x, z) => { const d = Math.hypot(x, z), k = suave((d - 1.8) / 5); return k * (0.55 * Math.sin(x * 0.42 + 1.1 + z * 0.12) + 0.4 * Math.sin(z * 0.5 + x * 0.2)) + k * 0.18 * Math.max(0, -z - 3); };
  const ar = grilla(120, 120, (u, v) => { const x = lerp(-17, 17, u), z = lerp(8, -20, v), h = alto(x, z); return [x, h + 0.012 * Math.sin(z * 9 + Math.sin(x * 1.7) * 1.6), z, 0.94 + 0.06 * Math.sin(z * 9 + Math.sin(x * 1.7) * 1.6)]; }, 0xe3d2a6, { rough: 1 }); ar.receiveShadow = true; ar.position.x = DX; DUNA.add(ar);
  // dos lomos de duna atrás, planos de color
  for (const [z, h, c, f, d] of [[-24, 4.6, 0x6d6a72, 0.21, 0.4], [-32, 7.4, 0x3f4a66, 0.15, 2.2]]) { const g = grilla(80, 1, (u, v) => { const x = lerp(-34, 34, u); return [x, v ? -6 : h + 1.5 * Math.sin(x * f + d) + 0.7 * Math.sin(x * f * 2.3 + 1), 0]; }, c); g.material = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }); g.position.set(DX, 0, z); DUNA.add(g); }
  semilla = 2027; const em = new THREE.MeshBasicMaterial({ color: 0xf4f1e2, toneMapped: false }), N = 150, im = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), em, N), o = new THREE.Object3D();
  for (let i = 0; i < N; i++) { const x = (az() - 0.5) * 66, y = 7 + az() * 34, s = 0.05 + 0.11 * Math.pow(az(), 3); o.position.set(DX + x, y, -40); o.scale.setScalar(s * 1.25); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } DUNA.add(im);
  const est = new THREE.Shape(); for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 0.2 : i % 8 === 0 ? 1.75 : i % 4 === 0 ? 1.15 : 0.5; i ? est.lineTo(Math.sin(a) * r, Math.cos(a) * r) : est.moveTo(Math.sin(a) * r, Math.cos(a) * r); } est.closePath();
  const e = new THREE.Mesh(new THREE.ShapeGeometry(est), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); e.position.set(DX + 5.2, 15.5, -38); DUNA.add(e); DUNA.userData.estrella = e;
}
// ---------- luces ----------
const cieloDep = new THREE.HemisphereLight(0xf8f8f2, 0xa09a8c, 2.7), tubos = new THREE.DirectionalLight(0xfffaf0, 1.9), relleno = new THREE.DirectionalLight(0xf0f3fa, 0.8);
tubos.position.set(2.2, 5.5, 4.2); tubos.target.position.set(0.2, 0.6, -0.6); tubos.castShadow = true; tubos.shadow.mapSize.set(2048, 2048); tubos.shadow.radius = 4; Object.assign(tubos.shadow.camera, { left: -5, right: 5, top: 5.5, bottom: -5.5, near: 0.5, far: 16 }); tubos.shadow.bias = -0.0008; tubos.shadow.normalBias = 0.012;
relleno.position.set(-1, 2.5, 5); relleno.target.position.set(0, 1, 0); scene.add(cieloDep, tubos, tubos.target, relleno, relleno.target);
const cieloN = new THREE.HemisphereLight(0xa9bde6, 0x8a7a60, 1.85), luna = new THREE.DirectionalLight(0xe6ecff, 1.55), contra = new THREE.DirectionalLight(0x9fc0ff, 1.3), luzCel = new THREE.PointLight(0xf3f6ff, 1.5, 1.3, 1.6);
luna.position.set(DX + 3.4, 5.5, 5.5); luna.target.position.set(DX, 0.9, 0); luna.castShadow = true; luna.shadow.mapSize.set(2048, 2048); Object.assign(luna.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 16 }); luna.shadow.bias = -0.0008; luna.shadow.normalBias = 0.012;
contra.position.set(DX - 3.5, 3.6, -5); contra.target.position.set(DX, 1.2, 0); scene.add(cieloN, luna, luna.target, contra, contra.target, luzCel);
const luzPort = new THREE.PointLight(0xfff2dc, 9, 4.5, 1.2), luzPort2 = new THREE.PointLight(0xbfd6ff, 5, 3, 1.2); luzPort.position.set(DX + 1.0, 2.9, 0.6); luzPort2.position.set(DX + 1.9, 2.0, -0.7); luzPort.visible = luzPort2.visible = false; scene.add(luzPort, luzPort2);
