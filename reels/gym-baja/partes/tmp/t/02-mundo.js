
// =====================================================================================================
// LA RECEPCIÓN DE "ESTUDIO MAURO"
// =====================================================================================================
const C2 = { pared: 0x0b1220, lado: 0x16243d, piso: 0x3a3f4a, verdeA: 0x365f28 };
M.grafito = mat(C2.piso, 0.9); M.verdeA = mat(C2.verdeA, 0.7); M.acero = mat(0xb4bac2, 0.35, { metalness: 0.55 }); M.interior = mat(0x0e1626, 0.9);
M.tira = new THREE.MeshBasicMaterial({ color: 0x5ce611 }); M.panel = new THREE.MeshBasicMaterial({ color: 0xf3f1e6 });
const SET = new THREE.Group(); scene.add(SET);
const XL = -3.4, XR = 3.4, ZL = -1.3, ZS = 4.0, HW = 3.1;     // paredes de los costados; el frente de los lockers; la pared del cartel
const LK = { w: 0.42, h: 0.6, d: 0.44, y0: 0.2, x0: -0.63, cols: 5, filas: 3 };   // el 12 (fila del medio, 2ª columna) queda en x = 0
const ZW = ZL - LK.d - 0.02;                                   // la pared del fondo
const MOS = { x0: -1.75, x1: 1.2, z0: 0.42, z1: 0.98, alto: 1.02 };   // el mostrador (los socios del lado -z)
const Y = MOS.alto;
const lkX = (c) => LK.x0 + LK.w * (c + 0.5), lkY = (f) => LK.y0 + LK.h * (2 - f + 0.5);   // fila 0 arriba
const lkDe = (n) => [Math.floor((n - 6) / 5), (n - 6) % 5];
const L12 = { x: lkX(1), y: lkY(1) };
const numT = {};
const numTex = (n) => (numT[n] ??= lienzo(300, 200, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.font = F(800, 168); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(n), w / 2, h / 2 + 10); }));
// una puerta de locker: el pivote en la bisagra (borde izquierdo); abre hacia afuera (+z) girando a la izquierda
function crearPuerta(n, conCandado = false) {
  const g = new THREE.Group(), w = LK.w - 0.03, h = LK.h - 0.03;
  g.add(caja(w, h, 0.022, M.navy3, w / 2, 0, 0, 0.012));
  for (let k = 0; k < 3; k++) g.add(caja(0.2, 0.014, 0.006, M.navy, w / 2, h / 2 - 0.06 - k * 0.034, 0.011, 0.003));
  g.add(caja(0.27, 0.18, 0.008, M.cr, w / 2, 0.02, 0.012, 0.012));
  g.add(plano(0.25, 0.165, numTex(n), w / 2, 0.02, 0.0172, true));
  if (!conCandado) g.add(caja(0.022, 0.11, 0.03, M.acero, w - 0.035, -0.17, 0.024, 0.008));
  else {
    // el pasador de chapa y el candado (cuerpo verde apagado, arco plateado): el único de toda la pared
    g.add(caja(0.09, 0.05, 0.008, M.acero, w - 0.03, -0.15, 0.014, 0.004));
    const c = new THREE.Group(); c.position.set(w - 0.035, -0.215, 0.03); g.add(c);
    c.add(caja(0.105, 0.085, 0.034, M.verdeA, 0, -0.01, 0, 0.012));
    const arco = mesh(new THREE.TorusGeometry(0.03, 0.0085, 8, 20, Math.PI), M.acero, 0, 0.034, 0); c.add(arco);
    for (const s of [-1, 1]) c.add(mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.02, 8), M.acero, s * 0.03, 0.03, 0));
    c.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 12).rotateX(Math.PI / 2), M.navy, 0, -0.018, 0.018));
    g.userData.candado = c;
  }
  return sombras(g);
}
const PUERTAS = {};          // las que se mueven: 7, 11, 12, 13, 17
const MOVILES = [7, 11, 12, 13, 17];
{
  // el piso de goma grafito con las juntas navy (baldosas de 1 m)
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#3a3f4a"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f2533"; x.fillRect(0, 0, w, 10); x.fillRect(0, 0, 10, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(XR - XL, ZS - ZW);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZS - ZW), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZW + ZS) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, x, z, ry, m) => { const p = mesh(new THREE.PlaneGeometry(w, HW), m, x, HW / 2, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  pared(XR - XL, 0, ZW, 0, mat(C2.pared, 0.85)); pared(XR - XL, 0, ZS, Math.PI, mat(C2.pared, 0.85));
  pared(ZS - ZW, XL, (ZW + ZS) / 2, Math.PI / 2, mat(C2.lado, 0.85)); pared(ZS - ZW, XR, (ZW + ZS) / 2, -Math.PI / 2, mat(C2.lado, 0.85));
  const te = mesh(new THREE.PlaneGeometry(XR - XL, ZS - ZW), new THREE.MeshBasicMaterial({ color: 0x1f3254 }), 0, HW, (ZW + ZS) / 2); te.rotation.x = Math.PI / 2; te.castShadow = false; SET.add(te);
  // la franja diagonal crema de la sala (el mismo estudio de gym-cupo), en la pared del fondo y en la del cartel
  const franja = (z, s, x0, y0) => { const f = mesh(new THREE.PlaneGeometry(11, 0.6), mat(0xefeee5, 0.85), x0, y0, z); f.rotation.set(0, s > 0 ? 0 : Math.PI, s * 0.42); f.castShadow = false; SET.add(f); };
  franja(ZW + 0.006, 1, -0.2, 1.9); franja(ZS - 0.006, -1, 0.3, 1.35);
  // la tira de luz verde arriba de las dos paredes
  for (const z of [ZW + 0.04, ZS - 0.04]) { const b = mesh(new THREE.BoxGeometry(XR - XL, 0.06, 0.06), M.tira, 0, HW - 0.16, z); b.castShadow = false; SET.add(b); }
  // ---- la pared de lockers: 3 filas x 5 columnas, numerados 6-20 ----
  const LW = LK.w * LK.cols, LH = LK.h * LK.filas, cx = LK.x0 + LW / 2, zc = ZL - LK.d / 2;
  SET.add(caja(LW + 0.04, LK.y0, LK.d - 0.04, M.navy, cx, LK.y0 / 2, zc - 0.02, 0.01));                    // el zócalo
  SET.add(caja(LW + 0.04, LH + 0.04, 0.02, M.interior, cx, LK.y0 + LH / 2, ZL - LK.d + 0.01, 0.005));     // el fondo
  for (let i = 0; i <= LK.cols; i++) SET.add(caja(0.026, LH + 0.04, LK.d, M.navy2, LK.x0 + i * LK.w, LK.y0 + LH / 2, zc, 0.006));
  for (let j = 0; j <= LK.filas; j++) SET.add(caja(LW + 0.04, 0.026, LK.d, M.navy2, cx, LK.y0 + j * LK.h, zc, 0.006));
  SET.add(caja(LW + 0.1, 0.05, LK.d + 0.04, M.cr, cx, LK.y0 + LH + 0.04, zc, 0.012));                       // la tapa crema
  for (let f = 0; f < LK.filas; f++) for (let c = 0; c < LK.cols; c++) {
    const n = 6 + f * 5 + c, p = crearPuerta(n, n === 12);
    p.position.set(LK.x0 + c * LK.w + 0.015, lkY(f), ZL + 0.004);
    if (MOVILES.includes(n)) { PUERTAS[n] = p; scene.add(p); } else SET.add(p);
  }
  // arriba de los lockers: toallas enrolladas y dos botellas (del estudio)
  for (const [x, c] of [[0.55, M.cr], [0.67, M.g], [0.79, M.cr], [0.61, M.cr], [0.73, M.cr]]) { const r = mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.3, 16).rotateX(Math.PI / 2), c, x, LK.y0 + LH + 0.12 + (x === 0.61 || x === 0.73 ? 0.1 : 0), zc); SET.add(r); }
  // el banco crema a la izquierda de los lockers
  SET.add(caja(0.95, 0.07, 0.36, M.cr, -1.3, 0.46, ZL - 0.2, 0.02)); for (const s of [-1, 1]) SET.add(caja(0.06, 0.44, 0.3, M.navy3, -1.3 + s * 0.38, 0.22, ZL - 0.2, 0.01));
  // la puerta de vidrio esmerilado a la sala (a la derecha de los lockers): marco navy, manija verde
  { const px = 2.15, pw = 0.95, ph = 2.1;
    SET.add(caja(pw + 0.16, ph + 0.1, 0.08, M.navy3, px, (ph + 0.1) / 2, ZW + 0.03, 0.01));
    SET.add(caja(pw, ph - 0.04, 0.05, mat(0xe9e6da, 0.35), px, ph / 2, ZW + 0.06, 0.01));
    SET.add(caja(0.05, 0.3, 0.06, M.g, px - pw / 2 + 0.12, 1.05, ZW + 0.11, 0.015)); }
  // ---- el mostrador: mesada crema, cuerpo navy3, el canto verde; del lado de adentro (el que ve la cámara de la parte 1),
  // un nicho con toallas enrolladas y botellas ----
  const L = MOS.x1 - MOS.x0, mx = (MOS.x0 + MOS.x1) / 2, P = MOS.z1 - MOS.z0, zc2 = (MOS.z0 + MOS.z1) / 2;
  SET.add(caja(L + 0.08, 0.06, P + 0.08, M.cr, mx, Y - 0.03, zc2, 0.015));
  SET.add(caja(L, Y - 0.06, P - 0.06, M.navy3, mx, (Y - 0.06) / 2, zc2, 0.02));
  SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.1, MOS.z0 + 0.005, 0.008)); SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.1, MOS.z1 - 0.005, 0.008));
  SET.add(caja(L - 0.2, 0.3, 0.02, M.cr, mx, 0.5, MOS.z0 + 0.022, 0.008));                                  // la banda crema del frente (lado socios)
  SET.add(caja(L - 0.3, 0.5, 0.03, M.interior, mx, 0.56, MOS.z1 - 0.025, 0.01));                           // el nicho (lado de adentro)
  SET.add(caja(L - 0.3, 0.03, 0.2, M.cr2, mx, 0.32, MOS.z1 + 0.04, 0.008));
  for (let i = 0; i < 9; i++) { const x = mx - 1.05 + i * 0.16; const r = mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.16, 16).rotateX(Math.PI / 2), i % 3 === 1 ? M.g : M.cr, x, 0.4 + (i % 2) * 0.0, MOS.z1 + 0.04); SET.add(r); }
  for (let i = 0; i < 4; i++) { const x = mx + 0.55 + i * 0.13; SET.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 14), i % 2 ? M.verdeA : M.cr, x, 0.435, MOS.z1 + 0.04)); SET.add(mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.04, 12), M.navy, x, 0.555, MOS.z1 + 0.04)); }
  // ---- la pared del cartel (detrás del mostrador): ESTUDIO MAURO en Lexend 900, un estante con botellas ----
  const cartelT = lienzo(1200, 520, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 26, w, 26); x.fillStyle = "#efeee5"; x.font = F(900, 200); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ESTUDIO", w / 2, 140); x.fillText("MAURO", w / 2, 350); });
  { const c = new THREE.Group(); c.position.set(-0.35, 2.3, ZS - 0.05); c.rotation.y = Math.PI; SET.add(c); c.add(caja(1.66, 0.74, 0.05, M.navy3, 0, 0, -0.01, 0.02)); c.add(plano(1.56, 0.676, cartelT, 0, 0, 0.02, true)); }
  SET.add(caja(1.5, 0.04, 0.24, M.cr, 1.5, 1.45, ZS - 0.14, 0.01));
  for (let i = 0; i < 6; i++) { const x = 0.95 + i * 0.22; SET.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 14), i % 3 === 0 ? M.g : i % 3 === 1 ? M.cr : M.verdeA, x, 1.58, ZS - 0.14)); SET.add(mesh(new THREE.CylinderGeometry(0.028, 0.036, 0.045, 12), M.navy, x, 1.71, ZS - 0.14)); }
}
fusionar(SET);
// la apertura de las puertas móviles (0 cerrada … 1 abierta ~100°)
const abrirPuerta = (n, u) => { PUERTAS[n].rotation.y = -1.75 * u; };
// el reloj digital verde (de gym-cupo), en la pared del fondo, a la izquierda de los lockers
const relojT = lienzo(640, 240, () => {});
function dibujarReloj(x, W, H, hh, mm) {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, H);
  const seg = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
  const dig = (d, ox) => {
    const w = 110, h = 190, t = 22, y0 = 25;
    const S2 = { a: [ox + t, y0, w - 2 * t, t], b: [ox + w - t, y0 + t, t, h / 2 - t * 1.5], c: [ox + w - t, y0 + h / 2 + t / 2, t, h / 2 - t * 1.5], d: [ox + t, y0 + h - t, w - 2 * t, t], e: [ox, y0 + h / 2 + t / 2, t, h / 2 - t * 1.5], f: [ox, y0 + t, t, h / 2 - t * 1.5], g: [ox + t, y0 + h / 2 - t / 2, w - 2 * t, t] };
    for (const k of "abcdefg") { x.fillStyle = seg[d].includes(k) ? "#5ce611" : "#16243d"; const [a, b, c, e] = S2[k]; x.fillRect(a, b, c, e); }
  };
  const s = String(hh).padStart(2, "0") + String(mm).padStart(2, "0");
  dig(+s[0], 40); dig(+s[1], 170); dig(+s[2], 350); dig(+s[3], 480);
  x.fillStyle = "#5ce611"; x.fillRect(306, 80, 24, 24); x.fillRect(306, 150, 24, 24);
}
const RELOJ = new THREE.Group(); RELOJ.position.set(-1.3, 1.55, ZW + 0.05); scene.add(RELOJ);
{ RELOJ.add(caja(0.86, 0.36, 0.06, M.navy3, 0, 0, -0.02, 0.02)); RELOJ.add(plano(0.77, 0.29, relojT, 0, 0, 0.012, true)); }
let cReloj = "";
function ponerReloj(hh, mm) { const k = `${hh}:${mm}`; if (k === cReloj) return; cReloj = k; dibujarReloj(relojT.userData.x, 640, 240, hh, mm); relojT.needsUpdate = true; }

// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
// ---- la banana: un tubo curvo de seis caras que se afina en las puntas, con el cabito y la punta oscura. negra: cáscara
// casi negra con vetas marrones; amarilla: de feria. pelada: la mitad de arriba es la pulpa y tres tiras de cáscara caen ----
function crearBanana({ negra = false, pelada = false } = {}) {
  const g = new THREE.Group();
  const L = 0.2, R = 0.021, N = 22, K = 6, curva = 1.25;                      // largo, radio, anillos, caras, radianes del arco
  const rad = L / curva;
  const pos = [], col = [], idx = [];
  const cAm = new THREE.Color(0xf0c62e), cAm2 = new THREE.Color(0xd9a520), cVe = new THREE.Color(0x8a9a2e), cNe = new THREE.Color(0x221b18), cMa = new THREE.Color(0x4a3222), cPu = new THREE.Color(0xf3ead2);
  semilla = negra ? 23 : 5;
  for (let i = 0; i <= N; i++) {
    const u = i / N, a = (u - 0.5) * curva;
    const cxp = Math.sin(a) * rad, cyp = (1 - Math.cos(a)) * rad;             // el eje: un arco en el plano x-y (cóncavo hacia arriba)
    const tx = Math.cos(a), ty = Math.sin(a);                                 // la tangente
    const pel = pelada && u > 0.52;
    let r = R * Math.pow(Math.sin(Math.min(1, u * 1.0 + 0.06) * Math.PI * 0.94 + 0.09), 0.55) * (pel ? 0.78 : 1);
    if (u > 0.94) r *= pel ? 0.75 : 0.5;
    for (let j = 0; j < K; j++) {
      const b = (j / K) * Math.PI * 2, nx = -ty * Math.cos(b), ny = tx * Math.cos(b), nz = Math.sin(b);
      pos.push(cxp + nx * r, cyp + ny * r, nz * r * 0.92);
      let c;
      if (pel) c = cPu;
      else if (negra) c = az() < 0.3 ? cMa : cNe;
      else c = u < 0.08 || u > 0.93 ? cVe : az() < 0.12 ? cAm2 : cAm;
      col.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i * K + j, b = i * K + ((j + 1) % K), c = a + K, d = b + K; idx.push(a, c, b, b, c, d); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx);
  const flat = geo.toNonIndexed(); flat.computeVertexNormals();
  const cuerpo = new THREE.Mesh(flat, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: negra ? 0.75 : 0.5, flatShading: true })); g.add(cuerpo);
  const punta = (u, largo, r0, r1, color) => { const a = (u - 0.5) * curva, s = u < 0.5 ? -1 : 1; const m = mesh(new THREE.CylinderGeometry(r1, r0, largo, 6), mat(color, 0.8), Math.sin(a) * rad + s * Math.cos(a) * largo * 0.5, (1 - Math.cos(a)) * rad + s * Math.sin(a) * largo * 0.5, 0); m.rotation.z = a - s * Math.PI / 2; g.add(m); };
  punta(0, 0.03, 0.0085, 0.007, negra ? 0x3a2a1c : 0x7a6a2a);                 // el cabito
  if (!pelada) punta(1, 0.008, 0.007, 0.004, 0x2a2220);                        // la punta oscura
  if (pelada) {
    // las tres tiras de cáscara que cuelgan desde la mitad
    const a = (0.52 - 0.5) * curva, bx = Math.sin(a) * rad, by = (1 - Math.cos(a)) * rad;
    for (let k = 0; k < 3; k++) {
      const b = (k / 3) * Math.PI * 2 + 0.5, t = new THREE.Group(); t.position.set(bx, by, 0); t.rotation.set(b, 0, a - Math.PI / 2, "ZYX"); g.add(t);
      const pts = [[0, 0, R * 0.9], [0, 0.03, R * 1.9], [0, 0.015, R * 3.2], [0, -0.03, R * 3.9]].map((p) => V3(...p));
      const cu = new THREE.CatmullRomCurve3(pts), tp = [], ti = [];
      for (let i = 0; i <= 8; i++) { const P = cu.getPoint(i / 8), w = 0.017 * (1 - (i / 8) * 0.65); tp.push(P.x - w, P.y, P.z, P.x + w, P.y, P.z); if (i < 8) { const q = i * 2; ti.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
      const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(tp, 3)); tg.setIndex(ti); tg.computeVertexNormals();
      t.add(new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ color: 0xf0c62e, roughness: 0.55, side: THREE.DoubleSide })));
    }
  }
  return sombras(g);
}
const BAN_N = crearBanana({ negra: true }); scene.add(BAN_N);
const BAN_A = crearBanana({}); scene.add(BAN_A);
const BAN_P = crearBanana({ pelada: true }); scene.add(BAN_P);
// ---- lo que hay adentro del locker 12: la mochila verde apagado y la toalla hecha un bollo ----
const MOCHILA12 = crearMochila(C2.verdeA, MARCA.cr); MOCHILA12.scale.setScalar(0.92); scene.add(sombras(MOCHILA12));
const BOLLO = new THREE.Group(); scene.add(BOLLO);
{ const mt = mat(0xf3f1e8, 0.95); semilla = 9; for (let i = 0; i < 7; i++) { const s = mesh(new THREE.SphereGeometry(1, 12, 8), i === 2 ? M.g : mt, (az() - 0.5) * 0.2, (az() - 0.5) * 0.03, (az() - 0.5) * 0.12); s.scale.set(0.07 + az() * 0.04, 0.035 + az() * 0.02, 0.06 + az() * 0.03); s.rotation.set(az(), az(), az()); BOLLO.add(s); } sombras(BOLLO); }
// los bolsos de los lockers vecinos (se ven con la puerta abierta en el montaje)
const BOLSOS = [11, 13].map((n, i) => { const b = crearMochila(i ? MARCA.navy3 : MARCA.cr2, MARCA.g); b.scale.setScalar(0.88); const [f, c] = lkDe(n); b.position.set(lkX(c), lkY(f) - 0.1, ZL - 0.22); b.rotation.y = Math.PI; scene.add(sombras(b)); return b; });
// ---- el tacho navy con pedal (Q3) ----
const TACHO = new THREE.Group(); scene.add(TACHO);
{ TACHO.add(mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.42, 24, 1, true), mat(0x1f3254, 0.5, { side: THREE.DoubleSide }), 0, 0.21, 0)); TACHO.add(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 24), M.navy, 0, 0.02, 0));
  TACHO.add(mesh(new THREE.TorusGeometry(0.15, 0.012, 8, 28), M.cr, 0, 0.42, 0).rotateX(Math.PI / 2)); TACHO.add(caja(0.09, 0.02, 0.07, M.g, 0, 0.03, 0.17, 0.006)); sombras(TACHO); }
