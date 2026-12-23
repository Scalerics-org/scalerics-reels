// =====================================================================================================
// EL LUGAR 1: la recepción de Veterinaria Inés. Al fondo (z = ZF), la vidriera: la ventana, la puerta de vidrio y el
// paño fijo con el cartel ABIERTO / CERRADO; afuera, la vereda y la calle. El mostrador a lo largo, en primer término a
// la derecha: Inés y Bruno del lado de la cámara (z > 0), los clientes del otro. El FRENTE (z = ZD, detrás del
// mostrador) solo se ve en los contraplanos.
// =====================================================================================================
M.pared2 = mat(0x16243d, 0.9);
const ZF = -2.4, ZD = 2.3, XL = -2.3, XR = 2.3;
const VEN = { x0: -2.12, x1: -1.32, y0: 0.72, y1: 2.15 };        // la ventana
const PUE = { x0: -1.14, x1: -0.26, y1: 2.15 };                    // la puerta de vidrio (hoja con bisagra en x0)
const PAN = { x0: -0.08, x1: 0.78, y0: 0.72, y1: 2.15 };            // el paño fijo con el cartel
const MOS = { x0: 0.3, x1: 2.1, z: 0.02, d: 0.55, alto: 1.02 };
const REC = new THREE.Group(); scene.add(REC);
const FRENTE = new THREE.Group(); scene.add(FRENTE);
const MOSTR = new THREE.Group(); scene.add(MOSTR);
const cartelT = lienzo(1400, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "VETERINARIA INÉS", 800, 150, w - 330); x.fillText("VETERINARIA INÉS", 290, h / 2 + 10); huella(x, 150, h / 2 + 10); x.fillStyle = "#5ce611"; x.fillRect(40, h - 30, w - 80, 12); });
const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.lineJoin = "round"; x.lineCap = "round"; x.strokeRect(24, 24, w - 48, h - 48); x.fillStyle = "#0b1220"; huella(x, w / 2, 215, 1.9); x.fillStyle = "#5ce611"; x.fillRect(60, 420, w - 120, 26); });
const CARTEL = [];
// (r3) la franja de arriba de una pared que mira a +z: estante con cajas y banderines
function adorno(g, x0, x1, z, y) {
  g.add(caja(x1 - x0, 0.035, 0.24, M.cr, (x0 + x1) / 2, y, z + 0.12, 0.008)); const n = Math.floor((x1 - x0) / 0.36); for (let i = 0; i < n; i++) { const h = [0.2, 0.26, 0.17, 0.23][i % 4]; g.add(caja(0.24, h, 0.16, [M.cr2, M.g, M.edge, M.cr, M.gd][i % 5], x0 + 0.2 + i * 0.36, y + 0.018 + h / 2, z + 0.12, 0.02)); }
  const s = new THREE.Shape(); s.moveTo(-0.1, 0); s.lineTo(0.1, 0); s.lineTo(0, -0.19); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false });
  for (let x = x0 + 0.05, i = 0; x < x1; x += 0.25, i++) g.add(mesh(tg, [M.g, M.cr, M.edge][i % 3], x, 2.95 - 0.05 * Math.sin(((i % 6) / 6) * Math.PI), z + 0.28));
}
{
  const piso = mesh(new THREE.PlaneGeometry(10, 12), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 2.6 + (ZF + 3.4)); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; REC.add(piso);
  { const g = new THREE.Group(); g.position.z = ZF; REC.add(g);
    pared(g, XL - 0.1, VEN.x0); pared(g, VEN.x0, VEN.x1, 0, VEN.y0); pared(g, VEN.x0, VEN.x1, VEN.y1, HW); pared(g, VEN.x1, PUE.x0); pared(g, PUE.x0, PUE.x1, PUE.y1, HW); pared(g, PUE.x1, PAN.x0); pared(g, PAN.x0, PAN.x1, 0, PAN.y0); pared(g, PAN.x0, PAN.x1, PAN.y1, HW); pared(g, PAN.x1, XR + 0.1); }
  const marco = (x0, x1, y0, y1) => { for (const x of [x0, x1]) REC.add(caja(0.07, y1 - y0 + 0.07, 0.24, M.navy3, x, (y0 + y1) / 2, ZF - 0.08, 0.01)); for (const y of y0 > 0 ? [y0, y1] : [y1]) REC.add(caja(x1 - x0 + 0.07, 0.07, 0.24, M.navy3, (x0 + x1) / 2, y, ZF - 0.08, 0.01)); };
  marco(VEN.x0, VEN.x1, VEN.y0, VEN.y1); marco(PUE.x0, PUE.x1, 0, PUE.y1); marco(PAN.x0, PAN.x1, PAN.y0, PAN.y1);
  REC.add(caja(VEN.x1 - VEN.x0 + 0.1, 0.04, 0.2, M.cr, (VEN.x0 + VEN.x1) / 2, VEN.y0 + 0.04, ZF + 0.03, 0.01));   // el alféizar
  { const g = new THREE.Group(); g.position.x = XL; g.rotation.y = Math.PI / 2; REC.add(g); pared(g, -7, -ZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = XR; g.rotation.y = -Math.PI / 2; REC.add(g); pared(g, ZF - 0.01, 7); }
  const techo = mesh(new THREE.PlaneGeometry(10, 12), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, HW, 3.4); techo.rotation.x = Math.PI / 2; techo.castShadow = false; REC.add(techo);
  // el banco de espera contra la pared izquierda y un póster
  const bn = new THREE.Group(); bn.position.set(XL + 0.26, 0, -0.55); bn.rotation.y = Math.PI / 2; REC.add(bn);
  bn.add(caja(1.5, 0.06, 0.42, M.cr, 0, 0.45, 0, 0.02)); for (const x of [-0.65, 0.65]) bn.add(caja(0.06, 0.42, 0.38, M.navy3, x, 0.21, 0, 0.01));
  { const p = plano(0.5, 0.65, posterT, XL + 0.012, 1.5, -0.55); p.rotation.y = Math.PI / 2; REC.add(p); }
  // el estante de juguetes en la pared derecha: pelotas, huesos de goma, correas enrolladas (nada de frascos)
  const st = new THREE.Group(); st.position.set(XR - 0.17, 0, -0.9); st.rotation.y = -Math.PI / 2; REC.add(st);
  for (const y of [1.2, 1.62]) st.add(caja(1.0, 0.03, 0.3, M.cr, 0, y, 0, 0.008));
  [[-0.35, 1.29, M.g], [-0.14, 1.28, M.cr], [0.08, 1.29, M.navy3], [0.3, 1.71, M.g], [-0.3, 1.7, M.navy3]].forEach(([x, y, m]) => st.add(mesh(new THREE.SphereGeometry(0.075, 20, 14), m, x, y, 0)));
  for (const [x, y, m] of [[0.32, 1.25, M.gd], [0.0, 1.67, M.cr2]]) { const c = mesh(new THREE.TorusGeometry(0.06, 0.02, 8, 22), m, x, y + 0.03, 0.02); st.add(c); }
  // ---- EL MOSTRADOR ----
  const mo = new THREE.Group(); mo.position.set((MOS.x0 + MOS.x1) / 2, 0, MOS.z); MOSTR.add(mo);   // (r3) aparte: se esconde cuando la cámara pasa por ahí
  const W = MOS.x1 - MOS.x0;
  mo.add(caja(W + 0.08, 0.05, MOS.d + 0.08, M.cr, 0, MOS.alto - 0.025, 0, 0.012));
  mo.add(caja(W, MOS.alto - 0.05, MOS.d, M.navy3, 0, (MOS.alto - 0.05) / 2, 0, 0.012));
  mo.add(caja(W - 0.1, 0.05, 0.02, M.g, 0, MOS.alto - 0.2, -MOS.d / 2 - 0.005, 0.01));
  const hT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; huella(x, w / 2, h / 2 + 10, 1.3); });
  { const p = plano(0.3, 0.3, hT, -0.55, 0.48, -MOS.d / 2 - 0.004); p.rotation.y = Math.PI; mo.add(p); }
  // el cartel de la pared del fondo, arriba de la ventana
  { const c1 = caja(1.24, 0.28, 0.04, M.navy3, 1.62, 2.02, ZF + 0.02, 0.01), c2 = plano(1.18, 0.253, cartelT, 1.62, 2.02, ZF + 0.045); scene.add(c1, c2); CARTEL.push(c1, c2); }
  REC.add(plano(0.5, 0.65, posterT, 1.62, 1.4, ZF + 0.012));
  // (r3) la pared de la puerta, arriba: un estante con cajas y los banderines (hasta el reloj)
  adorno(REC, -2.2, 0.62, ZF, 2.36);
  { const g = new THREE.Group(); g.position.x = XL; g.rotation.y = Math.PI / 2; REC.add(g); adorno(g, -1.2, 1.85, 0, 2.2); }
  sombras(REC);
  // ---- EL FRENTE (detrás del mostrador): pared, dos estantes con bolsas y juguetes, la cartelera ----
  { const g = new THREE.Group(); g.position.z = ZD; g.rotation.y = Math.PI; FRENTE.add(g); pared(g, -XR - 0.1, -XL + 0.1);
    for (const y of [1.28, 1.72]) g.add(caja(2.0, 0.035, 0.28, M.cr, -0.9, y, 0.14, 0.008));
    for (let i = 0; i < 4; i++) { g.add(caja(0.2, 0.28, 0.13, [M.g, M.cr2, M.navy3, M.cr][i], -1.62 + i * 0.26, 1.44, 0.14, 0.03)); }
    g.add(mesh(new THREE.SphereGeometry(0.085, 20, 14), M.g, -0.35, 1.385, 0.14)); g.add(mesh(new THREE.SphereGeometry(0.085, 20, 14), M.cr2, -0.12, 1.385, 0.14));
    g.add(caja(0.3, 0.2, 0.18, M.navy3, -1.5, 1.84, 0.14, 0.02)); g.add(caja(0.3, 0.2, 0.18, M.cr2, -1.1, 1.84, 0.14, 0.02)); g.add(mesh(new THREE.SphereGeometry(0.1, 20, 14), M.g, -0.5, 1.84, 0.14));
    const p = plano(0.5, 0.65, posterT, 1.0, 1.5, 0.012); g.add(p);
    // (r1) la pared de arriba: un tercer estante con cajas y la guirnalda de banderines (tapa la franja navy vacía)
    g.add(caja(3.9, 0.035, 0.28, M.cr, 0, 2.12, 0.14, 0.008)); [[-1.75, 0.3, M.cr2], [-1.4, 0.22, M.g], [-1.02, 0.34, M.edge], [-0.62, 0.24, M.cr], [-0.2, 0.3, M.gd], [0.25, 0.22, M.cr2], [0.65, 0.32, M.edge], [1.1, 0.24, M.g], [1.55, 0.3, M.cr]].forEach(([x, h, m]) => g.add(caja(0.28, h, 0.18, m, x, 2.14 + h / 2, 0.14, 0.02)));
    const tri = new THREE.Shape(); tri.moveTo(-0.11, 0); tri.lineTo(0.11, 0); tri.lineTo(0, -0.21); tri.closePath(); const tg = new THREE.ExtrudeGeometry(tri, { depth: 0.008, bevelEnabled: false });
    for (let i = 0; i < 17; i++) { const x = -2.1 + i * 0.262, y = 2.86 - 0.07 * Math.sin(((i % 6) / 6) * Math.PI); const b = mesh(tg, [M.g, M.cr, M.edge][i % 3], x, y, 0.05); g.add(b); }
    sombras(FRENTE); }
}
sombras(MOSTR); fusionar(REC); fusionar(FRENTE); fusionar(MOSTR);
// ---- LA CALLE: vereda, cordón, asfalto, las casas de enfrente, un árbol y el cielo (cambia de luz) ----
const CALLE = new THREE.Group(); scene.add(CALLE);
const CIELO = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshBasicMaterial({ color: 0xbcd9ea, toneMapped: false })); CIELO.position.set(0, 5, -13); scene.add(CIELO);
{
  const ve = mesh(new THREE.PlaneGeometry(16, 2.4), mat(0xc9ccd0, 0.95), 0, -0.03, ZF - 1.3); ve.rotation.x = -Math.PI / 2; CALLE.add(ve);
  const as = mesh(new THREE.PlaneGeometry(16, 5), M.asfalto, 0, -0.1, ZF - 5.0); as.rotation.x = -Math.PI / 2; CALLE.add(as);
  CALLE.add(caja(16, 0.1, 0.12, M.cr2, 0, -0.05, ZF - 2.5, 0.02));
  const casa = (x, w, h, m, v) => { CALLE.add(caja(w, h, 0.6, m, x, h / 2 - 0.1, ZF - 7.6, 0.03)); for (let i = 0; i < 2; i++) CALLE.add(caja(w * 0.24, 0.9, 0.06, v, x + (i ? 1 : -1) * w * 0.24, h - 1.1, ZF - 7.28, 0.02)); CALLE.add(caja(w * 0.26, 1.5, 0.06, v, x, 0.65, ZF - 7.28, 0.02)); };
  casa(-3.6, 2.4, 2.6, M.cr, M.navy3); casa(-1.1, 2.3, 3.1, mat(0x9fb0c8, 0.9), M.cr); casa(1.3, 2.3, 2.5, mat(0xe3d3b0, 0.9), M.navy3); casa(3.7, 2.3, 3.0, mat(0x8fae84, 0.9), M.cr);
  CALLE.add(mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.8, 10), mat(0x7a5a3c, 0.9), -4.6, 0.85, ZF - 2.6)); for (const [x, y, r] of [[-4.6, 2.1, 0.6], [-4.95, 1.85, 0.42], [-4.25, 1.9, 0.45]]) CALLE.add(mesh(new THREE.SphereGeometry(r, 16, 12), M.gd, x, y, ZF - 2.6));
}
CALLE.traverse((o) => { if (o.isMesh) { o.castShadow = false; } });
fusionar(CALLE);
// los vidrios (celeste tenue) y la hoja de la puerta (marco navy + vidrio), bisagra en PUE.x0, abre hacia adentro
const vidrioM = new THREE.MeshBasicMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.1, depthWrite: false, toneMapped: false });
for (const v of [VEN, PAN]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(v.x1 - v.x0, v.y1 - v.y0), vidrioM); p.position.set((v.x0 + v.x1) / 2, (v.y0 + v.y1) / 2, ZF - 0.08); p.renderOrder = 5; scene.add(p); }
const HOJA = new THREE.Group(); HOJA.position.set(PUE.x0 + 0.04, 0, ZF - 0.06); scene.add(HOJA);
{ const w = PUE.x1 - PUE.x0 - 0.08, h = PUE.y1 - 0.05; for (const x of [0.035, w - 0.035]) HOJA.add(caja(0.07, h, 0.05, M.edge, x, h / 2 + 0.01, 0, 0.01)); for (const y of [0.08, h - 0.03]) HOJA.add(caja(w, y < 1 ? 0.16 : 0.08, 0.05, M.edge, w / 2, y, 0, 0.01)); HOJA.add(caja(0.035, 0.34, 0.05, M.acero, w - 0.05, 1.05, 0.05, 0.012)); sombras(HOJA); const v = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.2), vidrioM); v.position.set(w / 2, h / 2 + 0.05, 0); v.renderOrder = 5; HOJA.add(v); }
// la campanita de la puerta (arriba del marco)
const CAMPA = new THREE.Group(); CAMPA.position.set(-0.4, 2.1, ZF + 0.1); scene.add(CAMPA);
{ const c = mesh(new THREE.LatheGeometry([[0.0, 0.07], [0.02, 0.068], [0.032, 0.03], [0.045, 0.0], [0.05, -0.005]].map(([r, y]) => new THREE.Vector2(r, y)), 18), mat(0xd8b45a, 0.3, { metalness: 0.5, side: THREE.DoubleSide }), 0, -0.08, 0); CAMPA.add(c); CAMPA.add(mesh(new THREE.SphereGeometry(0.014, 10, 8), M.navy, 0, -0.085, 0)); sombras(CAMPA); }
// EL CARTEL ABIERTO / CERRADO: cuelga del paño fijo; una cara y la otra (gira sobre su eje vertical)
const cAB = (txt, fondo, tinta) => lienzo(720, 330, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.strokeStyle = tinta; x.lineWidth = 16; x.beginPath(); x.roundRect(20, 20, w - 40, h - 40, 26); x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, 170, w - 100); x.fillText(txt, w / 2, h / 2 + 10); });
const LETRERO = new THREE.Group(); LETRERO.position.set(0.05, 1.62, ZF + 0.06); scene.add(LETRERO);
const LETG = new THREE.Group(); LETRERO.add(LETG);
{ LETG.add(caja(0.56, 0.26, 0.016, M.navy, 0, 0, 0, 0.007)); LETG.add(plano(0.545, 0.25, cAB("ABIERTO", "#5ce611", "#0b1220"), 0, 0, 0.0095, true)); const b = plano(0.545, 0.25, cAB("CERRADO", "#efeee5", "#0b1220"), 0, 0, -0.0095, true); b.rotation.y = Math.PI; LETG.add(b);
  for (const s of [-1, 1]) { const h = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.27, 6), M.cr, s * 0.1, 0.225, 0); h.rotation.z = s * 0.85; LETRERO.add(h); } LETRERO.add(mesh(new THREE.SphereGeometry(0.014, 10, 8), M.metal, 0, 0.315, 0)); }
