// =====================================================================================================
// LA MESA: Susana a la izquierda, Walter a la derecha; la punta de cámara, libre. Detrás, el pasillo por donde cruza Fabián.
// =====================================================================================================
const TW = 0.76, TH = 0.74, TZ0 = 0.72, TZ1 = 1.78, SX = 0.6;
const ASI = { susana: { x: -SX, z: 1.2, g: Math.PI / 2 }, walter: { x: SX, z: 1.24, g: -Math.PI / 2 } };
const MANTEL5 = MANTEL, FALDA = mat(0xf3f1ea, 0.9);
const MESA5 = new THREE.Group(); scene.add(MESA5);
const SILLAS5 = {};
{
  const L = TZ1 - TZ0, zc = (TZ0 + TZ1) / 2, g = new THREE.Group(); MESA5.add(g);
  g.add(caja(TW, 0.045, L, MADERA, 0, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, sx * (TW / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  g.add(mesh(new THREE.BoxGeometry(TW + 0.03, 0.012, L + 0.03), MANTEL5, 0, TH + 0.006, zc));
  for (const s of [-1, 1]) { g.add(caja(0.008, 0.2, L + 0.03, FALDA, s * (TW / 2 + 0.015), TH - 0.095, zc, 0.003)); g.add(caja(TW + 0.03, 0.2, 0.008, FALDA, 0, TH - 0.095, s > 0 ? TZ1 + 0.015 : TZ0 - 0.015, 0.003)); }
  g.add(caja((TW + 0.03) * 0.32, 0.27, 0.01, M.navy3, 0, TH - 0.128, TZ1 + 0.018, 0.003));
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

// =====================================================================================================
// LA HELADERA (navy, puertas lisas) y LOS PAPELES. Los papeles viven en una tira desplegada: s = metros desde el borde izquierdo del
// frente (0..HEL.w = el frente; de ahí en más, el costado derecho). La flecha se dibuja en coordenadas de la tira en cada papel: por
// eso sigue de uno a otro y dobla la esquina sola, y nunca queda sobre la chapa.
// =====================================================================================================
const HEL = { x0: 0.84, w: 0.76, z: -2.2, d: 0.74, h: 1.78 }; HEL.x1 = HEL.x0 + HEL.w;
const HELADERA = new THREE.Group(); scene.add(HELADERA);
{
  const cx = HEL.x0 + HEL.w / 2, cz = HEL.z - HEL.d / 2, NVH = mat(0x24385c, 0.42), NVD = mat(0x1a2a47, 0.5);
  HELADERA.add(caja(HEL.w, HEL.h - 0.07, HEL.d, NVH, cx, 0.07 + (HEL.h - 0.07) / 2, cz, 0.006));
  HELADERA.add(caja(HEL.w - 0.06, 0.08, HEL.d - 0.06, M.navy, cx, 0.04, cz, 0.004));
  HELADERA.add(caja(HEL.w - 0.004, 0.012, 0.004, NVD, cx, 0.86, HEL.z + 0.001, 0.001));               // la junta de las dos puertas
  for (const y of [0.62, 1.62]) HELADERA.add(caja(0.026, y > 1 ? 0.16 : 0.3, 0.03, ACERO, HEL.x0 + 0.035, y, HEL.z + 0.02, 0.008));
  const im = mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.014, 24), M.g, HEL.x0 + 0.21, 1.56, HEL.z + 0.008); im.rotation.x = Math.PI / 2; HELADERA.add(im);   // el imán: queda en la parte 2
  sombras(HELADERA);
}
const enTira = (s, y, off = 0) => (s <= HEL.w ? V3(HEL.x0 + s, y, HEL.z + off) : V3(HEL.x1 + off, y, HEL.z - (s - HEL.w)));
const PPM = 2600, ROJO_F = "#c7655b";
const FL_P = [[0.334, 1.13], [0.36, 1.138], [0.4, 1.175], [0.45, 1.215], [0.5, 1.2], [0.545, 1.158], [0.61, 1.15], [0.68, 1.16], [0.75, 1.158], [0.83, 1.15], [0.905, 1.16], [0.962, 1.185]];
const FL = (() => { const c = new THREE.CatmullRomCurve3(FL_P.map(([a, b]) => V3(a, b, 0)), false, "centripetal"); return c.getSpacedPoints(240).map((p) => [p.x, p.y]); })();
const flPunta = (u) => FL[Math.round(cl(u) * 240)];
function dibFlecha(x, u) { // en metros de la tira (el contexto ya está transformado)
  if (u <= 0) return; const n = Math.max(2, Math.round(u * 240)); x.strokeStyle = ROJO_F; x.fillStyle = ROJO_F; x.lineWidth = 0.0135; x.lineCap = "round"; x.lineJoin = "round";
  x.beginPath(); FL.slice(0, n + 1).forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
  const [px, py] = FL[n], [qx, qy] = FL[Math.max(0, n - 10)], an = Math.atan2(py - qy, px - qx), L = 0.034;
  x.beginPath(); x.moveTo(px + Math.cos(an) * L * 0.5, py + Math.sin(an) * L * 0.5); for (const d of [2.45, -2.45]) x.lineTo(px + Math.cos(an + d) * L, py + Math.sin(an + d) * L); x.closePath(); x.fill(); x.stroke();
}
const PAPELES = new THREE.Group(); scene.add(PAPELES);
const HOJAS = [];
const CINTA = new THREE.MeshStandardMaterial({ color: 0xe6ddb4, roughness: 0.4, transparent: true, opacity: 0.85 });
function crearPapel(s, y, w, h, rot, off, fondo, cintas = [], ticket = false) { // s, y: el centro; fondo(x, W, H) dibuja en px
  const W = Math.round(w * PPM), H = Math.round(h * PPM), tex = lienzo(W, H, () => {}), g = new THREE.Group();
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: s > HEL.w ? 0.5 : 0.3, color: s > HEL.w ? 0xbfc4cc : 0xcfd2d6, roughness: 0.95, alphaTest: ticket ? 0.5 : 0 })); p.castShadow = p.receiveShadow = false; g.add(p);
  const som = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.006, h + 0.006), new THREE.MeshBasicMaterial({ color: 0x0b1220, transparent: true, opacity: 0.55 })); som.position.set(0.004, -0.006, -0.0012); som.visible = !ticket; g.add(som);
  for (const [cx, cy, cr] of cintas) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.022), CINTA); c.position.set(cx * w, cy * h, 0.0008); c.rotation.z = cr; g.add(c); }
  g.position.copy(enTira(s, y, off)); g.rotation.order = "YXZ"; g.rotation.y = s > HEL.w ? Math.PI / 2 : 0; g.rotation.z = rot; PAPELES.add(g);
  const P = { s, y, w, h, rot, W, H, tex, fondo, dib(u, extra) { const x = tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); fondo(x, W, H, extra); x.save(); if (ticket) x.globalCompositeOperation = "source-atop"; x.translate(W / 2, H / 2); x.rotate(rot); x.scale(PPM, -PPM); x.translate(-s, -y); dibFlecha(x, u); x.restore(); tex.needsUpdate = true; } };
  HOJAS.push(P); return P;
}
const tachon = (x, X0, X1, y, u, k = 0) => { if (u <= 0) return; x.strokeStyle = ROJO_F; x.lineWidth = 24; x.lineCap = "round"; x.beginPath(); const N = 40; for (let i = 0; i <= N * u; i++) { const f = i / N, px = lerp(X0, X1, f), py = y + 14 - 30 * f + 8 * Math.sin(f * 9 + k * 2); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); };
const mano_ = (x, txt, X, Y, px, ancho, tinta = "#16243d") => { x.font = CAV(px); { const w = x.measureText(txt).width; if (w > ancho) { px *= ancho / w; x.font = CAV(px); } } x.textAlign = "left"; x.textBaseline = "alphabetic"; x.fillStyle = tinta; x.strokeStyle = tinta; x.lineWidth = px * 0.055; x.lineJoin = "round"; x.strokeText(txt, X, Y); x.fillText(txt, X, Y); };
// la hoja de turnos: 832 x 1144 px
crearPapel(0.2, 1.26, 0.32, 0.44, 0, 0.004, (x, W, H, ta = 0) => {
  x.fillStyle = "#f6f1de"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 214); x.fillStyle = "#5ce611"; x.fillRect(0, 214, W, 14);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(900, 124); x.fillText("SÁBADO", W / 2, 88); x.fillStyle = "#5ce611"; x.font = F(900, 78); x.fillText("MOZOS", W / 2, 174);
  x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = F(800, 118); x.fillText("1. FABIÁN", 56, 350); x.fillText("2. GASTÓN", 56, 540); x.fillStyle = "rgba(22,36,61,0.25)"; for (const y of [440, 640]) x.fillRect(50, y, W - 100, 5);
  tachon(x, 40, 770, 540, 1, 1);
  // de GASTÓN a LUCHO
  x.strokeStyle = ROJO_F; x.fillStyle = ROJO_F; x.lineWidth = 22; x.lineCap = "round"; x.beginPath(); x.moveTo(110, 640); x.quadraticCurveTo(70, 820, 190, 885); x.stroke(); x.beginPath(); x.moveTo(236, 905); x.lineTo(160, 925); x.lineTo(196, 838); x.closePath(); x.fill();
  mano_(x, "LUCHO", 262, 962, 262, 470); tachon(x, 246, 760, 900, ta, 2);
  x.fillStyle = "rgba(22,36,61,0.25)"; x.fillRect(50, 1050, W - 100, 5);
}, [[-0.5, 0.47, 0.75], [0.5, 0.47, -0.75]]);
// la servilleta: blanca, con el borde en relieve
crearPapel(0.452, 1.19, 0.2, 0.2, 0.09, 0.0062, (x, W, H) => { x.fillStyle = "#fbfaf5"; x.fillRect(0, 0, W, H); x.strokeStyle = "#dcd8c8"; x.lineWidth = 7; x.strokeRect(24, 24, W - 48, H - 48); x.lineWidth = 3; x.strokeRect(38, 38, W - 76, H - 76); x.strokeStyle = "rgba(150,110,70,0.35)"; x.lineWidth = 10; x.beginPath(); x.arc(W * 0.7, H * 0.76, 62, 0, 7); x.stroke(); }, [[-0.1, 0.5, 0.06]]);
// el ticket: acostado, dobla la esquina (dos planos a 90°)
const TK = { a: 0.53, b: 0.935, y: 1.155, h: 0.105 };
const ticket = (s0, izq, der) => (x, W, H) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.save(); x.translate(-(s0 - TK.a) * PPM, 0); x.fillStyle = "rgba(22,36,61,0.42)";
  for (let i = 0, X = 34; X < (TK.b - TK.a) * PPM - 40; i++, X += 40) { const l = [150, 96, 178, 120, 60, 164][i % 6]; x.fillRect(X, 26, 12, l); if (i % 2) x.fillRect(X, H - 70, 12, 46); } x.restore();
  x.save(); x.globalCompositeOperation = "destination-out"; const z = 13; for (let y = 0; y < H; y += 26) { x.beginPath(); if (izq) { x.moveTo(0, y); x.lineTo(z, y + 13); x.lineTo(0, y + 26); } if (der) { x.moveTo(W, y); x.lineTo(W - z, y + 13); x.lineTo(W, y + 26); } x.fill(); } x.restore();
};
{ const o = 0.0082, m1 = HEL.w + o, w1 = m1 - TK.a, m0 = HEL.w - o, w2 = TK.b - m0;
  crearPapel(TK.a + w1 / 2, TK.y, w1, TK.h, 0, o, ticket(TK.a, true, false), [[-0.2, 0.5, 0.04]], true);
  crearPapel(m0 + w2 / 2 + 1e-6, TK.y, w2, TK.h, 0, o, ticket(m0, false, true), [], true); }
