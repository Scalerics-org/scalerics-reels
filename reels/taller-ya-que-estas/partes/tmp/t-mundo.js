// =====================================================================================================
// LO NUEVO DE taller-ya-que-estas
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.22;
// el piloto trasero: el derecho siempre prendido; el izquierdo (el del reclamo) apagado (gris rojizo) o prendido
const PIL_D = new THREE.MeshStandardMaterial({ color: 0xe0503f, emissive: 0xff4a35, emissiveIntensity: 0.75, roughness: 0.3 });
const PIL_I = new THREE.MeshStandardMaterial({ color: 0x6d5350, emissive: 0xff4a35, emissiveIntensity: 0, roughness: 0.35 });
const pilotoI = (on, motor = true) => { PIL_D.emissiveIntensity = motor ? 0.75 : 0.05; PIL_D.color.setHex(motor ? 0xe0503f : 0xb0443a); PIL_I.color.setHex(on ? 0xe0503f : 0x6d5350); PIL_I.emissiveIntensity = on ? 0.9 : 0; if (on && !motor) { PIL_I.emissiveIntensity = 0.05; PIL_I.color.setHex(0xb0443a); } };
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true, limpia: true, piloto: [PIL_D, PIL_I] }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); autoG.scale.setScalar(S_AUTO); scene.add(autoG);
{ const v = new THREE.MeshStandardMaterial({ color: 0x9db4d6, roughness: 0.2, transparent: true, opacity: 0.16, depthWrite: false }); autoW.userData.para.material = v; }
// EL AUTO DE WALTER VA DE COSTADO: el lado del conductor mira al taller (a las cámaras), la trompa hacia el elevador. Todo lo de su
// alrededor se escribe en el marco del auto: AW(a, y, b) = a metros hacia afuera (lado del conductor), b metros hacia la trompa.
const CARW = { x: 1.0, z: -2.75, giro: -Math.PI / 2 - 0.12 };
const AW = (a, y, b) => V3(CARW.x + a * Math.cos(CARW.giro) + b * Math.sin(CARW.giro), y, CARW.z - a * Math.sin(CARW.giro) + b * Math.cos(CARW.giro));
const AP = (a, b) => { const v = AW(a, 0, b); return { x: v.x, z: v.z }; };
const camA = (a, y, b, a2, y2, b2, fov) => { const p = AW(a, y, b), m = AW(a2, y2, b2); return [p.x, p.y, p.z, m.x, m.y, m.z, fov]; };
const LA = autoW.userData.L, WAU = autoW.userData.W, ZA = autoW.userData.zA;
const H_ELEV = 2.02, Y_GRAC = H_ELEV + 0.17 - 0.255 * S_AUTO;
// ---- (r1) la cabina, 18 % más alta: la cabeza de Walter entra entera debajo del techo ----
const CAB_K = 1.18, subeY = (y) => 0.78 + (y - 0.78) * CAB_K;
{ const cab = autoW.userData.cab; cab.children.forEach((o) => { if (o.isMesh && o.material === autoW.children[0].material && Math.abs(o.position.z - (ZA - 0.72)) < 0.01) o.position.z = ZA - 0.97; });   // el parante del medio, al borde de la puerta
  cab.children.forEach((o) => { if (!o.isMesh || o.material !== ML.vidrio || Math.abs(o.position.x) < 0.5) return; if (Math.abs(o.position.z - (ZA - 1.14)) < 0.01) { o.scale.z = 0.62; o.position.z = ZA - 1.27; } else { o.scale.z = 1.4; o.position.z = ZA - 0.5; } });
  cab.scale.y = CAB_K; cab.position.y = 0.78 * (1 - CAB_K); const pu = autoW.userData.puerta.children; pu[2].position.y = subeY(1.2); }
