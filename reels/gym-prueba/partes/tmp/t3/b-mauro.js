
// =====================================================================================================
// LA RECEPCIÓN DE "ESTUDIO MAURO"
// =====================================================================================================
const C2 = { pared: 0x0b1220, lado: 0x16243d, piso: 0x3a3f4a, verdeA: 0x365f28 };
M.grafito = mat(C2.piso, 0.9); M.verdeA = mat(C2.verdeA, 0.7); M.acero = mat(0xb4bac2, 0.35, { metalness: 0.55 }); M.interior = mat(0x0e1626, 0.9);
M.tira = new THREE.MeshBasicMaterial({ color: 0x5ce611 }); M.panel = new THREE.MeshBasicMaterial({ color: 0xf3f1e6 });
const SET = new THREE.Group(); scene.add(SET);
const XL = -3.4, XR = 3.4, ZL = -1.3, ZS = 4.0, HW = 3.1;     // paredes de los costados; el frente de los lockers; la pared del cartel
const LK = { w: 0.42, h: 0.6, d: 0.44, y0: 0.2, x0: -0.71, cols: 5, filas: 3 };   // el 12 (fila del medio, 2ª columna) queda en x = -0,08
const ZW = ZL - LK.d - 0.02;                                   // la pared del fondo
const MOS = { x0: -1.95, x1: -0.25, z0: 0.35, z1: 0.9, alto: 0.82 };   // el mostrador: ocupa la mitad izquierda del cuadro (los socios del lado -z)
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
    // (ronda 1, B14) el cuerpo aparte del arco: al abrir, el cuerpo baja y gira colgado de una pata (no desaparece)
    const cu = new THREE.Group(); cu.position.set(-0.03, 0.03, 0); c.add(cu);
    cu.add(caja(0.105, 0.085, 0.034, M.verdeA, 0.03, -0.04, 0, 0.012));
    cu.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 12).rotateX(Math.PI / 2), M.navy, 0.03, -0.048, 0.018));
    const arco = mesh(new THREE.TorusGeometry(0.03, 0.0085, 8, 20, Math.PI), M.acero, 0, 0.034, 0); c.add(arco);
    for (const s of [-1, 1]) c.add(mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.02, 8), M.acero, s * 0.03, 0.03, 0));
    g.userData.candado = c; g.userData.candadoCuerpo = cu;
  }
  return sombras(g);
}
const PUERTAS = {};          // las que se mueven: 7, 11, 12, 13, 17
const MOVILES = [];   // (gym-prueba) ninguna puerta se mueve: todo el set se fusiona
{
  // el piso de goma grafito con las juntas navy (baldosas de 1 m)
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#3a3f4a"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f2533"; x.fillRect(0, 0, w, 10); x.fillRect(0, 0, 10, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(XR - XL, ZS - ZW);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZS - ZW), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZW + ZS) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, x, z, ry, m) => { const p = mesh(new THREE.PlaneGeometry(w, HW), m, x, HW / 2, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  pared(XR - XL, 0, ZW, 0, mat(C2.pared, 0.85)); pared(XR - XL, 0, ZS, Math.PI, mat(C2.pared, 0.85));
  pared(ZS - ZW, XL, (ZW + ZS) / 2, Math.PI / 2, mat(C2.lado, 0.85)); pared(ZS - ZW, XR, (ZW + ZS) / 2, -Math.PI / 2, mat(C2.lado, 0.85));
  const te = mesh(new THREE.PlaneGeometry(XR - XL, ZS - ZW), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, HW, (ZW + ZS) / 2); te.rotation.x = Math.PI / 2;   /* (ronda 1, B11) el techo del color de la pared: arriba no queda ninguna franja */ te.castShadow = false; SET.add(te);
  // la franja diagonal crema de la sala (el mismo estudio de gym-cupo), en la pared del fondo y en la del cartel
  const franja = (z, s, x0, y0) => { const f = mesh(new THREE.PlaneGeometry(11, 0.6), mat(0xefeee5, 0.85), x0, y0, z); f.rotation.set(0, s > 0 ? 0 : Math.PI, s * 0.42); f.castShadow = false; SET.add(f); };
  franja(ZW + 0.006, 1, -0.2, 2.15); franja(ZS - 0.006, -1, -0.6, 1.2);
  // (ronda 1, B11) sin la tira de luz verde: en los planos generales parecía una barra de progreso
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
  { const fT = lienzo(900, 600, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(900, 190); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ESTUDIO", w / 2, 170); x.fillText("MAURO", w / 2, 380); x.fillStyle = "#5ce611"; x.fillRect(90, h - 76, w - 180, 26); });
    if (VER !== "portada") SET.add(plano(0.36, 0.24, fT, MOS.x1 - 0.215, 0.42, MOS.z1 - 0.028, true)); }   // en el fondo de la portada no va: asomaba detrás del velo   // (ronda 1, B12) más chico y a la derecha: entra entero en P1/P1n/Q5/Q5n
  // ---- la pared del cartel (detrás del mostrador): ESTUDIO MAURO en Lexend 900, un estante con botellas ----
  const cartelT = lienzo(1200, 520, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 26, w, 26); x.fillStyle = "#efeee5"; x.font = F(900, 200); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ESTUDIO", w / 2, 140); x.fillText("MAURO", w / 2, 350); });
  { const c = new THREE.Group(); c.position.set(1.9, 2.2, ZS - 0.05); c.rotation.y = Math.PI; SET.add(c); c.add(caja(1.66, 0.74, 0.05, M.navy3, 0, 0, -0.01, 0.02)); c.add(plano(1.56, 0.676, cartelT, 0, 0, 0.02, true)); }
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
const RELOJ = new THREE.Group(); RELOJ.position.set(-1.9, 1.55, ZW + 0.05); scene.add(RELOJ); RELOJ.visible = false;
{ RELOJ.add(caja(0.86, 0.36, 0.06, M.navy3, 0, 0, -0.02, 0.02)); RELOJ.add(plano(0.77, 0.29, relojT, 0, 0, 0.012, true)); }
let cReloj = "";
function ponerReloj(hh, mm) { const k = `${hh}:${mm}`; if (k === cReloj) return; cReloj = k; dibujarReloj(relojT.userData.x, 640, 240, hh, mm); relojT.needsUpdate = true; }
