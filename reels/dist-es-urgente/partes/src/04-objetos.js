// =====================================================================================================
// LAS ETIQUETAS: un lienzo por texto. Roja con letras crema (URGENTE), verde con letras navy (HOY, VIERNES)
// =====================================================================================================
const etqT = (texto, fondo, tinta, borde, w = 1000, h = 370) => lienzo(w, h, (x) => {
  x.fillStyle = borde; x.fillRect(0, 0, w, h); x.fillStyle = fondo; x.fillRect(22, 22, w - 44, h - 44); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, texto, 900, 290, w - 96); x.fillText(texto, w / 2, h / 2 + h * 0.03);
});
const ET = { urg: etqT("URGENTE", "#c4493d", "#fbf7ea", "#fbf7ea"), hoy: etqT("HOY", "#5ce611", "#0b1220", "#0b1220", 640, 340), vie: lienzo(960, 380, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#fbf7ea"; x.fillRect(26, 26, w - 52, h - 52); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "VIERNES", 900, 240, w - 150); x.fillText("VIERNES", w / 2, h * 0.53); }) };
const ET_M = {}; for (const k in ET) ET_M[k] = new THREE.MeshStandardMaterial({ map: ET[k], roughness: 0.75, emissive: 0xffffff, emissiveMap: ET[k], emissiveIntensity: 0.28 });
const ET_W = 0.96, ET_H = ET_W * 0.37;
function crearEtq(k, W = ET_W, H = ET_H) { const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), ET_M[k]); m.receiveShadow = true; return m; }
// el cartoncito con el nombre del cliente (Graciela)
const nomT = (a, b) => lienzo(1100, b ? 420 : 250, (x, w, h) => { x.fillStyle = "#fbf7ea"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 18; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, a, 900, 180, w - 90); x.fillText(a, w / 2, b ? h * 0.36 : h * 0.53); if (b) { ajustar(x, b, 800, 120, w - 90); x.fillText(b, w / 2, h * 0.74); } });
const basicaE = (tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.22 });
// =====================================================================================================
// EL MURO (parte 1): 11 pallets, todos con URGENTE. Tres hileras escalonadas y dos arriba del todo (aparecen cuando la cámara retrocede)
// =====================================================================================================
const ZF = -3.0;                                       // el centro de la hilera de adelante
const FRENTE = CJ.z / 2 + 0.012;
const MURO = new THREE.Group(); scene.add(MURO);
const PG = { x: 0, z: ZF };                            // el pallet de Graciela (adelante, al medio)
const MUROS = [   // x, z, capas, giro, altura de la etiqueta, torcida
  [0, ZF, 5, 0, 1.03, -0.05], [-1.22, ZF - 0.06, 5, 0.04, 1.22, 0.07], [1.23, ZF - 0.02, 5, -0.05, 1.2, -0.06],
  [-0.62, ZF - 1.15, 8, 0.02, 2.02, -0.04], [0.63, ZF - 1.1, 8, -0.03, 2.06, 0.06], [1.86, ZF - 1.2, 7, 0.03, 1.86, -0.08], [-1.86, ZF - 1.15, 7, -0.02, 1.84, 0.05],
  [0.0, ZF - 2.3, 11, 0.02, 2.88, 0.05], [-1.24, ZF - 2.25, 10, -0.03, 2.72, -0.07], [1.25, ZF - 2.3, 10, 0.03, 2.76, -0.04],
  [0.66, ZF - 3.4, 14, -0.02, 3.72, 0.06],
];
let ET2;                                               // la segunda etiqueta del pallet de Graciela
{
  semilla = 91; const L = [], maderas = new THREE.Group();
  for (const [x, z, n, g, ye, tor] of MUROS) {
    L.push(...capasDe(x, z, n, g)); const p = crearPallet(); p.scale.set(0.9, 1, 0.92); p.position.set(x, 0, z); p.rotation.y = g; maderas.add(p);
    const e = crearEtq("urg"); e.position.set(x + Math.sin(g) * (FRENTE + 0.012), ye, z + Math.cos(g) * (FRENTE + 0.012)); e.rotation.set(0, g, tor, "YXZ"); MURO.add(e);
  }
  sombras(maderas); fusionar(maderas); MURO.add(maderas); MURO.add(cajasInst(L));
  const nm = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.214), basicaE(nomT("ROTISERÍA GRACIELA"))); nm.position.set(0, 1.43, ZF + FRENTE + 0.012); nm.receiveShadow = true; MURO.add(nm);
  ET2 = crearEtq("urg"); MURO.add(ET2);
}
const ET2_P = V3(0.02, 0.62, ZF + FRENTE + 0.016), ET2_R = 0.07;
// =====================================================================================================
// LAS FILAS (parte 2): HOY adelante, al medio, con cuatro pallets de etiqueta verde; los otros días, carteles colgados y piso vacío
// =====================================================================================================
const FILAS = new THREE.Group(); scene.add(FILAS);
const HOY_P = [[0, -3.1, 4, 0.0], [-0.62, -4.2, 6, -0.02], [0.62, -4.2, 6, 0.02], [0, -5.3, 8, 0.02]];   // el primero lo reemplaza el pallet de Héctor
const HOYS = HOY_P.map(([x, z, n, g], i) => { semilla = 300 + i * 7; const q = new THREE.Group(), p = crearPallet(); p.scale.set(0.9, 1, 0.92); sombras(p); fusionar(p); q.add(p, cajasInst(capasDe(0, 0, n))); const e = crearEtq("hoy", 0.62, 0.33); e.position.set(0, 0.15 + n * CJ.y - 0.24, FRENTE + 0.012); q.add(e); q.position.set(x, 0, z); q.rotation.y = g; FILAS.add(q); return q; });
// carteles: tabla navy (o verde) con dos cadenas hasta arriba. Se redibujan por día (el miércoles la fila de HOY es la del miércoles)
const CART_T = {}, cartelT = (s, hoy) => (CART_T[s + hoy] ??= lienzo(1000, 330, (x, w, h) => { x.fillStyle = hoy ? "#5ce611" : "#101b30"; x.fillRect(0, 0, w, h); x.strokeStyle = hoy ? "#0b1220" : "#efeee5"; x.lineWidth = 16; x.strokeRect(16, 16, w - 32, h - 32); x.fillStyle = hoy ? "#0b1220" : "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, s, 900, hoy ? 270 : 210, w - 100); x.fillText(s, w / 2, h * 0.53); }));
for (const [s, k] of [["HOY", true], ["MIÉRCOLES", false], ["JUEVES", false], ["VIERNES", false], ["LUNES", false]]) cartelT(s, k);
function crearCartel(x, y, z, W, hoy) { const g = new THREE.Group(), H = W * 0.33, m = new THREE.MeshBasicMaterial({ map: cartelT(hoy ? "HOY" : "JUEVES", hoy), toneMapped: false }); g.add(cajaS(W + 0.03, H + 0.03, 0.05, M.navy, 0, 0, -0.03)); const p = new THREE.Mesh(new THREE.PlaneGeometry(W, H), m); g.add(p); for (const s of [-1, 1]) g.add(cajaS(0.022, 6, 0.022, M.gris, s * W * 0.4, H / 2 + 3, -0.03)); g.position.set(x, y, z); g.userData.m = m; FILAS.add(g); return g; }
const C_HOY = crearCartel(0, 2.78, -3.6, 1.1, true), C_DIAS = [crearCartel(-1.42, 3.75, -6.1, 1.26), crearCartel(0, 3.75, -6.1, 1.26), crearCartel(1.42, 3.75, -6.1, 1.26)];
{ for (const c of [...C_HOY.children].slice(2)) C_HOY.remove(c); const H = 1.1 * 0.33; for (const s of [-1, 1]) C_HOY.add(cajaS(0.025, 0.12, 0.025, M.gris, s * 0.44, H / 2 + 0.06, -0.03)); C_HOY.add(cajaS(9, 0.07, 0.07, mat(0x8d97a8, 0.5), 0, H / 2 + 0.15, -0.03)); }   // (r1) HOY cuelga de una viga, abajo de los otros tres: los cables no cruzan ningún cartel
const PISO_HOY = new THREE.Group(); FILAS.add(PISO_HOY);
{ // el piso marcado: la fila de HOY en verde; las otras, en navy
  const ln = (x, z, w, d, m) => { const q = mesh(new THREE.PlaneGeometry(w, d), m, x, 0.004, z); q.rotation.x = -Math.PI / 2; q.castShadow = false; PISO_HOY.add(q); }, az2 = mat(0x3f6cb8, 0.9);
  const rect = (x0, x1, z0, z1, m, g = 0.09) => { ln((x0 + x1) / 2, z0, x1 - x0 + g, g, m); ln((x0 + x1) / 2, z1, x1 - x0 + g, g, m); ln(x0, (z0 + z1) / 2, g, z1 - z0, m); ln(x1, (z0 + z1) / 2, g, z1 - z0, m); };
  rect(-1.3, 1.3, -5.9, -2.45, M.g, 0.1);   // (r1) sin las filas azules del fondo: una asomaba detrás de la cabeza de Rubén
}
const ponerDias = (L) => C_DIAS.forEach((c, i) => (c.userData.m.map = cartelT(L[i], false)));
// =====================================================================================================
// EL PALLET DE HÉCTOR: 30 cajas (5 capas de 3 x 2), film, el cartón. Polvo y telaraña solo en la parte 1. Origen en el piso
// =====================================================================================================
const PH_ = { W: 1.08, D: 0.84, y: 0.15 + 5 * 0.235 };
const filmT = lienzo(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.10)"; x.fillRect(0, 0, w, h); semilla = 77; for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(255,255,255,${0.12 + 0.3 * az()})`; x.lineWidth = 2 + 6 * az(); const y = az() * h, k = (az() - 0.5) * 90; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y + k, w * 0.7, y - k, w, y + k * 0.6); x.stroke(); } });
const PALLET = new THREE.Group(); scene.add(PALLET);
{
  const p = crearPallet(); p.scale.set(0.93, 1, 0.92); sombras(p); fusionar(p); PALLET.add(p); const L = [], d = { x: 0.355, y: 0.235, z: 0.41 }; for (let k = 0; k < 5; k++) for (let i = -1; i <= 1; i++) for (const j of [-0.5, 0.5]) L.push([i * d.x, 0.15 + d.y * (k + 0.5), j * d.z]); PALLET.add(cajasInst(L, d));
  const film = new THREE.Mesh(new THREE.BoxGeometry(PH_.W + 0.012, PH_.y - 0.15 + 0.01, PH_.D + 0.012), [0, 1, 2, 3, 4, 5].map((i) => new THREE.MeshBasicMaterial({ map: filmT, transparent: true, depthWrite: false, opacity: i === 2 || i === 3 ? 0 : 0.7 }))); film.position.y = (PH_.y + 0.15) / 2; film.renderOrder = 3; PALLET.add(film);
}
// el polvo: velo gris crema sobre el film y una capa arriba, con pelusas
const POLVO = new THREE.Group(); PALLET.add(POLVO);
{
  const pt = lienzo(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(150,146,134,0.72)"); g.addColorStop(0.35, "rgba(150,146,134,0.4)"); g.addColorStop(1, "rgba(150,146,134,0.3)"); x.fillStyle = g; x.fillRect(0, 0, w, h); semilla = 55; for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(110,106,96,${0.12 + 0.25 * az()})`; x.beginPath(); x.arc(az() * w, az() * h, 1 + 3 * az(), 0, 7); x.fill(); } });
  const m = new THREE.MeshBasicMaterial({ map: pt, transparent: true, depthWrite: false }); const v = new THREE.Mesh(new THREE.BoxGeometry(PH_.W + 0.03, PH_.y - 0.13, PH_.D + 0.03), [m, m, m, m, m, m]); v.position.y = (PH_.y + 0.17) / 2; v.renderOrder = 4; POLVO.add(v);
}
// la telaraña: de la esquina de arriba del pallet a la columna, con su araña colgando
const TELA = new THREE.Group(); RIN.add(TELA);
{
  const tt = lienzo(1024, 1024, (x, w, h) => {
    x.clearRect(0, 0, w, h); const c = [470, 450], R = [[30, 20], [330, 0], [660, 30], [1000, 60], [1010, 400], [1000, 760], [740, 1000], [360, 900], [60, 720], [10, 380]]; x.strokeStyle = "rgba(251,247,234,0.95)"; x.lineCap = "round"; x.lineWidth = 8;
    for (const r of R) { x.beginPath(); x.moveTo(...c); x.lineTo(...r); x.stroke(); }
    for (const k of [0.16, 0.32, 0.49, 0.67, 0.86]) { x.lineWidth = 6.5; x.beginPath(); R.forEach((r, i) => { const a = [lerp(c[0], r[0], k), lerp(c[1], r[1], k)], n = R[(i + 1) % R.length], b = [lerp(c[0], n[0], k), lerp(c[1], n[1], k)]; if (!i) x.moveTo(...a); x.quadraticCurveTo(lerp((a[0] + b[0]) / 2, c[0], 0.16), lerp((a[1] + b[1]) / 2, c[1], 0.16), ...b); }); x.stroke(); }
  });
  const W = 0.78, p = new THREE.Mesh(new THREE.PlaneGeometry(W, W), new THREE.MeshBasicMaterial({ map: tt, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); p.position.set(0.84, 1.42, -1.38); p.renderOrder = 6; TELA.add(p);
  const nv = mat(0x0b1220, 0.6), a = new THREE.Group(); a.position.set(0.98, 0.93, -1.34); a.add(mesh(new THREE.SphereGeometry(0.045, 16, 12), nv, 0, 0, 0)); a.add(mesh(new THREE.SphereGeometry(0.026, 14, 10), nv, 0, -0.058, 0.012)); a.add(mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.34, 6), M.cr, 0, 0.2, 0));
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const c = new THREE.CatmullRomCurve3([V3(s * 0.03, -0.01, 0.01), V3(s * 0.085, 0.045 - i * 0.022, 0.02), V3(s * 0.115, -0.02 - i * 0.03, 0.015)]); a.add(mesh(new THREE.TubeGeometry(c, 10, 0.0055, 6), nv)); }
  TELA.add(a); TELA.userData.arana = a;
}
// el cartón del cliente: en la parte 1, con la fecha; en la 2, solo el nombre y las cajas
const cartonT = (dos) => lienzo(1000, dos ? 640 : 860, (x, w, h) => { x.fillStyle = "#fbf7ea"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 22; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "HÉCTOR", 900, 250, w - 110); const e = dos ? 0.86 : 1; x.font = F(900, Math.round(200 * e)); x.fillText("SÚPER", w / 2, 150 * e); x.fillText("HÉCTOR", w / 2, 360 * e); x.font = F(900, Math.round(150 * e)); x.fillStyle = "#16243d"; x.fillText("30 cajas", w / 2, 556 * e); if (!dos) { x.fillStyle = "#c4493d"; ajustar(x, "Entró el lunes pasado", 900, 110, w - 80); x.fillText("Entró el lunes pasado", w / 2, 738); } });
const CARTON = new THREE.Group(), CARTON2 = new THREE.Group(); PALLET.add(CARTON, CARTON2);
{ const W = 0.92, H = W * 0.86, y = 0.8; CARTON.add(caja(W, H, 0.014, mat(0xb8935a, 0.9), 0, y, PH_.D / 2 + 0.024, 0.004)); const p = plano(W * 0.985, H * 0.985, cartonT(false), 0, y, PH_.D / 2 + 0.0325, true); p.receiveShadow = false; CARTON.add(p); }
{ const W = 0.84, H = W * 0.64, y = 0.54; CARTON2.add(caja(W, H, 0.014, mat(0xb8935a, 0.9), 0, y, PH_.D / 2 + 0.024, 0.004)); const p = plano(W * 0.985, H * 0.985, cartonT(true), 0, y, PH_.D / 2 + 0.0325, true); p.receiveShadow = false; CARTON2.add(p); const e = crearEtq("hoy", 0.62, 0.33); e.position.set(0, 1.06, PH_.D / 2 + 0.03); CARTON2.add(e); }
function ponerPallet(x, z, giro, viejo, y = 0) { PALLET.visible = true; PALLET.position.set(x, y, z); PALLET.rotation.y = giro; POLVO.visible = CARTON.visible = viejo; CARTON2.visible = !viejo; }
// ---- la transpaleta (Q3): las uñas a lo largo de z, el timón en +z ----
const ZORRA = new THREE.Group(); scene.add(ZORRA); { const v = mat(C.g, 0.5); for (const s of [-1, 1]) ZORRA.add(caja(0.16, 0.05, 1.1, v, s * 0.27, 0.075, 0, 0.01)); ZORRA.add(caja(0.62, 0.34, 0.16, v, 0, 0.22, 0.64, 0.03)); ZORRA.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 18).rotateZ(Math.PI / 2), M.goma, 0, 0.09, 0.72)); const p = caja(0.055, 0.8, 0.055, M.navy, 0, 0.57, 0.75, 0.015); p.rotation.x = 0.16; ZORRA.add(p); ZORRA.add(caja(0.46, 0.055, 0.055, M.navy, 0, 0.97, 0.82, 0.02)); sombras(ZORRA); }
// ---- celulares y tablet ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const CEL_O = crearCel(null, C.navy), CEL_H = crearCel(null, C.navy3);
const mini = (quien) => lienzo(440, 930, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 10); x.fillStyle = "#efeee5"; x.font = F(900, 54); x.textBaseline = "middle"; x.fillText(quien, 28, 78); x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("¿Qué día?", 28, 232); for (let i = 0; i < 4; i++) { x.fillStyle = "#ffffff"; rr(x, 24, 300 + i * 148, w - 48, 128, 28); x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText(["Martes", "Miércoles", "Jueves", "Viernes"][i], 50, 366 + i * 148); } });
const CEL_G = crearCel(mini("Graciela"), C.navy), CEL_HP = crearCel(mini("Súper Héctor"), C.navy3);
const tabT = lienzo(840, 1120, () => {});
const TABLET = new THREE.Group(); scene.add(TABLET); { TABLET.add(caja(0.3, 0.4, 0.018, mat(C.navy, 0.45), 0, 0, 0, 0.012)); const p = plano(0.276, 0.368, tabT, 0, 0, 0.0098, true); p.receiveShadow = false; TABLET.add(p); TABLET.add(caja(0.2, 0.06, 0.02, M.edge, 0, 0, -0.014, 0.008)); sombras(TABLET); }
// ---- el mate, el remito de Nico, el rollo de etiquetas, la etiqueta suelta ----
const mate = crearMate(); mate.scale.setScalar(1.25); scene.add(mate); mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
const ROLLO = new THREE.Group(); scene.add(ROLLO); { const r = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.11, 32), mat(0xc4493d, 0.6)); ROLLO.add(r); ROLLO.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.114, 20), mat(0x8f7a55, 0.8))); for (const s of [-1, 1]) { const a = mesh(new THREE.RingGeometry(0.066, 0.085, 32), M.cr, 0, s * 0.0565, 0); a.rotation.x = -s * Math.PI / 2; ROLLO.add(a); } sombras(ROLLO); }
const REMITO = new THREE.Group(); scene.add(REMITO); { const t = lienzo(420, 520, (x, w, h) => { x.fillStyle = "#fbf7ea"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#efeee5"; x.font = F(900, 76); x.textBaseline = "middle"; x.fillText("REMITO", 34, 58); x.fillStyle = "#8d96a5"; for (let i = 0; i < 5; i++) x.fillRect(34, 170 + i * 64, i % 2 ? 260 : 350, 16); }); REMITO.add(cajaS(0.26, 0.322, 0.004, M.cr, 0, 0, 0)); const p = plano(0.258, 0.32, t, 0, 0, 0.0028, true); p.receiveShadow = false; REMITO.add(p); sombras(REMITO); }
const ETQ_S = new THREE.Group(); scene.add(ETQ_S); { const W = 0.52, H = W * 0.37; const p = crearEtq("urg", W, H); p.position.z = 0.0022; ETQ_S.add(p); ETQ_S.add(cajaS(W, H, 0.003, M.cr, 0, 0, 0)); }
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

// ---- la mano que pega (P2i): la palma contra el pallet, con el antebrazo de Nico. Origen en la muñeca ----
const MANO_P = crearManoAbierta(ELENCO.empleado.piel); { const p = mat(ELENCO.empleado.piel, 0.55); MANO_P.add(mesh(new THREE.CapsuleGeometry(0.047, 1.2, 6, 20), p, 0, -0.62, 0.004)); sombras(MANO_P); scene.add(MANO_P); }
// ---- el puño con el pulgar para atrás (Darío, P3d). El pulgar, a lo largo de +y; los nudillos, hacia +x ----
function crearPulgar(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), so = mat(new THREE.Color(piel).multiplyScalar(0.78).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.13, 0.12, 0.1, 0.038, 4), m, 0, 0, 0)); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CapsuleGeometry(0.0185, 0.05, 5, 12).rotateZ(Math.PI / 2), m, 0.012, 0.042 - i * 0.03, 0.05)); for (let i = 0; i < 3; i++) g.add(caja(0.075, 0.004, 0.004, so, 0.012, 0.027 - i * 0.03, 0.0665, 0.001));
  g.add(mesh(new THREE.CapsuleGeometry(0.0235, 0.085, 6, 14), m, -0.03, 0.105, 0.012)); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.014, 0.018, 0.006), un, -0.03, 0.142, 0.033)); return sombras(g);
}
const PULGAR = crearPulgar(ELENCO.dario.piel); scene.add(PULGAR);
// (r1) el agarre de una tablet o una etiqueta: la palma por atrás del borde y el pulgar por adelante. Origen en el borde; la mano sale hacia +x
function crearAgarre(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), e = (x, y, z, a, b, c) => { const o = mesh(new THREE.SphereGeometry(1, 22, 16), m, x, y, z); o.scale.set(a, b, c); g.add(o); };
  const cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  e(0.022, -0.03, -0.045, 0.06, 0.068, 0.036); cap(0.021, V3(0.045, -0.045, -0.012), V3(0.03, -0.012, 0.028)); cap(0.019, V3(0.03, -0.012, 0.028), V3(-0.028, 0.018, 0.031));
  { const o = mesh(new THREE.SphereGeometry(1, 12, 8), un, -0.031, 0.02, 0.0475); o.scale.set(0.014, 0.0115, 0.005); o.rotation.z = -0.4; g.add(o); }
  for (let i = 0; i < 3; i++) cap(0.0165, V3(0.02, -0.055 + i * 0.034, -0.05), V3(-0.045, -0.05 + i * 0.034, -0.03));
  scene.add(g); return sombras(g);
}
const AGARRE = { r: crearAgarre(ELENCO.ruben.piel), d: crearAgarre(ELENCO.dario.piel), n: crearAgarre(ELENCO.empleado.piel) };
// (r1) la mano de Rubén que pega VIERNES en el pecho (Q4p): palma, puño crema y manga navy; con la etiqueta plana, que después queda en el pecho
const MANO_V = crearManoAbierta(ELENCO.ruben.piel); { const p = mat(ELENCO.ruben.piel, 0.55), mg = mat(MARCA.navy3, 0.7); MANO_V.add(mesh(new THREE.CylinderGeometry(0.043, 0.046, 0.12, 20), p, 0, -0.04, 0)); MANO_V.add(mesh(new THREE.CylinderGeometry(0.062, 0.078, 1.3, 24), mg, 0, -0.74, 0)); const a = mesh(new THREE.TorusGeometry(0.057, 0.017, 10, 28), mg, 0, -0.09, 0); a.rotation.x = Math.PI / 2; MANO_V.add(a); sombras(MANO_V); scene.add(MANO_V); }
const ETQ_V = crearEtq("vie", 0.46, 0.182); ETQ_V.material.side = THREE.DoubleSide; scene.add(ETQ_V);
