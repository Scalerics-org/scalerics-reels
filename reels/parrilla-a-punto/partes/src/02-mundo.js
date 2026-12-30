// =====================================================================================================
// LA MESA: Susana a la izquierda, Walter a la derecha; la punta de cámara, libre. Detrás, el pasillo por donde cruza Fabián.
// =====================================================================================================
const TW = 0.76, TH = 0.74, TZ0 = 0.72, TZ1 = 2.42, SX = 0.615;
const ASI = { susana: { x: -SX, z: 1.2, g: Math.PI / 2 }, walter: { x: SX, z: 1.24, g: -Math.PI / 2 } };
const MANTEL5 = MANTEL, FALDA = mat(0x24385c, 0.9);
const MESA5 = new THREE.Group(); scene.add(MESA5);
const SILLAS5 = {};
{
  const L = TZ1 - TZ0, zc = (TZ0 + TZ1) / 2, g = new THREE.Group(); MESA5.add(g);
  g.add(caja(TW, 0.045, L, MADERA, 0, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, sx * (TW / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  g.add(mesh(new THREE.BoxGeometry(TW + 0.03, 0.012, L + 0.03), MANTEL5, 0, TH + 0.006, zc));
  for (const s of [-1, 1]) { g.add(caja(0.008, 0.2, L + 0.03, FALDA, s * (TW / 2 + 0.015), TH - 0.095, zc, 0.003)); g.add(caja(TW + 0.03, 0.2, 0.008, FALDA, 0, TH - 0.095, s > 0 ? TZ1 + 0.015 : TZ0 - 0.015, 0.003)); }
  g.add(caja((TW + 0.03) * 0.16, 0.27, 0.01, M.cr, 0, TH - 0.128, TZ1 + 0.018, 0.003));
  sombras(g); fusionar(g);
  for (const [k, a] of Object.entries(ASI)) { const s = crearSilla(); s.position.set(a.x + Math.sign(a.x) * 0.17, 0, a.z); s.rotation.y = a.g; sombras(s); fusionar(s); MESA5.add(s); SILLAS5[k] = s; }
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

// ---- los celulares y el atril ----
const minT = (dib) => lienzo(500, 980, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.textAlign = "center"; x.textBaseline = "middle"; dib(x, w, h); });
const cabM = (x, w, a) => { x.fillStyle = "#efeee5"; ajustar(x, a, 900, 84, w - 60); x.fillText(a, w / 2, 80); };
const CEL_R = crearCelular(minT(() => {}), 0x23262c, 0.09, 0.176); CEL_R.scale.setScalar(1.7); scene.add(CEL_R);
{ CEL_R.children[0].material = mat(0x4a5568, 0.45); CEL_R.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; CEL_R.add(l); } }
const ATRIL = new THREE.Group(); scene.add(ATRIL); const ATR = { x: 0.3, y: MOS.alto + 0.003, z: MOS.z + 0.08 };
{ ATRIL.add(caja(0.2, 0.05, 0.1, MADERA, 0, 0.025, -0.03, 0.01)); ATRIL.add(caja(0.2, 0.03, 0.02, MADERA, 0, 0.055, 0.028, 0.006)); ATRIL.position.set(ATR.x, ATR.y, ATR.z); ATRIL.rotation.y = -0.05; sombras(ATRIL); }
// ---- lo que hay sobre la mesa: dos vasos. Los platos, los cortes y los cubiertos se ubican en cada cuadro (06-render) ----
const SERVIDA = new THREE.Group(); scene.add(SERVIDA);
{ for (const [x, z, a] of [[-0.24, 0.84, 0.5], [0.24, 0.85, 0.45]]) { const v = crearVaso(a); v.scale.setScalar(1.35); v.position.set(x, TY, z); SERVIDA.add(v); }
  sombras(SERVIDA); SERVIDA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; }); }
