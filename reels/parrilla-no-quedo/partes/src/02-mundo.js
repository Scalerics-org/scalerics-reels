// =====================================================================================================
// LA MESA 5: Walter a la izquierda, Graciela en la cabecera del fondo, Leandro a la derecha; la punta de cámara, libre. Fabián de pie
// detrás, entre Graciela y Leandro, al lado de la COLUMNA DEL RELOJ. La mesa 7 (Q3) es la misma con otra gente y otro encuadre.
// =====================================================================================================
const TW = 0.92, TH = 0.74, TZ0 = 0.72, TZ1 = 1.78, SX = 0.7;
const ASI = { walter: { x: -SX, z: 1.2, g: Math.PI / 2 }, graciela: { x: -0.24, z: TZ0 - 0.3, g: 0 }, leandro: { x: SX + 0.02, z: 1.32, g: -Math.PI / 2 } };
const mantel5T = mantelT.clone(); mantel5T.needsUpdate = true; mantel5T.repeat.set(3.1, 3.2);
const MANTEL5 = new THREE.MeshStandardMaterial({ map: mantel5T, roughness: 0.9 }), FALDA = mat(0xdedccb, 0.9);
const MESA5 = new THREE.Group(); scene.add(MESA5);
const SILLAS5 = {};
{
  const L = TZ1 - TZ0, zc = (TZ0 + TZ1) / 2, g = new THREE.Group(); MESA5.add(g);
  g.add(caja(TW, 0.045, L, MADERA, 0, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, sx * (TW / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  g.add(mesh(new THREE.BoxGeometry(TW + 0.03, 0.012, L + 0.03), MANTEL5, 0, TH + 0.006, zc));
  for (const s of [-1, 1]) { g.add(caja(0.008, 0.2, L + 0.03, FALDA, s * (TW / 2 + 0.015), TH - 0.095, zc, 0.003)); g.add(caja(TW + 0.03, 0.2, 0.008, FALDA, 0, TH - 0.095, s > 0 ? TZ1 + 0.015 : TZ0 - 0.015, 0.003)); }
  g.add(caja(TW + 0.04, 0.02, 0.01, M.gd, 0, TH - 0.19, TZ1 + 0.018, 0.004));
  sombras(g); fusionar(g);
  for (const [k, a] of Object.entries(ASI)) { const s = crearSilla(); s.position.set(a.x + Math.sign(a.x) * 0.03, 0, a.z - (k === "graciela" ? 0.03 : 0)); s.rotation.y = a.g; sombras(s); fusionar(s); MESA5.add(s); SILLAS5[k] = s; }
}
// lo que está sobre la mesa (a escala de las cabezas chibi: todo ~1,5×)
const K = 1.5, TY = TH + 0.013;
const COPA_V = new THREE.MeshStandardMaterial({ color: 0xe6f0f6, roughness: 0.15, transparent: true, opacity: 0.22, depthWrite: false });
const RESTO_M = mat(0x6a3416, 0.7), VINO = mat(0x5a0f1e, 0.15), FLAN = mat(0xd9983a, 0.35), LECHUGA = mat(0x5c8a34, 0.8);
function crearPlatoSucio(tipo) { // plato vacío con restos; el de Carolina, con hojas
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.014, 28), LOZA, 0, 0.007, 0)); g.add(mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.003, 28), mat(0xe2dfd2, 0.5), 0, 0.0145, 0));
  if (tipo === "hoja") for (let i = 0; i < 4; i++) { const h = mesh(new THREE.SphereGeometry(1, 8, 6), LECHUGA, -0.03 + i * 0.02, 0.018, 0.02 * (i % 2 ? 1 : -1)); h.scale.set(0.018, 0.004, 0.011); h.rotation.y = i; g.add(h); }
  else { const h = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.075, 10), HUESO, 0.01, 0.024, -0.02); h.rotation.set(Math.PI / 2, 0, 0.7); g.add(h); for (let i = 0; i < 3; i++) { const m = mesh(new THREE.SphereGeometry(1, 8, 6), RESTO_M, -0.04 + i * 0.03, 0.017, 0.035); m.scale.set(0.009, 0.004, 0.007); g.add(m); } }
  const cu = crearCuchillo(); cu.position.set(0.055, 0.02, 0.0); cu.rotation.y = 0.35; g.add(cu);
  return g;
}
function crearVaso(agua = 0.6) {
  const g = new THREE.Group();
  const v = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.1, 22, 1, true), COPA_M); v.position.y = 0.05; v.renderOrder = 4; g.add(v);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 20), COPA_M); b.position.y = 0.004; g.add(b);
  if (agua) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.03 + 0.005 * agua, 0.028, 0.09 * agua, 20), new THREE.MeshStandardMaterial({ color: 0xbfd8e6, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false })); a.position.y = 0.008 + 0.045 * agua; a.renderOrder = 3; g.add(a); }
  return g;
}
function crearCopaVino(lleno = 0.8) { // la copa con tinto (el vino opaco adentro)
  const g = crearCopa(); g.children[0].material = COPA_V;
  if (lleno) { const h = 0.052 * lleno, p = [[0, 0.088], [0.02, 0.09], [0.029, 0.112], [0.031, 0.09 + h], [0, 0.09 + h]].map(([r, y]) => new THREE.Vector2(r, y)); const v = mesh(new THREE.LatheGeometry(p, 20), VINO); v.renderOrder = 3; g.add(v); }
  return g;
}

