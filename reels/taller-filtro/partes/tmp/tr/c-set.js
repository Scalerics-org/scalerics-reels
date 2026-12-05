// =====================================================================================================
// EL TALLER "MECÁNICA ÓSCAR": pared del fondo z = -5 con el portón a la calle (a la derecha), el elevador de dos columnas a
// la izquierda, el banco de trabajo con cajón y la tablet en el atril, la pila de cubiertas, el panel de herramientas, el
// tablero de llaves y el cartel con el nombre arriba del portón
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const ZF = -5.0, HW = 4.4;
const PORTON = { x0: -0.6, x1: 3.5, alto: 3.0 }, PCX = (PORTON.x0 + PORTON.x1) / 2;
const LX = -2.75, LZ = -2.75;
const COL = [LX - 1.3, LX + 1.3];
const BANCO = { x: -4.15, z: 1.75, L: 2.0, P: 0.7, alto: 0.94 };   // el banco de trabajo (adelante a la izquierda, al lado de la estantería), largo en x, de frente a la cámara
const CUB = { x: -1.05, z: -0.9 };                                   // la pila de cubiertas (Maxi se sienta)
const CARPOS = { x: LX, z: LZ };                                    // el auto de Walter, en el elevador
const bloqueT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; for (let i = 0; i < 4; i++) { x.fillRect(0, i * 128, w, 6); for (let j = 0; j < 3; j++) x.fillRect(((j * 2 + (i % 2)) * 256) / 2 % w, i * 128, 6, 128); } });
bloqueT.wrapS = bloqueT.wrapT = THREE.RepeatWrapping;
let luzPorton;
{
  const piso = mesh(new THREE.PlaneGeometry(13, 15), M.hormigon, 0, 0, 2.0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const franja = (w, d, x, z) => { const f = mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: C.g }), x, 0.004, z); f.rotation.x = -Math.PI / 2; f.castShadow = false; SET.add(f); };
  const fx0 = COL[0] - 0.45, fx1 = COL[1] + 0.45, fz0 = LZ - 1.85, fz1 = LZ + 1.85;
  franja(fx1 - fx0, 0.09, (fx0 + fx1) / 2, fz0); franja(fx1 - fx0, 0.09, (fx0 + fx1) / 2, fz1); franja(0.09, fz1 - fz0, fx0, (fz0 + fz1) / 2); franja(0.09, fz1 - fz0, fx1, (fz0 + fz1) / 2);
  { const s = new THREE.Shape(); s.moveTo(PORTON.x0, 0); s.lineTo(PORTON.x1, 0); s.lineTo(PORTON.x1 + 0.9, 2.6); s.lineTo(PORTON.x0 + 0.5, 2.6); s.closePath();
    luzPorton = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: 0xf6efdc, transparent: true, opacity: 0.5, depthWrite: false })); luzPorton.rotation.x = Math.PI / 2; luzPorton.position.set(0, 0.006, ZF); luzPorton.renderOrder = 1; scene.add(luzPorton); }
  const tramo = (x0, x1, y0, y1, z = ZF) => {
    const w = x1 - x0;
    if (y0 < 2.2) { const hb = Math.min(2.2, y1) - y0, t = bloqueT.clone(); t.needsUpdate = true; t.repeat.set(w / 1.6, hb / 1.6); const b = mesh(new THREE.BoxGeometry(w, hb, 0.2), [M.navy2, M.navy2, M.navy2, M.navy2, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), M.navy2], (x0 + x1) / 2, y0 + hb / 2, z); b.castShadow = false; SET.add(b); }
    if (y1 > 2.2) { const y = Math.max(2.2, y0), c = mesh(new THREE.BoxGeometry(w, y1 - y, 0.2), M.pared, (x0 + x1) / 2, (y + y1) / 2, z); c.castShadow = false; SET.add(c); }
  };
  tramo(-6.5, PORTON.x0, 0, HW); tramo(PORTON.x1, 6.5, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 6.4, 0, 0); g.rotation.y = -sx * Math.PI / 2; SET.add(g); const b = mesh(new THREE.BoxGeometry(15, 2.2, 0.2), M.navy2, 0, 1.1, 0); b.castShadow = false; g.add(b); const c = mesh(new THREE.BoxGeometry(15, HW - 2.2, 0.2), M.pared, 0, 2.2 + (HW - 2.2) / 2, 0); c.castShadow = false; g.add(c); }
  { const b = mesh(new THREE.BoxGeometry(13, 2.2, 0.2), M.navy2, 0, 1.1, 9.0); b.castShadow = false; SET.add(b); const c = mesh(new THREE.BoxGeometry(13, HW - 2.2, 0.2), M.pared, 0, 2.2 + (HW - 2.2) / 2, 9.0); c.castShadow = false; SET.add(c); }
  const techo = mesh(new THREE.PlaneGeometry(13, 15), new THREE.MeshBasicMaterial({ color: 0xdedbcd }), 0, HW, 2.0); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  for (const z of [-2.5, 1.0, 4.5]) SET.add(caja(13, 0.22, 0.2, M.navy3, 0, HW - 0.11, z, 0.01));
  for (const x of [PORTON.x0 - 0.08, PORTON.x1 + 0.08]) SET.add(caja(0.16, PORTON.alto + 0.1, 0.3, M.navy3, x, (PORTON.alto + 0.1) / 2, ZF + 0.08, 0.02));
  SET.add(caja(PORTON.x1 - PORTON.x0 + 0.32, 0.16, 0.3, M.navy3, PCX, PORTON.alto + 0.04, ZF + 0.08, 0.02));
  { const rollo = mesh(new THREE.CylinderGeometry(0.2, 0.2, PORTON.x1 - PORTON.x0 + 0.2, 28), M.cr, PCX, PORTON.alto + 0.25, ZF + 0.36); rollo.rotation.z = Math.PI / 2; SET.add(rollo); }
  SET.add(caja(PORTON.x1 - PORTON.x0, 0.05, 0.12, M.cr3, PCX, 0.025, ZF + 0.12, 0.01));
  // el cartel "MECÁNICA ÓSCAR" arriba del portón (inventado; navy con letras crema)
  const nomT = lienzo(1024, 200, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 22, w, 22); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MECÁNICA ÓSCAR", 900, 120, w - 80); x.fillText("MECÁNICA ÓSCAR", w / 2, h / 2 - 4); });
  const cartelIn = plano(2.9, 0.56, nomT, PCX, 3.72, ZF + 0.12); SET.add(cartelIn); SET.userData.cartelIn = cartelIn;
  { const af2 = plano(3.2, 0.62, nomT, PCX, 3.62, ZF - 0.12); af2.rotation.y = Math.PI; SET.add(af2); SET.userData.cartelAf = af2; }   // (r2) el cartel de afuera
  // la calle: vereda, asfalto, vereda de enfrente, fachadas
  const af = (w, d, x, z, m, y = 0) => { const p = mesh(new THREE.PlaneGeometry(w, d), m, x, y, z); p.rotation.x = -Math.PI / 2; p.castShadow = false; SET.add(p); };
  af(30, 1.8, 0, ZF - 1.0, M.cr, 0.12); SET.add(caja(30, 0.12, 0.14, M.cr3, 0, 0.06, ZF - 1.93, 0.02));
  af(30, 4.4, 0, ZF - 4.1, M.asfalto, 0.0);
  for (let i = -6; i <= 6; i++) af(1.2, 0.12, i * 2.4, ZF - 4.1, M.cr, 0.003);
  af(30, 2.0, 0, ZF - 7.3, M.cr, 0.12);
  const fach = mesh(new THREE.BoxGeometry(30, 5, 0.3), M.pared, 0, 2.5, ZF - 8.4); fach.castShadow = false; SET.add(fach);
  for (let i = -4; i <= 4; i++) { SET.add(caja(1.1, 1.3, 0.08, M.navy3, i * 2.6 + 0.6, 2.4, ZF - 8.22, 0.03)); SET.add(caja(0.96, 1.16, 0.06, mat(0x2c4268, 0.3), i * 2.6 + 0.6, 2.4, ZF - 8.19, 0.02)); }
  SET.add(caja(30, 0.5, 0.1, M.g, 0, 0.25, ZF - 8.22, 0.02));
  for (const x of [PORTON.x0 - 4.2]) {   // (r2) el árbol de la vereda se veía como una piedra verde junto al gancho
  const g = new THREE.Group(); g.position.set(x, 0.12, ZF - 7.2); SET.add(g);
    g.add(mesh(new THREE.CylinderGeometry(0.08, 0.11, 1.9, 8), mat(0x6b4a32, 0.9), 0, 0.95, 0));
    semilla = 5 + Math.round(x); for (let i = 0; i < 5; i++) g.add(mesh(new THREE.IcosahedronGeometry(0.55 + az() * 0.2, 0), i % 2 ? M.gd : M.g, (az() - 0.5) * 0.7, 2.25 + az() * 0.55, (az() - 0.5) * 0.5)); }
}
// ---- el elevador de dos columnas (brazos verdes) ----
const ELEV = { g: new THREE.Group(), brazos: [] };
{
  SET.add(ELEV.g);
  for (const x of COL) { SET.add(caja(0.3, 3.4, 0.34, M.cr3, x, 1.7, LZ, 0.03)); SET.add(caja(0.5, 0.04, 0.6, M.navy3, x, 0.02, LZ, 0.01)); SET.add(caja(0.06, 3.1, 0.06, M.acero, x + Math.sign(LX - x) * 0.17, 1.65, LZ + 0.12, 0.01)); }
  SET.add(caja(COL[1] - COL[0] + 0.3, 0.16, 0.26, M.navy3, LX, 3.48, LZ, 0.02));
  SET.add(caja(0.24, 0.3, 0.16, M.cr, COL[1] + 0.02, 1.25, LZ + 0.25, 0.03));
  SET.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 16).rotateX(Math.PI / 2), M.g, COL[1] + 0.02, 1.29, LZ + 0.34));
  for (const x of COL) {
    const carro = new THREE.Group(); carro.position.set(x + Math.sign(LX - x) * 0.2, 0, LZ); ELEV.g.add(carro);
    carro.add(caja(0.16, 0.42, 0.42, M.navy, 0, 0.21, 0, 0.02));
    for (const sz of [-1, 1]) {
      const piv = new THREE.Group(); piv.position.set(0, 0.06, sz * 0.14); carro.add(piv);
      const brazo = new THREE.Group(); piv.add(brazo);
      brazo.add(caja(0.12, 0.08, 1.0, M.g, 0, 0, 0.5, 0.02));
      brazo.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 16), M.goma, 0, 0.075, 0.95));
      ELEV.brazos.push({ piv, sx: Math.sign(LX - x), sz, carro });
    }
  }
  sombras(ELEV.g);
}
function ponerElevador(h, abre) {
  for (const b of ELEV.brazos) {
    b.carro.position.y = h;
    const xp = b.carro.position.x, dx = (LX - b.sx * 0.55) - xp, dz = b.sz * 0.95 - b.sz * 0.14;
    const aCerr = Math.atan2(dx, dz), aAb = b.sz > 0 ? -b.sx * 0.18 : Math.PI + b.sx * 0.18;
    b.piv.rotation.y = lerp(aCerr, aAb, abre);
  }
}
// ---- el banco de trabajo: tablón de madera, frente navy3 con cajones (manijas verdes; uno se abre en Q5), una morsa ----
const CAJON = new THREE.Group();
{
  const g = new THREE.Group(); g.position.set(BANCO.x, 0, BANCO.z); SET.add(g);
  const { L, P, alto: H } = BANCO;
  g.add(caja(L, 0.08, P, M.madera, 0, H - 0.04, 0, 0.015));
  g.add(caja(L - 0.08, H - 0.1, P - 0.06, M.navy3, 0, (H - 0.1) / 2, 0, 0.02));
  for (let i = 0; i < 3; i++) { if (i === 2) continue; g.add(caja(0.58, 0.22, 0.02, M.navy2, -L / 2 + 0.38 + i * 0.64, H - 0.26, P / 2 - 0.02, 0.01)); g.add(caja(0.18, 0.03, 0.03, M.g, -L / 2 + 0.38 + i * 0.64, H - 0.26, P / 2 - 0.005, 0.008)); }
  const mo = new THREE.Group(); mo.position.set(-L / 2 + 0.22, H, 0.05); g.add(mo);
  mo.add(caja(0.2, 0.06, 0.24, M.acero, 0, 0.03, 0, 0.01)); mo.add(caja(0.18, 0.16, 0.08, M.acero, 0, 0.14, 0.06, 0.01)); mo.add(caja(0.18, 0.16, 0.08, M.acero, 0, 0.14, -0.06, 0.01));
  // el cajón de la derecha (se abre): frente navy2 con manija verde, caja de madera
  CAJON.position.set(BANCO.x - L / 2 + 0.38 + 2 * 0.64, H - 0.26, BANCO.z + P / 2 - 0.02); scene.add(CAJON);
  CAJON.add(caja(0.58, 0.22, 0.02, M.navy2, 0, 0, 0, 0.01)); CAJON.add(caja(0.18, 0.03, 0.03, M.g, 0, 0, 0.015, 0.008));
  CAJON.add(caja(0.52, 0.16, 0.5, M.madera, 0, 0, -0.26, 0.01));
  sombras(CAJON);
  // el atril con las llaves ordenadas y unas llaves combinadas sueltas
  for (let i = 0; i < 5; i++) { const k = caja(0.03, 0.012, 0.2, M.acero, 0.1 + i * 0.07, H + 0.006, 0.12, 0.004); k.rotation.y = 0.1 * (i - 2); g.add(k); }
}
// ---- el panel de herramientas (pared del fondo, detrás del elevador) y el tablero de llaves (a la derecha del portón) ----
const panelT = lienzo(1024, 586, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#d9d7c9"; for (let i = 18; i < w; i += 36) for (let j = 18; j < h; j += 36) { x.beginPath(); x.arc(i, j, 4.5, 0, 7); x.fill(); }
  x.fillStyle = "#16243d";
  for (let i = 0; i < 6; i++) rr(x, 80 + i * 48, 80, 18, 110 + i * 18, 9);
  for (let i = 0; i < 4; i++) rr(x, 460 + i * 58, 80, 28, 70, 10);
  rr(x, 780, 70, 20, 150, 8); rr(x, 730, 64, 120, 34, 10);
});
{
  const PX0 = -5.9, PX1 = -3.8, PY0 = 1.0, PY1 = 2.2;
  SET.add(caja(PX1 - PX0 + 0.08, PY1 - PY0 + 0.08, 0.04, M.navy3, (PX0 + PX1) / 2, (PY0 + PY1) / 2, ZF + 0.12, 0.01));
  SET.add(plano(PX1 - PX0, PY1 - PY0, panelT, (PX0 + PX1) / 2, (PY0 + PY1) / 2, ZF + 0.142));
  const g = new THREE.Group(); g.position.set(4.7, 1.55, ZF + 0.12); SET.add(g);
  g.add(caja(1.1, 0.7, 0.04, M.navy3, 0, 0, 0, 0.02));
  ["GRACIELA", "WALTER", "SERGIO", "DANIEL", "NELLY", "PABLO"].forEach((n, i) => {
    const cx = -0.36 + (i % 3) * 0.36, cy = 0.17 - Math.floor(i / 3) * 0.32;
    g.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 6).rotateX(Math.PI / 2), M.acero, cx, cy + 0.08, 0.04));
    g.add(caja(0.02, 0.06, 0.01, M.acero, cx, cy + 0.03, 0.05, 0.004));
    const et = lienzo(256, 100, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(64); x.fillText(n, w / 2, h / 2 + 4); });
    g.add(plano(0.28, 0.11, et, cx, cy - 0.04, 0.055));
  });
  // el carro de herramientas al fondo a la derecha
  const k = new THREE.Group(); k.position.set(5.2, 0, ZF + 0.9); k.rotation.y = -0.2; SET.add(k);
  k.add(caja(0.72, 0.82, 0.46, M.navy3, 0, 0.53, 0, 0.03)); k.add(caja(0.76, 0.04, 0.5, M.navy, 0, 0.96, 0, 0.01));
  for (let i = 0; i < 5; i++) { const y = 0.24 + i * 0.15; k.add(caja(0.66, 0.12, 0.03, M.navy2, 0, y, 0.24, 0.01)); k.add(caja(0.3, 0.025, 0.03, M.g, 0, y + 0.02, 0.27, 0.008)); }
}
// ---- la pila de cubiertas (Maxi se sienta arriba) ----
const bandaT = lienzo(512, 64, (x, w, h) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a3f4a"; for (let i = 0; i < 32; i++) { x.fillRect(i * 16, 8, 6, 20); x.fillRect(i * 16 + 8, 36, 6, 20); } });
bandaT.wrapS = THREE.RepeatWrapping; bandaT.repeat.set(3, 1);
function crearCubierta() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 32, 1, true), new THREE.MeshStandardMaterial({ map: bandaT, roughness: 0.9, side: THREE.DoubleSide })));
  for (const s of [-1, 1]) { const a = mesh(new THREE.RingGeometry(0.17, 0.34, 32), new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.9, side: THREE.DoubleSide }), 0, s * 0.1, 0); a.rotation.x = Math.PI / 2; SET.add; g.add(a); }
  return g;
}
const N_CUB = 3, ALTO_CUB = N_CUB * 0.2;
{
  const P2b = new THREE.Group(); P2b.position.set(5.0, 0, -2.4); SET.add(P2b); for (let i = 0; i < 4; i++) { const c = crearCubierta(); c.position.set((i % 2) * 0.03, 0.1 + i * 0.2, 0); c.rotation.y = i * 0.5; P2b.add(c); } sombras(P2b); }
// la tablet del banco (en el atril, vertical): la orden del turno y los turnos de mañana (parte 2)
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); tabletBanco.position.set(BANCO.x + 0.45, BANCO.alto, BANCO.z + 0.02); tabletBanco.rotation.y = 0.12; scene.add(tabletBanco);

