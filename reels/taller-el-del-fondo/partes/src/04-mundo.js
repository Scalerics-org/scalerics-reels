// =====================================================================================================
// LOS CINCO AUTOS. Orden en la parte 1, de la salida al fondo: gris (Sergio), beige (Graciela), celeste que no arranca
// (Daniel), azul (Óscar), blanco (Walter). En la parte 2, por hora: blanco 11:00, beige 12:30, gris 17:00, celeste 18:30, azul 20:00
// =====================================================================================================
const ROJO = "#e07c70", VERDE = "#5ce611";
const S_AUTO = 1.22, Y_CAPO = 0.815 * S_AUTO;   // la chapa del capó
const COL_AUTO = { s: 0x6f7a87, g: 0xc99a4e, d: 0x86b4e6, o: 0x23479a, w: 0xf6f5f0 };
const FARO_O = new THREE.MeshStandardMaterial({ color: 0xfffbea, emissive: 0xfff0b8, emissiveIntensity: 0.4, roughness: 0.2 });
const AUTOS = {
  s: crearAuto(COL_AUTO.s, "SAF 7713", { limpia: true }), g: crearAuto(COL_AUTO.g, "SAF 2290", { limpia: true }), d: crearAuto(COL_AUTO.d, "SDA 6182", { util: true, limpia: true }),
  o: crearAuto(COL_AUTO.o, "SBR 4470", { limpia: true, faro: FARO_O }), w: crearAuto(COL_AUTO.w, "SBC 4127", { hatch: true, limpia: true }),
};
const sombraT = lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); });
for (const k in AUTOS) {
  const a = AUTOS[k]; a.scale.setScalar(S_AUTO); scene.add(a);
  for (const x of [-0.4, 0.4]) { const q = caja(0.05, 0.02, 0.92, mat(new THREE.Color(COL_AUTO[k]).multiplyScalar(0.72).getHex(), 0.5), x, 0.037, 0.5, 0.009); q.rotation.y = -x * 0.12; a.userData.capot.add(q); }   // los pliegues del capó
  if (k === "w") a.children.filter((o) => o.isMesh && Math.abs(o.position.y - 0.92) < 0.001 && o.position.z < -1).forEach((o) => (o.visible = false));
  a.updateMatrixWorld(true); fusionar(a, a.userData.ruedas);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.7), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: sombraT })); s.rotation.x = -Math.PI / 2; s.position.y = 0.014; s.renderOrder = 2; a.add(s);
}
// el cartelito del utilitario (del lado que se ve en P3b)
const PAPEL = plano(0.8, 0.5, lienzo(784, 480, (x, w, h) => { x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 190); x.fillText("NO", w / 2, 140); ajustar(x, "ARRANCA", 900, 170, w - 70); x.fillText("ARRANCA", w / 2, 335); }), -0.752, 1.05, -1.06);
PAPEL.rotation.set(0, -Math.PI / 2, 0.05, "YXZ"); AUTOS.d.add(PAPEL); for (const [dy, dz] of [[0.23, 0.36], [0.23, -0.36]]) { const c = caja(0.012, 0.09, 0.2, M.cr3, -0.756, 1.05 + dy, -1.06 + dz, 0.003); c.rotation.x = dz > 0 ? 0.6 : -0.6; AUTOS.d.add(c); }
// ---- el recorrido: derecho por el eje del pasillo hasta la vereda y ahí dobla a la calle (hacia la derecha) ----
const Z_DOBLA = 3.4, R_DOBLA = 3.6, ARCO = (R_DOBLA * Math.PI) / 2;
function recorrido(z0, s) {   // s: metros andados desde z0 hacia la salida
  const recto = Z_DOBLA - z0; if (s <= recto) return { x: 0, z: z0 + s, giro: 0, s };
  const a = Math.min(Math.PI / 2, (s - recto) / R_DOBLA), r = Math.max(0, s - recto - ARCO); return { x: R_DOBLA * (1 - Math.cos(a)) + r, z: Z_DOBLA + R_DOBLA * Math.sin(a), giro: a, s };
}
const FUERA = (z0) => Z_DOBLA - z0 + ARCO + 8;
function ponerAuto(k, c) {
  const a = AUTOS[k]; if (!c) { a.visible = false; return; } a.visible = true; a.position.set(c.x, c.y ?? 0, c.z); a.rotation.set(0, c.giro, 0); for (const r of a.userData.ruedas) r.rotation.x = (c.s ?? 0) / (0.3 * S_AUTO); a.updateMatrixWorld(true);
}
// marco del auto en metros: a hacia +x del auto, y, b hacia la trompa
const AWc = (c, a, y, b) => V3(c.x + a * Math.cos(c.giro) + b * Math.sin(c.giro), y, c.z - a * Math.sin(c.giro) + b * Math.cos(c.giro));
// en la parte 1 están apenas torcidos; en la 2, derechos
const TORC = { s: [0.05, 0.018], g: [-0.09, -0.025], d: [0.08, 0.02], o: [-0.06, 0.022], w: [0.04, -0.02] };
const enLugar = (k, z, torc = true) => ({ x: torc ? TORC[k][0] : 0, z, giro: torc ? TORC[k][1] : 0, s: 0 });
const sale = (k, z, t, t0, acel = 22) => { const u = Math.max(0, t - t0), s = 0.5 * acel * u * u; if (s > FUERA(z)) return null; const r = recorrido(z, s), f = Math.max(0, 1 - s / 1.5); r.x += TORC[k][0] * f; r.giro += TORC[k][1] * f; return r; };
const entra = (z, t, t0, dur) => { const e = sg(t, t0, t0 + dur); if (e <= 0) return null; return recorrido(z, FUERA(z) * Math.pow(1 - e, 2)); };   // marcha atrás, frena al llegar
// los cuatro de P5: vuelven a entrar en cualquier orden, el beige al fondo
const Z4 = [ZL[0], ZL[0] - 5.7, ZL[0] - 11.5, ZL[4]];
// PATIO(t, plano): dónde está cada auto. De acá salen P1, P3, P4b, P5, Q1, Q2, Q4 y Q5
function patio(t, pa) {
  const P = { s: null, g: null, d: null, o: null, w: null };
  if (["P1", "P2", "P2o"].includes(pa)) { ["s", "g", "d", "o", "w"].forEach((k, i) => (P[k] = enLugar(k, ZL[i]))); return P; }
  if (pa === "P3") { P.s = sale("s", ZL[0], t, T.p3 - 0.2); P.g = sale("g", ZL[1], t, T.p3 + 0.4, 20); P.d = enLugar("d", ZL[2]); P.o = enLugar("o", ZL[3]); P.w = enLugar("w", ZL[4]); return P; }
  if (pa === "P3b") { const s = 0.62 * (t - T.p3b) + 0.03 * Math.sin((t - T.p3b) * 7.5); P.d = { x: 3.65 + s, z: 2.1, giro: Math.PI / 2, s }; P.o = enLugar("o", ZL[3]); P.w = enLugar("w", ZL[4]); return P; }
  if (pa === "P4" || pa === "P4o") { P.o = enLugar("o", ZL[3]); P.w = enLugar("w", ZL[4]); return P; }
  if (pa === "P4b") { P.w = sale("w", ZL[4], t, T.p4b - 0.25, 60); [["g", 3], ["o", 2], ["d", 1], ["s", 0]].forEach(([k, i], j) => { P[k] = entra(Z4[i], t, T.p4b + 0.67 + j * 0.42, 0.62); }); return P; }
  if (pa === "P5") { P.s = enLugar("s", Z4[0]); P.d = enLugar("d", Z4[1]); P.o = enLugar("o", Z4[2]); P.g = enLugar("g", Z4[3]); return P; }
  if (["Q1", "Q1o"].includes(pa)) { P.o = enLugar("o", ZL[0]); return P; }
  if (pa === "Q1a") { const e = eio(sg(t, T.q1a - 0.16, T.q1a + 0.72)), z = lerp(ZL[0], ZL[4], e); P.o = { x: 0, z, giro: 0, s: z - ZL[0] }; [["d", 3], ["s", 2], ["g", 1]].forEach(([k, i], j) => { P[k] = entra(ZL[i], t, T.q1a + 0.5 + j * 0.2, 0.52); }); return P; }   // (r1) detrás del azul entran los otros tres: queda libre solo el 1
  if (pa === "Q2") { ["o", "d", "s", "g"].forEach((k, j) => (P[k] = enLugar(k, ZL[4 - j], false))); return P; }
  if (pa === "Q5" || pa === "Q5m" || pa === "Q5a" || pa === "C") { P.o = enLugar("o", ZL[4], false); return P; }
  if (["Q2a", "Q3", "Q3m", "Q3k", "Q3w", "Q4"].includes(pa)) {
    ["w", "g", "s", "d", "o"].forEach((k, i) => (P[k] = enLugar(k, ZL[i], false)));
    if (pa === "Q4") { TORC_0(() => { P.w = sale("w", ZL[0], t, T.s1, 30); P.g = sale("g", ZL[1], t, T.s2, 30); P.s = sale("s", ZL[2], t, T.s3, 34); }); }
  }
  return P;
}
function TORC_0(f) { const c = {}; for (const k in TORC) { c[k] = TORC[k]; TORC[k] = [0, 0]; } f(); for (const k in c) TORC[k] = c[k]; }   // sin torcer
// ---- las llaves: cabeza navy, hoja de acero. chapa = el número del gancho (parte 2); sin chapa, todas iguales (parte 1) ----
const chapaT = (n) => lienzo(200, 260, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.font = F(900, 236); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(n), w / 2, h / 2 + 14); });
function crearLlaveN(n = null, e = 1, color = null, lado = 1) {   // lado: hacia dónde cuelga la chapita o el llavero   // cuelga de su aro (origen); la hoja hacia -y
  const g = new THREE.Group(), ho = mat(0xc9d0d8, 0.3, { metalness: 0.45, emissive: 0x8a949f, emissiveIntensity: 0.3 });
  g.add(mesh(new THREE.TorusGeometry(0.024, 0.0045, 8, 22), M.acero, 0, 0, 0)); g.add(caja(0.056, 0.07, 0.02, color ? mat(color, 0.42) : M.navy, -0.012, -0.056, 0, 0.012)); g.add(caja(0.03, 0.012, 0.022, M.edge, -0.012, -0.05, 0, 0.004));
  g.add(caja(0.018, 0.092, 0.008, ho, -0.012, -0.132, 0, 0.002)); for (let i = 0; i < 3; i++) g.add(caja(0.012, 0.011, 0.007, ho, 0.001, -0.125 - i * 0.02, 0, 0.001));
  if (n || color) { const X = lado > 0 ? 0.047 : -0.073, a = V3(lado * 0.018, -0.016, 0.004), b = V3(X, -0.036, 0.014), d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(0.0038, 0.0038, d.length(), 8), M.acero); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); g.add(mesh(new THREE.TorusGeometry(0.011, 0.003, 8, 18), M.acero, X, -0.045, 0.016)); }   // (r2) la cadenita que une la chapita (o el llavero) con la argolla
  if (n) { const c = new THREE.Group(); c.position.set(lado > 0 ? 0.045 : -0.072, -0.048, 0.014); c.rotation.z = 0.12 * lado; const p = mesh(rbox(0.074, 0.098, 0.01, 0.008), M.g, 0, -0.05, 0); c.add(p); for (const s of [1, -1]) { const q = plano(0.068, 0.09, chapaT(n), 0, -0.05, s * 0.0056, true); if (s < 0) q.rotation.y = Math.PI; c.add(q); } g.add(c); }
  if (color) { const c = new THREE.Group(); c.position.set(lado > 0 ? 0.05 : -0.074, -0.048, 0.012); c.rotation.z = 0.16 * lado; c.add(caja(0.056, 0.1, 0.014, mat(color, 0.42), 0, -0.054, 0, 0.012)); c.add(caja(0.034, 0.016, 0.017, M.cr, 0, -0.04, 0, 0.004)); g.add(c); }   // (r1) el llavero del color del auto
  g.scale.setScalar(e); return sombras(g);
}
const LL_1 = crearLlaveN(1, 1.75), LL_W = crearLlaveN(null, 1.75), LL_O = crearLlaveN(null, 2.1, COL_AUTO.o, -1), LL_1M = crearLlaveN(1, 1.9, null, -1), LL_M = crearLlaveN(null, 1.75); scene.add(LL_1M, LL_1, LL_W, LL_O, LL_M);
// ---- la lata de galletitas llena de llaves (de taller-garantia), origen en la base ----
const LATA = new THREE.Group(); scene.add(LATA);
{
  const R = 0.15, Hh = 0.125;
  const lataT = lienzo(1024, 256, (x, w, h) => { x.fillStyle = "#e9e5d2"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 84, w, 88); x.fillStyle = "#5ce611"; x.fillRect(0, 96, w, 8); x.fillRect(0, 152, w, 8); });
  LATA.add(mesh(new THREE.CylinderGeometry(R, R, Hh, 44, 1, true), new THREE.MeshStandardMaterial({ map: lataT, roughness: 0.42, metalness: 0.25, side: THREE.DoubleSide }), 0, Hh / 2, 0));
  LATA.add(mesh(new THREE.CylinderGeometry(R - 0.002, R - 0.002, 0.07, 44), M.navy3, 0, 0.04, 0)); const aro = mesh(new THREE.TorusGeometry(R, 0.005, 6, 44), mat(0xc9ccd2, 0.3, { metalness: 0.6 }), 0, Hh, 0); aro.rotation.x = Math.PI / 2; LATA.add(aro);
  semilla = 41; for (let i = 0; i < 11; i++) { const k = crearLlaveN(null, 1.15), a = i * 2.4, r = 0.03 + 0.075 * az(); k.position.set(Math.cos(a) * r * 0.75, 0.1 + 0.03 * az(), Math.sin(a) * r * 0.6); k.rotation.set(0, a + az(), Math.PI * (0.62 + 0.76 * az()), "YXZ"); k.scale.setScalar(0.95); LATA.add(k); }
  sombras(LATA);
}
// ---- la tablet en la mano de Óscar (chica; la grande es un lienzo a pantalla llena) ----
const TABM = new THREE.Group(); scene.add(TABM);
const tabmT = lienzo(480, 640, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; x.fillRect(0, 110, w, 8); x.fillStyle = "#efeee5"; x.font = F(900, 60); x.textBaseline = "middle"; x.fillText("Patio de hoy", 28, 58); x.fillStyle = "#b9bcbd"; x.fillRect(120, 140, 130, 480); ["#23479a", "#86b4e6", "#6f7a87", "#c99a4e", "#ffffff"].forEach((c, i) => { x.fillStyle = c; rr(x, 138, 150 + i * 94, 94, 80, 18); x.fillStyle = "#16243d"; rr(x, 270, 164 + i * 94, 180, 24, 8); rr(x, 270, 198 + i * 94, 120, 24, 8); }); });
TABM.add(caja(0.3, 0.4, 0.016, M.navy, 0, 0, 0, 0.018)); TABM.add(plano(0.272, 0.363, tabmT, 0, 0, 0.0092, true)); TABM.traverse((o) => (o.castShadow = o.isMesh));
// ---- el inserto de los ganchos (x = 60): un tablero crema con cinco ganchos numerados ----
const GAN = new THREE.Group(); GAN.position.set(60, 1.5, 0); scene.add(GAN); const GX = (i) => -0.62 + i * 0.31;
{
  GAN.add(cajaS(8, 8, 0.1, M.navy2, 0, 0, -0.13)); GAN.add(caja(1.72, 0.86, 0.05, M.cr, 0, 0.02, -0.03, 0.03)); GAN.add(caja(1.8, 0.94, 0.03, M.navy3, 0, 0.02, -0.06, 0.03));
  for (let i = 0; i < 5; i++) {
    const t = lienzo(256, 256, (x, w) => { x.clearRect(0, 0, w, w); x.fillStyle = "#16243d"; x.beginPath(); x.arc(w / 2, w / 2, 120, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.font = F(900, 170); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(i + 1), w / 2, w / 2 + 10); });
    const p = plano(0.2, 0.2, t, GX(i), 0.27, 0.0, true); p.material.transparent = true; GAN.add(p);
    const h = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.075, 12).rotateX(Math.PI / 2), M.acero, GX(i), 0.12, 0.03); GAN.add(h); GAN.add(mesh(new THREE.SphereGeometry(0.014, 14, 10), M.acero, GX(i), 0.124, 0.07));
    if (i) { const l = crearLlaveN(i + 1, 1.75); l.position.set(GX(i), 0.085, 0.045); l.rotation.z = (i % 2 ? 1 : -1) * 0.04; GAN.add(l); }
  }
  sombras(GAN);
}
// ---- la mochila de Maxi (Q5) ----
const MOCHILA = crearMochila(MARCA.navy3, MARCA.g);
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// ---- un brazo suelto (hombro, codo y muñeca donde se diga): para tocar la tablet POR DELANTE, que la cinemática del personaje no llega ----
function crearBrazoLibre(piel, manga, izq = false) {
  const g = new THREE.Group(), mg = mat(manga, 0.7), hueso = () => mesh(new THREE.CylinderGeometry(1, 1, 1, 18), mg), b = { g, a: hueso(), c: mesh(new THREE.SphereGeometry(0.058, 18, 14), mg), d: hueso(), h: mesh(new THREE.SphereGeometry(0.066, 18, 14), mg), puno: mesh(new THREE.TorusGeometry(0.05, 0.017, 10, 24), mg), mano: crearManoToque(piel, izq), izq };
  for (const o of [b.a, b.c, b.d, b.h, b.puno, b.mano]) g.add(o); scene.add(g); g.visible = false; return b;
}
const _Y = V3(0, 1, 0);
function ponerHueso(o, p, q, r) { const d = q.clone().sub(p), L = d.length(); o.position.copy(p).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(_Y, d.normalize()); o.scale.set(r, L, r); }
// S, E, W en el mundo; la mano apunta a `dir` con el dorso hacia `dorso`
function ponerBrazoLibre(b, S, E, W, dir, dorso, k = 1.15) {
  b.g.visible = true; b.h.position.copy(S); b.c.position.copy(E); ponerHueso(b.a, S, E, 0.056); ponerHueso(b.d, E, W, 0.05); b.puno.position.copy(W); b.puno.quaternion.setFromUnitVectors(V3(0, 0, 1), W.clone().sub(E).normalize());
  b.mano.position.copy(W); b.mano.scale.set((b.izq ? -1 : 1) * k, k, k); const y = dir.clone().normalize(), z = dorso.clone().addScaledVector(y, -dorso.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); b.mano.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// ---- la mano que AGARRA: la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ---- la mano de los insertos (sostiene el disco o la llave): palma, cuatro dedos doblados y el pulgar ----
function crearManoInserto(piel, manga) {
  // (r2) mano que se lee como mano: palma, cuatro dedos doblados (los nudillos de frente, con surcos) y el pulgar en dos
  // falanges con uña, apoyado en diagonal (antes: un bulto con un solo cilindro)
  const g = new THREE.Group(), m = mat(piel, 0.55), sombra = mat(new THREE.Color(piel).multiplyScalar(0.78).getHex(), 0.6);
  const palma = mesh(new THREE.SphereGeometry(1, 20, 14), m, 0.038, -0.045, -0.03); palma.scale.set(0.05, 0.05, 0.03); g.add(palma);
  for (let i = 0; i < 4; i++) {
    const d = mesh(new THREE.CapsuleGeometry(0.0115 - i * 0.0008, 0.034 - i * 0.003, 4, 12), i % 2 ? sombra : m, 0.05 - i * 0.002, -0.012 - i * 0.022, -0.004 + i * 0.001);
    d.rotation.z = Math.PI / 2 + 0.08; g.add(d);
  }
  const pul = new THREE.Group(); g.add(pul); pul.position.set(0.014, -0.012, 0.006); pul.rotation.z = -0.32;
  pul.add(mesh(new THREE.CapsuleGeometry(0.0125, 0.026, 4, 12), m, 0, 0.012, 0));
  const f2 = mesh(new THREE.CapsuleGeometry(0.0108, 0.02, 4, 12), m, 0.002, 0.042, 0.002); f2.rotation.z = -0.12; pul.add(f2);
  const una = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0.003, 0.05, 0.0105); una.scale.set(0.0062, 0.0075, 0.0018); una.position.z = 0.0125; pul.add(una);
  const mg = mesh(new THREE.CylinderGeometry(0.06, 0.062, 0.22, 20), mat(manga, 0.6), 0.05, -0.17, -0.035); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.userData.pulgar = pul;
  return g;
}
// ---- el puño con el pulgar afuera (P1: Óscar señala para atrás). +y = hacia donde apunta el pulgar, +z = el dorso ----
function crearManoPulgar(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.12, 0.115, 0.1, 0.04, 4), m, 0, 0, 0)); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CapsuleGeometry(0.0165, 0.035, 5, 12).rotateZ(Math.PI / 2), i % 2 ? som : m, 0.045, -0.04 + i * 0.027, -0.03));
  const p = mesh(new THREE.CapsuleGeometry(0.022, 0.07, 6, 14), m, -0.01, 0.1, 0.0); p.rotation.z = 0.1; g.add(p); if (izq) g.scale.x = -1; return sombras(g);
}