// el papelito del costado: RAÚL
crearPapel(1.075, 1.2, 0.33, 0.215, -0.05, 0.0062, (x, W, H) => { x.fillStyle = "#f6f1de"; x.fillRect(0, 0, W, H); x.fillStyle = "rgba(22,36,61,0.14)"; for (let y = 90; y < H; y += 92) x.fillRect(0, y, W, 4); mano_(x, "RAÚL", 280, 400, 330, 500); x.strokeStyle = ROJO_F; x.lineWidth = 20; x.lineCap = "round"; x.beginPath(); x.moveTo(280, 470); x.quadraticCurveTo(500, 446, 790, 462); x.stroke(); }, [[0, 0.49, 0.05]]);
let CLV_P = ""; const estadoPapeles = (ta, u) => { const k = ta.toFixed(3) + u.toFixed(4); if (k !== CLV_P) { CLV_P = k; HOJAS.forEach((h, i) => h.dib(u, i ? 0 : ta)); } };
// ================= LA BANDEJA (por-que-el-mozo) cargada =================
const BANDEJA = new THREE.Group(); scene.add(BANDEJA); const ENC = new THREE.Group(); BANDEJA.add(ENC);
{
  BANDEJA.add(mesh(new THREE.CylinderGeometry(0.23, 0.225, 0.018, 40), M.navy2, 0, 0, 0)); const aro = mesh(new THREE.TorusGeometry(0.228, 0.012, 8, 40), M.g, 0, 0.012, 0); aro.rotation.x = Math.PI / 2; BANDEJA.add(aro);
  for (const [k, x, z, s] of [[0, -0.09, 0.05, 0.95], [1, 0.1, -0.04, 0.9]]) { const p = crearPlatoComida(k); p.scale.setScalar(s); p.position.set(x, 0.012 + k * 0.004, z); ENC.add(p); }
  for (const [x, z] of [[0.12, 0.12], [-0.03, -0.14]]) { const v = crearVaso(0.7); v.scale.setScalar(1.25); v.position.set(x, 0.01, z); ENC.add(v); }
  sombras(BANDEJA); BANDEJA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; });
}
// ---- la libreta y la birome ----
const LIBRETA = new THREE.Group(); scene.add(LIBRETA);
{ LIBRETA.add(caja(0.15, 0.2, 0.014, M.gd, 0, 0, 0, 0.008)); LIBRETA.add(caja(0.138, 0.184, 0.006, M.blanco, 0, -0.003, 0.009, 0.004)); for (let i = 0; i < 6; i++) { const a = mesh(new THREE.TorusGeometry(0.009, 0.0022, 6, 14), ACERO, -0.055 + i * 0.022, 0.1, 0.004); a.rotation.y = Math.PI / 2; LIBRETA.add(a); } sombras(LIBRETA); }

