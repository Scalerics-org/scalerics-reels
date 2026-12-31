// =====================================================================================================
// EL TALLER (de cero): pared del fondo navy lisa, piso crema, el elevador en x = 0 y el portón a la calle a la derecha (x 3 a 6,4)
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.1, S_G = 1.22, ZF = -4.6, HW = 5.2;
const PORTON = { x0: 3.0, x1: 6.6, alto: 3.1 }, PCX = (PORTON.x0 + PORTON.x1) / 2;
const COL = [-1.62, 1.62], LZ = -1.6;                        // el elevador
const H_AU = 2.4, YU = H_AU + 0.255 * S_AUTO, ZE = -0.2;      // alto del auto arriba, la panza y dónde cuelga el escape
const SET = new THREE.Group(); scene.add(SET);
const PARED = mat(0x1b2d4d, 0.92), PISO = mat(0xe9e5d6, 0.9);
{
  const add = (o, s = false) => { o.castShadow = s; SET.add(o); return o; };
  add(mesh(new THREE.PlaneGeometry(20, 16), PISO, 2, 0, 3)).rotation.x = -Math.PI / 2;
  const tramo = (x0, x1, y0, y1) => add(mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.2), PARED, (x0 + x1) / 2, (y0 + y1) / 2, ZF));
  tramo(-8, PORTON.x0, 0, HW); tramo(PORTON.x1, 12, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const [a, b] of [[-8, PORTON.x0 - 0.12], [PORTON.x1 + 0.12, 12]]) add(caja(b - a, 0.16, 0.04, M.cr2, (a + b) / 2, 0.08, ZF + 0.12, 0.01));
  for (const x of [PORTON.x0 - 0.05, PORTON.x1 + 0.05]) add(caja(0.16, PORTON.alto + 0.1, 0.3, M.cr2, x, (PORTON.alto + 0.1) / 2, ZF + 0.06, 0.02));
  add(caja(PORTON.x1 - PORTON.x0 + 0.28, 0.18, 0.3, M.cr2, PCX, PORTON.alto + 0.05, ZF + 0.06, 0.02));
  { const r = add(mesh(new THREE.CylinderGeometry(0.2, 0.2, PORTON.x1 - PORTON.x0 + 0.1, 28), M.cr, PCX, PORTON.alto + 0.28, ZF + 0.34)); r.rotation.z = Math.PI / 2; }
  add(mesh(new THREE.PlaneGeometry(20, 16), new THREE.MeshBasicMaterial({ color: 0x14213a }), 2, HW, 3)).rotation.x = Math.PI / 2;
  // la calle
  const af = (w, d, x, z, m, y = 0) => { add(mesh(new THREE.PlaneGeometry(w, d), m, x, y, z)).rotation.x = -Math.PI / 2; };
  af(34, 1.8, PCX, ZF - 1.0, M.cr, 0.02); af(34, 4.4, PCX, ZF - 4.1, M.asfalto, 0.0); for (let i = -6; i <= 6; i++) af(1.2, 0.12, PCX + i * 2.4, ZF - 4.1, M.cr, 0.003); af(34, 2.0, PCX, ZF - 7.3, M.cr, 0.12);
  add(mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ color: 0xa9c3dc }), PCX, 10, ZF - 12));
  add(mesh(new THREE.BoxGeometry(34, 3.5, 0.3), mat(0xd9d7c9, 0.9), PCX, 1.75, ZF - 8.4)); add(caja(34, 0.16, 0.5, M.navy3, PCX, 3.55, ZF - 8.3, 0.02));
  for (let i = -4; i <= 4; i++) { const x = PCX + i * 2.6 + 0.6, to = add(caja(1.35, 0.05, 0.7, i % 2 ? M.g : M.edge, x, 3.16, ZF - 7.95, 0.01)); to.rotation.x = 0.45; add(caja(1.1, 1.3, 0.08, M.navy2, x, 2.3, ZF - 8.22, 0.03)); add(caja(0.96, 1.16, 0.06, mat(0x4a658f, 0.3), x, 2.3, ZF - 8.19, 0.02)); }
  // el panel de herramientas (atrás a la izquierda, se ve en los planos medios): tablero crema con siluetas navy
  { const g = new THREE.Group(); g.position.set(-3.15, 1.75, ZF + 0.13); SET.add(g); g.add(caja(2.2, 1.3, 0.05, M.cr2, 0, 0, 0, 0.03));
    for (let i = 0; i < 6; i++) { const x = -0.85 + i * 0.34, L = 0.5 + (i % 3) * 0.12; g.add(caja(0.055, L, 0.03, M.navy3, x, 0.08, 0.05, 0.02)); for (const s of [-1, 1]) g.add(mesh(new THREE.TorusGeometry(0.052, 0.022, 8, 18), M.navy3, x, 0.08 + s * (L / 2 + 0.03), 0.05)); } g.add(caja(2.2, 0.06, 0.16, M.g, 0, -0.58, 0.08, 0.02)); }
  // la estantería con cubiertas (atrás a la derecha del elevador)
  { const g = new THREE.Group(); g.position.set(2.05, 0, ZF + 0.45); SET.add(g); for (let i = 0; i < 4; i++) { g.add(mesh(new THREE.TorusGeometry(0.27, 0.1, 14, 34).rotateX(Math.PI / 2), M.goma, (i % 2) * 0.03, 0.1 + i * 0.2, 0)); } }
}
// ---- el elevador de dos columnas (brazos verdes) ----
const BRAZO_E = mat(0x4a658f, 0.55);   // sin verde: el verde del escape es solo del soporte nuevo
const ELEV = { g: new THREE.Group(), brazos: [] }; SET.add(ELEV.g);
{
  for (const x of COL) { SET.add(caja(0.28, 4.3, 0.34, M.cr2, x, 2.15, LZ, 0.03)); SET.add(caja(0.5, 0.04, 0.6, M.navy3, x, 0.02, LZ, 0.01)); }
  SET.add(caja(COL[1] - COL[0] + 0.3, 0.16, 0.26, M.navy3, 0, 4.35, LZ, 0.02));
  for (const x of COL) { const c = new THREE.Group(); c.position.set(x - Math.sign(x) * 0.18, H_AU + 0.02, LZ); ELEV.g.add(c); c.add(caja(0.14, 0.42, 0.42, M.navy, 0, 0.1, 0, 0.02));
    for (const sz of [-1, 1]) { const p = new THREE.Group(); p.position.set(0, 0.06, sz * 0.14); p.rotation.y = Math.atan2(-Math.sign(x) * 0.95, sz * 0.75); c.add(p); p.add(caja(0.12, 0.08, 1.0, BRAZO_E, 0, 0, 0.5, 0.02)); p.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.09, 16), M.goma, 0, 0.08, 0.95)); } }
}
sombras(ELEV.g);
// ---- los autos ----
const autoW = crearAuto(0xf6f5ef, "SBC 4127", { hatch: true, limpia: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
autoW.children.filter((o) => o.name === "escape").forEach((o) => (o.visible = false));
autoW.position.set(0, H_AU, -1.62); autoW.rotation.y = Math.PI;
{ // la panza, navy bien oscuro: el moñito se recorta contra ella
  autoW.add(caja(1.36, 0.035, 2.75, M.navy, 0, 0.262, 0, 0.01)); }
const autoG = crearAuto(0xcbb78c, "SAF 2290", { suelto: true }); autoG.scale.setScalar(S_G); scene.add(autoG);
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.75)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; autoG.add(s); }
const AWc = (c, a, y, b) => V3(c.x + a * Math.cos(c.giro) + b * Math.sin(c.giro), y, c.z - a * Math.sin(c.giro) + b * Math.cos(c.giro));
// ---- EL MOÑITO DE ALAMBRE (el protagonista): dos lazos, dos puntas y el nudo. En el plano XY, origen en el nudo, 0,34 de ancho ----
const ALAM = new THREE.MeshStandardMaterial({ color: 0xd3dbe4, roughness: 0.24, metalness: 0.62, envMapIntensity: 2.8, emissive: 0x9fb0c2, emissiveIntensity: 0.3 }), PUNTA = new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 0.15, metalness: 0.5, envMapIntensity: 3 });
const tubo = (pts, r, cerrado = false, m = ALAM, n = 48, ten = 0.5) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, cerrado, "catmullrom", ten), n, r, 10, cerrado), m);
// (r1) alambre: fino, con dobleces (tensión baja = casi una poligonal), dos hebras retorcidas y puntas cortadas en chanfle
const R_AL = 0.0104;
function trenza(a, b, vueltas, r = R_AL, sep = 0.0105) { const g = new THREE.Group(), d = b.clone().sub(a), n = Math.round(vueltas * 10); for (const f of [0, Math.PI]) { const p = []; for (let i = 0; i <= n; i++) { const u = i / n, w = f + u * vueltas * Math.PI * 2, k = Math.min(1, 6 * u + 0.35); p.push(a.clone().addScaledVector(d, u).add(V3(Math.cos(w) * sep * k, 0, Math.sin(w) * sep * k))); } g.add(tubo(p, r * 0.92, false, ALAM, n * 3)); } return g; }
function corte(p, hacia, r = R_AL) { const c = mesh(new THREE.CylinderGeometry(r * 1.02, r * 1.02, r * 0.5, 14), PUNTA); c.position.copy(p); c.quaternion.setFromUnitVectors(V3(0, 1, 0), hacia.clone().add(V3(0, 0, 0.5)).normalize()); return c; }
function crearMonito(r = R_AL) {
  const g = new THREE.Group(), lazos = [];
  for (const s of [-1, 1]) {
    const l = new THREE.Group(); g.add(l); lazos.push(l); const k = s < 0 ? 1 : 0.94;   // apenas desparejos: lo dobló una mano
    l.add(tubo([V3(0, 0, 0.004), V3(s * 0.05, 0.052, 0.012), V3(s * 0.098, 0.09 * k, 0.018), V3(s * 0.142, 0.088 * k, 0.018), V3(s * 0.172, 0.05, 0.014), V3(s * 0.166, 0.008, 0.01), V3(s * 0.128, -0.026, 0.006), V3(s * 0.052, -0.018, 0.0)], r, true, ALAM, 72, 0.18));
    const P = s < 0 ? [V3(0, 0, 0.004), V3(-0.028, -0.046, 0.018), V3(-0.066, -0.086, 0.024), V3(-0.082, -0.134, 0.03)] : [V3(0, 0, 0.004), V3(0.034, -0.04, 0.018), V3(0.058, -0.094, 0.026), V3(0.104, -0.122, 0.022)];
    g.add(tubo(P, r, false, ALAM, 40, 0.15)); g.add(corte(P[3], P[3].clone().sub(P[2]).normalize(), r));
  }
  for (let i = 0; i < 4; i++) { const t = mesh(new THREE.TorusGeometry(0.0205, r * 0.9, 8, 20), ALAM, -0.024 + i * 0.016, 0.001, 0.006); t.rotation.set(0, Math.PI / 2, 0.0); t.rotateX(0.34); g.add(t); }   // el nudo: cuatro vueltas inclinadas
  g.userData = { lazos }; return sombras(g);
}
// ---- EL ESCAPE: silenciador ovalado atravesado, con el pivote arriba (la panza) para balancearlo. sosten: "uno" | "dos" | "verde" ----
const ESC = new THREE.Group(); ESC.position.set(0, YU, ZE); scene.add(ESC);
const METAL = new THREE.MeshStandardMaterial({ color: 0xb3bac3, roughness: 0.38, metalness: 0.35 }), METAL2 = new THREE.MeshStandardMaterial({ color: 0x8b939e, roughness: 0.45, metalness: 0.4 }), OSCURO = mat(0x0b1220, 0.8);
const SIL = new THREE.Group(); ESC.add(SIL);                    // el cuerpo; su y cambia según lo que lo sostiene
const SW = 0.92, SH = 0.15, SD = 0.17;                          // largo y semiejes
{
  const c = mesh(new THREE.CylinderGeometry(1, 1, SW, 44).rotateZ(Math.PI / 2), METAL); c.scale.set(1, SH, SD); SIL.add(c);
  for (const s of [-1, 1]) { const t = mesh(new THREE.TorusGeometry(1, 0.075, 10, 44).rotateY(Math.PI / 2), METAL2, s * (SW / 2 - 0.012), 0, 0); t.scale.set(0.2, SH, SD); SIL.add(t); const cs = mesh(new THREE.TorusGeometry(1, 0.045, 8, 44).rotateY(Math.PI / 2), METAL2, s * SW * 0.27, 0, 0); cs.scale.set(0.3, SH * 1.0, SD * 1.0); SIL.add(cs);
    const tapa = mesh(new THREE.SphereGeometry(1, 24, 14), METAL2, s * (SW / 2 - 0.01), 0, 0); tapa.scale.set(0.035, SH * 0.95, SD * 0.95); SIL.add(tapa); }
  // el caño que llega (de adelante del auto, por la izquierda) y la cola que sale (a la derecha, hacia la cámara)
  SIL.add(tubo([V3(-SW / 2, 0.0, 0), V3(-SW / 2 - 0.09, 0.0, -0.03), V3(-SW / 2 - 0.12, 0.06, -0.18), V3(-SW / 2 - 0.11, 0.2, -0.4), V3(-SW / 2 - 0.1, 0.42, -0.6), V3(-SW / 2 - 0.1, 0.62, -0.7)], 0.043, false, METAL2));
  SIL.add(tubo([V3(SW / 2, 0.0, 0), V3(SW / 2 + 0.08, 0.005, 0.01), V3(SW / 2 + 0.11, 0.01, 0.1), V3(SW / 2 + 0.115, 0.0, 0.34)], 0.045, false, METAL)); { const a = mesh(new THREE.TorusGeometry(0.045, 0.012, 10, 24), METAL, SW / 2 + 0.115, 0.0, 0.34); SIL.add(a); const b = mesh(new THREE.CircleGeometry(0.04, 24), OSCURO, SW / 2 + 0.115, 0.0, 0.342); SIL.add(b); }
}
ESC.add(caja(0.19, 0.03, 0.2, METAL2, -SW / 2 - 0.1, -0.012, -0.62, 0.012)); { const c = mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.05, 28), METAL, -SW / 2 - 0.1, -0.045, -0.6); ESC.add(c); }   // (r2) la brida por donde el caño entra a la panza
const GAP = 0.34;                                               // de la panza al lomo del silenciador, con alambre
// una atadura completa: el gancho en la panza, el alambre que sube, el moñito adelante y la vuelta que abraza el silenciador
function crearAtadura(xk = 0) {
  const g = new THREE.Group(); g.position.x = xk; const m = crearMonito(), yk = -0.185, zk = 0.03, H = 0.105; m.position.set(0, yk, zk); g.add(m);
  const arr = new THREE.Group(), gan = new THREE.Group(); g.add(gan, arr); gan.add(caja(0.09, 0.03, 0.07, METAL2, 0, 0.0, 0, 0.01));
  const pc = V3(0, -H + 0.02, 0.018); gan.add(trenza(V3(0, 0.015, 0.0), pc, 1.6)); arr.add(trenza(pc.clone(), V3(0, yk + 0.012, zk), 1.3));   // la trenza: arriba queda en el gancho, abajo se va con el moñito
  // la vuelta que abraza el silenciador, en dos mitades (adelante y atrás)
  const yc = -GAP - SH, media = (s) => { const x = s < 0 ? -0.017 : 0, v = [V3(x * 0.3, yk, zk)]; for (let i = 0; i <= 12; i++) { const a = 0.42 + (i / 12) * (Math.PI - 0.42); v.push(V3(x * Math.max(0, 1 - i / 8), yc + Math.cos(a) * (SH + 0.01), s * Math.sin(a) * (SD + 0.01))); } return tubo(v, R_AL, false, ALAM, 70); };
  const ad = media(1), at = media(-1); g.add(ad, at);
  // cortado (Q3), c = segundos desde el corte (o -1): el moñito salta hacia adelante y cae con su media vuelta; la de atrás cae por detrás
  g.userData.corta = (c) => { const f = c < 0 ? 0 : c, z = 0.18 * Math.min(1, f / 0.2) ** 1.6, y = -4.6 * Math.pow(Math.max(0, f - 0.05), 2); m.position.set(0.05 * f, yk + y, zk + z); m.rotation.set(0, 0, -1.1 * f); arr.position.set(0.05 * f, y, z); ad.position.set(0, y, 0.6 * z); ad.rotation.x = 0.5 * f; at.position.set(0, y * 1.15, -0.05 * f); };
  g.userData.monito = m; return sombras(g);
}
const ATA1 = crearAtadura(0), ATA2 = crearAtadura(0); ESC.add(ATA1, ATA2);
// ---- EL SOPORTE NUEVO: gancho arriba, gancho abajo y la goma, verde de marca ----
const GOMA_V = mat(0x5ce611, 0.55, { emissive: 0x2f7a08, emissiveIntensity: 0.25 });
function crearSoporte() {
  const g = new THREE.Group(), f = new THREE.Shape(); f.moveTo(-0.062, 0.105); f.lineTo(0.062, 0.105); f.quadraticCurveTo(0.082, 0.1, 0.08, 0.08); f.lineTo(0.05, -0.09); f.quadraticCurveTo(0.045, -0.105, 0.03, -0.105); f.lineTo(-0.03, -0.105); f.quadraticCurveTo(-0.045, -0.105, -0.05, -0.09); f.lineTo(-0.08, 0.08); f.quadraticCurveTo(-0.082, 0.1, -0.062, 0.105);   // (en ocho se leía como un número 8)
  g.add(mesh(new THREE.ExtrudeGeometry(f, { depth: 0.04, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 3 }), GOMA_V, 0, 0, -0.02)); g.add(caja(0.07, 0.022, 0.012, M.gd, 0, 0.0, 0.027, 0.008));
  for (const s of [-1, 1]) { const b = mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 12).rotateX(Math.PI / 2), METAL, 0, s * 0.056, 0); g.add(b); g.add(mesh(new THREE.SphereGeometry(0.024, 14, 10), METAL, 0, s * 0.056, 0.068)); g.add(tubo([V3(0, s * 0.056, -0.05), V3(0, s * 0.09, -0.06), V3(0, s * 0.15, -0.03)], 0.014, false, METAL, 14)); }
  return sombras(g);
}
const SOPS = [-0.24, 0.24].map((x) => { const s = crearSoporte(); s.position.set(x, -0.12, 0.04); ESC.add(s); return s; });
function ponerEscape(modo, bal = 0) {   // bal: balanceo (radianes)
  const v = modo === "verde"; ATA1.visible = !v; ATA2.visible = modo === "dos"; ATA1.position.x = modo === "dos" ? -0.19 : 0; ATA2.position.x = 0.19; for (const s of SOPS) s.visible = v;
  SIL.position.y = v ? -0.24 - SH : -GAP - SH; SIL.rotation.z = v ? 0 : 0.045; ESC.rotation.set(bal * 0.25, 0, bal);
}
const NUDO_W = (x = 0) => ESC.localToWorld(V3(x, -0.185, 0.03));
// ---- EL PARAGOLPES SUELTO del beige: agarrado de una punta, caído de la otra, colgado de otro moñito igual ----
const PARAG = new THREE.Group(); let MONI_G;
{
  const L = autoG.userData.L; autoG.add(PARAG);
  autoG.add(caja(1.46, 0.17, 0.05, M.navy, 0, 0.37, L / 2 - 0.0, 0.02));   // el hueco que deja
  const p = new THREE.Group(); p.position.set(-0.72, 0.36, L / 2 + 0.07); p.rotation.z = -0.165; PARAG.add(p); p.add(caja(1.54, 0.16, 0.14, M.cr3, 0.72, 0, 0, 0.05)); p.add(plano(0.42, 0.123, autoG.userData.patenteT, 0.6, 0.0, 0.077));
  MONI_G = crearMonito(0.0095); MONI_G.scale.setScalar(1.15); MONI_G.position.set(0.47, 0.31, L / 2 + 0.16); PARAG.add(MONI_G);
  { const t = mesh(new THREE.TorusGeometry(0.03, 0.009, 10, 26), METAL, 0.47, 0.49, L / 2 + 0.05); t.rotation.y = 0.5; PARAG.add(t); PARAG.add(caja(0.05, 0.05, 0.05, METAL2, 0.47, 0.525, L / 2 + 0.03, 0.012)); }   // el ojal de la carrocería: de ahí cuelga
  PARAG.add(trenza(V3(0.47, 0.475, L / 2 + 0.06), V3(0.47, 0.325, L / 2 + 0.155), 2.2, 0.0098, 0.011)); PARAG.add(tubo([V3(0.47, 0.31, L / 2 + 0.16), V3(0.475, 0.2, L / 2 + 0.165), V3(0.47, 0.1, L / 2 + 0.13), V3(0.47, 0.06, L / 2 + 0.06)], 0.0105));
  sombras(PARAG);
}
// (r2) la puerta del conductor con la ventanilla baja: panel de borde recto (tapa el torso de Graciela). Sin el espejo de ese lado
{ const c = mat(0xcbb78c, 0.42), X = autoG.userData.W / 2; autoG.add(caja(0.07, 0.34, 0.98, c, X - 0.02, 0.655, 0.1, 0.02)); autoG.add(caja(0.1, 0.035, 0.98, M.navy3, X - 0.03, 0.825, 0.1, 0.012)); sombras(autoG); autoG.children.filter((o) => o.isMesh && Math.abs(o.position.y - 0.9) < 1e-6 && o.position.x > 0.7).forEach((o) => (o.visible = false)); }
// ---- el rollito de alambre que Óscar saca del bolsillo (P5) ----
const ROLLO = new THREE.Group(); scene.add(ROLLO); for (let i = 0; i < 6; i++) { const t = mesh(new THREE.TorusGeometry([0.066, 0.056, 0.07, 0.06, 0.064, 0.053][i], 0.0075, 8, 30), ALAM, [0, 0.006, -0.004, -0.007, 0.004, 0][i], [0, -0.006, 0.005, 0.004, 0.007, -0.003][i], -0.025 + i * 0.011); t.rotation.set([0.1, -0.12, 0.05, 0.16, -0.08, 0.1][i], [0.12, 0.05, -0.14, 0.02, 0.1, -0.1][i], 0); ROLLO.add(t); } ROLLO.add(tubo([V3(0.062, 0, 0), V3(0.09, 0.05, 0.01), V3(0.13, 0.07, 0.0)], 0.0085, false, ALAM, 14)); sombras(ROLLO);
// ---- (r1) el alicate de corte (Q3): bocas en cuña con filo, bulón y mangos rojos curvos. Boca hacia +y, origen en la punta. u = apertura ----
const ALIC = new THREE.Group(); scene.add(ALIC); const ALIC_B = [], ROJO_M = mat(0xc7655b, 0.42);
for (const s of [-1, 1]) {
  const b = new THREE.Group(); b.position.y = -0.19; ALIC.add(b); b.userData.s = s;
  const f = new THREE.Shape(); f.moveTo(0, 0.0); f.lineTo(0, 0.185); f.lineTo(s * 0.012, 0.19); f.quadraticCurveTo(s * 0.062, 0.12, s * 0.064, 0.03); f.quadraticCurveTo(s * 0.06, -0.03, s * 0.02, -0.045); f.lineTo(-s * 0.02, -0.03); f.closePath();
  b.add(mesh(new THREE.ExtrudeGeometry(f, { depth: 0.045, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2 }), METAL, 0, 0, -0.0225)); b.add(caja(0.007, 0.13, 0.05, PUNTA, s * 0.004, 0.115, 0, 0.002));   // el filo
  b.add(tubo([V3(-s * 0.01, -0.01, 0), V3(-s * 0.055, -0.075, 0), V3(-s * 0.086, -0.17, 0), V3(-s * 0.088, -0.29, 0), V3(-s * 0.066, -0.44, 0)], 0.027, false, ROJO_M, 30)); b.add(mesh(new THREE.SphereGeometry(0.027, 14, 10), ROJO_M, -s * 0.066, -0.44, 0)); ALIC_B.push(b);
}
{ const p = mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.075, 28).rotateX(Math.PI / 2), METAL2, 0, -0.19, 0); ALIC.add(p); ALIC.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.082, 20).rotateX(Math.PI / 2), PUNTA, 0, -0.19, 0)); } sombras(ALIC); ALIC.traverse((o) => { o.receiveShadow = false; });
// ---- la llave del auto de Walter con el moñito de llavero (Q5) ----
const LLAVE = new THREE.Group(); scene.add(LLAVE); let MONI_L;   // origen: la argolla; la llave cuelga de un lado y el moñito del otro
{
  // la argolla grande; la argollita de la llave y el ganchito del moñito PASAN por ella (de canto, enganchadas abajo)
  const R = 0.034; LLAVE.add(mesh(new THREE.TorusGeometry(R, 0.0048, 12, 40), METAL, 0, 0, 0));
  const k = new THREE.Group(); k.position.set(-0.016, -0.03, 0); k.rotation.z = -0.3; LLAVE.add(k); { const a = mesh(new THREE.TorusGeometry(0.014, 0.0036, 10, 24), METAL, 0, -0.007, 0); a.rotation.y = 1.15; k.add(a); }
  const c = new THREE.Group(); c.position.y = -0.072; k.add(c); c.add(caja(0.022, 0.022, 0.016, M.navy, 0, 0.05, 0, 0.007)); c.add(caja(0.06, 0.092, 0.026, M.navy, 0, 0, 0, 0.018)); c.add(caja(0.048, 0.08, 0.03, M.edge, 0, 0, 0, 0.014)); for (const [y, m] of [[0.018, M.g], [-0.018, M.cr]]) c.add(mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.006, 24).rotateX(Math.PI / 2), m, 0, y, 0.017)); c.add(caja(0.018, 0.075, 0.008, METAL, 0, -0.08, 0, 0.003));
  { const a = mesh(new THREE.TorusGeometry(0.012, 0.0042, 10, 24), ALAM, 0.018, -0.036, 0); a.rotation.y = 1.2; LLAVE.add(a); }
  LLAVE.add(trenza(V3(0.02, -0.046, 0.002), V3(0.062, -0.092, 0.018), 1.6, 0.0052, 0.006)); MONI_L = crearMonito(0.0115); MONI_L.scale.setScalar(0.6); MONI_L.position.set(0.066, -0.098, 0.02); MONI_L.rotation.z = -0.1; LLAVE.add(MONI_L); sombras(LLAVE);
}
// ---- EL CARRITO DE HERRAMIENTAS con la tablet en el atril (parte 2) ----
const CAR_H = 0.84, CARRO = new THREE.Group(); scene.add(CARRO);
{
  const W = 0.7, D = 0.44; CARRO.add(caja(W, 0.05, D, M.madera, 0, CAR_H - 0.025, 0, 0.015)); CARRO.add(caja(W - 0.05, 0.62, D - 0.05, M.edge, 0, 0.48, 0, 0.02));
  for (let i = 0; i < 3; i++) { CARRO.add(caja(W - 0.12, 0.165, 0.02, M.navy3, 0, 0.685 - i * 0.19, D / 2 - 0.018, 0.01)); CARRO.add(caja(0.26, 0.028, 0.03, M.g, 0, 0.72 - i * 0.19, D / 2 + 0.0, 0.008)); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.045, 20), M.goma, sx * (W / 2 - 0.09), 0.075, sz * (D / 2 - 0.08)); r.rotation.z = Math.PI / 2; CARRO.add(r); } sombras(CARRO);
}
// ---- la hoja de Maxi (P3): la orden de papel en su tablilla ----
const HOJA = new THREE.Group(); scene.add(HOJA);
{ const t = lienzo(500, 680, (x, w, h) => { x.fillStyle = "#f6f4ea"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 60, w, 96); x.fillStyle = "#efeee5"; x.font = F(900, 58); x.textBaseline = "middle"; x.textAlign = "center"; x.fillText("Orden", w / 2, 110); x.fillStyle = "#b9c6d8"; for (let i = 0; i < 6; i++) x.fillRect(40, 240 + i * 72, 420, 6); x.fillStyle = "#1f3a78"; x.textAlign = "left"; x.font = CAV(84); x.fillText("aceite ✓", 50, 214); x.fillText("filtro ✓", 50, 290); });
  HOJA.add(caja(0.27, 0.37, 0.012, mat(0x8a5f3a, 0.8), 0, 0, -0.008, 0.012)); HOJA.add(plano(0.25, 0.34, t, 0, -0.008, 0.0)); HOJA.add(caja(0.1, 0.03, 0.02, METAL, 0, 0.17, 0.004, 0.006)); sombras(HOJA); }
