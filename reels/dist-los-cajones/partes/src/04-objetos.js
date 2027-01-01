// =====================================================================================================
// EL CAJÓN: marco de plástico, borde de arriba grueso, esquinas marcadas, el hueco de las manos a los costados y UNA cara grande y lisa con
// el nombre. Dos colores: navy con letras crema (RUBÉN) y crema con letras navy (SÚPER HÉCTOR). Una geometría por material, instanciada.
// Origen en el centro de la base. La cara del nombre mira a +z; la de atrás es lisa.
// =====================================================================================================
const KJ = { W: 0.6, H: 0.335, D: 0.38 };
const CAJ_T = {
  r: lienzo(1024, 470, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 62, w, 62); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "alphabetic"; const s = ajustar(x, "RUBÉN", 900, 400, w - 44); x.save(); x.translate(w / 2, h - 106); x.scale(1, 1.1); x.fillText("RUBÉN", 0, 0); x.restore(); }),
  h: lienzo(1024, 470, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "alphabetic"; ajustar(x, "SÚPER", 900, 205, w - 60); x.fillText("SÚPER", w / 2, 205); x.font = F(900, 236); ajustar(x, "HÉCTOR", 900, 236, w - 40); x.fillText("HÉCTOR", w / 2, 428); }),
};
const CAJ_M = {
  r: [mat(0x1f3254, 0.55), mat(0x2b4570, 0.5), mat(0x0f1a2e, 0.8), new THREE.MeshStandardMaterial({ map: CAJ_T.r, roughness: 0.6, emissive: 0xffffff, emissiveMap: CAJ_T.r, emissiveIntensity: 0.16 })],
  h: [mat(0xe9e6d8, 0.6), mat(0xd6d2c0, 0.6), mat(0x8f8b7c, 0.85), new THREE.MeshStandardMaterial({ map: CAJ_T.h, roughness: 0.65, emissive: 0xffffff, emissiveMap: CAJ_T.h, emissiveIntensity: 0.12 })],
};
const CAJ_G = (() => {
  const { W, H, D } = KJ, g = new THREE.Group(), a = new THREE.MeshBasicMaterial(), b = new THREE.MeshBasicMaterial(), c = new THREE.MeshBasicMaterial(), d = new THREE.MeshBasicMaterial();
  g.add(mesh(rbox(W - 0.014, H - 0.02, D - 0.014, 0.022, 3), a, 0, (H - 0.02) / 2, 0));                       // el cuerpo
  for (const s of [-1, 1]) { g.add(mesh(rbox(W, 0.052, 0.03, 0.013, 2), b, 0, H - 0.026, s * (D / 2 - 0.015))); g.add(mesh(rbox(0.03, 0.052, D, 0.013, 2), b, s * (W / 2 - 0.015), H - 0.026, 0)); g.add(mesh(rbox(W - 0.004, 0.026, D - 0.004, 0.01, 2), b, 0, 0.014, 0)); }   // el borde grueso y la base
  for (const s of [-1, 1]) for (const z of [-1, 1]) g.add(mesh(rbox(0.034, H - 0.01, 0.034, 0.014, 2), b, s * (W / 2 - 0.017), (H - 0.01) / 2, z * (D / 2 - 0.017)));   // las esquinas
  g.add(mesh(new THREE.BoxGeometry(W - 0.056, 0.004, D - 0.056), c, 0, H - 0.0185, 0));                         // el fondo oscuro
  for (const s of [-1, 1]) g.add(mesh(rbox(0.006, 0.04, 0.13, 0.002, 1), c, s * (W / 2 - 0.006), H * 0.62, 0)); // las ranuras de las manos
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.066, 0.243), d); p.position.set(0, 0.1505, D / 2 - 0.0045); g.add(p);
  fusionar(g); const o = []; for (const m of g.children) o[[a, b, c, d].indexOf(m.material)] = m.geometry; return o;
})();
const _o3 = new THREE.Object3D();
// un juego de n cajones del mismo color: .pon(i, x, y, z, giro) y .listo()
function crearCajones(n, k = "r", padre = scene, mats = CAJ_M[k]) {
  const g = new THREE.Group(), L = CAJ_G.map((geo, i) => { const m = new THREE.InstancedMesh(geo, mats[i], n); m.castShadow = i < 2; m.receiveShadow = true; m.frustumCulled = false; g.add(m); return m; }); padre.add(g);
  g.pon = (i, x, y, z, ry = 0, rz = 0) => { _o3.position.set(x, y, z); _o3.rotation.set(0, ry, rz, "ZYX"); _o3.updateMatrix(); for (const m of L) m.setMatrixAt(i, _o3.matrix); return g; };
  g.cuantos = (c) => { for (const m of L) m.count = c; return g; };
  g.listo = () => { for (const m of L) m.instanceMatrix.needsUpdate = true; return g; };
  return g;
}
// =====================================================================================================
// LA VEREDA DEL SÚPER: los once que se cuentan (diez de la exhibición en tres columnas de 3, 3 y 4, con la fruta arriba) + el asiento
// =====================================================================================================
const SX = CX - 1.7;                                   // el centro del encuadre madre
const EXH = [];                                        // [x, y, z] de los diez, en el orden en que se cuentan
{ const X = [SX - 2.3, SX - 1.66, SX - 1.02], n = [3, 3, 4]; for (let c = 0; c < 3; c++) for (let k = 0; k < n[c]; k++) EXH.push([X[c], VER + k * KJ.H, -2.45]); }
const EXHI = crearCajones(10); EXH.forEach(([x, y, z], i) => EXHI.pon(i, x, y, z, [0.03, -0.03, 0.02, 0, -0.02][i % 5])); EXHI.listo();
const FRUTA = new THREE.Group(); scene.add(FRUTA);
{
  const geo = new THREE.SphereGeometry(0.056, 14, 10), cols = [mat(0xe08a3a, 0.6), mat(0x8fb35a, 0.6), mat(0xd9764a, 0.6)]; semilla = 19;
  [[SX - 2.3, 3, 0], [SX - 1.66, 3, 1], [SX - 1.02, 4, 2]].forEach(([x, k, c]) => { const y = VER + k * KJ.H, L = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) L.push([x - 0.17 + i * 0.113 + (az() - 0.5) * 0.01, y + 0.025, -2.45 - 0.11 + j * 0.108]); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) L.push([x - 0.113 + i * 0.113, y + 0.11, -2.45 - 0.055 + j * 0.108]); const m = new THREE.InstancedMesh(geo, cols[c], L.length); L.forEach(([a, b, d], i) => { _o3.position.set(a, b, d); _o3.rotation.set(0, 0, 0); _o3.updateMatrix(); m.setMatrixAt(i, _o3.matrix); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; FRUTA.add(m); });
}
const ASIENTO = crearCajones(1), LIBRE = crearCajones(1);   // el de Héctor y el que acerca con el pie (el 11)
// los números del conteo: disco blanco con borde navy (el 12, verde). Miran a la cámara
const numT = (n, verde) => lienzo(256, 256, (x) => { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.fillStyle = verde ? "#5ce611" : "#ffffff"; x.beginPath(); x.arc(128, 128, 108, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, n > 9 ? 138 : 160); x.fillText(String(n), 128, 138); });
const NUMS = Array.from({ length: 12 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: numT(i + 1, i === 11), transparent: true, toneMapped: false, depthTest: false })); m.renderOrder = 20 + i; scene.add(m); return m; });
// =====================================================================================================
// LA MESA DE GRACIELA: ocho cajones (2 x 2 x 2), una tabla y un mantel rígido que tapa la mitad de arriba. La planta también está en uno
// =====================================================================================================
const MESA = new THREE.Group(), TAPA = new THREE.Group(); scene.add(MESA);   // TAPA: la tabla suelta con el mantel y la fuente (r1: se inclina cuando Rubén se apoya)
const MES = { x: GX + 0.16, z: 1.5, top: 2 * KJ.H + 0.03 };
{
  const c = crearCajones(8, "r", MESA); let i = 0; for (const x of [-1, 1]) for (const z of [-1, 1]) for (const k of [0, 1]) c.pon(i++, x * (KJ.W / 2 + 0.004), k * KJ.H, z * (KJ.D / 2 + 0.004), 0); c.listo();
  const W = KJ.W * 2 + 0.07, D = KJ.D * 2 + 0.07, t = lienzo(1024, 256, (x, w, h) => { x.fillStyle = "#fbf7ea"; x.fillRect(0, 0, w, h); x.fillStyle = "#7fae62"; for (let k = 0; k < 12; k += 2) x.fillRect((k * w) / 12, 0, w / 12, h); x.fillStyle = "rgba(95,140,70,0.55)"; for (let k = 0; k < 3; k += 2) x.fillRect(0, (k * h) / 3, w, h / 3); });
  const mm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), cm = mat(0xf3efdf, 0.9), alto = 0.365; MESA.add(TAPA); TAPA.add(caja(W - 0.02, 0.03, D - 0.02, M.madera, 0, 2 * KJ.H + 0.015, 0, 0.008));
  const tp = new THREE.Mesh(rbox(W, 0.022, D, 0.01, 2), mm); tp.position.set(0, MES.top + 0.011, 0); TAPA.add(tp);
  const f = new THREE.Mesh(new THREE.BoxGeometry(W, alto, 0.014), [cm, cm, cm, cm, mm, cm]); f.position.set(0, MES.top + 0.011 - alto / 2, D / 2 - 0.002); TAPA.add(f); const f2 = f.clone(); f2.position.z = -D / 2 + 0.002; TAPA.add(f2);
  for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.014, alto, D - 0.02), cm); l.position.set(s * (W / 2 - 0.002), MES.top + 0.011 - alto / 2, 0); TAPA.add(l); }
  for (const o of TAPA.children) if (o.isMesh) { o.castShadow = o.receiveShadow = true; }
  // arriba: una fuente con empanadas y un servilletero
  const fu = new THREE.Group(); fu.position.set(-0.2, MES.top + 0.022, 0.02); TAPA.add(fu); fu.add(mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.025, 32), mat(0xffffff, 0.4), 0, 0.0125, 0)); const em = mat(0xd9a05b, 0.7); for (let k = 0; k < 6; k++) { const a = k * 1.05, e = mesh(new THREE.SphereGeometry(0.055, 16, 10), em, Math.cos(a) * 0.08, 0.043, Math.sin(a) * 0.08); e.scale.set(1.25, 0.62, 0.8); e.rotation.y = -a; fu.add(e); } { const e = mesh(new THREE.SphereGeometry(0.055, 16, 10), em, 0, 0.085, 0); e.scale.set(1.25, 0.62, 0.8); TAPA.add(e); TAPA.userData = { fu, e }; }
}
// la planta (de taller-hoy-paso), sin su cajón de madera: crece en un cajón navy
function crearPlanta(alto, n, ancho, hoja, sem) {
  const g = new THREE.Group(), v = [mat(0x4f8a3a, 0.7), mat(0x3b7030, 0.75), mat(0x6ba34e, 0.7)], tallo = mat(0x4a7a2a, 0.7); for (const m of v) m.side = THREE.DoubleSide;
  g.add(mesh(new THREE.BoxGeometry(KJ.W - 0.07, 0.02, KJ.D - 0.07), mat(0x5a4332, 1), 0, KJ.H - 0.008, 0));
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.5, -0.28, 0.62, 0.35, 0, 1); sh.bezierCurveTo(-0.62, 0.35, -0.5, -0.28, 0, 0);
  const geo = new THREE.ShapeGeometry(sh, 10); { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i); p.setZ(i, 0.35 * Math.abs(X) - 0.32 * Y * Y); } geo.computeVertexNormals(); }
  semilla = sem;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + az() * 0.5, k = 0.35 + 0.65 * ((i + 0.5) / n), h = KJ.H + alto * k, r = ancho * (0.35 + 0.65 * az()) * (1.15 - 0.55 * k), x = Math.cos(a) * r, z = Math.sin(a) * r;
    const b = new THREE.QuadraticBezierCurve3(V3(Math.cos(a) * 0.05, KJ.H, Math.sin(a) * 0.05), V3(x * 0.3, lerp(KJ.H, h, 0.9), z * 0.3), V3(x, h, z)); g.add(new THREE.Mesh(new THREE.TubeGeometry(b, 10, 0.008, 6), tallo));
    const q = new THREE.Mesh(geo, v[i % 3]); q.position.set(x, h, z); q.scale.setScalar(hoja * (0.8 + 0.4 * az())); q.rotation.set(0.75 + 0.3 * az(), Math.PI / 2 - a, 0, "YXZ"); g.add(q);
  }
  return sombras(g);
}
const TIESTO_G = new THREE.Group(); scene.add(TIESTO_G); { const c = crearCajones(1, "r", TIESTO_G); c.pon(0, 0, 0, 0).listo(); TIESTO_G.add(crearPlanta(0.5, 15, 0.26, 0.19, 31)); TIESTO_G.position.set(GX - 0.88, 0, 1.5); TIESTO_G.rotation.y = 0.1; }
// =====================================================================================================
// LA BARRA DE WALTER: 5 columnas de 3 (15) + dos banquetas de dos (4) + el macetero (1) = 20. Por columnas, para poder llevárselas
// =====================================================================================================
const BAR = { z: 1.42, x: [-2, -1, 0, 1, 2].map((i) => i * (KJ.W + 0.012)), top: 3 * KJ.H };
const COLS = BAR.x.map((x) => { const g = new THREE.Group(); scene.add(g); const c = crearCajones(3, "r", g); for (let k = 0; k < 3; k++) c.pon(k, 0, k * KJ.H, 0, 0); c.listo(); g.position.set(BX + x, 0, BAR.z); return g; });
const TABLA = new THREE.Group(); scene.add(TABLA); { const L = 5 * (KJ.W + 0.012) + 0.1; TABLA.add(caja(L, 0.045, 0.42, mat(0xc79a62, 0.6), 0, 0, 0, 0.012)); for (const z of [-0.07, 0.07]) TABLA.add(cajaS(L - 0.02, 0.002, 0.006, mat(0xa87f4c, 0.7), 0, 0.0232, z)); sombras(TABLA); TABLA.userData.L = L; }
const BANQ = [[-0.98, 2.02, 0.12], [-0.28, 2.06, -0.1]].map(([x, z, r]) => { const g = new THREE.Group(); scene.add(g); const c = crearCajones(2, "r", g); c.pon(0, 0, 0, 0).pon(1, 0, KJ.H, 0, 0.06).listo(); const q = mesh(rbox(KJ.W - 0.05, 0.05, KJ.D - 0.05, 0.024, 3), mat(0x9cb58c, 0.9), 0, 2 * KJ.H + 0.018, 0); g.add(q); g.position.set(BX + x, 0, z); g.rotation.y = r; return g; });
const MACETA = new THREE.Group(); scene.add(MACETA); { const c = crearCajones(1, "r", MACETA); c.pon(0, 0, 0, 0).listo(); MACETA.add(crearPlanta(0.34, 13, 0.24, 0.16, 47)); }
// ---- la zorra de dos ruedas: el respaldo en x = 0, la carga hacia -x, las manijas arriba. Con su propia pila de tres ----
const ZORRA = new THREE.Group(); scene.add(ZORRA);
const PILA_Z = crearCajones(3, "r", ZORRA); for (let k = 0; k < 3; k++) PILA_Z.pon(k, -KJ.W / 2 - 0.03, 0.03 + k * KJ.H, 0, 0); PILA_Z.listo();
{
  const gm = mat(0x8fa39a, 0.4, { metalness: 0.3 }), rod = (x, y, z, L, ax) => { const g = new THREE.CylinderGeometry(0.02, 0.02, L, 12); if (ax === "x") g.rotateZ(Math.PI / 2); if (ax === "z") g.rotateX(Math.PI / 2); ZORRA.add(mesh(g, gm, x, y, z)); };
  for (const s of [-1, 1]) rod(0, 0.57, s * 0.17, 1.06, "y"); for (const y of [0.34, 0.68, 1.0]) rod(0, y, 0, 0.34, "z"); ZORRA.add(caja(0.42, 0.018, 0.34, gm, -0.2, 0.018, 0, 0.005));
  rod(0.13, 1.1, 0, 0.36, "z");
  for (const s of [-1, 1]) { rod(0.07, 1.1, s * 0.17, 0.14, "x"); const q = mesh(new THREE.CylinderGeometry(0.027, 0.027, 0.11, 12).rotateZ(Math.PI / 2), M.goma, 0.13, 1.1, s * 0.17); ZORRA.add(q); ZORRA.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 22).rotateX(Math.PI / 2), M.goma, 0.07, 0.11, s * 0.21)); ZORRA.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.056, 16).rotateX(Math.PI / 2), M.cr2, 0.07, 0.11, s * 0.21)); }
  sombras(ZORRA);
}
// =====================================================================================================
// LA PARED DEL DEPÓSITO: 120 cajones, 10 de ancho x 12 de alto. De espaldas (lisos) hasta que giran de a filas. Separados lo justo
// (la diagonal) para que dos vecinos que giran a la vez no se toquen
// =====================================================================================================
const PAR = { nx: 10, ny: 12, z: -4.7, s: 0.715, n: 120 };
const PARED_MATS = [mat(0x3a5688, 0.6), mat(0x4a69a0, 0.55), mat(0x1c2c4a, 0.8), CAJ_M.r[3]];   // más clara que la camisa de Rubén
const PAREDC = crearCajones(PAR.n, "r", scene, PARED_MATS);
const giroFila = (t, k) => eio(sg(t, T.filas + k * 0.035, T.filas + k * 0.035 + 0.26));
function ponerPared(f) { for (let k = 0; k < PAR.ny; k++) for (let i = 0; i < PAR.nx; i++) PAREDC.pon(k * PAR.nx + i, (i - (PAR.nx - 1) / 2) * PAR.s + 0.12, k * KJ.H, PAR.z, Math.PI * (1 - f(k))); PAREDC.listo(); PAREDC.visible = true; }
// los tres que trae Nico: una pila a mano; el de arriba gira bajo la palma
const PILAN = crearCajones(3), PIL = { x: -0.46, z: -0.82 };
// los cajones crema de Héctor: el asiento de Rubén y el que acerca con el pie
const CREMA = crearCajones(1, "h"), CREMA2 = crearCajones(1, "h");
// ---- celulares ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const miniT = (a, b, c, dx = 0) => lienzo(440, 930, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; ajustar(x, a, 900, 62, w - 40); x.fillText(a, w / 2, 78); x.fillStyle = "#0b1220"; x.font = F(900, 250); x.fillText(b, w / 2 + dx, 350); x.font = F(900, 72); x.fillText("cajones", w / 2 + dx, 530); x.fillStyle = "#5ce611"; rr(x, 40, 730, w - 80, 120, 40); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText(c, w / 2, 794); });
const CEL_U = crearCel(miniT("Súper Héctor", "12", "Anotado", 24), C.cr), CEL_W = crearCel(miniT("Distribuidora Rubén", "20", "Aviso", -24), C.cr), CEL_L = crearCel(miniT("Bar Walter", "20", "Se lleva"), C.cr);
const mate = crearMate(); mate.scale.setScalar(1.25); scene.add(mate); mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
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
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}

// la mano que sostiene un celular por atrás: la palma y los cuatro dedos detrás, el pulgar por delante del borde. Origen en el centro del teléfono
function crearSosten(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  const p = mesh(rbox(0.1, 0.12, 0.04, 0.019, 4), m, 0.006, -0.06, -0.034); g.add(p); for (let i = 0; i < 4; i++) cap(0.0145, V3(0.02, 0.005 - i * 0.03, -0.03), V3(-0.056, 0.012 - i * 0.03, -0.012)); cap(0.0165, V3(0.05, -0.08, -0.02), V3(0.058, -0.02, 0.012)); cap(0.0155, V3(0.058, -0.02, 0.012), V3(0.036, 0.012, 0.018));
  if (izq) g.scale.x = -1; scene.add(g); return sombras(g);
}
const SOS_U = crearSosten(ELENCO.ruso.piel, true), SOS_W = crearSosten(ELENCO.walter.piel);
