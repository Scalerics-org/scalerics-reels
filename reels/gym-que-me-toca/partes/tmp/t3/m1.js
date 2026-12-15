
// =====================================================================================================
// LA SALA DE MUSCULACIÓN de Estudio Mauro: la caja de la sala de spinning de gym-cupo (pared navy, piso de goma, tira verde)
// sin bicis ni tarima; espejo largo en la pared de adelante, rack de mancuernas, banco, rack de sentadilla, pesas rusas,
// cajón, colchonetas, y el MOSTRADOR (adelante a la derecha) con la caja de zapatos de las fichas.
// =====================================================================================================
const C2 = { pared: 0x0b1220, lado: 0x16243d, piso: 0x3a3f4a, gris: 0xb9bec4, verdeApagado: 0x365f28 };
const SET = new THREE.Group(); scene.add(SET);
const XL = -3.4, XR = 3.4, ZF = -5.2, ZB = 3.2, HW = 3.2;     // paredes: izquierda (-x), derecha (+x), adelante (espejo y mostrador), fondo
const MOS = { x0: 0.95, x1: 3.05, z0: -4.15, z1: -3.6, Y: 0.86 };   // el mostrador (Mauro del lado de la pared)
const MATP = { x: -0.1, z: -0.75 };                          // la colchoneta de la plancha de Nacho
const BANCO = { x: -1.55, z: -2.75, h: 0.3 };
M.grafito = mat(C2.piso, 0.9); M.goma = mat(0x23262c, 0.85); M.gris = mat(C2.gris, 0.35, { metalness: 0.4 }); M.verdeA = mat(C2.verdeApagado, 0.7);
M.tira = new THREE.MeshBasicMaterial({ color: 0x5ce611 }); M.panel = new THREE.MeshBasicMaterial({ color: 0xf3f1e6 });
M.hierro = mat(0x151b27, 0.45, { metalness: 0.3 });
function crearMancuerna(r = 0.07, color = M.hierro) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(r, r, 0.075, 6).rotateX(Math.PI / 2), color, 0, 0, s * 0.085));
  g.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 10).rotateX(Math.PI / 2), M.cr2, 0, 0, 0));
  return sombras(g);
}
{
  // el piso de goma grafito con las juntas navy (baldosas de 1 m) y dos franjas crema
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#3a3f4a"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f2533"; x.fillRect(0, 0, w, 10); x.fillRect(0, 0, 10, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(XR - XL, ZB - ZF);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  for (const z of [-3.2, 1.35]) { const f = mesh(new THREE.PlaneGeometry(XR - XL, 0.14), mat(0xd9d7c9, 0.9), 0, 0.004, z); f.rotation.x = -Math.PI / 2; f.castShadow = false; SET.add(f); }
  // paredes
  const pared = (w, x, z, ry, m) => { const p = mesh(new THREE.PlaneGeometry(w, HW), m, x, HW / 2, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  pared(XR - XL, 0, ZF, 0, mat(C2.pared, 0.85)); pared(XR - XL, 0, ZB, Math.PI, mat(C2.pared, 0.85));
  pared(ZB - ZF, XL, (ZF + ZB) / 2, Math.PI / 2, mat(C2.lado, 0.85)); pared(ZB - ZF, XR, (ZF + ZB) / 2, -Math.PI / 2, mat(C2.lado, 0.85));
  const te = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshBasicMaterial({ color: 0x1f3254 }), 0, HW, (ZF + ZB) / 2); te.rotation.x = Math.PI / 2; te.castShadow = false; SET.add(te);
  for (const z of [-2.6, 0.6]) { const p = mesh(new THREE.PlaneGeometry(2.4, 1.0), M.panel, 0, HW - 0.01, z); p.rotation.x = Math.PI / 2; p.castShadow = false; SET.add(p); }
  // la franja diagonal crema en la pared del fondo y en las de los costados
  { const f = mesh(new THREE.PlaneGeometry(9, 0.6), mat(0xefeee5, 0.85), 0, 1.35, ZB - 0.006); f.rotation.set(0, Math.PI, -0.42); f.castShadow = false; SET.add(f); }
  for (const [x, ry] of [[XL + 0.006, Math.PI / 2], [XR - 0.006, -Math.PI / 2]]) { const f = mesh(new THREE.PlaneGeometry(8.4, 0.5), mat(0xefeee5, 0.85), x, 1.75, (ZF + ZB) / 2); f.rotation.set(0, ry, 0); f.castShadow = false; SET.add(f); }
  // la tira de luz verde y el zócalo
  for (const [w, x, z, ry] of [[XR - XL, 0, ZF + 0.04, 0], [XR - XL, 0, ZB - 0.04, 0], [ZB - ZF, XL + 0.04, (ZF + ZB) / 2, Math.PI / 2], [ZB - ZF, XR - 0.04, (ZF + ZB) / 2, Math.PI / 2]]) { const b = mesh(new THREE.BoxGeometry(w, 0.06, 0.06), M.tira, x, HW - 0.16, z); b.rotation.y = ry; b.castShadow = false; SET.add(b); }
  for (const [w, x, z, ry] of [[XR - XL, 0, ZF + 0.02, 0], [XR - XL, 0, ZB - 0.02, 0], [ZB - ZF, XL + 0.02, (ZF + ZB) / 2, Math.PI / 2], [ZB - ZF, XR - 0.02, (ZF + ZB) / 2, Math.PI / 2]]) { const b = caja(w, 0.1, 0.03, M.navy3, x, 0.05, z, 0.01); b.rotation.y = ry; SET.add(b); }
  // ---- el espejo largo (pared de adelante, a la izquierda del mostrador): plano claro con dos brillos en diagonal, marco navy3 ----
  const EX0 = -3.15, EX1 = 0.55, EY0 = 0.3, EY1 = 2.3;
  const espT = lienzo(1024, 512, (x, w, h) => { x.fillStyle = "#b9c6d2"; x.fillRect(0, 0, w, h); x.fillStyle = "#a9b7c5"; x.fillRect(0, h * 0.78, w, h * 0.22); x.fillStyle = "#d3dde6"; for (const x0 of [150, 620]) { x.beginPath(); x.moveTo(x0, h); x.lineTo(x0 + 130, h); x.lineTo(x0 + 330, 0); x.lineTo(x0 + 200, 0); x.closePath(); x.fill(); } x.fillStyle = "#dde5ec"; x.beginPath(); x.moveTo(330, h); x.lineTo(370, h); x.lineTo(570, 0); x.lineTo(530, 0); x.closePath(); x.fill(); });
  const esp = mesh(new THREE.PlaneGeometry(EX1 - EX0, EY1 - EY0), new THREE.MeshStandardMaterial({ map: espT, roughness: 0.35 }), (EX0 + EX1) / 2, (EY0 + EY1) / 2, ZF + 0.03); esp.castShadow = false; SET.add(esp);
  SET.add(caja(EX1 - EX0 + 0.12, 0.07, 0.06, M.navy3, (EX0 + EX1) / 2, EY1 + 0.03, ZF + 0.04, 0.01)); SET.add(caja(EX1 - EX0 + 0.12, 0.07, 0.06, M.navy3, (EX0 + EX1) / 2, EY0 - 0.03, ZF + 0.04, 0.01));
  for (const x of [EX0 - 0.03, EX1 + 0.03, (EX0 + EX1) / 2]) SET.add(caja(0.06, EY1 - EY0 + 0.1, 0.06, M.navy3, x, (EY0 + EY1) / 2, ZF + 0.04, 0.01));
  // ---- el rack de mancuernas frente al espejo: dos estantes inclinados, 6 pares (cabezas hexagonales navy, agarre crema) ----
  { const rx = -2.05, rz = ZF + 0.42, L = 1.5;
    for (const s of [-1, 1]) { SET.add(caja(0.06, 0.92, 0.42, M.navy3, rx + s * (L / 2 + 0.03), 0.46, rz, 0.012)); }
    for (const [y, z] of [[0.34, rz + 0.06], [0.74, rz - 0.04]]) { const e = caja(L, 0.035, 0.26, M.edge, rx, y, z, 0.01); e.rotation.x = 0.22; SET.add(e); SET.add(caja(L, 0.05, 0.02, M.cr2, rx, y - 0.02, z + 0.13, 0.006)); }
    let k = 0; for (const [y, z] of [[0.44, rz + 0.06], [0.84, rz - 0.04]]) for (let i = 0; i < 6; i++) { const r = 0.05 + 0.006 * (k >> 1); const d = crearMancuerna(r, k % 4 < 2 ? M.hierro : M.navy3); d.position.set(rx - L / 2 + 0.14 + i * ((L - 0.28) / 5), y + r * 0.2, z); d.rotation.x = 0.22; SET.add(d); k++; } }
  // ---- el banco plano (tapizado navy3, patas crema) ----
  { const b = new THREE.Group(); b.position.set(BANCO.x, 0, BANCO.z); SET.add(b);
    b.add(caja(1.15, 0.08, 0.32, M.edge, 0, BANCO.h - 0.04, 0, 0.03)); b.add(caja(1.0, 0.03, 0.1, M.navy, 0, BANCO.h - 0.09, 0, 0.01));
    for (const s of [-1, 1]) { b.add(caja(0.05, BANCO.h - 0.1, 0.05, M.cr2, s * 0.45, (BANCO.h - 0.1) / 2, 0, 0.01)); b.add(caja(0.06, 0.04, 0.4, M.cr2, s * 0.45, 0.02, 0, 0.01)); } }
  // ---- el rack de sentadilla (pared izquierda): dos parantes navy3, la barra con discos verde apagado ----
  { const sx = XL + 0.5, z0 = -1.75, z1 = -0.65;
    for (const z of [z0, z1]) { SET.add(caja(0.08, 2.1, 0.08, M.navy3, sx, 1.05, z, 0.012)); SET.add(caja(0.5, 0.05, 0.1, M.navy3, sx + 0.15, 0.025, z, 0.01)); SET.add(caja(0.12, 0.04, 0.06, M.cr2, sx + 0.08, 1.28, z, 0.008)); }
    SET.add(caja(0.08, 0.08, z1 - z0, M.navy3, sx, 2.08, (z0 + z1) / 2, 0.012));
    SET.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.95, 12).rotateX(Math.PI / 2), M.metal, sx + 0.1, 1.33, (z0 + z1) / 2));
    for (const s of [-1, 1]) for (const [d, r] of [[0.14, 0.2], [0.19, 0.16]]) SET.add(mesh(new THREE.CylinderGeometry(r, r, 0.04, 26).rotateX(Math.PI / 2), d < 0.15 ? M.verdeA : M.navy3, sx + 0.1, 1.33, (z0 + z1) / 2 + s * (0.55 + d + 0.12))); }
  // ---- las pesas rusas contra la pared izquierda, el cajón, las colchonetas enrolladas, una pila de discos ----
  for (let i = 0; i < 6; i++) { const k = crearKettle(i % 2 ? M.navy3 : M.g, 0.95 + (i % 3) * 0.14); k.position.set(XL + 0.32, 0, 0.35 + i * 0.46); k.rotation.y = Math.PI / 2 + (az() - 0.5) * 0.5; SET.add(k); }
  { const c = crearCajon(); c.position.set(XR - 0.55, 0, 0.85); c.rotation.y = 0.12; SET.add(c); }
  for (const [i, col] of [M.verdeA, M.navy3, M.cr2].entries()) { const c = crearColchoneta(col); c.position.set(XR - 0.5, i === 2 ? 0.2 : 0, 1.95 + (i === 2 ? 0.12 : i * 0.24)); c.rotation.y = Math.PI / 2 + 0.05 * i; SET.add(c); }
  for (let i = 0; i < 4; i++) SET.add(mesh(new THREE.CylinderGeometry(0.2 - i * 0.012, 0.2 - i * 0.012, 0.045, 26), i % 2 ? M.navy3 : M.verdeA, XL + 0.42, 0.024 + i * 0.047, -2.55));
  // ---- la colchoneta de la plancha (verde apagado, canto navy) ----
  SET.add(caja(2.0, 0.035, 0.78, M.verdeA, MATP.x, 0.018, MATP.z, 0.015)); SET.add(caja(2.04, 0.02, 0.82, M.navy3, MATP.x, 0.01, MATP.z, 0.008));
  // ---- el MOSTRADOR (de gym-baja): mesada crema, cuerpo navy3, canto verde, la banda crema del frente con la plaquita ----
  const L = MOS.x1 - MOS.x0, mx = (MOS.x0 + MOS.x1) / 2, P = MOS.z1 - MOS.z0, zc2 = (MOS.z0 + MOS.z1) / 2, Y = MOS.Y;
  SET.add(caja(L + 0.08, 0.06, P + 0.08, M.cr, mx, Y - 0.03, zc2, 0.015));
  SET.add(caja(L, Y - 0.06, P - 0.06, M.navy3, mx, (Y - 0.06) / 2, zc2, 0.02));
  SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.1, MOS.z0 + 0.005, 0.008)); SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.1, MOS.z1 - 0.005, 0.008));
  SET.add(caja(L - 0.2, 0.3, 0.02, M.cr, mx, 0.44, MOS.z1 - 0.022, 0.008));
  { const fT = lienzo(1200, 260, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.font = F(900, 150); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ESTUDIO MAURO", w / 2, h / 2 + 8); });
    SET.add(plano(1.2, 0.26, fT, mx, 0.44, MOS.z1 - 0.008, true)); }
  // ---- detrás del mostrador: dos estantes crema con toallas enrolladas y bidones (la pared no queda lisa) ----
  for (const y of [1.5, 2.0]) SET.add(caja(1.9, 0.04, 0.26, M.cr, mx + 0.1, y, ZF + 0.15, 0.01));
  let n = 0; for (const y of [1.52, 2.02]) for (let i = 0; i < 7; i++) { n++; if ((n * 7) % 5 === 0) continue; const x = mx - 0.72 + i * 0.26;
    if ((i + (y > 1.8 ? 1 : 0)) % 3 === 2) { SET.add(caja(0.1, 0.22, 0.08, mat(0xf3f1e6, 0.35), x, y + 0.11, ZF + 0.16, 0.03)); SET.add(mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.035, 14), M.g, x, y + 0.24, ZF + 0.16)); }
    else SET.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 18).rotateX(Math.PI / 2), [M.cr2, M.verdeA, M.blanco][(i + n) % 3], x, y + 0.075, ZF + 0.16)); }
}
fusionar(SET);
// el reloj digital (pared de adelante, a la derecha de los estantes): 19:00 / 19:35
const relojT = lienzo(640, 240, () => {});