// ---- la tabla con broche y la planilla BAJAS · JUNIO ----
const PLA = { W: 720, H: 1000 };
const NOMBRES = ["Nati", "Pablo", "Caro", "Vicky", "Tincho"];
const planillaT = lienzo(PLA.W, PLA.H, () => {});
let cPlanilla = "";
function dibujarPlanilla(u) {
  const k = String(Math.round(u * 24)); if (k === cPlanilla) return; cPlanilla = k;
  const x = planillaT.userData.x, w = PLA.W, h = PLA.H;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#c7655b"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 92); x.fillText("BAJAS · JUNIO", 44, 150);
  x.fillStyle = "#c7655b"; x.fillRect(44, 208, w - 88, 9);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const y = 330 + i * 108; x.beginPath(); x.moveTo(44, y + 40); x.lineTo(w - 44, y + 40); x.stroke(); x.fillStyle = "#6b7080"; x.font = F(800, 50); x.fillText(String(i + 1) + ".", 50, y); }
  x.fillStyle = "#16243d"; x.font = CAV(96);
  NOMBRES.forEach((n, i) => x.fillText(n, 140, 330 + i * 108 - 4));
  if (u > 0) { const y = 330 + 5 * 108 - 4; x.save(); x.beginPath(); x.rect(130, y - 70, 10 + x.measureText("Nacho").width * u + 6, 140); x.clip(); x.fillStyle = "#16243d"; x.fillText("Nacho", 140, y); x.restore(); }
  planillaT.needsUpdate = true;
}
const TABLA = new THREE.Group(); scene.add(TABLA);
const TAB_W = 0.25, TAB_H = TAB_W * PLA.H / PLA.W;
{ TABLA.add(caja(TAB_W + 0.03, 0.012, TAB_H + 0.05, M.navy3, 0, 0.006, 0, 0.004));
  const hoja = plano(TAB_W, TAB_H, planillaT, 0, 0.0135, 0.01); hoja.rotation.x = -Math.PI / 2; TABLA.add(hoja);
  TABLA.add(caja(0.12, 0.022, 0.04, M.acero, 0, 0.022, -TAB_H / 2 - 0.002, 0.006)); TABLA.add(caja(0.07, 0.03, 0.02, M.acero, 0, 0.034, -TAB_H / 2 - 0.012, 0.006));
  sombras(TABLA); }
