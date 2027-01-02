// =====================================================================================================
// EL CARTEL DEL DUEÑO: chapa crema con borde navy, "ATENDIDO POR / SU DUEÑO" y un retrato plano. h = Héctor (boina, lentes), r = Rubén (pelado,
// bigote). El mismo lienzo se ve de lejos en el encuadre madre y de cerca en el inserto de P2
// =====================================================================================================
const CD = { w: 0.7, h: 0.945 };
function retrato(x, cx, cy, k, quien) {   // k = radio de la cabeza
  const E = (a, b, rx, ry, c, r = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(cx + a * k, cy + b * k, rx * k, ry * k, r, 0, 7); x.fill(); };
  const L = (w, c) => { x.lineWidth = w * k; x.strokeStyle = c; x.lineCap = "round"; x.lineJoin = "round"; };
  const h = quien === "h", piel = h ? "#f2c9a8" : "#d9976c", pelo = h ? "#d3cfc6" : "#a9a6a0";
  x.save(); x.beginPath(); x.rect(cx - 2.2 * k, cy - 2 * k, 4.4 * k, 3.28 * k); x.clip();
  E(0, 1.98, 1.5, 0.98, h ? "#efeee5" : "#1f3254"); if (h) { L(0.07, "#16243d"); x.beginPath(); x.ellipse(cx, cy + 1.98 * k, 1.5 * k, 0.98 * k, 0, 0, 7); x.stroke(); }
  E(0, 1.02, 0.42, 0.34, piel); x.fillStyle = h ? "#16243d" : "#efeee5"; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * 0.06 * k, cy + 1.34 * k); x.lineTo(cx + s * 0.62 * k, cy + 1.02 * k); x.lineTo(cx + s * 0.66 * k, cy + 1.5 * k); x.closePath(); x.fill(); } x.restore();
  for (const s of [-1, 1]) { E(s * 0.98, 0.02, 0.2, 0.25, piel); E(s * 0.93, h ? -0.16 : -0.05, 0.17, h ? 0.3 : 0.42, pelo, s * 0.1); } E(0, 0, 1, 1, piel);
  for (const s of [-1, 1]) E(s * 0.6, 0.3, 0.17, 0.12, h ? "#dc8a78" : "#c8705a");
  for (const s of [-1, 1]) E(s * 0.36, -0.08, 0.105, 0.125, "#0b1220");
  L(0.13, h ? "#f4f1e8" : "#3f3630"); for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * 0.2 * k, cy - (h ? 0.44 : 0.4) * k); x.quadraticCurveTo(cx + s * 0.38 * k, cy - (h ? 0.54 : 0.52) * k, cx + s * 0.58 * k, cy - (h ? 0.42 : 0.38) * k); x.stroke(); }
  E(0, 0.2, 0.15, 0.13, h ? "#e3a888" : "#c9845a");
  if (h) {   // lentes redondos, boina navy inclinada, sonrisa
    L(0.075, "#16243d"); for (const s of [-1, 1]) { x.beginPath(); x.arc(cx + s * 0.37 * k, cy - 0.06 * k, 0.29 * k, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + s * 0.66 * k, cy - 0.1 * k); x.lineTo(cx + s * 0.97 * k, cy - 0.16 * k); x.stroke(); } x.beginPath(); x.moveTo(cx - 0.09 * k, cy - 0.1 * k); x.quadraticCurveTo(cx, cy - 0.17 * k, cx + 0.09 * k, cy - 0.1 * k); x.stroke();
    L(0.085, "#7a3a34"); x.beginPath(); x.arc(cx, cy + 0.3 * k, 0.37 * k, 0.5, Math.PI - 0.5); x.stroke();
    x.save(); x.translate(cx - 0.05 * k, cy - 0.78 * k); x.rotate(-0.14); x.fillStyle = "#1f3254"; x.beginPath(); x.ellipse(-0.08 * k, -0.1 * k, 1.24 * k, 0.45 * k, 0, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.ellipse(0.02 * k, 0.18 * k, 0.98 * k, 0.17 * k, 0, 0, 7); x.fill(); L(0.1, "#0b1220"); x.beginPath(); x.moveTo(-0.06 * k, -0.52 * k); x.lineTo(-0.02 * k, -0.68 * k); x.stroke(); x.restore();
  } else {   // pelado con brillo y bigote ancho
    x.globalAlpha = 0.5; E(-0.36, -0.68, 0.26, 0.11, "#ffffff", -0.5); x.globalAlpha = 1;
    x.fillStyle = "#625e59"; x.beginPath(); x.moveTo(cx, cy + 0.3 * k); x.bezierCurveTo(cx + 0.3 * k, cy + 0.18 * k, cx + 0.62 * k, cy + 0.34 * k, cx + 0.68 * k, cy + 0.6 * k); x.bezierCurveTo(cx + 0.4 * k, cy + 0.66 * k, cx + 0.16 * k, cy + 0.6 * k, cx, cy + 0.5 * k); x.bezierCurveTo(cx - 0.16 * k, cy + 0.6 * k, cx - 0.4 * k, cy + 0.66 * k, cx - 0.68 * k, cy + 0.6 * k); x.bezierCurveTo(cx - 0.62 * k, cy + 0.34 * k, cx - 0.3 * k, cy + 0.18 * k, cx, cy + 0.3 * k); x.fill();
    L(0.07, "#7a3a34"); x.beginPath(); x.moveTo(cx - 0.17 * k, cy + 0.72 * k); x.quadraticCurveTo(cx, cy + 0.79 * k, cx + 0.17 * k, cy + 0.72 * k); x.stroke();
  }
}
const cartT = (q) => lienzo(1480, 2000, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 56; x.strokeRect(28, 28, w - 56, h - 56);
  x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ATENDIDO POR", 900, 220, w - 270); x.fillText("ATENDIDO POR", w / 2, 270); ajustar(x, "SU DUEÑO", 900, 330, w - 270); x.fillText("SU DUEÑO", w / 2, 540);
  x.fillStyle = q === "h" ? "#b9cde0" : "#cfe6bd"; x.fillRect(56, 740, w - 112, h - 796); x.fillStyle = "#16243d"; x.fillRect(56, 728, w - 112, 20);
  retrato(x, w / 2, 1330, 400, q);
});
function crearCartelD(q) {
  const g = new THREE.Group(), t = cartT(q); g.add(caja(CD.w, CD.h, 0.03, M.cr, 0, 0, 0, 0.008)); const p = plano(CD.w, CD.h, t, 0, 0, 0.0165); p.material.emissive = new THREE.Color(0xffffff); p.material.emissiveMap = t; p.material.emissiveIntensity = 0.16; g.add(p);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.008, 12).rotateX(Math.PI / 2), M.gris, a * (CD.w / 2 - 0.016), b * (CD.h / 2 - 0.016), 0.02); g.add(c); }
  scene.add(g); return g;
}
const CART_H = crearCartelD("h"), CART_R = crearCartelD("r");
// =====================================================================================================
// EL DEPÓSITO (x = 0): la pared a la misma distancia que el frente del súper, para que el encuadre sea el mismo. Pared azul, piso crema
// =====================================================================================================
const DEP = new THREE.Group(); scene.add(DEP);
const PISO_M = mat(0xcbc5b0, 0.9), PARED_M = mat(0x5f7eab, 0.92);
{
  const piso = mesh(new THREE.PlaneGeometry(26, 22), PISO_M, 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; DEP.add(piso);
  DEP.add(cajaS(26, 10, 0.3, PARED_M, 0, 5, -3.15)); for (let x = -12; x <= 12; x += 0.8) DEP.add(cajaS(0.03, 10, 0.02, mat(0x54729c, 0.9), x, 5, -2.99));
  // la puerta corrediza de chapa clara, con su riel, donde cuelga el cartel
  DEP.add(cajaS(1.7, 2.5, 0.06, mat(0xcfd6de, 0.7), 0, 1.25, -2.95)); for (let i = 0; i < 6; i++) DEP.add(cajaS(1.7, 0.02, 0.02, mat(0xaab4c0, 0.7), 0, 0.3 + i * 0.42, -2.915)); DEP.add(cajaS(3.0, 0.1, 0.12, M.navy3, 0, 2.56, -2.92)); for (const s of [-1, 1]) DEP.add(cajaS(0.06, 2.5, 0.08, M.navy3, s * 0.85, 1.25, -2.94));
  // las estanterías a los costados, con cajas lisas
  for (const s of [-1, 1]) { const X = s * 1.95; for (const dx of [-0.85, 0.85]) DEP.add(cajaS(0.08, 4.6, 0.08, M.navy3, X + dx, 2.3, -2.45)); for (let k = 0; k < 4; k++) { DEP.add(cajaS(1.8, 0.08, 0.7, mat(C.gd, 0.6), X, 0.42 + k * 1.05, -2.65)); for (let i = 0; i < 3; i++) DEP.add(caja(0.5, 0.42 + 0.1 * ((i + k) % 2), 0.45, (i + k) % 3 ? M.kraft : M.cr2, X - 0.56 + i * 0.56, 0.46 + k * 1.05 + 0.21 + 0.05 * ((i + k) % 2), -2.6, 0.012)); } }
  for (let z = -2.6; z < 4; z += 1.3) DEP.add(cajaS(12, 0.004, 0.012, mat(0xb5af9a, 0.9), 0, 0.002, z)); for (let x = -3.9; x < 4; x += 1.3) DEP.add(cajaS(0.012, 0.004, 9, mat(0xb5af9a, 0.9), x, 0.002, 1)); { const l = mesh(new THREE.PlaneGeometry(12, 0.12), M.g, 0, 0.005, 0.35); l.rotation.x = -Math.PI / 2; l.castShadow = false; DEP.add(l); }
  fusionar(DEP);
}
// =====================================================================================================
// LA CALLE (x = 100): vereda de baldosas de 9 panes, el SÚPER HÉCTOR (de dist-cliente-grande, en x local 0) y CAFETERÍA
// MARTA (x local -9, con la persiana que baja); los vecinos; la calle hacia +z. El camión se estaciona en el cordón.
// =====================================================================================================
const CX = 100;
const CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const VER = 0.14;                                  // el alto de la vereda
const FZ = -3.0;                                   // el frente de las casas
const CAFX = -90;                                   // la cafetería (x local)
let persiana, cartelBanco, cartelBancoT;
{
  const calle = mesh(new THREE.PlaneGeometry(80, 14), M.asfalto, 0, 0, 6.5); calle.rotation.x = -Math.PI / 2; calle.castShadow = false; CAL.add(calle);
  for (let x = -38; x < 38; x += 3) { const r = mesh(new THREE.PlaneGeometry(1.4, 0.12), mat(0xe6e2cf, 0.8), x, 0.005, 6.4); r.rotation.x = -Math.PI / 2; r.castShadow = false; CAL.add(r); }
  const bal = lienzo(512, 512, (x, w, h) => {
    x.fillStyle = "#cfccc0"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#b3b0a4"; x.lineWidth = 14; x.strokeRect(0, 0, w, h);
    x.lineWidth = 8; x.strokeStyle = "#bdbaae";
    for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo((i * w) / 3, 10); x.lineTo((i * w) / 3, h - 10); x.stroke(); x.beginPath(); x.moveTo(10, (i * h) / 3); x.lineTo(w - 10, (i * h) / 3); x.stroke(); }
  });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(80 / 0.6, 3 / 0.6);
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), [M.cr3, M.cr3, new THREE.MeshStandardMaterial({ map: bal, roughness: 0.85 }), M.cr3, M.cr3, M.cr3], 0, VER / 2, FZ / 2));
  CAL.add(caja(80, VER + 0.02, 0.2, mat(0xa9a69a, 0.8), 0, VER / 2, 0.05, 0.03));   // el cordón
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), mat(0xc4c1b5, 0.9), 0, VER / 2, 14.5));
  // los vecinos (casas bajas de colores de la paleta): menos en el lugar del súper y de la cafetería
  const colores = [0xd9d7c9, 0xb9cde0, 0xd8c9a8, 0xe6e3d4, 0x9fb3c9, 0xd9d7c9, 0xc9b99a];
  const vecinos = (z0, cara, libres) => {
    let i = 0;
    for (let x = -38; x < 38; i++) {
      const w = 5 + (i % 3) * 1.5, h = 3.6 + ((i * 7) % 4) * 0.7;
      const choca = libres.find(([a, b]) => x + w > a && x < b);
      if (choca) { x = choca[1]; continue; }
      const cx = x + w / 2, m = mat(colores[i % colores.length], 0.9);
      CAL.add(caja(w - 0.1, h, 3, m, cx, h / 2, z0 + cara * -1.5, 0.02));
      CAL.add(caja(w - 0.05, 0.25, 3.1, M.navy3, cx, h + 0.1, z0 + cara * -1.5, 0.02));
      const vm = mat(0x2c4268, 0.3);
      for (const dx of [-w / 4, w / 4]) CAL.add(caja(1.0, 1.2, 0.05, vm, cx + dx, 1.7, z0 + cara * 0.03, 0.01));
      CAL.add(caja(0.9, 2.1, 0.05, M.navy3, cx, 1.05, z0 + cara * 0.035, 0.01));
      x += w;
    }
  };
  vecinos(FZ, 1, [[-4.2, 4.2], [CAFX - 3.2, CAFX + 3.2]]); vecinos(16.0, -1, []);
  const copaG = new THREE.IcosahedronGeometry(1, 0);
  for (const [x, z] of [[5.2, -0.55], [-13.8, -0.55], [14, -0.55], [-10, 14.0], [6, 14.0]]) {
    CAL.add(mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 8), mat(0x6b4f3a, 0.9), x, 1.3, z));
    const c = mesh(copaG, M.hoja, x, 3.1, z); c.scale.set(1.15, 1.0, 1.15); CAL.add(c);
    const c2 = mesh(copaG, mat(0x5d8846, 0.85), x + 0.4, 3.6, z - 0.2); c2.scale.setScalar(0.75); CAL.add(c2);
  }
}
// ---- EL SÚPER HÉCTOR: frente celeste, dos vidrieras con góndolas, doble puerta de vidrio, persiana, toldo a rayas,
// cartel crema "SÚPER HÉCTOR · AUTOSERVICIO" ----
const SUPER = new THREE.Group(); CAL.add(SUPER);
const PUERTA_S = { x0: -0.8, x1: 0.8, alto: 2.3 };
let hojasSuper = [], cartelSuper;
{
  const fm = mat(0xb9cde0, 0.9), zo = mat(C.navy3, 0.85);   // frente celeste pálido, zócalo navy
  const SW = 8, SH = 4.6;
  const tr = (x0, x1, y0, y1) => SUPER.add(caja(x1 - x0, y1 - y0, 0.3, fm, (x0 + x1) / 2, VER + (y0 + y1) / 2, FZ - 0.15, 0.01));
  tr(-SW / 2, -3.65, 0, SH); tr(3.65, SW / 2, 0, SH); tr(-1.05, -0.8, 0, SH); tr(0.8, 1.05, 0, SH);
  tr(-3.65, -1.05, 0, 0.55); tr(1.05, 3.65, 0, 0.55); for (const s of [-1, 1]) SUPER.add(cajaS(3.2, 0.5, 0.05, zo, s * 2.42, VER + 0.25, FZ + 0.02)); tr(-3.65, 3.65, 2.35, SH);
  SUPER.add(caja(SW + 0.2, 0.3, 3.4, M.navy3, 0, VER + SH + 0.15, FZ - 1.6, 0.02));
  // adentro: las góndolas (lienzo plano detrás del vidrio, con productos de colores planos)
  const gond = lienzo(1024, 512, (x, w, h) => {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    const cols = ["#5ce611", "#c9a46b", "#efeee5", "#b9cde0", "#1f3254", "#d8c9a8", "#c7655b"];
    for (let k = 0; k < 4; k++) { const y = 70 + k * 110; x.fillStyle = "#1f3254"; x.fillRect(0, y + 70, w, 16);
      for (let i = 0; i < 26; i++) { x.fillStyle = cols[(i * 3 + k * 5) % cols.length]; const hh = 40 + ((i * 7 + k) % 3) * 14; x.fillRect(10 + i * 39, y + 70 - hh, 30, hh); } }
    x.fillStyle = "rgba(31,50,84,0.18)"; x.fillRect(0, 0, w, h);
  });
  for (const [x0, x1] of [[-3.65, -1.05], [1.05, 3.65], [-0.8, 0.8]]) {
    const p = plano(x1 - x0, x0 === -0.8 ? 2.3 : 1.8, gond, (x0 + x1) / 2, VER + (x0 === -0.8 ? 1.15 : 1.45), FZ - 0.7); p.material.emissive = new THREE.Color(0xffffff); p.material.emissiveMap = gond; p.material.emissiveIntensity = 0.5; SUPER.add(p);
    if (x0 !== -0.8) { const v = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 1.8), M.vidrio); v.position.set((x0 + x1) / 2, VER + 1.45, FZ - 0.02); v.renderOrder = 3; SUPER.add(v); SUPER.add(caja(x1 - x0, 0.06, 0.08, M.navy, (x0 + x1) / 2, VER + 0.57, FZ, 0.01)); }
  }
  // el piso de adentro y las paredes del hueco de la puerta (que no se vea el vacío)
  const pa = mesh(new THREE.PlaneGeometry(8, 1.0), mat(0xd9d7c9, 0.8), 0, VER + 0.005, FZ - 0.5); pa.rotation.x = -Math.PI / 2; SUPER.add(pa);
  // la doble puerta de vidrio (dos hojas que se abren hacia adentro)
  for (const s of [-1, 1]) {
    const h = new THREE.Group(); h.position.set(s * 0.8, VER, FZ - 0.05); SUPER.add(h);
    h.add(caja(0.8, 2.28, 0.05, M.edge, -s * 0.4, 1.14, 0, 0.01));
    const vh = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 2.0), mat(0xb9cde0, 0.15, { transparent: true, opacity: 0.35 })); vh.position.set(-s * 0.4, 1.16, 0.03); vh.renderOrder = 4; h.add(vh);
    h.add(caja(0.04, 0.45, 0.06, M.gris, -s * 0.72, 1.05, 0.05, 0.01));
    h.userData.s = s; hojasSuper.push(h);
  }
  // la persiana enrollada arriba
  SUPER.add(caja(7.4, 0.24, 0.32, mat(0x8d97a8, 0.5, { metalness: 0.2 }), 0, VER + 2.48, FZ + 0.05, 0.08));
  // el toldo a rayas navy y crema (inclinado), con el faldón
  for (let i = 0; i < 20; i++) { const w = 7.6 / 20, x = -3.8 + w * (i + 0.5), m = i % 2 ? M.cr : M.navy3; const q = cajaS(w, 0.04, 1.35, m, x, VER + 2.72, FZ + 0.62); q.rotation.x = 0.32; SUPER.add(q); SUPER.add(cajaS(w, 0.24, 0.03, m, x, VER + 2.4, FZ + 1.27)); }
  for (const s of [-1, 1]) { const b = mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.4, 6), M.navy, s * 3.7, VER + 2.68, FZ + 0.62); b.rotation.x = Math.PI / 2 - 0.32; SUPER.add(b); }
  // el cartel crema
  const cart = lienzo(1400, 260, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SÚPER HÉCTOR", 900, 138, w - 140); x.fillText("SÚPER HÉCTOR", w / 2, h * 0.4); x.font = F(800, 66); x.fillStyle = "#3a5a2c"; x.fillText("AUTOSERVICIO", w / 2, h * 0.83);
  });
  const cp = plano(3.9, 0.72, cart, 0, VER + 3.85, FZ + 0.02); /* (r1) más angosto: entra entero en el plano general */ cp.material.emissive = new THREE.Color(0xffffff); cp.material.emissiveMap = cart; cp.material.emissiveIntensity = 0.2; cp.renderOrder = 2; SUPER.add(cp); cartelSuper = cp;
  sombras(SUPER);
  SUPER.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
}

