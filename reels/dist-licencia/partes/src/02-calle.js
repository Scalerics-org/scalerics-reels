// =====================================================================================================
// LA CALLE (x = 100): cuatro locales con persiana de lamas. La pared está en z = 0, la vereda (y = 0) hacia +z, la calzada más allá.
// Graciela x 0 · Susana x 7 · Walter x 14 · Súper Héctor x 21 (con el interior armado: góndolas, luz)
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611", TINTA = "#16243d";
const CX = 100, CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const LOC = { gra: 0, sus: 7, wal: 14, hec: 21 }, ANCHO_P = 3.3, ALTO_P = 3.05;     // la persiana: ancho y alto
// ---- hojas escritas a mano ----
const papelBase = (x, w, h) => { x.fillStyle = "#f7f4e6"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(180,176,155,0.55)"; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4); };
const cabe = (x, s, px, ancho = 880) => { x.font = CAV(px); const a = x.measureText(s).width; return a > ancho ? (px * ancho) / a : px; };
const mano = (x, s, cx, y, px0, color = TINTA, rot = 0) => { const px = cabe(x, s, px0); x.save(); x.translate(cx, y); x.rotate(rot); x.font = CAV(px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = color; x.strokeStyle = color; x.lineWidth = px * 0.035; x.lineJoin = "round"; x.fillText(s, 0, 0); x.strokeText(s, 0, 0); x.restore(); };
const cintaM = new THREE.MeshStandardMaterial({ color: 0xd8c98f, roughness: 0.6, transparent: true, opacity: 0.88 });
function cinta(g, x, y, rot) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.075), cintaM); c.position.set(x, y, 0.006); c.rotation.z = rot; g.add(c); }
// lineas: [texto, y (0-1), px (sobre 1000 de ancho), color, rot, cx (0-1)]
function crearCartel(W, H, lineas, conCinta = true) {
  const g = new THREE.Group(), pw = 1000, ph = Math.round((1000 * H) / W);
  const tex = lienzo(pw, ph, (x, w, h) => { papelBase(x, w, h); for (const [s, y, px, c, r, cx] of lineas) mano(x, s, (cx ?? 0.5) * w, y * h, px, c ?? TINTA, r ?? 0); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.16 })); p.castShadow = true; p.receiveShadow = true; g.add(p);
  if (conCinta) { cinta(g, -W / 2 + 0.03, H / 2 - 0.02, 0.7); cinta(g, W / 2 - 0.03, H / 2 - 0.02, -0.7); }
  g.userData = { W, H, tex }; return g;
}
// el subrayado verde que acompaña la voz (una barra debajo de cada renglón)
const subM = new THREE.MeshBasicMaterial({ color: 0x4fce0c, toneMapped: false });
function crearSub(g, x0, x1, y, alto = 0.022) { const p = new THREE.Group(); p.position.set(x0, y, 0.004); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, alto), subM); m.position.x = 0.5; p.add(m); p.userData.L = x1 - x0; p.visible = false; g.add(p); return p; }
const ponerSub = (p, u) => { p.visible = u > 0.01; p.scale.x = Math.max(0.001, p.userData.L * cl(u)); };
// ---- la calle: calzada, vereda, cordón, la vereda de enfrente con sus casas ----
const baldT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d6d2c4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#bab6a8"; x.lineWidth = 12; x.strokeRect(0, 0, w, h); x.lineWidth = 6; x.strokeStyle = "#c6c2b4"; for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo((i * w) / 3, 8); x.lineTo((i * w) / 3, h - 8); x.stroke(); x.beginPath(); x.moveTo(8, (i * h) / 3); x.lineTo(w - 8, (i * h) / 3); x.stroke(); } });
baldT.wrapS = baldT.wrapT = THREE.RepeatWrapping;
const conRep = (t, a, b) => { const c = t.clone(); c.needsUpdate = true; c.repeat.set(a, b); return c; };
{
  const ver = mesh(new THREE.PlaneGeometry(60, 3.4), new THREE.MeshStandardMaterial({ map: conRep(baldT, 60 / 0.7, 3.4 / 0.7), roughness: 0.9 }), 10, 0, 1.7); ver.rotation.x = -Math.PI / 2; ver.castShadow = false; CAL.add(ver);
  CAL.add(caja(60, 0.16, 0.22, mat(0xb4b2a3, 0.85), 10, -0.07, 3.5, 0.03));
  const ca = mesh(new THREE.PlaneGeometry(60, 9), M.asfalto, 10, -0.14, 8); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; CAL.add(ca);
  CAL.add(cajaS(60, 0.16, 3, mat(0xcfccc0, 0.9), 10, -0.08, 13.5));
  // enfrente: casas bajas de colores claros
  const cols = [0xf0e6d0, 0xb9cde0, 0xe8dcc0, 0xd6e2d0, 0xc4d4e4, 0xefeee5];
  for (let i = 0; i < 13; i++) {
    const x = -20 + i * 5, h = 3.8 + ((i * 7) % 4) * 0.7, m = mat(cols[i % 6], 0.9);
    CAL.add(cajaS(4.9, h, 3, m, x, h / 2, 16.4)); CAL.add(cajaS(5, 0.24, 3.1, M.navy3, x, h + 0.1, 16.4));
    for (const dx of [-1.4, 1.4]) CAL.add(cajaS(1.1, 1.3, 0.06, mat(0x5f7ba4, 0.4), x + dx, 1.8, 14.88)); CAL.add(cajaS(0.95, 2.2, 0.06, i % 2 ? M.gd : M.navy3, x, 1.1, 14.87));
  }
  const copa = new THREE.IcosahedronGeometry(1, 1), hm = mat(0x5d9246, 0.9), hm2 = mat(0x6fa654, 0.9), tm = mat(0x7a5a40, 0.9);
  for (const x of [-9, -2, 4.5, 10.8, 17.6, 25.5, 32]) { CAL.add(mesh(new THREE.CylinderGeometry(0.1, 0.13, 2.4, 10), tm, x, 1.2, 13.2)); CAL.add(mesh(copa, hm, x, 3.0, 13.2)).scale; CAL.add(mesh(new THREE.SphereGeometry(0.75, 14, 10), hm2, x + 0.5, 3.6, 13.0)); }
}
// ---- un local: pared, letrero, cajón de la persiana, umbral. Devuelve { g, pers } (la persiana sube con ponerPers) ----
const lamasT = (c, osc, cla) => { const t = lienzo(64, 512, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { x.fillStyle = osc; x.fillRect(0, y, w, 6); x.fillStyle = cla; x.fillRect(0, y + 7, w, 4); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
function crearLocal({ pared, zocalo, letrero, sub, letFondo, letTinta, lam, toldo = null, W = 6.6 }) {
  const g = new THREE.Group(), pm = mat(pared, 0.9), zm = mat(zocalo, 0.85), a = ANCHO_P / 2, lado = (W - ANCHO_P) / 2, H = 4.7;
  for (const s of [-1, 1]) { g.add(cajaS(lado, H, 0.34, pm, s * (a + lado / 2), H / 2, -0.17)); g.add(cajaS(lado, 0.55, 0.05, zm, s * (a + lado / 2), 0.275, 0.02)); }
  g.add(cajaS(ANCHO_P, H - ALTO_P, 0.34, pm, 0, ALTO_P + (H - ALTO_P) / 2, -0.17)); g.add(cajaS(W + 0.1, 0.2, 0.5, zm, 0, H + 0.08, -0.12));
  for (const s of [-1, 1]) g.add(caja(0.09, ALTO_P, 0.12, zm, s * (a - 0.02), ALTO_P / 2, -0.02, 0.01));
  g.add(caja(ANCHO_P + 0.1, 0.16, 0.2, zm, 0, ALTO_P + 0.03, 0.0, 0.03)); g.add(cajaS(ANCHO_P, 0.05, 0.4, mat(0xb4b2a3, 0.8), 0, 0.005, -0.15));
  const lt = lienzo(1200, 440, (x, w, h) => { x.fillStyle = letFondo; x.fillRect(0, 0, w, h); x.strokeStyle = letTinta; x.lineWidth = 14; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = letTinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, letrero, 900, 210, w - 120); x.fillText(letrero, w / 2, h * 0.42); x.font = F(700, 82); x.fillText(sub, w / 2, h * 0.79); });
  g.add(caja(2.62, 0.98, 0.1, zm, 0, ALTO_P + 0.72, 0.05, 0.02)); g.add(plano(2.5, 0.917, lt, 0, ALTO_P + 0.72, 0.106));
  const pers = new THREE.Group(), T1 = lamasT(...lam); T1.repeat.set(1, 1.45); const pl = mesh(new THREE.PlaneGeometry(ANCHO_P - 0.1, ALTO_P), new THREE.MeshStandardMaterial({ map: T1, roughness: 0.6, metalness: 0.15, side: THREE.DoubleSide })); pl.position.set(0, ALTO_P / 2, -0.06); pers.add(pl); pers.add(caja(ANCHO_P - 0.12, 0.09, 0.05, zm, 0, 0.05, -0.05, 0.01)); g.add(pers);
  if (toldo) { const t = caja(W - 0.6, 0.05, 1.2, mat(toldo, 0.8), 0, ALTO_P + 1.35, 0.55, 0.01); t.rotation.x = 0.3; g.add(t); }
  CAL.add(g); return { g, pers };
}
const L_GRA = crearLocal({ pared: 0xf1e3c4, zocalo: C.navy3, letrero: "GRACIELA", sub: "ROTISERÍA", letFondo: "#16243d", letTinta: "#efeee5", lam: ["#4c6a99", "#3a5480", "#6684b4"] });
const L_SUS = crearLocal({ pared: 0xb9d3e6, zocalo: 0x35557f, letrero: "SUSANA", sub: "KIOSCO", letFondo: "#5ce611", letTinta: "#0b1220", lam: ["#8a94a6", "#6f7a8e", "#a7b0c0"] });
const L_WAL = crearLocal({ pared: 0xcfdcc4, zocalo: 0x2f5a34, letrero: "WALTER", sub: "BAR", letFondo: "#efeee5", letTinta: "#24472a", lam: ["#3f7048", "#305838", "#578a60"] });
const L_HEC = crearLocal({ pared: 0xefeee5, zocalo: C.navy2, letrero: "HÉCTOR", sub: "SÚPER", letFondo: "#16243d", letTinta: "#5ce611", lam: ["#33507e", "#263f68", "#4a6a9c"] });
L_GRA.g.position.x = LOC.gra; L_SUS.g.position.x = LOC.sus; L_WAL.g.position.x = LOC.wal; L_HEC.g.position.x = LOC.hec;
for (const x of [-7, 28, 35]) { const h = 4.2; CAL.add(cajaS(6.6, h, 0.34, mat(0xd8d2c0, 0.9), x, h / 2, -0.17)); CAL.add(cajaS(1, 2.2, 0.05, M.navy3, x, 1.1, 0.02)); }
const ponerPers = (L, u) => { L.pers.position.y = u * (ALTO_P - 0.12); L.pers.visible = u < 0.97; };
// ---- los carteles ----
const CW1 = 1.42, CY1 = 2.32;
const CARTEL_G = crearCartel(CW1, 1.18, [["CERRADO POR", 0.135, 205], ["LICENCIA", 0.385, 228], ["Vuelvo el 18.", 0.62, 176], ["O el 25.", 0.855, 158, "#b5463c", -0.05, 0.62]]);
const CARTEL_S = crearCartel(CW1, 1.18, [["CERRADO POR", 0.135, 205], ["LICENCIA", 0.385, 228], ["Estoy en la playa.", 0.64, 152], ["Vos no.", 0.86, 184]]);
const CARTEL_W = crearCartel(CW1, 1.18, [["CERRADO POR", 0.135, 205], ["LICENCIA", 0.385, 228], ["Si viene a cobrar:", 0.64, 150], ["vuelvo en marzo.", 0.86, 158]]);
CARTEL_G.position.set(LOC.gra, CY1, -0.03); CARTEL_S.position.set(LOC.sus, CY1, -0.03); CARTEL_W.position.set(LOC.wal, CY1, -0.03);
CARTEL_G.rotation.z = 0.02; CARTEL_S.rotation.z = -0.025; CARTEL_W.rotation.z = 0.015;
CAL.add(CARTEL_G, CARTEL_S, CARTEL_W);
const SUB_G = [crearSub(CARTEL_G, -0.6, 0.6, 0.322, 0.026), crearSub(CARTEL_G, -0.6, 0.6, 0.022, 0.026)];
// ---- LA HOJA DE HÉCTOR: cinco paneles con bisagra. Cada doblez cae desde la cámara (de canto) hasta quedar plano, con un rebote ----
const HW = 0.7, HH = 0.36, HOJA_Y = 2.12, HG = 0.6;   // HG: el panel grande ("Sí, a vos.", en dos renglones)
function crearHoja(paneles, altos = []) {
  const g = new THREE.Group(); g.position.set(LOC.hec, HOJA_Y, -0.02); CAL.add(g); const P = [];
  let padre = g;
  paneles.forEach((lineas, i) => {
    const b = new THREE.Group(), h1 = altos[i] ?? HH; b.position.y = i ? -(altos[i - 1] ?? HH) : 0; padre.add(b);
    const tex = lienzo(1000, Math.round((1000 * h1) / HW), (x, w, h) => {
      x.fillStyle = i % 2 ? "#f3efdf" : "#f8f5e8"; x.fillRect(0, 0, w, h);
      if (i) { const d = x.createLinearGradient(0, 0, 0, 34); d.addColorStop(0, "rgba(120,112,86,0.5)"); d.addColorStop(1, "rgba(120,112,86,0)"); x.fillStyle = d; x.fillRect(0, 0, w, 34); }
      const d2 = x.createLinearGradient(0, h - 26, 0, h); d2.addColorStop(0, "rgba(255,255,255,0)"); d2.addColorStop(1, "rgba(150,142,112,0.45)"); x.fillStyle = d2; x.fillRect(0, h - 26, w, 26);
      for (const [s, y, px, c] of lineas) mano(x, s, w / 2, y * h, px, c ?? TINTA);
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(HW, h1), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.16 })); m.position.y = -h1 / 2; m.castShadow = m.receiveShadow = true; b.add(m);
    const subs = lineas.map(([s, y, px]) => { const med = document.createElement("canvas").getContext("2d"); med.font = CAV(cabe(med, s, px)); const a = (med.measureText(s).width / 1000) * HW; return crearSub(b, -a / 2, a / 2, -y * h1 - (px / 1000) * HW * 0.42, 0.02); });
    P.push({ b, subs, h1 }); padre = b;
  });
  cinta(P[0].b, -HW / 2 + 0.02, -0.02, 0.7); cinta(P[0].b, HW / 2 - 0.02, -0.02, -0.7);
  // lo que queda sin abrir: el paquetito doblado asoma abajo del último panel
  const paq = new THREE.Group(); g.add(paq); for (let k = 0; k < 3; k++) paq.add(caja(HW - 0.004 * k, 0.034, 0.012, mat([0xe6e0cb, 0xd6cfb6, 0xece7d6][k], 0.9), 0, -0.012 + k * 0.006, 0.006 + k * 0.011, 0.005));
  sombras(paq);
  g.userData = { P, paq }; return g;
}
// abre = cuántos dobleces ya abiertos (con fracción: el que está cayendo). El título (panel 0) siempre abierto
function ponerHoja(h, abre) {
  const { P, paq } = h.userData, n = P.length - 1; let y = -HH;
  P.forEach(({ b, subs, h1 }, i) => { subs.forEach((s) => (s.visible = false)); if (!i) return; const u = cl(abre - (i - 1)); b.visible = u > 0.02; const v = u <= 0 ? 0 : u; const c = v < 0.72 ? Math.cos((v / 0.72) * Math.PI / 2) : 0.13 * Math.sin(((v - 0.72) / 0.28) * Math.PI); b.rotation.x = -Math.PI / 2 * c; if (u > 0.7) y -= h1; });
  paq.visible = abre < n - 0.3; paq.position.y = y - 0.008;
}
const HOJA_P = crearHoja([
  [["CERRADO POR", 0.29, 195], ["LICENCIA", 0.72, 222]],
  [["Rubén:", 0.3, 205], ["te avisé.", 0.73, 225]],
  [["En diciembre.", 0.3, 195], ["Dos veces.", 0.73, 220]],
  [["Sí,", 0.27, 400], ["a vos.", 0.7, 400]],
  [["Saludos", 0.3, 205], ["al Ruso.", 0.73, 220]],
], [HH, HH, HH, HG, HH]);
const HOJA_Q = crearHoja([
  [["CERRADO POR", 0.29, 195], ["LICENCIA", 0.72, 222]],
  [["Rubén: gracias", 0.3, 190], ["por preguntar.", 0.73, 195]],
  [["¿Y vos,", 0.29, 200], ["cuándo cerrás?", 0.73, 195]],
]);
// ---- el interior del Súper Héctor: piso, góndolas a los lados y al fondo, luz ----
const INT_H = new THREE.Group(); INT_H.position.x = LOC.hec; CAL.add(INT_H);
{
  const cols = ["#5ce611", "#c9a46b", "#efeee5", "#7fa3cc", "#1f3254", "#d9a441", "#c7655b", "#3fa60a"];
  const gT = (sem) => lienzo(1024, 768, (x, w, h) => {
    x.fillStyle = "#f3eedd"; x.fillRect(0, 0, w, h); semilla = sem;
    for (let k = 0; k < 4; k++) { const y = 20 + k * 188; let X = 14; while (X < w - 50) { const n = 2 + Math.floor(az() * 4), ww = 34 + az() * 34, hh = 80 + az() * 62, c = cols[Math.floor(az() * cols.length)]; for (let j = 0; j < n && X < w - ww; j++) { x.fillStyle = c; rr(x, X, y + 158 - hh, ww - 5, hh, 7); x.fillStyle = c === "#efeee5" ? "#1f3254" : "#efeee5"; x.fillRect(X + 4, y + 158 - hh * 0.62, ww - 13, hh * 0.24); X += ww; } X += 8; } x.fillStyle = "#1f3254"; x.fillRect(0, y + 158, w, 22); x.fillStyle = "#5ce611"; for (let i = 0; i < 9; i++) x.fillRect(30 + i * 112, y + 162, 46, 14); }
  });
  const piso = mesh(new THREE.PlaneGeometry(6.2, 7), new THREE.MeshStandardMaterial({ map: conRep(baldT, 5, 6), color: 0xf4f0e2, roughness: 0.6 }), 0, 0.002, -3.8); piso.rotation.x = -Math.PI / 2; INT_H.add(piso);
  INT_H.add(cajaS(6.2, 0.1, 7, new THREE.MeshBasicMaterial({ color: 0xe6e3d6 }), 0, 3.35, -3.85));
  for (const s of [-1, 1]) INT_H.add(cajaS(0.1, 3.4, 7, mat(0xe9e6da, 0.9), s * 3.1, 1.7, -3.85));
  INT_H.add(cajaS(6.2, 3.4, 0.1, mat(0xe9e6da, 0.9), 0, 1.7, -7.3));
  const gon = (x, z, ry, w, sem) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.add(cajaS(w, 2.25, 0.4, M.navy3, 0, 1.125, -0.22)); const p = plano(w - 0.06, 2.1, gT(sem), 0, 1.15, 0); g.add(p); INT_H.add(g); };
  gon(-2.55, -3.6, Math.PI / 2, 4.6, 5); gon(2.55, -3.6, -Math.PI / 2, 4.6, 17); gon(0, -6.9, 0, 4.4, 29);
  for (const z of [-2, -4.6]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.2), new THREE.MeshBasicMaterial({ color: 0xfffdf2, toneMapped: false })); f.rotation.x = Math.PI / 2; f.position.set(0, 3.28, z); INT_H.add(f); }
  // el cajón de adentro donde se esconde la persiana
  INT_H.add(cajaS(ANCHO_P + 0.5, 0.42, 0.3, mat(0xd9d7c9, 0.9), 0, 3.14, -0.5));
}
// los mismos locales, clonados para la ventanilla de la cabina (Q2 y Q3)
const CLON = {}; for (const [k, L, c] of [["g", L_GRA, CARTEL_G], ["s", L_SUS, CARTEL_S], ["w", L_WAL, CARTEL_W], ["h", L_HEC, null]]) { const q = L.g.clone(); q.position.set(0, 0, 0); if (c) { const d = c.clone(); d.position.set(0, CY1, -0.03); q.add(d); } CLON[k] = q; }
fusionar(CAL, [L_GRA.pers, L_SUS.pers, L_WAL.pers, L_HEC.pers, CARTEL_G, CARTEL_S, CARTEL_W, HOJA_P, HOJA_Q, INT_H]);
fusionar(INT_H);
// =====================================================================================================
// CAJAS, ZORRA Y CAMIÓN
// =====================================================================================================
const cajaT3 = (l) => lienzo(640, 512, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; rr(x, 24, 40, w - 48, h - 80, 22); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(24, 40, w - 48, h - 80, 22); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; l.forEach((t, i) => { ajustar(x, t, 900, 138, w - 84); x.fillText(t, w / 2, 116 + i * 142); }); });
const cajaT = (a, b, verde = false) => lienzo(640, 512, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 26, w, 26); x.fillRect(w / 2 - 36, 0, 72, 92); x.fillStyle = verde ? "#5ce611" : "#f7f4e6"; rr(x, 36, 100, w - 72, h - 156, 22); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(36, 100, w - 72, h - 156, 22); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, a, 900, 170, w - 120); x.fillText(a, w / 2, 212); ajustar(x, b, 800, 118, w - 120); x.fillText(b, w / 2, 364); });
const KB = { x: 0.56, y: 0.45, z: 0.42 }, kGeo = rbox(KB.x, KB.y, KB.z, 0.015, 2);
const kMat = (tex) => { const k = M.kraft, f = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }); return [k, k, k, k, f, f]; };
const K_FIJO = kMat(cajaT("FIJO", "MARTES")), K_HEC = kMat(cajaT3(["HÉCTOR", "PARA LA", "VUELTA"]));
const crearCajaK = (m) => { const c = new THREE.Mesh(kGeo, m); c.castShadow = c.receiveShadow = true; return c; };
function crearZorra(m, n = 2) {   // la carga mira a +z; las manijas atrás (z -0,06) a 1,2 m
  const g = new THREE.Group(), gm = mat(0xc7655b, 0.45, { metalness: 0.2 });
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 12), gm, s * 0.2, 0.62, -0.04));
  g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.46, 12).rotateZ(Math.PI / 2), M.navy, 0, 1.22, -0.04)); for (const y of [0.4, 0.8]) g.add(caja(0.42, 0.03, 0.02, gm, 0, y, -0.04, 0.008)); g.add(caja(0.5, 0.02, 0.34, gm, 0, 0.06, 0.15, 0.005));
  for (const s of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 20).rotateZ(Math.PI / 2), M.goma, s * 0.27, 0.12, -0.08)); g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.066, 14).rotateZ(Math.PI / 2), M.cr2, s * 0.27, 0.12, -0.08)); }
  for (let i = 0; i < n; i++) { const c = crearCajaK(m); c.position.set(0, 0.075 + KB.y / 2 + i * (KB.y + 0.005), 0.19); c.rotation.y = i ? -0.05 : 0.03; g.add(c); }
  scene.add(g); return sombras(g);
}
const ZORRA_F = crearZorra(K_FIJO), ZORRA_H = crearZorra(K_HEC);
// el camión (de dist-camion): caja crema con franja verde y panel navy; la cola en z = 0, la cabina hacia +z
const CJ = { L: 5.2, W: 2.4, H: 2.4, piso: 1.05 };
const ladoCamT = lienzo(1600, 320, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA RUBÉN", 900, 170, w - 120); x.fillText("DISTRIBUIDORA RUBÉN", w / 2, h * 0.42); x.fillStyle = "#5ce611"; x.font = F(800, 72); x.fillText("MAYORISTA · REPARTO", w / 2, h * 0.82); });
function crearCamion() {
  const g = new THREE.Group(), cue = mat(C.cr, 0.55), fr = M.navy3, vid = mat(0x8fb4d6, 0.12, { metalness: 0.2 }), { L, W: CW, H, piso } = CJ;
  g.add(caja(CW, 0.12, L, M.navy3, 0, piso - 0.06, L / 2)); for (const s of [-1, 1]) g.add(caja(0.08, H, L, cue, s * (CW / 2 - 0.04), piso + H / 2, L / 2, 0.02));
  g.add(caja(CW, 0.08, L, cue, 0, piso + H - 0.04, L / 2, 0.02)); g.add(caja(CW, H, 0.08, cue, 0, piso + H / 2, L - 0.04, 0.02)); g.add(cajaS(CW - 0.2, 0.02, L - 0.1, mat(0x8a6a4a, 0.85), 0, piso + 0.01, L / 2));
  for (const s of [-1, 1]) { g.add(caja(0.02, 0.16, L - 0.2, M.g, s * (CW / 2 + 0.005), piso + 0.32, L / 2, 0.01)); const pn = plano(4.2, 0.84, ladoCamT, s * (CW / 2 + 0.012), piso + H * 0.6, L / 2); pn.rotation.y = (s * Math.PI) / 2; g.add(pn); }
  g.add(caja(CW + 0.06, 0.12, 0.12, fr, 0, piso + H, 0.02, 0.02)); for (const s of [-1, 1]) g.add(caja(0.12, H + 0.1, 0.12, fr, (s * CW) / 2, piso + H / 2, 0.02, 0.02));
  g.add(caja(CW + 0.1, 0.18, 0.2, M.navy, 0, piso - 0.2, 0.0, 0.03)); for (const s of [-1, 1]) g.add(caja(0.26, 0.13, 0.04, M.red, s * (CW / 2 - 0.25), piso - 0.2, -0.11, 0.02));
  const puertas = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set((s * CW) / 2, piso, -0.04); g.add(p); p.add(caja(CW / 2 - 0.02, H - 0.04, 0.06, cue, -s * (CW / 4), H / 2, -0.03, 0.02)); p.add(caja(0.04, H - 0.3, 0.03, M.navy3, -s * (CW / 2 - 0.12), H / 2, -0.07, 0.01)); p.add(caja(CW / 2 - 0.1, 0.16, 0.02, M.g, -s * (CW / 4), 0.32, -0.065, 0.01)); p.userData.s = s; return p; });
  const CZ = L + 0.15; g.add(caja(CW, 1.6, 1.8, fr, 0, 1.75, CZ + 0.9, 0.16)); g.add(caja(CW, 0.8, 0.5, fr, 0, 0.95, CZ + 1.9, 0.12)); g.add(caja(CW - 0.3, 0.86, 0.04, vid, 0, 2.05, CZ + 1.81, 0.02)); for (const s of [-1, 1]) g.add(caja(0.04, 0.7, 0.9, vid, s * (CW / 2 + 0.002), 2.08, CZ + 1.15, 0.02));
  g.add(caja(CW + 0.1, 0.22, 0.18, M.navy, 0, 0.6, CZ + 2.18, 0.04));
  for (const s of [-1, 1]) for (const z of [1.0, 2.15, CZ + 1.2]) { g.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 22).rotateZ(Math.PI / 2), M.goma, s * (CW / 2 - 0.2), 0.5, z)); g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.38, 14).rotateZ(Math.PI / 2), M.cr3, s * (CW / 2 - 0.2), 0.5, z)); }
  // la carga: lleno hasta el techo, todas "FIJO · MARTES"
  const carga = new THREE.Group(); g.add(carga); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { if (j === 3 && i > 1) continue; const c = crearCajaK(K_FIJO);   // (r1) 14 de 20: cinco comercios sí recibieron
    c.position.set((i - 1.5) * 0.565, piso + 0.03 + KB.y / 2 + j * 0.455, 0.34 + 0.03 * ((i * 3 + j) % 3)); carga.add(c); }
  carga.add(cajaS(CW - 0.2, 1.3, 0.3, M.kraft, 0, piso + 0.66, 0.85));
  fusionar(g, [...puertas, carga]); g.userData = { puertas, carga }; scene.add(g); return sombras(g);
}
const CAMION = crearCamion();
// =====================================================================================================
// EL MUELLE (x = 180), 18:00: el camión de culata a la izquierda; a la derecha el portón con los racks. Los personajes adelante
// =====================================================================================================
const MX = 180, MUE = new THREE.Group(); MUE.position.x = MX; scene.add(MUE);
{
  const pm = mat(0x4a6690, 0.9); const p = mesh(new THREE.PlaneGeometry(40, 30), mat(0xb8b3a6, 0.92), 0, 0, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false; MUE.add(p);
  for (const x of [-1.6, 1.6]) { const l = mesh(new THREE.PlaneGeometry(0.12, 9), M.g, x, 0.004, 1); l.rotation.x = -Math.PI / 2; l.castShadow = false; MUE.add(l); }
  // al fondo, pasando el camión: la pared del depósito, los racks
  MUE.add(cajaS(30, 7, 0.3, pm, 0, 3.5, -12)); MUE.add(cajaS(30, 0.3, 0.4, M.g, 0, 5.2, -11.8));
  const pal = [C.kraft, 0xbf9a62, 0x7fc46a, 0xdcd9c8, 0x7fa3cc];
  semilla = 41; for (const sx of [-1, 1]) for (let n = 0; n < 3; n++) for (let i = 0; i < 4; i++) { const x = sx * (3.4 + 0.0) + 0, z = -2.0 - i * 1.7, y = n * 1.6; MUE.add(cajaS(1.3, 0.1, 1.6, M.g, x, y + 0.12, z)); MUE.add(cajaS(1.1, 0.95 + 0.25 * az(), 1.3, mat(pal[Math.floor(az() * 5)], 0.85), x, y + 0.72, z)); if (n === 0) for (const q of [-0.62, 0.62]) MUE.add(cajaS(0.1, 5.0, 0.1, M.navy3, x + q, 2.5, z + 0.82)); }
}
fusionar(MUE);
