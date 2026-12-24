// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
// ---- la tarjeta de cartón de diez casilleros. n: cuántos sellos ----
const KW = 1000, KH = 620;
const HU_K = 0.86;
function selloEn(i) { return [130 + (i % 5) * 185, 285 + Math.floor(i / 5) * 200]; }   // el centro de cada casillero, en px del lienzo
function dibujarCarton(x, W, H, e) {
  x.fillStyle = "#f3ecd4"; x.fillRect(0, 0, W, H); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(14, 14, W - 28, H - 28, 30); x.stroke();
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(14, 14, W - 28, 140, [30, 30, 0, 0]); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 86); x.fillText("Veterinaria Inés", W / 2, 90);
  for (let i = 0; i < 10; i++) { const [cx, cy] = selloEn(i); x.fillStyle = i === 9 ? "#16243d" : "#fffdf6"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, 80, 0, 7); x.fill(); x.stroke();
    if (i === 9) { x.fillStyle = "#5ce611"; x.font = F(900, 37); x.fillText("GRATIS", cx, cy + 3); }
    else if (i < e.n) { x.save(); x.translate(cx, cy); x.rotate(((i * 37) % 7 - 3) * 0.06); x.fillStyle = "#3fa60a"; huella(x, 0, 0, HU_K); x.restore(); } }
}
const cartonT = lienzo(KW, KH, () => {}), cartonBT = lienzo(KW, KH, (x, w, h) => dibujarCarton(x, w, h, { n: 9 }));
const cartonDorso = lienzo(400, 248, (x, w, h) => { x.fillStyle = "#e6d9b8"; x.fillRect(0, 0, w, h); x.strokeStyle = "#cbb98d"; x.lineWidth = 6; x.strokeRect(12, 12, w - 24, h - 24); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2, 0.8); });
const CAR_W = 0.36, CAR_H = CAR_W * KH / KW;
function carton(tex) { const g = new THREE.Group(); g.add(caja(CAR_W, CAR_H, 0.006, mat(0xe0cfa4, 0.9), 0, 0, 0, 0.0025)); g.add(plano(CAR_W - 0.002, CAR_H - 0.002, tex, 0, 0, 0.0036)); const d = plano(CAR_W - 0.002, CAR_H - 0.002, cartonDorso, 0, 0, -0.0036); d.rotation.y = Math.PI; g.add(d); sombras(g); scene.add(g); return g; }
const CARTON = carton(cartonT);
// la que termina en la boca: con un mordisco de verdad (abajo a la izquierda), el cartón a la vista en el borde
const CARTONB = (() => {
  const w = CAR_W, h = CAR_H, P = [], arco = (cx, cy, r, a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n), q = r * (i % 2 ? 1 : 0.84); P.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } };
  P.push([-w / 2 + 0.102, -h / 2], [w / 2 - 0.01, -h / 2], [w / 2, -h / 2 + 0.01]); P.push([w / 2, h / 2 - 0.01], [w / 2 - 0.01, h / 2], [-w / 2 + 0.01, h / 2], [-w / 2, h / 2 - 0.01]); arco(-w / 2 + 0.004, -h / 2 + 0.002, 0.1, Math.PI * 0.5, 0, 9);
  const s = new THREE.Shape(P.map(([x, y]) => new THREE.Vector2(x, y))), g = new THREE.Group(), e = new THREE.ExtrudeGeometry(s, { depth: 0.007, bevelEnabled: false }); e.translate(0, 0, -0.0035); g.add(mesh(e, mat(0xc99b5b, 0.95)));
  const sh = new THREE.ShapeGeometry(s), p = sh.attributes.position; for (let i = 0; i < p.count; i++) sh.attributes.uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); const f = new THREE.Mesh(sh, new THREE.MeshStandardMaterial({ map: cartonBT, roughness: 0.8 })); f.position.z = 0.0038; g.add(f); scene.add(g); return g; })();
