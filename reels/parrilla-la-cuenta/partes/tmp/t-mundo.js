// =====================================================================================================
// LA MESA 8: un tramo a lo largo de z. Izquierda (x < 0): Walter (fila 1), la silla de Pérez (fila 2) y Fabián de pie (fila 3). Derecha:
// Carolina (1), Susana (2), Leandro (3). En la cabecera del fondo, Jimena.
// =====================================================================================================
const TD = 0.74, TH = 0.74, TZ0 = -0.1, TZ1 = 2.5, SX = 0.64, FZ = [0.35, 1.2, 2.05];
const ASI = {
  walter: { x: -SX + 0.02, z: FZ[0] - 0.12, g: Math.PI / 2 }, perez: { x: -SX - 0.08, z: FZ[1] + 0.12, g: Math.PI / 2 },
  carolina: { x: SX - 0.06, z: FZ[0] - 0.05, g: -Math.PI / 2 }, susana: { x: SX, z: FZ[1], g: -Math.PI / 2 }, leandro: { x: SX + 0.08, z: FZ[2] + 0.06, g: -Math.PI / 2 },
  jimena: { x: 0, z: TZ0 - 0.27, g: 0 },
};
const mantel8T = mantelT.clone(); mantel8T.needsUpdate = true; mantel8T.repeat.set(1.5, 4.4);
const MANTEL8 = new THREE.MeshStandardMaterial({ map: mantel8T, roughness: 0.9 });
const FALDA = mat(0x101a30, 0.9);   // la caída lisa: la trama fina titilaba
const MESA8 = new THREE.Group(); scene.add(MESA8);
const SILLAS8 = {};
{
  const L = TZ1 - TZ0, zc = (TZ0 + TZ1) / 2, g = new THREE.Group(); MESA8.add(g);
  g.add(caja(TD, 0.045, L, MADERA, 0, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 0, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, sx * (TD / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  const tapa = mesh(new THREE.BoxGeometry(TD + 0.03, 0.012, L + 0.03), MANTEL8, 0, TH + 0.006, zc); g.add(tapa);
  for (const s of [-1, 1]) { g.add(caja(0.008, 0.17, L + 0.03, FALDA, s * (TD / 2 + 0.015), TH - 0.08, zc, 0.003)); g.add(caja(TD + 0.03, 0.17, 0.008, FALDA, 0, TH - 0.08, s > 0 ? TZ1 + 0.015 : TZ0 - 0.015, 0.003)); }
  sombras(g); fusionar(g);
  for (const [k, a] of Object.entries(ASI)) { const s = crearSilla(); s.position.set(a.x + (k === "jimena" ? 0 : Math.sign(a.x) * 0.02), 0, a.z - (k === "jimena" ? 0.02 : 0)); s.rotation.y = a.g; sombras(s); fusionar(s); MESA8.add(s); SILLAS8[k] = s; }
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
// ---- LA PROVOLETERA: sartencita de hierro con dos orejas sobre su tabla, raspada; los cinco tenedores en abanico ----
const raspT = lienzo(512, 512, (x, w) => {
  x.fillStyle = "#23262c"; x.fillRect(0, 0, w, w); x.lineCap = "round"; semilla = 17;
  x.strokeStyle = "#e6b84e"; for (let i = 0; i < 17; i++) { const a = i * 0.37 + az() * 0.2, r0 = 205 + az() * 26; x.lineWidth = 16 + az() * 22; x.beginPath(); x.arc(w / 2, w / 2, r0, a, a + 0.16 + az() * 0.22); x.stroke(); }
  x.strokeStyle = "rgba(214,160,62,0.8)"; for (let i = 0; i < 12; i++) { const a = az() * 6.28, r1 = 60 + az() * 110; x.lineWidth = 6 + az() * 6; x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * r1, w / 2 + Math.sin(a) * r1); x.lineTo(w / 2 + Math.cos(a + 0.35) * (r1 + 50), w / 2 + Math.sin(a + 0.35) * (r1 + 50)); x.stroke(); }
  x.fillStyle = "#6a9a34"; for (let i = 0; i < 26; i++) { const a = az() * 6.28, r1 = 40 + az() * 170; x.fillRect(w / 2 + Math.cos(a) * r1, w / 2 + Math.sin(a) * r1, 10, 6); }
});
function crearProvoletera(llena = false) {
  const g = new THREE.Group(), R = 0.15;
  g.add(caja(0.46, 0.022, 0.4, MADERA2, 0, 0.011, 0, 0.02)); g.add(caja(0.4, 0.004, 0.34, mat(0x7a5638, 0.7), 0, 0.022, 0, 0.012));
  const pared = mesh(new THREE.CylinderGeometry(R + 0.012, R - 0.004, 0.045, 40, 1, true), HIERRO, 0, 0.047, 0); pared.material = HIERRO.clone(); pared.material.side = THREE.DoubleSide; g.add(pared);
  const bor = mesh(new THREE.TorusGeometry(R + 0.012, 0.008, 10, 44), HIERRO, 0, 0.069, 0); bor.rotation.x = Math.PI / 2; g.add(bor);
  const fon = mesh(new THREE.CircleGeometry(R, 40), new THREE.MeshStandardMaterial({ map: llena ? provT : raspT, roughness: 0.6 }), 0, llena ? 0.058 : 0.032, 0); fon.rotation.x = -Math.PI / 2; g.add(fon);
  if (llena) { const q = mesh(new THREE.CylinderGeometry(R - 0.006, R - 0.006, 0.026, 36), [mat(0xe2b04a, 0.35), new THREE.MeshStandardMaterial({ map: provT, roughness: 0.4 }), mat(0xe2b04a, 0.35)], 0, 0.06, 0); g.add(q); }
  for (const s of [-1, 1]) { const o = mesh(new THREE.TorusGeometry(0.034, 0.009, 8, 20), HIERRO, 0, 0.062, s * (R + 0.034)); o.rotation.x = Math.PI / 2; g.add(o); }
  return sombras(g);
}
function crearTenedorG() { // tenedor grande y legible: mango de madera clara con remaches, cabeza y cuatro dientes de acero (la punta hacia -z)
  const g = new THREE.Group(), m = mat(0xe0b77c, 0.55);
  g.add(caja(0.026, 0.018, 0.13, m, 0, 0, 0.17, 0.008)); for (const z of [0.13, 0.2]) { const r = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.02, 10), ACERO, 0, 0, z); g.add(r); }
  g.add(caja(0.012, 0.009, 0.1, ACERO, 0, 0, 0.065, 0.004)); g.add(caja(0.044, 0.008, 0.035, ACERO, 0, 0, 0.004, 0.004));
  for (let i = 0; i < 4; i++) g.add(caja(0.0065, 0.007, 0.066, ACERO, -0.018 + i * 0.012, 0, -0.04, 0.003));
  return sombras(g);
}
const PROVO = crearProvoletera(); MESA8.add(PROVO); PROVO.position.set(0, TY, 1.02); PROVO.rotation.y = Math.PI / 2;
const TENS = [["jimena", 0], ["walter", 0.95], ["carolina", -0.85], ["susana", -1.6], ["leandro", -2.4]].map(([k, a]) => { // a: de dónde viene el mango (0 = la cabecera del fondo)
  const t = crearTenedorG(), d = V3(-Math.sin(a), 0, -Math.cos(a)); t.position.set(d.x * 0.095, TY + 0.052, 1.02 + d.z * 0.095); t.rotation.order = "YXZ"; t.rotation.y = Math.atan2(d.x, d.z); t.rotation.x = -0.13; MESA8.add(t); return t;
});
const TEN_P = (() => { const a = 1.85, t = crearTenedorG(), d = V3(-Math.sin(a), 0, -Math.cos(a)); t.position.set(d.x * 0.095, TY + 0.052, 1.02 + d.z * 0.095); t.rotation.order = "YXZ"; t.rotation.y = Math.atan2(d.x, d.z); t.rotation.x = -0.13; MESA8.add(t); return t; })();   // el de Pérez: solo en la parte 2, son seis
const PROV_PORT = new THREE.Group(); scene.add(PROV_PORT); { const p = crearProvoletera(); p.rotation.y = Math.PI / 2; PROV_PORT.add(p); TENS.forEach((t) => { const c = t.clone(); c.position.sub(V3(0, TY, 1.02)); PROV_PORT.add(c); }); PROV_PORT.visible = false; }   // la de la portada, en la mano de Raúl
const USADA = new THREE.Group(); MESA8.add(USADA);   // lo que comieron (P1-P5, Q1-Q4)
let BOTE8;
{
  const pl = (k, x, z, r, tipo) => { const p = crearPlatoSucio(tipo); p.scale.setScalar(1.28); p.position.set(x, TY, z); p.rotation.y = r; USADA.add(p); };
  pl("walter", -0.21, 0.2, 0.4); pl("leandro", 0.21, 2.12, 2.0); pl("carolina", 0.21, 0.34, 1.0, "hoja"); pl("susana", 0.21, 1.42, -1.6); pl("jimena", 0.0, 0.08, 0.0);
  for (const [x, z] of [[0.0, 1.78]]) { const b = BOTE8 = crearBotella(mat(0x2a1a22, 0.2)); b.scale.setScalar(K * 0.95); b.position.set(x, TY, z); USADA.add(b); }
  for (const [x, z, a] of [[-0.3, 0.62, 0.5], [0.31, 1.1, 0.4], [0.17, -0.02, 0.6], [0.31, 0.06, 0.5]]) { const v = crearVaso(a); v.scale.setScalar(1.35); v.position.set(x, TY, z); USADA.add(v); }
  { const b = crearBotella(mat(0x2a1a22, 0.2)); b.scale.setScalar(K * 0.95); b.position.set(0.02, TY, 0.36); USADA.add(b); }   // la segunda botella de la cuenta
  sombras(USADA); USADA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; });
}
const SIFON8 = crearSifon(); SIFON8.scale.setScalar(1.55); SIFON8.position.set(-0.05, TY, 0.62); sombras(SIFON8); MESA8.add(SIFON8);
const COPA_W = crearCopaVino(0.95); COPA_W.scale.setScalar(2.0); scene.add(COPA_W);   // la de Walter
const COPA_L = crearCopaVino(0.45); COPA_L.scale.setScalar(1.5); COPA_L.position.set(0.06, TY, 2.06); MESA8.add(COPA_L);
const COPA_S = crearCopaVino(0.35); COPA_S.scale.setScalar(1.5); COPA_S.position.set(0.27, TY, 1.74); MESA8.add(COPA_S);
// ---- el billete de 200 abajo del vaso (el lugar de Pérez) ----
const billT = lienzo(1024, 460, (x, w, h) => {
  x.fillStyle = "#e9e6d3"; x.fillRect(0, 0, w, h); x.fillStyle = "#cfe0bd"; x.fillRect(24, 24, w - 48, h - 48); x.strokeStyle = "#3f7a22"; x.lineWidth = 12; x.strokeRect(38, 38, w - 76, h - 76);
  x.strokeStyle = "rgba(63,122,34,0.35)"; x.lineWidth = 4; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(w * 0.17, h / 2, 26 + i * 17, 0, 7); x.stroke(); }
  x.fillStyle = "#1f4a12"; x.font = F(900, 290); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("200", w * 0.6, h * 0.53); x.font = F(800, 60); 
});
const BILLETE = new THREE.Group(); MESA8.add(BILLETE);
{ const geo = new THREE.PlaneGeometry(0.34, 0.155, 16, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.006 + 0.008 * Math.pow(Math.abs(p.getX(i)) / 0.17, 2)); geo.computeVertexNormals();
  const b = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: billT, roughness: 0.85, side: THREE.DoubleSide })); b.rotation.x = -Math.PI / 2; b.receiveShadow = true; BILLETE.add(b);
  const v = crearVaso(0.35); v.scale.setScalar(1.35); v.position.set(-0.128, 0.008, -0.03); BILLETE.add(v); BILLETE.position.set(-0.15, TY, 1.5); BILLETE.rotation.y = -0.35; }
