// =====================================================================================================
// EL NÚMERO DE LAS REPETICIONES: el mismo objeto en todo el reel. Siempre en el mismo lugar del cuadro (se ubica por píxel), detrás de los
// personajes. Navy; verde con borde navy y tilde cuando queda resuelto (Q4 y Q5)
// =====================================================================================================
const FUENTE = new FontLoader().parse(LEXEND);
const numG = (txt, extra) => { const g = new TextGeometry(txt, { font: FUENTE, size: 1, depth: extra ? 0.1 : 0.2, curveSegments: 10, bevelEnabled: true, bevelThickness: extra ? 0.02 : 0.03, bevelSize: extra ? 0.075 : 0.018, bevelSegments: 3 }); g.computeBoundingBox(); return g; };
const NUM = {}; const ALTO_CIFRA = 0.72;
{ const frente = mat(0x111c30, 0.55), canto = mat(0x3a5786, 0.5), verde = mat(C.g, 0.45), verdeC = mat(C.gd, 0.5), borde = mat(C.navy, 0.6);
  const crear = (txt, v) => { const G0 = new THREE.Group(), g = new THREE.Group(); G0.add(g); const ge = numG(txt), b = ge.boundingBox, cx = -(b.min.x + b.max.x) / 2, cy = -ALTO_CIFRA / 2;
    g.add(mesh(ge, v ? [verde, verdeC] : [frente, canto], cx, cy, 0)); if (v) g.add(mesh(numG(txt, true), borde, cx, cy, -0.04));
    if (v) { const s = new THREE.Shape(); [[-0.3, 0.02], [-0.18, 0.14], [-0.06, 0.02], [0.24, 0.33], [0.36, 0.21], [-0.06, -0.22]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); const T_ = new THREE.Group(); T_.position.set(b.max.x + cx + 0.36, 0.02, 0.05); T_.scale.setScalar(0.85);
      T_.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.02, bevelSegments: 2 }), [verde, verdeC])); T_.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.02, bevelSegments: 2 }), borde, 0, 0, -0.04)); g.add(T_); G0.userData.tilde = T_; }
    G0.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } }); G0.userData.g = g; scene.add(G0); return G0; };
  for (const n of [1, 8, 9, 10, 11, 12, 15, 19, 24]) NUM[n] = crear(String(n), false);
  NUM.ok = crear("10", true); }
