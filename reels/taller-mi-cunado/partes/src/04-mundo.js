// =====================================================================================================
// EL TALLER: pared verde salvia claro, zócalo navy alto, piso crema. El auto siempre en el mismo lugar: la cola en z = 0, x = 0,
// entre las columnas del elevador, en el PISO. La cámara siempre mira hacia -z.
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.3, KC = 1.18, S_G = 1.22, ZF = -4.4, HW = 9, CEL_C = 0xc9d6c0;
const PORTON = { x0: -3.6, x1: -1.32, alto: 3.0 }, PCX = (PORTON.x0 + PORTON.x1) / 2;
const COL = [-1.42, 1.42], LZ = -1.9, ZC = -1.525 * S_AUTO - 0.02;
const SET = new THREE.Group(); scene.add(SET);
const ZOC = 2.0, ZOCM = mat(0x22365a, 0.85);   // zócalo navy, alto: el auto blanco se recorta contra él
const PARED = new THREE.MeshBasicMaterial({ color: CEL_C, toneMapped: false }), PISO = mat(0xece7d8, 0.9);
{
  const add = (o, s = false) => { o.castShadow = s; SET.add(o); return o; };
  add(mesh(new THREE.PlaneGeometry(24, 20), PISO, 2, 0, 5)).rotation.x = -Math.PI / 2;
  const tramo = (x0, x1, y0, y1) => add(mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.2), PARED, (x0 + x1) / 2, (y0 + y1) / 2, ZF));
  tramo(-9, PORTON.x0, 0, HW); tramo(PORTON.x1, 14, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const [a, b] of [[-9, PORTON.x0 - 0.12], [PORTON.x1 + 0.12, 14]]) { add(caja(b - a, ZOC, 0.05, ZOCM, (a + b) / 2, ZOC / 2, ZF + 0.12, 0.01)); add(caja(b - a, 0.07, 0.07, M.cr, (a + b) / 2, ZOC + 0.03, ZF + 0.12, 0.005)); }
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
  { const g = new THREE.Group(); g.position.set(0.02, 2.95, ZF + 0.14); SET.add(g); g.add(caja(1.9, 1.15, 0.05, M.cr, 0, 0, 0, 0.03));
    for (let i = 0; i < 5; i++) { const x = -0.72 + i * 0.36, L = 0.44 + (i % 3) * 0.12; g.add(caja(0.06, L, 0.03, M.navy3, x, 0.08, 0.05, 0.02)); for (const s of [-1, 1]) g.add(mesh(new THREE.TorusGeometry(0.055, 0.024, 8, 18), M.navy3, x, 0.08 + s * (L / 2 + 0.03), 0.05)); } g.add(caja(1.9, 0.06, 0.16, M.edge, 0, -0.5, 0.08, 0.02)); }
  // lo pintado en el piso: el puesto de trabajo delante del auto
  { const t = lienzo(1024, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 34); x.fillRect(0, h - 34, w, 34); x.font = F(900, 330); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("BOX 1", w / 2, h / 2 + 22); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.34), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.9, depthWrite: false, opacity: 0.85 })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.006, 1.94); m.receiveShadow = true; m.renderOrder = 1; SET.add(m); }
  // las cubiertas (al fondo a la derecha)
  { const g = new THREE.Group(); g.position.set(5.0, 0, ZF + 0.55); SET.add(g); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.TorusGeometry(0.3, 0.115, 14, 34).rotateX(Math.PI / 2), M.goma, (i % 2) * 0.03, 0.115 + i * 0.225, 0)); }
}
// ---- el elevador de dos columnas, con los brazos abajo (el auto está en el piso) ----
{
  for (const x of COL) { SET.add(caja(0.26, 4.0, 0.32, M.navy3, x, 2.0, LZ, 0.03)); SET.add(caja(0.42, 0.04, 0.6, M.navy, x, 0.02, LZ, 0.01)); SET.add(caja(0.28, 0.4, 0.4, M.edge, x, 0.36, LZ, 0.02)); SET.add(caja(0.05, 3.1, 0.02, M.cr3, x, 2.1, LZ + 0.165, 0.004)); SET.add(caja(0.28, 0.14, 0.34, M.cr2, x, 1.35, LZ, 0.02)); }
  SET.add(caja(COL[1] - COL[0] + 0.3, 0.16, 0.26, M.navy3, 0, 4.05, LZ, 0.02));
}
// ---- el auto de Walter ----
const autoW = crearAuto(0xf6f5ef, "SBC 4127", { hatch: true, limpia: true, baul: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const UW = autoW.userData;
const autoG = crearAuto(0x8f98a5, "SCF 3360", { hatch: true, limpia: true, baul: true }); autoG.scale.setScalar(S_AUTO); scene.add(autoG);   // el del cuñado
const sombraPiso = (w, d, op = 0.6) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ transparent: true, opacity: op, depthWrite: false, map: lienzo(128, 128, (x, a, h) => { x.clearRect(0, 0, a, h); x.filter = "blur(10px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(20, 20, a - 40, h - 40); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.008; s.renderOrder = 2; return s; };
autoW.add(sombraPiso(2.0, 3.7)); autoG.add(sombraPiso(2.0, 3.7));
const T_ABIERTO = 2.55;   // el portón del baúl abierto (rad)
// gris: el auto del cuñado · abierto: cuánto está levantado el portón (0..1) · claro: cuánto se aclara el vidrio de la luneta
function ponerAuto({ abierto = 0, gris = false, claro = 0, mate = false } = {}) {
  autoW.visible = !gris; autoG.visible = gris;
  for (const a of [autoW, autoG]) { a.position.set(0, 0, ZC); a.rotation.y = Math.PI; a.userData.porton.rotation.x = T_ABIERTO * abierto; a.userData.vl.roughness = mate ? 1 : 0.3; a.userData.vl.opacity = lerp(0.975, 0.2, claro); a.updateMatrixWorld(true); }
}
// la persiana del portón de calle, baja (viernes a las 19:00)
const PERSIANA = new THREE.Group(); scene.add(PERSIANA); { const w = PORTON.x1 - PORTON.x0; PERSIANA.add(caja(w, PORTON.alto, 0.06, M.edge, PCX, PORTON.alto / 2, ZF + 0.02, 0.01)); for (let i = 0; i < 14; i++) PERSIANA.add(caja(w, 0.03, 0.03, M.navy3, PCX, 0.12 + i * 0.21, ZF + 0.06, 0.008)); }
// la cuerda de la luz (P5): Maxi tira y se apaga todo
const CUERDA_M = mat(0x0b1220, 0.8), CUERDA_P = new THREE.MeshStandardMaterial({ color: 0xc7655b, emissive: 0xc7655b, emissiveIntensity: 0.25, roughness: 0.5 }), CUERDA = new THREE.Group(); scene.add(CUERDA); CUERDA.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 2.9, 12), CUERDA_M, 0, 1.45, 0)); CUERDA.add(mesh(new THREE.SphereGeometry(0.062, 24, 18), CUERDA_P, 0, 0, 0)); CUERDA.traverse((o) => { o.castShadow = false; });
// =====================================================================================================
// EL PARLANTE: caja navy de punta a punta del baúl, dos conos crema con el aro verde prendido. Va en las medidas del auto.
// luz = 0 apagado .. 1 prendido. El halo de la luneta (HALO) es lo que se ve desde afuera con el portón cerrado.
// =====================================================================================================
const PARL = new THREE.Group(); scene.add(PARL);
const ARO = new THREE.MeshBasicMaterial({ color: 0x5ce611, toneMapped: false }), haloT = lienzo(256, 256, (x) => { x.clearRect(0, 0, 256, 256); const g = x.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, "rgba(92,230,17,0.9)"); g.addColorStop(0.5, "rgba(92,230,17,0.35)"); g.addColorStop(1, "rgba(92,230,17,0)"); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
const aditivo = (op = 1) => new THREE.MeshBasicMaterial({ map: haloT, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
const PW = 1.16, PH = 0.84, PZ = -1.525 + 0.17, HALOS = [];
{
  const g = new THREE.Group(); g.position.set(0, 0.512, PZ); g.rotation.y = Math.PI; PARL.add(g); PARL.userData.g = g;   // adentro: +z = hacia la cola del auto
  const neg = mat(0x141f38, 0.7), cono = mat(0xe9e4d2, 0.65), cono2 = mat(0xcfc9b4, 0.7), R = 0.245;
  g.add(caja(PW, PH, 0.4, neg, 0, PH / 2, -0.2, 0.04)); g.add(caja(PW - 0.06, PH - 0.06, 0.02, mat(0x1c2a49, 0.8), 0, PH / 2, 0.002, 0.03));
  for (const s of [-1, 1]) { const c = new THREE.Group(); c.position.set(s * 0.285, 0.5, 0.014); g.add(c);
    c.add(mesh(new THREE.TorusGeometry(R + 0.012, 0.03, 16, 64), ARO)); c.add(mesh(new THREE.TorusGeometry(R - 0.03, 0.03, 14, 56), neg, 0, 0, 0.004));
    const k = mesh(new THREE.CylinderGeometry(R - 0.045, 0.085, 0.07, 56, 1, true).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xe9e4d2, roughness: 0.65, side: THREE.DoubleSide }), 0, 0, -0.012); c.add(k); c.add(mesh(new THREE.CircleGeometry(R - 0.04, 48), cono2, 0, 0, -0.008)); c.add(mesh(new THREE.SphereGeometry(0.085, 28, 18).scale(1, 1, 0.45), cono, 0, 0, -0.008));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 + 0.39; c.add(mesh(new THREE.SphereGeometry(0.011, 10, 8), M.cr3, Math.cos(a) * (R + 0.055), Math.sin(a) * (R + 0.055), 0.0)); }
    const h = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), aditivo()); h.position.set(0, 0, 0.05); c.add(h); HALOS.push(h); }
  for (let i = 0; i < 7; i++) g.add(caja(0.09, 0.022, 0.012, ARO, -0.36 + i * 0.12, 0.115, 0.014, 0.006));   // la barra de luces
  g.traverse((o) => { if (o.isMesh && o.material !== ARO) { o.castShadow = true; o.receiveShadow = true; } });
}
const HALO = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 0.86), aditivo()); HALO.position.set(0, 1.27, -1.525 - 0.02); HALO.rotation.y = Math.PI; HALO.renderOrder = 6; PARL.add(HALO);
const LUZ_V = new THREE.PointLight(0x5ce611, 0, 7, 1.6), LUZ_C = new THREE.PointLight(0x7dea3c, 0, 9, 1.4); scene.add(LUZ_V, LUZ_C);   // la del baúl y la que pega en las caras
const late = (t, t0) => 0.35 + 0.65 * Math.pow(0.5 - 0.5 * Math.cos((t - t0) * 2 * Math.PI), 1.3);   // una vez por segundo
function ponerParlante(l, cerrado = 0, dia = false) { PARL.position.copy(autoW.position); PARL.quaternion.copy(autoW.quaternion); PARL.scale.setScalar(S_AUTO); PARL.visible = true; ARO.color.setHex(0x2c3b2a).lerp(new THREE.Color(0x5ce611), cl(l * 1.1)); HALO.scale.set(dia ? 0.74 : 1, dia ? 0.46 : 1, 1); for (const h of HALOS) { h.material.opacity = 0.55 * l * (1 - cerrado); h.visible = l > 0.01 && cerrado < 1; } HALO.visible = cerrado > 0 && l > 0; HALO.material.opacity = l * cerrado; PARL.updateMatrixWorld(true); }
// =====================================================================================================
// LAS PIEZAS: batería (vieja / nueva), alternador (de taller-garantia), burro de arranque. Más grandes que en la vida real
// =====================================================================================================
function crearBateria(nueva) { const g = new THREE.Group(), w = 0.44, h = 0.27, d = 0.27, cu = nueva ? M.navy2 : mat(0x3a4457, 0.85); g.add(caja(w, h, d, cu, 0, h / 2, 0, 0.022)); g.add(caja(w + 0.016, 0.05, d + 0.016, nueva ? M.cr : M.cr3, 0, h + 0.012, 0, 0.014)); g.add(caja(w + 0.004, 0.075, d + 0.004, nueva ? M.g : mat(0x8d949e, 0.8), 0, h * 0.5, 0, 0.004));
  for (const s of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.05, 20), s < 0 ? M.red : M.acero, s * w * 0.34, h + 0.06, 0.05)); g.add(caja(0.085, 0.02, 0.09, M.navy3, s * w * 0.34, h + 0.042, 0.05, 0.006)); } const a = manija(0.2, 0.07, M.navy3, 0.012); a.position.set(0, h + 0.03, -0.06); g.add(a); g.userData.h = h; return sombras(g); }