// =====================================================================================================
// EL CAMIÓN (x = 200): solo el costado crema, quieto, atrás de Rubén y el Ruso. Letras navy
// =====================================================================================================
const KX = 200, CAMG = new THREE.Group(); CAMG.position.x = KX; scene.add(CAMG);
{
  const pi = mesh(new THREE.PlaneGeometry(40, 30), mat(0xc4c1b5, 0.92), 0, 0, 0); pi.rotation.x = -Math.PI / 2; pi.castShadow = false; CAMG.add(pi);
  const Z = -1.7, L = 7.0, P = 0.86, H = 3.6; CAMG.add(caja(L, H, 0.3, mat(0xefeee5, 0.7), 0, P + H / 2, Z - 0.15, 0.03)); CAMG.add(cajaS(L, 0.14, 0.34, M.navy3, 0, P - 0.05, Z - 0.15)); CAMG.add(cajaS(L - 0.1, 0.13, 0.02, M.g, 0, P + 0.24, Z + 0.01));
  for (const x of [-1.9, 1.9]) { CAMG.add(mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.3, 28).rotateX(Math.PI / 2), M.goma, x, 0.48, Z - 0.1)); CAMG.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.32, 20).rotateX(Math.PI / 2), M.cr3, x, 0.48, Z - 0.1)); }
  CAMG.add(cajaS(L, 0.5, 0.1, M.navy2, 0, 0.55, Z - 0.6));
  const t = lienzo(1400, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA", 900, 260, w - 40); x.fillText("DISTRIBUIDORA", w / 2, 150); ajustar(x, "RUBÉN", 900, 400, w - 120); x.fillText("RUBÉN", w / 2, 430); });
  const p = plano(1.62, 0.717, t, 0, 2.33, Z + 0.012); CAMG.add(p); for (let x = -3.2; x <= 3.2; x += 1.28) CAMG.add(cajaS(0.02, H - 0.2, 0.012, M.cr2, x + 0.64 * 0, P + H / 2, Z + 0.004)); sombras(CAMG);
}