// la birome verde
const BIROME = new THREE.Group(); scene.add(BIROME);
{ BIROME.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 8), M.g, 0, 0.075, 0)); BIROME.add(mesh(new THREE.ConeGeometry(0.0055, 0.016, 8), M.navy, 0, 0.002, 0).rotateX(Math.PI)); BIROME.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 8), M.navy, 0, 0.145, 0)); sombras(BIROME); }
// ---- el soporte del QR: acrílico en L con el cartel crema "PASÁ TU CELULAR" y un QR inventado (no resuelve a nada) ----
const qrT = lienzo(600, 800, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 74); x.fillText("PASÁ TU", w / 2, 78); x.fillText("CELULAR", w / 2, 158);
  const n = 17, c = 26, ox = (w - n * c) / 2, oy = 232; semilla = 31;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const esq = (i < 5 && j < 5) || (i < 5 && j >= n - 5) || (i >= n - 5 && j < 5), centro = Math.abs(i - 8) < 3 && Math.abs(j - 8) < 3;
    if (esq || centro) continue; if (az() < 0.5) { x.fillStyle = "#0b1220"; x.fillRect(ox + j * c, oy + i * c, c, c); }
  }
  for (const [i, j] of [[0, 0], [0, n - 5], [n - 5, 0]]) { x.fillStyle = "#0b1220"; x.fillRect(ox + j * c, oy + i * c, 5 * c, 5 * c); x.fillStyle = "#efeee5"; x.fillRect(ox + (j + 1) * c, oy + (i + 1) * c, 3 * c, 3 * c); x.fillStyle = "#0b1220"; x.fillRect(ox + (j + 1.6) * c, oy + (i + 1.6) * c, 1.8 * c, 1.8 * c); }
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(ox + 6.2 * c, oy + 6.2 * c, 4.6 * c, 4.6 * c, 14); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; x.font = F(800, 46); x.fillText("Estudio Mauro", w / 2, h - 60);
});
const QR = new THREE.Group(); scene.add(QR);
{ const w = 0.27, h = 0.36; QR.add(caja(w + 0.04, 0.012, 0.16, M.cr2, 0, 0.006, -0.04, 0.004));
  const p = new THREE.Group(); p.rotation.x = -0.2; QR.add(p); p.add(caja(w + 0.03, h + 0.03, 0.012, M.navy3, 0, h / 2 + 0.02, 0, 0.008)); p.add(plano(w, h, qrT, 0, h / 2 + 0.02, 0.0075, true)); sombras(QR); }
