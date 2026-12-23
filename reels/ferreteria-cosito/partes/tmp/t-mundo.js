// =====================================================================================================
// MATERIALES GUSTAVO: la pared de gavetas de lado a lado (tres módulos de 8 x 6: 1-48 a la izquierda, 97-144 al centro, 49-96 a la
// derecha), el mostrador navy con tapa de madera, el exhibidor de la izquierda (de ahí cuelga el aro)
// =====================================================================================================
Object.assign(M, { blanco: mat(C.blanco, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), bronce: mat(0xc08b3c, 0.34, { metalness: 0.55 }), broncO: mat(0x8f6424, 0.45, { metalness: 0.5 }), pvc: mat(0xf4f2ea, 0.45), mueble: mat(0xd3d0c0, 0.8) });
const cil = (r1, r2_, h, m, seg = 20) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
const FERR = new THREE.Group(); scene.add(FERR);
const ZB = -1.75, CW = 0.27, CH = 0.26, GY1 = 2.24, GX0 = -1.08;       // la cara de las gavetas, el tamaño de cada una, el borde de arriba, el borde izquierdo del módulo del centro
const gav = (n) => { const m = n > 96 ? 0 : n > 48 ? 1 : -1, k = (n - 1) % 48; return V3(GX0 + m * 8 * CW + ((k % 8) + 0.5) * CW, GY1 - (Math.floor(k / 8) + 0.5) * CH, ZB); };
const G115 = gav(115);
function frenteGaveta(x, X, Y, w, h, txt) {
  x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(X + 7, Y + 7, w - 14, h - 14, 16); x.fill(); x.strokeStyle = "#a5a392"; x.lineWidth = 5; x.stroke();
  x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, h * 0.36); x.fillText(txt, X + w / 2, Y + h * 0.36);
}
const manija = (x, y, z) => { const g = caja(CW * 0.36, 0.026, 0.034, M.navy2, x, y - CH * 0.24, z + 0.017, 0.01); return g; };
{
  const g = new THREE.Group(); FERR.add(g);
  for (const m of [-1, 0, 1]) {
    const n0 = m === 0 ? 97 : m === -1 ? 1 : 49;
    const tx = lienzo(8 * 200, 6 * 192, (x, w, h) => { x.fillStyle = "#c9c6b5"; x.fillRect(0, 0, w, h); for (let k = 0; k < 48; k++) { const X = (k % 8) * 200, Y = Math.floor(k / 8) * 192; if (n0 + k === 115) { x.fillStyle = "#1a2234"; x.beginPath(); x.roundRect(X + 7, Y + 7, 186, 178, 14); x.fill(); } else frenteGaveta(x, X, Y, 200, 192, String(n0 + k)); } });
    g.add(plano(8 * CW, 6 * CH, tx, GX0 + m * 8 * CW + 4 * CW, GY1 - 3 * CH, ZB));
    for (let k = 0; k < 48; k++) if (n0 + k !== 115) { const p = gav(n0 + k); g.add(manija(p.x, p.y, p.z)); }
  }
  // abajo, los placares; arriba, la moldura y la pared con el nombre
  g.add(cajaS(24 * CW, GY1 - 6 * CH, 0.1, M.mueble, 0, (GY1 - 6 * CH) / 2, ZB - 0.02));
  for (let i = -5; i <= 5; i++) g.add(caja(0.56, 0.5, 0.03, M.cr, i * 0.6, 0.36, ZB + 0.035, 0.015));
  g.add(caja(24 * CW + 0.1, 0.07, 0.16, M.navy2, 0, GY1 + 0.045, ZB + 0.02, 0.012));
  g.add(cajaS(9, 1.6, 0.1, M.cr, 0, GY1 + 0.86, ZB - 0.04));
  // arriba de las gavetas, una hilera de cajas de cartón y latas (relleno sin texto)
  semilla = 77; for (let x = -3.2; x < 3.2;) { const w = 0.2 + az() * 0.22, h = 0.16 + az() * 0.2, k = Math.floor(az() * 4); g.add(caja(w, h, 0.22, [M.kraft, M.navy3, M.cr2, M.kraft][k], x + w / 2, GY1 + 0.08 + h / 2, ZB + 0.14, 0.012)); if (k !== 1) g.add(caja(w * 0.5, 0.05, 0.01, M.navy2, x + w / 2, GY1 + 0.08 + h * 0.55, ZB + 0.253, 0.004)); else g.add(caja(w * 0.5, 0.05, 0.01, M.g, x + w / 2, GY1 + 0.08 + h * 0.55, ZB + 0.253, 0.004)); x += w + 0.03 + az() * 0.06; }
  const piso = mesh(new THREE.PlaneGeometry(12, 12), M.hormigon, 0, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  fusionar(g);
}
// la gaveta 115: sale hacia afuera, llena de flotadores
const GAV = new THREE.Group(); FERR.add(GAV);
{
  const t = lienzo(400, 384, (x) => { x.fillStyle = "#c9c6b5"; x.fillRect(0, 0, 400, 384); x.save(); x.scale(2, 2); frenteGaveta(x, 0, 0, 200, 192, "115"); x.restore(); });
  const w = CW - 0.012, h = CH - 0.012, d = 0.36;
  GAV.add(caja(w, h, 0.02, M.cr, 0, 0, -0.006, 0.008)); GAV.add(plano(w - 0.004, h - 0.004, t, 0, 0, 0.0055)); GAV.add(manija(0, 0, 0));
  GAV.add(cajaS(w - 0.02, 0.012, d, M.mueble, 0, -h / 2 + 0.012, -d / 2)); for (const s of [-1, 1]) GAV.add(cajaS(0.01, h * 0.62, d, M.mueble, s * (w / 2 - 0.012), -h * 0.19, -d / 2));
  for (const [x, y, z, r] of [[-0.06, 0.105, -0.08, 0.058], [0.058, 0.115, -0.085, 0.058], [0, 0.125, -0.18, 0.058], [-0.065, 0.1, -0.27, 0.054], [0.06, 0.11, -0.27, 0.054]]) { GAV.add(mesh(new THREE.SphereGeometry(r, 22, 16), M.g, x, y, z)); }
  for (const [x, z, a] of [[-0.02, -0.12, 0.6], [0.03, -0.2, -0.5]]) { const v = cil(0.005, 0.005, 0.2, M.metal, 8); v.position.set(x, 0.12, z); v.rotation.set(Math.PI / 2 - 0.5, 0, a); GAV.add(v); }
  sombras(GAV);
}
const ponerGaveta = (u) => GAV.position.set(G115.x, G115.y, G115.z + 0.004 + 0.32 * u);
// el mostrador: frente navy, tapa de madera, zócalo verde
const MOS = { x0: -1.7, x1: 1.75, z: 0, P: 0.56, h: 0.98 };
{
  const L = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2, g = new THREE.Group(); FERR.add(g);
  g.add(caja(L, 0.06, MOS.P, M.madera, cx, MOS.h - 0.03, 0, 0.015)); g.add(caja(L - 0.08, MOS.h - 0.06, MOS.P - 0.1, M.navy2, cx, (MOS.h - 0.06) / 2, 0, 0.01));
  for (let i = 0; i < 6; i++) g.add(caja(0.5, 0.6, 0.02, M.navy3, MOS.x0 + 0.34 + i * 0.555, 0.5, MOS.P / 2 - 0.045, 0.015));
  g.add(caja(L - 0.06, 0.06, 0.02, M.g, cx, 0.86, MOS.P / 2 - 0.043, 0.008));
  fusionar(g);
}
// el exhibidor (pared de la izquierda, x = EX): panel crema perforado con ganchos; cuelgan pinceles, cintas, mangueras y el aro
const EX = -1.98, ARO_C = V3(EX + 0.12, 1.72, -0.78);
{
  const g = new THREE.Group(); FERR.add(g);
  const pt = lienzo(512, 512, (x) => { x.fillStyle = "#fbf9f0"; x.fillRect(0, 0, 512, 512); x.fillStyle = "#cfccbb"; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.beginPath(); x.arc(32 + i * 64, 32 + j * 64, 7, 0, 7); x.fill(); } }); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(5, 3);
  const p = mesh(new THREE.PlaneGeometry(5, 3.3), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.85, emissive: 0xffffff, emissiveMap: pt, emissiveIntensity: 0.16 }), EX, 1.6, 0.7); p.rotation.y = Math.PI / 2; g.add(p);
  g.add(caja(0.06, 0.09, 5, M.navy2, EX + 0.02, 0.62, 0.7, 0.01));
  const gancho = (y, z) => { const c = cil(0.008, 0.008, 0.16, M.metal, 8); c.rotation.z = Math.PI / 2; c.position.set(EX + 0.08, y, z); g.add(c); };
  gancho(ARO_C.y + 0.165, ARO_C.z);
  for (let i = 0; i < 4; i++) { const z = 0.05 + i * 0.3; gancho(2.2, z); g.add(caja(0.03, 0.2, 0.05, M.madera, EX + 0.09, 2.08, z, 0.01)); g.add(caja(0.04, 0.12, 0.13, [M.g, M.navy3, M.cr, M.navy3][i], EX + 0.09, 1.93, z, 0.012)); }
  for (let i = 0; i < 3; i++) { const z = 0.1 + i * 0.42; gancho(1.6, z); const r = mesh(new THREE.TorusGeometry(0.13, 0.035, 10, 30), [M.navy3, M.gd, M.navy3][i], EX + 0.09, 1.47, z); r.rotation.y = Math.PI / 2; g.add(r); }
  for (let i = 0; i < 5; i++) { const z = -0.05 + i * 0.27; g.add(caja(0.08, 0.2, 0.18, i % 2 ? M.cr : M.navy3, EX + 0.08, 0.98, z, 0.015)); }
  const costado = mesh(new THREE.PlaneGeometry(8, 3.6), M.cr, 3.2, 1.8, 0.7); costado.rotation.y = -Math.PI / 2; g.add(costado);
  fusionar(g);
}
// ---- EL ARO: flotador de pileta de 70 cm, ocho gajos verde y crema, la válvula. Origen en el centro, plano xy ----
const aroT = lienzo(1024, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#f7f5ec" : "#5ce611"; x.fillRect(i * 128, 0, 128, h); } });
const ARO_R = 0.255, ARO_r = 0.095;
const ARO = new THREE.Group(); scene.add(ARO);
{
  ARO.add(mesh(new THREE.TorusGeometry(ARO_R, ARO_r, 28, 96), new THREE.MeshPhysicalMaterial({ map: aroT, roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.2 })));
  const co = mesh(new THREE.TorusGeometry(ARO_R + ARO_r - 0.002, 0.005, 6, 80), mat(0xdcd9ca, 0.4)); ARO.add(co);
  const v = cil(0.014, 0.018, 0.035, M.blanco, 14); v.rotation.x = Math.PI / 2; v.position.set(ARO_R * 0.72, ARO_R * 0.72, ARO_r + 0.012); ARO.add(v); const ta = cil(0.02, 0.02, 0.01, M.blanco, 14); ta.rotation.x = Math.PI / 2; ta.position.set(ARO_R * 0.72, ARO_R * 0.72, ARO_r + 0.034); ARO.add(ta);
  sombras(ARO);
}
// ---- EL FLOTADOR DE CISTERNA: cuerpo de bronce con rosca y tuerca, la varilla y la bocha verde. Eje +y (la bocha arriba); largo 0,5 ----
function crearFlotador() {
  const g = new THREE.Group();
  const cu = cil(0.034, 0.034, 0.12, M.bronce, 24); cu.rotation.z = Math.PI / 2; cu.position.set(-0.01, 0.035, 0); g.add(cu);
  for (let i = 0; i < 6; i++) { const a = mesh(new THREE.TorusGeometry(0.0345, 0.0042, 8, 28), M.broncO, -0.075 - i * 0.011, 0.035, 0); a.rotation.y = Math.PI / 2; g.add(a); }
  const ro = cil(0.031, 0.031, 0.075, M.bronce, 22); ro.rotation.z = Math.PI / 2; ro.position.set(-0.1, 0.035, 0); g.add(ro);
  const tu = cil(0.054, 0.054, 0.026, M.bronce, 6); tu.rotation.z = Math.PI / 2; tu.position.set(-0.052, 0.035, 0); g.add(tu);
  const sa = cil(0.022, 0.022, 0.07, M.bronce, 18); sa.position.set(0.03, -0.01, 0); g.add(sa);
  g.add(caja(0.03, 0.05, 0.03, M.bronce, 0.03, 0.085, 0, 0.006)); { const ej = cil(0.007, 0.007, 0.05, M.metal, 10); ej.rotation.x = Math.PI / 2; ej.position.set(0.03, 0.09, 0); g.add(ej); }
  const va = cil(0.0085, 0.0085, 0.27, M.metal, 12); va.position.set(0.03, 0.23, 0); g.add(va);
  const bo = mesh(new THREE.SphereGeometry(0.088, 36, 26), new THREE.MeshPhysicalMaterial({ color: C.g, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.3 }), 0.03, 0.43, 0); g.add(bo);
  const cos = mesh(new THREE.TorusGeometry(0.0885, 0.004, 8, 40), M.gd, 0.03, 0.43, 0); cos.rotation.x = Math.PI / 2; g.add(cos); const cu2 = cil(0.02, 0.014, 0.025, M.gd, 14); cu2.position.set(0.03, 0.345, 0); g.add(cu2);
  return sombras(g);
}
const FLOT = crearFlotador(); scene.add(FLOT);
// ---- las otras piezas (para las fotos del buscador) ----
function crearCartucho() {
  const g = new THREE.Group(), base = M.navy3, goma = M.goma;
  const b0 = cil(0.0175, 0.0175, 0.012, base, 24); b0.position.y = 0.006; g.add(b0); for (const s of [-1, 1]) g.add(caja(0.006, 0.008, 0.01, base, s * 0.009, -0.003, 0, 0.002));
  const cu = cil(0.0175, 0.0175, 0.045, mat(0xe9e6dc, 0.5), 28); cu.position.y = 0.0345; g.add(cu);
  for (const y of [0.02, 0.05]) { const a = mesh(new THREE.TorusGeometry(0.0178, 0.0022, 6, 28), goma, 0, y, 0); a.rotation.x = Math.PI / 2; g.add(a); }
  const co = cil(0.012, 0.014, 0.01, M.bronce, 20); co.position.y = 0.062; g.add(co); const va = cil(0.0062, 0.0062, 0.024, M.bronce, 12); va.position.y = 0.079; g.add(va);
  return sombras(g);
}
function crearSifon() {
  const g = new THREE.Group(), m = mat(0xf4f2ea, 0.4), an = M.navy3;
  const t1 = cil(0.016, 0.016, 0.09, m, 18); t1.position.set(-0.04, 0.065, 0); g.add(t1); const cu = mesh(new THREE.TorusGeometry(0.04, 0.016, 14, 28, Math.PI), m, 0, 0.02, 0); cu.rotation.z = Math.PI; g.add(cu);
  const t2 = cil(0.016, 0.016, 0.05, m, 18); t2.position.set(0.04, 0.045, 0); g.add(t2); const cu2 = mesh(new THREE.TorusGeometry(0.03, 0.016, 14, 22, Math.PI / 2), m, 0.07, 0.07, 0); cu2.rotation.z = Math.PI / 2; g.add(cu2); const sal = cil(0.016, 0.016, 0.05, m, 18); sal.rotation.z = Math.PI / 2; sal.position.set(0.095, 0.1, 0); g.add(sal);
  for (const [x, y] of [[-0.04, 0.105], [-0.04, 0.03], [0.04, 0.03]]) { const r = cil(0.023, 0.023, 0.016, an, 16); r.position.set(x, y, 0); g.add(r); }
  return sombras(g);
}
// ---- el mate y el termo de Gustavo, la tablet en el atril, el tubo del teléfono de Nahuel ----
const MATE = crearMate(); scene.add(MATE); const TERMO = crearTermo(); TERMO.position.set(-1.5, MOS.h, -0.1); FERR.add(TERMO);
const TUBO = new THREE.Group(); scene.add(TUBO);
{ const m = mat(C.navy2, 0.4); TUBO.add(caja(0.045, 0.21, 0.04, m, 0, 0, -0.02, 0.018)); for (const s of [-1, 1]) TUBO.add(caja(0.065, 0.06, 0.06, m, 0, s * 0.1, 0.012, 0.024)); }
// ---- la libreta de Nahuel (P4, cenital sobre el mostrador) ----
const LIB_R = ["El cosito del coso", "El caño que hace así", "Eso que gotea", "6 de las que doblan", "La que mezcla"];
const libT = lienzo(1000, 1240, () => {});
let libN = -1;
function dibujarLibreta(n) {
  if (n === libN) return; libN = n; const { x } = libT.userData; x.fillStyle = "#fbf8ea"; x.fillRect(0, 0, 1000, 1240);
  x.strokeStyle = "#bcd0dc"; x.lineWidth = 4; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(0, 300 + i * 158); x.lineTo(1000, 300 + i * 158); x.stroke(); }
  x.strokeStyle = "#d99a92"; x.lineWidth = 5; x.beginPath(); x.moveTo(92, 0); x.lineTo(92, 1240); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "alphabetic"; x.font = CAV(98); x.fillText("Para preguntarle a Gustavo", 112, 150, 860); x.lineWidth = 6; x.strokeStyle = "#0b1220"; x.beginPath(); x.moveTo(112, 176); x.lineTo(930, 170); x.stroke();
  x.fillStyle = "#1f3254"; x.font = CAV(118);
  LIB_R.slice(0, n).forEach((l, i) => { const y = 440 - 6 + i * 158; x.fillText(l, 118, y, i === 1 ? 700 : 840); if (i === 1) { x.strokeStyle = "#1f3254"; x.lineWidth = 15; x.lineCap = "round"; x.beginPath(); x.moveTo(852, y - 104); x.lineTo(852, y - 30); x.arc(882, y - 30, 30, Math.PI, 0, true); x.lineTo(912, y - 62); x.arc(938, y - 62, 26, Math.PI, -Math.PI / 2); x.lineTo(962, y - 88); x.stroke(); } });
  libT.needsUpdate = true;
}
const LIBRETA = new THREE.Group(); scene.add(LIBRETA);
{ LIBRETA.add(caja(0.44, 0.014, 0.545, M.navy3, 0, 0.004, 0, 0.012)); const p = mesh(new THREE.PlaneGeometry(0.42, 0.5208), new THREE.MeshStandardMaterial({ map: libT, roughness: 0.85 }), 0, 0.0125, 0.004); p.rotation.x = -Math.PI / 2; LIBRETA.add(p);
  for (let i = 0; i < 11; i++) { const a = mesh(new THREE.TorusGeometry(0.013, 0.0028, 6, 16), M.metal, -0.19 + i * 0.038, 0.012, -0.262); a.rotation.y = Math.PI / 2; LIBRETA.add(a); }
  const l = new THREE.Group(); l.position.set(0.275, 0.012, 0.1); l.rotation.set(0, 0.16, 0); const c = cil(0.009, 0.009, 0.26, M.g, 10); c.rotation.x = Math.PI / 2; l.add(c); const pu = mesh(new THREE.ConeGeometry(0.009, 0.03, 10), M.navy, 0, 0, -0.145); pu.rotation.x = -Math.PI / 2; l.add(pu); LIBRETA.add(l); }
