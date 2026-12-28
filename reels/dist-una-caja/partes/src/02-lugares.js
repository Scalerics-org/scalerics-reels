// =====================================================================================================
// LA CALLE DE GRACIELA (x = 100): la pared está en z = 0, la vereda (y = 0) hacia +z, la calzada más allá. Su rotisería, con la persiana arriba
// =====================================================================================================
const CX = 100, CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const ANCHO_P = 3.3, ALTO_P = 3.05;     // el hueco del local: ancho y alto
// ---- la calle: calzada, vereda, cordón, la vereda de enfrente con sus casas ----
const baldT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d6d2c4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#bab6a8"; x.lineWidth = 12; x.strokeRect(0, 0, w, h); x.lineWidth = 6; x.strokeStyle = "#c6c2b4"; for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo((i * w) / 3, 8); x.lineTo((i * w) / 3, h - 8); x.stroke(); x.beginPath(); x.moveTo(8, (i * h) / 3); x.lineTo(w - 8, (i * h) / 3); x.stroke(); } });
baldT.wrapS = baldT.wrapT = THREE.RepeatWrapping;
const conRep = (t, a, b) => { const c = t.clone(); c.needsUpdate = true; c.repeat.set(a, b); return c; };
{
  const ver = mesh(new THREE.PlaneGeometry(60, 3.4), new THREE.MeshStandardMaterial({ map: conRep(baldT, 60 / 0.7, 3.4 / 0.7), roughness: 0.9 }), 10, 0, 1.7); ver.rotation.x = -Math.PI / 2; ver.castShadow = false; CAL.add(ver);
  CAL.add(caja(60, 0.16, 0.22, mat(0xb4b2a3, 0.85), 10, -0.07, 3.5, 0.03));
  const ca = mesh(new THREE.PlaneGeometry(60, 9), M.asfalto, 10, -0.14, 8); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; CAL.add(ca);
  CAL.add(cajaS(60, 0.16, 3, mat(0xcfccc0, 0.9), 10, -0.08, 13.5));
  // enfrente: casas bajas de colores claros
  const cols = [0xf0e6d0, 0xb9cde0, 0xe8dcc0, 0xd6e2d0, 0xc4d4e4, 0xefeee5];
  for (let i = 0; i < 13; i++) {
    const x = -20 + i * 5, h = 3.8 + ((i * 7) % 4) * 0.7, m = mat(cols[i % 6], 0.9);
    CAL.add(cajaS(4.9, h, 3, m, x, h / 2, 16.4)); CAL.add(cajaS(5, 0.24, 3.1, M.navy3, x, h + 0.1, 16.4));
    for (const dx of [-1.4, 1.4]) CAL.add(cajaS(1.1, 1.3, 0.06, mat(0x5f7ba4, 0.4), x + dx, 1.8, 14.88)); CAL.add(cajaS(0.95, 2.2, 0.06, i % 2 ? M.gd : M.navy3, x, 1.1, 14.87));
  }
  const copa = new THREE.IcosahedronGeometry(1, 1), hm = mat(0x5d9246, 0.9), hm2 = mat(0x6fa654, 0.9), tm = mat(0x7a5a40, 0.9);
  for (const x of [-9, -2, 4.5, 10.8, 17.6, 25.5, 32]) { CAL.add(mesh(new THREE.CylinderGeometry(0.1, 0.13, 2.4, 10), tm, x, 1.2, 13.2)); CAL.add(mesh(copa, hm, x, 3.0, 13.2)).scale; CAL.add(mesh(new THREE.SphereGeometry(0.75, 14, 10), hm2, x + 0.5, 3.6, 13.0)); }
}
// ---- lo que se ve adentro de un local abierto: pared cálida, estantes, mostrador (un lienzo) ----
const dentroT = (sem, base) => lienzo(1024, 940, (x, w, h) => {
  const d = x.createLinearGradient(0, 0, 0, h); d.addColorStop(0, base[0]); d.addColorStop(1, base[1]); x.fillStyle = d; x.fillRect(0, 0, w, h); semilla = sem;
  const cols = ["#c9743c", "#e2b04a", "#7fa04a", "#efeee5", "#b5563f", "#8fb4d6"];
  for (let k = 0; k < 3; k++) { const y = 250 + k * 150; x.fillStyle = "#8a5f3a"; x.fillRect(70, y, w - 140, 16); let X = 92; while (X < w - 130) { const ww = 40 + az() * 26, hh = 66 + az() * 40; x.fillStyle = cols[Math.floor(az() * 6)]; rr(x, X, y - hh, ww, hh, 9); x.fillStyle = "rgba(255,255,255,0.45)"; x.fillRect(X + 6, y - hh * 0.62, ww - 12, hh * 0.24); X += ww + 12; } }
  x.fillStyle = "#24375c"; x.fillRect(40, 690, w - 80, 250); x.fillStyle = "#efeee5"; x.fillRect(28, 672, w - 56, 26); x.fillStyle = "#5ce611"; x.fillRect(40, 716, w - 80, 12);
});
function crearLocal({ pared, zocalo, letrero, sub, letFondo, letTinta, dentro, W = 6.6 }) {
  const g = new THREE.Group(), pm = mat(pared, 0.9), zm = mat(zocalo, 0.85), a = ANCHO_P / 2, lado = (W - ANCHO_P) / 2, H = 4.7;
  for (const s of [-1, 1]) { g.add(cajaS(lado, H, 0.34, pm, s * (a + lado / 2), H / 2, -0.17)); g.add(cajaS(lado, 0.55, 0.05, zm, s * (a + lado / 2), 0.275, 0.02)); }
  g.add(cajaS(ANCHO_P, H - ALTO_P, 0.34, pm, 0, ALTO_P + (H - ALTO_P) / 2, -0.17)); g.add(cajaS(W + 0.1, 0.2, 0.5, zm, 0, H + 0.08, -0.12));
  for (const s of [-1, 1]) g.add(caja(0.09, ALTO_P, 0.12, zm, s * (a - 0.02), ALTO_P / 2, -0.02, 0.01));
  g.add(caja(ANCHO_P + 0.1, 0.16, 0.2, zm, 0, ALTO_P + 0.03, 0.0, 0.03)); g.add(cajaS(ANCHO_P, 0.05, 0.5, mat(0xb4b2a3, 0.8), 0, 0.005, -0.2));
  const lt = lienzo(1200, 440, (x, w, h) => { x.fillStyle = letFondo; x.fillRect(0, 0, w, h); x.strokeStyle = letTinta; x.lineWidth = 14; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = letTinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, letrero, 900, 210, w - 120); x.fillText(letrero, w / 2, h * 0.42); x.font = F(700, 82); x.fillText(sub, w / 2, h * 0.79); });
  g.add(caja(2.62, 0.98, 0.1, zm, 0, ALTO_P + 0.72, 0.05, 0.02)); g.add(plano(2.5, 0.917, lt, 0, ALTO_P + 0.72, 0.106));
  const fo = plano(ANCHO_P + 1.2, ALTO_P + 0.5, dentroT(...dentro), 0, ALTO_P / 2 + 0.1, -1.7, true); fo.receiveShadow = false; g.add(fo);
  const pi = mesh(new THREE.PlaneGeometry(ANCHO_P + 1, 1.6), mat(0xcdb592, 0.8), 0, 0.012, -0.95); pi.rotation.x = -Math.PI / 2; g.add(pi);
  for (const s of [-1, 1]) g.add(cajaS(0.06, ALTO_P, 1.5, mat(0xe9d3ae, 0.9, { emissive: 0xe9d3ae, emissiveIntensity: 0.25 }), s * (a + 0.02), ALTO_P / 2, -1.0)); g.add(cajaS(ANCHO_P, 0.05, 1.5, new THREE.MeshBasicMaterial({ color: 0xe3cfab }), 0, ALTO_P + 0.02, -1.0));
  CAL.add(g); return g;
}
const L_GRA = crearLocal({ pared: 0xf1e3c4, zocalo: C.navy3, letrero: "GRACIELA", sub: "ROTISERÍA", letFondo: "#16243d", letTinta: "#efeee5", dentro: [5, ["#f3dcae", "#e2b877"]] });
const L_SUS = crearLocal({ pared: 0xb9d3e6, zocalo: 0x35557f, letrero: "SUSANA", sub: "KIOSCO", letFondo: "#efeee5", letTinta: "#16243d", dentro: [19, ["#d6e4ee", "#a8c0d4"]] });
const L_WAL = crearLocal({ pared: 0xdcd6c4, zocalo: 0x2f5a34, letrero: "WALTER", sub: "BAR", letFondo: "#16243d", letTinta: "#efeee5", dentro: [31, ["#e4d4b4", "#c09a68"]] });
L_SUS.position.x = 6.8; L_WAL.position.x = -6.8;
const CLON = {}; for (const [k, L] of [["g", L_GRA], ["s", L_SUS], ["w", L_WAL]]) { const q = L.clone(); q.position.set(0, 0, 0); CLON[k] = q; }   // los mismos locales, para la ventanilla de la cabina
fusionar(CAL);
// =====================================================================================================
// LA CAJITA: kraft, chica, "ACEITUNAS". Una sola en todo el reel. Origen en el medio de la base
// =====================================================================================================
const CB = { x: 0.5, y: 0.36, z: 0.36 };
const aceitT = (asp) => lienzo(Math.round(640 * asp), 640, (x, w, h) => {
  x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(w / 2 - 44, 0, 88, 150);
  // (r1) las aceitunas arriba y el nombre abajo, grande: el cinturón cruza por arriba y el nombre queda libre
  x.fillStyle = "#f4f1e2"; rr(x, 26, 96, w - 52, 470, 30); x.strokeStyle = "#1f3254"; x.lineWidth = 14; x.beginPath(); x.roundRect(26, 96, w - 52, 470, 30); x.stroke();
  for (const [dx, r] of [[-130, -0.3], [0, 0.15], [130, 0.4]]) { x.save(); x.translate(w / 2 + dx, 210); x.rotate(r); x.fillStyle = "#6f9a2c"; x.beginPath(); x.ellipse(0, 0, 58, 44, 0, 0, 7); x.fill(); x.strokeStyle = "#2f5a14"; x.lineWidth = 8; x.stroke(); x.fillStyle = "#b5463c"; x.beginPath(); x.arc(40, 0, 14, 0, 7); x.fill(); x.restore(); }
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#1f5c0a"; const px = ajustar(x, "ACEITUNAS", 900, 260, w - 84); x.save(); x.translate(w / 2, 418); x.scale(1, Math.min(1.5, 190 / px)); x.fillText("ACEITUNAS", 0, 0); x.restore();
});
const topeT = lienzo(512, 400, (x, w, h) => { x.fillStyle = "#d1ad74"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(w / 2 - 34, 0, 68, h); x.fillStyle = "rgba(90,60,25,0.35)"; x.fillRect(0, h / 2 - 2, w, 4); });
function crearCajita() {
  const g = new THREE.Group(), k = M.kraft, m = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.1 }), z = m(aceitT(CB.x / CB.y)), l = m(aceitT(CB.z / CB.y));
  const c = new THREE.Mesh(rbox(CB.x, CB.y, CB.z, 0.012, 2), [l, l, m(topeT), k, z, z]); c.position.y = CB.y / 2; g.add(c); scene.add(g); return sombras(g);
}
const CAJITA = crearCajita();
// =====================================================================================================
// CAJAS, ZORRA Y CAMIÓN
// =====================================================================================================
const cajaT = (a, b, verde = false) => lienzo(640, 512, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 26, w, 26); x.fillRect(w / 2 - 36, 0, 72, 92); x.fillStyle = verde ? "#5ce611" : "#f7f4e6"; rr(x, 36, 100, w - 72, h - 156, 22); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(36, 100, w - 72, h - 156, 22); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, a, 900, 170, w - 120); x.fillText(a, w / 2, 212); ajustar(x, b, 800, 118, w - 120); x.fillText(b, w / 2, 364); });
const KB = { x: 0.553, y: 0.45, z: 0.42 }, kGeo = rbox(KB.x, KB.y, KB.z, 0.015, 2);
const kMat = (tex) => { const k = M.kraft, f = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }); return [f, f, k, k, f, f]; };
const K_GRA = kMat(cajaT("GRACIELA", "HARINA")), K_GRA2 = kMat(cajaT("GRACIELA", "ACEITE")), K_MAR = kMat(cajaT("MARTA", "HARINA", true)), K_HEC = kMat(cajaT("HÉCTOR", "ARROZ")), K_WAL = kMat(cajaT("WALTER", "ACEITE", true)), K_SUS = kMat(cajaT("SUSANA", "ARROZ")), K_GRA3 = kMat(cajaT("GRACIELA", "ARROZ")), K_NEL = kMat(cajaT("NELLY", "HARINA")), K_OLG = kMat(cajaT("OLGA", "ACEITE", true)), K_CLU = kMat(cajaT("EL CLUB", "ARROZ"));
const crearCajaK = (m) => { const c = new THREE.Mesh(kGeo, m); c.castShadow = c.receiveShadow = true; return c; };
function crearZorra(m, n = 2) {   // la carga mira a +z; las manijas atrás (z -0,06) a 1,2 m
  const g = new THREE.Group(), gm = mat(0xc7655b, 0.45, { metalness: 0.2 });
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 12), gm, s * 0.2, 0.62, -0.04));
  g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.46, 12).rotateZ(Math.PI / 2), M.navy, 0, 1.22, -0.04)); for (const y of [0.4, 0.8]) g.add(caja(0.42, 0.03, 0.02, gm, 0, y, -0.04, 0.008)); g.add(caja(0.5, 0.02, 0.34, gm, 0, 0.06, 0.15, 0.005));
  for (const s of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 20).rotateZ(Math.PI / 2), M.goma, s * 0.27, 0.12, -0.08)); g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.066, 14).rotateZ(Math.PI / 2), M.cr2, s * 0.27, 0.12, -0.08)); }
  for (let i = 0; i < n; i++) { const c = crearCajaK(Array.isArray(m[0]) ? m[i % m.length] : m); c.position.set(0, 0.075 + KB.y / 2 + i * (KB.y + 0.005), 0.19); c.rotation.y = i ? -0.05 : 0.03; g.add(c); }
  scene.add(g); return sombras(g);
}
// Q4: la zorra con cinco cajas de Graciela y otra pila de cinco al lado (en la vereda, por la ventanilla)
const ZORRA = crearZorra([K_GRA, K_GRA2, K_GRA, K_GRA2, K_GRA3], 5); ZORRA.visible = false;
const PILA = new THREE.Group(); for (let i = 0; i < 5; i++) { const c = crearCajaK([K_GRA2, K_GRA, K_GRA2, K_GRA, K_GRA3][i]); c.position.set(0.01 * (i % 2), KB.y / 2 + i * (KB.y + 0.005), 0); c.rotation.y = 0.05 * (i % 3 - 1); PILA.add(c); } scene.add(PILA);
// el camión (dist-licencia) con el interior de dist-quien-firmo: escenario crema bien iluminado. La cola en z = 0, la cabina hacia +z
const CJ = { L: 5.2, W: 2.4, H: 2.4, piso: 1.05 };
const ladoCamT = lienzo(1600, 320, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA RUBÉN", 900, 170, w - 120); x.fillText("DISTRIBUIDORA RUBÉN", w / 2, h * 0.42); x.fillStyle = "#5ce611"; x.font = F(800, 72); x.fillText("MAYORISTA · REPARTO", w / 2, h * 0.82); });
const pisoCamT = lienzo(512, 1024, (x, w, h) => { x.fillStyle = "#c39a68"; x.fillRect(0, 0, w, h); x.strokeStyle = "#a87f50"; x.lineWidth = 7; for (let i = 0; i <= 6; i++) { x.beginPath(); x.moveTo((i * w) / 6, 0); x.lineTo((i * w) / 6, h); x.stroke(); } });
function crearCamion() {
  const g = new THREE.Group(), cue = mat(C.cr, 0.55), fr = M.navy3, vid = mat(0x8fb4d6, 0.12, { metalness: 0.2 }), { L, W: CW, H, piso } = CJ;
  const inP = mat(0xefeee5, 0.9, { emissive: 0xefeee5, emissiveIntensity: 0.3 }), inF = mat(0xe2dfd0, 0.9, { emissive: 0xe2dfd0, emissiveIntensity: 0.3 });
  g.add(caja(CW, 0.12, L, M.navy3, 0, piso - 0.06, L / 2)); for (const s of [-1, 1]) g.add(caja(0.08, H, L, cue, s * (CW / 2 - 0.04), piso + H / 2, L / 2, 0.02));
  g.add(caja(CW, 0.08, L, cue, 0, piso + H - 0.04, L / 2, 0.02)); g.add(caja(CW, H, 0.08, cue, 0, piso + H / 2, L - 0.04, 0.02));
  const pin = (w, h, m, x, y, z, rx, ry) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; g.add(p); };
  for (const s of [-1, 1]) pin(L - 0.12, H - 0.1, inP, s * (CW / 2 - 0.085), piso + H / 2, L / 2, 0, (-s * Math.PI) / 2); pin(CW - 0.17, H - 0.1, inF, 0, piso + H / 2, L - 0.085, 0, Math.PI); pin(CW - 0.17, L - 0.12, new THREE.MeshStandardMaterial({ map: pisoCamT, roughness: 0.8, emissive: 0xffffff, emissiveMap: pisoCamT, emissiveIntensity: 0.22 }), 0, piso + 0.004, L / 2, -Math.PI / 2, 0); pin(CW - 0.17, L - 0.12, new THREE.MeshBasicMaterial({ color: 0xe6e3d6 }), 0, piso + H - 0.085, L / 2, Math.PI / 2, 0);
  for (const s of [-1, 1]) for (const y of [0.62, 1.3]) g.add(caja(0.03, 0.07, L - 0.3, M.cr3, s * (CW / 2 - 0.1), piso + y, L / 2, 0.01));   // los listones de amarre
  for (const s of [-1, 1]) for (let i = 1; i < 5; i++) g.add(caja(0.02, H - 0.2, 0.05, M.cr2, s * (CW / 2 - 0.092), piso + H / 2, i * 1.03, 0.005));
  { const lz = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.24), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); lz.position.set(0, piso + H - 0.09, 2.2); lz.rotation.x = Math.PI / 2; g.add(lz); }
  for (const s of [-1, 1]) { g.add(caja(0.02, 0.16, L - 0.2, M.g, s * (CW / 2 + 0.005), piso + 0.32, L / 2, 0.01)); const pn = plano(4.2, 0.84, ladoCamT, s * (CW / 2 + 0.012), piso + H * 0.6, L / 2); pn.rotation.y = (s * Math.PI) / 2; g.add(pn); }
  g.add(caja(CW + 0.06, 0.12, 0.12, fr, 0, piso + H, 0.02, 0.02)); for (const s of [-1, 1]) g.add(caja(0.12, H + 0.1, 0.12, fr, (s * CW) / 2, piso + H / 2, 0.02, 0.02));
  g.add(caja(CW + 0.1, 0.18, 0.2, M.navy, 0, piso - 0.2, 0.0, 0.03)); for (const s of [-1, 1]) g.add(caja(0.26, 0.13, 0.04, M.red, s * (CW / 2 - 0.25), piso - 0.2, -0.11, 0.02));
  const puertas = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set((s * CW) / 2, piso, -0.04); g.add(p); p.add(caja(CW / 2 - 0.003, H - 0.01, 0.06, cue, -s * (CW / 4), H / 2, -0.03, 0.02)); p.add(caja(0.04, H - 0.3, 0.03, M.navy3, -s * (CW / 2 - 0.12), H / 2, -0.07, 0.01)); p.add(caja(CW / 2 - 0.1, 0.16, 0.02, M.g, -s * (CW / 4), 0.32, -0.065, 0.01)); p.userData.s = s; return p; });
  const CZ = L + 0.15; g.add(caja(CW, 1.6, 1.8, fr, 0, 1.75, CZ + 0.9, 0.16)); g.add(caja(CW, 0.8, 0.5, fr, 0, 0.95, CZ + 1.9, 0.12)); g.add(caja(CW - 0.3, 0.86, 0.04, vid, 0, 2.05, CZ + 1.81, 0.02));
  for (const s of [-1, 1]) for (const z of [1.0, 2.15, CZ + 1.2]) { g.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 22).rotateZ(Math.PI / 2), M.goma, s * (CW / 2 - 0.2), 0.5, z)); g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.38, 14).rotateZ(Math.PI / 2), M.cr3, s * (CW / 2 - 0.2), 0.5, z)); }
  // la carga de la parte 2: una pared de cajas de piso a techo (4 x 5), con un relleno liso atrás
  const carga = new THREE.Group(), E = [K_GRA, K_MAR, K_HEC, K_WAL, K_SUS, K_NEL, K_OLG, K_CLU, K_GRA2]; g.add(carga);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { const c = crearCajaK(E[(i * 2 + j * 4) % 9]); c.position.set((i - 1.5) * 0.556, piso + 0.015 + KB.y / 2 + j * 0.455, 0.27 + 0.025 * ((i * 3 + j) % 3)); carga.add(c); }
  carga.add(cajaS(CW - 0.2, H - 0.14, 0.3, M.kraft, 0, piso + H / 2 - 0.04, 0.68)); carga.visible = true;
  fusionar(g, [...puertas, carga]); fusionar(carga); g.userData = { puertas, carga }; scene.add(g); return sombras(g);
}
const CAMION = crearCamion();
// =====================================================================================================
// LA PLAYA DE CARGA (x = 180): el camión de culata; la pared navy claro del depósito atrás; hacia +z, el portón de la calle
// =====================================================================================================
const MX = 180, MUE = new THREE.Group(); MUE.position.x = MX; scene.add(MUE);
{
  const pm = mat(0x4a6690, 0.9), pm2 = mat(0x3c5680, 0.9); const p = mesh(new THREE.PlaneGeometry(44, 40), mat(0x8d9bb0, 0.92), 0, 0, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false; MUE.add(p);
  for (const x of [-1.75, 1.75]) { const l = mesh(new THREE.PlaneGeometry(0.14, 9), M.cr, x, 0.004, -4.2); l.rotation.x = -Math.PI / 2; l.castShadow = false; MUE.add(l); }
  { const l = mesh(new THREE.PlaneGeometry(3.64, 0.14), M.cr, 0, 0.004, 0.36); l.rotation.x = -Math.PI / 2; l.castShadow = false; MUE.add(l); }
  MUE.add(cajaS(34, 7, 0.3, pm, 0, 3.5, -12)); MUE.add(cajaS(34, 0.3, 0.4, M.g, 0, 5.0, -11.8)); MUE.add(cajaS(34, 0.9, 0.36, pm2, 0, 0.45, -11.9));
  // el portón cerrado del depósito, detrás del lugar del camión
  MUE.add(cajaS(4.6, 4.2, 0.1, mat(0xcfd6de, 0.7), 0, 2.1, -11.8)); for (let i = 0; i < 9; i++) MUE.add(cajaS(4.6, 0.05, 0.04, mat(0xaab4c0, 0.7), 0, 0.4 + i * 0.44, -11.73)); for (const s of [-1, 1]) MUE.add(cajaS(0.2, 4.4, 0.2, M.navy3, s * 2.4, 2.2, -11.75)); MUE.add(cajaS(5.0, 0.25, 0.2, M.navy3, 0, 4.35, -11.75));
  const pal = [C.kraft, 0xbf9a62, 0x7fc46a, 0xdcd9c8, 0x7fa3cc];
  semilla = 41; for (const sx of [-1, 1]) for (let n = 0; n < 3; n++) for (let i = 0; i < 4; i++) { const x = sx * 3.7, z = -2.0 - i * 1.7, y = n * 1.6; MUE.add(cajaS(1.3, 0.1, 1.6, M.navy3, x, y + 0.12, z)); MUE.add(cajaS(1.1, 0.95 + 0.25 * az(), 1.3, mat(pal[Math.floor(az() * 5)], 0.85), x, y + 0.72, z)); if (n === 0) for (const q of [-0.62, 0.62]) MUE.add(cajaS(0.1, 5.0, 0.1, M.navy3, x + q, 2.5, z + 0.82)); }
  // hacia la calle (el contraplano desde adentro del camión y el del piso)
  for (const s of [-1, 1]) { MUE.add(cajaS(9, 3.4, 0.3, pm, s * 7.4, 1.7, 9)); MUE.add(cajaS(9, 0.2, 0.36, M.g, s * 7.4, 3.0, 9)); MUE.add(cajaS(0.5, 4.2, 0.5, M.navy3, s * 2.9, 2.1, 9)); }
  MUE.add(cajaS(6.3, 0.7, 0.4, M.navy3, 0, 4.2, 9)); const cols = [0xf0e6d0, 0xb9cde0, 0xe8dcc0, 0xd6e2d0]; for (let i = 0; i < 6; i++) { const x = -12.5 + i * 5, h = 4 + ((i * 5) % 3) * 0.8; MUE.add(cajaS(4.9, h, 3, mat(cols[i % 4], 0.9), x, h / 2, 19)); for (const dx of [-1.3, 1.3]) MUE.add(cajaS(1, 1.2, 0.06, mat(0x5f7ba4, 0.4), x + dx, 2, 17.46)); }
}
fusionar(MUE);
