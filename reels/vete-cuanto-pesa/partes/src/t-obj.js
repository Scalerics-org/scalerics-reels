// =====================================================================================================
// LOS OBJETOS: la balanza (LA protagonista) con su visor, las cajas, la planilla y la birome, la tablet
// =====================================================================================================
const PLAT = 0.076;   // el alto de la plataforma: arriba se paran los que se pesan
const COL = { x: -0.475, z: 0.24, y: 1.08 };   // la columna del visor
const VIST = lienzo(760, 330, () => {});
const BAL = new THREE.Group(); scene.add(BAL); const COLG = new THREE.Group(); BAL.add(COLG);
{
  BAL.add(caja(1.3, 0.062, 0.86, mat(0xb9bec4, 0.4, { metalness: 0.4 }), 0.1, 0.034, 0, 0.022)); BAL.add(caja(1.2, 0.014, 0.76, M.goma, 0.1, 0.069, 0, 0.006));
  for (let i = 0; i < 6; i++) BAL.add(caja(1.1, 0.004, 0.022, mat(0x3a3f4a, 0.9), 0.1, 0.0765, -0.28 + i * 0.112, 0.002));
  BAL.add(caja(0.3, 0.05, 0.3, M.navy, COL.x, 0.026, COL.z, 0.02)); COLG.add(caja(0.09, COL.y, 0.07, M.navy3, COL.x, COL.y / 2, COL.z, 0.02));
}
const VIS = new THREE.Group(); VIS.position.set(COL.x + 0.02, COL.y, COL.z + 0.06); VIS.rotation.set(-0.1, 0.06, 0); COLG.add(VIS);
VIS.scale.setScalar(0.96); VIS.add(caja(0.6, 0.285, 0.07, M.navy, 0, 0, 0, 0.035)); VIS.add(caja(0.6, 0.03, 0.074, M.g, 0, -0.122, 0, 0.012));
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.222), new THREE.MeshBasicMaterial({ map: VIST, toneMapped: false })); p.position.set(0, 0.014, 0.0362); VIS.add(p); }
sombras(BAL);
let visTxt = "";
function dibujarVis(num) {
  if (visTxt === num) return; visTxt = num; const x = VIST.userData.x, w = 760, h = 330; x.fillStyle = "#0c2412"; x.fillRect(0, 0, w, h); x.strokeStyle = "#1d4a22"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
  x.fillStyle = "#8dff4a"; x.textBaseline = "middle"; x.textAlign = "right"; x.font = F(800, 238); x.save(); x.translate(566, h / 2 + 14); x.scale(0.86, 1); x.fillText(num, 0, 0); x.restore(); x.font = F(800, 110); x.textAlign = "left"; x.fillText("kg", 586, h / 2 + 52); VIST.needsUpdate = true;
}
// ---- las cajas: crema con franja navy, silueta de perro y el rango. Sin marca. Abiertas: la solapa levantada y el sobre cerrado asomando ----
const CJ = { w: 0.345, h: 0.43, d: 0.15 };
const RANGO = [["hasta 10", 0.62], ["10 a 25", 0.82], ["25 a 40", 1.02]];
const perroSil = (x, cx, cy, k) => { x.save(); x.translate(cx, cy); x.scale(k, k); x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(-78, -40, 132, 58, 26); x.fill(); for (const a of [-70, -42, 22, 40]) { x.beginPath(); x.roundRect(a - 4, 0, 18, 70, 8); x.fill(); } x.beginPath(); x.ellipse(70, -58, 36, 30, 0, 0, 7); x.fill(); x.beginPath(); x.roundRect(80, -64, 44, 28, 13); x.fill(); x.beginPath(); x.moveTo(44, -70); x.lineTo(52, -108); x.lineTo(74, -80); x.closePath(); x.fill(); x.beginPath(); x.moveTo(36, -30); x.lineTo(54, -74); x.lineTo(80, -40); x.closePath(); x.fill(); x.lineWidth = 15; x.lineCap = "round"; x.strokeStyle = "#16243d"; x.beginPath(); x.moveTo(-72, -28); x.quadraticCurveTo(-104, -50, -98, -84); x.stroke(); x.restore(); };
const frenteT = [0, 1, 2].map((i) => lienzo(552, 688, (x, w, h) => {
  x.fillStyle = "#f3f0e2"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 14);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PERROS", 900, 116, w - 40); x.fillText("PERROS", w / 2, 82);
  perroSil(x, w / 2 - 8, 324, RANGO[i][1] * 1.2);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; ajustar(x, RANGO[i][0], 900, 152, w - 28); x.fillText(RANGO[i][0], w / 2, 506); x.font = F(900, 118); x.fillText("kg", w / 2, 620);
}));
const ladoM = mat(0xe6e2d0, 0.8), navM = mat(0x16243d, 0.75);
function crearCaja(i, abierta = false) {
  const g = new THREE.Group(), { w, h, d } = CJ;
  const fr = new THREE.MeshStandardMaterial({ map: frenteT[i], roughness: 0.75, emissive: 0xffffff, emissiveMap: frenteT[i], emissiveIntensity: 0.12 });
  g.add(caja(w, h, d, ladoM, 0, h / 2, 0, 0.008)); const f = mesh(new THREE.PlaneGeometry(w - 0.006, h - 0.006), fr, 0, h / 2, d / 2 + 0.0012); f.castShadow = false; g.add(f);
  for (const s of [-1, 1]) g.add(caja(0.003, 0.094, d - 0.004, navM, s * (w / 2 + 0.0004), h - 0.05, 0, 0.001));
  if (abierta) {
    g.add(caja(w - 0.03, 0.004, d - 0.03, M.navy, 0, h + 0.0006, 0, 0.001));                                    // la boca oscura
    const sol = new THREE.Group(); sol.position.set(0, h, -d / 2 + 0.004); sol.rotation.x = 0.5; g.add(sol); sol.add(caja(w - 0.004, d + 0.01, 0.007, ladoM, 0, (d + 0.01) / 2, 0, 0.003)); sol.add(caja(w - 0.05, 0.05, 0.007, ladoM, 0, d + 0.03, 0.008, 0.003));   // la solapa
    const so = new THREE.Group(); so.position.set(0.02, h - 0.02, 0.01); so.rotation.z = -0.13; g.add(so); so.add(caja(0.19, 0.22, 0.014, M.g, 0, 0.03, 0, 0.006)); so.add(caja(0.19, 0.024, 0.017, M.gd, 0, 0.126, 0, 0.004)); so.add(caja(0.11, 0.05, 0.0165, M.cr, 0, 0.066, 0, 0.004));   // el sobre, cerrado
  } else g.add(caja(w + 0.004, 0.012, d + 0.004, navM, 0, h + 0.001, 0, 0.004));
  sombras(g); scene.add(g); return g;
}
const CAJ = [0, 1, 2].map((i) => crearCaja(i));          // las tres del mostrador
const CAJV = crearCaja(1, true);                          // la que vuelve (cae en la pila)
const PILA = Array.from({ length: 5 }, () => crearCaja(1, true));   // las otras cinco
{ // tres acostadas abajo, dos arriba: ladrillos con la boca a un costado
  const L = [[-0.355, 0, 0.02, 1], [0.0, 0, -0.01, 1], [0.355, 0, 0.03, -1], [-0.185, 1, 0.0, 1], [0.185, 1, 0.02, -1]];
  L.forEach(([x, n, z, s], i) => { const p = PILA[i]; p.rotation.z = s * Math.PI / 2; p.rotation.y = 0; p.position.set(KB + x + s * CJ.h * 0.4, 0, 0.88 + z); p.scale.setScalar(0.8); });
  for (const o of PILA[1].children) if (o.isGroup) o.visible = false;   // la del medio tiene la boca contra la de al lado
}
// ---- la planilla (parte 1) y la birome; la tablet (parte 2) ----
const PLAN = new THREE.Group(); { PLAN.add(caja(0.27, 0.36, 0.014, M.navy2, 0, 0, 0, 0.01)); PLAN.add(caja(0.235, 0.3, 0.004, M.blanco, 0, -0.012, 0.009, 0.002)); PLAN.add(caja(0.11, 0.032, 0.02, M.metal, 0, 0.165, 0.008, 0.006)); for (let i = 0; i < 6; i++) PLAN.add(caja(0.18, 0.007, 0.002, M.edge, 0, 0.09 - i * 0.04, 0.0118, 0.001)); PLAN.add(caja(0.2, 0.05, 0.004, M.g, 0, 0.03, -0.0085, 0.002)); sombras(PLAN); scene.add(PLAN); }
const BIRO = new THREE.Group(); { BIRO.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.15, 12), M.g, 0, 0.03, 0)); BIRO.add(mesh(new THREE.ConeGeometry(0.011, 0.028, 12).rotateX(Math.PI), M.navy, 0, -0.058, 0)); sombras(BIRO); scene.add(BIRO); }
const pantT = lienzo(900, 1230, () => {});
const TABM = (() => { const g = new THREE.Group(); g.add(caja(0.29, 0.385, 0.018, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.268, 0.366), new THREE.MeshBasicMaterial({ map: pantT, toneMapped: false })); p.position.z = 0.0098; g.add(p); const hue = plano(0.17, 0.17, lienzo(128, 128, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2 + 4, 0.62); }), 0, 0, -0.0102); hue.rotation.y = Math.PI; g.add(hue); sombras(g); scene.add(g); return g; })();
const PIE = caja(0.16, 0.02, 0.14, M.navy, KB + 0.13, MOS.alto + 0.01, -0.12, 0.008); scene.add(PIE);   // el pie de la tablet del mostrador
// ---- las sombras de contacto (manchas suaves) ----
const manchaT = lienzo(128, 128, (x, w) => { x.clearRect(0, 0, w, w); const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, "rgba(3,6,14,0.95)"); g.addColorStop(0.55, "rgba(3,6,14,0.6)"); g.addColorStop(1, "rgba(3,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const mancha = (k = 0.85) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: manchaT, transparent: true, opacity: k, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 2; scene.add(m); return m; };
const SOMB = mancha(0.8);
