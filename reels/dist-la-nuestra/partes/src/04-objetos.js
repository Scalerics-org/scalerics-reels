
// =====================================================================================================
// LOS OBJETOS DEL MOSTRADOR
// =====================================================================================================
// ---- el bidón de aceite de 5 L: amarillo, asa y tapa verde, etiqueta crema arriba (abajo lo tapa el atril) ----
const BIDON = new THREE.Group(); BIDON.position.set(0, MOS.y, -0.5); BIDON.scale.setScalar(1.08); scene.add(BIDON);
{
  const am = new THREE.MeshPhysicalMaterial({ color: 0xf5b82e, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.2, emissive: 0x7a4a00, emissiveIntensity: 0.25 }), cl2 = new THREE.MeshPhysicalMaterial({ color: 0xffcf5a, roughness: 0.2, clearcoat: 0.6 });
  BIDON.add(mesh(rbox(0.31, 0.4, 0.22, 0.045, 5), am, 0, 0.2, 0)); BIDON.add(mesh(rbox(0.29, 0.08, 0.2, 0.035, 5), cl2, 0, 0.405, 0));   // arriba, el aire
  BIDON.add(mesh(new THREE.CylinderGeometry(0.04, 0.055, 0.07, 20), cl2, 0.075, 0.465, 0)); BIDON.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 24), M.g, 0.075, 0.515, 0));
  const asa = mesh(new THREE.TorusGeometry(0.07, 0.017, 12, 24, Math.PI), am, -0.055, 0.44, 0); asa.scale.y = 1.05; BIDON.add(asa);
  const et = lienzo(700, 330, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#3fa60a"; x.fillRect(0, 0, w, 36); x.fillRect(0, h - 36, w, 36); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 108); x.fillText("ACEITE 5 L", w / 2, 150); });
  BIDON.add(plano(0.28, 0.132, et, 0, 0.345, 0.1125)); sombras(BIDON);
}
// ---- el atril de precio: pizarra navy, tiza crema. Estado: [viejo, nuevo, u del cambio, malo] ----
const atrilT = lienzo(1000, 700, () => {});
const ATRIL = new THREE.Group(); ATRIL.position.set(0, MOS.y, 0.12); scene.add(ATRIL);
{ const b = new THREE.Group(); b.position.y = 0.03; b.rotation.x = -0.14; ATRIL.add(b); b.add(caja(0.56, 0.4, 0.025, mat(0xc89a64, 0.6), 0, 0.2, -0.015, 0.012)); b.add(plano(0.52, 0.364, atrilT, 0, 0.2, 0.0005, true)); for (const s of [-1, 1]) ATRIL.add(caja(0.03, 0.07, 0.12, mat(0xa87b48, 0.6), s * 0.2, 0.035, -0.04, 0.006)); sombras(ATRIL); }
let claveA = "";
const pesosT = (n) => "$ " + n;
// antes = el precio anterior, ya tachado arriba (null: el atril de la parte 2, "Bidón 5 L") · u < 0: quieto · 0..1 el tachón · 1..2 entra el nuevo
function dibujarAtril(antes, viejo, nuevo, u) {
  const k = `${antes}|${viejo}|${nuevo}|${Math.round(u * 14)}`; if (claveA === k) return; claveA = k;
  const { x } = atrilT.userData, w = 1000, h = 700; x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle";
  const rojo = "#f0897b", tachar = (cx, cy, an, uu, lw) => { x.strokeStyle = rojo; x.lineWidth = lw; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - an / 2, cy + an * 0.07); x.lineTo(lerp(cx - an / 2, cx + an / 2, uu), lerp(cy + an * 0.07, cy - an * 0.07, uu)); x.stroke(); };
  const arriba = (n) => { if (n === null) { x.fillStyle = "#efeee5"; x.font = F(800, 150); x.fillText("Bidón 5 L", w / 2, 150); } else { x.fillStyle = "#b9c0cc"; x.font = F(800, 176); x.fillText(pesosT(n), w / 2, 140); tachar(w / 2, 136, 500, 1, 26); } };
  const grande = (n, s) => { x.save(); x.translate(w / 2, 432); x.scale(s, s); x.fillStyle = n <= 450 ? rojo : "#efeee5"; x.font = F(900, 296); x.fillText(pesosT(n), 0, 0); x.restore(); };
  if (u < 1) { arriba(antes); grande(viejo, 1); if (u > 0) tachar(w / 2, 427, 800, Math.min(1, u * 1.3), 40); } else { arriba(viejo); grande(nuevo, 0.55 + 0.45 * bk(u - 1)); }
  atrilT.needsUpdate = true;
}
// ---- la carpeta de la distribuidora: la misma para los dos ----
function crearCarpeta(W) {
  const H = W * 0.533, g = new THREE.Group();
  for (let i = 0; i < 3; i++) g.add(cajaS(W * 0.95, H * 0.93, 0.004, M.cr, W * 0.012 * i, H * 0.018 * (i + 1), -0.006 - 0.005 * i));
  g.add(caja(W, H, 0.012, M.navy2, 0, 0, 0, 0.01)); g.add(caja(W, H, 0.01, M.navy2, 0, 0, -0.024, 0.01)); g.add(plano(W * 0.97, H * 0.95, marcaT, 0, 0, 0.0068, true));
  scene.add(g); return sombras(g);
}
const CARP_M = crearCarpeta(0.6);                                          // la del mostrador (P1, P2, Q1, Q2)
const CARP_N = crearCarpeta(0.45), CARP_A = crearCarpeta(0.45);            // en la mano de Nico y de Nati (oficina)
// en el mostrador: parada contra el atril, de frente. u: 0 en el aire, 1 apoyada
function ponerCarpetaM(u) { const c = eo(u), r = Math.sin(cl(u) * Math.PI) * 0.12; CARP_M.visible = true; CARP_M.position.set(0, MOS.y + 0.128 + (1 - c) * 0.26, 0.7 + (1 - c) * 0.1); CARP_M.rotation.set(-0.55 + (1 - c) * 0.35, 0, (1 - c) * -0.22 + r * 0.2); }
// ---- el pedido que Nico trae en alto ----
const PEDIDO = new THREE.Group(); scene.add(PEDIDO);
{ const t = lienzo(500, 720, (x, w, h) => { x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 100); x.fillText("PEDIDO", w / 2, 80); x.fillStyle = "#0b1220"; x.font = F(900, 124); x.fillText("40", w / 2, 250); x.font = F(800, 80); x.fillText("bidones", w / 2, 356); x.strokeStyle = "#3fa60a"; tilde(x, w / 2, 480, 110, "#3fa60a", 34); });
  const f = new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, side: THREE.DoubleSide }); PEDIDO.add(cajaS(0.27, 0.389, 0.004, M.cr, 0, 0, -0.004)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.389), f); PEDIDO.add(p); sombras(PEDIDO); }
