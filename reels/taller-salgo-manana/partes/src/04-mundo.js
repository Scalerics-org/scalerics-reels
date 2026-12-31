// =====================================================================================================
// EL TALLER: pared celeste grisácea lisa (sin sombras: en P5a esa pared ES el cielo), zócalo navy, piso crema.
// El auto de Walter siempre en el mismo lugar: la cola (o la trompa, el sábado) en z = 0, x = 0, entre las columnas del elevador, en el PISO.
// La playa va a la derecha (x 0,9 a 2,4 · z 2 a 3,4). La cámara siempre mira hacia -z.
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.3, KC = 1.18, S_G = 1.22, ZF = -4.4, HW = 9, CEL_C = 0xa9c3d6;
const PORTON = { x0: -3.6, x1: -1.32, alto: 3.0 }, PCX = (PORTON.x0 + PORTON.x1) / 2;
const COL = [-1.42, 1.42], LZ = -1.9, ZC = -1.525 * S_AUTO - 0.02;
const SET = new THREE.Group(); scene.add(SET);
const PARED = new THREE.MeshBasicMaterial({ color: CEL_C, toneMapped: false }), PISO = mat(0xece7d8, 0.9);
{
  const add = (o, s = false) => { o.castShadow = s; SET.add(o); return o; };
  add(mesh(new THREE.PlaneGeometry(24, 20), PISO, 2, 0, 5)).rotation.x = -Math.PI / 2;
  const tramo = (x0, x1, y0, y1) => add(mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.2), PARED, (x0 + x1) / 2, (y0 + y1) / 2, ZF));
  tramo(-9, PORTON.x0, 0, HW); tramo(PORTON.x1, 14, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const [a, b] of [[-9, PORTON.x0 - 0.12], [PORTON.x1 + 0.12, 14]]) { add(caja(b - a, 0.5, 0.05, M.navy2, (a + b) / 2, 0.25, ZF + 0.12, 0.01)); add(caja(b - a, 0.04, 0.06, M.cr, (a + b) / 2, 0.51, ZF + 0.12, 0.005)); }
  for (const x of [PORTON.x0 - 0.05, PORTON.x1 + 0.05]) add(caja(0.16, PORTON.alto + 0.1, 0.3, M.cr, x, (PORTON.alto + 0.1) / 2, ZF + 0.06, 0.02));
  add(caja(PORTON.x1 - PORTON.x0 + 0.28, 0.18, 0.3, M.cr, PCX, PORTON.alto + 0.05, ZF + 0.06, 0.02));
  { const r = add(mesh(new THREE.CylinderGeometry(0.2, 0.2, PORTON.x1 - PORTON.x0 + 0.1, 28), M.navy3, PCX, PORTON.alto + 0.28, ZF + 0.3)); r.rotation.z = Math.PI / 2; }
  // la calle
  const af = (w, d, x, z, m, y = 0) => { add(mesh(new THREE.PlaneGeometry(w, d), m, x, y, z)).rotation.x = -Math.PI / 2; };
  af(34, 1.2, PCX, ZF - 0.7, M.cr2, 0.02); af(34, 5.4, PCX, ZF - 4.0, M.asfalto, 0.0); af(34, 2.0, PCX, ZF - 7.6, M.cr2, 0.12);
  add(mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ color: 0xdfeaf2, toneMapped: false }), PCX, 10, ZF - 12));
  add(mesh(new THREE.BoxGeometry(34, 3.4, 0.3), mat(0xd9d7c9, 0.9), PCX, 1.7, ZF - 8.7)); add(caja(34, 0.16, 0.5, M.navy3, PCX, 3.45, ZF - 8.6, 0.02));
  for (let i = -3; i <= 3; i++) { const x = PCX + i * 2.6 + 0.6; add(caja(1.1, 1.3, 0.08, M.navy2, x, 2.0, ZF - 8.52, 0.03)); add(caja(0.96, 1.16, 0.06, mat(0x4a658f, 0.3), x, 2.0, ZF - 8.49, 0.02)); }
  // el panel de herramientas (sobre el auto): tablero crema con siluetas navy
  { const g = new THREE.Group(); g.position.set(0.02, 2.55, ZF + 0.14); SET.add(g); g.add(caja(1.9, 1.15, 0.05, M.cr, 0, 0, 0, 0.03));
    for (let i = 0; i < 5; i++) { const x = -0.72 + i * 0.36, L = 0.44 + (i % 3) * 0.12; g.add(caja(0.06, L, 0.03, M.navy3, x, 0.08, 0.05, 0.02)); for (const s of [-1, 1]) g.add(mesh(new THREE.TorusGeometry(0.055, 0.024, 8, 18), M.navy3, x, 0.08 + s * (L / 2 + 0.03), 0.05)); } g.add(caja(1.9, 0.06, 0.16, M.edge, 0, -0.5, 0.08, 0.02)); }
  // lo pintado en el piso: el puesto de trabajo delante del auto
  { const t = lienzo(1024, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 34); x.fillRect(0, h - 34, w, 34); x.font = F(900, 330); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("BOX 1", w / 2, h / 2 + 22); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.9, depthWrite: false, opacity: 0.85 })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.006, 1.72); m.receiveShadow = true; m.renderOrder = 1; SET.add(m); }
  // las cubiertas (al fondo a la derecha)
  { const g = new THREE.Group(); g.position.set(3.0, 0, ZF + 0.55); SET.add(g); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.TorusGeometry(0.3, 0.115, 14, 34).rotateX(Math.PI / 2), M.goma, (i % 2) * 0.03, 0.115 + i * 0.225, 0)); }
}
// ---- el elevador de dos columnas, con los brazos abajo (el auto está en el piso) ----
{
  for (const x of COL) { SET.add(caja(0.26, 4.0, 0.32, M.navy3, x, 2.0, LZ, 0.03)); SET.add(caja(0.42, 0.04, 0.6, M.navy, x, 0.02, LZ, 0.01)); SET.add(caja(0.28, 0.4, 0.4, M.edge, x, 0.36, LZ, 0.02)); SET.add(caja(0.05, 3.1, 0.02, M.cr3, x, 2.1, LZ + 0.165, 0.004)); SET.add(caja(0.28, 0.14, 0.34, M.g, x, 1.35, LZ, 0.02)); }
  SET.add(caja(COL[1] - COL[0] + 0.3, 0.16, 0.26, M.navy3, 0, 4.05, LZ, 0.02));
}
// ---- el auto de Walter ----
const autoW = crearAuto(0xf6f5ef, "SBC 4127", { hatch: true, limpia: true, baul: true, vano: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const UW = autoW.userData; UW.capot.add(caja(1.36, 0.02, 0.98, M.navy2, 0, -0.045, 0.52, 0.01)); for (const x of [-0.42, 0, 0.42]) UW.capot.add(caja(0.06, 0.025, 0.86, M.navy3, x, -0.055, 0.52, 0.01));
const sombraPiso = (w, d, op = 0.6) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ transparent: true, opacity: op, depthWrite: false, map: lienzo(128, 128, (x, a, h) => { x.clearRect(0, 0, a, h); x.filter = "blur(10px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(20, 20, a - 40, h - 40); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.008; s.renderOrder = 2; return s; };
autoW.add(sombraPiso(2.0, 3.7));
const T_ABIERTO = 2.55;   // el portón del baúl abierto (rad)
// trompa: true = el sábado, con la trompa hacia la cámara y el capó abierto
function ponerAuto({ abierto = 1, piso = 0, trompa = false } = {}) {
  autoW.position.set(0, 0, ZC); autoW.rotation.y = trompa ? 0 : Math.PI; UW.porton.rotation.x = T_ABIERTO * abierto; UW.pisoF.rotation.x = 1.12 * piso; UW.capot.rotation.x = trompa ? -1.02 : 0; UW.vano.visible = UW.varilla.visible = trompa; autoW.updateMatrixWorld(true);
}
// ---- los otros dos, en el portón (P3): cargados en el techo ----
const OTROS = new THREE.Group(); scene.add(OTROS);
for (const [x, z, g, c, p] of [[-2.0, ZF - 1.75, 0.1, 0xcbb78c, "SAF 2290"], [-3.15, ZF - 3.6, 0.12, 0x4a658f, "SBA 7310"]]) {
  const a = crearAuto(c, p, { limpia: true }); a.scale.setScalar(1.12); a.position.set(x, 0, z); a.rotation.y = g; OTROS.add(a);
  a.add(caja(0.78, 0.34, 0.5, M.navy2, -0.26, 1.5, -0.05, 0.05)); a.add(caja(0.6, 0.4, 0.46, M.kraft, 0.4, 1.53, -0.08, 0.05)); a.add(caja(1.1, 0.12, 0.5, M.cr, 0.02, 1.74, -0.06, 0.04)); a.add(caja(0.05, 0.62, 0.54, M.red, 0.1, 1.56, -0.06, 0.01));
}
// =====================================================================================================
// LA CARGA: siete piezas, cada una con dos posiciones, `d` (dentro del baúl) y `p` (en el piso). Saltan de una a la otra en arco.
// =====================================================================================================
const LONA = mat(0x16243d, 0.85), LONA_CR = mat(0xefeee5, 0.85);
function manija(w, h, m, r = 0.018) { return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-w / 2, 0, 0), V3(-w / 2 + 0.01, h * 0.8, 0), V3(-w / 4, h, 0), V3(w / 4, h, 0), V3(w / 2 - 0.01, h * 0.8, 0), V3(w / 2, 0, 0)]), 24, r, 8), m); }
function crearValija(w, h, d, m, m2) { const g = new THREE.Group(); g.add(caja(w, h, d, m, 0, h / 2, 0, 0.045)); for (const s of [-1, 1]) g.add(caja(0.055, h + 0.012, d + 0.014, m2, s * w * 0.29, h / 2, 0, 0.012)); g.add(caja(w + 0.006, 0.014, d + 0.006, m2, 0, h * 0.62, 0, 0.004)); const a = manija(0.2, 0.055, m2); a.position.set(0, h / 2 - 0.01, d / 2 + 0.005); a.rotation.x = Math.PI / 2; g.add(a); for (const s of [-1, 1]) g.add(caja(0.05, 0.045, 0.02, M.cr3, s * w * 0.29, h * 0.62, d / 2 + 0.012, 0.006)); return sombras(g); }
function crearHeladera() { const g = new THREE.Group(), w = 0.52, h = 0.36, d = 0.34; g.add(caja(w, h - 0.07, d, M.cr, 0, (h - 0.07) / 2, 0, 0.035)); g.add(caja(w + 0.03, 0.09, d + 0.03, M.navy3, 0, h - 0.045, 0, 0.03)); g.add(caja(0.16, 0.07, 0.012, M.edge, 0, h * 0.42, d / 2 + 0.002, 0.006)); for (const s of [-1, 1]) g.add(caja(0.03, 0.07, 0.08, M.navy3, s * (w / 2 + 0.008), h * 0.6, 0, 0.01)); const a = manija(w * 0.72, 0.075, M.edge, 0.015); a.position.y = h - 0.01; g.add(a); g.userData.alto = h; return sombras(g); }
function crearBolso() { const g = new THREE.Group(), w = 0.54, h = 0.32, d = 0.24, tl = mat(0xe8dcc0, 0.95); g.add(caja(w, h, d, tl, 0, h / 2, 0, 0.07)); for (const y of [0.09, 0.19]) g.add(caja(w + 0.008, 0.045, d + 0.008, M.navy3, 0, y, 0, 0.06)); for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.11, 0.014, 8, 24, Math.PI), M.kraft, 0, h - 0.02, s * (d / 2 - 0.02)); g.add(a); } const to = caja(w - 0.12, 0.1, d - 0.06, M.edge, 0.02, h - 0.005, 0, 0.045); to.rotation.z = 0.08; g.add(to); return sombras(g); }
// la reposera: plegada = una tabla de lona a rayas con su marco (acostada, 0,56 x 0,07 x 0,92, origen abajo en el centro)
function crearPlegada() { const g = new THREE.Group(), w = 0.56, L = 0.92; g.add(caja(w - 0.04, 0.035, L - 0.05, LONA, 0, 0.045, 0, 0.01)); for (const z of [-0.3, -0.1, 0.1, 0.3]) g.add(caja(w - 0.036, 0.04, 0.09, LONA_CR, 0, 0.045, z, 0.006)); for (const s of [-1, 1]) { g.add(caja(0.035, 0.05, L, M.madera, s * (w / 2 - 0.018), 0.04, 0, 0.012)); g.add(caja(w, 0.045, 0.04, M.madera, 0, 0.04, s * (L / 2 - 0.02), 0.012)); g.add(caja(0.028, 0.03, L * 0.8, M.madera, s * (w / 2 - 0.06), 0.014, 0.02, 0.01)); } return sombras(g); }
// abierta: asiento bajo, respaldo reclinado y apoyabrazos. Mira a +z; origen en el piso, debajo de la cadera
const RESP = -0.42;
function crearReposera() {
  const g = new THREE.Group(), w = 0.62, ys = 0.3; g.add(caja(w - 0.05, 0.035, 0.56, LONA, 0, ys, 0.2, 0.01)); for (const z of [0.05, 0.22, 0.39]) g.add(caja(w - 0.046, 0.04, 0.08, LONA_CR, 0, ys, z, 0.006));
  const r = new THREE.Group(); r.position.set(0, ys, -0.08); r.rotation.x = RESP; g.add(r); r.add(caja(w - 0.05, 0.86, 0.035, LONA, 0, 0.43, 0, 0.01)); for (const y of [0.14, 0.34, 0.54, 0.74]) r.add(caja(w - 0.046, 0.09, 0.04, LONA_CR, 0, y, 0, 0.006)); r.add(caja(w, 0.045, 0.05, M.madera, 0, 0.88, 0, 0.015));
  for (const s of [-1, 1]) { r.add(caja(0.035, 0.9, 0.045, M.madera, s * (w / 2 - 0.018), 0.44, 0, 0.012)); g.add(caja(0.035, 0.045, 0.62, M.madera, s * (w / 2 - 0.018), ys - 0.005, 0.2, 0.012)); for (const [z, i] of [[0.44, 0.12], [-0.06, -0.12]]) { const p = caja(0.035, 0.32, 0.04, M.madera, s * (w / 2 - 0.018), 0.15, z, 0.01); p.rotation.x = -i; g.add(p); } g.add(caja(0.06, 0.03, 0.5, M.madera, s * (w / 2 + 0.005), 0.52, 0.12, 0.012)); g.add(caja(0.035, 0.24, 0.035, M.madera, s * (w / 2 + 0.005), 0.4, 0.33, 0.01)); }
  return sombras(g);
}
// la sombrilla: la MISMA cerrada (en el baúl) y abierta. ab = 0 cerrada, 1 abierta. Origen en la punta de abajo del palo; la tela arriba
const TELA = [mat(0x5ce611, 0.75, { side: THREE.DoubleSide }), mat(0xf3f1e6, 0.8, { side: THREE.DoubleSide })];
function crearSombrilla(R = 1.12, alto = 2.12) {
  const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, alto, 14), M.navy3, 0, alto / 2, 0)); g.add(mesh(new THREE.ConeGeometry(0.022, 0.12, 12).rotateX(Math.PI), M.navy, 0, 0.0, 0)); g.add(mesh(new THREE.SphereGeometry(0.036, 16, 12), M.navy, 0, alto + 0.02, 0));
  const c = new THREE.Group(); c.position.y = alto; g.add(c); const H = 0.4;
  for (let i = 0; i < 8; i++) { c.add(mesh(new THREE.ConeGeometry(R, H, 8, 1, true, (i * Math.PI) / 4, Math.PI / 4), TELA[i % 2], 0, -H / 2, 0)); const v = mesh(new THREE.CylinderGeometry(R, R, 0.09, 6, 1, true, (i * Math.PI) / 4, Math.PI / 4), TELA[i % 2], 0, -H - 0.04, 0); c.add(v); }
  const cinta = mesh(new THREE.TorusGeometry(0.093, 0.012, 8, 30).rotateX(Math.PI / 2), M.navy, 0, alto - 0.62, 0); g.add(cinta);
  g.userData.abrir = (ab) => { const k = lerp(0.115, 1, ab), y = lerp(2.35, 1, cl(ab)); c.scale.set(k, y, k); cinta.visible = ab < 0.05; }; g.userData.abrir(0); g.userData.alto = alto; return sombras(g);
}
const CARGA = {
  valN: { o: crearValija(0.66, 0.3, 0.44, M.navy2, M.cr2), d: [-0.33, 0.56, -0.26, 0, 0, 0], p: [-0.74, 0, 1.12, 0, 0.3, 0] },
  hel: { o: crearHeladera(), d: [0.36, 0.56, -0.24, 0, 0, 0], p: [0.5, 0, 1.36, 0, -0.3, 0] },
  valK: { o: crearValija(0.6, 0.29, 0.4, M.kraft, M.navy3), d: [0.34, 0.93, -0.22, 0, -0.03, 0.0], p: [-0.76, 0.354, 1.12, 0, 0.08, 0] },
  bol: { o: crearBolso(), d: [-0.34, 0.865, -0.18, 0, 0.05, 0.0], p: [0.88, 0, 1.0, 0, -0.25, 0] },
  rep1: { o: crearPlegada(), d: [-0.22, 1.22, -0.1, 0.16, 0.06, 0.02], p: [-0.32, 0, 1.72, 0, 0.14, 0] },
  rep2: { o: crearPlegada(), d: [0.2, 1.255, 0.0, 0.2, -0.08, -0.03], p: [0.42, 0, 1.95, 0, -0.12, 0] },
  somb: { o: crearSombrilla(), d: [0.02, 0.82, -1.0, 1.2, 0.0, 0], p: [0.02, 0.02, 0.24, -0.06, 0, 0.03] },
};
const ORDEN = ["somb", "rep2", "rep1", "bol", "valK", "hel", "valN"]; for (const k of ORDEN) { scene.add(CARGA[k].o); for (let i = 0; i < 3; i++) CARGA[k].d[i] *= KC; }   // las posiciones de adentro se escribieron con el auto a 1,1
// f(k) = 0 adentro .. 1 en el piso
function ponerCarga(f, fuera = []) {
  for (const k of ORDEN) { const c = CARGA[k], u = f(k), o = c.o; o.scale.setScalar(k === "somb" ? 1 : KC); o.visible = !fuera.includes(k); const v = lerpV(c.d, c.p, u); o.position.set(v[0], v[1] + 0.75 * Math.sin(Math.PI * cl(u)), v[2] + 0.25 * Math.sin(Math.PI * cl(u))); o.rotation.set(v[3], v[4], v[5]); }
  CARGA.somb.o.userData.abrir(0);
}
const AUX = crearRueda(); AUX.scale.setScalar(1.05); scene.add(AUX);   // la de auxilio: el eje en x
const REPO = [crearReposera(), crearReposera()]; REPO.forEach((r) => scene.add(r));
const CH = { w: { x: 1.08, z: 2.5, g: 0.06 }, g: { x: 1.98, z: 2.4, g: -0.12 } }, SOMB_P = { x: 1.55, z: 1.98 }, HEL_P = { x: 1.92, z: 3.22 };
// ---- EL MOTOR (x = 90): el vano visto desde arriba, con la correa bien grande entre dos poleas ----
const MX = 90, MOTOR = new THREE.Group(); MOTOR.position.set(MX, 0, 0); scene.add(MOTOR);
const PIEZA = new THREE.MeshStandardMaterial({ color: 0x9aa3af, roughness: 0.4, metalness: 0.4 }), PIEZA2 = new THREE.MeshStandardMaterial({ color: 0x5b6675, roughness: 0.5, metalness: 0.35 });
{
  const a = (o) => { MOTOR.add(o); return o; }, tub = (pts, r, m) => a(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), 40, r, 12), m));
  a(caja(3.4, 0.05, 2.4, mat(0x33435e, 0.85), 0, -0.3, 0, 0.01)); for (const s of [-1, 1]) a(caja(0.24, 0.5, 2.6, mat(0xf6f5ef, 0.42), s * 1.02, 0.0, 0, 0.08));   // los guardabarros
  a(caja(0.92, 0.42, 0.62, PIEZA2, -0.1, -0.05, -0.36, 0.05)); a(caja(0.8, 0.12, 0.44, M.navy3, -0.1, 0.2, -0.38, 0.05)); for (let i = 0; i < 5; i++) a(caja(0.045, 0.03, 0.4, M.edge, -0.4 + i * 0.15, 0.27, -0.38, 0.012)); a(mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 28), M.cr, 0.22, 0.285, -0.38));
  a(caja(0.42, 0.34, 0.3, M.navy2, 0.66, -0.05, -0.42, 0.03)); a(caja(0.44, 0.05, 0.32, M.navy, 0.66, 0.13, -0.42, 0.015)); a(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 16), M.red, 0.54, 0.18, -0.42)); a(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 16), M.cr3, 0.78, 0.18, -0.42));
  a(caja(0.34, 0.26, 0.26, M.cr2, -0.76, -0.05, -0.44, 0.06)); a(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 20), M.edge, -0.76, 0.1, -0.44));
  tub([[-0.5, 0.0, -0.1], [-0.74, 0.08, 0.06], [-0.82, 0.0, 0.4], [-0.7, -0.1, 0.75]], 0.045, M.goma); tub([[0.82, 0.02, 0.05], [0.8, 0.12, 0.34], [0.5, 0.1, 0.6], [0.1, 0.02, 0.62], [-0.3, -0.06, 0.8]], 0.05, M.goma); a(caja(0.3, 0.2, 0.24, M.cr2, 0.62, -0.08, 0.62, 0.05)); a(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 26), M.g, 0.62, 0.045, 0.66)); for (let i = 0; i < 11; i++) a(caja(0.012, 0.05, 0.16, M.cr3, -0.75 + i * 0.15, -0.045, 0.86, 0.004)); a(caja(1.7, 0.16, 0.12, PIEZA, 0, -0.12, 0.86, 0.03));
}
// la correa: una cinta ancha que abraza las dos poleas (en el plano XY, ancho en z); arriba, la rajadura
const POLA = { x: -0.32, y: 0.04, r: 0.2 }, POLB = { x: 0.42, y: 0.1, r: 0.135 }, ZP = 0.2, AN = 0.15;
{
  for (const P of [POLA, POLB]) { MOTOR.add(mesh(new THREE.CylinderGeometry(P.r, P.r, AN + 0.05, 48).rotateX(Math.PI / 2), PIEZA, P.x, P.y, ZP)); for (const s of [-1, 1]) MOTOR.add(mesh(new THREE.CylinderGeometry(P.r + 0.03, P.r + 0.03, 0.016, 48).rotateX(Math.PI / 2), PIEZA2, P.x, P.y, ZP + s * (AN / 2 + 0.022))); MOTOR.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 6).rotateX(Math.PI / 2), M.cr3, P.x, P.y, ZP + AN / 2 + 0.05)); for (let i = 0; i < 5; i++) { const q = (i / 5) * 6.283; MOTOR.add(mesh(new THREE.CylinderGeometry(P.r * 0.14, P.r * 0.14, 0.012, 18).rotateX(Math.PI / 2), M.navy2, P.x + Math.cos(q) * P.r * 0.62, P.y + Math.sin(q) * P.r * 0.62, ZP + AN / 2 + 0.032)); } }
  const dx = POLB.x - POLA.x, dy = POLB.y - POLA.y, Lc = Math.hypot(dx, dy), an = Math.atan2(dy, dx), be = Math.asin((POLB.r - POLA.r) / Lc);
  const na = an + Math.PI / 2 + be, nb = an - Math.PI / 2 - be, e = 0.012, P = (C2, r, q) => [C2.x + Math.cos(q) * (r + e), C2.y + Math.sin(q) * (r + e)];
  const cam = []; for (let i = 0; i <= 20; i++) cam.push(P(POLA, POLA.r, lerp(na, nb + 2 * Math.PI, i / 20))); for (let i = 0; i <= 14; i++) cam.push(P(POLB, POLB.r, lerp(nb, na, i / 14)));
  // el largo acumulado va a u: el tramo de arriba (de la polea chica a la grande) es donde va la rajadura
  cam.push(cam[0].slice()); const ac = [0]; for (let i = 1; i < cam.length; i++) ac.push(ac[i - 1] + Math.hypot(cam[i][0] - cam[i - 1][0], cam[i][1] - cam[i - 1][1])); const tot = ac.at(-1), uT = [ac.at(-2) / tot, 1];
  const t = lienzo(4096, 256, (x, w, h) => { x.fillStyle = "#2b3038"; x.fillRect(0, 0, w, h); x.fillStyle = "#1c2026"; for (let i = 0; i < 5; i++) x.fillRect(0, 24 + i * 46, w, 14); semilla = 11;
    const u0 = uT[0] * w, u1 = w, g = (c, amp, lw, alto) => { x.strokeStyle = "#f4efe0"; x.lineWidth = lw; x.lineJoin = "round"; x.beginPath(); for (let k = 0; k <= 9; k++) { const y = (k / 9) * h * alto, X = c + (k % 2 ? 1 : -1) * amp * (0.5 + az() * 0.6); k ? x.lineTo(X, y) : x.moveTo(X, y); } x.stroke(); };
    x.fillStyle = "#f4efe0"; const c = lerp(u0, u1, 0.52); g(c, 26, 26, 1); g(c - 190, 16, 13, 0.72); g(c + 185, 16, 13, 0.6); g(c + 330, 10, 8, 0.4); g(c - 330, 10, 8, 0.45); });
  const pos = [], uv = [], idx = []; cam.forEach(([X, Y], i) => { for (const s of [1, -1]) { pos.push(X, Y, ZP + (s * AN) / 2); uv.push(ac[i] / tot, s > 0 ? 0 : 1); } if (i) { const b = i * 2; idx.push(b - 2, b - 1, b, b, b - 1, b + 1); } });
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); MOTOR.add(mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.75, side: THREE.DoubleSide })));
  sombras(MOTOR);
}
const CORREA_W = V3(MX + 0.06, 0.24, ZP);   // dónde está la rajadura, más o menos
// ---- la linterna de Maxi: +y = hacia donde alumbra ----
const LINT = new THREE.Group(); scene.add(LINT); const HAZ = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.8, 32, 1, true).translate(0, -0.4, 0).rotateX(Math.PI), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, map: lienzo(8, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,244,190,1)"); g.addColorStop(1, "rgba(255,244,190,0)"); x.clearRect(0, 0, w, h); x.fillStyle = g; x.fillRect(0, 0, w, h); }) }));
{ LINT.add(mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.17, 18), M.navy, 0, 0.02, 0)); LINT.add(mesh(new THREE.CylinderGeometry(0.045, 0.03, 0.06, 20), M.g, 0, 0.13, 0)); LINT.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.01, 20), new THREE.MeshBasicMaterial({ color: 0xfff6cf }), 0, 0.163, 0)); sombras(LINT); HAZ.position.y = 0.165; LINT.add(HAZ); }
// ---- la llave del auto (Walter, P1 y Q4) ----
const LLAVE = new THREE.Group(); scene.add(LLAVE); { const k = new THREE.Group(); LLAVE.add(mesh(new THREE.TorusGeometry(0.034, 0.006, 10, 30), PIEZA, 0, 0, 0)); k.position.set(0, -0.1, 0); LLAVE.add(k); k.add(caja(0.066, 0.1, 0.028, M.navy, 0, 0, 0, 0.02)); k.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.006, 20).rotateX(Math.PI / 2), M.g, 0, 0.018, 0.016)); k.add(caja(0.02, 0.08, 0.01, PIEZA, 0, -0.085, 0, 0.003)); sombras(LLAVE); }
const MATE = crearMate(); MATE.scale.setScalar(1.05); scene.add(MATE);
// ---- un celular en la mano (Walter, Q1): la pantalla mira a +z ----
function crearCelMano(tex, piel) {
  const g = new THREE.Group(); g.add(caja(0.17, 0.33, 0.024, M.navy, 0, 0, 0, 0.022)); g.add(plano(0.15, 0.3, tex, 0, 0, 0.0135, true));
  g.add(caja(0.16, 0.318, 0.01, M.edge, 0, 0, -0.01, 0.02)); g.add(caja(0.066, 0.076, 0.014, M.navy, 0.04, 0.11, -0.018, 0.016)); for (const [x, y] of [[0.026, 0.126], [0.054, 0.126], [0.026, 0.096]]) { g.add(mesh(new THREE.CylinderGeometry(0.0115, 0.0115, 0.008, 22).rotateX(Math.PI / 2), PIEZA, x, y, -0.026)); g.add(mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.009, 20).rotateX(Math.PI / 2), M.navy, x, y, -0.0265)); }
  const mano = new THREE.Group(); g.add(mano); const m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.86).getHex(), 0.6), cap = (r, a, c, q = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), q); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); mano.add(o); };
  mano.add(mesh(rbox(0.14, 0.14, 0.05, 0.024, 4), m, 0.01, -0.09, -0.042)); for (let i = 0; i < 4; i++) { const y = -0.02 - i * 0.036; cap(0.0175, V3(-0.06, y, -0.036), V3(-0.098, y + 0.004, -0.008), i % 2 ? som : m); cap(0.0165, V3(-0.098, y + 0.004, -0.008), V3(-0.082, y + 0.006, 0.022), i % 2 ? som : m); }
  cap(0.021, V3(0.06, -0.1, -0.03), V3(0.1, -0.05, -0.002)); cap(0.019, V3(0.1, -0.05, -0.002), V3(0.076, -0.01, 0.024)); cap(0.042, V3(0.01, -0.15, -0.045), V3(0.012, -0.2, -0.05)); g.userData.mano = mano; g.userData.muneca = V3(0.012, -0.21, -0.05); return sombras(g);
}
// ---- LA COCINA DE WALTER (x = 60): pared crema lisa, mesada, ventana ----
const KX = 60, COC = new THREE.Group(); COC.position.x = KX; scene.add(COC);
{
  const pc = mat(0xe8e3d2, 0.95), s = (o) => { o.castShadow = false; COC.add(o); return o; }; s(mesh(new THREE.BoxGeometry(9, 5, 0.1), pc, 0, 2.5, -1.5)); s(mesh(new THREE.PlaneGeometry(9, 9), M.cr3, 0, 0, 0)).rotation.x = -Math.PI / 2;
  s(caja(5, 0.08, 0.6, M.madera, 0, 0.96, -1.15, 0.02)); s(caja(5, 0.9, 0.54, M.edge, 0, 0.46, -1.15, 0.02)); s(caja(1.7, 0.06, 0.3, M.madera, -0.95, 2.18, -1.3, 0.01));
  for (let i = -3; i <= 3; i++) { s(caja(0.02, 0.8, 0.02, M.navy3, i * 0.62, 0.48, -0.875, 0.004)); s(caja(0.03, 0.14, 0.03, M.cr3, i * 0.62 + 0.09, 0.72, -0.865, 0.008)); }
  for (const [x, c, h] of [[-1.35, M.g, 0.17], [-1.05, M.edge, 0.22], [-0.72, M.cr, 0.15]]) COC.add(mesh(new THREE.CylinderGeometry(0.075, 0.07, h, 24), c, x, 2.21 + h / 2, -1.3));
  { const v = new THREE.Group(); v.position.set(0.95, 1.95, -1.44); COC.add(v); v.add(caja(1.1, 1.0, 0.06, M.cr2, 0, 0, 0, 0.02)); const c = plano(0.96, 0.86, lienzo(64, 64, (x) => { const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, "#a9c3dc"); g.addColorStop(1, "#dfe8ef"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }), 0, 0, 0.035, true); v.add(c); v.add(caja(0.05, 0.9, 0.05, M.cr2, 0, 0, 0.04, 0.01)); }
  // la pava y la frutera, sobre la mesada
  { const p = new THREE.Group(); p.position.set(-0.75, 1.0, -1.12); COC.add(p); p.add(mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.18, 32), PIEZA, 0, 0.09, 0)); p.add(mesh(new THREE.SphereGeometry(0.02, 12, 8), M.navy, 0, 0.2, 0)); const as = mesh(new THREE.TorusGeometry(0.1, 0.014, 8, 24, Math.PI), M.navy, 0, 0.18, 0); p.add(as); const pi = mesh(new THREE.CylinderGeometry(0.018, 0.028, 0.14, 12), PIEZA, 0.16, 0.12, 0); pi.rotation.z = -0.8; p.add(pi); }
  sombras(COC); COC.traverse((o) => { if (o.isMesh && o.geometry.type === "BoxGeometry") o.castShadow = false; });
}