// ---- un celular en la mano (Walter y Graciela): la pantalla mira a +z ----
function crearCelMano(tex, piel) {
  const g = new THREE.Group(); g.add(caja(0.17, 0.33, 0.024, M.navy, 0, 0, 0, 0.022)); g.add(plano(0.15, 0.3, tex, 0, 0, 0.0135, true));
  g.add(caja(0.16, 0.318, 0.01, M.edge, 0, 0, -0.01, 0.02)); g.add(caja(0.066, 0.076, 0.014, M.navy, 0.04, 0.11, -0.018, 0.016)); for (const [x, y] of [[0.026, 0.126], [0.054, 0.126], [0.026, 0.096]]) { g.add(mesh(new THREE.CylinderGeometry(0.0115, 0.0115, 0.008, 22).rotateX(Math.PI / 2), METAL, x, y, -0.026)); g.add(mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.009, 20).rotateX(Math.PI / 2), M.navy, x, y, -0.0265)); }
  const mano = new THREE.Group(); g.add(mano); const m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.86).getHex(), 0.6), cap = (r, a, c, q = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), q); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); mano.add(o); };
  mano.add(mesh(rbox(0.14, 0.14, 0.05, 0.024, 4), m, 0.01, -0.09, -0.042)); for (let i = 0; i < 4; i++) { const y = -0.02 - i * 0.036; cap(0.0175, V3(-0.06, y, -0.036), V3(-0.098, y + 0.004, -0.008), i % 2 ? som : m); cap(0.0165, V3(-0.098, y + 0.004, -0.008), V3(-0.082, y + 0.006, 0.022), i % 2 ? som : m); }
  cap(0.021, V3(0.06, -0.1, -0.03), V3(0.1, -0.05, -0.002)); cap(0.019, V3(0.1, -0.05, -0.002), V3(0.076, -0.01, 0.024)); cap(0.042, V3(0.01, -0.15, -0.045), V3(0.012, -0.2, -0.05)); g.userData.mano = mano; g.userData.muneca = V3(0.012, -0.21, -0.05); return sombras(g);
}
// ---- LA COCINA DE WALTER (x = 60): pared crema lisa, mesada, una taza y luz de mañana ----
const KX = 60, COC = new THREE.Group(); COC.position.x = KX; scene.add(COC);
{
  const pc = mat(0xe8e3d2, 0.95), s = (o) => { o.castShadow = false; COC.add(o); return o; }; s(mesh(new THREE.BoxGeometry(9, 5, 0.1), pc, 0, 2.5, -1.5)); s(mesh(new THREE.PlaneGeometry(9, 9), M.cr3, 0, 0, 0)).rotation.x = -Math.PI / 2;
  s(caja(5, 0.08, 0.6, M.madera, 0, 0.96, -1.15, 0.02)); s(caja(5, 0.9, 0.54, M.edge, 0, 0.46, -1.15, 0.02)); s(caja(1.7, 0.06, 0.3, M.madera, -0.95, 2.18, -1.3, 0.01));
  for (const [x, c, h] of [[-1.35, M.g, 0.17], [-1.05, M.edge, 0.22], [-0.72, M.cr, 0.15]]) COC.add(mesh(new THREE.CylinderGeometry(0.075, 0.07, h, 24), c, x, 2.21 + h / 2, -1.3));
  { const v = new THREE.Group(); v.position.set(0.95, 1.95, -1.44); COC.add(v); v.add(caja(1.1, 1.0, 0.06, M.cr2, 0, 0, 0, 0.02)); const c = plano(0.96, 0.86, lienzo(64, 64, (x) => { const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, "#a9c3dc"); g.addColorStop(1, "#dfe8ef"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }), 0, 0, 0.035, true); v.add(c); v.add(caja(0.05, 0.9, 0.05, M.cr2, 0, 0, 0.04, 0.01)); }
  sombras(COC); COC.traverse((o) => { if (o.isMesh && o.geometry.type === "BoxGeometry") o.castShadow = false; });
}
// =====================================================================================================
// MANOS
// =====================================================================================================
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// ---- un brazo suelto (hombro, codo y muñeca donde se diga): para tocar la tablet POR DELANTE, que la cinemática del personaje no llega ----
function crearBrazoLibre(piel, manga, izq = false) {
  const g = new THREE.Group(), mg = mat(manga, 0.7), hueso = () => mesh(new THREE.CylinderGeometry(1, 1, 1, 18), mg), b = { g, a: hueso(), c: mesh(new THREE.SphereGeometry(0.058, 18, 14), mg), d: hueso(), h: mesh(new THREE.SphereGeometry(0.066, 18, 14), mg), puno: mesh(new THREE.TorusGeometry(0.05, 0.017, 10, 24), mg), mano: crearManoToque(piel, izq), izq };
  for (const o of [b.a, b.c, b.d, b.h, b.puno, b.mano]) g.add(o); scene.add(g); g.visible = false; return b;
}
const _Y = V3(0, 1, 0);
function ponerHueso(o, p, q, r) { const d = q.clone().sub(p), L = d.length(); o.position.copy(p).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(_Y, d.normalize()); o.scale.set(r, L, r); }
// S, E, W en el mundo; la mano apunta a `dir` con el dorso hacia `dorso`
function ponerBrazoLibre(b, S, E, W, dir, dorso, k = 1.15) {
  b.g.visible = true; b.h.position.copy(S); b.c.position.copy(E); ponerHueso(b.a, S, E, 0.056); ponerHueso(b.d, E, W, 0.05); b.puno.position.copy(W); b.puno.quaternion.setFromUnitVectors(V3(0, 0, 1), W.clone().sub(E).normalize());
  b.mano.position.copy(W); b.mano.scale.set((b.izq ? -1 : 1) * k, k, k); const y = dir.clone().normalize(), z = dorso.clone().addScaledVector(y, -dorso.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); b.mano.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// ---- (r2) la mano que AGARRA el termo (P3b): la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ---- (r1) la mano que PINZA la argolla: índice por detrás, pulgar por delante. Origen en la pinza; la muñeca en PINZA_M; +x hacia los dedos, +z a cámara ----
const PINZA_M = V3(-0.178, -0.052, 0);
function crearManoPinza(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.84).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); return o; };
  { const p = mesh(rbox(0.105, 0.112, 0.062, 0.028, 4), m, -0.122, -0.018, -0.004); p.rotation.z = 0.2; g.add(p); }
  cap(0.018, V3(-0.08, 0.026, -0.016), V3(-0.038, 0.032, -0.019)); cap(0.0165, V3(-0.038, 0.032, -0.019), V3(0.0, 0.004, -0.014));   // el índice
  for (let i = 0; i < 3; i++) { const y = -0.006 - i * 0.031, l = 0.042 - i * 0.007; cap(0.0165, V3(-0.09, y, -0.012), V3(-0.09 + l, y - 0.004, -0.014), i % 2 ? m : som); }   // los otros tres, doblados
  cap(0.0205, V3(-0.112, -0.03, 0.026), V3(-0.05, -0.004, 0.03)); cap(0.0185, V3(-0.05, -0.004, 0.03), V3(-0.002, 0.004, 0.019)); { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0.0, 0.005, 0.0355); u.scale.set(0.0125, 0.0105, 0.004); g.add(u); }   // el pulgar, adelante
  cap(0.044, V3(-0.15, -0.036, -0.002), PINZA_M.clone()); return sombras(g);
}
// con la manga (hacia la muñeca), para los insertos
function conManga(g, color, L = 0.5, dir = V3(-0.8, -0.6, 0)) { const mg = mat(color, 0.7), a = PINZA_M.clone().addScaledVector(dir.clone().normalize(), -0.02), d = dir.clone().normalize(), o = mesh(new THREE.CylinderGeometry(0.066, 0.085, L, 22), mg); o.position.copy(a).addScaledVector(d, L / 2); o.quaternion.setFromUnitVectors(V3(0, -1, 0), d); g.add(o); const t = mesh(new THREE.TorusGeometry(0.062, 0.017, 10, 26), mg); t.position.copy(a); t.quaternion.setFromUnitVectors(V3(0, 0, 1), d); g.add(t); return sombras(g); }