// ---- (r1) la mano que PINZA la argolla: índice por detrás, pulgar por delante. Origen en la pinza; la muñeca en PINZA_M; +x hacia los dedos, +z a cámara ----
const PINZA_M = V3(-0.178, -0.052, 0);
function crearManoPinza(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.84).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); return o; };
  { const p = mesh(rbox(0.105, 0.112, 0.062, 0.028, 4), m, -0.122, -0.018, -0.004); p.rotation.z = 0.2; g.add(p); }
  cap(0.018, V3(-0.08, 0.026, -0.016), V3(-0.038, 0.032, -0.019)); cap(0.0165, V3(-0.038, 0.032, -0.019), V3(0.0, 0.004, -0.014));   // el índice
  for (let i = 0; i < 3; i++) { const y = -0.006 - i * 0.031, l = 0.042 - i * 0.007; cap(0.0165, V3(-0.09, y, -0.012), V3(-0.09 + l, y - 0.004, -0.014), i % 2 ? m : som); }   // los otros tres, doblados
  cap(0.0205, V3(-0.112, -0.03, 0.026), V3(-0.05, -0.004, 0.03)); cap(0.0185, V3(-0.05, -0.004, 0.03), V3(-0.002, 0.004, 0.019)); { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0.0, 0.005, 0.0355); u.scale.set(0.0125, 0.0105, 0.004); g.add(u); }   // el pulgar, adelante
  cap(0.044, V3(-0.15, -0.036, -0.002), PINZA_M.clone()); return sombras(g);
}
const PINZAS = { o: crearManoPinza(ELENCO.oscar.piel), m: crearManoPinza(ELENCO.maxi.piel), w: crearManoPinza(ELENCO.walter.piel) }; for (const k in PINZAS) scene.add(PINZAS[k]);
// ---- (r1) la mano de Óscar en la tablet: dedos por detrás, el pulgar entero sobre el marco de abajo. Cuelga de TABM; muñeca en TAB_M ----
const TAB_M = V3(-0.02, -0.31, -0.02);
{
  const m = mat(ELENCO.oscar.piel, 0.55), cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); TABM.add(o); };
  { const p = mesh(rbox(0.13, 0.1, 0.062, 0.028, 4), m, -0.02, -0.245, -0.022); TABM.add(p); }
  { const mg = mat(MARCA.navy2, 0.7), s = mesh(new THREE.CapsuleGeometry(0.069, 0.03, 8, 22), mg, -0.02, -0.325, -0.022); TABM.add(s); const c = mesh(new THREE.TorusGeometry(0.062, 0.017, 10, 28), mg, -0.02, -0.278, -0.022); c.rotation.x = Math.PI / 2; TABM.add(c); }   // (r2) la manga hasta la mano
  for (let i = 0; i < 4; i++) cap(0.018, V3(-0.07 + i * 0.034, -0.22, -0.032), V3(-0.075 + i * 0.036, -0.12, -0.03));
  cap(0.022, V3(0.035, -0.235, 0.008), V3(0.03, -0.196, 0.03)); { const u = mesh(new THREE.SphereGeometry(1, 12, 8), mat(new THREE.Color(ELENCO.oscar.piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), 0.03, -0.19, 0.05); u.scale.set(0.013, 0.016, 0.004); TABM.add(u); }
  sombras(TABM);
}
// ---- (r1) la mano de Maxi que abraza la lata por afuera: la palma al costado y cuatro dedos que siguen la curva. Cuelga de LATA; muñeca en LATA_M ----
const LATA_M = V3(-0.262, 0.05, -0.03);
{
  const m = mat(ELENCO.maxi.piel, 0.55), som = mat(new THREE.Color(ELENCO.maxi.piel).multiplyScalar(0.86).getHex(), 0.6), R = 0.15 + 0.018;
  const p = mesh(rbox(0.06, 0.125, 0.12, 0.028, 4), m, -(R + 0.026), 0.06, -0.015); LATA.add(p);
  { const d = V3(-(R + 0.03), 0.055, -0.02), o = mesh(new THREE.CapsuleGeometry(0.046, 0.05, 6, 14), m); o.position.copy(d.lerp(LATA_M, 0.55)); o.rotation.z = Math.PI / 2; LATA.add(o); }
  for (let i = 0; i < 4; i++) { const a = 1.0 - Math.abs(i - 1.4) * 0.09, pts = []; for (let j = 0; j <= 8; j++) { const w = Math.PI + 0.12 - (a * j) / 8; pts.push(V3(Math.cos(w) * R, 0.108 - i * 0.03, Math.sin(w) * R)); } const c = new THREE.CatmullRomCurve3(pts); LATA.add(mesh(new THREE.TubeGeometry(c, 16, 0.0165, 10), i % 2 ? som : m)); const e = pts[8]; LATA.add(mesh(new THREE.SphereGeometry(0.0165, 12, 10), i % 2 ? som : m, e.x, e.y, e.z)); }
  { const o = mesh(new THREE.CapsuleGeometry(0.02, 0.06, 6, 14), m, -(R - 0.005), 0.135, -0.03); o.rotation.set(0, 0, -1.15); LATA.add(o); }   // el pulgar, sobre el borde
  sombras(LATA);
}
