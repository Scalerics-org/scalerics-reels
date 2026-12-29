// =====================================================================================================
// EL DEPÓSITO (x = 0): paredes y racks navy, piso crema, cajas crema. En la parte 1 lo tapa el muro; en la 2 quedan el piso, los carteles y la fila de HOY
// =====================================================================================================
function crearPallet() {
  const g = new THREE.Group(), m = M.madera, mo = mat(0xb89a6c, 0.8);
  for (let i = 0; i < 5; i++) g.add(cajaS(1.2, 0.025, 0.14, m, 0, 0.135, -0.43 + i * 0.215));
  for (const z of [-0.43, 0, 0.43]) g.add(cajaS(1.2, 0.025, 0.14, mo, 0, 0.0125, z));
  for (const x of [-0.52, 0, 0.52]) for (const z of [-0.43, 0, 0.43]) g.add(cajaS(0.14, 0.1, 0.14, mo, x, 0.075, z));
  return g;
}
// las cajas crema: UNA geometría instanciada para todo el reel (cara de frente con la cinta y las flechas)
const CJ = { x: 0.35, y: 0.29, z: 0.8 };
const cajaCrT = lienzo(512, 424, (x, w, h) => { x.fillStyle = "#e9e2cb"; x.fillRect(0, 0, w, h); x.fillStyle = "#d6cba9"; x.fillRect(w / 2 - 36, 0, 72, h); x.strokeStyle = "#b3a783"; x.lineWidth = 16; x.strokeRect(4, 4, w - 8, h - 8); x.strokeStyle = "#9c9170"; x.lineWidth = 9; for (const cx of [84, 142]) { x.beginPath(); x.moveTo(cx, 356); x.lineTo(cx, 276); x.moveTo(cx - 20, 298); x.lineTo(cx, 274); x.lineTo(cx + 20, 298); x.stroke(); } });
const CAJA_CR = (() => { const k = mat(0xe3dbc2, 0.85), f = new THREE.MeshStandardMaterial({ map: cajaCrT, roughness: 0.85 }); return [k, k, k, k, f, f]; })();
function cajasInst(L, dim = CJ) {   // L: [x, y, z, giro]
  const m = new THREE.InstancedMesh(rbox(dim.x - 0.008, dim.y - 0.008, dim.z, 0.014, 1), CAJA_CR, L.length), o = new THREE.Object3D();
  L.forEach(([x, y, z, g = 0], i) => { o.position.set(x, y, z); o.rotation.set(0, g, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m;
}
// las cajas de un pallet: 3 de ancho x n capas (con un pelo de desorden)
const capasDe = (px, pz, n, g = 0) => { const L = []; for (let k = 0; k < n; k++) for (let i = -1; i <= 1; i++) { const dx = i * CJ.x + (az() - 0.5) * 0.012; L.push([px + dx * Math.cos(g), 0.15 + CJ.y / 2 + k * CJ.y, pz - dx * Math.sin(g) + (az() - 0.5) * 0.02, g]); } return L; };
const Z_PARED = -8.6, DEP = new THREE.Group(); scene.add(DEP);
const PISO_M = mat(0xe6e2d3, 0.9), PARED_M = mat(0x27406b, 0.92);
{
  const piso = mesh(new THREE.PlaneGeometry(26, 22), PISO_M, 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; DEP.add(piso);
  DEP.add(cajaS(26, 10, 0.3, PARED_M, 0, 5, Z_PARED)); DEP.add(cajaS(26, 0.34, 0.06, M.navy2, 0, 0.17, Z_PARED + 0.18));
  // las chapas de la pared: juntas finas, para que no sea un plano liso
  for (let x = -12; x <= 12; x += 1.6) DEP.add(cajaS(0.05, 9, 0.03, mat(0x1f3254, 0.9), x, 4.8, Z_PARED + 0.16));
  // racks navy a los costados con cajas crema (los mismos en las dos partes)
  semilla = 41; const L = []; for (const s of [-1, 1]) {
    for (const x of [1.95, 3.35, 4.75]) for (const z of [-0.42, 0.42]) DEP.add(cajaS(0.1, 6.4, 0.1, M.edge, s * x, 3.2, Z_PARED + 1.0 + z));
    for (const y of [1.6, 3.2, 4.8]) for (const z of [-0.44, 0.44]) DEP.add(cajaS(2.9, 0.13, 0.07, M.edge, s * 3.35, y, Z_PARED + 1.0 + z));
    for (const y of [0.0, 1.66, 3.26, 4.86]) for (const x of [2.65, 4.05]) { const n = 2 + Math.floor(az() * 2); for (let k = 0; k < n; k++) for (let i = -1; i <= 1; i++) L.push([s * x + i * CJ.x, y + CJ.y / 2 + k * CJ.y, Z_PARED + 1.0, 0]); }
  }
  fusionar(DEP); DEP.traverse((o) => { if (o.isMesh && o.material === PARED_M) o.receiveShadow = false; });   // (r2) los racks dejaban una sombra en "H" en la pared
  DEP.add(cajasInst(L));
}
// =====================================================================================================
// EL RINCÓN DE HÉCTOR (x = 30): el fondo del depósito, un pallet solo contra la columna, con aire alrededor
// =====================================================================================================
const RX = 30, RIN = new THREE.Group(); RIN.position.x = RX; scene.add(RIN);
const COL_X = 1.12;                                    // la columna (x local)
{
  const piso = mesh(new THREE.PlaneGeometry(16, 14), PISO_M, 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; RIN.add(piso);
  RIN.add(cajaS(16, 9, 0.3, PARED_M, 0, 4.5, -4.2)); RIN.add(cajaS(16, 0.34, 0.06, M.navy2, 0, 0.17, -4.02)); for (let x = -7.2; x <= 7.2; x += 1.6) RIN.add(cajaS(0.05, 9, 0.03, mat(0x1f3254, 0.9), x, 4.5, -4.04));
  RIN.add(caja(0.42, 9, 0.42, mat(0x9fb0cc, 0.85), COL_X + 0.21, 4.5, -1.75, 0.03)); RIN.add(caja(0.56, 0.3, 0.56, mat(0x7f93b5, 0.85), COL_X + 0.21, 0.15, -1.75, 0.03));
  fusionar(RIN);
}
// =====================================================================================================
// LA CALLE (x = 100): vereda de baldosas de 9 panes, el SÚPER HÉCTOR (de dist-cliente-grande, en x local 0) y CAFETERÍA
// MARTA (x local -9, con la persiana que baja); los vecinos; la calle hacia +z. El camión se estaciona en el cordón.
// =====================================================================================================
const CX = 100;
const CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const VER = 0.14;                                  // el alto de la vereda
const FZ = -3.0;                                   // el frente de las casas
const CAFX = -90;                                   // la cafetería (x local)
let persiana, cartelBanco, cartelBancoT;
{
  const calle = mesh(new THREE.PlaneGeometry(80, 14), M.asfalto, 0, 0, 6.5); calle.rotation.x = -Math.PI / 2; calle.castShadow = false; CAL.add(calle);
  for (let x = -38; x < 38; x += 3) { const r = mesh(new THREE.PlaneGeometry(1.4, 0.12), mat(0xe6e2cf, 0.8), x, 0.005, 6.4); r.rotation.x = -Math.PI / 2; r.castShadow = false; CAL.add(r); }
  const bal = lienzo(512, 512, (x, w, h) => {
    x.fillStyle = "#cfccc0"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#b3b0a4"; x.lineWidth = 14; x.strokeRect(0, 0, w, h);
    x.lineWidth = 8; x.strokeStyle = "#bdbaae";
    for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo((i * w) / 3, 10); x.lineTo((i * w) / 3, h - 10); x.stroke(); x.beginPath(); x.moveTo(10, (i * h) / 3); x.lineTo(w - 10, (i * h) / 3); x.stroke(); }
  });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(80 / 0.6, 3 / 0.6);
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), [M.cr3, M.cr3, new THREE.MeshStandardMaterial({ map: bal, roughness: 0.85 }), M.cr3, M.cr3, M.cr3], 0, VER / 2, FZ / 2));
  CAL.add(caja(80, VER + 0.02, 0.2, mat(0xa9a69a, 0.8), 0, VER / 2, 0.05, 0.03));   // el cordón
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), mat(0xc4c1b5, 0.9), 0, VER / 2, 14.5));
  // los vecinos (casas bajas de colores de la paleta): menos en el lugar del súper y de la cafetería
  const colores = [0xd9d7c9, 0xb9cde0, 0xd8c9a8, 0xe6e3d4, 0x9fb3c9, 0xd9d7c9, 0xc9b99a];
  const vecinos = (z0, cara, libres) => {
    let i = 0;
    for (let x = -38; x < 38; i++) {
      const w = 5 + (i % 3) * 1.5, h = 3.6 + ((i * 7) % 4) * 0.7;
      const choca = libres.find(([a, b]) => x + w > a && x < b);
      if (choca) { x = choca[1]; continue; }
      const cx = x + w / 2, m = mat(colores[i % colores.length], 0.9);
      CAL.add(caja(w - 0.1, h, 3, m, cx, h / 2, z0 + cara * -1.5, 0.02));
      CAL.add(caja(w - 0.05, 0.25, 3.1, M.navy3, cx, h + 0.1, z0 + cara * -1.5, 0.02));
      const vm = mat(0x2c4268, 0.3);
      for (const dx of [-w / 4, w / 4]) CAL.add(caja(1.0, 1.2, 0.05, vm, cx + dx, 1.7, z0 + cara * 0.03, 0.01));
      CAL.add(caja(0.9, 2.1, 0.05, M.navy3, cx, 1.05, z0 + cara * 0.035, 0.01));
      x += w;
    }
  };
  vecinos(FZ, 1, [[-4.2, 4.2], [CAFX - 3.2, CAFX + 3.2]]); vecinos(16.0, -1, []);
  const copaG = new THREE.IcosahedronGeometry(1, 0);
  for (const [x, z] of [[-4.8, -0.55], [5.2, -0.55], [-13.8, -0.55], [14, -0.55], [-10, 14.0], [6, 14.0]]) {
    CAL.add(mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 8), mat(0x6b4f3a, 0.9), x, 1.3, z));
    const c = mesh(copaG, M.hoja, x, 3.1, z); c.scale.set(1.15, 1.0, 1.15); CAL.add(c);
    const c2 = mesh(copaG, mat(0x5d8846, 0.85), x + 0.4, 3.6, z - 0.2); c2.scale.setScalar(0.75); CAL.add(c2);
  }
}
// ---- EL SÚPER HÉCTOR: fachada navy3, dos vidrieras con góndolas, doble puerta de vidrio, persiana, toldo verde apagado,
// cartel crema "SÚPER HÉCTOR · AUTOSERVICIO" ----
const SUPER = new THREE.Group(); CAL.add(SUPER);
const PUERTA_S = { x0: -0.8, x1: 0.8, alto: 2.3 };
let hojasSuper = [], cartelSuper;
{
  const fm = mat(C.navy3, 0.8);
  const SW = 8, SH = 4.6;
  const tr = (x0, x1, y0, y1) => SUPER.add(caja(x1 - x0, y1 - y0, 0.3, fm, (x0 + x1) / 2, VER + (y0 + y1) / 2, FZ - 0.15, 0.01));
  tr(-SW / 2, -3.65, 0, SH); tr(3.65, SW / 2, 0, SH); tr(-1.05, -0.8, 0, SH); tr(0.8, 1.05, 0, SH);
  tr(-3.65, -1.05, 0, 0.55); tr(1.05, 3.65, 0, 0.55); tr(-3.65, 3.65, 2.35, SH);
  SUPER.add(caja(SW + 0.2, 0.3, 3.4, M.navy, 0, VER + SH + 0.15, FZ - 1.6, 0.02));
  // adentro: las góndolas (lienzo plano detrás del vidrio, con productos de colores planos)
  const gond = lienzo(1024, 512, (x, w, h) => {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    const cols = ["#5ce611", "#c9a46b", "#efeee5", "#b9cde0", "#1f3254", "#d8c9a8", "#c7655b"];
    for (let k = 0; k < 4; k++) { const y = 70 + k * 110; x.fillStyle = "#1f3254"; x.fillRect(0, y + 70, w, 16);
      for (let i = 0; i < 26; i++) { x.fillStyle = cols[(i * 3 + k * 5) % cols.length]; const hh = 40 + ((i * 7 + k) % 3) * 14; x.fillRect(10 + i * 39, y + 70 - hh, 30, hh); } }
    x.fillStyle = "rgba(31,50,84,0.18)"; x.fillRect(0, 0, w, h);
  });
  for (const [x0, x1] of [[-3.65, -1.05], [1.05, 3.65], [-0.8, 0.8]]) {
    const p = plano(x1 - x0, x0 === -0.8 ? 2.3 : 1.8, gond, (x0 + x1) / 2, VER + (x0 === -0.8 ? 1.15 : 1.45), FZ - 0.7); SUPER.add(p);
    if (x0 !== -0.8) { const v = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 1.8), M.vidrio); v.position.set((x0 + x1) / 2, VER + 1.45, FZ - 0.02); v.renderOrder = 3; SUPER.add(v); SUPER.add(caja(x1 - x0, 0.06, 0.08, M.navy, (x0 + x1) / 2, VER + 0.57, FZ, 0.01)); }
  }
  // el piso de adentro y las paredes del hueco de la puerta (que no se vea el vacío)
  const pa = mesh(new THREE.PlaneGeometry(8, 1.0), mat(0xd9d7c9, 0.8), 0, VER + 0.005, FZ - 0.5); pa.rotation.x = -Math.PI / 2; SUPER.add(pa);
  // la doble puerta de vidrio (dos hojas que se abren hacia adentro)
  for (const s of [-1, 1]) {
    const h = new THREE.Group(); h.position.set(s * 0.8, VER, FZ - 0.05); SUPER.add(h);
    h.add(caja(0.8, 2.28, 0.05, M.navy, -s * 0.4, 1.14, 0, 0.01));
    const vh = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 2.0), mat(0xb9cde0, 0.15, { transparent: true, opacity: 0.35 })); vh.position.set(-s * 0.4, 1.16, 0.03); vh.renderOrder = 4; h.add(vh);
    h.add(caja(0.04, 0.45, 0.06, M.gris, -s * 0.72, 1.05, 0.05, 0.01));
    h.userData.s = s; hojasSuper.push(h);
  }
  // la persiana enrollada arriba
  SUPER.add(caja(7.4, 0.24, 0.32, mat(0x8d97a8, 0.5, { metalness: 0.2 }), 0, VER + 2.48, FZ + 0.05, 0.08));
  // el toldo verde apagado liso (inclinado), con el faldón
  const toldo = caja(7.6, 0.04, 1.35, M.toldo, 0, VER + 2.72, FZ + 0.62, 0.01); toldo.rotation.x = 0.32; SUPER.add(toldo);
  SUPER.add(caja(7.6, 0.24, 0.03, M.toldo, 0, VER + 2.4, FZ + 1.27, 0.01));
  for (const s of [-1, 1]) { const b = mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.4, 6), M.navy, s * 3.7, VER + 2.68, FZ + 0.62); b.rotation.x = Math.PI / 2 - 0.32; SUPER.add(b); }
  // el cartel crema
  const cart = lienzo(1400, 260, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SÚPER HÉCTOR", 900, 138, w - 140); x.fillText("SÚPER HÉCTOR", w / 2, h * 0.4); x.font = F(800, 66); x.fillStyle = "#3a5a2c"; x.fillText("AUTOSERVICIO", w / 2, h * 0.83);
  });
  const cp = plano(3.9, 0.72, cart, 0, VER + 3.85, FZ + 0.02); /* (r1) más angosto: entra entero en el plano general */ cp.material.emissive = new THREE.Color(0xffffff); cp.material.emissiveMap = cart; cp.material.emissiveIntensity = 0.2; cp.renderOrder = 2; SUPER.add(cp); cartelSuper = cp;
  // los cajones de fruta (kraft) con naranjas y peras, y la pila de canastos crema
  const naranja = mat(0xe08a3a, 0.6), pera = mat(0xd9c25a, 0.6), frutaG = new THREE.SphereGeometry(0.06, 10, 8);
  for (const [cx, fm2] of [[-2.85, naranja], [-2.25, pera]]) {
    const cj = new THREE.Group(); cj.position.set(cx, VER, FZ + 0.55); SUPER.add(cj);
    cj.add(caja(0.56, 0.08, 0.4, M.kraft, 0, 0.42, 0, 0.01)); for (const s of [-1, 1]) { cj.add(caja(0.56, 0.12, 0.02, M.kraft, 0, 0.5, s * 0.2, 0.005)); cj.add(caja(0.02, 0.12, 0.4, M.kraft, s * 0.28, 0.5, 0, 0.005)); }
    for (const s of [-1, 1]) for (const z of [-0.17, 0.17]) cj.add(caja(0.04, 0.42, 0.04, mat(0x6b4f3a, 0.8), s * 0.24, 0.21, z, 0.01));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cj.add(mesh(frutaG, fm2, -0.2 + i * 0.13, 0.52 + ((i + j) % 2) * 0.03, -0.12 + j * 0.12));
  }
  for (let k = 0; k < 5; k++) { const c = new THREE.Group(); c.position.set(2.75, VER + k * 0.12, FZ + 0.45); c.rotation.y = 0.15 * (k % 2); SUPER.add(c); c.add(caja(0.5, 0.2, 0.34, mat(C.cr, 0.5), 0, 0.1, 0, 0.03)); for (const s of [-1, 1]) c.add(caja(0.02, 0.06, 0.12, M.navy3, s * 0.25, 0.2, 0, 0.005)); }
  sombras(SUPER);
  SUPER.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
}
// =====================================================================================================
// LA ROTISERÍA DE GRACIELA (x = 140): el local de dist-una-caja en su vereda
// =====================================================================================================
const GX = 140, GRAL = new THREE.Group(); GRAL.position.x = GX; scene.add(GRAL);
const ANCHO_P = 3.3, ALTO_P = 3.05;
// ---- lo que se ve adentro de un local abierto: pared cálida, estantes, mostrador (un lienzo) ----
const dentroT = (sem, base) => lienzo(1024, 940, (x, w, h) => {
  const d = x.createLinearGradient(0, 0, 0, h); d.addColorStop(0, base[0]); d.addColorStop(1, base[1]); x.fillStyle = d; x.fillRect(0, 0, w, h); semilla = sem;
  const cols = ["#c9743c", "#e2b04a", "#7fa04a", "#efeee5", "#b5563f", "#8fb4d6"];
  for (let k = 0; k < 3; k++) { const y = 250 + k * 150; x.fillStyle = "#8a5f3a"; x.fillRect(70, y, w - 140, 16); let X = 92; while (X < w - 130) { const ww = 40 + az() * 26, hh = 66 + az() * 40; x.fillStyle = cols[Math.floor(az() * 6)]; rr(x, X, y - hh, ww, hh, 9); x.fillStyle = "rgba(255,255,255,0.45)"; x.fillRect(X + 6, y - hh * 0.62, ww - 12, hh * 0.24); X += ww + 12; } }
  x.fillStyle = "#24375c"; x.fillRect(40, 690, w - 80, 250); x.fillStyle = "#efeee5"; x.fillRect(28, 672, w - 56, 26); x.fillStyle = "#5ce611"; x.fillRect(40, 716, w - 80, 12);
});
function crearLocal({ pared, zocalo, letrero, sub, letFondo, letTinta, dentro, W = 6.6 }) {
  const g = new THREE.Group(), pm = mat(pared, 0.9), zm = mat(zocalo, 0.85), a = ANCHO_P / 2, lado = (W - ANCHO_P) / 2, H = 4.7;
  for (const s of [-1, 1]) { g.add(cajaS(lado, H, 0.34, pm, s * (a + lado / 2), H / 2, -0.17)); g.add(cajaS(lado, 0.55, 0.05, zm, s * (a + lado / 2), 0.275, 0.02)); }
  g.add(cajaS(ANCHO_P, H - ALTO_P, 0.34, pm, 0, ALTO_P + (H - ALTO_P) / 2, -0.17)); g.add(cajaS(W + 0.1, 0.2, 0.5, zm, 0, H + 0.08, -0.12));
  for (const s of [-1, 1]) g.add(caja(0.09, ALTO_P, 0.12, zm, s * (a - 0.02), ALTO_P / 2, -0.02, 0.01));
  g.add(caja(ANCHO_P + 0.1, 0.16, 0.2, zm, 0, ALTO_P + 0.03, 0.0, 0.03)); g.add(cajaS(ANCHO_P, 0.05, 0.5, mat(0xb4b2a3, 0.8), 0, 0.005, -0.2));
  const lt = lienzo(1200, 440, (x, w, h) => { x.fillStyle = letFondo; x.fillRect(0, 0, w, h); x.strokeStyle = letTinta; x.lineWidth = 14; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = letTinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, letrero, 900, 210, w - 120); x.fillText(letrero, w / 2, h * 0.42); x.font = F(700, 82); x.fillText(sub, w / 2, h * 0.79); });
  g.add(caja(2.62, 0.98, 0.1, zm, 0, ALTO_P + 0.72, 0.05, 0.02)); g.add(plano(2.5, 0.917, lt, 0, ALTO_P + 0.72, 0.106));
  const fo = plano(ANCHO_P + 1.2, ALTO_P + 0.5, dentroT(...dentro), 0, ALTO_P / 2 + 0.1, -1.7, true); fo.receiveShadow = false; g.add(fo);
  const pi = mesh(new THREE.PlaneGeometry(ANCHO_P + 1, 1.6), mat(0xcdb592, 0.8), 0, 0.012, -0.95); pi.rotation.x = -Math.PI / 2; g.add(pi);
  for (const s of [-1, 1]) g.add(cajaS(0.06, ALTO_P, 1.5, mat(0xe9d3ae, 0.9, { emissive: 0xe9d3ae, emissiveIntensity: 0.25 }), s * (a + 0.02), ALTO_P / 2, -1.0)); g.add(cajaS(ANCHO_P, 0.05, 1.5, new THREE.MeshBasicMaterial({ color: 0xe3cfab }), 0, ALTO_P + 0.02, -1.0));
  GRAL.add(g); return g;
}
const L_GRA = crearLocal({ pared: 0xf1e3c4, zocalo: C.navy3, letrero: "GRACIELA", sub: "ROTISERÍA", letFondo: "#16243d", letTinta: "#efeee5", dentro: [5, ["#f3dcae", "#e2b877"]] });
{
  const ve = mesh(new THREE.BoxGeometry(30, 0.14, 4), mat(0xcfccc0, 0.9), 0, -0.07, 1.9); GRAL.add(ve); for (let x = -8; x < 8; x += 0.7) GRAL.add(cajaS(0.02, 0.006, 3.9, mat(0xb3b0a4, 0.9), x, 0.001, 1.9));
  for (const s of [-1, 1]) { GRAL.add(cajaS(6, 4.2, 0.3, mat(s < 0 ? 0xb9cde0 : 0xd8c9a8, 0.9), s * 6.4, 2.1, -0.2)); GRAL.add(cajaS(1.2, 1.3, 0.06, mat(0x2c4268, 0.4), s * 4.8, 1.8, -0.03)); }
  fusionar(GRAL);
}
