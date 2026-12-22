// =====================================================================================================
// LA PERSIANA del portón (lamas navy con relieve; por fuera es el fondo de Chela, por dentro la que sube en P4) y AFUERA
// =====================================================================================================
const PERS = new THREE.Group(); PERS.position.set(PX, Y, DOCK.z + 0.02); scene.add(PERS);
{
  const W = DOCK.x1 - DOCK.x0 - 0.1, chapa = mat(0x2f4a78, 0.45, { metalness: 0.25 }), chapa2 = mat(0x1a2c4c, 0.6, { metalness: 0.2 });
  const n = Math.ceil(DOCK.alto / 0.105) + 1, lama = new THREE.CylinderGeometry(0.062, 0.062, W, 10, 1), rib = new THREE.BoxGeometry(W, 0.02, 0.05);
  const mL = new THREE.InstancedMesh(lama, chapa, n), mR = new THREE.InstancedMesh(rib, chapa2, n), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2));
  for (let i = 0; i < n; i++) { mL.setMatrixAt(i, new THREE.Matrix4().compose(V3(0, 0.1 + i * 0.105, 0), q, V3(1, 1, 0.42))); mR.setMatrixAt(i, new THREE.Matrix4().makeTranslation(0, 0.047 + i * 0.105, 0)); }
  mL.castShadow = mL.receiveShadow = mR.receiveShadow = true; PERS.add(mL, mR);
  PERS.add(caja(W + 0.02, 0.09, 0.08, M.gris, 0, 0.02, 0, 0.01));
  for (const s of [-1, 1]) for (const z of [-0.06, 0.06]) PERS.add(caja(0.18, 0.05, 0.05, M.cr, s * 0.75, 0.1, z, 0.01));
}
const ponerPersiana = (u) => { PERS.position.y = Y + (DOCK.alto - 0.12) * u; };
const AFUERA = new THREE.Group(); scene.add(AFUERA);
{
  const Z0 = DOCK.z, mu = mat(0xd9d7c9, 0.9);
  const p = mesh(new THREE.PlaneGeometry(26, 16), mat(0xb9b5a8, 0.92), PX, Y - 0.003, Z0 + 8.15); p.rotation.x = -Math.PI / 2; p.castShadow = false; AFUERA.add(p);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(44, 18), new THREE.MeshBasicMaterial({ color: 0xc3d5e4, toneMapped: false })); s.position.set(PX, Y + 6, Z0 + 15); s.rotation.y = Math.PI; AFUERA.add(s);
  AFUERA.add(cajaS(26, 0.16, 1.6, mat(0xc9c6b6, 0.9), PX, Y + 0.08, Z0 + 7.6));
  const cols = [0xb9cde0, 0xe6e3d4, 0x9fb3c9, 0xd8c9a8, 0xd9d7c9, 0xb9cde0];
  for (let i = 0; i < 6; i++) {
    const w = 3.2, h = 3.4 + (i % 3) * 0.8, x = PX - 8.1 + i * 3.25, z = Z0 + 9.8;
    AFUERA.add(caja(w - 0.1, h, 2.5, mat(cols[i], 0.9), x, Y + h / 2, z, 0.02)); AFUERA.add(caja(w, 0.22, 2.6, M.navy3, x, Y + h + 0.08, z, 0.02));
    for (const dx of [-0.95, 0.95]) for (const dy of [1.5, 2.9]) if (dy < h - 0.55) { AFUERA.add(caja(0.85, 0.95, 0.06, M.cr, x + dx, Y + dy, z - 1.27, 0.01)); AFUERA.add(caja(0.7, 0.8, 0.07, mat(0x2c4268, 0.3), x + dx, Y + dy, z - 1.28, 0.01)); }
    AFUERA.add(caja(0.8, 1.9, 0.07, M.navy3, x, Y + 0.95, z - 1.28, 0.01));
  }
  const copa = new THREE.IcosahedronGeometry(1, 0);
  for (const x of [PX - 3.4, PX + 3.6]) { AFUERA.add(mesh(new THREE.CylinderGeometry(0.1, 0.13, 2.4, 8), mat(0x6b4f3a, 0.9), x, Y + 1.2, Z0 + 7.2)); const c = mesh(copa, M.hoja, x, Y + 2.9, Z0 + 7.2); c.scale.set(1.1, 1.0, 1.1); AFUERA.add(c); }
  sombras(AFUERA);
}
fusionar(AFUERA); fusionar(FUERA);
sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
// =====================================================================================================
// LOS FIDEOS: el paquete de TALLARINES (largo, fideos rectos paralelos, faja navy), el de MOÑITAS (almohadita redonda, moños de
// verdad, faja verde), EL FARDO de 20 (film transparente, se ven los paquetes) cerrado y abierto, y el pallet de Sergio
// =====================================================================================================
const FILM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.2, clearcoat: 1, clearcoatRoughness: 0.1, depthWrite: false });
const TAL = { w: 0.105, h: 0.31, d: 0.045 };
const fideoT = lienzo(256, 768, (x, w, h) => { x.fillStyle = "#c98f2c"; x.fillRect(0, 0, w, h); for (let i = 0; i < 13; i++) { const a = 4 + i * 19.4; x.fillStyle = "#f3cd72"; x.fillRect(a, 0, 13, h); x.fillStyle = "#ffe3a0"; x.fillRect(a + 3, 0, 4, h); } });
const tallT = lienzo(400, 420, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(0, 16, w, 10); x.fillRect(0, h - 26, w, 10); x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "TALLARINES", 900, 92, w - 24); x.fillText("TALLARINES", w / 2, h * 0.4); x.fillStyle = "#5ce611"; x.font = F(800, 64); x.fillText("500 g", w / 2, h * 0.7); });
const FID_M = new THREE.MeshStandardMaterial({ map: fideoT, roughness: 0.45 }), TALL_M = new THREE.MeshStandardMaterial({ map: tallT, roughness: 0.55 }), FID_L = mat(0xe8bb5c, 0.5);
function crearTallarines() {
  const g = new THREE.Group(), { w, h, d } = TAL;
  // el haz: un fondo con la textura y cilindros finos con volumen adelante
  g.add(mesh(new THREE.BoxGeometry(w * 0.86, h * 0.9, d * 0.6), [FID_L, FID_L, FID_L, FID_L, FID_M, FID_M], 0, 0, 0));
  const c = new THREE.CylinderGeometry(0.0042, 0.0042, h * 0.92, 6); const cm = mat(0xf6d27a, 0.4);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) g.add(mesh(c, cm, -w * 0.38 + i * w * 0.095, (i % 3 - 1) * 0.004, s * d * 0.32));
  g.add(mesh(rbox(w * 1.01, h * 0.36, d * 1.02, 0.012, 2), [M.navy2, M.navy2, M.navy2, M.navy2, TALL_M, TALL_M], 0, -h * 0.02, 0));
  const film = new THREE.Mesh(rbox(w, h, d, 0.014, 2), FILM); film.renderOrder = 4; g.add(film);
  for (const s of [-1, 1]) g.add(mesh(rbox(w * 1.02, 0.02, d * 0.35, 0.004, 1), mat(0xf3f1e8, 0.4), 0, s * h * 0.5, 0));
  g.userData.tam = [w, h, d]; return g;
}
const MON_ = { w: 0.2, h: 0.21, d: 0.09 };
const monT = lienzo(640, 230, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 12); x.fillRect(0, h - 12, w, 12); x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MOÑITAS", 900, 118, w - 150); x.fillText("MOÑITAS", w / 2, h / 2 + 4); });
const monoGeo = (() => {   // (r1) el moñito: dos alas con el borde ondulado, fruncidas en el pellizco (la masa se pliega al medio)
  const A = 0.0255, B = 0.0185, nx = 14, ny = 9, pos = [], idx = [];
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
    const u = (i / nx) * 2 - 1, v = (j / ny) * 2 - 1, au = Math.abs(u), alto = B * (0.17 + 0.83 * Math.pow(au, 0.9));
    const x = u * A + Math.sign(u) * (au > 0.99 ? 0.0011 * Math.cos(j * Math.PI) : 0), y = v * alto, z = 0.0042 * Math.cos(v * Math.PI * 1.5) * (1 - au) + 0.002 * Math.sin(v * 2.2) * au * Math.sign(u);
    pos.push(x, y, z);
  }
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const a = i * (ny + 1) + j, b = a + ny + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
})();
function crearMonitas() {
  const g = new THREE.Group(), { w, h, d } = MON_, ms = [mat(0xffdf8c, 0.5, { side: THREE.DoubleSide }), mat(0xf7cd68, 0.55, { side: THREE.DoubleSide })];
  // la almohadita: una superelipse (redondeada, no una bola); adentro, los moños en tres capas
  const forma = (kx, ky, kz) => { const e = new THREE.SphereGeometry(1, 36, 24), p = e.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.62); p.setXYZ(i, f(x) * kx, f(y) * ky, z * kz); } e.computeVertexNormals(); return e; };
  g.add(mesh(forma(w * 0.44, h * 0.44, d * 0.3), mat(0xe6b654, 0.7), 0, 0, 0));
  semilla = 23; const PELL = mat(0xd99f3c, 0.55);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) {
    const x = (k - 1.5) * 0.047 + (i % 2 ? 0.01 : -0.01), y = -0.014 + i * 0.0305; if (Math.abs(x) > w * 0.38 || y > h * 0.42) continue;
    const r = Math.sqrt(Math.max(0.12, 1 - Math.pow(Math.abs(x) / (w * 0.49), 3) - Math.pow(Math.abs(y) / (h * 0.49), 3)));
    const m = mesh(monoGeo, ms[(i + k) % 2], x, y, s * (d * 0.36 * r + 0.002 * ((i * 2 + k) % 3))); m.rotation.set((az() - 0.5) * 0.2, (s < 0 ? Math.PI : 0) + (az() - 0.5) * 0.2, (az() - 0.5) * 1.1 + ((i + k) % 2 ? 0.35 : -0.35)); g.add(m);
    const pz = mesh(new THREE.CapsuleGeometry(0.0021, 0.0052, 3, 8), PELL, 0, 0, 0.0042); m.add(pz);
  }
  const fm = new THREE.MeshStandardMaterial({ map: monT, roughness: 0.55 });
  for (const s of [-1, 1]) { const f = new THREE.PlaneGeometry(w * 0.98, h * 0.33, 18, 1), p = f.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, d * 0.53 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(p.getX(i)) / (w * 0.5), 3.4)))); f.computeVertexNormals(); const m = mesh(f, fm, 0, -h * 0.265, 0); if (s < 0) m.rotation.y = Math.PI; g.add(m); }
  const film = new THREE.Mesh(forma(w * 0.5, h * 0.49, d * 0.52), FILM); film.renderOrder = 4; g.add(film);
  for (const s of [-1, 1]) g.add(mesh(rbox(w * 0.98, 0.018, 0.012, 0.004, 1), mat(0xf3f1e8, 0.4), 0, s * h * 0.5, 0));
  g.userData.tam = [w, h, d]; return g;
}
// el fardo: 20 paquetes acostados (2 a lo largo × 5 de alto × 2 de fondo), film con brillo y la faja crema
const FAR = { w: 0.66, h: 0.44, d: 0.24 };
const fardoT = lienzo(560, 760, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 26, w, 14); x.fillRect(0, h - 40, w, 14); x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "FIDEOS", 900, 150, w - 60); x.fillText("FIDEOS", w / 2, h * 0.27); x.font = F(900, 200); x.fillText("× 20", w / 2, h * 0.52); x.fillStyle = "#3fa60a"; x.font = F(900, 92); x.fillText("FARDO", w / 2, h * 0.78); });
function crearFardo(abierto = false) {
  const g = new THREE.Group(), base = crearTallarines(); base.children = base.children.filter((o) => o.material !== FILM);
  const fila = new THREE.Group();
  for (let k = 0; k < 5; k++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    if (abierto && k === 4 && i === 1 && j === 1) continue;
    const p = base.clone(); p.rotation.z = Math.PI / 2; p.scale.set(0.8, 1, 2.2); p.position.set((i - 0.5) * 0.325, 0.045 + k * 0.086, (j - 0.5) * 0.112); fila.add(p);
  }
  g.add(fila); sombras(fila); fusionar(fila);
  const fm = new THREE.MeshStandardMaterial({ map: fardoT, roughness: 0.6 }), cm = mat(C.cr, 0.6);
  if (!abierto) {
    g.add(mesh(new THREE.BoxGeometry(0.27, FAR.h + 0.008, FAR.d + 0.012), [cm, cm, cm, cm, fm, fm], 0, FAR.h / 2, 0));
    const f = new THREE.Mesh(rbox(FAR.w + 0.01, FAR.h + 0.006, FAR.d + 0.008, 0.03, 3), FILM); f.position.y = FAR.h / 2; f.renderOrder = 4; g.add(f);
  } else {
    g.add(mesh(new THREE.BoxGeometry(0.27, FAR.h * 0.76, FAR.d + 0.012), [cm, cm, cm, cm, fm, fm], 0, FAR.h * 0.38, 0));
    const f = new THREE.Mesh(rbox(FAR.w + 0.01, FAR.h * 0.76, FAR.d + 0.008, 0.02, 2), FILM); f.position.y = FAR.h * 0.38; f.renderOrder = 4; g.add(f);
    // el film rasgado: solapas irregulares paradas en el borde de arriba
    semilla = 5; const sm = FILM.clone(); sm.opacity = 0.42; sm.side = THREE.DoubleSide;
    for (let i = 0; i < 7; i++) { const s = new THREE.Shape(); s.moveTo(-0.05, 0); s.lineTo(0.05, 0); s.lineTo(0.02 + az() * 0.03, 0.05 + az() * 0.07); s.lineTo(-0.03, 0.03 + az() * 0.04); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), sm); m.position.set(-0.29 + i * 0.097, FAR.h * 0.76, (i % 2 ? 1 : -1) * FAR.d * 0.5); m.rotation.x = (i % 2 ? 1 : -1) * 0.5; m.renderOrder = 5; g.add(m); }
  }
  return g;
}
const fardo = crearFardo(false), fardoAb = crearFardo(true); scene.add(fardo, fardoAb);
const paqT = crearTallarines(), paqM = crearMonitas(); sombras(paqT); sombras(paqM); scene.add(paqT, paqM);
for (const p of [paqT, paqM]) p.traverse((o) => { if (o.material === FILM) { o.castShadow = false; o.receiveShadow = false; } });
// el pallet de Sergio (parte 2, cierre): fideos, arroz y aceite, con el cartel crema
const PALLET = new THREE.Group(); scene.add(PALLET);
{
  const g = new THREE.Group(); PALLET.add(g); cargaPallet(g, 3); while (g.children.length > 1) g.remove(g.children[1]);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const c = crearCajaAceite(); c.position.set((i - 0.5) * 0.49, 0.15 + CAJA_A.y / 2, (j - 1.5) * 0.25); g.add(c); }
  for (let k = 0; k < 3; k++) for (let i = 0; i < 2; i++) { const b = crearBolsaHarina(); b.position.set(-0.26 + i * 0.52, 0.15 + CAJA_A.y + 0.08 + k * 0.16, k % 2 ? -0.06 : 0.06); g.add(b); }
  sombras(g);
  for (const x of [-0.34, 0.34]) { const f = crearFardo(false); f.position.set(x, 0.15 + CAJA_A.y + 0.5, 0.05); PALLET.add(f); }
  const t = lienzo(1100, 460, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 22; x.strokeRect(14, 14, w - 28, h - 28); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 170); x.fillText("SERGIO", w / 2, 150); x.fillStyle = "#2f7a08"; ajustar(x, "4 CANTINAS", 900, 150, w - 120); x.fillText("4 CANTINAS", w / 2, 320); });
  const c = plano(1.0, 0.42, t, 0, 1.68, 0.12); PALLET.add(c); PALLET.add(caja(1.04, 0.46, 0.02, M.navy3, 0, 1.68, 0.105, 0.01)); for (const s of [-1, 1]) PALLET.add(caja(0.04, 0.6, 0.03, M.navy3, s * 0.4, 1.3, 0.09, 0.005));
}
// la bolsa de los mandados: rayas crema y verde, ABIERTA arriba; las dos asas se juntan en el puño (el origen es el puño)
const BOLSA = new THREE.Group(); scene.add(BOLSA);
{
  const t = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#3fa60a"; for (let i = 0; i < 4; i++) x.fillRect(i * 64 + 16, 0, 30, h); x.fillStyle = "#3fa60a"; x.fillRect(0, 0, w, 22); });
  const tm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, side: THREE.DoubleSide }), W = 0.27, H = 0.27, D = 0.15, top = -0.17, k = 0.84;
  const pared = (a, b, c, d2) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d2], 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2)); g.setIndex([0, 3, 1, 1, 3, 2]); g.computeVertexNormals(); BOLSA.add(mesh(g, tm)); };
  const T0 = (x, z) => [x * W / 2, top, z * D / 2], B0 = (x, z) => [x * W / 2 * k, top - H, z * D / 2 * k];
  pared(T0(-1, 1), T0(1, 1), B0(1, 1), B0(-1, 1)); pared(T0(1, -1), T0(-1, -1), B0(-1, -1), B0(1, -1)); pared(T0(1, 1), T0(1, -1), B0(1, -1), B0(1, 1)); pared(T0(-1, -1), T0(-1, 1), B0(-1, 1), B0(-1, -1));
  BOLSA.add(caja(W * k, 0.01, D * k, M.gd, 0, top - H + 0.01, 0, 0.003));
  for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([V3(-0.085, top - 0.03, s * D / 2), V3(-0.075, top + 0.06, s * D * 0.42), V3(-0.03, -0.012, s * 0.012), V3(0.03, -0.012, s * 0.012), V3(0.075, top + 0.06, s * D * 0.42), V3(0.085, top - 0.03, s * D / 2)]); BOLSA.add(mesh(new THREE.TubeGeometry(c, 30, 0.0085, 8), M.gd)); }
}
// el atril del celular (parte 2)
const ATRIL = new THREE.Group(); scene.add(ATRIL);
ATRIL.add(caja(0.2, 0.025, 0.16, M.navy3, 0, 0.0125, 0, 0.01)); { const e = caja(0.12, 0.26, 0.02, M.navy3, 0, 0.13, -0.045, 0.008); e.rotation.x = -0.22; ATRIL.add(e); } ATRIL.add(caja(0.17, 0.02, 0.05, M.g, 0, 0.035, 0.025, 0.008));
