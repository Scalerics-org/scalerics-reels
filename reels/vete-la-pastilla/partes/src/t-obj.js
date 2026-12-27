// =====================================================================================================
// LOS OBJETOS: la pastilla (LA protagonista), la comida, el refuerzo, los teléfonos, la tablet
// =====================================================================================================
// ---- la pastilla: un comprimido redondo con la ranura al medio (dos mitades biseladas sobre un núcleo más oscuro). Un solo modelo ----
const PR = 0.05, PH = 0.036;   // radio y alto: exagerada, como la nariz de Coco
const pasCol = globalThis.__PAS || [0xf0643c, 0x8f2f17];
const pasM = mat(pasCol[0], 0.42), pasO = mat(pasCol[1], 0.6);
const pasGeo = (() => { const g = new THREE.LatheGeometry([[0, 0], [0.8, 0], [0.95, 0.1], [1, 0.26], [1, 0.72], [0.93, 0.9], [0.78, 1], [0, 1]].map(([r, y]) => new THREE.Vector2(r * PR, y * PH)), 22, 0, Math.PI); return g; })();
const pasTap = (() => { const s = new THREE.Shape([[0, 0], [0.8, 0], [0.95, 0.1], [1, 0.26], [1, 0.72], [0.93, 0.9], [0.78, 1], [-0.78, 1], [-0.93, 0.9], [-1, 0.72], [-1, 0.26], [-0.95, 0.1], [-0.8, 0]].map(([r, y]) => new THREE.Vector2(r * PR, y * PH))); return new THREE.ShapeGeometry(s); })();
function crearPastilla() {
  const g = new THREE.Group();
  for (const s of [0, 1]) { const h = new THREE.Group(); h.rotation.y = s * Math.PI; const q = new THREE.Group(); q.position.x = PR * 0.075; h.add(q); q.add(mesh(pasGeo, pasM)); const t = mesh(pasTap, pasO); t.rotation.y = -Math.PI / 2; q.add(t); g.add(h); }
  g.add(mesh(new THREE.CylinderGeometry(PR * 0.9, PR * 0.9, PH * 0.62, 24), pasO, 0, PH * 0.4, 0));
  scene.add(g); return g;
}
const PAS = crearPastilla();                                   // la que se mueve (la boca, el piso, la mesa)
const FILA = Array.from({ length: 13 }, crearPastilla);        // las de atrás del sillón
// el lugar de cada una: siete adelante, seis atrás, en una leve diagonal, vistas desde atrás del sillón
const FX = SI.x - 0.03, FZ = SI.fondo - 0.86;
const lugar = (i) => { const f2 = i >= 7, k = f2 ? i - 7 : i, n = f2 ? 6 : 7; return V3(FX - (k - (n - 1) / 2) * 0.108, 0.002, FZ + (f2 ? 0.165 : 0) + (k - 3) * -0.012); };
FILA.forEach((p, i) => { p.position.copy(lugar(i)); p.rotation.y = 0.5 + ((i * 37) % 9) * 0.012; });
// ---- la feta de jamón que cuelga de la boca (hija del hocico) ----
const jamonT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#fbe3d8"; x.fillRect(0, 0, w, h); x.fillStyle = "#f0787c"; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.fill(); x.strokeStyle = "#f59a9a"; x.lineWidth = 7; x.lineCap = "round"; for (const [a, b, c, d] of [[60, 80, 120, 110], [130, 60, 180, 90], [90, 150, 150, 170], [170, 130, 200, 180], [60, 190, 100, 200]]) { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2 + 14, (b + d) / 2 - 16, c, d); x.stroke(); } });
const jamonM = new THREE.MeshStandardMaterial({ map: jamonT, roughness: 0.6, side: THREE.DoubleSide });
function feta(R, sem = 0) { const g = new THREE.RingGeometry(0.001, 1, 40, 7), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), r = Math.hypot(x, y), k = 1 + 0.06 * Math.sin(a * 5 + sem) + 0.04 * Math.sin(a * 9 + sem * 2); p.setXYZ(i, x * k * R, y * k * R, 0.16 * R * r * r * Math.sin(a * 6 + sem) + 0.1 * R * Math.sin(x * 5 + sem)); } g.computeVertexNormals(); return mesh(g, jamonM); }
const JAM = new THREE.Group(); { const a = feta(0.085, 0.4); a.position.set(-0.02, -0.062, 0); a.rotation.set(0.12, -0.15, 0.1); JAM.add(a); const b = feta(0.07, 2.1); b.position.set(0.034, -0.045, 0.012); b.rotation.set(0.1, 0.3, 0.7); JAM.add(b); }
// ---- la comida en la mano de Gerardo: el cubito de queso, el pollo, las tres bolitas ----
const quesoT = lienzo(128, 128, (x, w, h) => { x.fillStyle = "#f7cf57"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9a52e"; for (const [a, b, r] of [[36, 40, 15], [88, 30, 9], [92, 86, 17], [38, 96, 10]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } });
const QUE = mesh(rbox(0.075, 0.065, 0.075, 0.01), new THREE.MeshStandardMaterial({ map: quesoT, roughness: 0.6 })); scene.add(QUE);
const POL = new THREE.Group(); { const m = mat(0xe9c593, 0.8), n = mat(0xb9793b, 0.8); POL.add(mesh(new THREE.IcosahedronGeometry(1, 2), m, 0, 0, 0, 0.05, 0.03, 0.036)); for (const x of [-0.02, 0.004, 0.026]) { const l = caja(0.007, 0.006, 0.05, n, x, 0.0285, 0, 0.002); l.rotation.y = 0.4; POL.add(l); } scene.add(POL); }
const bolaGeo = (() => { const g = new THREE.SphereGeometry(1, 28, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.07 * Math.sin(x * 7 + y * 3) * Math.cos(z * 6 + x * 2) + 0.03 * Math.sin(y * 13 + z * 9); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; })();
const BOL = [0, 1, 2].map((i) => { const b = mesh(bolaGeo, mat([0xa06a3c, 0xa87043, 0x966238][i], 0.8), 0, 0, 0, 0.05); b.rotation.set(i, i * 2, 0); scene.add(b); return b; });
const PLA = new THREE.Group(); { const m = mat(0xf3eedd, 0.5); PLA.add(mesh(new THREE.LatheGeometry([[0, 0], [0.13, 0], [0.2, 0.022], [0.205, 0.028], [0.195, 0.028], [0.13, 0.01], [0, 0.01]].map(([r, y]) => new THREE.Vector2(r, y)), 40), m)); PLA.position.set(KL - 0.1, 0.001, 0.42); sombras(PLA); scene.add(PLA); }   // el platito de Q3m
// ---- el refuerzo: dos mitades de pan; cerrado asoma el jamón, abierto está vacío ----
const crearRefuerzo = () => { const g = new THREE.Group(), cos = mat(0xc98a3e, 0.6), mig = mat(0xf7ecd2, 0.95), W = 0.34, D = 0.15, H = 0.052;
  const mitad = () => { const h = new THREE.Group(); const s = mesh(new THREE.CapsuleGeometry(1, 1.7, 8, 22), cos); s.rotation.z = Math.PI / 2; s.scale.set(D / 2, W / 3.7, H); h.add(s); return h; };
  // cada mitad: una media cápsula (se corta con un plano de miga del mismo contorno)
  const plan = new THREE.PlaneGeometry(1, 1); void plan;
  const cont = new THREE.Shape(); { const r = D / 2 - 0.004, l = W / 2 - r - 0.004; cont.moveTo(-l, -r); cont.lineTo(l, -r); cont.absarc(l, 0, r, -Math.PI / 2, Math.PI / 2, false); cont.lineTo(-l, r); cont.absarc(-l, 0, r, Math.PI / 2, Math.PI * 1.5, false); }
  const mg = new THREE.ExtrudeGeometry(cont, { depth: 0.008, bevelEnabled: false });
  const media = (() => { const geo = new THREE.CapsuleGeometry(1, 2.55, 8, 28); geo.rotateZ(Math.PI / 2); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, Math.max(0, p.getY(i))); geo.scale(W / 4.55, H, D / 2); geo.computeVertexNormals(); return geo; })(); void mitad;
  const una = () => { const h = new THREE.Group(); h.add(mesh(media, cos)); const m = mesh(mg, mig); m.rotation.x = Math.PI / 2; m.position.y = 0.004; h.add(m); for (const [x, z, r] of [[-0.07, 0.02, 0.008], [0.04, -0.025, 0.006], [0.09, 0.02, 0.007], [-0.02, -0.01, 0.005]]) { const a = mesh(new THREE.CylinderGeometry(r, r, 0.002, 12), mat(0xe4d2a8, 0.95), x, -0.0045, z); h.add(a); } return h; };
  const ab = una(); ab.rotation.x = Math.PI; g.add(ab); const biz = new THREE.Group(); biz.position.z = -D / 2; g.add(biz); const ar = una(); ar.position.z = D / 2; biz.add(ar);
  const jm = new THREE.Group(); for (let i = 0; i < 3; i++) { const f = feta(0.075, i); f.rotation.x = -Math.PI / 2 + 0.05; f.position.set(-0.085 + i * 0.085, 0.004, 0.022); f.scale.set(1, 1, 0.6); jm.add(f); } g.add(jm); sombras(g); scene.add(g); return { g, biz, jm, abrir: (u) => { biz.rotation.x = -u * 1.75; jm.visible = u < 0.02; ar.position.y = u < 0.02 ? 0.012 : 0.0; } }; };
const REF = crearRefuerzo();
// la servilleta verde apagada donde Gerardo lo apoyó, sobre la punta de la mesa (parte 2)
const SERV = new THREE.Group(); SERV.position.set(KC + 0.37, MESA.alto + 0.002, -0.4); scene.add(SERV); { const s = caja(0.3, 0.004, 0.22, M.cr, 0, 0, 0, 0.002); s.rotation.y = 0.3; SERV.add(s); for (const [x, z, r] of [[-0.05, 0.03, 0.009], [0.04, -0.02, 0.007], [0.07, 0.05, 0.006]]) SERV.add(mesh(ESF, mat(0xc98a3e, 0.8), x, 0.006, z, r)); }
// ---- el teléfono inalámbrico de la veterinaria (de vete-castracion) ----
const TELK = 1.35;
function crearAuricular() {
  const g = new THREE.Group(), h = new THREE.Group(); h.scale.setScalar(TELK); g.add(h);
  h.add(caja(0.058, 0.19, 0.03, M.cr, 0, 0, 0, 0.013)); h.add(mesh(new THREE.CylinderGeometry(0.008, 0.009, 0.05, 10), M.navy, 0.018, 0.115, -0.004)); h.add(mesh(new THREE.SphereGeometry(0.009, 10, 8), M.navy, 0.018, 0.142, -0.004));
  h.add(caja(0.044, 0.03, 0.004, mat(0x5ce611, 0.4), 0, 0.048, 0.0145, 0.002)); for (let i = 0; i < 9; i++) h.add(caja(0.012, 0.008, 0.004, M.navy3, -0.015 + (i % 3) * 0.015, 0.012 - Math.floor(i / 3) * 0.016, 0.0155, 0.002));
  scene.add(g); return sombras(g);
}
const TEL = crearAuricular();
// ---- la tablet de Inés (en la mano) y la del mostrador; el celular de Gerardo ----
const pantT = lienzo(900, 1230, () => {}), pantW = lienzo(860, 1400, () => {});
const TABM = (() => { const g = new THREE.Group(); g.add(caja(0.27, 0.36, 0.016, M.navy, 0, 0, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.248, 0.338), new THREE.MeshBasicMaterial({ map: pantT, toneMapped: false })); p.position.z = 0.009; g.add(p); const hue = plano(0.15, 0.15, lienzo(128, 128, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2 + 4, 0.62); }), 0, 0, -0.0092); hue.rotation.y = Math.PI; g.add(hue); sombras(g); scene.add(g); return g; })();
const CELG = crearCelular(pantW, 0x5ce611, 0.1, 0.19); scene.add(CELG);
// ---- las sombras de contacto (manchas suaves) ----
const manchaT = lienzo(128, 128, (x, w) => { x.clearRect(0, 0, w, w); const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, "rgba(3,6,14,0.95)"); g.addColorStop(0.55, "rgba(3,6,14,0.6)"); g.addColorStop(1, "rgba(3,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const mancha = (k = 0.85) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: manchaT, transparent: true, opacity: k, depthWrite: false })); m.rotation.order = "YXZ"; m.rotation.x = -Math.PI / 2; m.renderOrder = 2; scene.add(m); return m; };
const SOMB = { coco: mancha(0.9), pas: mancha(0.95), ref: mancha(0.8), ger: mancha(0.8) }, SFILA = FILA.map((p) => { const m = mancha(0.9); m.scale.set(0.17, 0.15, 1); m.position.set(p.position.x + 0.012, 0.0025, p.position.z + 0.008); return m; });