// ---- el interior: oscuro (el piso de la cabina tapa la chapa), tablero, volante, y LA BUTACA DEL CONDUCTOR, verde: el respaldo (RESP)
// tiene pivote y se vence ----
const RESP = new THREE.Group(), VERDE_B = mat(0x4fc414, 0.6), VERDE_O = mat(0x3fa60a, 0.65);
let PISO_OSC, VOL; const APOYA = [];
{
  const cab = autoW.userData.cab, osc = mat(0x141d30, 0.95);
  for (const o of cab.children.slice()) if (o.isMesh && o.material === ML.interior) cab.remove(o);
  PISO_OSC = caja(WAU - 0.12, 0.014, ZA + LA / 2 - 0.24, osc, 0, 0.784, (ZA - LA / 2 + 0.2) / 2, 0.004); autoW.add(PISO_OSC);
  autoW.add(caja(WAU - 0.16, 0.1, 0.2, M.navy2, 0, 0.82, ZA - 0.1, 0.04));
  for (const o of cab.children.slice()) if (o.isMesh && o.geometry.type === "TorusGeometry") cab.remove(o);
  VOL = new THREE.Group(); VOL.position.set(0.36, 0.86, ZA - 0.2); VOL.rotation.x = -0.75; autoW.add(VOL);
  VOL.add(mesh(new THREE.TorusGeometry(0.13, 0.018, 10, 28), M.navy, 0, 0, 0)); VOL.add(caja(0.24, 0.035, 0.02, M.navy, 0, 0, 0, 0.008)); VOL.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.2, 10).rotateX(Math.PI / 2), M.navy, 0, 0, -0.1));
  RESP.position.set(0.36, 0.42, ZA - 0.78); autoW.add(RESP);
  RESP.add(caja(0.4, 0.64, 0.12, VERDE_B, 0, 0.33, 0, 0.055)); RESP.add(caja(0.28, 0.5, 0.02, VERDE_O, 0, 0.34, 0.062, 0.02));
  for (const o of [caja(0.24, 0.14, 0.09, VERDE_B, 0, 0.74, 0, 0.04), ...[-0.06, 0.06].map((x) => mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.08, 8), M.acero, x, 0.665, 0))]) { RESP.add(o); APOYA.push(o); }
  cab.add(caja(WAU - 0.4, 0.14, 0.1, M.navy3, 0, 0.84, -LA / 2 + 0.42, 0.05));
  for (const o of [PISO_OSC, VOL, RESP]) sombras(o);
}
// (final) los espejos, navy y más adelante (el blanco quedaba delante del pecho de Walter: parecía una taza); los vidrios de atrás, polarizados
autoW.children.forEach((o) => { if (o.isMesh && Math.abs(o.position.y - 0.9) < 0.001 && Math.abs(Math.abs(o.position.x) - (WAU / 2 + 0.04)) < 0.001) { o.material = M.navy3; o.position.z = ZA + 0.1; o.position.y = 0.86; } });
{ const pol = mat(0x101a2e, 0.35); autoW.userData.cab.children.forEach((o) => { if (o.isMesh && o.material === ML.vidrio && o.position.x > 0.5 && Math.abs(o.position.z - (ZA - 1.27)) < 0.01) { o.material = pol; o.position.x += 0.012; o.scale.set(1, 1.4, 0.7); o.position.y -= 0.05; o.position.z = ZA - 1.24; } }); }
// ---- (r1) EL AUTO ABIERTO (P2c y Q3c): la carrocería con el hueco de la puerta del conductor de verdad (piso, zócalo, butaca entera) ----
const MACIZA = autoW.children[0], ABIERTO = new THREE.Group(); autoW.add(ABIERTO); ABIERTO.visible = false;
{
  const cc = MACIZA.material, osc = mat(0x1a2744, 0.95), z1 = ZA - 0.0, z0 = ZA - 0.96, W = WAU, yb = 0.53;
  ABIERTO.add(caja(W, 0.5, LA / 2 - z1, cc, 0, yb, (LA / 2 + z1) / 2, 0.05)); ABIERTO.add(caja(W, 0.5, z0 + LA / 2, cc, 0, yb, (z0 - LA / 2) / 2, 0.05));
  ABIERTO.add(caja(0.07, 0.5, z1 - z0 + 0.1, cc, -(W / 2 - 0.035), yb, (z0 + z1) / 2, 0.01)); ABIERTO.add(caja(0.1, 0.1, z1 - z0 + 0.1, cc, W / 2 - 0.05, 0.33, (z0 + z1) / 2, 0.03));
  ABIERTO.add(caja(W - 0.1, 0.04, z1 - z0 + 0.06, osc, 0, 0.31, (z0 + z1) / 2, 0.005));
  ABIERTO.add(caja(0.02, 0.46, z1 - z0, osc, -(W / 2 - 0.082), 0.55, (z0 + z1) / 2, 0.004));
  ABIERTO.add(caja(W - 0.12, 0.5, 0.02, osc, 0, 0.55, z1 - 0.008, 0.004)); ABIERTO.add(caja(W - 0.12, 0.47, 0.02, osc, 0, 0.545, z0 + 0.008, 0.004));
  ABIERTO.add(caja(W - 0.14, 0.012, z0 + LA / 2 - 0.24, osc, 0, 0.784, (z0 - LA / 2 + 0.2) / 2, 0.003));
  ABIERTO.add(caja(0.44, 0.13, 0.46, VERDE_B, 0.36, 0.44, ZA - 0.55, 0.05)); ABIERTO.add(caja(0.36, 0.07, 0.4, M.navy, 0.36, 0.35, ZA - 0.55, 0.02));
  sombras(ABIERTO);
}
{ const p = autoW.userData.puerta; p.add(caja(0.014, 0.42, 0.8, M.navy3, -0.026, 0.55, -0.46, 0.02)); p.add(caja(0.03, 0.05, 0.3, M.edge, -0.04, 0.62, -0.42, 0.012)); }   // el tapizado de la puerta
// ---- LOS LIMPIAPARABRISAS: un grupo en el plano del parabrisas y cada brazo colgado de su pivote (rot z: 0 = parado) ----
const LIMPIA = [];
{
  const p = autoW.userData.para, G0 = new THREE.Group(); G0.position.copy(p.position); G0.rotation.copy(p.rotation); autoW.userData.cab.add(G0);
  for (const sx of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(sx * 0.33 - 0.02, -0.205, 0.034); G0.add(piv);
    piv.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.03, 16).rotateX(Math.PI / 2), M.navy, 0, 0, 0));
    piv.add(caja(0.018, 0.2, 0.014, M.navy, 0, 0.1, 0.004, 0.005)); piv.add(caja(0.03, 0.34, 0.018, M.goma, 0, 0.215, 0, 0.007));
    LIMPIA.push(piv);
  }
  sombras(G0);
}
const REPOSO_L = 1.42;   // acostados contra el borde de abajo
const ponerLimpia = (a, b) => { LIMPIA[0].rotation.z = a; LIMPIA[1].rotation.z = b; };
// ---- EL VIDRIO DEL CONDUCTOR (P2d y Q3d): cerrado, celeste apenas, con dos reflejos crema ----
const VID = new THREE.Group(); autoW.add(VID);
{
  const t = lienzo(840, 360, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(170,196,232,0.30)"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(246,245,236,0.62)"; const f = (a, k) => { x.beginPath(); x.moveTo(a, h); x.lineTo(a + 150, 0); x.lineTo(a + 150 + k, 0); x.lineTo(a + k, h); x.fill(); }; f(20, 62); f(118, 22); f(600, 34); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.44), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); m.rotation.y = Math.PI / 2; m.position.set(WAU / 2 + 0.016, 1.032, ZA - 0.48); m.renderOrder = 4; VID.add(m);
}
// la sombra de contacto debajo del auto de Walter
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; autoW.add(s); }
// ---- EL BIDÓN "ACEITE" (crema, asa, tapa navy, etiqueta) con el PRECINTO verde puesto / o abierto y vacío. Origen en la base. ----
const PREC_M = mat(0x5ce611, 0.4, { emissive: 0x5ce611, emissiveIntensity: 0.12 });
function crearBidon(abierto = false) {
  const g = new THREE.Group(), cu = mat(0xf0ecdc, 0.5);
  const W = 0.3, H = 0.32, D = 0.18;
  g.add(caja(W, H, D, cu, 0, H / 2, 0, 0.035));
  g.add(caja(W * 0.94, 0.05, D * 0.9, cu, 0, H + 0.012, 0, 0.022));
  // el asa (a la izquierda) y el pico con la tapa (a la derecha)
  { const a = mesh(new THREE.TorusGeometry(0.052, 0.016, 10, 24, Math.PI), cu, -0.055, H + 0.03, 0); a.scale.set(1.15, 1.0, 1.1); g.add(a); }
  g.add(mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.05, 24), cu, 0.085, H + 0.05, 0));
  const et = lienzo(720, 560, (x, w, h) => {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(22, 22, w - 44, h - 44); x.fillStyle = "#5ce611"; x.fillRect(22, h - 130, w - 44, 108);
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 168); x.fillText("ACEITE", w / 2, 158, w - 80);
    x.beginPath(); x.moveTo(w / 2, 240); x.bezierCurveTo(w / 2 + 16, 290, w / 2 + 62, 318, w / 2 + 62, 360); x.arc(w / 2, 360, 62, 0, Math.PI); x.bezierCurveTo(w / 2 - 62, 318, w / 2 - 16, 290, w / 2, 240); x.fill();
    x.font = F(900, 74); x.fillText("4 LITROS", w / 2, h - 72);
  });
  const em = new THREE.MeshStandardMaterial({ map: et, roughness: 0.6 });
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.86, W * 0.86 * (560 / 720)), em); p.position.set(0, H * 0.5, s * (D / 2 + 0.002)); if (s < 0) p.rotation.y = Math.PI; p.receiveShadow = true; g.add(p); }
  const tapa = new THREE.Group(); tapa.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.056, 28), M.navy, 0, 0, 0)); for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; tapa.add(caja(0.008, 0.046, 0.008, M.navy2, Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05, 0.002)); }
  if (!abierto) {
    tapa.position.set(0.085, H + 0.098, 0); g.add(tapa);
    // el precinto: la faja que cruza la tapa por arriba, baja por adelante y por atrás hasta el cuerpo, y el aro de abajo
    const px = 0.085, y1 = H + 0.13;
    g.add(caja(0.046, 0.009, 0.126, PREC_M, px, y1, 0, 0.003)); for (const s of [1, -1]) { g.add(caja(0.046, 0.128, 0.009, PREC_M, px, y1 - 0.06, s * 0.0585, 0.003)); g.add(caja(0.046, 0.009, 0.036, PREC_M, px, H + 0.042, s * 0.072, 0.003)); }
    { const a = mesh(new THREE.TorusGeometry(0.053, 0.0095, 10, 32), PREC_M, px, H + 0.066, 0); a.rotation.x = Math.PI / 2; g.add(a); }
    g.add(caja(0.09, 0.05, 0.01, PREC_M, px, H + 0.012, 0.092, 0.006));   // la chapita del precinto, sobre el borde de adelante
  } else { const b = mesh(new THREE.CylinderGeometry(0.029, 0.029, 0.006, 20), mat(0x0b1220, 0.9), 0.085, H + 0.074, 0); g.add(b); g.userData.tapa = tapa; }
  g.userData.dims = [W, H, D];
  return sombras(g);
}
// ---- EL CARRITO DE HERRAMIENTAS (navy, bandeja crema, manija verde): lleva el bidón y la llave del auto, y va con Óscar de arreglo
// en arreglo. En la parte 2 lleva además la tablet en su atril. Tapa a CAR_H. Frente a +z. ----
const CAR_H = 0.84, CARRO = new THREE.Group(); scene.add(CARRO);
{
  const W = 0.98, D = 0.46;
  CARRO.add(caja(W, 0.05, D, M.cr2, 0, CAR_H - 0.025, 0, 0.015)); CARRO.add(caja(W + 0.03, 0.035, 0.02, M.navy, 0, CAR_H - 0.03, D / 2 + 0.005, 0.008));
  CARRO.add(caja(W - 0.05, 0.62, D - 0.05, M.navy3, 0, 0.48, 0, 0.02));
  for (let i = 0; i < 3; i++) { CARRO.add(caja(W - 0.12, 0.165, 0.02, M.edge, 0, 0.685 - i * 0.19, D / 2 - 0.018, 0.01)); CARRO.add(caja(0.34, 0.028, 0.03, M.g, 0, 0.72 - i * 0.19, D / 2 + 0.0, 0.008)); }
  { const m = mesh(new THREE.TorusGeometry(0.13, 0.016, 8, 20, Math.PI), M.g, W / 2, CAR_H - 0.1, 0); m.rotation.set(Math.PI / 2, 0, -Math.PI / 2); CARRO.add(m); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.045, 20), M.goma, sx * (W / 2 - 0.09), 0.075, sz * (D / 2 - 0.08)); r.rotation.z = Math.PI / 2; CARRO.add(r); }
  // un par de cosas de taller: trapo y dos tubos (atrás, a la izquierda)
  CARRO.userData = { W, D }; sombras(CARRO);
}
const BIDON = crearBidon(false); CARRO.add(BIDON);
const BIDON_AB = crearBidon(true); CARRO.add(BIDON_AB); { BIDON_AB.rotation.set(0, 0, Math.PI / 2); }
const TAPA_AB = BIDON_AB.userData.tapa; CARRO.add(TAPA_AB); sombras(TAPA_AB);
const PREC_AB = new THREE.Group(); { const a = mesh(new THREE.TorusGeometry(0.05, 0.009, 8, 28, Math.PI * 1.6), PREC_M, 0, 0.009, 0); a.rotation.x = Math.PI / 2; PREC_AB.add(a); } CARRO.add(PREC_AB); sombras(PREC_AB);
// la llave del auto con su llavero verde
const LLAVE_A = new THREE.Group(); CARRO.add(LLAVE_A);
{ LLAVE_A.add(caja(0.066, 0.02, 0.046, M.navy, 0, 0.011, 0, 0.009)); LLAVE_A.add(caja(0.075, 0.008, 0.015, M.acero, 0.066, 0.011, 0, 0.002)); { const a = mesh(new THREE.TorusGeometry(0.02, 0.004, 6, 18), M.acero, -0.048, 0.008, 0); a.rotation.x = Math.PI / 2; LLAVE_A.add(a); } LLAVE_A.add(caja(0.075, 0.012, 0.038, M.g, -0.098, 0.008, 0.012, 0.008)); LLAVE_A.scale.setScalar(1.25); sombras(LLAVE_A); }
// ---- LA LLAVE COMBINADA: boca abierta de un lado, estrella del otro, acero claro; la chapa del medio con el número en navy
// (exagerada, ~1,6×). Eje +y: la boca arriba. Origen en el centro. Cara a +z (y el número también atrás) ----
const ACERO_L = mat(0xd3d9e0, 0.3, { metalness: 0.45 }), ACERO_O = mat(0x9aa3ad, 0.4, { metalness: 0.45 });
const BRILLO_L = () => mat(0xdfe5eb, 0.28, { metalness: 0.35, emissive: 0xffffff, emissiveIntensity: 0.12 });
const extr = (sh, d, b = 0.004) => { const g = new THREE.ExtrudeGeometry(sh, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 20 }); g.translate(0, 0, -(d - 2 * b) / 2); return g; };
const formaBoca = (r, w) => { const s = new THREE.Shape(), a = Math.asin(w / 2 / r); s.absarc(0, 0, r, Math.PI / 2 - a, Math.PI / 2 + a - Math.PI * 2, true); s.lineTo(-w / 2, 0.004); s.lineTo(-w * 0.28, -w * 0.38); s.lineTo(w * 0.28, -w * 0.38); s.lineTo(w / 2, 0.004); s.closePath(); return s; };
const formaEstrella = (r, ri) => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, Math.PI * 2); const h = new THREE.Path(); for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2, q = ri * (i % 2 ? 0.84 : 1); i ? h.lineTo(Math.cos(a) * q, Math.sin(a) * q) : h.moveTo(q, 0); } s.holes.push(h); return s; };
const numT = new Map();
const texNum = (n, color = "#0b1220") => { const k = n + color; if (!numT.has(k)) numT.set(k, lienzo(256, 192, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = color; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 168); x.fillText(String(n), w / 2, h / 2 + 10); })); return numT.get(k); };
const LL = { L: 0.34, r: 0.055, re: 0.047 };   // largo entre centros, radio de la boca y de la estrella
function crearLlave(n, { k = 1, m = ACERO_L } = {}) {
  const g = new THREE.Group(), w = 0.052;
  const b = mesh(extr(formaBoca(LL.r, w), 0.026), m, 0, LL.L / 2, 0); b.rotation.z = -0.26; g.add(b);
  g.add(mesh(extr(formaEstrella(LL.re, 0.028), 0.03), m, 0, -LL.L / 2, 0));
  g.add(caja(0.03, LL.L - 0.07, 0.014, m, 0, 0, 0, 0.006));
  g.add(caja(0.088, 0.125, 0.022, m, 0, 0, 0, 0.01));   // la chapa del número
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.104, 0.078), new THREE.MeshBasicMaterial({ map: texNum(n), transparent: true, toneMapped: false })); p.position.z = s * 0.0125; if (s < 0) p.rotation.y = Math.PI; p.userData.num = true; g.add(p); }
  g.scale.setScalar(k); sombras(g); g.traverse((o) => { if (o.userData.num) o.castShadow = o.receiveShadow = false; });
  g.userData = { n, k, m }; return g;
}
// ---- EL PANEL DE SILUETAS: fondo crema, las siluetas navy con su número arriba, la herramienta colgada adelante. La "10" vacía
// (parte 1 entera y parte 2 de 9:31 a 9:56) o llena ----
const PANEL = { x0: -4.1, x1: -1.06, y0: 0.74, y1: 2.02, z: ZF + 0.14 };
const PANELG = new THREE.Group(); scene.add(PANELG);
const SLOT = {};                 // n -> { x, y, k, llave }
const SIL_M = mat(0x16243d, 0.95);
{
  const { x0, x1, y0, y1, z } = PANEL, W = x1 - x0, H = y1 - y0;
  PANELG.add(caja(W + 0.1, H + 0.1, 0.04, M.navy3, (x0 + x1) / 2, (y0 + y1) / 2, z - 0.025, 0.012));
  const fT = lienzo(1520, 640, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#dcdacd"; for (let i = 20; i < w; i += 40) for (let j = 20; j < h; j += 40) { x.beginPath(); x.arc(i, j, 4.5, 0, 7); x.fill(); } });
  PANELG.add(plano(W, H, fT, (x0 + x1) / 2, (y0 + y1) / 2, z));
  const plana = (g0, x, y, k, rz = 0) => { const m = new THREE.Mesh(g0, SIL_M); m.position.set(x, y, z + 0.003); m.scale.set(k, k, 1); m.rotation.z = rz; m.receiveShadow = true; PANELG.add(m); return m; };
  const silueta = (cx, cy, k) => {
    const e = 1.13;
    const b = plana(new THREE.ShapeGeometry(formaBoca(LL.r * e, 0.042), 20), cx, cy + (LL.L / 2) * k, k, -0.26); b.position.z += 0.0004;
    plana(new THREE.CircleGeometry(LL.re * e, 28), cx, cy - (LL.L / 2) * k, k).position.z += 0.0008;
    plana(new THREE.PlaneGeometry(0.046, LL.L - 0.05), cx, cy, k); plana(new THREE.PlaneGeometry(0.104, 0.142), cx, cy, k).position.z += 0.0004;
  };
  [[8, -2.96, 0.98], [9, -2.55, 1.03], [10, -2.13, 1.1], [11, -1.7, 1.14], [12, -1.27, 1.2]].forEach(([n, x, k]) => {
    const y = 1.36, num = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.225), new THREE.MeshBasicMaterial({ map: texNum(n, "#16243d"), transparent: true, toneMapped: false })); num.position.set(x, 1.84, z + 0.004); PANELG.add(num);
    silueta(x, y, k);
    PANELG.add(mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.07, 10).rotateX(Math.PI / 2), M.navy, x, y + (LL.L / 2 - 0.02) * k, z + 0.035));   // el gancho
    const ll = crearLlave(n, { k }); ll.position.set(x, y, z + 0.045); PANELG.add(ll); SLOT[n] = { x, y, k, z: z + 0.045, llave: ll };
  });
  // el número 10 dentro de su silueta vacía (crema sobre navy)
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.108, 0.081), new THREE.MeshBasicMaterial({ map: texNum(10, "#efeee5"), transparent: true, toneMapped: false })); p.position.set(SLOT[10].x, SLOT[10].y, z + 0.006); p.scale.setScalar(1.1); PANELG.add(p); }
  // a la izquierda: pinza, martillo y dos destornilladores (con su silueta, siempre colgados)
  const otra = (x, y, arma) => { const g = new THREE.Group(); arma(g); const s = g.clone(); s.traverse((o) => { if (o.isMesh) { o.material = SIL_M; } }); s.scale.set(1.12, 1.06, 0.05); s.position.set(x, y, z + 0.003); PANELG.add(s); g.position.set(x, y, z + 0.04); sombras(g); PANELG.add(g); };
  otra(-3.86, 1.46, (g) => { g.add(caja(0.045, 0.42, 0.035, M.madera, 0, -0.08, 0, 0.012)); g.add(caja(0.2, 0.075, 0.06, ACERO_L, 0, 0.17, 0, 0.014)); });
  otra(-3.6, 1.46, (g) => { g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.26, 10), ACERO_L, 0, -0.1, 0)); g.add(mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.18, 14), M.g, 0, 0.12, 0)); });
  otra(-3.36, 1.46, (g) => { for (const s of [-1, 1]) { const m = caja(0.034, 0.26, 0.03, M.gd, s * 0.045, -0.1, 0, 0.012); m.rotation.z = s * 0.16; g.add(m); const p = caja(0.034, 0.14, 0.03, ACERO_L, s * 0.012, 0.12, 0, 0.008); p.rotation.z = -s * 0.08; g.add(p); } });
}
// ---- el reloj en la columna derecha del elevador (de frente al taller) ----
const RELOJ = crearReloj(0.27); RELOJ.position.set(COL[1] + 0.04, 2.3, LZ + 0.24); scene.add(RELOJ);
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño de Óscar en el cuadro 0 y en Q2 ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), cl0 = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.07).getHex(), 0.6);
  const pal = mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0); g.add(pal);
  const pp = mesh(new THREE.SphereGeometry(1, 20, 14), cl0, 0, 0.055, 0.012); pp.visible = false;
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
// ---- el fondo del taller (z = 8,8; se ve en los planos desde el motor): un armario, cubiertas y un almanaque ----
{
  const g = new THREE.Group(); SET.add(g);
  g.add(caja(1.5, 1.9, 0.5, M.navy3, -1.2, 0.95, 8.5, 0.03)); for (const s of [-1, 1]) { g.add(caja(0.7, 1.74, 0.03, M.edge, -1.2 + s * 0.36, 0.95, 8.24, 0.02)); g.add(caja(0.03, 0.2, 0.04, M.g, -1.2 + s * 0.06, 1.0, 8.22, 0.008)); }
  const alm = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#f6f5f0"; x.fillRect(0, 0, w, h); x.fillStyle = "#3fa60a"; x.fillRect(0, 0, w, 150); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) x.fillRect(26 + i * 51, 190 + j * 62, 36, 40); });
  const a = plano(0.7, 0.9, alm, 1.9, 2.0, 8.88); a.rotation.y = Math.PI; g.add(a);
  for (let i = 0; i < 4; i++) { const c = crearCubierta(); c.position.set(3.2, 0.1 + i * 0.2, 8.2); g.add(c); }
}