// n: clave · (cx, cy) centro en px · alto en px · z0: el plano del mundo donde vive · s: 0..1 la entrada
function ponerNumero(n, cx, cy, alto, z0, s, t) {
  const G0 = NUM[n]; if (!G0 || s <= 0.02) return; G0.visible = true;
  const d = camera.position.z - z0, k = (2 * d * Math.tan((camera.fov * D2R) / 2)) / 1920;
  const f = V3(0, 0, -1).applyQuaternion(camera.quaternion), r = V3(1, 0, 0).applyQuaternion(camera.quaternion), u = V3(0, 1, 0).applyQuaternion(camera.quaternion);
  G0.position.copy(camera.position).addScaledVector(f, d).addScaledVector(r, (cx - 540) * k).addScaledVector(u, (960 - cy) * k);
  G0.quaternion.copy(camera.quaternion); const e = (alto * k) / ALTO_CIFRA; G0.scale.set(e * s, e * s, e * Math.min(1, s)); G0.userData.g.rotation.set(-0.1, 0.2 + 0.05 * Math.sin(t * 1.7), 0);
}
// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
const KETTLE = crearKettle(M.g, 1.25); scene.add(KETTLE);              // la pesa rusa de Leandro
const MANC_G = crearMancuerna(0.062, M.g); scene.add(MANC_G); MANC_G.scale.setScalar(1.15);       // la mancuerna de Graciela
const MANCS = [0, 1].map(() => { const m = crearMancuerna(0.045, M.hierro); scene.add(m); return m; });   // las del socio de atrás
const CAJON = crearCajon(); CAJON.position.set(3.24, 0, -0.34); CAJON.scale.set(0.7, 0.9, 0.6); scene.add(CAJON);      // donde Graciela deja la mancuerna (Q5)
const BOTELLA = new THREE.Group(); scene.add(BOTELLA);
{ BOTELLA.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.19, 20), M.g, 0, 0, 0)); BOTELLA.add(mesh(new THREE.CylinderGeometry(0.022, 0.04, 0.035, 18), M.navy, 0, 0.11, 0)); BOTELLA.add(mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.05, 20), M.cr, 0, -0.01, 0)); sombras(BOTELLA); }
// ---- el cuaderno CUOTAS: tapa navy con etiqueta; se abre y se cierra (ap 0..1). Origen en el lomo ----
const tapaT = lienzo(420, 560, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, 34, h); x.fillStyle = "#efeee5"; x.fillRect(74, 120, 306, 170); x.fillStyle = "#16243d"; x.font = CAV(84); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("CUOTAS", 227, 208); });
const hojaT = lienzo(420, 560, (x, w, h) => { x.fillStyle = "#f4f1e2"; x.fillRect(0, 0, w, h); x.fillStyle = "#b9c3d3"; for (let i = 0; i < 9; i++) x.fillRect(30, 80 + i * 52, w - 60, 3); x.strokeStyle = "#1f3254"; x.lineWidth = 9; x.lineCap = "round"; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(40, 66 + i * 52); for (let k = 1; k < 9; k++) x.lineTo(40 + k * (22 + (i * 7) % 11), 66 + i * 52 + (k % 2 ? -9 : 7)); x.stroke(); } });
const CUAD = new THREE.Group(), CUAD_T = new THREE.Group(); scene.add(CUAD); CUAD.add(CUAD_T);
{ const w = 0.25, h = 0.33; CUAD.add(caja(w, h, 0.012, M.navy2, -w / 2, 0, -0.012, 0.004)); CUAD.add(caja(w - 0.012, h - 0.014, 0.018, M.cr, -w / 2 + 0.004, 0, 0.002, 0.003)); { const p = plano(w - 0.014, h - 0.018, hojaT, -w / 2 + 0.004, 0, 0.0118); CUAD.add(p); }
  CUAD_T.position.z = 0.014; CUAD_T.add(caja(w, h, 0.008, mat(0x56749f, 0.6), -w / 2, 0, 0.004, 0.003)); CUAD_T.add(caja(w + 0.004, h + 0.022, 0.006, M.cr, -w / 2, 0, -0.003, 0.002)); { const p = plano(w - 0.002, h - 0.002, tapaT, -w / 2, 0, -0.0186); p.rotation.y = Math.PI; CUAD.add(p); } sombras(CUAD); }
const abrirCuad = (ap) => { CUAD_T.rotation.y = ap * 2.75; };
// ---- la tablet en el atril, arriba del cuaderno (parte 2) ----
const TW = 1000, TH = 1400;
const tabT = lienzo(TW, TH, () => {});
const TABLET = crearTablet(tabT, 0.42, 0.588, 0.2); scene.add(TABLET); TABLET.userData.pantalla.scale.set(1.03, 1.075, 1);
const CUAD2 = new THREE.Group(); scene.add(CUAD2);
{ const w = 0.42, h = 0.56; CUAD2.add(caja(w, 0.05, h, M.cr, 0, 0.03, 0, 0.004)); CUAD2.add(caja(w + 0.012, 0.012, h + 0.01, M.navy2, 0, 0.061, 0, 0.004)); CUAD2.add(caja(w + 0.012, 0.012, h + 0.01, M.navy2, 0, 0.006, 0, 0.004));
  const lomoT = lienzo(900, 130, (x, W, H) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.font = CAV(128); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("CUOTAS", W / 2, H / 2 + 4); }); const p = plano(0.3, 0.043, lomoT, 0, 0.034, h / 2 + 0.001); CUAD2.add(p); sombras(CUAD2); }
