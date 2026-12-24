sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
fusionar(FUERA);
// =====================================================================================================
// LA CASA DE RAFA (Berlín): pared cálida, ventana con sol, estante, banderines y globos; la mesa de madera con la torta (vela
// "27"), el regalo y el celular recostado contra el regalo
// =====================================================================================================
const RX = -60, PZ = -2.35, MESA = { y: 0.76, z0: -1.3, z1: -0.42 };
const RAF = { x: RX + 0.2, z: -1.72 };
const TORTA = V3(RX - 0.28, MESA.y, -0.95), CELP = V3(RX + 0.29, MESA.y, -0.88);
const CASA = new THREE.Group(); scene.add(CASA);
let llamas = [];
{
  const g = CASA, par = mat(0xd9b384, 0.95), mad = mat(0xc99a63, 0.7), mad2 = mat(0xa97b49, 0.75);
  const p = mesh(new THREE.PlaneGeometry(9, 8), mat(0xb98a5a, 0.8), RX, 0, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false; g.add(p);
  g.add(cajaS(9, 4.4, 0.1, par, RX, 2.2, PZ - 0.05)); g.add(caja(9, 0.1, 0.03, M.cr, RX, 0.05, PZ + 0.015, 0.005));
  // la ventana con sol (a la izquierda del cuadro): cielo celeste, un edificio liso, marco crema
  const vt = lienzo(400, 560, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fd0ee"); gr.addColorStop(1, "#e6f3f8"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "#fff3c4"; x.beginPath(); x.arc(290, 120, 52, 0, 7); x.fill(); x.fillStyle = "#e3c39a"; x.fillRect(0, 330, 210, 230); x.fillStyle = "#cfa97c"; x.fillRect(210, 400, 190, 160); x.fillStyle = "#7f98b5"; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) x.fillRect(28 + i * 60, 365 + j * 90, 34, 54); });
  g.add(caja(0.86, 1.16, 0.06, M.cr, RX - 0.92, 1.72, PZ + 0.02, 0.01)); g.add(plano(0.74, 1.04, vt, RX - 0.92, 1.72, PZ + 0.055, true)); g.add(caja(0.035, 1.04, 0.02, M.cr, RX - 0.92, 1.72, PZ + 0.065, 0.004)); g.add(caja(0.74, 0.035, 0.02, M.cr, RX - 0.92, 1.78, PZ + 0.065, 0.004)); g.add(caja(0.96, 0.05, 0.14, M.cr, RX - 0.92, 1.12, PZ + 0.07, 0.01));
  // el estante con libros y una planta (a la derecha)
  g.add(caja(0.95, 0.045, 0.24, mad2, RX + 1.12, 1.28, PZ + 0.12, 0.008)); { const cs = [M.navy3, M.cr, M.gd, M.navy2, M.cr2, M.navy3]; cs.forEach((m, i) => g.add(caja(0.06, 0.24 + (i % 3) * 0.035, 0.17, m, RX + 0.75 + i * 0.066, 1.42 + (i % 3) * 0.0175, PZ + 0.12, 0.004))); g.add(mesh(new THREE.CylinderGeometry(0.075, 0.058, 0.13, 14), M.cr, RX + 1.36, 1.37, PZ + 0.12)); for (let i = 0; i < 8; i++) { const a = i * 0.8, h = mesh(new THREE.SphereGeometry(1, 8, 6), M.hoja, RX + 1.36 + Math.cos(a) * 0.06, 1.5 + (i % 3) * 0.055, PZ + 0.12 + Math.sin(a) * 0.05); h.scale.set(0.075, 0.03, 0.04); h.rotation.set(0.3, a, 0.6); g.add(h); } }
  // los banderines (navy, verde, crema) colgados de la pared
  { const N = 11, x0 = RX - 1.35, x1 = RX + 1.5, yy = (u) => 2.52 - 0.3 * (1 - Math.pow(2 * u - 1, 2)); const pts = []; for (let i = 0; i <= 20; i++) pts.push(V3(lerp(x0, x1, i / 20), yy(i / 20), PZ + 0.05)); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.007, 6), M.cr));
    const s = new THREE.Shape(); s.moveTo(-0.095, 0); s.lineTo(0.095, 0); s.lineTo(0, -0.21); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }), ms = [M.navy3, M.g, M.cr]; for (let i = 0; i < N; i++) { const u = (i + 0.5) / N; g.add(mesh(tg, ms[i % 3], lerp(x0, x1, u), yy(u) - 0.004, PZ + 0.05)); } }
  // dos globos
  for (const [dx, y, m] of [[0.78, 1.98, M.g], [1.06, 2.12, M.navy3]]) { const b = mesh(new THREE.SphereGeometry(0.155, 24, 18), m, RX + dx, y, PZ + 0.26); b.scale.y = 1.2; g.add(b); g.add(mesh(new THREE.ConeGeometry(0.02, 0.03, 8), m, RX + dx, y - 0.195, PZ + 0.26)); g.add(mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.65, 5), M.cr, RX + dx, y - 0.53, PZ + 0.26)); }
  // la mesa
  g.add(caja(2.6, 0.05, MESA.z1 - MESA.z0, mad, RX, MESA.y - 0.025, (MESA.z0 + MESA.z1) / 2, 0.012)); for (const s of [-1, 1]) g.add(caja(0.07, 0.72, 0.07, mad2, RX + s * 1.2, 0.36, MESA.z1 - 0.1, 0.01));
  g.add(caja(2.5, 0.09, 0.03, mad2, RX, MESA.y - 0.09, MESA.z1 - 0.05, 0.006));
  // LA TORTA: redonda, cobertura crema, dulce de leche al medio, copetes y la vela "27" verde
  const t = new THREE.Group(); t.position.copy(TORTA); g.add(t);
  const cob = mat(0xf8f3e6, 0.55), ddl = mat(0xa8743a, 0.55), bz = mat(0xe9cf98, 0.8);
  t.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.012, 36), M.navy2, 0, 0.006, 0)); t.add(mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.05, 36), bz, 0, 0.037, 0)); t.add(mesh(new THREE.CylinderGeometry(0.159, 0.159, 0.02, 36), ddl, 0, 0.071, 0)); t.add(mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.04, 36), bz, 0, 0.1, 0)); t.add(mesh(new THREE.CylinderGeometry(0.163, 0.163, 0.026, 36), cob, 0, 0.13, 0));
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const c = mesh(new THREE.SphereGeometry(0.0185, 12, 10), cob, Math.cos(a) * 0.14, 0.15, Math.sin(a) * 0.14); t.add(c); const go = mesh(new THREE.CapsuleGeometry(0.012, 0.012 + 0.018 * (i % 3) / 2, 4, 8), cob, Math.cos(a) * 0.159, 0.112, Math.sin(a) * 0.159); t.add(go); }
  const font = new FontLoader().parse(LEXEND), ge = new TextGeometry("27", { font, size: 0.135, depth: 0.026, curveSegments: 8, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2 }); ge.computeBoundingBox(); const bb = ge.boundingBox; ge.translate(-(bb.min.x + bb.max.x) / 2, 0, -0.013);
  const h27 = 0.165 + (bb.max.y - bb.min.y) - 0.002, x27 = (s) => s * (bb.max.x - bb.min.x) * 0.25; ge.translate(0, -bb.min.y, 0);
  const v27 = mesh(ge, mat(C.g, 0.35), 0, 0.165, 0); t.add(v27); const fil = mesh(new THREE.TorusGeometry(0.001, 0.001, 3, 4), M.navy); fil.visible = false;
  for (const s of [-1, 1]) t.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.05, 6), M.cr, s * 0.056, 0.15, 0));
  for (const s of [-1, 1]) { const fx = x27(s); t.add(mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.022, 5), M.navy, fx, h27 + 0.006, 0)); const f = new THREE.Group(); f.position.set(fx, h27 + 0.012, 0); t.add(f);
    const lg = new THREE.LatheGeometry([[0, 0], [0.0125, 0.012], [0.0135, 0.022], [0.007, 0.042], [0, 0.058]].map(([a, b]) => new THREE.Vector2(a, b)), 14); f.add(new THREE.Mesh(lg, new THREE.MeshBasicMaterial({ color: 0xffb13d, toneMapped: false }))); const inn = new THREE.Mesh(lg, new THREE.MeshBasicMaterial({ color: 0xfff1b8, toneMapped: false })); inn.scale.setScalar(0.55); inn.position.set(0, 0.004, 0.009); f.add(inn); llamas.push(f); }
  // EL REGALO (verde con cinta navy): el celular se recuesta en él
  const re = new THREE.Group(); re.position.set(CELP.x + 0.02, MESA.y, CELP.z - 0.24); re.rotation.y = 0.16;   // (r2) con -0,12 la cinta quedaba de canto y asomaba un hilo de 1 px a través del celular
   g.add(re); re.add(caja(0.3, 0.17, 0.2, M.gd, 0, 0.085, 0, 0.008)); re.add(caja(0.045, 0.176, 0.206, M.cr, 0, 0.086, 0, 0.003)); re.add(caja(0.306, 0.176, 0.045, M.cr, 0, 0.086, 0, 0.003)); for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.032, 0.011, 8, 18), M.cr, s * 0.033, 0.196, 0); l.scale.y = 0.72; l.rotation.z = s * 0.4; re.add(l); } re.add(mesh(new THREE.SphereGeometry(0.015, 10, 8), M.cr, 0, 0.188, 0));
  sombras(g); for (const f of llamas) f.traverse((o) => { o.castShadow = o.receiveShadow = false; });
}
fusionar(CASA, llamas);
// =====================================================================================================
// P3 · los tres pallets armados, quietos, con el cartel "SIN FACTURAR" en el del medio
// =====================================================================================================
const PAL = new THREE.Group(); PAL.position.set(1.0, 0, -8.6); scene.add(PAL);
{
  for (const [i, x] of [-1.42, 0, 1.42].entries()) { const g = new THREE.Group(); g.position.set(x, 0, i === 1 ? 0.22 : 0); g.rotation.y = [0.1, 0, -0.1][i]; PAL.add(g); cargarCapas(g, 3); g.add(crearPallet());
    for (let k = 0; k < 2; k++) for (let j = 0; j < 2; j++) { const c = crearCajaAceite(); c.position.set((j - 0.5) * 0.52, 0.15 + 0.3 + 0.62 + 0.15 + k * 0.3, 0.02); g.add(c); } }
  const t = lienzo(1200, 560, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c7655b"; x.lineWidth = 34; x.strokeRect(20, 20, w - 40, h - 40); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 200); x.fillText("SIN", w / 2, 172); ajustar(x, "FACTURAR", 900, 214, w - 130); x.fillText("FACTURAR", w / 2, 385); });
  const c = new THREE.Group(); c.position.set(0, 0.98, 0.76); c.rotation.set(-0.03, 0, -0.035); PAL.add(c); c.add(plano(1.12, 0.523, t, 0, 0, 0.012, false)); c.add(caja(1.14, 0.543, 0.02, M.navy3, 0, 0, 0, 0.008)); sombras(PAL);
}
// el atril del celular de Rubén (la llamada, en altavoz)
const ATRIL = new THREE.Group(); scene.add(ATRIL);
ATRIL.add(caja(0.2, 0.025, 0.16, M.navy3, 0, 0.0125, 0, 0.01)); { const e = caja(0.12, 0.26, 0.02, M.navy3, 0, 0.13, -0.045, 0.008); e.rotation.x = -0.22; ATRIL.add(e); } ATRIL.add(caja(0.17, 0.02, 0.05, M.g, 0, 0.035, 0.025, 0.008));
sombras(ATRIL);