// =====================================================================================================
// EL CONSULTORIO (x = CX): azulejos blancos y crema, un sillón, la bandeja, la pileta de pared con la canilla que gotea
// =====================================================================================================
const CX = 40, CONS = new THREE.Group(); CONS.position.x = CX; scene.add(CONS);
const G_S = 0.98, REC = 0.62;         // hacia dónde mira el sillón y cuánto se recuesta el respaldo
const SILL = new THREE.Group(); SILL.position.set(-0.05, 0, 0); SILL.rotation.y = G_S; CONS.add(SILL);
const BAND = new THREE.Group(); CONS.add(BAND);
const CANI = new THREE.Group(); CONS.add(CANI);
const LAMP = new THREE.Group(); CONS.add(LAMP);
{
  const at = lienzo(512, 512, (x) => { x.fillStyle = "#cfccbc"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? "#fbfaf5" : "#efeee5"; x.beginPath(); x.roundRect(i * 128 + 3, j * 128 + 3, 122, 122, 8); x.fill(); } }); at.wrapS = at.wrapT = THREE.RepeatWrapping;
  const pared = (w, h) => { const t = at.clone(); t.needsUpdate = true; t.repeat.set(w / 0.88, h / 0.88); return mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 })); };
  const f = pared(7, 3.4); f.position.set(0, 1.7, -1.55); CONS.add(f);
  CONS.add(caja(7, 0.08, 0.04, M.navy2, 0, 1.0, -1.53, 0.01)); CONS.add(caja(7, 0.03, 0.04, M.g, 0, 0.93, -1.53, 0.008));
  const p = mesh(new THREE.PlaneGeometry(8, 8), M.hormigon, 0, 0, 2); p.rotation.x = -Math.PI / 2; CONS.add(p);
  // un mueble bajo con frascos y un cuadro del diente
  CONS.add(caja(1.2, 0.8, 0.4, M.navy3, -1.35, 0.4, -1.32, 0.02)); CONS.add(caja(1.26, 0.05, 0.46, M.blanco, -1.35, 0.825, -1.32, 0.015));
  for (let i = 0; i < 3; i++) { CONS.add(caja(0.34, 0.6, 0.02, M.edge, -1.74 + i * 0.39, 0.42, -1.11, 0.01)); }
  for (const [x, h, m] of [[-1.7, 0.2, M.g], [-1.52, 0.15, M.cr], [-1.36, 0.24, M.navy2]]) { const c = cil(0.055, 0.055, h, m, 20); c.position.set(x, 0.85 + h / 2, -1.3); CONS.add(c); }
  const dT = lienzo(400, 500, (x) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, 400, 500); x.fillStyle = "#ffffff"; x.beginPath(); x.moveTo(200, 150); x.bezierCurveTo(120, 90, 60, 150, 84, 250); x.bezierCurveTo(100, 330, 120, 410, 150, 410); x.bezierCurveTo(180, 410, 170, 310, 200, 310); x.bezierCurveTo(230, 310, 220, 410, 250, 410); x.bezierCurveTo(280, 410, 300, 330, 316, 250); x.bezierCurveTo(340, 150, 280, 90, 200, 150); x.fill(); x.fillStyle = "#5ce611"; x.fillRect(0, 470, 400, 30); });
  CONS.add(caja(0.56, 0.7, 0.03, M.navy, -0.95, 1.95, -1.53, 0.01)); CONS.add(plano(0.52, 0.65, dT, -0.95, 1.95, -1.512));
  // el sillón (mira a +z local)
  const casco = mat(0xf6f5ee, 0.35), tap = mat(C.edge, 0.7);
  { const b = cil(0.34, 0.4, 0.05, M.navy2, 32); b.position.y = 0.025; SILL.add(b); const c = cil(0.1, 0.13, 0.4, casco, 22); c.position.y = 0.25; SILL.add(c); }
  SILL.add(caja(0.62, 0.1, 0.62, casco, 0, 0.46, 0.05, 0.04)); SILL.add(caja(0.56, 0.08, 0.6, tap, 0, 0.53, 0.05, 0.035));
  const resp = new THREE.Group(); resp.position.set(0, 0.57, -0.16); resp.rotation.x = -REC; SILL.add(resp);
  resp.add(caja(0.58, 0.72, 0.09, casco, 0, 0.36, -0.16, 0.05)); resp.add(caja(0.52, 0.66, 0.08, tap, 0, 0.36, -0.115, 0.04)); resp.add(caja(0.34, 0.26, 0.09, tap, 0, 0.86, -0.27, 0.045)); resp.add(caja(0.08, 0.2, 0.04, casco, 0, 0.72, -0.24, 0.015));
  const ap = new THREE.Group(); ap.position.set(0, 0.5, 0.34); ap.rotation.x = 0.42; SILL.add(ap); ap.add(caja(0.56, 0.08, 0.6, casco, 0, -0.03, 0.27, 0.04)); ap.add(caja(0.5, 0.07, 0.56, tap, 0, 0.03, 0.27, 0.035));
  for (const s of [-1, 1]) { SILL.add(caja(0.09, 0.05, 0.42, casco, s * 0.36, 0.76, 0.02, 0.022)); SILL.add(caja(0.05, 0.24, 0.06, casco, s * 0.36, 0.63, 0.1, 0.015)); }
  // la bandeja con el instrumental
  BAND.add(caja(0.46, 0.028, 0.3, M.blanco, 0, 0, 0, 0.012)); for (const s of [-1, 1]) BAND.add(caja(0.46, 0.022, 0.012, casco, 0, 0.018, s * 0.145, 0.004));
  { const c = cil(0.022, 0.022, 0.9, casco, 14); c.position.set(0, -0.46, 0); BAND.add(c); const b = cil(0.16, 0.18, 0.03, M.navy2, 24); b.position.set(0, -0.92, 0); BAND.add(b); }
  for (const [x, r] of [[0.1, 0.1], [0.15, -0.05], [0.195, 0.05]]) { const c = cil(0.0055, 0.0055, 0.2, M.metal, 8); c.rotation.set(Math.PI / 2, 0, 0); c.rotation.z = r; c.position.set(x, 0.024, 0); BAND.add(c); } { const e = cil(0.02, 0.02, 0.006, M.metal, 18); e.position.set(0.1, 0.024, -0.105); BAND.add(e); }
  // la pileta y la canilla (origen en la boca del pico)
  CANI.add(caja(0.62, 0.07, 0.42, M.blanco, 0, -0.36, -0.06, 0.03)); CANI.add(caja(0.56, 0.2, 0.36, casco, 0, -0.47, -0.06, 0.06)); { const h = mesh(new THREE.SphereGeometry(1, 28, 12, 0, 7, 0, 1.35), mat(0xd6dcdf, 0.3), 0, -0.322, 0.0); h.scale.set(0.2, 0.012, 0.13); CANI.add(h); const de = cil(0.02, 0.02, 0.006, M.metal, 16); de.position.set(0, -0.305, 0); CANI.add(de); }
  { const cur = new THREE.CatmullRomCurve3([V3(0, -0.32, -0.21), V3(0, -0.08, -0.21), V3(0, 0.09, -0.19), V3(0, 0.15, -0.1), V3(0, 0.1, -0.015), V3(0, 0.0, 0)]); CANI.add(mesh(new THREE.TubeGeometry(cur, 40, 0.024, 14), M.metal)); const b = cil(0.05, 0.056, 0.05, M.metal, 22); b.position.set(0, -0.31, -0.21); CANI.add(b); const bo = cil(0.029, 0.029, 0.03, M.metal, 18); bo.position.set(0, 0.005, 0); CANI.add(bo); const m = caja(0.17, 0.024, 0.034, M.metal, 0.1, -0.12, -0.21, 0.01); m.rotation.z = 0.35; CANI.add(m); }
  CANI.add(caja(0.2, 0.62, 0.2, casco, 0, -0.86, -0.1, 0.05));
  // la lámpara
  LAMP.add(caja(0.05, 0.05, 1.1, casco, 0, 0.12, -0.55, 0.02)); LAMP.add(cil(0.2, 0.17, 0.09, casco, 30)); { const j = cil(0.035, 0.035, 0.14, casco, 14); j.position.set(0, 0.08, 0); LAMP.add(j); } const fo = cil(0.165, 0.165, 0.02, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3cf, emissiveIntensity: 0.9 }), 30); fo.position.y = -0.045; LAMP.add(fo);
  sombras(CONS); f.castShadow = p.castShadow = false;
}
const GOTA_M = new THREE.MeshPhysicalMaterial({ color: 0xbfe3ef, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.92 });
const geoGota = (() => { const g = new THREE.SphereGeometry(1, 16, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0) { const k = 1 - 0.75 * y * y; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, y * 1.5); } } g.computeVertexNormals(); return g; })();
const GOTA = mesh(geoGota, GOTA_M); GOTA.scale.setScalar(0.017); CANI.add(GOTA);
// el celular de Gustavo
const celT = lienzo(720, 1440, () => {});
const CEL = crearCelular(celT, C.navy2, 0.09, 0.18); CEL.scale.setScalar(1.35); scene.add(CEL);
const MESA_P4 = mesh(new THREE.PlaneGeometry(3, 3), M.madera, -0.2, MOS.h - 0.002, 0); MESA_P4.rotation.x = -Math.PI / 2; scene.add(MESA_P4);