const LONA = mat(0x16243d, 0.85);
function manija(w, h, m, r = 0.018) { return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-w / 2, 0, 0), V3(-w / 2 + 0.01, h * 0.8, 0), V3(-w / 4, h, 0), V3(w / 4, h, 0), V3(w / 2 - 0.01, h * 0.8, 0), V3(w / 2, 0, 0)]), 24, r, 8), m); }
function crearAlternador(viejo = false) {
  const g = new THREE.Group();
  const alu = viejo ? mat(0x82858b, 0.85, { metalness: 0.15 }) : mat(0xd4d8dd, 0.28, { metalness: 0.7 });
  const cobre = mat(viejo ? 0x8a5a36 : 0xd07a2e, viejo ? 0.75 : 0.35, { metalness: viejo ? 0.2 : 0.55 });
  const oscuro = mat(0x2a2d33, 0.7);
  const cx = (r, h, m, x, y = 0, z = 0, seg = 28) => { const o = mesh(new THREE.CylinderGeometry(r, r, h, seg), m, x, y, z); o.rotation.z = Math.PI / 2; g.add(o); return o; };
  cx(0.076, 0.075, cobre, 0);                                   // el bobinado
  cx(0.088, 0.04, alu, -0.055); cx(0.088, 0.04, alu, 0.055);    // las dos mitades de la carcasa
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const n = caja(0.08, 0.018, 0.02, alu, 0, Math.cos(a) * 0.083, Math.sin(a) * 0.083, 0.005); n.rotation.x = a; g.add(n); }   // los nervios (entre medio, las ranuras)
  cx(0.064, 0.03, M.navy3, 0.088); cx(0.03, 0.012, oscuro, 0.108);        // la tapa trasera
  cx(0.011, 0.035, mat(0xc9a15a, 0.35, { metalness: 0.6 }), 0.115, 0.036, 0.0, 10);   // el borne
  cx(0.016, 0.008, oscuro, 0.108, 0.036, 0, 6);
  cx(0.08, 0.008, alu, -0.08);                                             // el ventilador
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const p = caja(0.014, 0.03, 0.008, alu, -0.088, Math.cos(a) * 0.058, Math.sin(a) * 0.058, 0.002); p.rotation.x = a + 0.5; g.add(p); }
  cx(0.046, 0.046, viejo ? mat(0x4a4d53, 0.8) : mat(0x9aa0a8, 0.3, { metalness: 0.7 }), -0.116);   // la polea
  for (const dx of [-0.012, 0, 0.012]) { const r = mesh(new THREE.TorusGeometry(0.0465, 0.0035, 6, 28), oscuro, -0.116 + dx, 0, 0); r.rotation.y = Math.PI / 2; g.add(r); }
  cx(0.014, 0.014, alu, -0.144, 0, 0, 6);                                    // la tuerca
  // las orejas de fijación (arriba, con el tensor; abajo, el pivote)
  for (const [y, z] of [[0.105, -0.02], [-0.1, 0.03]]) { g.add(caja(0.035, 0.06, 0.05, alu, 0.0, y, z, 0.012)); const b = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.045, 6), oscuro, 0, y + Math.sign(y) * 0.008, z); b.rotation.z = Math.PI / 2; g.add(b); }
  if (viejo) for (const [x, a, s] of [[-0.05, 0.6, 1], [0.05, 1.4, 0.8], [0.0, 2.3, 0.7]]) { const mm = mesh(new THREE.SphereGeometry(1, 10, 8), mat(0x23262c, 0.9, { transparent: true, opacity: 0.75, depthWrite: false }), x, Math.cos(a) * 0.088, Math.sin(a) * 0.088); mm.scale.set(0.03 * s, 0.012, 0.03 * s); mm.rotation.x = a; mm.castShadow = false; g.add(mm); }
  return sombras(g);
}
function crearBurro() { const g = new THREE.Group(), ac = mat(0xa9b0ba, 0.35, { metalness: 0.55 }), os = mat(0x4a5568, 0.6, { metalness: 0.3 }), X = (r, L, m, x, y, seg = 36) => { const o = mesh(new THREE.CylinderGeometry(r, r, L, seg).rotateZ(Math.PI / 2), m, x, y, 0); g.add(o); return o; };
  X(0.12, 0.27, ac, 0, 0.125); X(0.126, 0.03, os, -0.12, 0.125); X(0.126, 0.03, os, 0.12, 0.125); X(0.1, 0.05, os, 0.155, 0.125); X(0.085, 0.09, ac, -0.18, 0.125); X(0.055, 0.05, M.navy3, -0.245, 0.125); X(0.02, 0.1, ac, -0.26, 0.125);
  for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; g.add(caja(0.05, 0.024, 0.016, os, -0.245, 0.125 + Math.cos(a) * 0.06, Math.sin(a) * 0.06, 0.004)); }   // el piñón
  X(0.062, 0.2, os, 0.02, 0.29); X(0.066, 0.025, M.navy3, 0.13, 0.29); X(0.014, 0.05, mat(0xc9a15a, 0.35, { metalness: 0.5 }), 0.165, 0.305, 12); X(0.014, 0.05, mat(0xc9a15a, 0.35, { metalness: 0.5 }), 0.165, 0.27, 12); g.add(caja(0.12, 0.06, 0.1, os, 0.02, 0.235, 0, 0.012)); g.add(caja(0.03, 0.22, 0.16, ac, -0.14, 0.14, 0, 0.02)); return sombras(g); }