// ---- los celulares (al oído, en la mano, en el escritorio) ----
function crearCel(tex, funda, W = 0.085, H = 0.172) {
  const g = new THREE.Group(); g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), tex ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshBasicMaterial({ color: 0xefeee5 })); p.position.z = 0.0075; g.add(p);
  if (H > W) { g.add(caja(W * 0.34, W * 0.34, 0.006, M.edge, W * 0.2, H * 0.36, -0.009, 0.006)); g.add(mesh(new THREE.SphereGeometry(W * 0.1, 12, 8), M.cr2, W * 0.2, H * 0.36, -0.01)); g.add(caja(W * 0.5, 0.012, 0.004, M.g, 0, -H * 0.1, -0.0085, 0.002)); }   // el dorso: la cámara y un filete
  scene.add(g); return sombras(g);
}
const llamadaT = lienzo(1456, 720, () => {});
const celN = crearCel(null, C.navy), celA = crearCel(null, C.navy), celR = crearCel(null, C.navy), celG = crearCel(null, C.gd), CEL_E = crearCel(llamadaT, C.navy, 0.172, 0.085);
const mate = crearMate(); mate.scale.setScalar(1.1); scene.add(mate); mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  scene.add(g); sombras(g); g.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); return g;   // (r2) sin recibir sombra, como los personajes: se oscurecía sola
}
// ---- el apretón de manos (P2c): la mano de Nico toma la de Graciela; origen en el medio, los antebrazos llegan por -x y +x ----
const APRETON = new THREE.Group(); scene.add(APRETON);
{
  const a = mat(ELENCO.empleado.piel, 0.55), b = mat(ELENCO.clienta.piel, 0.55), dedo = (m, x, y, z, L, rz) => { const d = mesh(new THREE.CapsuleGeometry(0.0165, L, 5, 12), m, x, y, z); d.rotation.z = rz; APRETON.add(d); };
  APRETON.add(mesh(rbox(0.11, 0.1, 0.05, 0.022, 4), b, 0.045, 0, -0.012)); APRETON.add(mesh(rbox(0.1, 0.105, 0.055, 0.024, 4), a, -0.05, 0, 0.004));
  for (let i = 0; i < 4; i++) dedo(a, 0.028, 0.038 - i * 0.027, 0.026, 0.06, Math.PI / 2 - 0.06);   // los dedos de él, por delante de la mano de ella
  dedo(a, 0.0, 0.066, 0.006, 0.05, Math.PI / 2 + 0.45); dedo(b, 0.012, 0.074, -0.022, 0.045, Math.PI / 2 - 0.5); sombras(APRETON); APRETON.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
}