// ---- LA COLUMNA DEL RELOJ: madera hasta 1 m, revoque navy arriba; a la derecha de Fabián, siempre en cuadro ----
const COL = { x: 1.17, z: -0.34, w: 0.46 };
const COLUMNA = new THREE.Group(); scene.add(COLUMNA);
COLUMNA.add(caja(COL.w, ALTO, 0.3, mat(0x6583b8, 0.9), COL.x, ALTO / 2, COL.z, 0.02)); COLUMNA.add(caja(COL.w + 0.03, 0.95, 0.33, MADERA, COL.x, 0.475, COL.z, 0.01)); COLUMNA.add(caja(COL.w + 0.06, 0.05, 0.36, MADERA2, COL.x, 0.96, COL.z, 0.01));
sombras(COLUMNA); fusionar(COLUMNA);
const RELOJ = crearReloj(0.2); RELOJ.position.set(COL.x - 0.02, 1.62, COL.z + 0.18); scene.add(RELOJ);
RELOJ.children.forEach((o) => { if (o.material?.color && o.geometry?.type === "CylinderGeometry") o.material = mat(0x4a3628, 0.5); });
// =====================================================================================================
// LA CARTA IMPRESA: dos hojas de cartón crema con borde navy; los renglones se tachan con la birome
// =====================================================================================================
const RENG = [["Entrecot", "$ 950"], ["Tira de asado", "$ 800"], ["Vacío", "$ 850"], ["Provoleta", "$ 450"], ["Flan", "$ 280"]];
const CW = 1000, CH = 1400, FILA_Y = (i) => 430 + i * 196;          // la hoja derecha (px del lienzo)
const HOJA_W = 0.33, HOJA_H = 0.462;
const garabato = (x, X0, X1, y, u, k) => { if (u <= 0) return; x.strokeStyle = "#c7655b"; x.lineWidth = 20; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); const N = 40; for (let i = 0; i <= N * u; i++) { const f = i / N, px = lerp(X0, X1, f), py = y + 12 - 26 * f + 7 * Math.sin(f * 9 + k * 2); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); };
const TACH = (i) => [70, i === 1 ? 940 : 930];
const puntaT = (i, u) => { const [a, b] = TACH(i), f = u; return [lerp(a, b, f), FILA_Y(i) + 12 - 26 * f + 7 * Math.sin(f * 9 + i * 2)]; };
function dibHojaD(x, us) {
  x.fillStyle = "#f6f1de"; x.fillRect(0, 0, CW, CH); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.strokeRect(34, 34, CW - 68, CH - 68); x.lineWidth = 4; x.strokeRect(54, 54, CW - 108, CH - 108);
  x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 118); x.fillText("De la parrilla", CW / 2, 190); x.fillStyle = "#3fa60a"; x.fillRect(CW / 2 - 130, 278, 260, 12);
  RENG.forEach(([a, p], i) => { const y = FILA_Y(i); x.fillStyle = us[i] >= 1 ? "#6b7280" : "#0b1220"; x.textAlign = "left"; ajustar(x, a, 800, 94, 490); x.fillText(a, 90, y); x.textAlign = "right"; x.font = F(800, 88); x.fillText(p, CW - 88, y); x.fillStyle = "rgba(22,36,61,0.22)"; x.fillRect(90, y + 82, CW - 180, 5); });
  us.forEach((u, i) => garabato(x, ...TACH(i), FILA_Y(i), u, i));
}
const hojaDT = lienzo(CW, CH, (x) => dibHojaD(x, [0, 0, 0, 0, 0]));
const tapa = (x, w, h) => { // la tapa: el nombre y una parrillita
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 8; x.strokeRect(40, 40, w - 80, h - 80); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText("Parrilla", w / 2, h * 0.3); x.font = F(900, 220); x.fillStyle = "#5ce611"; x.fillText("Raúl", w / 2, h * 0.45);
  x.strokeStyle = "#efeee5"; x.lineWidth = 16; x.lineCap = "round"; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(250 + i * 83, h * 0.62); x.lineTo(250 + i * 83, h * 0.78); x.stroke(); } x.beginPath(); x.moveTo(200, h * 0.62); x.lineTo(800, h * 0.62); x.moveTo(200, h * 0.78); x.lineTo(800, h * 0.78); x.stroke(); };