// ---- la tablet de la recepción en su atril, la botella de Mauro, el mate y el termo ----
const TW = 1000, TH = 1300;
const tabT = lienzo(TW / 2, TH / 2, () => {});
const TABLET = crearTablet(tabT, 0.2, 0.26, 0.3); TABLET.scale.setScalar(1.35); scene.add(TABLET);
const BOTELLA = new THREE.Group(); { BOTELLA.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 18), M.verdeA, 0, 0.1, 0)); BOTELLA.add(mesh(new THREE.CylinderGeometry(0.026, 0.034, 0.045, 14), M.cr, 0, 0.222, 0)); BOTELLA.add(mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.04, 18), M.cr, 0, 0.09, 0)); scene.add(sombras(BOTELLA)); }
const MATE = crearMate(); scene.add(MATE); const TERMO = crearTermo(); scene.add(TERMO);
// ---- los celulares 3D: el de Mauro (funda navy, sobre el mostrador y en la mano) y el de Nacho (funda verde apagado) ----
const celMT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; rr(x, 16, 150, w - 32, 190, 22); x.fillStyle = "#0b1220"; x.font = F(900, 40); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Nacho", 34, 200); x.font = F(800, 30); x.fillText("10 días sin venir", 34, 256); x.fillStyle = "#5ce611"; rr(x, 34, 286, 150, 34, 17); });
const CEL_M = crearCelular(celMT, 0x1f3254, 0.08, 0.162); CEL_M.scale.setScalar(1.3); scene.add(CEL_M);
const celNT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 150, w - 60, 200, 20); x.fill(); x.stroke(); x.fillStyle = "#16243d"; for (let i = 0; i < 4; i++) x.fillRect(32, 184 + i * 40, i === 3 ? 120 : 180, 14); });
const CEL_N = crearCelular(celNT, C2.verdeA, 0.08, 0.162); CEL_N.scale.setScalar(1.3); scene.add(CEL_N);
// el control remoto del living
const CONTROL = new THREE.Group(); { CONTROL.add(caja(0.05, 0.02, 0.17, M.navy, 0, 0, 0, 0.008)); CONTROL.add(mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.006, 12), M.red, 0, 0.012, -0.06)); for (let i = 0; i < 4; i++) CONTROL.add(caja(0.012, 0.005, 0.012, M.cr3, (i % 2 - 0.5) * 0.022, 0.012, -0.02 + Math.floor(i / 2) * 0.03, 0.002)); scene.add(sombras(CONTROL)); }

