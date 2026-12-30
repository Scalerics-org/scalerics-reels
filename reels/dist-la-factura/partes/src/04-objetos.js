const basicaE = (tex, k = 0.22) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: k });
// =====================================================================================================
// EL FONDO DE RUBÉN: tres pallets de cajas (x = 0) y, en la parte 2, la pila de cajas donde apoya el celular en altavoz
// =====================================================================================================
const PALS = new THREE.Group(); scene.add(PALS);
{
  semilla = 91; const L = [], maderas = new THREE.Group();
  for (const [x, z, n, g] of [[-1.35, -4.3, 7, 0.03], [0.05, -4.7, 6, -0.02], [1.4, -4.2, 8, -0.04]]) { L.push(...capasDe(x, z, n, g)); const p = crearPallet(); p.scale.set(0.9, 1, 0.92); p.position.set(x, 0, z); p.rotation.y = g; maderas.add(p); }
  sombras(maderas); fusionar(maderas); PALS.add(maderas, cajasInst(L));
}
const PILA = new THREE.Group(); scene.add(PILA);
{ const L = [], d = { x: 0.5, y: 0.3, z: 0.42 }; for (let k = 0; k < 4; k++) L.push([0.01 * (k % 2 ? 1 : -1), d.y * (k + 0.5), 0, 0.04 * (k % 2 ? 1 : -1)]); PILA.add(cajasInst(L, d)); }
// =====================================================================================================
// LA FACTURA: el mismo papel en todos los tamaños. Las tres hojas de la puerta, la lona de Héctor y (del revés) la de la yerba
// =====================================================================================================
const PAPEL = "#fbf7ea", TINTA = "#0b1220";
const hojaT = (W, H, det) => lienzo(W, H, (x, w, h) => {   // las hojas de la puerta: FACTURA y renglones grises
  x.fillStyle = PAPEL; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = w * 0.022; x.strokeRect(w * 0.025, w * 0.025, w * 0.95, h - w * 0.05);
  x.fillStyle = TINTA; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "FACTURA", 900, h, w * 0.87); x.fillText("FACTURA", w / 2, h * 0.33);
  x.fillStyle = "#8d96a5"; for (let i = 0; i < det; i++) x.fillRect(w * 0.09, h * (0.58 + i * 0.12), w * [0.5, 0.36, 0.44][i], h * 0.05); x.fillStyle = "#16243d"; x.fillRect(w * 0.66, h * 0.72, w * 0.25, h * 0.11);
});
const HOJAS = new THREE.Group(); CAL.add(HOJAS);
const HOJ = [[0.4, 0.3, 0.29, 2.2, 0.05, 700, 2], [0.64, 0.45, 0.215, 1.8, -0.045, 900, 2], [0.96, 0.66, 0.265, 1.22, 0.025, 1200, 3]];   // ancho, alto, x, y (sobre la vereda), torcida
for (const [w, h, x, y, r, px, det] of HOJ) {
  const g = new THREE.Group(), t = hojaT(px, Math.round((px * h) / w), det), p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basicaE(t, 0.3)); p.receiveShadow = true; g.add(p); g.add(cajaS(w, h, 0.004, M.cr, 0, 0, -0.004));
  const cm = new THREE.MeshStandardMaterial({ color: 0xd9c98f, roughness: 0.6 }); for (const s of [-1, 1]) { const c = cajaS(0.11, 0.035, 0.003, cm, s * (w / 2 - 0.025), h / 2 - 0.02, 0.003); c.rotation.z = -s * 0.75; g.add(c); }
  g.position.set(x, VER + y - 0.14, FZ + 0.052); g.rotation.z = r; HOJAS.add(g);
}
// el cartelito de la puerta en la parte 2 (la puerta quedó limpia)
const ABIERTO = plano(0.62, 0.27, lienzo(800, 350, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 16; x.strokeRect(20, 20, w - 40, h - 40); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ABIERTO", 900, 190, w - 110); x.fillText("ABIERTO", w / 2, h * 0.53); }), 0.42, VER + 1.62, FZ + 0.03); CAL.add(ABIERTO);
// ---- la lona: cuelga del borde del techo, por delante del toldo; se desenrolla de arriba hacia abajo con el rollo en la punta ----
const LW = 3.0, LH = 3.95, LY = VER + 4.62, LZ = FZ + 1.42, LSEG = 40;
const lonaT = (L) => lienzo(1500, Math.round((1500 * LH) / LW), (x, w, h) => {
  x.fillStyle = PAPEL; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 26; x.strokeRect(40, 40, w - 80, h - 80); x.fillStyle = TINTA; x.textAlign = "center"; x.textBaseline = "middle";
  for (const [s, y, px, an, peso = 900, c = TINTA] of L) { x.fillStyle = c; ajustar(x, s, peso, px, an); x.fillText(s, w / 2, y * h); }
  x.fillStyle = "#16243d"; x.fillRect(150, h * 0.228, w - 300, 14);
});
const LONA_T = { h: lonaT([["FACTURA", 0.135, 400, 1290], ["SÚPER HÉCTOR", 0.295, 200, 1130], ["120 cajas", 0.39, 150, 900, 800, "#16243d"], ["$ 144.000", 0.505, 260, 1140]]), y: lonaT([["FACTURA", 0.135, 400, 1290], ["1 yerba", 0.315, 230, 1000, 800, "#16243d"], ["$ 260", 0.475, 380, 1000]]) };
LONA_T.b = lonaT([]);   // (r1) P5: arriba asomaba "$ 144.000" cortado; el rótulo ya lo dice
if (LIMPIO) LONA_T.p = lonaT([["FACTURA", 0.135, 400, 1290], ["$ 144.000", 0.315, 300, 1200]]);   // la de la portada: sin renglones chicos
const LONA = new THREE.Group(); CAL.add(LONA);
const lonaG = new THREE.PlaneGeometry(LW, 1, 12, LSEG), lonaM = new THREE.MeshStandardMaterial({ map: LONA_T.h, roughness: 0.85, emissive: 0xffffff, emissiveMap: LONA_T.h, emissiveIntensity: 0.26, side: THREE.DoubleSide });
const lonaP = new THREE.Mesh(lonaG, lonaM); lonaP.castShadow = lonaP.receiveShadow = true; lonaP.frustumCulled = false; LONA.add(lonaP);
const FONDO_C = cajaS(LW - 0.1, LH - 0.4, 0.02, mat(0xfbf7ea, 0.85, { emissive: 0xfbf7ea, emissiveIntensity: 0.26 }), 0, LY - LH / 2, LZ - 0.02); FONDO_C.castShadow = false; LONA.add(FONDO_C);   // (r1) el cierre: atrás de la lona, papel liso (parpadeaba una raya de 1 px)
const rolloM = mat(0xe3dcc6, 0.8), LROLLO = mesh(new THREE.CylinderGeometry(1, 1, LW + 0.02, 28).rotateZ(Math.PI / 2), rolloM); LONA.add(LROLLO);
const LCANO = mesh(new THREE.CylinderGeometry(0.04, 0.04, LW + 0.22, 16).rotateZ(Math.PI / 2), M.navy); LONA.add(LCANO);
{ const v = mesh(new THREE.CylinderGeometry(0.045, 0.045, LW + 0.3, 16).rotateZ(Math.PI / 2), M.navy, 0, LY + 0.03, LZ); LONA.add(v); for (const s of [-1, 1]) { LONA.add(caja(0.09, 0.09, Math.abs(LZ - FZ) + 0.1, M.navy, s * (LW / 2 + 0.08), LY + 0.05, (LZ + FZ) / 2 - 0.02, 0.01)); } }
// u = cuánto se desenrolló (0..1); onda = amplitud de la sacudida; bulto = [x, y, fuerza] (un golpecito desde atrás)
function ponerLona(cual, u, t, onda = 0, bulto = null) {
  LONA.visible = true; lonaM.map = lonaM.emissiveMap = LONA_T[cual]; const h = Math.max(0.02, u * LH), P = lonaG.attributes.position, U = lonaG.attributes.uv, nx = 13;
  let zf = 0; for (let j = 0; j <= LSEG; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, v = j / LSEG, y = v * h, x = (i / 12 - 0.5) * LW; let z = v * (0.012 * Math.sin(t * 1.7 + y * 2.2 + x) + onda * Math.sin(y * 3.2 - t * 13 + x * 0.6));
    if (bulto) z += bulto[2] * Math.exp(-((x - bulto[0]) ** 2 + (LY - y - bulto[1]) ** 2) / 0.02);
    P.setXYZ(k, x, LY - y, LZ + 0.05 + z); U.setXY(k, i / 12, 1 - (v * h) / LH); if (j === LSEG && i === 6) zf = z;
  }
  P.needsUpdate = U.needsUpdate = true; lonaG.computeVertexNormals();
  const r = u >= 1 ? 0 : 0.05 + 0.15 * Math.sqrt(1 - u); LROLLO.visible = r > 0; LCANO.visible = u >= 0.995; if (r > 0) { LROLLO.scale.set(1, r, r); LROLLO.position.set(0, LY - h - (u > 0.02 ? 0 : r * 0.6), LZ + 0.05 + zf - (u > 0.02 ? r * 0.4 : -0.02)); LROLLO.rotation.x = u * 30; } LCANO.position.set(0, LY - h, LZ + 0.05 + zf);
}
// ---- la soga: del extremo de la viga a la mano y la punta que cuelga ----
const SOGA_M = mat(0xc9a46b, 0.9), SOGA = new THREE.Mesh(new THREE.BufferGeometry(), SOGA_M); SOGA.castShadow = true; SOGA.frustumCulled = false; scene.add(SOGA);
const NUDO = mesh(new THREE.SphereGeometry(0.045, 16, 12), SOGA_M); scene.add(NUDO);
function ponerSoga(pts, nudo = true) { SOGA.visible = true; SOGA.geometry.dispose(); SOGA.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "centripetal"), 40, 0.02, 8); NUDO.visible = nudo; NUDO.position.copy(pts.at(-1)); }
// ---- el paquete de yerba (sin marca) ----
const YERBA = new THREE.Group(); scene.add(YERBA);
{ const t = lienzo(500, 800, (x, w, h) => { x.fillStyle = "#4f7a3a"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(0, h * 0.24, w, h * 0.36); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "YERBA", 900, 190, w - 50); x.fillText("YERBA", w / 2, h * 0.43); x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(w / 2, h * 0.79, 46, 100, 0.5, 0, 7); x.fill(); x.strokeStyle = "#4f7a3a"; x.lineWidth = 9; x.beginPath(); x.moveTo(w / 2 - 42, h * 0.79 + 82); x.lineTo(w / 2 + 38, h * 0.79 - 76); x.stroke(); });
  const v = mat(0x4f7a3a, 0.7); YERBA.add(caja(0.2, 0.32, 0.11, v, 0, 0, 0, 0.012)); const p = plano(0.192, 0.307, t, 0, 0, 0.0562); YERBA.add(p); YERBA.add(caja(0.17, 0.035, 0.05, v, 0, 0.172, 0, 0.01)); sombras(YERBA); }
