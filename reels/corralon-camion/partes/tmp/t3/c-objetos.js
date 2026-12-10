
// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
M.arenaO = mat(0xc9a86a, 0.95, { flatShading: true });                    // la arena ocre (la de la obra)
M.balasto = mat(0xd9cfb4, 0.95); M.cuneta = mat(0xb9b09a, 0.95); M.pasto = mat(0xbfc0a2, 0.95);
M.bloque = mat(0xb8b6ad, 0.9); M.bloque2 = mat(0xa9a79f, 0.9);
M.euTronco = mat(0xd8d2c2, 0.85); M.euCorteza = mat(0x9a7b5a, 0.9); M.euCopa = mat(0x7d8f7f, 0.9, { flatShading: true }); M.euCopa2 = mat(0x6d8070, 0.9, { flatShading: true });
M.lona = mat(0x2c4268, 0.8); M.balde = mat(0xe3dfd2, 0.6); M.pala = mat(0x8a8f98, 0.45, { metalness: 0.35 });
// ---- el eucalipto low-poly: tronco alto y claro con tiras de corteza que se pelan, ramas altas, copa alta e irregular de
// mechones colgantes verde gris. Origen en el pie del tronco; alto total ~h ----
function crearEucalipto(h = 11, sem = 1) {
  const g = new THREE.Group(); semilla = 101 + sem * 37;
  const tr = cil(0.2, 0.34, h * 0.72, M.euTronco, 9); tr.position.y = h * 0.36; tr.rotation.z = (az() - 0.5) * 0.06; g.add(tr);
  // las tiras de corteza (bandas marrones que cuelgan del tronco)
  for (let i = 0; i < 7; i++) { const a = az() * Math.PI * 2, y = h * (0.12 + az() * 0.45), L = 0.6 + az() * 0.9; const s = caja(0.09, L, 0.025, M.euCorteza, Math.sin(a) * 0.27, y, Math.cos(a) * 0.27, 0.01); s.rotation.y = a; s.rotation.x = (az() - 0.5) * 0.25; g.add(s); }
  // las ramas que arrancan alto
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + az(), r = cil(0.06, 0.11, h * 0.3, M.euTronco, 6); r.position.set(Math.sin(a) * 0.5, h * 0.7, Math.cos(a) * 0.5); r.rotation.set(Math.cos(a) * 0.55, 0, -Math.sin(a) * 0.55); g.add(r); }
  // la copa: mechones altos (icosaedros estirados) y colgantes (conos hacia abajo)
  const ico = new THREE.IcosahedronGeometry(1, 1);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + az() * 0.6, rr = 0.6 + az() * 1.0;
    const m = mesh(ico, i % 2 ? M.euCopa : M.euCopa2, Math.sin(a) * rr, h * (0.74 + az() * 0.16), Math.cos(a) * rr);
    m.scale.set(1.2 + az() * 0.6, 1.7 + az() * 0.9, 1.2 + az() * 0.6); m.rotation.y = az() * 3; g.add(m);
  }
  const cono = new THREE.ConeGeometry(0.45, 1.6, 6);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + az(), rr = 1.3 + az() * 0.8; const m = mesh(cono, M.euCopa, Math.sin(a) * rr, h * (0.62 + az() * 0.1), Math.cos(a) * rr); m.rotation.x = Math.PI; m.rotation.z = (az() - 0.5) * 0.3; m.scale.set(1, 0.8 + az() * 0.6, 1); g.add(m); }
  g.rotation.y = az() * Math.PI * 2;
  return g;
}
// ---- la pala (mango de madera, puño, hoja gris) · origen en la punta de la hoja; el mango sube por +y ----
function crearPala() {
  const g = new THREE.Group();
  const hoja = caja(0.24, 0.3, 0.025, M.pala, 0, 0.15, 0, 0.03); hoja.scale.set(1, 1, 1); g.add(hoja);
  g.add(mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.12, 10), M.pala, 0, 0.34, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 10), M.madera, 0, 0.88, 0));
  g.add(caja(0.15, 0.035, 0.035, M.navy, 0, 1.4, 0, 0.012));
  return sombras(g);
}
// ---- el balde (dado vuelta es el asiento de Pepe) ----
function crearBalde(arriba = false) {
  const g = new THREE.Group();
  const b = mesh(new THREE.CylinderGeometry(arriba ? 0.17 : 0.2, arriba ? 0.2 : 0.17, 0.36, 22), M.balde, 0, 0.18, 0); g.add(b);
  const ar = mesh(new THREE.TorusGeometry(arriba ? 0.17 : 0.2, 0.012, 6, 24), M.cr3, 0, arriba ? 0.0 : 0.36, 0); ar.rotation.x = Math.PI / 2; g.add(ar);
  return sombras(g);
}
// ---- la hormigonera: tambor crema con bandas navy sobre un caballete con dos ruedas; el tambor gira ----
function crearHormigonera() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const p = caja(0.06, 0.9, 0.06, M.navy3, s * 0.35, 0.45, 0, 0.01); p.rotation.z = s * 0.15; g.add(p); const r = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 18), M.goma, s * 0.5, 0.2, -0.35); r.rotation.z = Math.PI / 2; g.add(r); }
  g.add(caja(0.9, 0.06, 0.06, M.navy3, 0, 0.2, -0.35, 0.01));
  const eje = new THREE.Group(); eje.position.set(0, 0.95, 0); eje.rotation.x = -0.55; g.add(eje);
  const prof = [[0.05, -0.45], [0.38, -0.4], [0.46, -0.1], [0.42, 0.18], [0.24, 0.48], [0.2, 0.52]].map(([r, y]) => new THREE.Vector2(r, y));
  const tambor = mesh(new THREE.LatheGeometry(prof, 20), M.cr, 0, 0, 0); tambor.material = mat(C.cr, 0.6, { side: THREE.DoubleSide }); eje.add(tambor);
  for (const [y, r] of [[-0.25, 0.43], [0.05, 0.465]]) { const b = mesh(new THREE.TorusGeometry(r, 0.025, 6, 24), M.navy3, 0, y, 0); b.rotation.x = Math.PI / 2; eje.add(b); }
  g.add(caja(0.2, 0.25, 0.2, M.navy3, 0.0, 0.62, -0.32, 0.02));   // el motor
  g.userData.eje = eje; g.userData.tambor = tambor;
  return sombras(g);
}
// ---- el camión volcador navy "MATERIALES GUSTAVO" (cabina adelante con el interior hueco, batea que se inclina) ----
// local: mira a -z; origen en el piso debajo del centro de la cabina; la cabina de z -1,2 a +0,9; la batea de +1,1 a +5,0
const CAMION = { cab: { z0: -1.2, z1: 0.9, w: 2.3, piso: 1.05, techo: 2.95 }, bat: { z0: 1.15, z1: 5.0, w: 2.3, y: 1.22, h: 0.95 } };
const cartelCamT = lienzo(1200, 200, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MATERIALES GUSTAVO", 900, 130, w - 60); x.fillText("MATERIALES GUSTAVO", w / 2, h / 2 + 4); x.fillStyle = "#5ce611"; x.fillRect(60, h - 22, w - 120, 12); });
function crearCamionVolcador() {
  const g = new THREE.Group(), { cab: K, bat: B } = CAMION;
  const mc = mat(0x1f3254, 0.45, { metalness: 0.2 }), mc2 = mat(0x2c4268, 0.55), cuero = mat(0x34507a, 0.65), mt = mat(0x2c4268, 0.6);
  // el chasis y los guardabarros
  g.add(caja(1.5, 0.3, 6.3, M.navy, 0, 0.85, 1.85, 0.03));
  for (const z of [-0.45, 3.6, 4.55]) for (const s of [-1, 1]) {
    const r = mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.38, 26), M.goma, s * 0.95, 0.52, z); r.rotation.z = Math.PI / 2; g.add(r);
    const ll = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.39, 18), M.cr3, s * 0.95, 0.52, z); ll.rotation.z = Math.PI / 2; g.add(ll);
  }
  for (const s of [-1, 1]) g.add(caja(0.45, 0.08, 2.0, M.navy, s * 0.95, 1.1, 4.1, 0.02));
  // LA CABINA (paneles: el interior se ve desde el asiento del acompañante y la cámara sale por el parabrisas)
  const cab = new THREE.Group(); g.add(cab);
  const L = K.z1 - K.z0, cz = (K.z0 + K.z1) / 2, H = K.techo - K.piso;
  cab.add(caja(K.w, 0.1, L, M.navy, 0, K.piso, cz, 0.02));                                   // el piso
  cab.add(caja(K.w + 0.04, 0.12, L + 0.04, mc, 0, K.techo + 0.05, cz, 0.04));                 // el techo
  cab.add(caja(K.w, H, 0.08, mc, 0, K.piso + H / 2, K.z1, 0.02));                             // la pared de atrás
  cab.add(caja(K.w, 0.85, 0.12, mc, 0, K.piso + 0.42, K.z0, 0.03));                          // el frente, abajo del parabrisas
  cab.add(caja(K.w, 0.12, 0.12, mc, 0, K.techo - 0.06, K.z0, 0.02));                          // el marco de arriba
  for (const s of [-1, 1]) {
    const pil = caja(0.14, H - 0.9, 0.14, mc, s * (K.w / 2 - 0.07), K.piso + 0.9 + (H - 0.9) / 2, K.z0 + 0.03, 0.02); pil.rotation.x = 0.06; cab.add(pil);   // los parantes del parabrisas
    cab.add(caja(0.08, 0.92, L, mc, s * K.w / 2, K.piso + 0.46, cz, 0.02));                   // la puerta, abajo
    cab.add(caja(0.09, 0.07, L, mc2, s * K.w / 2, K.piso + 0.92, cz, 0.01));                  // el borde de la ventanilla
    cab.add(caja(0.1, H - 0.92, 0.12, mc, s * K.w / 2, K.piso + 0.92 + (H - 0.92) / 2, K.z1 - 0.06, 0.02));   // el parante de atrás
    // el nombre en la puerta (por afuera)
    const p = plano(1.3, 0.22, cartelCamT, s * (K.w / 2 + 0.045), K.piso + 0.52, cz); p.rotation.y = s * Math.PI / 2; cab.add(p);
    // el espejo
    const es = caja(0.06, 0.32, 0.18, M.navy, s * (K.w / 2 + 0.3), K.piso + 1.35, K.z0 + 0.15, 0.02); cab.add(es); cab.add(caja(0.3, 0.03, 0.03, M.navy, s * (K.w / 2 + 0.15), K.piso + 1.45, K.z0 + 0.15, 0.01));
  }
  // el frente: parrilla, faros, paragolpes
  cab.add(caja(1.6, 0.36, 0.04, M.navy, 0, K.piso + 0.3, K.z0 - 0.07, 0.02));
  for (const s of [-1, 1]) cab.add(caja(0.3, 0.16, 0.05, mat(0xfffbea, 0.2, { emissive: 0xfff4d0, emissiveIntensity: 0.4 }), s * 0.85, K.piso + 0.3, K.z0 - 0.08, 0.03));
  cab.add(caja(K.w + 0.1, 0.24, 0.2, M.navy, 0, 0.82, K.z0 - 0.05, 0.04));
  // adentro: el tablero, el volante, la palanca, los asientos
  cab.add(caja(K.w - 0.1, 0.42, 0.45, mt, 0, K.piso + 0.62, K.z0 + 0.3, 0.05));
  { const tp = caja(K.w - 0.1, 0.06, 0.4, mat(0x24385c, 0.7), 0, K.piso + 0.84, K.z0 + 0.32, 0.02); tp.rotation.x = 0.12; cab.add(tp); }
  for (const [x, r] of [[-0.72, 0.06], [-0.55, 0.05]]) { const re = mesh(new THREE.CircleGeometry(r, 24), M.cr, x, K.piso + 0.78, K.z0 + 0.535); cab.add(re); }
  const vol = new THREE.Group(); vol.position.set(-0.55, K.piso + 0.92, K.z0 + 0.62); vol.rotation.x = -1.05; cab.add(vol);
  vol.add(mesh(new THREE.TorusGeometry(0.21, 0.03, 10, 36), M.goma, 0, 0, 0));
  for (const a of [0, 2.1, 4.2]) { const r = caja(0.03, 0.19, 0.02, M.cr3, Math.sin(a) * 0.095, -Math.cos(a) * 0.095, 0, 0.008); r.rotation.z = a; vol.add(r); }
  cab.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.4, 10), M.navy, -0.55, K.piso + 0.72, K.z0 + 0.5).rotateX(0.6));
  for (const x of [-0.55, 0.55]) { cab.add(caja(0.62, 0.14, 0.55, cuero, x, K.piso + 0.45, 0.4, 0.05)); cab.add(caja(0.62, 0.9, 0.14, cuero, x, K.piso + 0.95, 0.76, 0.06)); cab.add(caja(0.4, 0.38, 0.45, M.navy, x, K.piso + 0.2, 0.4, 0.03)); }
  // el soporte del celular en el tablero (en el medio, a mano del chofer)
  cab.add(caja(0.12, 0.03, 0.06, M.navy, -0.05, K.piso + 0.9, K.z0 + 0.38, 0.01));
  // el parasol del chofer (plano navy) con la hoja de reparto sujeta con un broche
  const para = new THREE.Group(); para.position.set(-0.55, K.techo - 0.12, K.z0 + 0.22); para.rotation.x = -1.05; cab.add(para);
  para.add(caja(0.62, 0.3, 0.03, mc2, 0, -0.15, 0, 0.02));
  g.userData.parasol = para; g.userData.vol = vol;
  // LA BATEA: pivota en el borde de atrás (z1, y)
  const piv = new THREE.Group(); piv.position.set(0, B.y, B.z1); g.add(piv);
  const bat = new THREE.Group(); bat.position.set(0, 0, -B.z1); piv.add(bat);
  const BL = B.z1 - B.z0, bz = (B.z0 + B.z1) / 2;
  bat.add(caja(B.w, 0.1, BL, mc, 0, B.y + 0.05, bz, 0.02));
  for (const s of [-1, 1]) { bat.add(caja(0.08, B.h, BL, mc, s * B.w / 2, B.y + B.h / 2, bz, 0.02)); bat.add(caja(0.12, 0.1, BL + 0.06, M.cr, s * B.w / 2, B.y + B.h, bz, 0.02)); for (let k = 0; k < 4; k++) bat.add(caja(0.04, B.h - 0.15, 0.06, mc2, s * (B.w / 2 + 0.04), B.y + B.h / 2, B.z0 + 0.5 + k * 0.95, 0.01)); }
  bat.add(caja(B.w, B.h + 0.25, 0.1, mc, 0, B.y + (B.h + 0.25) / 2, B.z0, 0.02));
  bat.add(caja(B.w + 0.1, 0.1, 0.14, M.cr, 0, B.y + B.h + 0.25, B.z0, 0.02));
  bat.add(caja(B.w, B.h * 0.9, 0.08, mc, 0, B.y + B.h * 0.45, B.z1, 0.02));   // la compuerta de atrás
  for (const s of [-1, 1]) { const p = plano(2.4, 0.38, cartelCamT, s * (B.w / 2 + 0.05), B.y + B.h * 0.5, bz); p.rotation.y = s * Math.PI / 2; bat.add(p); }
  // la carga de arena (una montaña achatada), que se achica cuando descarga
  const carga = mesh(new THREE.ConeGeometry(1.0, 0.75, 10), M.arenaO, 0, B.y + 0.42, bz); carga.scale.set(1.08, 1, 1.75); bat.add(carga);
  const base = caja(B.w - 0.14, 0.38, BL - 0.14, M.arenaO, 0, B.y + 0.28, bz, 0.03); bat.add(base);
  g.userData.piv = piv; g.userData.carga = [carga, base]; g.userData.compuerta = bat.children[bat.children.length - 5];
  return sombras(g);
}
// carga 0..1 (1 llena) e inclinación 0..1 de la batea
function ponerBatea(cam, incl, carga) {
  cam.userData.piv.rotation.x = incl * 0.85;
  const [c, b] = cam.userData.carga; c.visible = carga > 0.02; b.visible = carga > 0.02;
  c.scale.set(1.08, Math.max(0.01, carga), 1.75); b.scale.y = Math.max(0.05, carga);
}
// ---- la hoja de reparto escrita a mano (Caveat, birome navy) sujeta al parasol ----
const HJ = { W: 900, H: 1260 };
const hojaRepT = lienzo(HJ.W, HJ.H, (x, w, h) => {
  x.fillStyle = "#f4f1e6"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#b9c3d3"; x.lineWidth = 4; for (let y = 260; y < h - 30; y += 150) { x.beginPath(); x.moveTo(30, y); x.lineTo(w - 30, y); x.stroke(); }
  x.fillStyle = "#16243d"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 62); x.fillText("REPARTO · MARTES", 44, 110);
  x.fillStyle = "#16243d"; x.fillRect(30, 170, w - 60, 7);
  const T2 = "#22325a"; x.fillStyle = T2;
  x.font = CAV(108); x.fillText("1. Mónica · arena 3 m³", 40, 240);
  x.font = CAV(96); x.fillText("camino viejo,", 80, 380);
  x.font = CAV(112); x.fillText("después del eucalipto", 40, 520);
  x.strokeStyle = "#c7655b"; x.lineWidth = 9; x.lineCap = "round"; for (const dy of [0, 22]) { x.beginPath(); x.moveTo(40, 580 + dy); x.bezierCurveTo(300, 572 + dy, 600, 590 + dy, 860, 576 + dy); x.stroke(); }
  x.fillStyle = T2; x.font = CAV(96); x.fillText("2. Rulo · 20 portland", 40, 700); x.fillText("la casa del perro", 80, 830);
  x.fillText("3. Susana · 2 m³ arena", 40, 960); x.fillText("frente a la cancha", 80, 1090);
  x.fillStyle = "rgba(140,138,128,0.14)"; x.beginPath(); x.ellipse(760, 1180, 120, 50, 0.3, 0, 7); x.fill();
});
const HOJA = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42), new THREE.MeshStandardMaterial({ map: hojaRepT, roughness: 0.85, side: THREE.DoubleSide }));
// ---- el celular del chofer en el soporte y los celulares en la mano (pantallas que se redibujan) ----
const celCaT = lienzo(400, 810, () => {}); const CEL_CA = crearCelular(celCaT, C.navy3, 0.08, 0.162);
const celGuT = lienzo(400, 810, () => {}); const CEL_GU = crearCelular(celGuT, C.navy, 0.08, 0.162); scene.add(CEL_GU);
const celMoT = lienzo(400, 810, () => {}); const CEL_MO = crearCelular(celMoT, C.navy3, 0.08, 0.162); scene.add(CEL_MO);
const celCaMT = lienzo(400, 810, () => {}); const CEL_CAM = crearCelular(celCaMT, C.navy3, 0.08, 0.162); scene.add(CEL_CAM);   // el de Cacho en la mano (Q4)
// el tubo del teléfono de pared (crema) y la base en la pared del galpón
const TUBO = new THREE.Group(); scene.add(TUBO);
{ const m = mat(0xefeee5, 0.5); TUBO.add(caja(0.05, 0.2, 0.045, m, 0, 0, 0, 0.02)); TUBO.add(caja(0.065, 0.06, 0.06, m, 0, 0.11, 0.02, 0.02)); TUBO.add(caja(0.065, 0.06, 0.06, m, 0, -0.11, 0.02, 0.02)); sombras(TUBO); }
// ---- el pin 3D (gota verde de marca con el punto crema) ----
function crearPin(R = 0.5) {
  const g = new THREE.Group(), mg = mat(C.g, 0.4, { emissive: 0x2a6a08, emissiveIntensity: 0.25 });
  const s = mesh(new THREE.SphereGeometry(R, 28, 20), mg, 0, R * 1.6, 0); g.add(s);
  const c = mesh(new THREE.ConeGeometry(R * 0.78, R * 1.5, 28), mg, 0, R * 0.75, 0); c.rotation.x = Math.PI; g.add(c);
  const p = mesh(new THREE.SphereGeometry(R * 0.38, 18, 14), M.cr, 0, R * 1.65, R * 0.72); p.scale.z = 0.4; g.add(p);
  const p2 = p.clone(); p2.position.z = -R * 0.72; g.add(p2);
  const b = mesh(new THREE.TorusGeometry(R * 1.02, R * 0.07, 8, 32), M.navy, 0, R * 1.6, 0); g.add(b);
  return sombras(g);
}