const TAB = { x: 3.24, y: MOS.Y, z: -2.2 };
CUAD2.position.set(TAB.x, TAB.y, TAB.z + 0.03); TABLET.position.set(TAB.x, TAB.y + 0.067, TAB.z + 0.05);
// ---- los celulares 3D ----
const celT = (l1, l2) => lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 100); x.fillStyle = "#5ce611"; x.fillRect(0, 100, w, 8); x.fillStyle = "#ffffff"; rr(x, 18, 140, w - 36, 230, 24); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 54); x.fillText(l1, w / 2, 215); x.fillText(l2, w / 2, 295); x.fillStyle = "#5ce611"; rr(x, 18, 410, w - 36, 120, 30); });
const CEL_L = crearCelular(celT("Vence", "el 10"), MARCA.navy3, 0.075, 0.155); CEL_L.scale.setScalar(1.5); scene.add(CEL_L);
const CEL_G = crearCelular(celT("La cuota", "del 10"), MARCA.g, 0.075, 0.155); CEL_G.scale.setScalar(1.5); scene.add(CEL_G);
const celPago = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 100); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 66); x.fillText("Pagada", w / 2, 250); tilde(x, w / 2, 400, 130, "#0b1220", 34); }), celCuota = CEL_G.userData.pantalla.material.map;
for (const [c, m] of [[CEL_L, M.cr], [CEL_G, M.navy]]) { c.add(caja(0.03, 0.036, 0.006, m, 0.017, 0.053, -0.0085, 0.003)); }

// =====================================================================================================
// LOS PERSONAJES: Leandro (de gimnasio-el-lunes-arranco), Mauro, Graciela y los socios de atrás
// =====================================================================================================
const nucaMechas = (per, color) => { const pm = mat(color, 0.8), g = new THREE.IcosahedronGeometry(1, 1); let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.5 + 1.0 * rnd()), e = 0.35 + 1.45 * rnd(); const p = V3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(0.309); const m = mesh(g, pm, p.x, 0.296 + p.y, p.z); m.scale.setScalar(0.045 + 0.025 * rnd()); m.castShadow = false; per.cabeza.add(m); } };
const leandro = crearPersonaje({ ...ELENCO.leandro, mejillasBajas: true, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [], campera: null, camisa: 0xf6f4ea, mangas: "cortas", cuello: MARCA.g, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, franja: null, pantalon: 0x1f3254, zapatos: 0xffffff });
nucaMechas(leandro, 0x4e3424);
{ const f = mesh(new THREE.TorusGeometry(0.243, 0.02, 8, 48), mat(MARCA.g, 0.5), 0, 0.1, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); f.castShadow = false; leandro.cuerpo.add(f); }
{ const v = mesh(new THREE.TorusGeometry(0.296, 0.03, 10, 44), mat(MARCA.g, 0.8), 0, 0.36, -0.01); v.rotation.x = Math.PI / 2 - 0.3; v.scale.set(1.03, 1.04, 0.95); v.castShadow = false; leandro.cabeza.add(v); }
const SUDOR = new THREE.Group(); leandro.cabeza.add(SUDOR);
{ const gm = new THREE.MeshStandardMaterial({ color: 0x9fd0ee, roughness: 0.05, transparent: true, opacity: 0.95 }), en_ = (az, el, k) => V3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(0.3 * k).add(V3(0, 0.276, 0));
  for (const [a, el, s] of [[-1.02, 0.16, 0.02], [1.0, 0.1, 0.021], [-1.12, -0.22, 0.018], [0.82, -0.5, 0.018], [-0.62, -0.58, 0.018]]) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), gm); m.position.copy(en_(a, el, 1.02)); m.scale.set(s * 0.8, s * 1.35, s * 0.6); m.castShadow = false; SUDOR.add(m); } }