// ---- el cartelito de la mesa con el código (solo parte 2); un dibujo que no se puede escanear ----
const codigo = (x, X, Y, S) => { // patrón decorativo: círculos y barras, sin las marcas de un código real
  const n = 9, c = S / n; semilla = 77; x.fillStyle = "#0b1220";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (az() < 0.42) continue; const k = az(); x.beginPath(); if (k < 0.5) x.arc(X + (i + 0.5) * c, Y + (j + 0.5) * c, c * 0.4, 0, 7); else x.roundRect(X + (i + 0.1) * c, Y + (j + 0.1) * c, c * 0.8, c * 0.8, c * 0.2); x.fill(); }
  x.fillStyle = "#ffffff"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.17, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.13, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.font = F(900, S * 0.17); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("8", X + S / 2, Y + S / 2 + S * 0.01);
};
const cartT = lienzo(600, 860, (x, w, h) => {
  x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 220); x.fillStyle = "#5ce611"; x.fillRect(0, 220, w, 16);
  x.fillStyle = "#efeee5"; x.font = F(900, 138); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MESA 8", w / 2, 116); codigo(x, 80, 290, 440); x.fillStyle = "#0b1220"; x.font = F(800, 74); x.fillText("Tu cuenta", w / 2, 796);
});
const CARTELITO = new THREE.Group(); MESA8.add(CARTELITO);
{ const p = plano(0.21, 0.3, cartT, 0, 0.165, 0.008); CARTELITO.add(caja(0.225, 0.315, 0.012, M.blanco, 0, 0.165, 0, 0.012)); CARTELITO.add(p); CARTELITO.add(caja(0.25, 0.022, 0.09, MADERA2, 0, 0.011, 0, 0.008)); sombras(CARTELITO); CARTELITO.position.set(-0.17, TY, 2.24); CARTELITO.rotation.y = 0.0; }
// ---- el ticket largo, la calculadora, la libretita y los celulares ----
const ticketT = lienzo(320, 1400, (x, w, h) => {
  x.fillStyle = "#f6f1de"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 64); x.fillText("MESA 8", w / 2, 80);
  for (let i = 0; i < 17; i++) { x.fillStyle = "#4a5568"; x.fillRect(28, 165 + i * 58, 120 + (i * 37) % 60, 16); x.fillRect(w - 92, 165 + i * 58, 64, 16); }
  x.fillStyle = "#0b1220"; x.fillRect(20, 1170, w - 40, 8); x.font = F(900, 54); x.fillText("TOTAL", w / 2, 1225); x.font = F(900, 74); x.fillText("$ 9.000", w / 2, 1310);
});
const TICKET = new THREE.Group(); scene.add(TICKET);   // cuelga del origen hacia abajo
{ const L = 0.6, geo = new THREE.PlaneGeometry(0.15, L, 1, 26); geo.translate(0, -L / 2, 0); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const v = -p.getY(i) / L; p.setZ(i, 0.05 * Math.sin(v * 3.0) + 0.07 * Math.pow(Math.max(0, v - 0.78) / 0.22, 2)); } geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: ticketT, roughness: 0.9, side: THREE.DoubleSide })); m.castShadow = true; m.position.y = 0.05; TICKET.add(m); }
const calcTx = (num) => lienzo(300, 440, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#e6ecd2"; rr(x, 24, 26, w - 48, 104, 12); x.fillStyle = "#0b1220"; x.font = F(900, 76); x.textAlign = "right"; x.textBaseline = "middle"; x.fillText(num, w - 40, 82); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = i === 3 ? "#5ce611" : "#efeee5"; rr(x, 26 + i * 64, 156 + j * 68, 54, 54, 12); } });
const CALC = new THREE.Group(); scene.add(CALC); CALC.add(caja(0.155, 0.225, 0.022, M.navy3, 0, 0, 0, 0.016)); const CALC_A = calcTx("9000"), CALC_B = calcTx("1950"), CALC_P = plano(0.145, 0.213, CALC_A, 0, 0, 0.0125, true); CALC.add(CALC_P); sombras(CALC);
const LIBRETITA = new THREE.Group(); scene.add(LIBRETITA); LIBRETITA.add(caja(0.12, 0.17, 0.016, M.navy3, 0, 0, 0, 0.008)); LIBRETITA.add(caja(0.108, 0.155, 0.004, M.blanco, 0, 0, 0.009, 0.004)); sombras(LIBRETITA);
const pantMini = (verde) => lienzo(200, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 84); x.fillStyle = "#5ce611"; x.fillRect(0, 84, w, 8); x.fillStyle = "#efeee5"; x.font = F(900, 40); x.textBaseline = "middle"; x.fillText("Mesa 8", 16, 44); for (let i = 0; i < 3; i++) { x.fillStyle = "#ffffff"; rr(x, 12, 108 + i * 62, w - 24, 52, 10); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 40, 134 + i * 62, 16, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; rr(x, 26, 126 + i * 62, 90, 14, 7); } x.fillStyle = verde ? "#5ce611" : "#16243d"; rr(x, 12, 310, w - 24, 72, 18); });
const CELS = ["walter", "fabian", "perez", "carolina", "leandro", "susana", "jimena"].map((k) => { const c = crearCelular(pantMini(k === "perez"), k === "walter" ? 0x3b2a20 : k === "carolina" ? 0xc7655b : C.navy3, 0.08, 0.162); c.scale.setScalar(1.35); scene.add(c); return [k, c]; });
const CEL = Object.fromEntries(CELS);
// el celular de Fabián: funda verde oscuro con la cámara a la vista (el dorso navy se perdía contra el chaleco)
{ const c = CEL.fabian, m = mat(C.gd, 0.45); c.children[0].material = m; c.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; c.add(l); } }
const PROV_LL = crearProvoletera(true); scene.add(PROV_LL); const VAPOR = crearVapor(9); scene.add(VAPOR);
// ---- las siluetas que esperan afuera (cuadro 0 y Q1) y los comensales del fondo ----
const ESPERAN = new THREE.Group(); scene.add(ESPERAN);
[[1.32, -3.75, 61], [1.86, -3.7, 64], [1.6, -4.15, 67]].forEach(([x, z, s]) => { const c = crearComensal(s); c.position.set(x, 0.12, z); ESPERAN.add(c); }); sombras(ESPERAN); fusionar(ESPERAN);
// ---- los cuadritos y el estante de la pared del frente (contraplanos de Fabián y Raúl) ----
{
  const g = new THREE.Group(); scene.add(g); const z = ZF - 0.06;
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
