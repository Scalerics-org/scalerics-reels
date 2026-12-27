// =====================================================================================================
// EL DEPÓSITO (x = 0): claro. Pared crema con el portón navy del muelle al medio, el camión de culata, racks navy a los lados, piso gris con franja verde
// =====================================================================================================
function crearPallet() {
  const g = new THREE.Group(), m = M.madera, mo = mat(0xb89a6c, 0.8);
  for (let i = 0; i < 5; i++) g.add(cajaS(1.2, 0.025, 0.14, m, 0, 0.135, -0.43 + i * 0.215));
  for (const z of [-0.43, 0, 0.43]) g.add(cajaS(1.2, 0.025, 0.14, mo, 0, 0.0125, z));
  for (const x of [-0.52, 0, 0.52]) for (const z of [-0.43, 0, 0.43]) g.add(cajaS(0.14, 0.1, 0.14, mo, x, 0.075, z));
  return g;
}
const bolsaT = lienzo(256, 320, (x, w, h) => { x.fillStyle = "#dcd9c8"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, h * 0.34, w, h * 0.3); x.fillStyle = "#efeee5"; x.font = F(900, 56); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("000", w / 2, h * 0.49); x.fillStyle = "#5ce611"; x.fillRect(0, h * 0.86, w, h * 0.05); });
// la caja de aceite (kraft con la botella dibujada) y el pack de agua crema liso
const botella = (x, cx, top, alto, ancho) => {
  x.fillStyle = "#efeee5"; x.strokeStyle = "#1f3254"; x.lineWidth = Math.max(6, ancho * 0.08);
  x.beginPath(); x.moveTo(cx - ancho * 0.16, top); x.lineTo(cx + ancho * 0.16, top); x.lineTo(cx + ancho * 0.16, top + alto * 0.18);
  x.quadraticCurveTo(cx + ancho * 0.5, top + alto * 0.26, cx + ancho * 0.5, top + alto * 0.4); x.lineTo(cx + ancho * 0.5, top + alto); x.lineTo(cx - ancho * 0.5, top + alto); x.lineTo(cx - ancho * 0.5, top + alto * 0.4);
  x.quadraticCurveTo(cx - ancho * 0.5, top + alto * 0.26, cx - ancho * 0.16, top + alto * 0.18); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = "#5ce611"; x.fillRect(cx - ancho * 0.5 + x.lineWidth / 2, top + alto * 0.55, ancho - x.lineWidth, alto * 0.22);
  x.fillStyle = "#1f3254"; x.fillRect(cx - ancho * 0.2, top - alto * 0.07, ancho * 0.4, alto * 0.08);
};
const kraftCara = (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, h * 0.06); x.fillRect(0, h * 0.94, w, h * 0.06); };
const cajaGrandeT = lienzo(512, 320, (x, w, h) => { kraftCara(x, w, h); for (const cx of [70, 150]) botella(x, cx, 70, 200, 66); x.fillStyle = "#16243d"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "ACEITE", 900, 86, 280); x.fillText("ACEITE", 210, 130); x.font = F(800, 50); x.fillText("1,5 L x 12", 212, 215); });
const cajaChicaT = lienzo(256, 320, (x, w, h) => { kraftCara(x, w, h); botella(x, w / 2, 50, 190, 92); });
const CAJA_A = { x: 0.48, y: 0.3, z: 0.24 };
const CAJA_MAT = (() => { const k = mat(C.kraft, 0.85); const ch = new THREE.MeshStandardMaterial({ map: cajaChicaT, roughness: 0.85 }), gr = new THREE.MeshStandardMaterial({ map: cajaGrandeT, roughness: 0.85 }); return [ch, ch, k, k, gr, gr]; })();
const CAJA_GEO = rbox(CAJA_A.x, CAJA_A.y, CAJA_A.z, 0.015, 2);
function crearCajaAceite() { const m = new THREE.Mesh(CAJA_GEO, CAJA_MAT); m.castShadow = true; m.receiveShadow = true; return m; }
const HARINA_MAT = (() => { const hm = new THREE.MeshStandardMaterial({ map: bolsaT, roughness: 0.9 }), pm = mat(0xdcd9c8, 0.9); return [pm, pm, hm, pm, hm, pm]; })();
function crearBolsaHarina() { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.36), HARINA_MAT); m.castShadow = true; m.receiveShadow = true; return m; }
const AGUA_M = mat(0xe6e3d4, 0.35);
function crearPackAgua() { const g = new THREE.Group(); g.add(caja(0.36, 0.3, 0.26, AGUA_M, 0, 0.15, 0, 0.03)); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.04, 10), M.navy3, -0.12 + i * 0.12, 0.32, -0.065 + j * 0.13)); return sombras(g); }
// las tres capas de un pallet de cliente: aceite, harina, agua (orden de llenado de la parte 2)
function cargarCapas(g, capas = 3) {
  const out = [[], [], []];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const c = crearCajaAceite(); c.position.set((i - 0.5) * 0.49, 0.15 + CAJA_A.y / 2, (j - 1.5) * 0.25); g.add(c); out[0].push(c); }
  if (capas > 1) for (let k = 0; k < 2; k++) for (let i = 0; i < 2; i++) { const b = crearBolsaHarina(); b.position.set(-0.26 + i * 0.52, 0.15 + CAJA_A.y + 0.08 + k * 0.16, (k ? -0.19 : 0.19)); g.add(b); out[1].push(b); }
  if (capas > 2) for (let i = 0; i < 3; i++) { const a = crearPackAgua(); a.position.set(-0.38 + i * 0.38, 0.15 + CAJA_A.y + 0.32, 0.0); g.add(a); out[2].push(a); }
  return out;
}
function cargaPallet(g, tipo) {
  const p = crearPallet(); g.add(p);
  if (tipo === 0) for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) g.add(cajaS(0.55, 0.42, 0.42, mat(k % 2 ? C.kraft : 0xbf9a62, 0.85), -0.29 + (i % 2) * 0.58, 0.36 + k * 0.43, -0.22 + Math.floor(i / 2) * 0.44));
  else if (tipo === 1) { for (let k = 0; k < 4; k++) for (let i = 0; i < 2; i++) g.add(mesh(new THREE.BoxGeometry(0.5, 0.16, 0.36), HARINA_MAT, -0.27 + i * 0.54, 0.23 + k * 0.16, 0)); }
  else if (tipo === 2) { const fm = mat(0x7fc46a, 0.25); for (let k = 0; k < 2; k++) g.add(cajaS(1.1, 0.42, 0.85, fm, 0, 0.36 + k * 0.43, 0)); }
  else { for (let i = 0; i < 6; i++) g.add(cajaS(0.36, 0.34, 0.4, mat(C.kraft, 0.85), -0.38 + (i % 3) * 0.38, 0.32, -0.2 + Math.floor(i / 3) * 0.42)); g.add(cajaS(1.1, 0.02, 0.8, mat(C.cr, 0.8), 0, 0.5, 0)); }
  return g;
}
function crearRack(largo, bahias) {
  const g = new THREE.Group();
  const bw = largo / bahias, niveles = [0.0, 1.55, 3.1, 4.65];
  const par = mat(C.navy3, 0.55);
  for (let i = 0; i <= bahias; i++) for (const z of [-0.5, 0.5]) g.add(cajaS(0.1, 6.2, 0.1, par, -largo / 2 + i * bw, 3.1, z));
  for (const y of niveles.slice(1)) for (const z of [-0.52, 0.52]) g.add(cajaS(largo, 0.14, 0.07, M.g, 0, y, z));
  for (let i = 0; i < bahias; i++) for (let n = 0; n < 4; n++) {
    if (az() < 0.1) continue;
    const pg = new THREE.Group(); pg.position.set(-largo / 2 + (i + 0.5) * bw, niveles[n] + (n ? 0.07 : 0), 0); pg.rotation.y = Math.PI / 2;
    cargaPallet(pg, Math.floor(az() * 4)); g.add(pg);
  }
  return g;
}
const Z_PARED = -7.4, DEP = new THREE.Group(); scene.add(DEP);
{
  const cremaP = mat(0xefeee5, 0.95, { emissive: 0xefeee5, emissiveIntensity: 0.16 }), P = 1.62, A = 3.7;
  const piso = mesh(new THREE.PlaneGeometry(24, 18), mat(0xb4b8bd, 0.92), 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; DEP.add(piso);
  for (const s of [-1, 1]) DEP.add(cajaS(9, 8, 0.3, cremaP, s * (P + 4.5), 4, Z_PARED));
  DEP.add(cajaS(P * 2, 8 - A, 0.3, cremaP, 0, A + (8 - A) / 2, Z_PARED));
  for (const s of [-1, 1]) DEP.add(caja(0.22, A, 0.42, M.navy2, s * P, A / 2, Z_PARED + 0.05, 0.02));
  DEP.add(caja(P * 2 + 0.6, 0.5, 0.52, M.navy2, 0, A, Z_PARED + 0.08, 0.04));
  for (const s of [-1, 1]) DEP.add(caja(0.24, 0.42, 0.16, M.goma, s * (P - 0.24), 1.0, Z_PARED + 0.2, 0.03));
  { const f = mesh(new THREE.PlaneGeometry(24, 0.34), M.g, 0, 0.004, Z_PARED + 1.1); f.rotation.x = -Math.PI / 2; f.castShadow = false; DEP.add(f); }
  for (const s of [-1, 1]) { const f = mesh(new THREE.PlaneGeometry(0.14, 9), M.g, s * 2.15, 0.003, -1.9); f.rotation.x = -Math.PI / 2; f.castShadow = false; DEP.add(f); }
  { const p = mesh(new THREE.PlaneGeometry(14, 14), mat(0xa8a499, 0.92), 0, -0.01, Z_PARED - 7); p.rotation.x = -Math.PI / 2; p.castShadow = false; DEP.add(p); const c = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshBasicMaterial({ color: 0xdfe8ee, toneMapped: false })); c.position.set(0, 4, Z_PARED - 13); DEP.add(c); }
  semilla = 41; for (const s of [-1, 1]) { const r = crearRack(4.6, 3); r.position.set(s * 4.75, 0, Z_PARED + 1.1); DEP.add(r); }
  // el zócalo navy de la pared
  for (const s of [-1, 1]) DEP.add(caja(9, 0.3, 0.06, M.navy2, s * (P + 4.6), 0.15, Z_PARED + 0.18, 0.01));
  DEP.traverse((o) => { if (o.isMesh && o.position.y > 5) o.castShadow = false; });
}
fusionar(DEP);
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
const CJ = { L: 5.2, W: 2.4, H: 2.4, piso: 1.15 };
const cajaKraftT = lienzo(512, 400, (x, w, h) => {
  x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, h * 0.07); x.fillRect(0, h * 0.93, w, h * 0.07);
  x.fillStyle = "#b8935a"; x.fillRect(w / 2 - 34, 0, 68, h);
});
const KRAFT_M = (() => { const k = mat(C.kraft, 0.85), f = new THREE.MeshStandardMaterial({ map: cajaKraftT, roughness: 0.85 }); return [k, k, k, k, f, k]; })();
const KRAFT_G = rbox(0.5, 0.38, 0.4, 0.015, 2);
const cajaMarta = () => { const m = new THREE.Mesh(KRAFT_G, KRAFT_M); m.castShadow = true; m.receiveShadow = true; return m; };
const ladoCamT = lienzo(1600, 320, (x, w, h) => {
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill();
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA RUBÉN", 900, 170, w - 140); x.fillText("DISTRIBUIDORA RUBÉN", w / 2, h * 0.44);
  x.fillStyle = "#5ce611"; x.font = F(800, 64); x.fillText("MAYORISTA · REPARTO", w / 2, h * 0.84);
});
function crearCamion() {
  const g = new THREE.Group(), cue = mat(C.cr, 0.55), fr = M.navy3, vid = mat(0x8fb4d6, 0.12, { metalness: 0.2 });
  const { L, W: CW, H, piso } = CJ;
  // la caja: piso, paredes, techo, el frente; adentro, crema más oscuro
  g.add(caja(CW, 0.12, L, M.navy3, 0, piso - 0.06, L / 2));
  g.add(caja(0.08, H, L, cue, -CW / 2 + 0.04, piso + H / 2, L / 2, 0.02)); g.add(caja(0.08, H, L, cue, CW / 2 - 0.04, piso + H / 2, L / 2, 0.02));
  g.add(caja(CW, 0.08, L, cue, 0, piso + H - 0.04, L / 2, 0.02)); g.add(caja(CW, H, 0.08, cue, 0, piso + H / 2, L - 0.04, 0.02));
  for (const s of [-1, 1]) { const p = mesh(new THREE.PlaneGeometry(L - 0.12, H - 0.14), mat(0xcfccbd, 0.9), s * (CW / 2 - 0.085), piso + H / 2, L / 2); p.rotation.y = -s * Math.PI / 2; g.add(p); }
  g.add(mesh(new THREE.PlaneGeometry(CW - 0.18, H - 0.14), mat(0xc4c1b2, 0.9), 0, piso + H / 2, L - 0.085));
  { const p = mesh(new THREE.PlaneGeometry(CW - 0.16, L - 0.12), mat(0x8a6a4a, 0.85), 0, piso + 0.002, L / 2); p.rotation.x = -Math.PI / 2; g.add(p); }
  // la franja verde y el panel navy con el nombre (a los dos lados)
  for (const s of [-1, 1]) {
    g.add(caja(0.02, 0.16, L - 0.2, M.g, s * (CW / 2 + 0.005), piso + 0.32, L / 2, 0.01));
    const pn = plano(3.4, 0.68, ladoCamT, s * (CW / 2 + 0.012), piso + H * 0.6, L / 2 + 0.2); pn.rotation.y = s * Math.PI / 2; g.add(pn);
  }
  // el marco de atrás, el paragolpes, las luces traseras
  g.add(caja(CW + 0.06, 0.12, 0.12, fr, 0, piso + H, 0.02, 0.02)); for (const s of [-1, 1]) g.add(caja(0.12, H + 0.1, 0.12, fr, s * CW / 2, piso + H / 2, 0.02, 0.02));
  g.add(caja(CW + 0.1, 0.18, 0.2, M.navy, 0, piso - 0.2, 0.0, 0.03));
  for (const s of [-1, 1]) g.add(caja(0.22, 0.12, 0.04, M.red, s * (CW / 2 - 0.25), piso - 0.2, -0.11, 0.02));
  // las dos hojas de atrás (bisagras en los bordes): verde de marca por dentro no, crema con la manija navy
  const puertas = [-1, 1].map((s) => {
    const p = new THREE.Group(); p.position.set(s * CW / 2, piso, -0.04); g.add(p);
    p.add(caja(CW / 2 - 0.02, H - 0.04, 0.06, cue, -s * (CW / 4), H / 2, -0.03, 0.02));
    p.add(caja(0.04, H - 0.3, 0.03, M.navy3, -s * (CW / 2 - 0.12), H / 2, -0.07, 0.01));
    for (const y of [0.4, H - 0.4]) p.add(caja(0.1, 0.12, 0.05, M.navy, -s * 0.02, y, -0.06, 0.01));
    p.add(caja(CW / 2 - 0.1, 0.16, 0.02, M.g, -s * (CW / 4), 0.32, -0.065, 0.01));
    p.userData.s = s; return p;
  });
  // la cabina (navy3): el cuerpo, el capó corto, parabrisas y ventanillas, la parrilla, los faros, los espejos
  const CZ = L + 0.15;
  g.add(caja(CW, 1.6, 1.8, fr, 0, 1.75, CZ + 0.9, 0.16));
  g.add(caja(CW, 0.8, 0.5, fr, 0, 0.95, CZ + 1.9, 0.12));
  g.add(caja(CW - 0.3, 0.86, 0.04, vid, 0, 2.05, CZ + 1.81, 0.02));
  for (const s of [-1, 1]) { const v = caja(0.04, 0.7, 0.9, vid, s * (CW / 2 + 0.002), 2.08, CZ + 1.15, 0.02); g.add(v); }
  g.add(caja(CW - 0.5, 0.36, 0.04, M.navy, 0, 1.0, CZ + 2.16, 0.02));
  for (let i = 0; i < 4; i++) g.add(caja(CW - 0.6, 0.03, 0.02, M.navy2, 0, 0.88 + i * 0.08, CZ + 2.185, 0.005));
  for (const s of [-1, 1]) { g.add(caja(0.34, 0.18, 0.05, mat(0xf6f3e6, 0.3, { emissive: 0xf6f3e6, emissiveIntensity: 0.25 }), s * (CW / 2 - 0.3), 1.05, CZ + 2.17, 0.03)); }
  g.add(caja(CW + 0.1, 0.22, 0.18, M.navy, 0, 0.6, CZ + 2.18, 0.04));
  for (const s of [-1, 1]) { g.add(caja(0.05, 0.05, 0.36, M.navy, s * (CW / 2 + 0.14), 2.1, CZ + 1.75, 0.01)); g.add(caja(0.06, 0.34, 0.18, M.navy, s * (CW / 2 + 0.3), 2.1, CZ + 1.6, 0.03)); }
  // las ruedas (goma + llanta)
  for (const s of [-1, 1]) for (const z of [1.0, 2.15, CZ + 1.2]) { g.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 22), M.goma, s * (CW / 2 - 0.2), 0.5, z).rotateZ(Math.PI / 2)); g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.38, 14), M.gris, s * (CW / 2 - 0.2), 0.5, z).rotateZ(Math.PI / 2)); }
  for (const s of [-1, 1]) g.add(caja(0.3, 0.12, 0.6, M.navy, s * (CW / 2 - 0.05), 0.62, CZ + 0.4, 0.02));   // el escalón de la cabina
  // la carga: 6 cajas kraft "MARTA" al fondo de la caja (vuelven en P6b) y unas cajas sueltas más
  const carga = [];
  g.userData = { puertas, carga };
  return sombras(g);
}
// la zorra del chofer (de dist-cliente-grande): dos ruedas, la pala, las cajas kraft
function crearZorra(n = 3) {
  const g = new THREE.Group(), gm = mat(0x8d97a8, 0.4, { metalness: 0.35 });
  for (const s of [-1, 1]) g.add(caja(0.04, 1.2, 0.04, gm, s * 0.2, 0.62, -0.02, 0.01));
  g.add(caja(0.44, 0.03, 0.04, gm, 0, 1.2, -0.02, 0.01)); g.add(caja(0.46, 0.02, 0.24, gm, 0, 0.03, 0.12, 0.005));
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16), M.goma, s * 0.25, 0.1, -0.05).rotateZ(Math.PI / 2));
  const cajas = [];
  for (let i = 0; i < n; i++) { const c = cajaMarta(); c.position.set(0, 0.23 + i * 0.39, 0.16); g.add(c); cajas.push(c); }
  g.userData.cajas = cajas;
  return sombras(g);
}
const camion = crearCamion(); scene.add(camion); camion.position.set(0, 0, Z_PARED + 0.12); camion.rotation.y = Math.PI; const puertasCam = camion.userData.puertas;
const CAMION_PISO = CJ.piso;
function ponerPuertas(a) { for (const p of puertasCam) p.rotation.y = p.userData.s * -a; }
{ const G_ = [...puertasCam]; const cuerpo = new THREE.Group(); for (const o of [...camion.children]) if (!G_.includes(o)) cuerpo.add(o); camion.add(cuerpo); fusionar(cuerpo); }