const BAT_V = crearBateria(false), BAT_N = crearBateria(true), ALT = crearAlternador(true), BUR = crearBurro(); ALT.scale.setScalar(1.75); BUR.scale.setScalar(1.15); for (const o of [BAT_V, BAT_N, ALT, BUR]) scene.add(o);
// la fila en el piso (taller): dónde queda cada una. alto = el centro del alternador
const FILA = { bat: [-0.6, 0, 1.55, 0.18], alt: [-0.04, 0.19, 1.6, 0.35], bur: [0.55, 0, 1.5, -0.2] };
const ponerPieza = (o, v, dx = 0, dz = 0) => { o.visible = true; o.position.set(v[0] + dx, v[1], v[2] + dz); o.rotation.set(0, v[3], 0); };
// el tester (P2): cuerpo navy con visor crema, dos puntas y sus cables
const TESTER = new THREE.Group(); scene.add(TESTER); { TESTER.add(caja(0.15, 0.25, 0.05, M.navy2, 0, 0, 0, 0.02)); TESTER.add(caja(0.158, 0.03, 0.056, M.cr2, 0, -0.1, 0, 0.01)); TESTER.add(caja(0.115, 0.07, 0.01, mat(0xdfe6d2, 0.5), 0, 0.07, 0.026, 0.006)); TESTER.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.016, 28).rotateX(Math.PI / 2), M.cr, 0, -0.03, 0.03)); TESTER.add(caja(0.01, 0.05, 0.01, M.navy, 0, -0.022, 0.041, 0.003)); sombras(TESTER); }
const crearPunta = (m) => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.017, 0.013, 0.14, 16), m, 0, 0.02, 0)); g.add(mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.014, 16), m, 0, 0.07, 0)); g.add(mesh(new THREE.CylinderGeometry(0.003, 0.0055, 0.08, 10), M.acero, 0, 0.13, 0)); return sombras(g); };
const PUNTAS = [crearPunta(M.red), crearPunta(M.navy)]; PUNTAS.forEach((p) => scene.add(p)); const CABLES = [M.red, M.navy].map((m) => { const o = mesh(new THREE.BufferGeometry(), m); scene.add(o); return o; });
const ponerCable = (o, pts, r = 0.009) => { o.geometry.dispose(); o.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, r, 8); o.visible = true; };
// la pinza de medir (Q2): cuerpo verde, mordaza, visor crema. El origen, en el agujero de la mordaza (por donde pasa el cable)
const PINZA = new THREE.Group(); scene.add(PINZA); { const m = mat(0x5ce611, 0.55); for (const s of [-1, 1]) { const j = mesh(new THREE.TorusGeometry(0.06, 0.02, 12, 28, Math.PI * 0.94), M.navy, 0, 0, 0); j.rotation.z = s > 0 ? -Math.PI / 2 + 0.09 : Math.PI / 2 + 0.09; PINZA.add(j); } PINZA.add(caja(0.13, 0.06, 0.05, M.navy, 0, -0.085, 0, 0.02)); PINZA.add(caja(0.12, 0.27, 0.05, m, 0, -0.235, 0, 0.025)); PINZA.add(caja(0.09, 0.075, 0.012, mat(0xf3f0e2, 0.5), 0, -0.165, 0.025, 0.008)); PINZA.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.014, 24).rotateX(Math.PI / 2), M.navy, 0, -0.245, 0.028)); PINZA.add(caja(0.022, 0.07, 0.04, M.navy, -0.07, -0.12, 0, 0.008)); sombras(PINZA); }
const CABLE_P = mesh(new THREE.BufferGeometry(), mat(0xc7655b, 0.6)); scene.add(CABLE_P); const APICE = V3(0.34, 1.13, 0.3);
ponerCable(CABLE_P, [V3(0.0, 0.86, -0.2), V3(0.04, 1.0, 0.0), V3(0.15, 1.11, 0.2), APICE.clone(), V3(0.5, 1.1, 0.24), V3(0.63, 0.96, 0.06), V3(0.66, 0.8, -0.16)], 0.017);
// la tablet de la orden en las manos de Óscar (Q1): se ve el dorso
const TAB_O = new THREE.Group(); scene.add(TAB_O); { TAB_O.add(caja(0.36, 0.27, 0.022, M.navy3, 0, 0, 0, 0.02)); TAB_O.add(caja(0.33, 0.24, 0.006, M.edge, 0, 0, -0.012, 0.015)); TAB_O.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 24).rotateX(Math.PI / 2), M.cr, 0, 0, -0.015)); TAB_O.add(plano(0.33, 0.24, lienzo(64, 64, (x) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 64, 64); }), 0, 0, 0.0125, true)); sombras(TAB_O); }
// ---- EL MOTOR (x = 90): el vano visto desde arriba, con la correa bien grande entre dos poleas ----
const MX = 90, MOTOR = new THREE.Group(); MOTOR.position.set(MX, 0, 0); scene.add(MOTOR); const LUGAR_BAT = V3(MX + 0.62, -0.18, -0.36);
const PIEZA = new THREE.MeshStandardMaterial({ color: 0x9aa3af, roughness: 0.4, metalness: 0.4 }), PIEZA2 = new THREE.MeshStandardMaterial({ color: 0x5b6675, roughness: 0.5, metalness: 0.35 });
{
  const a = (o) => { MOTOR.add(o); return o; }, tub = (pts, r, m) => a(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), 40, r, 12), m));
  a(caja(3.4, 0.05, 2.4, mat(0x33435e, 0.85), 0, -0.3, 0, 0.01)); for (const s of [-1, 1]) a(caja(0.24, 0.5, 2.6, mat(0xf6f5ef, 0.42), s > 0 ? 1.18 : -1.02, 0.0, 0, 0.08));   // los guardabarros
  a(caja(0.78, 0.42, 0.62, PIEZA2, -0.18, -0.05, -0.36, 0.05)); a(caja(0.68, 0.12, 0.44, M.navy3, -0.18, 0.2, -0.38, 0.05)); for (let i = 0; i < 3; i++) a(caja(0.045, 0.03, 0.4, M.edge, -0.43 + i * 0.15, 0.27, -0.38, 0.012)); a(mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 28), M.cr, 0.06, 0.285, -0.38));
  a(caja(0.5, 0.02, 0.34, M.navy, 0.62, -0.2, -0.36, 0.01)); for (const [x, z, w, d] of [[0.62, -0.18, 0.54, 0.03], [0.62, -0.54, 0.54, 0.03], [0.36, -0.36, 0.03, 0.36], [0.88, -0.36, 0.03, 0.36]]) a(caja(w, 0.1, d, M.edge, x, -0.16, z, 0.01));   // (mi-cunado) la bandeja de la batería, vacía
  a(caja(0.34, 0.26, 0.26, M.cr2, -0.76, -0.05, -0.44, 0.06)); a(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 20), M.edge, -0.76, 0.1, -0.44));
  tub([[-0.5, 0.0, -0.1], [-0.74, 0.08, 0.06], [-0.82, 0.0, 0.4], [-0.7, -0.1, 0.75]], 0.045, M.goma); tub([[0.82, 0.02, 0.05], [0.8, 0.12, 0.34], [0.5, 0.1, 0.6], [0.1, 0.02, 0.62], [-0.3, -0.06, 0.8]], 0.05, M.goma); a(caja(0.3, 0.2, 0.24, M.cr2, 0.62, -0.08, 0.62, 0.05)); a(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 26), M.edge, 0.62, 0.045, 0.66)); for (let i = 0; i < 11; i++) a(caja(0.012, 0.05, 0.16, M.cr3, -0.75 + i * 0.15, -0.045, 0.86, 0.004)); a(caja(1.7, 0.16, 0.12, PIEZA, 0, -0.12, 0.86, 0.03));
}
sombras(MOTOR);
// ---- la llave del auto (Walter, P1 y Q4) ----
const LLAVE = new THREE.Group(); scene.add(LLAVE); { const k = new THREE.Group(); LLAVE.add(mesh(new THREE.TorusGeometry(0.034, 0.006, 10, 30), PIEZA, 0, 0, 0)); k.position.set(0, -0.083, 0); LLAVE.add(k); k.add(caja(0.066, 0.1, 0.028, M.navy, 0, 0, 0, 0.02)); k.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.006, 20).rotateX(Math.PI / 2), M.g, 0, 0.018, 0.016)); k.add(caja(0.02, 0.08, 0.01, PIEZA, 0, -0.085, 0, 0.003)); sombras(LLAVE); }
const MATE = crearMate(); MATE.scale.setScalar(1.05); scene.add(MATE);
// ---- un celular en la mano (Walter, Q1): la pantalla mira a +z ----
function crearCelMano(tex, piel) {
  const g = new THREE.Group(); g.add(caja(0.17, 0.33, 0.024, M.navy, 0, 0, 0, 0.022)); g.add(plano(0.15, 0.3, tex, 0, 0, 0.0135, true));
  g.add(caja(0.16, 0.318, 0.01, M.edge, 0, 0, -0.01, 0.02)); g.add(caja(0.066, 0.076, 0.014, M.navy, 0.04, 0.11, -0.018, 0.016)); for (const [x, y] of [[0.026, 0.126], [0.054, 0.126], [0.026, 0.096]]) { g.add(mesh(new THREE.CylinderGeometry(0.0115, 0.0115, 0.008, 22).rotateX(Math.PI / 2), PIEZA, x, y, -0.026)); g.add(mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.009, 20).rotateX(Math.PI / 2), M.navy, x, y, -0.0265)); }
  const mano = new THREE.Group(); g.add(mano); const m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.86).getHex(), 0.6), cap = (r, a, c, q = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), q); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); mano.add(o); };
  mano.add(mesh(rbox(0.13, 0.15, 0.072, 0.034, 5), m, 0.006, -0.09, -0.046)); for (let i = 0; i < 4; i++) cap(0.0195, V3(-0.056, -0.022 - i * 0.036, -0.05), V3(-0.022, -0.026 - i * 0.036, -0.07), i % 2 ? som : m);   // (r2) los nudillos, en el dorso
  for (let i = 0; i < 4; i++) { const y = -0.02 - i * 0.036; cap(0.0175, V3(-0.06, y, -0.036), V3(-0.098, y + 0.004, -0.008), i % 2 ? som : m); cap(0.0165, V3(-0.098, y + 0.004, -0.008), V3(-0.082, y + 0.006, 0.022), i % 2 ? som : m); }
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