function crearPlato(R = 0.2) { const g = new THREE.Group(), B = mat(0xf6f4ec, 0.35); const pf = [[0, 0], [R * 0.62, 0], [R * 0.7, 0.004], [R, 0.022], [R, 0.027], [R * 0.7, 0.012], [0, 0.01]].map(([r, y]) => new THREE.Vector2(r, y)); const m = mesh(new THREE.LatheGeometry(pf, 40), B); m.material.side = THREE.DoubleSide; g.add(m); const ar = mesh(new THREE.TorusGeometry(R * 0.93, 0.0035, 6, 40), M.navy3, 0, 0.026, 0); ar.rotation.x = Math.PI / 2; g.add(ar); return sombras(g); }
// una mesa llena atrás, entre la parrilla y la 5: el salón de sábado se ve en los generales y detrás de Walter
const ATRAS = new THREE.Group(); scene.add(ATRAS);
{
  const X = -1.75, Z = -0.75, g = new THREE.Group(); ATRAS.add(g); g.position.set(X, 0, Z);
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
// la carne sobre las brasas
{
  const y = 0.012, G = new THREE.Group(); PARR.add(G);   // (r1) chorizos y morcillas atrás y a los costados; el medio de adelante queda libre para los entrecots
  for (let i = 0; i < 9; i++) { const c = crearEmbutido(0.2, 0.03, i % 4 === 3 ? MORCILLA : CHORIZO, 0.03 * (i % 2 ? 1 : -1), i % 4 === 3 ? false : "chorizo"); c.position.set(-0.6 + i * 0.15, y, -0.2); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.1 : -0.08); G.add(c); }
  for (let i = 0; i < 3; i++) { const c = crearEmbutido(0.2, 0.03, CHORIZO, 0.03 * (i % 2 ? 1 : -1), "chorizo"); c.position.set(0.32 + i * 0.13, y, 0.13); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.1 : -0.08); G.add(c); }
  sombras(G); PARR.remove(CARNE_LL, CARNE_POCA);
}
BRASERO.visible = false;   // (r1) la parrilla entera es reja y brasas: sin el cesto de leña
// (r1) lo que llena la punta de la mesa: la panera, el chimichurri con su cucharita y una copa de tinto (genéricos)
const PRIMER = new THREE.Group(); scene.add(PRIMER);
{
  const mimbre = mat(0xb98a4e, 0.8), mimbre2 = mat(0x9a6e3a, 0.85), pan = mat(0xd9a45a, 0.75), miga = mat(0xf3e3bd, 0.9), p = new THREE.Group(); PRIMER.add(p); p.position.set(0.17, TY, 2.12); p.rotation.y = -0.25;
  const cu = mesh(new THREE.CylinderGeometry(0.15, 0.115, 0.08, 28, 1, true), mimbre, 0, 0.04, 0); cu.material.side = THREE.DoubleSide; cu.scale.set(1.15, 1, 0.8); p.add(cu); const fo = mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.01, 24), mimbre2, 0, 0.006, 0); fo.scale.set(1.15, 1, 0.8); p.add(fo);
  for (const y of [0.012, 0.042, 0.078]) { const a = mesh(new THREE.TorusGeometry(0.117 + y * 0.43, 0.009, 8, 32), y === 0.042 ? mimbre2 : mimbre, 0, y, 0); a.rotation.x = Math.PI / 2; a.scale.set(1.15, 0.8, 1); p.add(a); }
  for (const [x, z, r, t] of [[-0.085, 0.0, 0.3, 0.5], [-0.03, 0.012, 0.15, 0.3], [0.03, -0.005, -0.1, 0.1], [0.088, 0.01, -0.3, -0.25]]) { const g = new THREE.Group(); const c = mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.034, 24), pan); c.rotation.x = Math.PI / 2; g.add(c); for (const s of [-1, 1]) { const m = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.002, 24), miga, 0, 0, s * 0.0175); m.rotation.x = Math.PI / 2; g.add(m); } g.scale.set(1, 1.15, 1); g.position.set(x, 0.088, z); g.rotation.set(-0.35, r, t, "YXZ"); p.add(g); }
  const q = new THREE.Group(); PRIMER.add(q); q.position.set(-0.2, TY, 2.13); const salsa = lienzo(256, 256, (x, w) => { x.fillStyle = "#5f7a22"; x.fillRect(0, 0, w, w); semilla = 19; for (let i = 0; i < 420; i++) { x.fillStyle = ["#2f5a16", "#86a83a", "#3f6f1e", "#c9b45a", "#a8452c"][i % 21 === 0 ? 4 : i % 4]; x.save(); x.translate(az() * w, az() * w); x.rotate(az() * 3); x.fillRect(-6, -3, 6 + az() * 9, 4 + az() * 4); x.restore(); } });
  const bo = [[0, 0], [0.045, 0], [0.075, 0.03], [0.082, 0.062], [0.076, 0.062], [0.068, 0.034], [0, 0.02]].map(([r, y]) => new THREE.Vector2(r, y)); const bm = mesh(new THREE.LatheGeometry(bo, 32), mat(0xf6f4ec, 0.35)); bm.material.side = THREE.DoubleSide; q.add(bm); const sa = mesh(new THREE.CircleGeometry(0.074, 32), new THREE.MeshStandardMaterial({ map: salsa, roughness: 0.35 }), 0, 0.048, 0); sa.rotation.x = -Math.PI / 2; q.add(sa);
  const cc = caja(0.012, 0.13, 0.006, mat(0xd4d8de, 0.28, { metalness: 0.45 }), 0.05, 0.095, -0.01, 0.003); cc.rotation.z = -0.75; q.add(cc);
  sombras(PRIMER);
}
fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]); fusionar(PARR);
// ---- la mano de Raúl que toca [Aprobar] (taller-la-traje-yo) ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
