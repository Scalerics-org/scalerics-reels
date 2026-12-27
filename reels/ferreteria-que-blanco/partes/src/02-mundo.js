// =====================================================================================================
// MATERIALES GUSTAVO, el rincón de pinturas: pared navy claro, el casillero con 14 tarros acostados (la tapa blanca hacia cámara),
// abajo un estante de herramientas, el mostrador de siempre
// =====================================================================================================
Object.assign(M, { blanco: mat(C.blanco, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), lata: mat(0x8b97a6, 0.42, { metalness: 0.35 }), pegb: mat(0x24385c, 0.9), fondo: mat(0x22365a, 0.95), casil: mat(0x101a2f, 0.9), piso: mat(0x8f98a6, 0.9) });
const cil = (r1, r2_, h, m, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
const FERR = new THREE.Group(); scene.add(FERR);
const MOS = { x0: -1.9, x1: 1.95, z: 0, P: 0.56, h: 0.98 };
const BL = { tiza: "#efeee5", leche: "#f8efd2", novia: "#f7dcd8" };
const BLANCOS = ["#efeee5", "#f8f3e4", "#f6ebe7", "#e9eeee", "#fbfaf4", "#f1ead8", "#f5f1ea", "#e8ebe2", "#fbf3e8", "#eef1f4", "#f5efdd", "#f8f7ee", "#efe6e0", "#f3f5ec"];
const ZB = -1.75, EST = { x: -0.32, y: 1.98, paso: 0.33, alto: 0.36, r: 0.138 };      // el casillero: centro, separación
const lataY = (i) => V3(EST.x + ((i % 7) - 3) * EST.paso, EST.y + (i < 7 ? 1 : -1) * EST.alto / 2, ZB + 0.24);
{
  const g = new THREE.Group(); FERR.add(g);
  g.add(cajaS(10, 4.4, 0.1, M.fondo, 0, 2.2, ZB - 0.1));
  for (const s of [-1, 1]) { const c = mesh(new THREE.PlaneGeometry(8, 4.4), M.fondo, s * 3.4, 2.2, 0.7); c.rotation.y = -s * Math.PI / 2; g.add(c); }
  { const f = mesh(new THREE.PlaneGeometry(10, 4.4), M.fondo, 0, 2.2, 4.7); f.rotation.y = Math.PI; g.add(f); // el frente del local: la vidriera
    const v = mesh(new THREE.PlaneGeometry(1.7, 1.9), new THREE.MeshBasicMaterial({ color: 0xdfe9ee }), -2.1, 1.65, 4.66); v.rotation.y = Math.PI; g.add(v); for (const [w, h, x, y] of [[1.9, 0.09, -2.1, 2.64], [1.9, 0.09, -2.1, 0.66], [0.09, 2.0, -1.2, 1.65], [0.09, 2.0, -3.0, 1.65], [0.06, 1.9, -2.1, 1.65]]) g.add(cajaS(w, h, 0.08, M.madera, x, y, 4.62)); g.add(cajaS(10, 0.3, 0.05, M.edge, 0, 0.15, 4.66)); }
  // el casillero
  const W = 7 * EST.paso + 0.06, H = 2 * EST.alto + 0.05;
  g.add(cajaS(W, H, 0.03, M.casil, EST.x, EST.y, ZB - 0.02));
  for (let k = 0; k <= 2; k++) g.add(caja(W + 0.06, 0.035, 0.3, M.madera, EST.x, EST.y + (k - 1) * EST.alto, ZB + 0.12, 0.008));
  for (let i = 0; i <= 7; i++) g.add(caja(0.028, H, 0.29, M.madera, EST.x + (i - 3.5) * EST.paso, EST.y, ZB + 0.12, 0.008));
  for (let i = 0; i < 14; i++) {
    const p = lataY(i), y = p.y - EST.alto / 2 + 0.0175 + EST.r + 0.004;
    const b = cil(EST.r, EST.r, 0.24, M.lata, 32); b.rotation.x = Math.PI / 2; b.position.set(p.x, y, p.z - 0.12); g.add(b);
    const t = cil(EST.r * 0.9, EST.r * 0.9, 0.012, new THREE.MeshStandardMaterial({ color: BLANCOS[i], roughness: 0.7, emissive: BLANCOS[i], emissiveIntensity: 0.22 }), 40); t.rotation.x = Math.PI / 2; t.position.set(p.x, y, p.z + 0.004); g.add(t);
    const a = mesh(new THREE.TorusGeometry(EST.r * 0.95, 0.011, 10, 44), M.metal, p.x, y, p.z + 0.004); g.add(a);
  }
  // abajo: un estante con herramientas (nada blanco: los blancos son catorce)
  g.add(caja(3.6, 0.035, 0.3, M.madera, EST.x, 1.3, ZB + 0.12, 0.008));
  semilla = 91; for (let x = EST.x - 1.7; x < EST.x + 1.6;) { const w = 0.14 + az() * 0.16, h = 0.12 + az() * 0.13, k = Math.floor(az() * 4); g.add(caja(w, h, 0.2, [M.kraft, M.navy3, M.gd, M.edge][k], x + w / 2, 1.318 + h / 2, ZB + 0.12, 0.012)); x += w + 0.04 + az() * 0.06; }
  // arriba: rodillos y pinceles colgados
  g.add(caja(3.4, 0.05, 0.05, M.madera, EST.x, 2.95, ZB + 0.0, 0.01));
  for (let i = 0; i < 9; i++) { const x = EST.x - 1.45 + i * 0.36; g.add(caja(0.045, 0.2, 0.03, i % 2 ? M.g : M.madera, x, 2.82, ZB + 0.05, 0.012)); if (i % 2) { const r = cil(0.045, 0.045, 0.24, M.edge); r.rotation.z = Math.PI / 2; r.position.set(x, 2.63, ZB + 0.06); g.add(r); } else { g.add(caja(0.1, 0.05, 0.034, M.metal, x, 2.7, ZB + 0.05, 0.006)); g.add(caja(0.1, 0.12, 0.03, M.kraft, x, 2.62, ZB + 0.05, 0.01)); } }
  const piso = mesh(new THREE.PlaneGeometry(12, 12), M.piso, 0, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  fusionar(g);
}
{ // el mostrador: frente navy, tapa de madera, zócalo verde
  const L = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2, g = new THREE.Group(); FERR.add(g);
  g.add(caja(L, 0.06, MOS.P, M.madera, cx, MOS.h - 0.03, 0, 0.015)); g.add(caja(L - 0.08, MOS.h - 0.06, MOS.P - 0.1, M.edge, cx, (MOS.h - 0.06) / 2, 0, 0.01));
  for (let i = 0; i < 7; i++) g.add(caja(0.48, 0.6, 0.02, M.navy3, MOS.x0 + 0.34 + i * 0.53, 0.5, MOS.P / 2 - 0.045, 0.015));
  g.add(caja(L - 0.06, 0.06, 0.02, M.g, cx, 0.86, MOS.P / 2 - 0.043, 0.008));
  fusionar(g);
}
// ---- EL TARRO: cilindro de metal, tapa, asa con mango, chorreado y etiqueta (cáscaras apenas más grandes). Origen en la base, frente +z ----
const chorroT = (color, sem) => lienzo(2048, 640, (x, w, h) => {
  x.clearRect(0, 0, w, h); semilla = sem; x.fillStyle = color; x.fillRect(0, 0, w, 46);
  for (let X = 0; X < w;) { const a = 26 + az() * 50, l = 70 + az() * (az() > 0.6 ? 400 : 190); x.beginPath(); x.roundRect(X, -40, a, l + 40, a / 2); x.fill(); x.beginPath(); x.arc(X + a / 2, l - a * 0.4, a * 0.58, 0, 7); x.fill(); X += a + 14 + az() * 90; }
});
const etiqT = (a, b, fondo = "#5ce611") => lienzo(1200, 760, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#0b1220"; rr(x, 0, 0, w, h, 60); x.fillStyle = fondo; rr(x, 22, 22, w - 44, h - 44, 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; const p1 = Math.min(ajustar(x, a, 900, 270, w - 110), ajustar(x, b, 900, 270, w - 110) * 1.25), p2 = Math.min(ajustar(x, b, 900, 270, w - 110), ajustar(x, a, 900, 270, w - 110) * 1.2); x.font = F(900, p1); x.fillText(a, w / 2, h * 0.31); x.font = F(900, p2); x.fillText(b, w / 2, h * 0.73); });
function crearTarro({ r = 0.14, h = 0.27, tapa = BL.tiza, chorreo = 0, etiqueta = null, asa = true, abierto = false } = {}) {
  const g = new THREE.Group(), u = {};
  g.add(mesh(new THREE.CylinderGeometry(r, r, h, 48), M.lata, 0, h / 2, 0));
  for (const y of [0.008, h - 0.004]) { const a = mesh(new THREE.TorusGeometry(r * 0.985, 0.009, 10, 48), M.metal, 0, y, 0); a.rotation.x = Math.PI / 2; g.add(a); }
  const tp = new THREE.Group(); tp.position.y = h; g.add(tp); u.tapa = tp;
  { const d = cil(r * 0.93, r * 0.93, 0.012, new THREE.MeshStandardMaterial({ color: tapa, roughness: 0.6 }), 44); d.position.y = 0.004; tp.add(d); const a = mesh(new THREE.TorusGeometry(r * 0.93, 0.008, 10, 48), M.metal, 0, 0.006, 0); a.rotation.x = Math.PI / 2; tp.add(a); }
  if (abierto) { tp.visible = false; const p = cil(r * 0.95, r * 0.95, 0.004, new THREE.MeshStandardMaterial({ color: tapa, roughness: 0.35 }), 44); p.position.y = h - 0.02; g.add(p); }
  if (etiqueta) { const L = 1.72, m = mesh(new THREE.CylinderGeometry(r + 0.002, r + 0.002, h * 0.72, 40, 1, true, -L / 2, L), new THREE.MeshStandardMaterial({ map: etiqT(...etiqueta), roughness: 0.6, transparent: true }), 0, h * 0.47, 0); m.castShadow = false; g.add(m); u.etiq = m; }
  if (chorreo) { const m = mesh(new THREE.CylinderGeometry(r + 0.0045, r + 0.0045, h, 64, 1, true, -Math.PI, Math.PI * 2), new THREE.MeshStandardMaterial({ map: chorroT("#efeee5", chorreo), roughness: 0.5, alphaTest: 0.5 }), 0, h / 2, 0); m.castShadow = false; g.add(m); u.chor = m; }
  if (asa) { const R = r * 0.98, c = []; for (let i = 0; i <= 20; i++) { const a = Math.PI * (i / 20); c.push(V3(Math.cos(a) * (r + 0.008), h * 0.86 + Math.sin(a) * R, 0)); } const as = new THREE.Group(); as.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 40, 0.0045, 8), M.metal)); const mg = cil(0.0135, 0.0135, 0.1, M.navy, 14); mg.rotation.z = Math.PI / 2; mg.position.y = h * 0.86 + R; as.add(mg); for (const s of [-1, 1]) as.add(caja(0.012, 0.035, 0.035, M.metal, s * (r + 0.006), h * 0.86, 0, 0.005)); g.add(as); u.asa = as; u.yAsa = h * 0.86 + R; }
  sombras(g); if (u.etiq) u.etiq.castShadow = false; g.userData = { ...u, r, h }; scene.add(g); g.visible = false; return g;
}
const TAR = {
  sin: crearTarro({ r: 0.155, h: 0.29, chorreo: 4242 }),
  con: crearTarro({ r: 0.155, h: 0.29, chorreo: 4242, etiqueta: ["SUSANA", "LIVING"] }),
  nuevo: crearTarro({ r: 0.155, h: 0.29, etiqueta: ["SUSANA", "LIVING"] }),
  chico: crearTarro({ r: 0.105, h: 0.2, etiqueta: ["SUSANA", "LIVING"], asa: false }),
  apoyo: crearTarro({ r: 0.15, h: 0.27 }),
  grac: crearTarro({ r: 0.155, h: 0.29, etiqueta: ["GRACIELA", "DORMITORIO"] }),
};
// los cinco litros de prueba: todos dicen "blanco"
const LITROS = ["NOVIA", "HIELO", "NUBE", "HUESO", "SEDA"].map((n) => { const t = crearTarro({ r: 0.125, h: 0.24, etiqueta: ["BLANCO", n], asa: false }); t.userData.etiq.material.map = etiqT("BLANCO", n, "#efeee5"); return t; });
// el asa gira en sus dos ojales
for (const k in TAR) { const a = TAR[k].userData.asa; if (!a) continue; const y = TAR[k].userData.h * 0.86; a.children.forEach((c) => (c.position.y -= y)); a.position.y = y; }
const asa = (T_, caida) => { const a = T_.userData.asa; if (a) a.rotation.x = caida ? -1.68 : 0; };
// ---- las tres tapas del abanico, con el nombre ----
const TAPAS = [["Tiza", BL.tiza], ["Leche", BL.leche], ["Novia", BL.novia]].map(([n, c]) => {
  const g = new THREE.Group(), R = 0.15; const t = lienzo(720, 720, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(700, 108); x.fillText("Blanco", w / 2, h * 0.36); x.font = F(900, 190); x.fillText(n.toLowerCase(), w / 2, h * 0.57); });
  const d = cil(R, R, 0.016, M.metal, 48); d.rotation.x = Math.PI / 2; g.add(d); const f = new THREE.Mesh(new THREE.CircleGeometry(R * 0.93, 48), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.25 })); f.position.z = 0.009; g.add(f);
  const a = mesh(new THREE.TorusGeometry(R * 0.95, 0.009, 10, 48), M.metal, 0, 0, 0.007); g.add(a); { const p = mesh(new THREE.CapsuleGeometry(0.019, 0.045, 6, 14), mat(PIEL.media, 0.55), 0, -R * 0.86, 0.016); p.name = "pulgar"; g.add(p); } scene.add(g); g.visible = false; return g;
});
TAPAS[1].getObjectByName("pulgar").visible = false; TAPAS.forEach((g, i) => { const p = g.getObjectByName("pulgar"), s = i - 1; p.position.set(s * 0.115, -0.085, 0.02); p.rotation.z = s * 0.95; });
// ---- EL RODILLO: mango verde (origen en el puño), varilla doblada, el rodillo. Eje +y ----
const ROD = new THREE.Group(); scene.add(ROD);
{ ROD.add(cil(0.019, 0.022, 0.17, M.g, 18)); const pts = [V3(0, 0.08, 0), V3(0, 0.15, 0), V3(0.13, 0.19, 0), V3(0.135, 0.28, 0), V3(0.1, 0.3, 0)]; ROD.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.12), 40, 0.006, 8), M.metal)); const r = cil(0.036, 0.036, 0.22, mat(0xf3efe2, 0.95), 26); r.rotation.z = Math.PI / 2; r.position.set(-0.012, 0.3, 0); ROD.add(r); for (const s of [-1, 1]) { const c = cil(0.03, 0.03, 0.006, M.navy2); c.rotation.z = Math.PI / 2; c.position.set(-0.012 + s * 0.112, 0.3, 0); ROD.add(c); } sombras(ROD); }
// =====================================================================================================
// EL LIVING DE SUSANA (x = XL): la pared crema tiza llena el cuadro. Los parches son planos con borde de rodillo; el revoque gris, debajo del 1
// =====================================================================================================
const XL = 40, ZP = -0.75, LIV = new THREE.Group(); scene.add(LIV);
const PAR = 0.45, PX = 0.5, PY0 = 1.86;      // lado del parche, separación, altura de la fila de abajo
const LUGAR = [[0, 0], [-0.5, 1], [0.5, 1], [-1, 0], [1, 0]].map(([i, j]) => V3(XL + i * PX, PY0 + j * PX, ZP));   // 1 abajo al medio (tapa el revoque), 2 y 3 arriba, 4 y 5 abajo a los costados
const COL_P = ["#f0a5a3", "#93c1ec", "#f5d568", "#c0a2e6", "#a2d470"];
M.tiza = new THREE.MeshStandardMaterial({ color: 0xefeee5, roughness: 1 });
{
  const p = mesh(new THREE.PlaneGeometry(9, 5), M.tiza, XL, 2.5, ZP - 0.004); LIV.add(p);
  LIV.add(caja(9, 0.14, 0.03, M.blanco, XL, 0.07, ZP + 0.012, 0.006));
  const f = mesh(new THREE.PlaneGeometry(9, 6), M.madera, XL, 0, 2.2); f.rotation.x = -Math.PI / 2; LIV.add(f);
}
function parcheT(color, sem, revoque = false) {
  return lienzo(512, 512, (x, w, h) => {
    x.clearRect(0, 0, w, h); semilla = sem;
    if (revoque) { x.fillStyle = color; x.beginPath(); const n = 40; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = 205 / Math.max(Math.abs(c), Math.abs(s)) + az() * 16; x.lineTo(256 + c * Math.min(k, 262), 256 + s * Math.min(k, 262)); } x.fill(); x.globalCompositeOperation = "source-atop"; for (let i = 0; i < 260; i++) { x.fillStyle = az() > 0.5 ? "rgba(255,255,255,0.09)" : "rgba(20,25,35,0.09)"; x.beginPath(); x.ellipse(az() * 512, az() * 512, 8 + az() * 30, 4 + az() * 10, az() * 3, 0, 7); x.fill(); } x.globalCompositeOperation = "source-over"; return; }
    // cuatro pasadas verticales de rodillo, con las puntas desparejas
    x.fillStyle = color; for (let i = 0; i < 4; i++) { const X = 18 + i * 119, a = 14 + az() * 9, b = 498 - az() * 10; x.beginPath(); x.roundRect(X, a, 124, b - a, 10); x.fill(); for (let k = 0; k < 7; k++) { const l = az() * 12; x.fillRect(X + 4 + k * 17, a - l, 9, l + 4); x.fillRect(X + 4 + k * 17, b - 4, 9, 4 + az() * 12); } }
    x.globalCompositeOperation = "source-atop"; for (let i = 0; i < 4; i++) { x.fillStyle = "rgba(255,255,255,0.05)"; x.fillRect(18 + i * 119 + 96, 0, 22, 512); x.fillStyle = "rgba(0,0,0,0.035)"; x.fillRect(18 + i * 119, 0, 12, 512); } x.globalCompositeOperation = "source-over";
  });
}
const planoP = (t, p, dz) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(PAR, PAR), new THREE.MeshStandardMaterial({ map: t, roughness: 1, transparent: true })); m.position.set(p.x, p.y, ZP + dz); m.receiveShadow = true; LIV.add(m); return m; };
const BY = 1.13;   // la altura del mueblecito del tarro
const BANCO = new THREE.Group(); LIV.add(BANCO); { BANCO.add(caja(0.42, 0.04, 0.32, M.madera, XL, BY - 0.02, -0.3, 0.01)); BANCO.add(caja(0.37, BY - 0.04, 0.27, M.edge, XL, (BY - 0.04) / 2, -0.3, 0.01)); for (let i = 0; i < 3; i++) BANCO.add(caja(0.31, 0.28, 0.012, M.navy3, XL, BY - 0.21 - i * 0.32, -0.162, 0.01)); }
BANCO.traverse((o) => (o.castShadow = false));
const REVOQUE = planoP(parcheT("#8d9097", 31, true), LUGAR[0], 0.001); REVOQUE.scale.setScalar(0.9);
const PARCHES = COL_P.map((c, i) => planoP(parcheT(c, 101 + i * 37), LUGAR[i], 0.003 + i * 0.0004));
// los dos marcos finos (solo en la foto): alrededor del 2 y del 5
const MARCOS = new THREE.Group(); LIV.add(MARCOS);
for (const i of [0, 1, 2, 3, 4]) { const p = LUGAR[i], s = PAR + 0.035; for (const [w, h, dx, dy] of [[s + 0.03, 0.03, 0, s / 2], [s + 0.03, 0.03, 0, -s / 2], [0.03, s, -s / 2, 0], [0.03, s, s / 2, 0]]) MARCOS.add(caja(w, h, 0.035, M.navy, p.x + dx, p.y + dy, ZP + 0.02, 0.006)); }
// el sillón navy (inserto de P1 y la foto)
const SOF = new THREE.Group(); LIV.add(SOF);
{ const a = mat(0x24406f, 0.95), b = mat(0x1c3259, 0.95); SOF.add(caja(1.9, 0.62, 0.24, a, XL, 0.62, ZP + 0.18, 0.09)); SOF.add(caja(1.9, 0.24, 0.8, b, XL, 0.26, ZP + 0.46, 0.05)); for (const s of [-1, 1]) { SOF.add(caja(0.22, 0.5, 0.82, a, XL + s * 0.98, 0.42, ZP + 0.46, 0.08)); SOF.add(caja(0.86, 0.16, 0.62, a, XL + s * 0.44, 0.44, ZP + 0.56, 0.06)); } const al = caja(0.36, 0.34, 0.12, M.g, XL - 0.6, 0.72, ZP + 0.38, 0.05); al.rotation.set(-0.25, 0.1, 0.12); SOF.add(al); const a2 = caja(0.34, 0.32, 0.12, M.cr, XL + 0.62, 0.7, ZP + 0.38, 0.05); a2.rotation.set(-0.25, -0.1, -0.1); SOF.add(a2); }
// la pared: n parches (0 = el revoque a la vista) · -1 = pareja
const pared = (n, marcos = false) => { REVOQUE.visible = n === 0; PARCHES.forEach((p, i) => { p.visible = i < n; p.scale.setScalar(1); }); MARCOS.visible = marcos; };
