// =====================================================================================================
// LA ESQUINA: un solo módulo (paredes en ángulo recto, ochava con la puerta, vereda, cordón, cielo liso) con dos vestidos: la casa de
// Carolina (x = 100) y "Lorena Estética" (x = 140). El que habla está parado en (X, 0, 0); la ochava mira a (-x, +z).
// De cerca, desde la derecha, atrás solo hay cielo; la cámara se abre hacia la izquierda y aparece la puerta.
// =====================================================================================================
const XE = { casa: 100, local: 140 }, OCH = { x: 1.05, z: 0.05, w: 1.84, pu0: -0.6, pu1: 0.36, hp: 2.06 };
const ESQ = {}, HOJAL = new THREE.Group();
const CELESTE = 0xa9d4f2;
function crearEsquina(tipo) {
  const g = new THREE.Group(); g.position.set(XE[tipo], 0, 0); scene.add(g); ESQ[tipo] = g;
  const local = tipo === "local", PA = local ? mat(0xe4e0cf, 0.9) : mat(0xf0dcb4, 0.9), H = 3.05, zoc = local ? M.navy3 : mat(0xc79a68, 0.85);
  const n = Math.SQRT1_2, A = [OCH.x - n * OCH.w / 2, OCH.z - n * OCH.w / 2], B = [OCH.x + n * OCH.w / 2, OCH.z + n * OCH.w / 2];
  // el volumen: las dos paredes que se van y, en la ochava, la puerta (todo por afuera)
  const muro = (x0, z0, x1, z1, y0, y1, m, e = 0) => { const L = Math.hypot(x1 - x0, z1 - z0), o = cajaS(L, y1 - y0, 0.12, m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); o.rotation.y = -Math.atan2(z1 - z0, x1 - x0); o.translateZ(-0.06 + e); g.add(o); return o; };
  muro(A[0], -7, A[0], A[1], 0, H, PA); muro(B[0], B[1], B[0] + 6, B[1], 0, H, PA);
  muro(A[0], -7, A[0], A[1], 0, 0.3, zoc, 0.02); muro(B[0], B[1], B[0] + 6, B[1], 0, 0.3, zoc, 0.02);
  muro(A[0], -7, A[0], A[1], H, H + 0.16, local ? M.navy3 : M.cr, 0.1); muro(B[0], B[1], B[0] + 6, B[1], H, H + 0.16, local ? M.navy3 : M.cr, 0.1);
  const o = new THREE.Group(); o.position.set(OCH.x, 0, OCH.z); o.rotation.y = -Math.PI / 4; g.add(o);   // +z local = hacia afuera
  const W = OCH.w / 2, { pu0, pu1, hp } = OCH, t = (x0, x1, y0, y1, m, z = -0.06, d = 0.12) => { const b = cajaS(x1 - x0, y1 - y0, d, m, (x0 + x1) / 2, (y0 + y1) / 2, z); o.add(b); return b; };
  t(-W, pu0, 0, H, PA); t(pu1, W, 0, H, PA); t(pu0, pu1, hp + 0.03, H, PA, -0.07, 0.12); t(-W, pu0 - 0.06, 0, 0.3, zoc, -0.03); t(pu1 + 0.06, W, 0, 0.3, zoc, -0.03); t(-W - 0.03, W + 0.03, H, H + 0.16, local ? M.navy3 : M.cr, 0.0, 0.24);
  const mar = local ? M.navy3 : M.cr; for (const x of [pu0 - 0.035, pu1 + 0.035]) o.add(caja(0.08, hp + 0.04, 0.17, mar, x, hp / 2 + 0.02, -0.04, 0.01)); o.add(caja(pu1 - pu0 + 0.15, 0.09, 0.18, mar, (pu0 + pu1) / 2, hp + 0.045, -0.04, 0.01));
  o.add(caja(pu1 - pu0 + 0.3, 0.07, 0.34, mat(0xd2cdbf, 0.9), (pu0 + pu1) / 2, 0.035, 0.14, 0.01));   // el escalón
  const cx = (pu0 + pu1) / 2, wp = pu1 - pu0;
  if (!local) {
    const ma = mat(0x9a5f38, 0.6), mo = mat(0x7d4a2a, 0.65), hoja = new THREE.Group(); o.add(hoja);
    hoja.add(caja(wp, hp, 0.05, ma, cx, hp / 2, -0.05, 0.01)); for (const [y, h] of [[1.5, 0.8], [0.52, 0.72]]) { hoja.add(caja(wp - 0.24, h, 0.02, mo, cx, y, -0.024, 0.01)); hoja.add(caja(wp - 0.36, h - 0.12, 0.03, ma, cx, y, -0.016, 0.02)); }
    const br = mat(0xd9b45a, 0.3, { metalness: 0.5 }); hoja.add(caja(0.07, 0.2, 0.012, br, pu0 + 0.1, 0.98, -0.018, 0.01)); hoja.add(mesh(new THREE.SphereGeometry(0.038, 16, 12), br, pu0 + 0.1, 1.04, 0.02));
    // el número y el farolito
    const nu = lienzo(420, 200, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#efeee5"; x.font = F(900, 128); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("1520", w / 2, h / 2 + 8); });
    o.add(caja(0.46, 0.23, 0.02, M.navy2, pu1 + 0.29, 1.42, 0.012, 0.01)); const np = plano(0.44, 0.21, nu, pu1 + 0.29, 1.42, 0.024); o.add(np);
    const fx = pu1 + 0.29; o.add(caja(0.06, 0.16, 0.03, M.navy, fx, 2.06, 0.015, 0.01)); o.add(caja(0.03, 0.03, 0.14, M.navy, fx, 2.12, 0.08, 0.008)); o.add(mesh(new THREE.CylinderGeometry(0.075, 0.05, 0.17, 6), new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffe2a0, emissiveIntensity: 0.25, roughness: 0.4 }), fx, 2.0, 0.15)); o.add(mesh(new THREE.ConeGeometry(0.1, 0.08, 6), M.navy, fx, 2.125, 0.15));
    // el felpudo y la maceta
    o.add(caja(0.66, 0.02, 0.3, mat(0x4d6b55, 0.95), cx, 0.08, 0.17, 0.008)); const mz = new THREE.Group(); mz.position.set(pu1 + 0.3, 0, 0.2); o.add(mz); mz.add(mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.28, 20), mat(0xb8694a, 0.85), 0, 0.14, 0)); semilla = 5; for (let i = 0; i < 9; i++) { const a = i * 2.4; mz.add(mesh(new THREE.SphereGeometry(0.085 + az() * 0.03, 10, 8), i % 2 ? mat(0x4b8f3a, 0.85) : mat(0x6fae52, 0.85), Math.cos(a) * 0.09, 0.36 + az() * 0.16, Math.sin(a) * 0.09)); }
  } else {
    // adentro: oscuro a la mañana (cerrado) o la sala a la vista (de tarde, con la puerta abierta)
    const osc = t(pu0 - 0.45, pu1 + 0.45, 0, hp, mat(0x22314c, 0.9), -0.24, 0.02); osc.userData.cierra = 1; ESQ.osc = osc;
    const sala = new THREE.Group(); o.add(sala); ESQ.sala = sala; const ps = mesh(new THREE.PlaneGeometry(3.4, 2.6), M.pared, cx + 0.5, 1.3, -2.0); ps.castShadow = false; sala.add(ps); sala.add(caja(1.9, 1.5, 0.04, PANEL, cx + 0.5, 1.0, -1.95, 0.02)); const pp = mesh(new THREE.PlaneGeometry(3.4, 2), PISO, cx + 0.5, 0.004, -1.0); pp.rotation.x = -Math.PI / 2; sala.add(pp); for (const [x, r] of [[cx - 1.2, Math.PI / 2], [cx + 2.2, -Math.PI / 2]]) { const q = mesh(new THREE.PlaneGeometry(2, 2.6), M.pared, x, 1.3, -1.0); q.rotation.y = r; q.castShadow = false; sala.add(q); }
    HOJAL.position.set(pu1 - 0.01, 0, -0.05); o.add(HOJAL); const v = (w, h, x, y) => HOJAL.add(caja(w, h, 0.05, M.navy3, x, y, 0, 0.01));
    v(wp - 0.02, 0.09, -wp / 2 + 0.01, hp - 0.05); v(wp - 0.02, 0.16, -wp / 2 + 0.01, 0.09); v(0.09, hp, -0.05, hp / 2); v(0.09, hp, -wp + 0.065, hp / 2);
    const vi = new THREE.Mesh(new THREE.PlaneGeometry(wp - 0.1, hp - 0.2), new THREE.MeshStandardMaterial({ color: 0xd6ecf8, roughness: 0.08, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide })); vi.position.set(-wp / 2 + 0.01, hp / 2 + 0.03, 0); HOJAL.add(vi); HOJAL.add(caja(0.035, 0.42, 0.03, M.acero, -wp + 0.12, 1.08, 0.045, 0.012));
    // la persiana a medias (solo con el local cerrado)
    const pe = new THREE.Group(); o.add(pe); ESQ.pers = pe; const lam = mat(0xaeb4bd, 0.45, { metalness: 0.35 }); for (let i = 0; i < 11; i++) pe.add(caja(wp - 0.02, 0.078, 0.03, lam, cx, hp - 0.045 - i * 0.085, -0.01, 0.012)); pe.add(caja(wp - 0.02, 0.06, 0.05, M.navy3, cx, hp - 0.045 - 11 * 0.085, -0.008, 0.012));
    // el cartel
    const ca = lienzo(1366, 420, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 26, w, 26); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 172); x.fillText("Lorena", w / 2, 116); x.fillText("Estética", w / 2, 284); });
    o.add(caja(1.7, 0.56, 0.06, M.navy2, 0.07, hp + 0.44, 0.03, 0.02)); o.add(plano(1.64, 0.504, ca, 0.07, hp + 0.44, 0.0615));
  }
  // la vereda (con cordón), la calle y, lejos, una hilera de casas bajas del mismo tono en las dos esquinas
  const ve = cajaS(14, 0.12, 13, mat(0xcfcabb, 0.95), 1.5, -0.06, -4.3); g.add(ve); const ju = mat(0xbab4a4, 0.95); for (let i = -7; i < 11; i++) { const l = cajaS(0.014, 0.002, 13, ju, i * 0.8, 0.001, -4.3); l.castShadow = false; g.add(l); } for (let i = -6; i < 4; i++) { const l = cajaS(14, 0.002, 0.014, ju, 1.5, 0.001, i * 0.8 - 0.6); l.castShadow = false; g.add(l); }
  g.add(cajaS(14, 0.14, 0.16, mat(0xe6e2d5, 0.9), 1.5, -0.05, 2.25)); const ca = cajaS(40, 0.02, 40, mat(0x7d828b, 0.95), 0, -0.13, 0); g.add(ca);
  semilla = 11; let X = -16; for (let i = 0; i < 9; i++) { const w = 2.2 + az() * 1.6, h = 0.72 + az() * 0.3; const c = cajaS(w, h, 1, mat([0xcfd8dc, 0xdcd8c8, 0xc6d2d4][i % 3], 0.95), X + w / 2, h / 2, -14); c.castShadow = false; g.add(c); X += w; }
  const xL = -4.5; sombras(o); fusionar(g, [HOJAL, ...(local ? [ESQ.osc, ESQ.sala, ESQ.pers] : [])]); if (local) { sombras(HOJAL); }
  g.userData.o = o; return g;
}
crearEsquina("casa"); crearEsquina("local");
const enOchava = (tipo, x, y, z) => { const o = ESQ[tipo].userData.o; o.updateMatrixWorld(true); return o.localToWorld(V3(x, y, z)); };
// ---- las casas: la de Carolina (x = 40) y la de Lorena (x = 60). Pared navy claro: la toalla es lo más claro del cuadro ----
const XC = 40, XL = 60, CASA_C = new THREE.Group(), CASA_L = new THREE.Group(); scene.add(CASA_C, CASA_L); CASA_C.position.x = XC; CASA_L.position.x = XL;
{
  const cieloT = lienzo(256, 256, (x) => { x.fillStyle = "#a9d4f2"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#ffffff"; for (const [a, b, r] of [[60, 80, 22], [88, 70, 28], [118, 82, 20], [180, 150, 18], [204, 142, 22]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } x.fillStyle = "#5f9a4c"; for (const [a, r] of [[10, 40], [70, 52], [140, 44], [210, 56]]) { x.beginPath(); x.arc(a, 262, r, 0, 7); x.fill(); } });
  const ventana = (g, x, y, w, h) => { g.add(caja(w + 0.12, h + 0.12, 0.06, M.cr, x, y, -0.92, 0.015)); const v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: cieloT })); v.position.set(x, y, -0.885); g.add(v); g.add(caja(0.035, h, 0.03, M.cr, x, y, -0.875, 0.006)); g.add(caja(w, 0.035, 0.03, M.cr, x, y, -0.875, 0.006)); };
  const cuarto = (g, color, piso) => { const p = mesh(new THREE.PlaneGeometry(9, 5), mat(color, 0.95), 0, 2, -0.95); p.castShadow = false; g.add(p); const f = mesh(new THREE.PlaneGeometry(9, 7), mat(piso, 0.8), 0, 0, 1.5); f.rotation.x = -Math.PI / 2; g.add(f); g.add(caja(9, 0.12, 0.03, M.cr2, 0, 0.06, -0.93, 0.006)); };
  // Carolina: ventana a la izquierda, cómoda con frascos y un toallero con la toalla de mano a la derecha
  cuarto(CASA_C, 0x223457, 0xa9825a); ventana(CASA_C, -0.86, 1.72, 0.82, 1.05);
  CASA_C.add(caja(1.5, 0.9, 0.42, MADERA, 0.98, 0.45, -0.7, 0.02)); CASA_C.add(caja(1.56, 0.045, 0.46, M.cr, 0.98, 0.92, -0.7, 0.012)); for (const [y] of [[0.66], [0.36]]) { CASA_C.add(caja(1.36, 0.25, 0.02, mat(0xbd9a70, 0.8), 0.98, y, -0.485, 0.01)); for (const x of [-0.35, 0.35]) CASA_C.add(mesh(new THREE.SphereGeometry(0.022, 12, 10), M.navy3, 0.98 + x, y, -0.465)); }
  for (const [x, h, r, m] of [[0.62, 0.24, 0.05, M.gd], [0.76, 0.17, 0.045, M.blanco], [1.32, 0.2, 0.05, mat(0x8fb0d6, 0.5)]]) { CASA_C.add(mesh(new THREE.CylinderGeometry(r, r, h, 20), m, x, 0.945 + h / 2, -0.7)); CASA_C.add(mesh(new THREE.CylinderGeometry(r * 0.45, r * 0.45, 0.05, 14), M.navy, x, 0.945 + h + 0.025, -0.7)); }
  CASA_C.add(caja(0.62, 0.74, 0.03, M.cr, 0.98, 1.72, -0.93, 0.03)); { const e = mesh(new THREE.PlaneGeometry(0.54, 0.66), new THREE.MeshStandardMaterial({ color: 0x8fa8c4, roughness: 0.12, metalness: 0.35 }), 0.98, 1.72, -0.913); e.castShadow = false; CASA_C.add(e); }   // el espejo
  // Lorena: cocina: estante con frascos, azulejos verdes, mesada con la caldera; almohadones no: es otra casa de un vistazo
  cuarto(CASA_L, 0x1f3254, 0x8f6d4b); const az1 = mat(0x4d6b55, 0.5); for (let i = -4; i < 6; i++) for (let j = 0; j < 3; j++) CASA_L.add(caja(0.33, 0.2, 0.02, az1, i * 0.345, 1.05 + j * 0.215, -0.94, 0.006));
  CASA_L.add(caja(3.6, 0.88, 0.5, M.cr2, 0.1, 0.44, -0.68, 0.01)); CASA_L.add(caja(3.7, 0.05, 0.54, MADERA, 0.1, 0.905, -0.68, 0.012)); for (let i = 0; i < 4; i++) { CASA_L.add(caja(0.8, 0.66, 0.02, M.cr, -1.3 + i * 0.9, 0.46, -0.42, 0.012)); }
  CASA_L.add(caja(1.3, 0.045, 0.22, MADERA, -0.82, 1.92, -0.84, 0.01)); for (const [x, h, m] of [[-1.25, 0.2, M.blanco], [-1.05, 0.26, M.gd], [-0.6, 0.18, mat(0xb8694a, 0.8)], [-0.4, 0.24, M.cr3]]) CASA_L.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, h, 20), m, x, 1.945 + h / 2, -0.84));
  ventana(CASA_L, 0.92, 2.0, 0.7, 0.62);
  { const k = new THREE.Group(); k.position.set(0.72, 0.93, -0.66); CASA_L.add(k); const ac = mat(0xb9bec6, 0.25, { metalness: 0.6 }); k.add(mesh(new THREE.SphereGeometry(0.12, 24, 16).scale(1, 0.85, 1), ac, 0, 0.1, 0)); k.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.navy, 0, 0.215, 0)); const as = mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 20, Math.PI), M.navy, 0, 0.16, 0); k.add(as); const pi = mesh(new THREE.CylinderGeometry(0.012, 0.028, 0.12, 12), ac, 0.14, 0.13, 0); pi.rotation.z = -0.9; k.add(pi); }
  for (const g of [CASA_C, CASA_L]) { sombras(g); fusionar(g); }
}
