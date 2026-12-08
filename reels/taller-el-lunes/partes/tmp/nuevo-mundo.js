// =====================================================================================================
// LO NUEVO DE taller-el-lunes
// =====================================================================================================
// ---- la cortina metálica enrollable del portón (lamas navy claro con canto crema, guías navy, la barra de abajo con la
// manija); sube según t (la lama de abajo a `alto * u`) y se enrolla en el rollo de arriba ----
const lamaT = lienzo(64, 256, (x, w, h) => {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) { const y = i * 64; x.fillStyle = "#3a5480"; x.fillRect(0, y + 8, w, 30); x.fillStyle = "#1f3254"; x.fillRect(0, y + 46, w, 12); x.fillStyle = "#efeee5"; x.fillRect(0, y + 58, w, 6); }
});
lamaT.wrapS = lamaT.wrapT = THREE.RepeatWrapping;
const CORT = { g: new THREE.Group(), PW: PORTON.x1 - PORTON.x0, z: ZF + 0.26 };
const cortinaM = new THREE.MeshStandardMaterial({ map: lamaT, roughness: 0.5, metalness: 0.25, side: THREE.DoubleSide });
const cortinaP = new THREE.Mesh(new THREE.PlaneGeometry(CORT.PW, 1), cortinaM); cortinaP.castShadow = true; cortinaP.receiveShadow = true; CORT.g.add(cortinaP);
const cortinaB = caja(CORT.PW + 0.04, 0.07, 0.07, M.navy, 0, 0, 0, 0.02); CORT.g.add(cortinaB);
for (const s of [-0.5, 0.5]) cortinaB.add(caja(0.16, 0.04, 0.05, M.g, s * 1.2, -0.02, 0.05, 0.01));   // las manijas verdes
scene.add(CORT.g);
for (const x of [PORTON.x0 + 0.02, PORTON.x1 - 0.02]) SET.add(caja(0.08, PORTON.alto, 0.12, M.navy3, x, PORTON.alto / 2, CORT.z, 0.01));   // las guías
function ponerCortina(u) {
  // u: cuánto está abierta (0 cerrada .. 1 arriba del todo)
  const h = PORTON.alto * (1 - u);
  CORT.g.visible = h > 0.03;
  if (!CORT.g.visible) return;
  cortinaP.scale.y = h; cortinaP.position.set(PCX, PORTON.alto - h / 2, CORT.z);
  lamaT.repeat.set(1, h / 0.48); lamaT.offset.y = -h / 0.48;
  cortinaB.position.set(PCX, PORTON.alto - h, CORT.z);
}
// ---- la calle larga hasta la esquina: más vereda, más asfalto y fachadas vecinas de los dos lados ----
{
  const af = (w, d, x, z, m, y = 0) => { const p = mesh(new THREE.PlaneGeometry(w, d), m, x, y, z); p.rotation.x = -Math.PI / 2; p.castShadow = false; SET.add(p); };
  af(70, 1.8, 50, ZF - 1.0, M.cr, 0.12); SET.add(caja(70, 0.12, 0.14, M.cr3, 50, 0.06, ZF - 1.93, 0.02));
  af(70, 4.4, 50, ZF - 4.1, M.asfalto, 0.0);
  for (let i = 7; i <= 34; i++) af(1.2, 0.12, i * 2.4, ZF - 4.1, M.cr, 0.003);
  af(70, 2.0, 50, ZF - 7.3, M.cr, 0.12);
  af(40, 1.8, -35, ZF - 1.0, M.cr, 0.12); af(40, 4.4, -35, ZF - 4.1, M.asfalto, 0.0);
  const fach = mesh(new THREE.BoxGeometry(70, 5, 0.3), M.pared, 50, 2.5, ZF - 8.4); fach.castShadow = false; SET.add(fach);
  for (let i = 6; i <= 30; i++) { SET.add(caja(1.1, 1.3, 0.08, M.navy3, i * 2.6 + 0.6, 2.4, ZF - 8.22, 0.03)); SET.add(caja(0.96, 1.16, 0.06, mat(0x2c4268, 0.3), i * 2.6 + 0.6, 2.4, ZF - 8.19, 0.02)); }
  SET.add(caja(70, 0.5, 0.1, M.g, 50, 0.25, ZF - 8.22, 0.02));
  // las fachadas vecinas de este lado de la calle (a la derecha del taller, hasta la esquina): bloques de colores de la
  // paleta con puertas y ventanas navy
  const COLS = [0xe2dfcf, 0xd9d4bf, 0xc9d3df, 0xefeee5, 0xb9c4d2];
  semilla = 31;
  for (let x = 6.5, i = 0; x < 36; i++) {
    const w = 4 + az() * 3, h = 3.8 + az() * 2.2, mt = mat(COLS[i % COLS.length], 0.9);
    const b = mesh(new THREE.BoxGeometry(w, h, 0.3), mt, x + w / 2, h / 2, ZF - 0.05); b.castShadow = false; SET.add(b);
    SET.add(caja(1.0, 2.1, 0.06, M.navy3, x + w * 0.3, 1.05, ZF - 0.22, 0.02));
    SET.add(caja(1.3, 1.0, 0.06, mat(0x2c4268, 0.3), x + w * 0.7, 2.0, ZF - 0.22, 0.02));
    x += w;
  }
  for (let x = -6.5, i = 0; x > -30; i++) { const w = 4 + az() * 3, h = 3.8 + az() * 2, b = mesh(new THREE.BoxGeometry(w, h, 0.3), mat(COLS[(i + 2) % COLS.length], 0.9), x - w / 2, h / 2, ZF - 0.05); b.castShadow = false; SET.add(b); SET.add(caja(1.3, 1.0, 0.06, mat(0x2c4268, 0.3), x - w * 0.5, 2.0, ZF - 0.22, 0.02)); x -= w; }
  // la esquina: el cordón que dobla y la calle transversal
  af(6, 14, 38.5, ZF - 4.1, M.asfalto, 0.004);
  for (const z of [ZF - 2.4, ZF - 3.4, ZF - 4.4, ZF - 5.4]) af(4.6, 0.45, 38.5, z, M.cr, 0.006);   // la cebra
}
// ---- la fila de nueve autos en la calle (miran a -x, hacia el portón): Walter adelante, Graciela, Daniel... ----
const FILA_Z = ZF - 2.9, FILA_DX = 3.9;
const FILA_DEF = [
  [0xf3f2ec, "SBC 4127", { hatch: true }],   // Walter
  [0xe2dcc6, "SAB 7702", { hatch: true }],   // Graciela
  [0xb9bcc0, "SAF 2290", {}],                // Daniel
  [0x9fb3cc, "SCA 1185", {}],
  [0xefeee5, "SAD 4410", { util: true }],
  [0x2c4268, "SBE 9031", {}],
  [0xd9d4bf, "SAC 6623", { hatch: true }],
  [0xc9d3df, "SBF 3057", {}],
  [0xf3f2ec, "SAA 8146", { hatch: true }],
];
const sombraBlobM = new THREE.MeshBasicMaterial({ color: 0x0b1220, transparent: true, opacity: 0.32, depthWrite: false });
const FILA = FILA_DEF.map(([c, p, o]) => {
  const a = crearAuto(c, p, o); scene.add(a);
  const b = new THREE.Mesh(new THREE.CircleGeometry(1, 24), sombraBlobM); b.rotation.x = -Math.PI / 2; b.position.y = 0.012; b.scale.set(0.95, (o.hatch ? 1.6 : 1.75), 1); b.renderOrder = 1; a.add(b);
  return a;
});
const slotX = (k) => PCX + k * FILA_DX;
function ponerFila(lista) {
  // lista: [[índice del auto, slot]] ; el resto, ocultos
  FILA.forEach((a) => (a.visible = false));
  for (const [i, k, dx = 0] of lista) { const a = FILA[i]; a.visible = true; a.position.set(slotX(k) + dx, 0, FILA_Z); a.rotation.set(0, -Math.PI / 2, 0); }
}
// ---- el sedán del elevador (SCD 7315), el auto en caballetes (SBA 5518), el que espera en la vereda (SDA 6182) ----
const sedan = crearAuto(0x9fb3cc, "SCD 7315", {}); scene.add(sedan);
const AUTO_C = { x: 0.95, z: -0.95, y: 0.34 };
const autoC = crearAuto(0xe2dcc6, "SBA 5518", { hatch: true }); scene.add(autoC);
const caballetes = new THREE.Group(); scene.add(caballetes);
for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
  const c = new THREE.Group(); c.position.set(AUTO_C.x + sx * 0.55, 0, AUTO_C.z + sz * 0.95); caballetes.add(c);
  c.add(caja(0.26, 0.03, 0.26, M.navy3, 0, 0.015, 0, 0.01));
  const p = mesh(new THREE.CylinderGeometry(0.03, 0.05, AUTO_C.y + 0.26, 10), M.navy3, 0, (AUTO_C.y + 0.26) / 2, 0); c.add(p);
  c.add(caja(0.12, 0.03, 0.08, M.g, 0, AUTO_C.y + 0.27, 0, 0.01));
}
sombras(caballetes);
const autoEspera = crearAuto(0xb9bcc0, "SDA 6182", { util: true }); scene.add(autoEspera);
// ---- la pizarra de turnos (vertical, crema, marco navy, escrita a mano en Caveat navy): LUN con palitos, el resto vacío ----
const PIZ = { x: 4.85, y: 1.52, w: 1.12, h: 1.44 };
const pizT = lienzo(840, 1080, () => {});
let clavePiz = "";
function dibujarPizarra(n, u10 = 1) {
  const clave = `${n}|${Math.round(u10 * 20)}`; if (clave === clavePiz) return; clavePiz = clave;
  const { x } = pizT.userData, w = 840, h = 1080;
  x.fillStyle = "#f4f3ec"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.textBaseline = "alphabetic"; x.textAlign = "left";
  x.font = CAV(120); x.fillText("Turnos", 50, 120); x.fillRect(50, 146, 400, 9);
  const dias = ["LUN", "MAR", "MIÉ", "JUE", "VIE"];
  dias.forEach((d, i) => {
    const y = 300 + i * 175;
    x.fillStyle = "#16243d"; x.font = CAV(112); x.fillText(d, 50, y);
    x.fillStyle = "#c8c6b8"; x.fillRect(50, y + 32, w - 100, 5);
  });
  // los palitos del lunes: de a cinco (cuatro y el cruzado)
  x.strokeStyle = "#16243d"; x.lineWidth = 15; x.lineCap = "round";
  const palo = (k, frac = 1) => {
    const g = Math.floor(k / 5), j = k % 5, gx = 285 + g * 260, y0 = 210, y1 = 300;
    x.beginPath();
    if (j < 4) { const xx = gx + j * 40; x.moveTo(xx, y0); x.lineTo(xx, lerp(y0, y1, frac)); }
    else { x.moveTo(gx - 22, y1 - 10); x.lineTo(lerp(gx - 22, gx + 150, frac), lerp(y1 - 10, y0 + 12, frac)); }
    x.stroke();
  };
  for (let k = 0; k < n; k++) palo(k, k === n - 1 ? u10 : 1);
  pizT.needsUpdate = true;
}
dibujarPizarra(9);
const PIZG = new THREE.Group(); PIZG.position.set(PIZ.x, PIZ.y, ZF + 0.12); SET.add(PIZG);
{
  PIZG.add(caja(PIZ.w + 0.1, PIZ.h + 0.1, 0.05, M.navy3, 0, 0, 0, 0.02));
  const p = plano(PIZ.w, PIZ.h, pizT, 0, 0, 0.03); p.material.emissive = new THREE.Color(0xffffff); p.material.emissiveMap = pizT; p.material.emissiveIntensity = 0.15; PIZG.add(p);
  PIZG.add(caja(PIZ.w * 0.7, 0.04, 0.08, M.navy3, 0, -PIZ.h / 2 - 0.06, 0.05, 0.01));
}
const fibron = new THREE.Group(); scene.add(fibron);
{ fibron.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.13, 12), M.cr, 0, 0, 0)); fibron.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.04, 12), M.navy, 0, 0.075, 0)); fibron.add(mesh(new THREE.ConeGeometry(0.008, 0.02, 10), M.navy, 0, -0.075, 0).rotateX(Math.PI)); }
// ---- la camilla con rueditas (la de taller-esta-pronto) ----
const CAMILLA = { g: new THREE.Group(), ruedas: [], largo: 1.05, ancho: 0.46 };
const RR = 0.035;
{
  const g = CAMILLA.g; scene.add(g);
  const L = CAMILLA.largo, A = CAMILLA.ancho;
  for (const sx of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.014, 0.014, L, 10), M.acero, sx * (A / 2 - 0.02), 0.085, 0); c.rotation.x = Math.PI / 2; g.add(c); }
  for (const z of [-L / 2 + 0.02, L / 2 - 0.02]) { const c = mesh(new THREE.CylinderGeometry(0.014, 0.014, A - 0.04, 10), M.acero, 0, 0.085, z); c.rotation.z = Math.PI / 2; g.add(c); }
  g.add(caja(A - 0.02, 0.02, L - 0.02, M.navy2, 0, 0.1, 0, 0.008));
  g.add(caja(A - 0.04, 0.035, L - 0.24, M.navy3, 0, 0.1275, 0.1, 0.015));
  g.add(caja(A - 0.1, 0.06, 0.2, M.cr, 0, 0.14, -L / 2 + 0.13, 0.03));
  for (const [sx, z] of [[-1, L / 2 - 0.06], [1, L / 2 - 0.06], [-1, 0], [1, 0], [-1, -L / 2 + 0.06], [1, -L / 2 + 0.06]]) {
    const piv = new THREE.Group(); piv.position.set(sx * (A / 2 - 0.02), 0.07, z); g.add(piv);
    const fork = new THREE.Group(); piv.add(fork);
    for (const s of [-1, 1]) fork.add(caja(0.006, 0.04, 0.03, M.acero, s * 0.016, -0.02, 0.012, 0.002));
    const rueda = new THREE.Group(); rueda.position.set(0, -0.035, 0.012); fork.add(rueda);
    const w = mesh(new THREE.CylinderGeometry(RR, RR, 0.024, 16), M.goma); w.rotation.z = Math.PI / 2; rueda.add(w);
    CAMILLA.ruedas.push({ fork, rueda });
  }
  sombras(g);
}
const HIP = 0.31;
// la camilla en (x, z) con giro ry (la cabeza hacia -z local); `rodado` = metros recorridos (giran las rueditas)
function ponerCamilla(x, z, ry, rodado, vel) {
  CAMILLA.g.visible = true; CAMILLA.g.position.set(x, 0, z); CAMILLA.g.rotation.set(0, ry, 0);
  for (const r of CAMILLA.ruedas) { r.fork.rotation.y = vel < 0 ? Math.PI : 0; r.rueda.rotation.x = rodado / RR; }
}
// ---- los celulares (pantalla canvas): el de Óscar (funda negra) y el de Daniel (funda navy, el del link) ----
function crearCel(tex, funda, W = 0.085, H = 0.172) {
  const g = new THREE.Group();
  g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.z = 0.0075; g.add(p);
  g.userData = { W, H, pantalla: p };
  return sombras(g);
}
const pantO = lienzo(300, 608, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, h * 0.62, 46, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.font = F(800, 40); x.textAlign = "center"; x.fillText("Llamada", w / 2, h * 0.3); });
const celO = crearCel(pantO, 0x1a1c20); scene.add(celO);
const pantD = lienzo(600, 1215, () => {});
const celD = crearCel(pantD, C.navy3); scene.add(celD);
// el mate y el termo de Óscar
const mate = crearMate(); mate.scale.setScalar(1.05); scene.add(mate);
const termo = crearTermo(); scene.add(termo);
// ---- el trabajo de Daniel (Q3d): un rincón de oficina simple, lejos del taller (x = 60): pared navy3, ventana crema,
// escritorio crema con una lámpara navy; sin marcas ----
const OFI = new THREE.Group(); OFI.position.set(60, 0, 0); scene.add(OFI);
{
  const piso = mesh(new THREE.PlaneGeometry(8, 8), mat(0xc9c6b6, 0.9), 0, 0, 0); piso.rotation.x = -Math.PI / 2; OFI.add(piso);
  OFI.add(cajaS(8, 4, 0.2, mat(0x1f3254, 0.9), 0, 2, -1.6));
  OFI.add(caja(1.6, 1.1, 0.06, M.cr, -0.9, 1.75, -1.48, 0.02)); OFI.add(caja(1.45, 0.95, 0.04, mat(0x9fb3cc, 0.3), -0.9, 1.75, -1.44, 0.02));
  OFI.add(caja(0.04, 0.95, 0.05, M.cr, -0.9, 1.75, -1.42, 0.01));
  OFI.add(caja(1.8, 0.06, 0.75, M.cr, 0.35, 0.76, -0.75, 0.02)); OFI.add(caja(1.7, 0.7, 0.05, M.navy2, 0.35, 0.4, -1.08, 0.02));
  const lp = new THREE.Group(); lp.position.set(0.95, 0.79, -0.85); OFI.add(lp);
  lp.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 20), M.navy)); lp.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), M.navy, 0, 0.21, 0)); const pan = mesh(new THREE.ConeGeometry(0.12, 0.14, 20, 1, true), M.g, 0.05, 0.44, 0); pan.rotation.z = 0.5; lp.add(pan);
  OFI.add(caja(0.42, 0.03, 0.3, M.navy3, -0.1, 0.8, -0.8, 0.01));   // una carpeta
  sombras(OFI);
}
// ---- la tablet de mano (Q2): "Turnos de la semana" ----
const pantTabT = lienzo(900, 1280, () => {});
const tabletO = new THREE.Group(); scene.add(tabletO);
{ tabletO.add(caja(0.235, 0.33, 0.014, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.31), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0075; tabletO.add(p); sombras(tabletO); }
// ---- el reloj de pared arriba de la pizarra ----
const RELOJ = crearReloj(0.32); RELOJ.position.set(PIZ.x, PIZ.y + PIZ.h / 2 + 0.5, ZF + 0.16); scene.add(RELOJ);
