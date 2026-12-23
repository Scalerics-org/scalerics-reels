// =====================================================================================================
// LO NUEVO DE taller-la-de-diez
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.22;   // los autos, un poco más grandes que en los otros talleres (Walter entra adentro)
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true, vano: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); autoG.scale.setScalar(S_AUTO); scene.add(autoG);
{ const v = new THREE.MeshStandardMaterial({ color: 0x9db4d6, roughness: 0.2, transparent: true, opacity: 0.16, depthWrite: false }); autoW.userData.para.material = v; }   // se ve a Walter al volante
const CARW = { x: 0.55, z: -1.9 };          // el lugar al lado del elevador
const H_ELEV = 2.02;                          // la altura de los brazos con el auto de Graciela arriba
const Y_GRAC = H_ELEV + 0.17 - 0.255 * S_AUTO;
const FRENTE_W = CARW.z + (autoW.userData.L / 2) * S_AUTO;   // la trompa del auto de Walter (z de mundo)
{ // los asientos de adelante del auto de Walter: bajos y separados (el bloque entero le tapaba la cara)
  const cab = autoW.userData.cab, b = cab.children.find((o) => o.isMesh && o.material === ML.interior && Math.abs(o.position.z - (autoW.userData.zA - 0.3)) < 0.01); cab.remove(b);
  cab.children.filter((o) => o.isMesh && o.geometry.type === "TorusGeometry").forEach((o) => (o.position.y = 0.84));   // el volante, abajo de la cara
  cab.add(caja(0.44, 0.5, 0.12, ML.interior, -0.34, 0.88, autoW.userData.zA - 0.42, 0.05)); cab.add(caja(0.44, 0.34, 0.12, ML.interior, 0.34, 0.8, autoW.userData.zA - 0.62, 0.05));
}
{ // el vano motor de Walter: más oscuro (las llaves se recortan), sin el soporte ni la barra de acero
  const v = autoW.userData.vano;
  for (const o of v.children.slice()) if (o.isMesh && o.material === M.acero) v.remove(o);
  v.add(caja(1.2, 0.08, 0.06, M.navy3, 0, 0.05, 0.43, 0.012));                          // el radiador
  v.children[0].material = mat(0x33425e, 0.85);                                          // el piso del vano
  for (const s of [-1, 1]) v.add(caja(0.05, 0.05, 0.9, mat(0xe6e4da, 0.5), s * 0.69, 0.02, 0, 0.01));
}
// la sombra de contacto debajo del auto de Walter
const SOMBRA_W = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); SOMBRA_W.rotation.x = -Math.PI / 2; SOMBRA_W.position.y = 0.012; SOMBRA_W.renderOrder = 2; autoW.add(SOMBRA_W);
// (r2) LA CARROCERÍA HUECA del auto de Walter (Q3 y Q3a, vista desde arriba): el vano hundido (el capó cierra encima del motor y de la
// llave sin atravesarlos) y el interior oscuro con piso, tablero y asientos (Walter sentado entero, no una cabeza sobre una chapa)
const HUECA = new THREE.Group(); autoW.add(HUECA); HUECA.visible = false;
const MACIZA = autoW.children[0];
{
  const { W, L, zA } = autoW.userData, cc = MACIZA.material, osc = mat(0x141d30, 0.95), z0 = -0.55, y = 0.53;
  for (const s of [-1, 1]) { HUECA.add(caja(0.09, 0.5, L - 0.1, cc, s * (W / 2 - 0.045), y, 0, 0.04)); HUECA.add(caja(0.02, 0.46, L - 0.3, osc, s * (W / 2 - 0.098), y - 0.01, 0, 0.004)); }
  HUECA.add(caja(W, 0.5, 0.13, cc, 0, y, L / 2 - 0.065, 0.05)); HUECA.add(caja(W - 0.18, 0.46, 0.02, osc, 0, y - 0.01, L / 2 - 0.138, 0.004));
  HUECA.add(caja(W, 0.5, z0 + L / 2, cc, 0, y, (z0 - L / 2) / 2, 0.06));                       // atrás, macizo
  HUECA.add(caja(W - 0.16, 0.03, L - 0.4, osc, 0, 0.32, 0.1, 0.004));                          // el piso
  HUECA.add(caja(W - 0.16, 0.012, z0 + L / 2 - 0.1, osc, 0, 0.786, (z0 - L / 2) / 2, 0.003)); HUECA.add(caja(W - 0.16, 0.48, 0.02, osc, 0, y, z0 + 0.01, 0.004));   // atrás, tapizado oscuro
  HUECA.add(caja(W - 0.16, 0.46, 0.05, osc, 0, y, zA - 0.0, 0.01));                             // la pared entre motor y cabina
  HUECA.add(caja(W - 0.17, 0.17, 0.2, M.navy2, 0, 0.76, zA - 0.09, 0.05));                      // el tablero
  HUECA.add(caja(W - 0.17, 0.05, 0.08, cc, 0, 0.765, zA + 0.03, 0.015));                        // la moldura al pie del parabrisas
  for (const s of [-1, 1]) HUECA.add(caja(0.5, 0.16, 0.46, M.navy3, s * 0.34, 0.5, zA - 0.62, 0.05));   // los almohadones
  sombras(HUECA);
}
const Y_VANO = autoW.userData.vano.position.y;
// (r2) la batería que se ve de frente en la pausa (P3h), en el borde de abajo: caja, bornes rojo y negro con sus cables, "12 V"
const BAT_H = new THREE.Group(); scene.add(BAT_H); BAT_H.visible = false;
{
  const t = lienzo(640, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 44, w, 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 130); x.fillText("12 V", w / 2, h * 0.42); x.font = F(900, 150); x.fillStyle = "#c7655b"; x.fillText("+", 80, h * 0.4); x.fillStyle = "#0b1220"; x.fillText("–", w - 80, h * 0.4); });
  BAT_H.add(caja(0.62, 0.3, 0.3, M.navy3, 0, 0.15, 0, 0.025)); BAT_H.add(caja(0.64, 0.05, 0.32, M.navy, 0, 0.31, 0, 0.015));
  const e = plano(0.5, 0.2, t, 0, 0.15, -0.152); e.rotation.y = Math.PI; BAT_H.add(e);
  for (const [s, c] of [[1, M.red], [-1, M.goma]]) { BAT_H.add(mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.07, 16), M.acero, s * 0.21, 0.365, 0)); BAT_H.add(caja(0.1, 0.045, 0.09, c, s * 0.21, 0.385, 0, 0.015)); BAT_H.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(s * 0.24, 0.385, 0), V3(s * 0.42, 0.42, 0.06), V3(s * 0.62, 0.28, 0.2), V3(s * 0.9, 0.12, 0.25)]), 20, 0.022, 8), c)); }
  sombras(BAT_H); BAT_H.position.set(0.55, 0.65, -0.5); BAT_H.scale.setScalar(0.85);
}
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
// la chapita con el código (verde de marca, un código de cuadraditos genérico): cuelga de la estrella. Solo parte 2.
const codT = lienzo(256, 256, (x, w) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, w); x.fillStyle = "#f6f5f0"; x.fillRect(30, 30, 196, 196); x.fillStyle = "#0b1220"; semilla = 1010; const c = 22; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if (az() > 0.5) x.fillRect(40 + i * c, 40 + j * c, c, c); for (const [a, b] of [[0, 0], [5, 0], [0, 5]]) { x.fillStyle = "#0b1220"; x.fillRect(40 + a * c, 40 + b * c, 3 * c, 3 * c); x.fillStyle = "#f6f5f0"; x.fillRect(40 + a * c + 14, 40 + b * c + 14, 3 * c - 28, 3 * c - 28); x.fillStyle = "#0b1220"; x.fillRect(40 + a * c + 24, 40 + b * c + 24, 3 * c - 48, 3 * c - 48); } });
const COD_M = new THREE.MeshStandardMaterial({ map: codT, roughness: 0.55 });
function crearChapita(t = 0.1) {
  const g = new THREE.Group(); const b = new THREE.Mesh(rbox(t, t, 0.012, 0.012, 2), [M.g, M.g, M.g, M.g, COD_M, COD_M]); b.position.y = -t * 0.62; g.add(b);
  const a = mesh(new THREE.TorusGeometry(t * 0.17, t * 0.035, 6, 16), M.acero, 0, 0, 0); g.add(a); return sombras(g);
}
const conChapita = (ll, t = 0.1) => { const c = crearChapita(t); c.position.set(0, -LL.L / 2 - LL.re - 0.004, 0.004); ll.add(c); ll.userData.chapita = c; return ll; };
// ---- EL PANEL DE SILUETAS: fondo crema, las siluetas navy con su número arriba, la herramienta colgada adelante. La "10" vacía
// (parte 1 entera y parte 2 de 9:31 a 9:56) o llena ----
const PANEL = { x0: -4.1, x1: -1.06, y0: 0.74, y1: 2.02, z: ZF + 0.14 };
const PANELG = new THREE.Group(); scene.add(PANELG);
const SLOT = {};                 // n -> { x, y, k, llave }
const SIL_M = mat(0x16243d, 0.95);
const CHAPS = [];                // las chapitas del panel (parte 2)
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
    const c = crearChapita(0.115); c.position.set(x, y - (LL.L / 2 + LL.re) * k - 0.004, z + 0.05); PANELG.add(c); CHAPS.push(c); SLOT[n].chapita = c;
  });
  // el número 10 dentro de su silueta vacía (crema sobre navy)
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.108, 0.081), new THREE.MeshBasicMaterial({ map: texNum(10, "#efeee5"), transparent: true, toneMapped: false })); p.position.set(SLOT[10].x, SLOT[10].y, z + 0.006); p.scale.setScalar(1.1); PANELG.add(p); }
  // a la izquierda: pinza, martillo y dos destornilladores (con su silueta, siempre colgados)
  const otra = (x, y, arma) => { const g = new THREE.Group(); arma(g); const s = g.clone(); s.traverse((o) => { if (o.isMesh) { o.material = SIL_M; } }); s.scale.set(1.12, 1.06, 0.05); s.position.set(x, y, z + 0.003); PANELG.add(s); g.position.set(x, y, z + 0.04); sombras(g); PANELG.add(g); const c = crearChapita(0.115); c.position.set(x, 1.04, z + 0.05); PANELG.add(c); CHAPS.push(c); };
  otra(-3.86, 1.46, (g) => { g.add(caja(0.045, 0.42, 0.035, M.madera, 0, -0.08, 0, 0.012)); g.add(caja(0.2, 0.075, 0.06, ACERO_L, 0, 0.17, 0, 0.014)); });
  otra(-3.6, 1.46, (g) => { g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.26, 10), ACERO_L, 0, -0.1, 0)); g.add(mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.18, 14), M.g, 0, 0.12, 0)); });
  otra(-3.36, 1.46, (g) => { for (const s of [-1, 1]) { const m = caja(0.034, 0.26, 0.03, M.gd, s * 0.045, -0.1, 0, 0.012); m.rotation.z = s * 0.16; g.add(m); const p = caja(0.034, 0.14, 0.03, ACERO_L, s * 0.012, 0.12, 0, 0.008); p.rotation.z = -s * 0.08; g.add(p); } });
}
// ---- el reloj en la columna derecha del elevador (de frente al taller) ----
const RELOJ = crearReloj(0.27); RELOJ.position.set(COL[1] + 0.04, 2.3, LZ + 0.24); scene.add(RELOJ);
// ---- las llaves de la historia ----
const LL_NUEVA = crearLlave(10); scene.add(LL_NUEVA);         // la que trae Maxi (con el precio colgando)
{
  const pT = lienzo(320, 200, (x, w, h) => { x.fillStyle = "#fbf8ec"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 104); x.fillText("$ 200", w / 2, h / 2 + 6, w - 40); });
  const e = new THREE.Group(); e.position.set(0, -LL.L / 2 - LL.re + 0.012, 0.01); LL_NUEVA.add(e);
  e.add(mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.05, 6), M.navy, 0, -0.022, 0));
  const pm = new THREE.MeshStandardMaterial({ map: pT, roughness: 0.8 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.094, 0.006), [M.cr, M.cr, M.cr, M.cr, pm, pm]); b.position.y = -0.09; b.castShadow = true; e.add(b); LL_NUEVA.userData.etiqueta = e;
}
const LL_COD = conChapita(crearLlave(10), 0.11); scene.add(LL_COD);   // la 10 de la parte 2
// las siete del motor de Walter (coordenadas del vano; [x, y, z, giro, inclinación]); la última cae
const MOTOR_LL = new THREE.Group(); autoW.userData.vano.add(MOTOR_LL);
const SIETE = [   // (vistas desde arriba con la cámara girada: arriba = +x. giro -π/2 = la boca hacia +x y el "10" derecho)
  { p: [-0.42, 0.14, 0.2], g: -1.25 },        // el filtro de aire
  { p: [-0.02, 0.236, -0.06], g: -1.72 },     // la tapa de válvulas
  { p: [-0.44, 0.18, -0.27], g: -1.85 },      // el depósito
  { p: [0.44, 0.235, -0.24], g: -1.4 },       // la batería
  { p: [-0.02, 0.11, 0.38], g: -1.62 },       // el radiador
  { p: [0.5, 0.05, 0.33], g: -1.9 },          // el piso del vano
  { p: [0.37, 0.05, 0.06], g: -1.2 },         // la que cae
];
SIETE.forEach((s, i) => { const l = crearLlave(10, { k: 1, m: BRILLO_L() }); l.userData.i = i; MOTOR_LL.add(l); s.l = l; });
function ponerSiete(t) {
  SIETE.forEach((s, i) => {
    const tc = i === 6 ? T.cae + 0.18 : T.cuenta + i * 0.09, u = sg(t, tc, tc + 0.16), k = 1.0 + 0.16 * Math.sin(Math.PI * u);
    let [x, y, z] = s.p, g = s.g, inc = 0;
    if (i === 6) { // cae desde el borde y rebota una vez
      const a = sg(t, T.cae, T.cae + 0.2), b = sg(t, T.cae + 0.2, T.cae + 0.38);
      y = a < 1 ? lerp(0.42, s.p[1], a * a) : s.p[1] + 0.07 * Math.sin(Math.PI * b); inc = a < 1 ? 0.5 * (1 - a) : 0.18 * Math.sin(Math.PI * b); g = s.g - 0.9 * (1 - a) + 0.12 * Math.sin(Math.PI * b); s.l.visible = t > T.cae - 0.02 || t < T.p3i;
    } else s.l.visible = true;
    s.l.position.set(x, y, z); s.l.rotation.set(-Math.PI / 2 + inc, 0, g, "YXZ"); s.l.scale.setScalar(k);
    s.l.traverse((o) => { if (o.isMesh && o.material.emissive) o.material.emissiveIntensity = 0.12 + 0.6 * Math.sin(Math.PI * u); });
  });
}
// el tapizado navy del lado de adentro del capó (se ve desde el motor)
autoW.userData.capot.add(caja(1.36, 0.02, 0.98, M.navy2, 0, -0.045, 0.52, 0.01));
for (const x of [-0.42, 0, 0.42]) autoW.userData.capot.add(caja(0.06, 0.025, 0.86, M.navy3, x, -0.055, 0.52, 0.01));
// ---- el lector de código (crema con franja verde) y su luz ----
const LECTOR = new THREE.Group(); scene.add(LECTOR);
{
  LECTOR.add(caja(0.05, 0.056, 0.15, M.cr2, 0, 0, 0.04, 0.016)); LECTOR.add(caja(0.052, 0.012, 0.12, M.g, 0, 0.03, 0.03, 0.004));
  const mg = caja(0.04, 0.12, 0.046, M.navy, 0, -0.07, -0.005, 0.012); mg.rotation.x = 0.38; LECTOR.add(mg);
  LECTOR.add(caja(0.014, 0.034, 0.02, M.g, 0, -0.035, 0.05, 0.004));
  LECTOR.add(caja(0.044, 0.04, 0.008, mat(0xc7655b, 0.3, { emissive: 0xc7655b, emissiveIntensity: 0.5 }), 0, 0.0, 0.116, 0.004));
  sombras(LECTOR); LECTOR.scale.setScalar(2.1);
}
const HAZ_L = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 6), new THREE.MeshBasicMaterial({ color: 0xff5a4a, toneMapped: false, transparent: true, opacity: 0.85 })); scene.add(HAZ_L);
const LINEA_L = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.012), new THREE.MeshBasicMaterial({ color: 0xff3b2a, toneMapped: false, side: THREE.DoubleSide })); scene.add(LINEA_L);
// ---- el destornillador de Óscar (mango verde, punta hacia +y): trabaja en la panza del auto ----
const DESTOR = new THREE.Group(); scene.add(DESTOR);
DESTOR.add(mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.2, 14), M.g, 0, 0, 0)); DESTOR.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.03, 14), M.navy, 0, 0.1, 0)); DESTOR.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.34, 10), ACERO_L, 0, 0.27, 0)); sombras(DESTOR);
// ---- el casco de Maxi (de taller-filtro) ----
function crearCasco() {
  const g = new THREE.Group();
  const cas = mesh(new THREE.SphereGeometry(0.355, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), mat(C.navy3, 0.3, { metalness: 0.1 })); cas.scale.set(1.0, 1.05, 1.08); g.add(cas);
  const borde = mesh(new THREE.TorusGeometry(0.338, 0.022, 8, 36).rotateX(Math.PI / 2), mat(C.navy, 0.5), 0, -0.065, 0); borde.scale.set(1.0, 1, 1.08); g.add(borde);
  g.add(mesh(new THREE.TorusGeometry(0.3, 0.018, 6, 36, Math.PI * 0.9).rotateX(Math.PI / 2).rotateY(Math.PI * 0.55), M.g, 0, 0.12, 0));
  const vis = mesh(new THREE.SphereGeometry(0.385, 24, 8, -0.75, 1.5, Math.PI * 0.44, 0.16), new THREE.MeshStandardMaterial({ color: C.cr, roughness: 0.4, side: THREE.DoubleSide }), 0, -0.035, 0.0); vis.scale.set(1, 1, 1.15); g.add(vis);
  return sombras(g);
}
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
