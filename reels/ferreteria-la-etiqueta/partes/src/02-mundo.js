// =====================================================================================================
// MATERIALES GUSTAVO, el mostrador: pared crema lisa con un tablero perforado navy (herramientas grandes), mostrador de madera
// =====================================================================================================
Object.assign(M, { blanco: mat(0xf6f5f0, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), latón: mat(0xd2a94e, 0.35, { metalness: 0.45 }), piso: mat(0x9aa3b0, 0.9), mad2: mat(0xa67a4c, 0.8), mad3: mat(0x8a6238, 0.8), paredC: mat(0xe9e5d6, 0.95), perf: mat(0x16243d, 0.9) });
const cil = (r1, r2_, h, m, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
const FERR = new THREE.Group(); scene.add(FERR);
const MOS = { x0: -1.9, x1: 1.95, z: 0, P: 0.62, h: 0.98 };
const ZB = -1.62;          // la pared del fondo
const TAB = { x0: -2.6, x1: 2.6, y0: 1.18, y1: 2.72 };   // el tablero perforado
{
  const g = new THREE.Group(); FERR.add(g);
  g.add(cajaS(10, 4.4, 0.1, M.paredC, 0, 2.2, ZB - 0.1));
  for (const s of [-1, 1]) { const c = mesh(new THREE.PlaneGeometry(8, 4.4), M.paredC, s * 3.4, 2.2, 0.7); c.rotation.y = -s * Math.PI / 2; g.add(c); }
  { const f = mesh(new THREE.PlaneGeometry(10, 4.4), M.paredC, 0, 2.2, 4.7); f.rotation.y = Math.PI; g.add(f); // el frente del local: la vidriera y la puerta
    const v = mesh(new THREE.PlaneGeometry(2.6, 1.7), new THREE.MeshBasicMaterial({ color: 0xdfe9ee }), -1.5, 1.72, 4.66); v.rotation.y = Math.PI; g.add(v);
    for (const [w, h, x, y] of [[2.8, 0.1, -1.5, 2.6], [2.8, 0.1, -1.5, 0.84], [0.1, 1.86, -0.15, 1.72], [0.1, 1.86, -2.85, 1.72], [0.07, 1.7, -1.5, 1.72]]) g.add(cajaS(w, h, 0.08, M.navy3, x, y, 4.62));
    g.add(cajaS(1.0, 2.2, 0.06, M.navy3, 1.1, 1.1, 4.64)); const vp = mesh(new THREE.PlaneGeometry(0.7, 1.3), new THREE.MeshBasicMaterial({ color: 0xdfe9ee }), 1.1, 1.45, 4.6); vp.rotation.y = Math.PI; g.add(vp); g.add(cajaS(10, 0.3, 0.05, M.edge, 0, 0.15, 4.66)); }
  // abajo del tablero: un estante bajo con cajas
  g.add(caja(5.4, 0.04, 0.3, M.madera, 0, 1.1, ZB + 0.1, 0.008));
  const piso = mesh(new THREE.PlaneGeometry(12, 12), M.piso, 0, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  fusionar(g);
}
{ // el tablero perforado: navy con agujeritos en grilla y un marco de madera
  const t = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#1a2a48"; x.fillRect(0, 0, w, h); x.fillStyle = "#0d1626"; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(64 + i * 128, 64 + j * 128, 15, 0, 7); x.fill(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; const W = TAB.x1 - TAB.x0, H = TAB.y1 - TAB.y0; t.repeat.set(W / 0.36, H / 0.36);
  const p = mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), (TAB.x0 + TAB.x1) / 2, (TAB.y0 + TAB.y1) / 2, ZB - 0.03); FERR.add(p);
  for (const y of [TAB.y0, TAB.y1]) FERR.add(caja(W + 0.08, 0.06, 0.06, M.madera, 0, y, ZB - 0.02, 0.008));
}
// ---- herramientas colgadas: pocas y grandes ----
const HERR = new THREE.Group(); FERR.add(HERR);
{
  const martillo = () => { const g = new THREE.Group(); g.add(caja(0.045, 0.42, 0.035, M.madera, 0, 0, 0, 0.014)); g.add(caja(0.2, 0.075, 0.07, M.metal, 0.0, 0.23, 0, 0.012)); const u = caja(0.09, 0.05, 0.05, M.metal, -0.13, 0.215, 0, 0.012); u.rotation.z = 0.5; g.add(u); return g; };
  const serrucho = () => { const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(0, 0.09); s.lineTo(0.56, 0.05); s.lineTo(0.56, -0.02); for (let i = 0; i < 14; i++) { s.lineTo(0.56 - (i + 0.5) * 0.04, -0.045 - i * 0.003); s.lineTo(0.56 - (i + 1) * 0.04, -0.02 - i * 0.004); } s.closePath(); const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false }), M.metal); g.add(m); g.add(caja(0.17, 0.19, 0.035, M.mad2, -0.06, 0.01, 0.004, 0.04)); return g; };
  const llave = () => { const g = new THREE.Group(); g.add(caja(0.045, 0.36, 0.022, M.metal, 0, 0, 0, 0.012)); for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.05, 0.019, 10, 28, s > 0 ? 4.6 : 6.28), M.metal, 0, s * 0.22, 0); a.rotation.z = s > 0 ? 2.4 : 0; g.add(a); } return g; };
  const cinta = () => { const g = new THREE.Group(); g.add(caja(0.17, 0.17, 0.06, M.g, 0, 0, 0, 0.04)); const c = cil(0.05, 0.05, 0.064, M.navy, 28); c.rotation.x = Math.PI / 2; g.add(c); g.add(caja(0.03, 0.1, 0.004, M.latón, 0.08, -0.11, 0, 0.001)); return g; };
  const nivel = () => { const g = new THREE.Group(); g.add(caja(0.6, 0.085, 0.04, M.g, 0, 0, 0, 0.012)); g.add(caja(0.13, 0.05, 0.044, M.cr, 0, 0, 0, 0.012)); for (const s of [-1, 1]) g.add(caja(0.07, 0.05, 0.044, M.navy, s * 0.22, 0, 0, 0.012)); return g; };
  for (const [f, x, y, r, k] of [[martillo, -1.05, 1.95, 0.12, 1.15], [serrucho, -1.02, 2.42, 0.1, 1.1], [cinta, 1.62, 1.72, 0.1, 1.2], [martillo, 1.3, 2.3, -0.1, 1.1], [nivel, -1.95, 1.75, 0.06, 1.1], [llave, 0.98, 2.36, 0.15, 1.1], [llave, -0.5, 2.03, -0.1, 1.0], [serrucho, 1.75, 2.4, 0.05, 1.0]]) { const g = f(); g.position.set(x, y, ZB + 0.03); g.rotation.z = r; g.scale.setScalar(k); HERR.add(g); }
  sombras(HERR); fusionar(HERR);
}
{ // el mostrador: tapa de madera, frente navy, zócalo verde
  const L = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2, g = new THREE.Group(); FERR.add(g);
  g.add(caja(L, 0.06, MOS.P, M.madera, cx, MOS.h - 0.03, 0, 0.015)); g.add(caja(L - 0.08, MOS.h - 0.06, MOS.P - 0.1, M.edge, cx, (MOS.h - 0.06) / 2, 0, 0.01));
  for (let i = 0; i < 7; i++) g.add(caja(0.48, 0.6, 0.02, M.navy3, MOS.x0 + 0.34 + i * 0.53, 0.5, MOS.P / 2 - 0.045, 0.015));
  g.add(caja(L - 0.06, 0.06, 0.02, M.g, cx, 0.86, MOS.P / 2 - 0.043, 0.008));
  fusionar(g);
}
// ---- LAS ETIQUETAS ----
const EW = 0.44, EH = 0.235;    // el tamaño de cada etiqueta (gordas y grandes: es la protagonista)
const etqT = (precio, fondo, { mano = false, nueva = false, vieja = 0 } = {}) => lienzo(1320, 705, (x, w, h) => {
  x.fillStyle = fondo; x.fillRect(0, 0, w, h);
  if (vieja) { semilla = 40 + vieja; for (let i = 0; i < 10 * vieja; i++) { x.fillStyle = "rgba(120,78,20,0.05)"; x.beginPath(); x.ellipse(az() * w, az() > 0.5 ? az() * 90 : h - az() * 90, 60 + az() * 150, 20 + az() * 50, az(), 0, 7); x.fill(); } const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(120,78,20,0.16)"); g.addColorStop(0.08, "rgba(120,78,20,0)"); g.addColorStop(0.92, "rgba(120,78,20,0)"); g.addColorStop(1, "rgba(120,78,20,0.16)"); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  x.strokeStyle = mano ? "rgba(22,36,61,0.0)" : "#16243d"; x.lineWidth = 16; x.beginPath(); x.roundRect(34, 34, w - 68, h - 68, 40); x.stroke();
  if (nueva) { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 120); x.fillStyle = "#0b1220"; x.fillRect(0, 120, w, 12); }
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = mano ? "#16243d" : "#0b1220"; const cy = nueva ? h * 0.61 : h * 0.53;
  if (mano) { // a marcador, la letra de papá: "N$" bien claro y separado del número
    x.font = CAV(420); const a = x.measureText("N").width, b = x.measureText("$").width, c = x.measureText("18.000").width, s = 46, e = 80, tot = a + s + b + e + c, k = Math.min(1, (w - 190) / tot); x.save(); x.translate(w / 2, cy); x.scale(k, k * 1.12); x.rotate(-0.025); x.textAlign = "left"; x.lineWidth = 13; x.strokeStyle = "#16243d"; x.lineJoin = "round"; let X = -tot / 2; for (const [t_, aw, sp] of [["N", a, s], ["$", b, e], ["18.000", c, 0]]) { x.strokeText(t_, X, 0); x.fillText(t_, X, 0); X += aw + sp; } x.restore();
    x.strokeStyle = "#16243d"; x.lineWidth = 15; x.lineCap = "round"; x.beginPath(); x.moveTo(150, h * 0.86); x.quadraticCurveTo(w * 0.5, h * 0.81, w - 130, h * 0.845); x.stroke(); return; }
  const px = Math.min(430, ajustar(x, precio, 900, 460, w - 130)); x.font = F(900, px); x.save(); x.translate(w / 2, cy); x.scale(1, nueva ? 1.12 : 1.26); x.fillText(precio, 0, 0); x.restore();
});
const CAPAS = [["$ 540", "#fdfcf5", {}], ["$ 380", "#f8f0d6", { vieja: 1 }], ["$ 220", "#f2e4b8", { vieja: 2 }], ["$ 98", "#ecd89d", { vieja: 3 }], ["N$ 18.000", "#e2c582", { mano: true, vieja: 4 }]].map(([p, c, o]) => ({ p, c, t: etqT(p, c, o) }));
const T820 = etqT("$ 820", "#fbfaf4"), T900 = etqT("$ 900", "#ffffff", { nueva: true }), TTAL = etqT("$ 3.400", "#f8f0d6", { vieja: 1 });
// una hoja que se enrolla sobre un cilindro: k 0 (pegada) → 1 (despegada). Origen en su esquina de abajo a la izquierda, frente +z
const VD = V3(-Math.cos(0.36), Math.sin(0.36), 0), RC = 0.042, DMAX = EW * Math.cos(0.36) + EH * Math.sin(0.36);
function doblar(x, y, k, r = RC) { // (x, y) de la hoja → su lugar en el aire
  const d = (x - EW) * VD.x + y * VD.y, s = k * DMAX - d; if (s <= 0) return [x, y, 0];
  const th = s / r, bx = x + VD.x * s, by = y + VD.y * s; let u, z; if (th < Math.PI) { u = r * Math.sin(th); z = r * (1 - Math.cos(th)); } else { u = -(s - Math.PI * r); z = 2 * r + 0.12 * (s - Math.PI * r); }
  return [bx - VD.x * u, by - VD.y * u, z];
}
function crearHoja(tex, reverso = "#efe9d8") {
  const g = new THREE.Group(), geo = new THREE.PlaneGeometry(EW, EH, 64, 20); geo.translate(EW / 2, EH / 2, 0); const base = geo.attributes.position.array.slice();
  const a = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: THREE.FrontSide })), b = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: reverso, roughness: 0.95, side: THREE.BackSide })); a.castShadow = true; g.add(a, b); let kk = -1;
  g.userData.poner = (k) => { if (k === kk) return; kk = k; const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const v = doblar(base[i], base[i + 1], k); p[i] = v[0]; p[i + 1] = v[1]; p[i + 2] = v[2]; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); };
  g.userData.mat = a.material; g.visible = false; return g;
}
// ---- EL EXHIBIDOR: tablero de madera con cuatro candados colgados; abajo, la pila (parte 1) o el riel (parte 2). Origen en su base, frente +z ----
const EXW = 0.56, EXH_H = 0.5, YE = 0.035;      // ancho, alto, dónde empieza la etiqueta
function crearCandado(k = 1) { const g = new THREE.Group(); g.add(caja(0.1, 0.085, 0.045, M.latón, 0, -0.05, 0, 0.016)); g.add(caja(0.102, 0.016, 0.047, M.metal, 0, -0.012, 0, 0.004)); const a = mesh(new THREE.TorusGeometry(0.03, 0.0085, 12, 28, Math.PI), M.metal, 0, 0.016, 0); g.add(a); for (const s of [-1, 1]) { const c = cil(0.0085, 0.0085, 0.03, M.metal, 12); c.position.set(s * 0.03, 0.002, 0); g.add(c); } const o = cil(0.011, 0.011, 0.004, M.navy, 16); o.rotation.x = Math.PI / 2; o.position.set(0, -0.05, 0.0235); g.add(o); g.add(caja(0.008, 0.022, 0.004, M.navy, 0, -0.064, 0.0235, 0.001)); g.scale.setScalar(k); return sombras(g); }
const madT = (sem, c0 = "#b98d5e") => lienzo(1024, 900, (x, w, h) => { x.fillStyle = c0; x.fillRect(0, 0, w, h); semilla = sem; for (let i = 0; i < 46; i++) { x.strokeStyle = az() > 0.5 ? "rgba(92,58,24,0.22)" : "rgba(255,226,180,0.16)"; x.lineWidth = 3 + az() * 8; const Y = az() * h, a = 10 + az() * 26; x.beginPath(); x.moveTo(-10, Y); x.bezierCurveTo(w * 0.3, Y + a, w * 0.6, Y - a, w + 10, Y + a * 0.4); x.stroke(); } });
const EX = new THREE.Group(); scene.add(EX);
const EXP = { x: -0.075, z: 0.1, giro: 0.1 }; EX.position.set(EXP.x, MOS.h, EXP.z); EX.rotation.y = EXP.giro;
{
  const f = new THREE.Mesh(rbox(EXW, EXH_H, 0.03, 0.012), [M.mad2, M.mad2, M.mad2, M.mad2, new THREE.MeshStandardMaterial({ map: madT(5), roughness: 0.85 }), M.mad2]); f.position.set(0, EXH_H / 2, -0.016); EX.add(f);
  EX.add(caja(EXW + 0.02, 0.03, 0.2, M.mad3, 0, 0.012, -0.06, 0.008));
  for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 0.132; const g = cil(0.006, 0.006, 0.05, M.metal, 10); g.rotation.x = Math.PI / 2; g.position.set(x, 0.448, 0.02); EX.add(g); const c = crearCandado(1.12); c.position.set(x, 0.41, 0.036); c.userData.i = i; EX.add(c); (EX.userData.cand ??= []).push(c); }
  sombras(EX);
}
// la pila: el taco (canto rayado de capas) y las hojas
const PILA = new THREE.Group(); PILA.position.set(-EW / 2, YE, 0); EX.add(PILA);
const cantoT = (v) => { const t = lienzo(256, 256, (x, w, h) => { semilla = 77; for (let i = 0; i < 16; i++) { const k = i / 16; x.fillStyle = ["#dcbb76", "#f3ead0", "#e7d4a0", "#fffdf4", "#cfae6c"][i % 5]; if (v) x.fillRect(k * w, 0, w / 16 + 1, h); else x.fillRect(0, k * h, w, h / 16 + 1); x.fillStyle = "rgba(70,45,12,0.5)"; if (v) x.fillRect(k * w, 0, 4, h); else x.fillRect(0, k * h, w, 4); } }); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); };
const cV = cantoT(true), cH = cantoT(false);
const TACO = new THREE.Mesh(new THREE.BoxGeometry(EW * 0.99, EH * 0.985, 1), [cV, cV, cH, cH, M.blanco, M.blanco]); TACO.castShadow = TACO.receiveShadow = true; PILA.add(TACO);
const TAPA = new THREE.Mesh(new THREE.PlaneGeometry(EW, EH), new THREE.MeshStandardMaterial({ map: CAPAS[0].t, roughness: 0.85 })); TAPA.receiveShadow = true; PILA.add(TAPA);
const HOJA = crearHoja(CAPAS[0].t), SUELTA = crearHoja(CAPAS[0].t), SUELTA2 = crearHoja(CAPAS[1].t); PILA.add(HOJA); scene.add(SUELTA, SUELTA2);
const ALTO_T = [0.05, 0.04, 0.03, 0.018, 0.006];      // cuánto sobresale el taco con la capa n arriba
// la pila con la capa n a la vista y la de arriba (n - 1) despegándose, k
function ponerPila(n, k = null, kEsq = 0) {
  PILA.visible = true; const h = ALTO_T[n]; TACO.scale.z = h; TACO.position.set(EW / 2, EH / 2, h / 2); TAPA.position.set(EW / 2, EH / 2, h + 0.0012); TAPA.material.map = CAPAS[n].t; TAPA.visible = true;
  if (k !== null) { HOJA.visible = true; HOJA.position.z = ALTO_T[n - 1] + 0.002; HOJA.userData.mat.map = CAPAS[n - 1].t; HOJA.userData.poner(k); }
  else if (kEsq > 0 && n < 4) { TAPA.material.map = CAPAS[n + 1].t; TAPA.position.z = h - 0.001; HOJA.visible = true; HOJA.position.z = h + 0.002; HOJA.userData.mat.map = CAPAS[n].t; HOJA.userData.poner(kEsq); }
}
// el riel: canaleta navy con una sola etiqueta que se desliza
const RIEL = new THREE.Group(); RIEL.position.set(0, YE, 0); EX.add(RIEL);
{ for (const y of [-0.004, EH + 0.004]) { RIEL.add(caja(EXW, 0.026, 0.012, M.navy2, 0, y, 0.006, 0.004)); RIEL.add(caja(EXW, 0.018, 0.008, M.navy2, 0, y, 0.022, 0.003)); } sombras(RIEL); }
const FICHAS = [T820, T900].map((t) => { const m = new THREE.Mesh(rbox(EW, EH, 0.006, 0.002), [M.blanco, M.blanco, M.blanco, M.blanco, new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }), M.blanco]); m.castShadow = m.receiveShadow = true; m.position.set(0, EH / 2, 0.0145); RIEL.add(m); return m; });
// ---- el segundo exhibidor: el taladro, con su etiqueta (solo P5) ----
const EXT = new THREE.Group(); scene.add(EXT);
const TALHOJA = crearHoja(TTAL);
{
  EXT.add(caja(0.5, 0.6, 0.03, M.mad2, 0, 0.3, -0.016, 0.012)); EXT.add(caja(0.52, 0.03, 0.2, M.mad3, 0, 0.012, -0.06, 0.008));
  const d = new THREE.Group(); d.position.set(-0.02, 0.46, 0.06); EXT.add(d); const c = cil(0.05, 0.055, 0.2, M.g, 28); c.rotation.z = Math.PI / 2; d.add(c); const n = cil(0.028, 0.045, 0.06, M.navy, 24); n.rotation.z = -Math.PI / 2; n.position.x = 0.13; d.add(n); const me = cil(0.008, 0.008, 0.12, M.metal, 12); me.rotation.z = Math.PI / 2; me.position.x = 0.21; d.add(me); const ma = caja(0.06, 0.15, 0.055, M.navy, -0.05, -0.1, 0, 0.02); ma.rotation.z = -0.15; d.add(ma); d.add(caja(0.1, 0.05, 0.075, M.navy, -0.04, -0.185, 0, 0.014));
  const TW = EW * 0.86; TALHOJA.scale.setScalar(0.86); TALHOJA.position.set(-TW / 2, 0.03, 0.02); TALHOJA.visible = true; EXT.add(TALHOJA); EXT.add(caja(TW * 0.98, EH * 0.84, 0.018, M.blanco, 0, 0.03 + EH * 0.43, 0.009, 0.003)); sombras(EXT); TALHOJA.children.forEach((m) => (m.receiveShadow = false));
}
// ---- LA CAJA REGISTRADORA (la de ferreteria-gremio), con el visor grande hacia el cliente ----
const REG = new THREE.Group(); scene.add(REG); const REP = { x: 0.41, z: -0.02, giro: -0.06 }; REG.position.set(REP.x, MOS.h, REP.z); REG.rotation.y = REP.giro;
const VW = 0.34, VH = 0.155, visT = lienzo(680, 310, () => {}); let claveVis = "";
function ponerVisor(s, c = "#efeee5") { const k = s + c; if (k === claveVis) return; claveVis = k; const { x } = visT.userData; x.fillStyle = "#0b1220"; x.fillRect(0, 0, 680, 310); x.fillStyle = c; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 270); x.fillText(s, 340, 168); visT.needsUpdate = true; }
{
  const cr = mat(0xe9e5d6, 0.55), n3 = M.navy3;   // el cliente está en +z: el teclado queda del lado de Gustavo (-z)
  REG.add(caja(0.38, 0.15, 0.36, cr, 0, 0.075, 0, 0.025)); REG.add(caja(0.33, 0.085, 0.012, mat(0xd2cdba, 0.6), 0, 0.07, 0.181, 0.01)); REG.add(caja(0.09, 0.016, 0.02, M.navy2, 0, 0.085, 0.19, 0.006));
  const tp = caja(0.36, 0.05, 0.2, cr, 0, 0.165, -0.06, 0.02); tp.rotation.x = -0.32; REG.add(tp);
  const tecl = new THREE.Group(); tecl.position.set(0, 0.195, -0.06); tecl.rotation.x = -0.32; REG.add(tecl); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const b = cil(0.016, 0.016, 0.012, i === 4 && j === 0 ? M.g : n3, 14); b.position.set(-0.12 + i * 0.06, 0, -0.06 + j * 0.055); tecl.add(b); }
  REG.add(cajaS(0.05, 0.12, 0.024, n3, 0, 0.185, 0.055));   // (r2) el poste del visor, atrás: la arista de la caja redondeada se colaba por delante del 820
  const v = new THREE.Group(); v.position.set(0, 0.25, 0.1); REG.add(v); v.add(caja(VW + 0.036, VH + 0.036, 0.05, M.navy, 0, 0, 0, 0.018)); v.add(plano(VW, VH, visT, 0, 0, 0.032, true)); REG.userData.visor = v;
  sombras(REG);
}
// ---- EL MARCO: la etiqueta de papá, colgada atrás de la caja (solo parte 2) ----
const MARCO = new THREE.Group(); scene.add(MARCO); const MW = 0.74, MH = MW * EH / EW;
{ MARCO.add(caja(MW + 0.2, MH + 0.27, 0.03, M.mad3, 0, -0.03, 0, 0.012)); MARCO.add(caja(MW + 0.12, MH + 0.19, 0.012, M.cr, 0, -0.03, 0.014, 0.004)); const p = plano(MW, MH, CAPAS[4].t, 0, 0.012, 0.0215); MARCO.add(p); const ch = lienzo(860, 180, (x, w, h) => { x.fillStyle = "#d2a94e"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 140); x.fillText("La de papá", w / 2, h * 0.54); }); MARCO.add(plano(0.52, 0.109, ch, 0, -MH / 2 - 0.06, 0.0225)); sombras(MARCO); }
// ---- los rollos, la impresora y la tira ----
const etqMini = (x, X, Y, W, H, s, verde = true) => { x.fillStyle = "#ffffff"; rr(x, X, Y, W, H, 16); if (verde) { x.fillStyle = "#5ce611"; x.fillRect(X, Y + 10, W, H * 0.16); } x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; const p = ajustar(x, s, 900, H * 0.62, W - 30); x.font = F(900, p); x.fillText(s, X + W / 2, Y + H * 0.6); };
const rolloT = lienzo(2048, 256, (x, w, h) => { x.fillStyle = "#cfd6df"; x.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) etqMini(x, i * 341 + 14, 22, 313, 212, ["$ 90", "$ 145", "$ 60", "$ 230", "$ 75", "$ 310"][i], false); });
function crearRollo() { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.12, 48, 1, true), new THREE.MeshStandardMaterial({ map: rolloT, roughness: 0.8 }))); for (const s of [-1, 1]) { const a = mesh(new THREE.RingGeometry(0.035, 0.105, 40), M.cr2, 0, s * 0.06, 0); a.rotation.x = -s * Math.PI / 2; g.add(a); for (const r of [0.055, 0.075, 0.092]) { const l = mesh(new THREE.TorusGeometry(r, 0.0012, 6, 40), M.cr3, 0, s * 0.0605, 0); l.rotation.x = Math.PI / 2; g.add(l); } } g.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.121, 28, 1, true), new THREE.MeshStandardMaterial({ color: C.kraft, side: THREE.DoubleSide }))); return sombras(g); }
const ROLLOS = [crearRollo(), crearRollo()]; ROLLOS.forEach((r) => scene.add(r));
const IMP = new THREE.Group(); scene.add(IMP);
const tiraT = lienzo(512, 2048, (x, w, h) => { x.fillStyle = "#cfd6df"; x.fillRect(0, 0, w, h); ["$ 900", "$ 690", "$ 1.250", "$ 340", "$ 85", "$ 2.100"].forEach((s, i) => etqMini(x, 22, i * 341 + 18, w - 44, 305, s)); });
const TIRA_L = 0.62, TIRA_W = 0.155; let TIRA;
{ IMP.add(caja(0.27, 0.2, 0.24, M.navy2, 0, 0.1, -0.02, 0.03)); IMP.add(caja(0.2, 0.012, 0.03, M.navy, 0, 0.13, 0.102, 0.004)); IMP.add(caja(0.27, 0.02, 0.242, M.g, 0, 0.172, -0.02, 0.008)); const l = mesh(new THREE.SphereGeometry(0.009, 12, 10), M.g, 0.1, 0.05, 0.103); IMP.add(l); sombras(IMP);
  const geo = new THREE.PlaneGeometry(TIRA_W, TIRA_L, 1, 40); TIRA = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tiraT, roughness: 0.8, side: THREE.DoubleSide })); TIRA.castShadow = true; IMP.add(TIRA); const uv0 = geo.attributes.uv.array.slice();
  // sale s metros por la ranura, cae en curva y se apoya en el mostrador
  IMP.userData.tira = (s) => { TIRA.visible = s > 0.004; const p = geo.attributes.position.array, u = geo.attributes.uv.array; for (let i = 0; i <= 40; i++) { const q = (i / 40) * s, z0 = 0.118; const v = Math.min(1, q / 0.27), y0 = 0.13 * (1 - v * v * (3 - 2 * v)); let y = y0; const z = z0 + q * 0.94; y = Math.max(y, 0.004); for (const j of [0, 1]) { const n = (i * 2 + j) * 3; p[n] = (j - 0.5) * TIRA_W; p[n + 1] = y; p[n + 2] = z; const m = (i * 2 + j) * 2; u[m] = uv0[m]; u[m + 1] = (s - q) / TIRA_L; } } geo.attributes.position.needsUpdate = geo.attributes.uv.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); };
}
// ---- el billete viejo (genérico) y el candado que llevan en la mano ----
const BILL = crearBillete(0.42, 0.197, "100.000", "NUEVOS PESOS"); scene.add(BILL);
const CANDM = [crearCandado(1.15), crearCandado(1.15)]; CANDM.forEach((c) => scene.add(c));