const hojaIT = lienzo(CW, CH, (x, w, h) => { x.fillStyle = "#f6f1de"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.strokeRect(34, 34, w - 68, h - 68); x.lineWidth = 4; x.strokeRect(54, 54, w - 108, h - 108); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText("Parrilla", w / 2, h * 0.3); x.font = F(900, 230); x.fillText("Raúl", w / 2, h * 0.45); x.strokeStyle = "#3fa60a"; x.lineWidth = 18; x.lineCap = "round"; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(250 + i * 83, h * 0.62); x.lineTo(250 + i * 83, h * 0.78); x.stroke(); } x.beginPath(); x.moveTo(200, h * 0.62); x.lineTo(800, h * 0.62); x.moveTo(200, h * 0.78); x.lineTo(800, h * 0.78); x.stroke(); });
const CARTA = new THREE.Group(); scene.add(CARTA); const CARTA_C = new THREE.Group(); scene.add(CARTA_C);
{ // abierta: dos hojas apenas levantadas desde el lomo
  const hoja = (tex, s) => { const p = new THREE.Group(); const c = caja(HOJA_W + 0.012, HOJA_H + 0.012, 0.007, M.navy2, s * (HOJA_W / 2 + 0.003), 0, 0, 0.003); p.add(c); const f = plano(HOJA_W, HOJA_H, tex, s * (HOJA_W / 2 + 0.003), 0, 0.0042); f.material.roughness = 0.95; p.add(f); p.rotation.y = -s * 0.07; return p; };
  const g = new THREE.Group(); g.add(hoja(hojaIT, -1), hoja(hojaDT, 1)); g.rotation.x = -Math.PI / 2; g.position.y = 0.006; CARTA.add(g); sombras(CARTA); CARTA.userData.d = g.children[1];
  const t = lienzo(CW, CH, tapa), h = new THREE.Group(); h.add(caja(HOJA_W + 0.012, HOJA_H + 0.012, 0.016, M.navy2, 0, 0, 0, 0.004)); h.add(plano(HOJA_W, HOJA_H, t, 0, 0, 0.0086)); h.rotation.x = -Math.PI / 2; h.position.y = 0.009; CARTA_C.add(h); sombras(CARTA_C);
}
const CARTA_POS = V3(0.0, TY, 1.36); CARTA.position.copy(CARTA_POS); CARTA_C.position.set(-0.14, TY, 1.3); CARTA_C.rotation.y = 0.12;
let CLV_C = ""; const estadoCarta = (us) => { const k = us.map((u) => u.toFixed(3)).join(); if (k !== CLV_C) { CLV_C = k; dibHojaD(hojaDT.userData.x, us); hojaDT.needsUpdate = true; } };
// un punto de la hoja derecha (px del lienzo) en el mundo
const cartaMundo = (px, py, alto = 0) => { const d = CARTA.userData.d; d.updateWorldMatrix(true, false); return d.localToWorld(V3(0.003 + (px / CW) * HOJA_W, HOJA_H / 2 - (py / CH) * HOJA_H, 0.0045 + alto)); };
// ---- la birome y la libreta de Fabián ----
function crearBirome() { const g = new THREE.Group(), az_ = mat(C.navy3, 0.35); g.add(mesh(new THREE.ConeGeometry(0.0085, 0.02, 16).rotateX(Math.PI), ACERO, 0, 0.014, 0)); g.add(mesh(new THREE.CylinderGeometry(0.0115, 0.0088, 0.15, 18), mat(C.navy3, 0.4), 0, 0.103, 0)); g.add(mesh(new THREE.CylinderGeometry(0.0122, 0.0122, 0.05, 18), M.gd, 0, 0.2, 0)); g.add(caja(0.005, 0.06, 0.006, ACERO, 0, 0.195, 0.0145, 0.002)); g.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.016, 12), ACERO, 0, 0.232, 0)); return sombras(g); }
const BIROME = crearBirome(); scene.add(BIROME);
const LIBRETA = new THREE.Group(); scene.add(LIBRETA);
{ LIBRETA.add(caja(0.15, 0.2, 0.014, M.gd, 0, 0, 0, 0.008)); LIBRETA.add(caja(0.138, 0.184, 0.006, M.blanco, 0, -0.003, 0.009, 0.004)); for (let i = 0; i < 6; i++) { const a = mesh(new THREE.TorusGeometry(0.009, 0.0022, 6, 14), ACERO, -0.055 + i * 0.022, 0.1, 0.004); a.rotation.y = Math.PI / 2; LIBRETA.add(a); } sombras(LIBRETA); }
// ---- el cartelito con el código (solo parte 2); un dibujo que no se puede escanear ----
const codigo = (x, X, Y, S) => { // patrón decorativo: círculos y barras, sin las marcas de un código real
  const n = 9, c = S / n; semilla = 77; x.fillStyle = "#0b1220";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (az() < 0.42) continue; const k = az(); x.beginPath(); if (k < 0.5) x.arc(X + (i + 0.5) * c, Y + (j + 0.5) * c, c * 0.4, 0, 7); else x.roundRect(X + (i + 0.1) * c, Y + (j + 0.1) * c, c * 0.8, c * 0.8, c * 0.2); x.fill(); }
  x.fillStyle = "#ffffff"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.17, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.13, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.font = F(900, S * 0.17); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("P", X + S / 2, Y + S / 2 + S * 0.01);
};