// el reloj grande de pared, arriba del paño del cartel
const RELOJ = crearReloj(0.25); RELOJ.position.set(1.12, 2.55, ZF + 0.04); scene.add(RELOJ);
// ---- EL COHETE: un estallido de puntos en el cielo de la ventana (en función de t) y el destello en el vidrio ----
const FUEGO_GEO = new THREE.SphereGeometry(1, 8, 6);
const FUEGOS = []; const _mx = new THREE.Matrix4(), _pp = new THREE.Vector3();
for (const [color, n, seed, k] of [[0x2f8a08, 44, 11, 1], [0xffffff, 26, 12, 0.55], [0x5ce611, 34, 13, 0.78]]) { const m = new THREE.InstancedMesh(FUEGO_GEO, new THREE.MeshBasicMaterial({ color, toneMapped: false }), n); m.frustumCulled = false; scene.add(m); const a = rng(seed), dirs = []; for (let i = 0; i < n; i++) { const th = (i / n) * 6.283 + a() * 0.12, r = 0.72 + 0.28 * a(); dirs.push([Math.cos(th) * r, Math.sin(th) * r]); } FUEGOS.push({ m, dirs, k }); }
const DESTELLO = new THREE.Mesh(new THREE.PlaneGeometry(PUE.x1 - VEN.x0 + 0.1, 2.3), new THREE.MeshBasicMaterial({ color: 0xe9ffd8, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); DESTELLO.position.set((VEN.x0 + PUE.x1) / 2, 1.15, ZF - 0.12); DESTELLO.renderOrder = 4; scene.add(DESTELLO);
function ponerCohete(t, t0, c, R) {
  const u = (t - t0) / 1.0;
  for (const f of FUEGOS) { f.m.visible = u > 0 && u < 1; if (!f.m.visible) continue; const r = R * f.k * (1 - Math.pow(1 - u, 3)), sz = R * 0.055 * (1 - 0.8 * u * u); f.dirs.forEach(([dx, dy], k) => { _pp.set(c.x + dx * r, c.y + dy * r - 0.3 * R * u * u, c.z); _mx.makeScale(sz, sz, sz).setPosition(_pp); f.m.setMatrixAt(k, _mx); }); f.m.instanceMatrix.needsUpdate = true; }
  DESTELLO.visible = t >= t0 && t < t0 + 0.3; DESTELLO.material.opacity = 0.75 * (1 - sg(t, t0, t0 + 0.3));
}
// =====================================================================================================
// EL LUGAR 2: el consultorio (x = CX), el de vete-control sin el escritorio ni frascos: mesada con la tablet, la mesa de
// acero, el cartel. Q3.
// =====================================================================================================
const CX = 30, CZF = -2.0;
const CON = new THREE.Group(); CON.position.x = CX; scene.add(CON);
const CMD = { x: 0.95, z: CZF + 0.32, alto: 0.92 };     // la mesada (contra el fondo, a la derecha)
{
  const piso = mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 2.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; CON.add(piso);
  { const g = new THREE.Group(); g.position.z = CZF; CON.add(g); pared(g, -2.6, 2.6); g.add(caja(5.2, 0.1, 0.03, M.navy3, 0, 0.05, 0.015, 0.01)); }
  { const g = new THREE.Group(); g.position.x = -2.4; g.rotation.y = Math.PI / 2; CON.add(g); pared(g, -7, -CZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = 2.4; g.rotation.y = -Math.PI / 2; CON.add(g); pared(g, CZF - 0.01, 7); }
  const te = mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, HW, 2.6); te.rotation.x = Math.PI / 2; te.castShadow = false; CON.add(te);
  // la mesada con la pileta
  CON.add(caja(1.9, 0.05, 0.62, M.cr, CMD.x, CMD.alto - 0.025, CMD.z, 0.012)); CON.add(caja(1.86, 0.84, 0.58, M.navy3, CMD.x, 0.43, CMD.z, 0.012)); for (const s of [-0.62, 0, 0.62]) CON.add(caja(0.16, 0.025, 0.02, M.cr2, CMD.x + s, 0.72, CMD.z + 0.3, 0.008));
  // la mesa de acero (contra la pared izquierda, al fondo)
  const m = new THREE.Group(); m.position.set(-1.45, 0, -1.35); CON.add(m);
  m.add(caja(1.0, 0.05, 0.58, M.acero, 0, 0.835, 0, 0.02)); m.add(caja(0.9, 0.012, 0.48, M.goma, 0, 0.863, 0, 0.005)); m.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.78, 18), M.acero, 0, 0.4, 0)); m.add(mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.05, 28), M.acero, 0, 0.025, 0));
  CON.add(plano(0.5, 0.65, posterT, -1.45, 1.55, CZF + 0.012)); adorno(CON, -2.0, 2.2, CZF, 2.3);
  sombras(CON);
}
fusionar(CON);
