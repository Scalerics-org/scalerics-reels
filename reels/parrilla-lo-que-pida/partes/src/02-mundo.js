// =====================================================================================================
// LA MESA DE WALTER (P3, Q2w): de frente, él sentado atrás mirando a cámara; Fabián parado al lado
// =====================================================================================================
const TH = 0.74, TY = TH + 0.013, MW = { x: 0.12, w: 1.7, z0: 0.72, z1: 1.55 };
const WAL = { x: 0.27, z: 0.42 }, FAB_M = { x: -0.47, z: 0.22 };
const MESA5 = new THREE.Group(); scene.add(MESA5);
{
  const L = MW.z1 - MW.z0, zc = (MW.z0 + MW.z1) / 2, FALDA = mat(0xd6d2c0, 0.9);
  MESA5.add(caja(MW.w, 0.045, L, MADERA, MW.x, TH - 0.022, zc, 0.01)); MESA5.add(mesh(new THREE.BoxGeometry(MW.w + 0.03, 0.012, L + 0.03), MANTEL, MW.x, TH + 0.006, zc));
  MESA5.add(caja(MW.w + 0.03, 0.62, 0.012, FALDA, MW.x, TH - 0.3, MW.z1 + 0.018, 0.004)); MESA5.add(caja(MW.w + 0.034, 0.045, 0.016, M.navy3, MW.x, TH - 0.13, MW.z1 + 0.02, 0.004));
  sombras(MESA5); fusionar(MESA5);
}
const SILLA_W = crearSilla(); SILLA_W.position.set(WAL.x, 0, WAL.z - 0.1); sombras(SILLA_W); fusionar(SILLA_W); scene.add(SILLA_W);
const COPA_V = new THREE.MeshStandardMaterial({ color: 0xe6f0f6, roughness: 0.15, transparent: true, opacity: 0.22, depthWrite: false });
function crearVaso(agua = 0.6) {
  const g = new THREE.Group();
  const v = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.1, 22, 1, true), COPA_M); v.position.y = 0.05; v.renderOrder = 4; g.add(v);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 20), COPA_M); b.position.y = 0.004; g.add(b);
  if (agua) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.03 + 0.005 * agua, 0.028, 0.09 * agua, 20), new THREE.MeshStandardMaterial({ color: 0xbfd8e6, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false })); a.position.y = 0.008 + 0.045 * agua; a.renderOrder = 3; g.add(a); }
  return g;
}
function crearPlato(R = 0.2) { const g = new THREE.Group(), B = mat(0xf6f4ec, 0.35); const pf = [[0, 0], [R * 0.62, 0], [R * 0.7, 0.004], [R, 0.022], [R, 0.027], [R * 0.7, 0.012], [0, 0.01]].map(([r, y]) => new THREE.Vector2(r, y)); const m = mesh(new THREE.LatheGeometry(pf, 40), B); m.material.side = THREE.DoubleSide; g.add(m); const ar = mesh(new THREE.TorusGeometry(R * 0.93, 0.0035, 6, 40), M.navy3, 0, 0.026, 0); ar.rotation.x = Math.PI / 2; g.add(ar); return sombras(g); }
// =====================================================================================================
// EL CHIMICHURRI: una textura grande (perejil picado, ají, ajo, aceite en los bordes) y hojitas en relieve. Sirve para el bol y la cazuelita
// =====================================================================================================
const PANT = new Path2D("M0 0 C 5 -12, 20 -14, 30 0 C 20 14, 5 12, 0 0 Z");
const salsaT = lienzo(1024, 1024, (x, w) => {
  const c = w / 2, g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, "#34500f"); g.addColorStop(0.86, "#3f5a14"); g.addColorStop(0.94, "#8c8024"); g.addColorStop(1, "#b89a32"); x.fillStyle = g; x.fillRect(0, 0, w, w);
  semilla = 19; const punto = (rm) => { const a = az() * 6.283, r = Math.sqrt(az()) * rm; return [c + Math.cos(a) * r, c + Math.sin(a) * r, r / c]; };
  for (let i = 0; i < 3200; i++) { const [X, Y, q] = punto(c * 0.97); if (q > 0.9 && az() < 0.6) continue; x.save(); x.translate(X, Y); x.rotate(az() * 6.3); const s = 0.45 + az() * 0.7; x.scale(s, s * (0.5 + az() * 0.5)); x.fillStyle = ["#2c5212", "#3d6b18", "#4d7f20", "#6f9a30", "#24440e", "#88a840"][Math.floor(az() * 6)]; x.fill(PANT); x.restore(); }
  for (let i = 0; i < 70; i++) { const [X, Y] = punto(c * 0.93), R = 8 + az() * 18; const q = x.createRadialGradient(X - R * 0.3, Y - R * 0.3, 0, X, Y, R); q.addColorStop(0, "rgba(244,222,120,0.75)"); q.addColorStop(0.7, "rgba(196,168,52,0.5)"); q.addColorStop(1, "rgba(120,110,30,0)"); x.fillStyle = q; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); }
  for (let i = 0; i < 150; i++) { const [X, Y] = punto(c * 0.95); x.save(); x.translate(X, Y); x.rotate(az() * 6.3); x.fillStyle = ["#b3341f", "#c9482a", "#8f2716"][i % 3]; x.beginPath(); x.roundRect(-9, -6, 12 + az() * 10, 9 + az() * 6, 3); x.fill(); x.restore(); }
  for (let i = 0; i < 45; i++) { const [X, Y] = punto(c * 0.93); x.save(); x.translate(X, Y); x.rotate(az() * 6.3); x.fillStyle = i % 2 ? "#efe2b4" : "#ddca8c"; x.beginPath(); x.roundRect(-8, -6, 13 + az() * 9, 10 + az() * 5, 4); x.fill(); x.restore(); }
});
const SALSA_M = new THREE.MeshPhysicalMaterial({ map: salsaT, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.18 });
const HOJA_G = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(0.18, 0.34, 0.7, 0.36, 1, 0); s.bezierCurveTo(0.7, -0.36, 0.18, -0.34, 0, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, steps: 1 }); g.translate(-0.5, 0, 0); g.rotateX(-Math.PI / 2); return g; })();
// un recipiente de loza con la salsa adentro; R = radio de la boca, H = alto. detalle: hojitas, ají y ajo en relieve
function crearBol(R, H, detalle, loza = 0xf4f0e2) {
  const g = new THREE.Group(), L = mat(loza, 0.35); L.side = THREE.DoubleSide;
  const p = [[0, 0], [R * 0.5, 0], [R * 0.52, H * 0.05], [R * 0.74, H * 0.22], [R * 0.93, H * 0.58], [R * 0.985, H * 0.94], [R * 1.0, H * 0.985], [R * 0.985, H], [R * 0.955, H * 0.985], [R * 0.925, H * 0.9], [R * 0.86, H * 0.55], [0, H * 0.3]].map(([r, y]) => new THREE.Vector2(r, y));
  g.add(mesh(new THREE.LatheGeometry(p, 64), L)); const ar = mesh(new THREE.TorusGeometry(R * 0.985, R * 0.014, 8, 64), M.navy3, 0, H * 0.86, 0); ar.rotation.x = Math.PI / 2; g.add(ar);
  const YS = H * 0.86, RS = R * 0.925, sg_ = new THREE.CircleGeometry(RS, 72), sa = mesh(sg_, SALSA_M, 0, YS, 0); sa.rotation.x = -Math.PI / 2; sa.castShadow = false; g.add(sa); g.userData = { YS, RS, R, H };
  if (detalle) {
    semilla = 57; const vs = [mat(0x3c6a17, 0.55), mat(0x5c8c28, 0.55), mat(0x2d5410, 0.6)], aj = mat(0xbe3c22, 0.4), jo = mat(0xf2e6bc, 0.5);
    for (let i = 0; i < detalle; i++) { const a = az() * 6.28, r = Math.sqrt(az()) * RS * 0.9, tipo = i % 7; let m;
      if (tipo < 5) { const q = R * (0.085 + az() * 0.06); m = mesh(HOJA_G, vs[tipo % 3]); m.scale.set(q, q * 0.8, q * 1.25); m.rotation.set((az() - 0.5) * 0.5, az() * 6.28, (az() - 0.5) * 0.5); }
      else { const q = R * (0.032 + az() * 0.022); m = caja(q, q * 0.7, q * 0.85, tipo === 5 ? aj : jo, 0, 0, 0, q * 0.2); m.rotation.set(az(), az() * 6, az()); }
      m.position.set(Math.cos(a) * r, YS + R * 0.008, Math.sin(a) * r); g.add(m); }
  }
  return sombras(g);
}
// lo que hay en la mesa de Walter: la cazuelita adelante, el pan, un vaso y su plato
const SERVIDA = new THREE.Group(); scene.add(SERVIDA);
const miga = mat(0xf3e3bd, 0.9), corteza = mat(0xc98d45, 0.75);
// la rodaja con un mordisco: radio = hasta donde llega el círculo del mordisco
function crearRodajaMordida(R = 0.062, G_ = 0.03) {
  const g = new THREE.Group(), mk = (r, m) => { const s = new THREE.Shape(); for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a); let q = r; for (const [bx, by, br] of m) { const b = bx * dx + by * dy, D = b * b - (bx * bx + by * by - br * br); if (b > 0 && D > 0) q = Math.min(q, b - Math.sqrt(D)); } i ? s.lineTo(dx * q, dy * q * 1.1) : s.moveTo(dx * q, dy * q * 1.1); } return s; };
  const M0 = [[R * 0.42, R * 1.0, R * 0.42], [R * 0.95, R * 0.62, R * 0.42]], ex = mesh(new THREE.ExtrudeGeometry(mk(R, M0), { depth: G_, bevelEnabled: false }), corteza, 0, 0, -G_ / 2); g.add(ex);
  g.add(mesh(new THREE.ShapeGeometry(mk(R * 0.88, M0.map(([x, y, b]) => [x, y, b * 1.02]))), miga, 0, 0, G_ / 2 + 0.0008)); return g;
}
function crearRodaja(R = 0.06, G_ = 0.034) { const g = new THREE.Group(); const c = mesh(new THREE.CylinderGeometry(R, R, G_, 26), corteza); c.rotation.x = Math.PI / 2; g.add(c); for (const s of [-1, 1]) { const m = mesh(new THREE.CylinderGeometry(R * 0.87, R * 0.87, 0.003, 26), miga, 0, 0, s * G_ / 2); m.rotation.x = Math.PI / 2; g.add(m); } g.scale.set(1, 1.12, 1); return g; }
{
  const q = crearBol(0.125, 0.09, 16); q.position.set(0.2, TY, 1.3); SERVIDA.add(q);
  const p = new THREE.Group(); p.position.set(-0.27, TY, 1.27); p.rotation.y = 0.2; SERVIDA.add(p); const mimbre = mat(0xb98a4e, 0.8), mimbre2 = mat(0x9a6e3a, 0.85);
  const cu = mesh(new THREE.CylinderGeometry(0.15, 0.115, 0.08, 28, 1, true), mimbre, 0, 0.04, 0); cu.material.side = THREE.DoubleSide; cu.scale.set(1.15, 1, 0.8); p.add(cu); const fo = mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.01, 24), mimbre2, 0, 0.006, 0); fo.scale.set(1.15, 1, 0.8); p.add(fo);
  for (const y of [0.012, 0.042, 0.078]) { const a = mesh(new THREE.TorusGeometry(0.117 + y * 0.43, 0.009, 8, 32), y === 0.042 ? mimbre2 : mimbre, 0, y, 0); a.rotation.x = Math.PI / 2; a.scale.set(1.15, 0.8, 1); p.add(a); }
  for (const [x, z, r, t] of [[-0.085, 0.0, 0.3, 0.5], [-0.03, 0.012, 0.15, 0.3], [0.03, -0.005, -0.1, 0.1], [0.088, 0.01, -0.3, -0.25]]) { const g = crearRodaja(0.058); g.position.set(x, 0.088, z); g.rotation.set(-0.35, r, t, "YXZ"); p.add(g); }
  const v = crearVaso(0.5); v.scale.setScalar(1.45); v.position.set(0.66, TY, 1.12); SERVIDA.add(v);
  sombras(SERVIDA); SERVIDA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; });
}
// las lámparas prendidas del salón y las brasas con algo encima
const COLGANTES = new THREE.Group(); scene.add(COLGANTES);
for (const [x, z, y] of [[-0.62, -0.7, 2.62], [0.5, -0.9, 2.55]]) { COLGANTES.add(mesh(new THREE.CylinderGeometry(0.007, 0.007, 1.6, 6), M.navy, x, y + 0.9, z)); const p = mesh(new THREE.CylinderGeometry(0.05, 0.27, 0.2, 28, 1, true), mat(C.gd, 0.5, { side: THREE.DoubleSide }), x, y, z); COLGANTES.add(p); const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 12), new THREE.MeshBasicMaterial({ color: 0xffeec4 })); b.position.set(x, y - 0.09, z); COLGANTES.add(b); }
COLGANTES.traverse((o) => { o.castShadow = false; });
{
  const y = 0.012, G = new THREE.Group(); PARR.add(G);
  for (let i = 0; i < 9; i++) { const c = crearEmbutido(0.2, 0.03, i % 4 === 3 ? MORCILLA : CHORIZO, 0.03 * (i % 2 ? 1 : -1), i % 4 === 3 ? false : "chorizo"); c.position.set(-0.6 + i * 0.15, y, -0.2); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.1 : -0.08); G.add(c); }
  for (let i = 0; i < 8; i++) { const c = crearEmbutido(0.2, 0.03, i % 3 === 2 ? MORCILLA : CHORIZO, 0.03 * (i % 2 ? 1 : -1), i % 3 === 2 ? false : "chorizo"); c.position.set(-0.52 + i * 0.15, y, 0.13); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.1 : -0.08); G.add(c); }
  sombras(G); PARR.remove(CARNE_LL, CARNE_POCA);
}
BRASERO.visible = false;
fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]); fusionar(PARR);
// =====================================================================================================
// LA COCINA (x = KX): azulejos navy, estante crema con frascos, ventana, mesada de madera clara con frente crema
// =====================================================================================================
const KX = 40, MH = 0.8, MZ0 = -0.08, MZ1 = 0.52, KZ = -1.75, BOLX = KX, BOLZ = 0.13;
const COC = new THREE.Group(); scene.add(COC);
const CIELO_D = new THREE.MeshBasicMaterial({ color: 0xa9cbe0, toneMapped: false }), CIELO_N = new THREE.MeshBasicMaterial({ color: 0x0a1224, toneMapped: false });
const VENT = new THREE.Group(); let VIDRIO_K;
{
  const azT = lienzo(512, 512, (x, w) => { x.fillStyle = "#4a6796"; x.fillRect(0, 0, w, w); const n = 2, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? "#223a61" : "#1f3559"; x.beginPath(); x.roundRect(i * s + 5, j * s + 5, s - 10, s - 10, 10); x.fill(); } });
  azT.wrapS = azT.wrapT = THREE.RepeatWrapping; azT.repeat.set(4.8 / 0.52, 3.6 / 0.52);
  const pa = mesh(new THREE.PlaneGeometry(4.8, 3.6), new THREE.MeshStandardMaterial({ map: azT, roughness: 0.9 }), KX, 1.8, KZ); pa.castShadow = false; COC.add(pa);
  const pi = mesh(new THREE.PlaneGeometry(6, 4), mat(0x8c8776, 0.9), KX, 0, 0); pi.rotation.x = -Math.PI / 2; COC.add(pi);
  // la ventana, entre los dos
  const V = { x: KX + 0.0, y: 1.78, w: 0.62, h: 0.74 };
  for (const [w, h, dx, dy] of [[V.w + 0.14, 0.07, 0, V.h / 2 + 0.035], [V.w + 0.2, 0.08, 0, -V.h / 2 - 0.04], [0.07, V.h, -V.w / 2 - 0.035, 0], [0.07, V.h, V.w / 2 + 0.035, 0]]) COC.add(caja(w, h, 0.1, M.cr, V.x + dx, V.y + dy, KZ + 0.04, 0.012));
  COC.add(caja(0.035, V.h, 0.05, M.cr, V.x, V.y, KZ + 0.04, 0.008)); COC.add(caja(V.w, 0.03, 0.05, M.cr, V.x, V.y + 0.02, KZ + 0.04, 0.008));
  VIDRIO_K = new THREE.Mesh(new THREE.PlaneGeometry(V.w, V.h), CIELO_D); VIDRIO_K.position.set(V.x, V.y, KZ + 0.012); scene.add(VIDRIO_K);
  // dos estantes crema con frascos lisos
  const FR = [0xc9a24a, 0x9c4a2c, 0xe3d6b0, 0x6f7f3a, 0xb56a35, 0xd8c49a];
  for (const s of [-1, 1]) for (const [y, n] of [[1.62, 4], [2.12, 4]]) {
    COC.add(caja(0.86, 0.045, 0.24, M.cr, KX + s * 0.92, y, KZ + 0.13, 0.01)); for (const k of [-0.3, 0.3]) COC.add(caja(0.03, 0.12, 0.16, M.cr2, KX + s * 0.92 + k, y - 0.08, KZ + 0.09, 0.006));
    for (let i = 0; i < n; i++) { const h = 0.16 + ((i * 7 + (y > 2 ? 3 : 0) + (s > 0 ? 1 : 0)) % 3) * 0.03, X = KX + s * 0.92 - 0.3 + i * 0.2, R = 0.064; COC.add(mesh(new THREE.CylinderGeometry(R, R, h, 22), mat(FR[(i + (y > 2 ? 2 : 0) + (s > 0 ? 3 : 0)) % 6], 0.35), X, y + 0.022 + h / 2, KZ + 0.14)); COC.add(mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.86, 0.035, 22), M.cr2, X, y + 0.022 + h + 0.017, KZ + 0.14)); }
  }
  // la mesada
  const MC = mat(0xc9a06c, 0.6), BET = mat(0xb98d58, 0.65), zc = (MZ0 + MZ1) / 2, L = MZ1 - MZ0;
  COC.add(caja(3.6, 0.06, L, MC, KX, MH - 0.03, zc, 0.012)); for (let i = 0; i < 5; i++) COC.add(caja(3.58, 0.003, 0.004, BET, KX, MH, MZ0 + 0.09 + i * 0.12, 0.001));
  COC.add(caja(3.56, MH - 0.06, L - 0.06, M.cr, KX, (MH - 0.06) / 2, zc - 0.01, 0.01));
  for (let i = -3; i <= 3; i++) { const X = KX + i * 0.56; for (const [w, h, dx, dy] of [[0.46, 0.022, 0, 0.25], [0.46, 0.022, 0, -0.25], [0.022, 0.52, 0.22, 0], [0.022, 0.52, -0.22, 0]]) COC.add(caja(w, h, 0.02, M.cr3, X + dx, 0.38 + dy, MZ1 - 0.032, 0.006)); COC.add(caja(0.14, 0.022, 0.03, M.navy3, X, 0.56, MZ1 - 0.02, 0.008)); }
  COC.add(caja(3.58, 0.03, 0.02, M.g, KX, MH - 0.085, MZ1 - 0.028, 0.006));
  sombras(COC); pa.castShadow = false; fusionar(COC);
}
// el cartel de madera del frente: llena el tercio de abajo
const CARTEL = new THREE.Group(); scene.add(CARTEL);
{ const ct = lienzo(1400, 420, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.beginPath(); x.roundRect(26, 26, w - 52, h - 52, 30); x.stroke(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PARRILLA RAÚL", 900, 190, w - 150); x.fillText("PARRILLA RAÚL", w / 2, h / 2 - 8); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 190, h - 92, 380, 14); });
  const g = CARTEL; g.position.set(KX + 0.02, 0.5, MZ1 + 0.005); g.add(caja(0.98, 0.3, 0.03, MADERA, 0, 0, 0, 0.01)); g.add(plano(0.94, 0.265, ct, 0, 0, 0.0165)); sombras(g); }
// ---- el bol, con la cuchara de madera apoyada (fija) ----
const BR = 0.235, BH = 0.165, BOL = new THREE.Group(); scene.add(BOL);
{ const b = crearBol(BR, BH, 120); BOL.add(b); BOL.userData = b.userData; const MC = mat(0xb07a42, 0.6), c = new THREE.Group(); c.add(mesh(new THREE.CapsuleGeometry(0.011, 0.25, 5, 12), MC, 0, 0.13, 0)); const pa = mesh(new THREE.SphereGeometry(1, 20, 12), MC, 0, -0.02, 0); pa.scale.set(0.034, 0.05, 0.014); c.add(pa); orientarEn(c, V3(0.62, 0.3, 0.42)); c.position.set(0.05, BOL.userData.YS + 0.012, 0.05); BOL.add(sombras(c)); BOL.userData.cuchara = c; }
function orientarEn(o, dir) { o.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().normalize()); }
// ---- el frasco ORÉGANO ----
const FRASCO = new THREE.Group(), TAPA = new THREE.Group(); scene.add(FRASCO); FRASCO.add(TAPA);
{
  const vd = new THREE.MeshStandardMaterial({ color: 0xdfeaf0, roughness: 0.12, transparent: true, opacity: 0.3, depthWrite: false }); const R = 0.078, H = 0.2;
  FRASCO.add(mesh(new THREE.CylinderGeometry(R * 0.93, R * 0.93, H * 0.78, 28), mat(0x77803f, 0.95), 0, H * 0.4, 0)); const v = mesh(new THREE.CylinderGeometry(R, R, H, 28, 1, true), vd, 0, H / 2, 0); v.renderOrder = 4; FRASCO.add(v);
  TAPA.add(mesh(new THREE.CylinderGeometry(R * 1.03, R * 1.03, 0.045, 28), M.navy3, 0, H + 0.02, 0)); TAPA.add(mesh(new THREE.CylinderGeometry(R * 1.05, R * 1.05, 0.012, 28), M.g, 0, H + 0.002, 0));
  const et = lienzo(640, 300, (x, w, h) => { x.fillStyle = "#f4f0e2"; x.fillRect(0, 0, w, h); x.fillStyle = "#3fa60a"; x.fillRect(0, 0, w, 16); x.fillRect(0, h - 16, w, 16); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ORÉGANO", 900, 150, w - 50); x.fillText("ORÉGANO", w / 2, h / 2 + 8); });
  const A = 2.5, e = mesh(new THREE.CylinderGeometry(R * 1.012, R * 1.012, 0.096, 32, 1, true, -A / 2, A), new THREE.MeshStandardMaterial({ map: et, roughness: 0.8 }), 0, H * 0.46, 0); FRASCO.add(e); sombras(FRASCO); v.castShadow = false;
  FRASCO.scale.setScalar(1.12);
}
// ---- la balanza: base chata debajo del bol y el visor inclinado adelante ----
const BAL = new THREE.Group(), BALH = 0.05; scene.add(BAL); const VIST = lienzo(760, 330, () => {});
{
  BAL.add(caja(0.46, 0.03, 0.4, M.navy3, 0, 0.018, 0, 0.014)); BAL.add(mesh(new THREE.CylinderGeometry(0.19, 0.2, 0.018, 48), M.metal, 0, 0.041, 0));
  const V = new THREE.Group(); V.position.set(0, 0.085, 0.285); V.rotation.x = -0.42; BAL.add(V); V.add(caja(0.43, 0.2, 0.05, M.navy, 0, 0, 0, 0.026)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.39, 0.165), new THREE.MeshBasicMaterial({ map: VIST, toneMapped: false })); p.position.set(0, 0, 0.0262); V.add(p); V.add(caja(0.2, 0.05, 0.14, M.navy, 0, -0.05, -0.08, 0.02)); BAL.userData.visor = V; sombras(BAL);
}
let visTxt = "";
function dibujarVis(num) {
  if (visTxt === num) return; visTxt = num; const x = VIST.userData.x, w = 760, h = 330; x.fillStyle = "#0c2412"; x.fillRect(0, 0, w, h); x.strokeStyle = "#1d4a22"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
  x.fillStyle = "#8dff4a"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(800, 270); const a = x.measureText(num).width; x.font = F(800, 200); const b = x.measureText("g").width, X = (w - a - b - 40) / 2; x.font = F(800, 270); x.fillText(num, X, h / 2 + 14); x.font = F(800, 200); x.fillText("g", X + a + 40, h / 2 + 26); VIST.needsUpdate = true;
}
// ---- las escamas de orégano: nacen debajo del puño y caen al centro del bol ----
const ESC_O = []; { const ms = [mat(0x6d7a34, 0.9), mat(0x8a9446, 0.9), mat(0x55632a, 0.9)]; semilla = 71; for (let i = 0; i < 160; i++) { const m = mesh(new THREE.BoxGeometry(0.016, 0.004, 0.011), ms[i % 3]); m.userData = { d: i / 160, dx: az() - 0.5, dz: az() - 0.5, r: az() * 6, w: 4 + az() * 9, q: az() }; m.receiveShadow = false; scene.add(m); ESC_O.push(m); } }
function ponerEscamas(t, a, b, mano, y1) { for (const m of ESC_O) { const d = m.userData, t0 = a + d.d * (b - a), u = t - t0; m.visible = u >= 0 && mano !== null; if (!m.visible) continue; const y = mano.y - 0.5 * 5.2 * u * u - 0.25 * u, caido = y <= y1, uu = caido ? 1 : (mano.y - y) / (mano.y - y1), esp = lerp(0.03, 0.15, uu * uu); m.position.set(mano.x + d.dx * esp + (BOLX - mano.x) * 0.4 * uu, caido ? y1 : y, mano.z + d.dz * esp + 0.05 * uu); const g = caido ? Math.sqrt(2 * (mano.y - y1) / 5.2) : u; m.rotation.set(caido ? 0.1 : d.r + d.w * g, d.r, caido ? 0.1 : d.w * g * 0.7); } }