const mauro = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
{ const pm = mat(ELENCO.mauro.pelo, 0.85); for (const s of [-1, 1]) for (const [a, e, r] of [[1.3, 0.3, 0.05], [1.5, 0.22, 0.055], [1.75, 0.18, 0.055], [2.0, 0.1, 0.06], [2.3, 0.0, 0.065]]) { const o = mesh(new THREE.SphereGeometry(r, 14, 10), pm, Math.sin(s * a) * Math.cos(e) * 0.292, 0.276 + Math.sin(e) * 0.292, Math.cos(a) * Math.cos(e) * 0.292); o.castShadow = false; mauro.cabeza.add(o); } }   // (r1) el borde del casquete, cerrado contra la cabeza
mauro.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, labioContorno: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.g, aros: null, dedos: true, parpadeoCada: 999 });
{ const v = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); v.rotation.x = Math.PI / 2 - 0.42; v.scale.set(1.04, 1.06, 0.62); v.castShadow = false; graciela.cabeza.add(v); }
graciela.cuerpo.add(crearToallaCuello(1.05, { franjas: [], flecos: false }));
const muj = { cejaFina: true, pestanas: 0x1a1414, labiosPegados: true };
const RELLENO = [
  { nombre: "B", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: 0x8fb0cc, pantalon: MARCA.navy2, alto: 1.0 },
  { nombre: "C", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, ...muj, labios: 0xb5555a, camisa: 0x365f28, pantalon: MARCA.navy, alto: 0.95 },
].map((c) => crearPersonaje({ ...DEFECTO, mangas: "cortas", cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c, dedos: true, parpadeoCada: 999 }));
const TODOS = [leandro, mauro, graciela, ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
SUDOR.traverse((o) => { o.castShadow = false; });
// la mano ABIERTA (palma, cuatro dedos, pulgar) en el lugar del índice del módulo: dedoI/dedoD 0 puño, 1 abierta; se orienta en manosAbiertas (08)
for (const p of [leandro, mauro, graciela]) for (const b of p.brazos) {
  const m = b.mano.children[0].material; b.cerrada = b.mano.children.filter((o) => o !== b.dedo && o.isMesh && o !== b.mano.children[0]); while (b.dedo.children.length) b.dedo.remove(b.dedo.children[0]);
  b.dedo.position.set(0, 0, 0); const g = new THREE.Group(); g.scale.setScalar(1.35); b.dedo.add(g);
  g.add(mesh(rbox(0.122, 0.11, 0.042, 0.02), m, 0, -0.055, 0));
  const D = (x, y, a, L, r) => { const f = new THREE.Group(); f.position.set(x, y, 0); f.rotation.z = a; g.add(f); f.add(mesh(new THREE.CylinderGeometry(r * 0.92, r, L, 12), m, 0, -L / 2, 0)); f.add(mesh(new THREE.SphereGeometry(r * 0.94, 12, 10), m, 0, -L, 0)); f.add(mesh(new THREE.SphereGeometry(r, 12, 10), m, 0, 0, 0)); };
  const s = b.s; D(s * 0.045, -0.1, s * 0.26, 0.085, 0.0165); D(s * 0.016, -0.108, s * 0.08, 0.1, 0.0172); D(s * -0.014, -0.106, s * -0.1, 0.094, 0.0168); D(s * -0.043, -0.097, s * -0.3, 0.072, 0.0152); D(s * 0.05, -0.035, s * 0.98, 0.082, 0.02);
  { const un = mat(0xfbe3d2, 0.35); g.children.filter((f) => f.isGroup).forEach((f, i) => { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0, -[0.085, 0.1, 0.094, 0.072, 0.082][i], -0.0135); u.scale.set(0.0095, 0.0125, 0.005); f.add(u); }); for (const [x, y] of [[0.042, -0.098], [0.014, -0.106], [-0.014, -0.104], [-0.041, -0.095]]) { const k = mesh(new THREE.SphereGeometry(1, 12, 8), m, s * x, y, -0.012); k.scale.set(0.015, 0.014, 0.0125); g.add(k); } }   // (r2 B4) uñas y nudillos en el dorso: de espaldas se lee como dorso
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
}
const RUBOR = []; leandro.cabeza.traverse((o) => { if (o.isMesh && o.material.transparent && Math.abs(o.material.opacity - 0.55) < 0.01 && !RUBOR.includes(o.material)) RUBOR.push(o.material); });
const GOTAS_L = SUDOR.children.filter((o) => o.isMesh);
for (const p of TODOS) for (const b of p.brazos) for (const o of b.mano.children) if (o.isMesh && Math.abs(o.scale.x - 0.004) < 1e-6) { o.scale.set(0.003, 0.014, 0.003); o.position.y = -0.092; o.position.z = 0.0355; }
