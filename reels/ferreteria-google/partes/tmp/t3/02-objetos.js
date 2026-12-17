// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- el cartel ABIERTO colgado en el portón (crema, letras navy, raya verde): Gustavo abre a las 7:30 hace once años ----
const abiertoT = lienzo(640, 240, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ABIERTO", 900, 150, w - 70); x.fillText("ABIERTO", w / 2, h / 2 - 12); x.fillStyle = "#5ce611"; x.fillRect(60, h - 44, w - 120, 18); });
const ABIERTO = new THREE.Group(); scene.add(ABIERTO);
{
  ABIERTO.add(caja(0.86, 0.34, 0.03, M.navy, 0, 0, -0.005, 0.02));
  ABIERTO.add(plano(0.8, 0.3, abiertoT, 0, 0, 0.012, true));
  for (const s of [-1, 1]) { const c = cil(0.005, 0.005, 0.42, M.metal, 6); c.position.set(s * 0.3, 0.37, 0); c.rotation.z = -s * 0.5; ABIERTO.add(c); }
  ABIERTO.position.set(2.0, 2.35, ZF + 0.12); sombras(ABIERTO);
}
// ---- la llave de paso de 3/4 (bronce, palanca navy) y el flexible trenzado (malla gris, tuercas de bronce) ----
function crearLlavePaso() {
  const g = new THREE.Group();
  const cu = cil(0.028, 0.028, 0.11, M.bronce, 16); cu.rotation.z = Math.PI / 2; g.add(cu);
  const bo = mesh(new THREE.SphereGeometry(0.036, 16, 12), M.bronce); g.add(bo);
  for (const s of [-1, 1]) { const h = cil(0.032, 0.032, 0.028, M.bronce, 6); h.rotation.z = Math.PI / 2; h.position.x = s * 0.062; g.add(h); }
  const vas = cil(0.01, 0.01, 0.04, M.bronce, 8); vas.position.y = 0.05; g.add(vas);
  g.add(caja(0.11, 0.014, 0.026, M.navy3, 0.035, 0.074, 0, 0.006));
  return sombras(g);
}
function crearFlexible(pts, r = 0.011) {
  const g = new THREE.Group(), cu = new THREE.CatmullRomCurve3(pts);
  g.add(mesh(new THREE.TubeGeometry(cu, 28, r, 8), M.gris));
  for (let k = 1; k < 10; k++) { const p = cu.getPoint(k / 10), a = mesh(new THREE.TorusGeometry(r * 1.05, r * 0.22, 5, 10), M.metal, p.x, p.y, p.z); a.lookAt(p.clone().add(cu.getTangent(k / 10))); g.add(a); }
  for (const u of [0, 1]) { const p = cu.getPoint(u), tu = mesh(new THREE.CylinderGeometry(r * 1.6, r * 1.6, 0.024, 6), M.bronce, p.x, p.y, p.z); tu.quaternion.setFromUnitVectors(V3(0, 1, 0), cu.getTangent(u)); g.add(tu); }
  g.userData.curva = cu;
  return sombras(g);
}
// ---- las bolsas: la de "la otra" (rojo apagado lisa, sin nombre) y la de MATERIALES GUSTAVO (navy con el nombre crema).
// Misma forma y tamaño: el callback se lee. Asoman la llave de paso y los flexibles (y en la navy, el teflón). ----
const bolsaGT = lienzo(560, 640, (x, w, h) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle";
  ajustar(x, "MATERIALES", 900, 104, w - 60); x.fillText("MATERIALES", w / 2, h * 0.44);
  ajustar(x, "GUSTAVO", 900, 132, w - 60); x.fillText("GUSTAVO", w / 2, h * 0.62);
  x.fillStyle = "#5ce611"; x.fillRect(70, h * 0.74, w - 140, 18);
});
function crearBolsaF(color, tex) {
  const g = new THREE.Group(), W = 0.3, H = 0.36, D = 0.17, m = mat(color, 0.85), m2 = mat(new THREE.Color(color).multiplyScalar(0.82).getHex(), 0.85);
  g.add(caja(W, H, D, m, 0, H / 2, 0, 0.012));
  for (const s of [-1, 1]) g.add(caja(0.006, H - 0.04, D * 0.5, m2, s * (W / 2 + 0.001), H / 2, 0, 0.002));
  g.add(caja(W - 0.02, 0.006, D - 0.02, mat(0x3a2a24, 0.9), 0, H - 0.004, 0, 0.002));
  if (tex) for (const s of [-1, 1]) { const p = plano(W * 0.94, H * 0.9, tex, 0, H * 0.47, s * (D / 2 + 0.0015)); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
  // las manijas (cordón del mismo color, más oscuro), paradas
  for (const z of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 18, Math.PI), m2, 0, H, z * (D / 2 - 0.012)); g.add(a); }
  // lo que asoma: la llave de paso y dos flexibles
  const ll = crearLlavePaso(); ll.position.set(-0.06, H + 0.01, 0.0); ll.rotation.set(0.2, 0.4, 0.5); g.add(ll);
  for (const [x0, s] of [[0.05, 1], [0.09, -1]]) g.add(crearFlexible([V3(x0, H - 0.08, -0.02 * s), V3(x0 + 0.01, H + 0.08, 0.0), V3(x0 + 0.04 * s, H + 0.12, 0.02 * s), V3(x0 + 0.07 * s, H + 0.06, 0.04 * s)], 0.009));
  g.userData.manija = H + 0.06;
  return sombras(g);
}
const BOLSA_R = crearBolsaF(0xc7655b, null); scene.add(BOLSA_R);
const BOLSA_N = crearBolsaF(0x16243d, bolsaGT); scene.add(BOLSA_N);
{ const tf = new THREE.Group(); const c = cil(0.03, 0.03, 0.022, M.blanco, 24); c.position.y = 0.014; tf.add(c); for (const y of [0.002, 0.026]) { const t = cil(0.036, 0.036, 0.004, M.cr3, 24); t.position.y = y; tf.add(t); } tf.position.set(-0.02, 0.37, 0.05); tf.rotation.x = 1.2; BOLSA_N.add(sombras(tf)); }
// ---- la tablet en el atril (parte 2: Gustavo corrige la ficha; en el cierre, la página) y el celular de Rulo ----
const TW = 1000, TH = 1430;
const tabT = lienzo(TW, TH, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); });
const TABLET = crearTablet(tabT, 0.24, 0.343, 0.3); scene.add(TABLET);
const celRT = lienzo(300, 600, () => {});
const CELU_R = crearCelular(celRT, 0x1f3254, 0.08, 0.162); CELU_R.scale.setScalar(1.35); scene.add(CELU_R);
let claveCel3 = "";
function dibujarCel3(e) {
  if (claveCel3 === e) return; claveCel3 = e; const x = celRT.userData.x, w = 300, h = 600;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.textBaseline = "middle"; x.textAlign = "center";
  if (e === "llama") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(800, 34); x.fillText("Llamando…", w / 2, 150);
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 420, 60, 0, 7); x.fill();
  } else {
    const ok = e === "abierto";
    x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 4; x.beginPath(); x.roundRect(14, 24, w - 28, 56, 28); x.fill(); x.stroke();
    x.fillStyle = "#16243d"; x.fillRect(0, 100, w, 150);
    x.fillStyle = "#0b1220"; x.font = F(900, 30); x.fillText("Materiales Gustavo", w / 2, 290);
    x.fillStyle = ok ? "#5ce611" : "#c7655b"; x.beginPath(); x.roundRect(20, 330, w - 40, 110, 22); x.fill();
    x.fillStyle = ok ? "#0b1220" : "#ffffff"; x.font = F(900, 52); x.fillText(ok ? "Abierto" : "Cerrado", w / 2, 386);
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(20, 480, w - 40, 80, 40); x.fill();
  }
  celRT.needsUpdate = true;
}
dibujarCel3("cerrado");
// ---- el balde crema (el de Susana en el baño, el de Tito en la obra; uno dado vuelta: el banquito de Rulo) ----
M.balde = mat(0xe8e4d4, 0.55);
function crearBalde(boca = 0.2, fondo = 0.165, alto = 0.34, color = M.balde) {
  const g = new THREE.Group();
  const b = mesh(new THREE.CylinderGeometry(boca, fondo, alto, 26, 1, true), color, 0, alto / 2, 0); b.material = color.clone(); b.material.side = THREE.DoubleSide; g.add(b);
  const f = mesh(new THREE.CircleGeometry(fondo, 26), color, 0, 0.004, 0); f.rotation.x = -Math.PI / 2; g.add(f);
  const ar = mesh(new THREE.TorusGeometry(boca, 0.012, 6, 28), M.cr3, 0, alto, 0); ar.rotation.x = Math.PI / 2; g.add(ar);
  const asa = mesh(new THREE.TorusGeometry(boca * 0.98, 0.006, 5, 24, Math.PI), M.gris, 0, alto, 0); asa.rotation.y = Math.PI / 2; asa.rotation.z = 0.25; g.add(asa);
  g.userData.alto = alto;
  return sombras(g);
}