// ---- el pedacito que quedó: una esquina de la tarjeta con UN sello y el borde mordido (dos caras: el dorso no dice nada) ----
const PED = new THREE.Group(); scene.add(PED);
const PED_W = 0.17, PED_H = 0.165;
{
  // el contorno en unidades 0..1 (la esquina de abajo a la izquierda es la de la tarjeta; el resto, tres mordiscos)
  const pts = [[0, 0], [0.86, 0]]; const mord = (cx, cy, r, a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n), rr2 = r * (i % 2 ? 1 : 0.88); pts.push([cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2]); } };
  mord(1.06, 0.3, 0.25, -2.2, -4.0, 6); mord(0.98, 0.86, 0.3, -1.95, -3.75, 7); mord(0.42, 1.12, 0.24, -0.55, -2.75, 6); pts.push([0.12, 1.0], [0, 0.97]);
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2((x - 0.45) * PED_W, (y - 0.45) * PED_H)));
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }); g.translate(0, 0, -0.003); PED.add(mesh(g, mat(0xcaa873, 0.95)));
  const cara = lienzo(620, 600, (x, w, h) => { x.fillStyle = "#f3ecd4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.beginPath(); x.moveTo(w, h - 26); x.lineTo(60, h - 26); x.quadraticCurveTo(26, h - 26, 26, h - 70); x.lineTo(26, 0); x.stroke(); x.fillStyle = "#fffdf6"; x.lineWidth = 12; x.beginPath(); x.arc(262, 318, 190, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#3fa60a"; huella(x, 262, 318, 2.05); });
  const dor = lienzo(64, 64, (x) => { x.fillStyle = "#e6d9b8"; x.fillRect(0, 0, 64, 64); });
  for (const [tex, z, gira] of [[cara, 0.0034, 0], [dor, -0.0034, 1]]) { const sg2 = new THREE.ShapeGeometry(s), p = sg2.attributes.position, uv = sg2.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / PED_W + 0.45, p.getY(i) / PED_H + 0.45); const m = new THREE.Mesh(sg2, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: gira ? THREE.BackSide : THREE.FrontSide })); m.position.z = z; m.receiveShadow = true; PED.add(m); }
}
// las migas sueltas sobre el mostrador
const MIGAS = new THREE.Group(); scene.add(MIGAS);
const migaGeo = (() => { const s = new THREE.Shape([[-1, -0.5], [-0.35, -0.95], [0.3, -0.6], [0.95, -0.7], [0.8, 0.1], [1, 0.65], [0.25, 0.6], [-0.2, 1], [-0.75, 0.55]].map(([x, y]) => new THREE.Vector2(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: 0.45, bevelEnabled: false }); g.translate(0, 0, -0.22); return g; })();
const migaM = mat(0xc99b5b, 0.95), migaCr = mat(0xf3ecd4, 0.9);
for (const [x, z, r, a] of [[0.2, 0.2, 0.013, 0.5], [0.24, 0.12, 0.009, 1.4], [0.43, 0.23, 0.011, 2.2], [0.17, 0.26, 0.008, 0.1]]) { const m = mesh(migaGeo, r > 0.01 ? migaM : migaCr, x, MOS.alto + 0.004, z, r); m.rotation.set(-Math.PI / 2, 0, a); MIGAS.add(m); }
// ---- el sello de madera: mango torneado, base navy con la goma verde ----
const SELLO = new THREE.Group(); scene.add(SELLO);
{ const ma = mat(0xb0763f, 0.55); SELLO.add(mesh(new THREE.LatheGeometry([[0, 0.2], [0.022, 0.198], [0.032, 0.178], [0.03, 0.155], [0.017, 0.13], [0.015, 0.09], [0.022, 0.06], [0.036, 0.045], [0.036, 0.03], [0, 0.03]].map(([r, y]) => new THREE.Vector2(r, y)), 26), ma)); SELLO.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.024, 26), M.navy2, 0, 0.02, 0)); SELLO.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.009, 26), M.g, 0, 0.0045, 0)); sombras(SELLO); }
// ---- la tablet en su atril (del lado de Inés y Bruno) y el celular de Gerardo en su soporte ----
const tabletAtril = (tex) => { const T0 = new THREE.Group(), pv = new THREE.Group(); pv.rotation.x = -0.3; T0.add(pv); pv.add(caja(0.27, 0.36, 0.016, M.navy, 0, 0.2, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.248, 0.338), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.set(0, 0.2, 0.009); pv.add(p); const hue = plano(0.13, 0.13, lienzo(128, 128, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2 + 4, 0.62); }), 0, 0.22, -0.0092); hue.rotation.y = Math.PI; pv.add(hue); T0.add(caja(0.16, 0.014, 0.16, M.navy3, 0, 0.007, -0.03, 0.005)); const ap = caja(0.05, 0.2, 0.012, M.navy3, 0, 0.1, -0.075, 0.005); ap.rotation.x = 0.2; T0.add(ap); sombras(T0); scene.add(T0); return T0; };
const pantT = lienzo(900, 1230, () => {}), pantW = lienzo(860, 1400, () => {});
const TABM = tabletAtril(pantT); TABM.position.set(0.98, MOS.alto, -0.08); TABM.rotation.y = Math.PI + 0.25;
// el soporte: el celular (origen en el centro de la pantalla) apoyado en una cuña; mira hacia Coco y la cámara
const CEL_W = 0.17, CEL_H = 0.277;
const SOP = new THREE.Group(); SOP.position.set(0.45, MOS.alto + 0.1, 0.12); SOP.rotation.y = -0.62; scene.add(SOP);
const CELG = new THREE.Group(); CELG.position.set(0, 0.045 + CEL_H / 2 * Math.cos(0.22), 0.0); CELG.rotation.x = -0.22; SOP.add(CELG);
{ const c = crearCelular(pantW, 0x365f28, CEL_W, CEL_H); CELG.add(c); SOP.add(caja(0.2, 0.03, 0.17, M.cr, 0, 0.015, -0.01, 0.012));  SOP.add(caja(0.2, 0.03, 0.025, M.navy2, 0, 0.042, 0.065, 0.01)); const ap = caja(0.12, 0.24, 0.018, M.navy2, 0, 0.13, -0.045, 0.008); ap.rotation.x = -0.22; SOP.add(ap); sombras(SOP); }
// ---- las sombras de contacto sobre la mesada (manchas suaves): Coco, el celular, la tarjeta, el pedacito ----
const manchaT = lienzo(128, 128, (x, w) => { x.clearRect(0, 0, w, w); const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, "rgba(3,6,14,0.95)"); g.addColorStop(0.55, "rgba(3,6,14,0.6)"); g.addColorStop(1, "rgba(3,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const mancha = (k = 0.85) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: manchaT, transparent: true, opacity: k, depthWrite: false })); m.rotation.order = "YXZ"; m.rotation.x = -Math.PI / 2; m.position.y = MOS.alto + 0.0022; m.renderOrder = 2; scene.add(m); return m; };
const SOMB = { coco: mancha(0.9), sop: mancha(0.9), ped: mancha(0.75), car: mancha(0.7) };