// ---- la copa que repasa Fabián y el repasador ----
const COPA_F = crearCopa(); COPA_F.scale.setScalar(1.5); scene.add(COPA_F); const TRAPO = new THREE.Group(); scene.add(TRAPO);
{ // (r1) el repasador verde cuelga del puño; la copa, más opaca, para que se lean las dos cosas
  const m = mat(0x4a8a2a, 0.95), cr = mat(0xefeee5, 0.95); TRAPO.add(caja(0.15, 0.09, 0.07, m, 0, 0, 0, 0.03)); TRAPO.add(caja(0.13, 0.17, 0.03, m, -0.01, -0.1, 0.012, 0.012)); TRAPO.add(caja(0.132, 0.014, 0.034, cr, -0.01, -0.15, 0.012, 0.004)); sombras(TRAPO);
  COPA_F.children[0].material = new THREE.MeshStandardMaterial({ color: 0xe8f4fb, roughness: 0.12, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.DoubleSide }); COPA_F.scale.setScalar(1.75); }
// ---- los celulares y el atril ----
const minT = (dib) => lienzo(500, 980, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.textAlign = "center"; x.textBaseline = "middle"; dib(x, w, h); });
const cabM = (x, w, a) => { x.fillStyle = "#efeee5"; ajustar(x, a, 900, 84, w - 60); x.fillText(a, w / 2, 80); };
const llamadaT = (nom) => minT((x, w) => { cabM(x, w, "Altavoz"); x.fillStyle = "#16243d"; ajustar(x, nom, 900, 116, w - 50); x.fillText(nom, w / 2, 300); x.strokeStyle = "#3fa60a"; x.lineWidth = 26; x.lineCap = "round"; x.fillStyle = "#3fa60a"; x.beginPath(); x.moveTo(110, 500); x.lineTo(170, 500); x.lineTo(240, 430); x.lineTo(240, 650); x.lineTo(170, 580); x.lineTo(110, 580); x.closePath(); x.fill(); for (const r of [70, 130]) { x.beginPath(); x.arc(255, 540, r, -0.8, 0.8); x.stroke(); } x.fillStyle = "#c7655b"; rr(x, 120, 780, w - 240, 120, 60); });
const PANT = {
  llamada: llamadaT("GASTÓN"), llamadaL: llamadaT("LUCHO"),
  uno: minT((x, w) => { cabM(x, w, "Sábado"); x.fillStyle = "#16243d"; x.font = F(900, 64); x.fillText("Confirmados", w / 2, 250); x.font = F(900, 150); x.fillText("1 de 2", w / 2, 400); x.fillStyle = "#c7655b"; rr(x, 30, 540, w - 60, 200, 40); x.fillStyle = "#ffffff"; x.font = F(900, 62); x.fillText("Falta", w / 2, 598); x.fillText("confirmar 1", w / 2, 684); }),
  falta: minT((x, w) => { cabM(x, w, "Sábado"); x.fillStyle = "#16243d"; x.font = F(900, 88); x.fillText("Falta tu", w / 2, 290); ajustar(x, "aprobación", 900, 88, w - 40); x.fillText("aprobación", w / 2, 396); x.fillStyle = "#5ce611"; rr(x, 30, 560, w - 60, 220, 60); x.fillStyle = "#0b1220"; ajustar(x, "Aprobar", 900, 108, w - 90); x.fillText("Aprobar", w / 2, 674); }),
  martes: minT((x, w) => { cabM(x, w, "Martes"); x.fillStyle = "#c7655b"; rr(x, 26, 210, w - 52, 400, 44); x.fillStyle = "#ffffff"; ["Falta que", "Fabián", "acepte"].forEach((l, i) => { ajustar(x, l, 900, i === 1 ? 112 : 88, w - 90); x.fillText(l, w / 2, 288 + i * 124); }); }),
};
const CEL_R = crearCelular(PANT.llamada, 0x23262c, 0.09, 0.176); CEL_R.scale.setScalar(1.7); scene.add(CEL_R);
{ CEL_R.children[0].material = mat(0x4a5568, 0.45); CEL_R.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; CEL_R.add(l); } }
const pantR = (k) => { if (CEL_R.userData.pantalla.material.map !== PANT[k]) { CEL_R.userData.pantalla.material.map = PANT[k]; CEL_R.userData.pantalla.material.needsUpdate = true; } };
const ATRIL = new THREE.Group(); scene.add(ATRIL); const ATR = { x: -0.12, y: MOS.alto + 0.003, z: MOS.z + 0.08 };
{ ATRIL.add(caja(0.2, 0.05, 0.1, MADERA, 0, 0.025, -0.03, 0.01)); ATRIL.add(caja(0.2, 0.03, 0.02, MADERA, 0, 0.055, 0.028, 0.006)); ATRIL.position.set(ATR.x, ATR.y, ATR.z); ATRIL.rotation.y = -0.05; sombras(ATRIL); }
// ---- lo que hay sobre la mesa: panera, vasos y cubiertos, todavía sin comida ----
const SERVIDA = new THREE.Group(); scene.add(SERVIDA);
{
  for (const [x, z, a] of [[-0.2, 0.9, 0.5], [0.2, 0.92, 0.45]]) { const v = crearVaso(a); v.scale.setScalar(1.35); v.position.set(x, TY, z); SERVIDA.add(v); }
  for (const [x, z, r] of [[-0.25, 1.18, Math.PI / 2], [0.25, 1.22, -Math.PI / 2]]) { const p = new THREE.Group(); p.add(mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.014, 28), LOZA, 0, 0.007, 0)); p.add(mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.003, 28), mat(0xe2dfd2, 0.5), 0, 0.0145, 0)); const ar = mesh(new THREE.TorusGeometry(0.106, 0.006, 6, 32), M.navy3, 0, 0.0145, 0); ar.rotation.x = Math.PI / 2; p.add(ar); p.scale.setScalar(1.0); p.position.set(x, TY, z); SERVIDA.add(p); }
  sombras(SERVIDA); SERVIDA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; }); fusionar(SERVIDA);
}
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
  const y = 0.012, G = new THREE.Group(); PARR.add(G);
  for (let i = 0; i < 4; i++) { const t = crearTira(0.52); t.position.set(0.2 + (i % 2) * 0.03, y, -0.25 + i * 0.16); G.add(t); }
  for (let i = 0; i < 6; i++) { const c = crearEmbutido(0.2, 0.028, CHORIZO, 0.03 * (i % 2 ? 1 : -1), "chorizo"); c.position.set(-0.62 + i * 0.1, y, -0.05); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.08 : -0.08); G.add(c); }
  sombras(G); PARR.remove(CARNE_LL, CARNE_POCA);
}
const TIRA_P = crearTira(0.24, 0.11); sombras(TIRA_P); scene.add(TIRA_P);   // (r1) la tira que Raúl levanta con la pinza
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