// =====================================================================================================
// EL LIVING DE NACHO (x = 40; el de gym-cupo con otro almohadón): pared crema lisa, sofá navy2, lámpara de pie
// =====================================================================================================
const LIV = new THREE.Group(); LIV.position.set(40, 0, 0); scene.add(LIV);
const SOFA = { x: 40, z: -0.5 };
{
  const p = mesh(new THREE.PlaneGeometry(8, 6), mat(0x9a8a70, 0.9), 0, 0, 0.5); p.rotation.x = -Math.PI / 2; p.castShadow = false; LIV.add(p);
  LIV.add(mesh(new THREE.BoxGeometry(8, 3.4, 0.2), mat(0xe6e1cf, 0.92), 0, 1.7, -1.25));
  LIV.add(caja(8, 0.1, 0.03, mat(0xd9d2bb, 0.9), 0, 0.05, -1.14, 0.01));
  const so = new THREE.Group(); so.position.set(0, 0, -0.62); LIV.add(so); const ms = mat(0x16243d, 0.85), ms2 = mat(0x1f3254, 0.85);
  so.add(caja(2.0, 0.4, 0.85, ms, 0, 0.2, 0, 0.06)); so.add(caja(2.0, 0.55, 0.22, ms, 0, 0.62, -0.32, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.2, 0.62, 0.85, ms, s * 1.0, 0.31, 0, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.86, 0.13, 0.62, ms2, s * 0.44, 0.44, 0.06, 0.05));
  const al = caja(0.42, 0.38, 0.12, mat(0x2c4268, 0.9), 0.62, 0.66, -0.16, 0.06); al.rotation.set(-0.2, -0.25, -0.1); so.add(al);
  const la = new THREE.Group(); la.position.set(-1.35, 0, -0.85); LIV.add(la);
  la.add(mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 20), M.navy, 0, 0.02, 0)); la.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.5, 8), M.navy, 0, 0.77, 0));
  la.add(mesh(new THREE.CylinderGeometry(0.17, 0.24, 0.3, 24, 1, true), mat(0xf3eedb, 0.9, { side: THREE.DoubleSide, emissive: 0xf3eedb, emissiveIntensity: 0.35 }), 0, 1.6, 0));
  // un cuadro liso (navy con un sol verde) sobre el sofá, y la mochila de gimnasio olvidada en el piso
  LIV.add(caja(0.7, 0.5, 0.03, M.navy3, 0.75, 1.75, -1.13, 0.01)); LIV.add(caja(0.62, 0.42, 0.01, M.cr, 0.75, 1.75, -1.11, 0.005)); LIV.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.01, 24).rotateX(Math.PI / 2), M.g, 0.75, 1.75, -1.1));
  sombras(LIV);
}
fusionar(LIV);