// ---- celulares y tablet ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const CEL_O = crearCel(null, C.navy), CEL_H = crearCel(null, C.navy3);
// el celular de Rubén en altavoz, parado sobre la pila
const CEL_A = crearCel(lienzo(440, 930, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 300, 120, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillText("H", w / 2, 308); x.fillStyle = "#efeee5"; x.font = F(900, 112); x.fillText("Héctor", w / 2, 530); x.fillStyle = "#5ce611"; x.font = F(900, 100); x.fillText("Altavoz", w / 2, 660); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 800, 62, 0, 7); x.fill(); }), C.navy);
const tabT = lienzo(840, 1120, () => {});
const TABLET = new THREE.Group(); scene.add(TABLET); { TABLET.add(caja(0.3, 0.4, 0.018, mat(C.navy, 0.45), 0, 0, 0, 0.012)); const p = plano(0.276, 0.368, tabT, 0, 0, 0.0098, true); p.receiveShadow = false; TABLET.add(p); TABLET.add(caja(0.2, 0.06, 0.02, M.edge, 0, 0, -0.014, 0.008)); sombras(TABLET); }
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

// (r1) el agarre de una tablet o una etiqueta: la palma por atrás del borde y el pulgar por adelante. Origen en el borde; la mano sale hacia +x
function crearAgarre(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), e = (x, y, z, a, b, c) => { const o = mesh(new THREE.SphereGeometry(1, 22, 16), m, x, y, z); o.scale.set(a, b, c); g.add(o); };
  const cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  e(0.022, -0.03, -0.045, 0.06, 0.068, 0.036); cap(0.021, V3(0.045, -0.045, -0.012), V3(0.03, -0.012, 0.028)); cap(0.019, V3(0.03, -0.012, 0.028), V3(-0.028, 0.018, 0.031));
  { const o = mesh(new THREE.SphereGeometry(1, 12, 8), un, -0.031, 0.02, 0.0475); o.scale.set(0.014, 0.0115, 0.005); o.rotation.z = -0.4; g.add(o); }
  for (let i = 0; i < 3; i++) cap(0.0165, V3(0.02, -0.055 + i * 0.034, -0.05), V3(-0.045, -0.05 + i * 0.034, -0.03));
  scene.add(g); return sombras(g);
}
const AGARRE = { r: crearAgarre(ELENCO.ruben.piel) };
// ---- la pinza de Nico (Q1): el tamaño con pulgar e índice. Los dos dedos salen hacia +y y casi se tocan arriba; el dorso, hacia +z ----
function crearPinza(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), so = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  const cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  g.add(mesh(rbox(0.115, 0.12, 0.075, 0.034, 4), m, 0, 0.05, 0)); for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.045, 5, 12), m, 0.012 + i * 0.024, 0.075 - i * 0.006, 0.036)); if (i) g.add(caja(0.003, 0.05, 0.004, so, 0.0 + i * 0.024, 0.072, 0.052, 0.001)); }
  // el índice sale para el costado y el pulgar, paralelo por abajo: entre las dos yemas queda un huequito (así de chiquita)
  cap(0.018, V3(-0.02, 0.1, 0.012), V3(-0.055, 0.142, 0.02)); cap(0.0168, V3(-0.055, 0.142, 0.02), V3(-0.12, 0.128, 0.024));
  cap(0.0195, V3(-0.035, 0.02, 0.01), V3(-0.075, 0.032, 0.02)); cap(0.0182, V3(-0.075, 0.032, 0.02), V3(-0.125, 0.062, 0.024));
  g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.013, 0.008, 0.005), un, -0.124, 0.137, 0.036)); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.013, 0.008, 0.005), un, -0.126, 0.054, 0.0375));
  return sombras(g);
}
const PINZA = crearPinza(ELENCO.empleado.piel); scene.add(PINZA);
// ---- el puño que agarra la soga ----