const cartTx = (n) => lienzo(600, 860, (x, w, h) => {
  x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 220); x.fillStyle = "#5ce611"; x.fillRect(0, 220, w, 16);
  x.fillStyle = "#efeee5"; x.font = F(900, 138); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MESA " + n, w / 2, 116); codigo(x, 100, 280, 400); x.fillStyle = "#0b1220"; x.font = F(900, 112); x.fillText("La carta", w / 2, 776);
});
const CART5 = cartTx(5), CART7 = cartTx(7);
const CARTELITO = new THREE.Group(); scene.add(CARTELITO); let CART_P;
{ CART_P = plano(0.21, 0.3, CART5, 0, 0.165, 0.008); CARTELITO.add(caja(0.225, 0.315, 0.012, M.navy2, 0, 0.165, 0, 0.012)); CARTELITO.add(CART_P); CARTELITO.add(caja(0.25, 0.022, 0.09, MADERA2, 0, 0.011, 0, 0.008)); sombras(CARTELITO); CARTELITO.scale.setScalar(1.12); }
// ---- los celulares ----
const pantMini = (verde) => lienzo(200, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 84); x.fillStyle = "#5ce611"; x.fillRect(0, 84, w, 8); x.fillStyle = "#efeee5"; x.font = F(900, 46); x.textBaseline = "middle"; x.fillText("Carta", 16, 44); for (let i = 0; i < 4; i++) { x.fillStyle = "#ffffff"; rr(x, 12, 108 + i * 70, w - 24, 58, 10); x.fillStyle = "#16243d"; rr(x, 26, 130 + i * 70, 84, 14, 7); x.fillStyle = verde ? "#5ce611" : "#3fa60a"; rr(x, w - 66, 128 + i * 70, 40, 18, 9); } });
const CELS = ["walter", "fabian", "raul", "susana"].map((k) => { const c = crearCelular(pantMini(k === "fabian"), k === "walter" ? 0x16243d : k === "raul" ? 0x23262c : k === "susana" ? 0xc7655b : C.navy3, 0.09, 0.176); c.scale.setScalar(1.35); scene.add(c); return [k, c]; });
const CEL = Object.fromEntries(CELS); CEL.susana.scale.setScalar(2.3); CEL.fabian.scale.set(1.5, 1.75, 1.4); CEL.walter.scale.set(1.5, 1.65, 1.4);
CEL.susana.userData.pantalla.material.map = lienzo(500, 980, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; x.font = F(900, 96); x.fillText("Carta", w / 2, 80); ["Tira", "Vacío", "Provoleta", "Ensalada", "Flan"].forEach((n, i) => { x.fillStyle = "#ffffff"; rr(x, 14, 176 + i * 160, w - 28, 148, 26); x.fillStyle = "#0b1220"; ajustar(x, n, 900, 98, w - 50); x.fillText(n, w / 2, 254 + i * 160); }); });
for (const [k, col] of [["fabian", 0x16243d], ["walter", 0x16243d], ["raul", 0x4a5568]]) { const c = CEL[k]; c.children[0].material = mat(col, 0.45); c.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; c.add(l); } }
// ---- lo que hay sobre la mesa ----
const SERVIDA = new THREE.Group(); scene.add(SERVIDA);   // antes de comer: vasos, sifón, panera vacía no; los platos limpios
const COMIDA = new THREE.Group(); scene.add(COMIDA);     // Q5: los platos vacíos con restos
{
  const platoL = () => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.014, 28), LOZA, 0, 0.007, 0)); g.add(mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.003, 28), mat(0xe2dfd2, 0.5), 0, 0.0145, 0)); return g; };
  for (const [x, z] of [[0.0, 0.86]]) { const p = platoL(); p.scale.setScalar(1.15); p.position.set(x, TY, z); SERVIDA.add(p); }
  for (const G of [SERVIDA, COMIDA]) { for (const [x, z, a] of [[-0.36, 0.9, 0.5], [-0.33, 0.8, 0.6], [0.37, 0.99, 0.5]]) { const v = crearVaso(G === COMIDA ? 0.15 : a); v.scale.setScalar(1.35); v.position.set(x, TY, z); G.add(v); } const s = crearSifon(); s.scale.setScalar(1.35); s.position.set(0.3, TY, 0.82); G.add(s); }
  for (const [x, z, r] of [[0.0, 0.92, 0], [-0.33, 1.2, 0.5], [0.33, 1.2, 2.0]]) { const p = crearPlatoSucio("hueso"); p.scale.setScalar(1.3); p.position.set(x, TY, z); p.rotation.y = r; COMIDA.add(p); }
  for (const G of [SERVIDA, COMIDA]) { sombras(G); G.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; }); fusionar(G); }
}
// una mesa llena atrás, entre la parrilla y la 5: el salón de sábado se ve en los generales y detrás de Walter
const ATRAS = new THREE.Group(); scene.add(ATRAS);
{
  const X = -1.5, Z = -0.95, g = new THREE.Group(); ATRAS.add(g); g.position.set(X, 0, Z);
  g.add(caja(0.8, 0.04, 0.6, MADERA, 0, MESA_H - 0.02, 0, 0.01)); g.add(caja(0.86, 0.012, 0.66, MANTEL, 0, MESA_H + 0.006, 0, 0.004)); g.add(caja(0.86, 0.18, 0.008, FALDA, 0, MESA_H - 0.08, 0.33, 0.003)); g.add(caja(0.1, MESA_H, 0.1, MADERA, 0, MESA_H / 2, 0, 0.01));
  for (const [s, sd, k] of [[-1, 43, 0], [1, 55, 1]]) { const c = crearComensal(sd); c.position.set(s * 0.55, -0.02, 0); c.rotation.y = -s * 1.0; g.add(c); const si = crearSilla(); si.position.set(s * 0.6, 0, 0); si.rotation.y = -s * Math.PI / 2; g.add(si); const p = crearPlatoComida(k); p.position.set(s * 0.2, MESA_H + 0.013, 0.05); g.add(p); }
  const b = crearBotella(); b.position.set(0, MESA_H + 0.012, -0.12); g.add(b); sombras(ATRAS); fusionar(ATRAS);
}
// la pinza de parrillero de Raúl (siempre en la derecha)
const PINZA = new THREE.Group();   // dos brazos de chapa unidos en el remache (abajo); el puño los agarra en el medio
{
  const acero = mat(0xdfe3e8, 0.3, { metalness: 0.35 });
  for (const s of [-1, 1]) { const b = new THREE.Group(); b.position.set(0, -0.15, s * 0.006); b.rotation.z = -s * 0.075; b.add(caja(0.026, 0.4, 0.01, acero, s * 0.004, 0.2, 0, 0.004)); b.add(caja(0.05, 0.055, 0.012, acero, -s * 0.006, 0.415, 0, 0.012)); PINZA.add(b); }
  PINZA.add(caja(0.05, 0.05, 0.026, acero, 0, -0.15, 0, 0.012)); const r = mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.036, 16), mat(0x4a5568, 0.4), 0, -0.15, 0); r.rotation.x = Math.PI / 2; PINZA.add(r);
  sombras(PINZA); scene.add(PINZA);
}
// dos lámparas prendidas sobre la mesa: llenan la pared de arriba en los generales
const COLGANTES = new THREE.Group(); scene.add(COLGANTES);
for (const [x, z, y] of [[-0.62, -0.7, 2.55], [0.42, -0.9, 2.62]]) { COLGANTES.add(mesh(new THREE.CylinderGeometry(0.007, 0.007, 1.6, 6), M.navy, x, y + 0.9, z)); const p = mesh(new THREE.CylinderGeometry(0.05, 0.27, 0.2, 28, 1, true), mat(C.gd, 0.5, { side: THREE.DoubleSide }), x, y, z); COLGANTES.add(p); const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 12), new THREE.MeshBasicMaterial({ color: 0xffeec4 })); b.position.set(x, y - 0.09, z); COLGANTES.add(b); }
COLGANTES.traverse((o) => { o.castShadow = false; });
const FRENTE = new THREE.Group(); scene.add(FRENTE);   // la pared del frente: solo en los contraplanos de Raúl
// ---- los cuadritos y el estante de la pared del frente (contraplanos de Fabián y Raúl) ----
{
  const g = FRENTE; const z = ZF - 0.06;
  g.add(caja(2 * XW, 0.95, 0.03, MADERA, 0, 0.475, z, 0.005)); g.add(caja(2 * XW, 0.05, 0.06, MADERA2, 0, 0.95, z - 0.01, 0.008));
  for (const y of [1.55, 2.05]) { g.add(caja(2.6, 0.04, 0.24, MADERA2, -0.4, y, z - 0.12, 0.006)); for (let i = 0; i < 14; i++) { const b = crearBotella(mat([0x23362a, 0x3a2a20, 0x1a2236, 0x4a1f24][(i * 3 + (y > 2 ? 1 : 0)) % 4], 0.25), i % 3 !== 1); b.position.set(-1.6 + i * 0.185, y + 0.02, z - 0.12); b.scale.setScalar(1.2); g.add(b); } }
  for (const [x, c1, c2] of [[1.7, 0xc9a46b, 0x4a5a40], [2.5, 0x6b7a8f, 0x7a2c16]]) { g.add(caja(0.6, 0.75, 0.04, MADERA2, x, 1.75, z, 0.01)); g.add(caja(0.5, 0.65, 0.01, M.blanco, x, 1.75, z - 0.022, 0.004)); g.add(caja(0.36, 0.2, 0.01, mat(c1, 0.9), x, 1.85, z - 0.03, 0.02)); g.add(caja(0.36, 0.2, 0.01, mat(c2, 0.9), x, 1.62, z - 0.03, 0.02)); }
  sombras(g); fusionar(g);
}
// la carne sobre las brasas
{
  const y = 0.012, G = new THREE.Group(); PARR.add(G);
  for (let i = 0; i < 4; i++) { const t = crearTira(0.52); t.position.set(0.2 + (i % 2) * 0.03, y, -0.25 + i * 0.16); G.add(t); }
  for (let i = 0; i < 6; i++) { const c = crearEmbutido(0.2, 0.028, CHORIZO, 0.03 * (i % 2 ? 1 : -1), "chorizo"); c.position.set(-0.62 + i * 0.1, y, -0.05); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.08 : -0.08); G.add(c); }
  sombras(G); PARR.remove(CARNE_LL, CARNE_POCA);
}
fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]); fusionar(PARR);
