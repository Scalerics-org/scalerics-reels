// ---- el balde (dado vuelta es el asiento de Pepe) ----
M.balde = mat(0xe3dfd2, 0.6);
function crearBalde() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.36, 22), M.balde, 0, 0.18, 0));
  const ar = mesh(new THREE.TorusGeometry(0.2, 0.012, 6, 24), M.cr3, 0, 0.36, 0); ar.rotation.x = Math.PI / 2; g.add(ar);
  return sombras(g);
}
// ---- celulares y tubo ----
const celMoT = lienzo(400, 810, () => {}); const CEL_MO = crearCelular(celMoT, C.navy3, 0.08, 0.162); scene.add(CEL_MO);
{ const f = caja(0.094, 0.176, 0.008, M.g, 0, 0, 0, 0.013); CEL_MO.add(f); const a = caja(0.026, 0.04, 0.006, M.navy, 0.022, 0.05, -0.008, 0.006); CEL_MO.add(a); for (const y of [0.059, 0.041]) { const l = mesh(new THREE.CylinderGeometry(0.0072, 0.0072, 0.004, 16), M.metal, 0.022, y, -0.012); l.rotation.x = Math.PI / 2; CEL_MO.add(l); }
  const gt = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, h / 2, 116, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 170); x.fillText("M", w / 2, h / 2 + 8); });
  const gp = plano(0.034, 0.034, gt, -0.008, -0.012, -0.0072); gp.rotation.y = Math.PI; CEL_MO.add(gp); }
const TUBO = new THREE.Group(); scene.add(TUBO);
{ const m = mat(0xefeee5, 0.5); TUBO.add(caja(0.05, 0.2, 0.045, m, 0, 0, 0, 0.02)); TUBO.add(caja(0.065, 0.06, 0.06, m, 0, 0.11, 0.02, 0.02)); TUBO.add(caja(0.065, 0.06, 0.06, m, 0, -0.11, 0.02, 0.02)); sombras(TUBO); }

// =====================================================================================================
// EL LIVING DE MÓNICA (x = XL): 4 x 4 m, de x XL-2 a XL+2 y de z -2 (fondo) a +2 (la cámara). 7 x 7 baldosas de 60 x 60:
// la última fila (fondo) y la última columna (derecha) van cortadas a 40.
// =====================================================================================================
const XL = 60, ZL = 0, ALTO_L = 2.75, LB = 0.6;
const HUE = { i: 3, j: 1 };                                   // el hueco: columna del medio, segunda fila desde la cámara
const colX = (i) => (i < 6 ? XL - 2 + LB * i + LB / 2 : XL + 1.8), filZ = (j) => (j < 6 ? 2 - LB * j - LB / 2 : -1.8);
const HX = colX(HUE.i), HZ = filZ(HUE.j);
const LIV = new THREE.Group(); scene.add(LIV);
M.pared = mat(0x1b2c4a, 0.9); M.zoc = mat(0xe9e7dc, 0.7); M.junta2 = mat(0x8f918f, 0.95); M.contra = mat(0xa3a49f, 0.97);
{
  const g = LIV;
  const pf = mesh(new THREE.BoxGeometry(4.3, ALTO_L, 0.1), M.pared, XL, ALTO_L / 2, -2.05); g.add(pf);
  for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.1, ALTO_L, 5.4), M.pared, XL + s * 2.05, ALTO_L / 2, 0.65));
  g.add(caja(4.0, 0.11, 0.03, M.zoc, XL, 0.055, -1.985, 0.006)); for (const s of [-1, 1]) g.add(caja(0.03, 0.11, 4.0, M.zoc, XL + s * 1.985, 0.055, 0, 0.006));
  const te = mesh(new THREE.PlaneGeometry(4.2, 6), new THREE.MeshBasicMaterial({ color: 0xd9d7c9 }), XL, ALTO_L, 0.9); te.rotation.x = Math.PI / 2; te.castShadow = false; g.add(te);
  // el umbral (adelante del piso, del lado de la cámara): piedra navy
  const um = mesh(new THREE.BoxGeometry(4.2, 0.02, 1.6), M.zoc, XL, -0.04, 2.8); um.castShadow = false; g.add(um);
  // la ventana del fondo (a la izquierda): marco crema, el cielo
  const vx = XL - 1.25, vy = 1.62;
  g.add(caja(1.0, 1.16, 0.06, M.zoc, vx, vy, -1.99, 0.015));
  g.add(caja(1.1, 0.05, 0.14, M.zoc, vx, vy - 0.6, -1.95, 0.01));
  for (const s of [-1, 1]) g.add(caja(0.42, 0.5, 0.01, new THREE.MeshBasicMaterial({ color: 0xcfe0e6 }), vx + s * 0.225, vy + 0.265, -1.955, 0.004)), g.add(caja(0.42, 0.5, 0.01, new THREE.MeshBasicMaterial({ color: 0xcfe0e6 }), vx + s * 0.225, vy - 0.265, -1.955, 0.004));
  // un enchufe
  g.add(caja(0.12, 0.08, 0.015, M.zoc, XL + 1.3, 0.35, -1.99, 0.006));
}
fusionar(LIV); LIV.traverse((o) => { if (o.isMesh) o.castShadow = false; });   // las paredes no tapan el sol: el piso parejo
// ---- la baldosa: crema 0427 y tostada 0512 (mismo dibujo, otro tono) ----
const TONO = { a: "#efeee5", b: "#d0bba6" };   // a: el piso · b: la prima (ver NOTAS: elegido en miniatura)
function baldosaTex(base, veta) {
  return lienzo(512, 512, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); semilla = 33;
    x.strokeStyle = veta; x.lineCap = "round";
    // vetas suaves de porcelanato: bandas anchas y difusas, sin quiebres (que no parezcan rajaduras)
    x.filter = "blur(9px)"; for (let i = 0; i < 7; i++) { const x0 = az() * w, y0 = -40, x1 = x0 + (az() - 0.2) * 320; x.globalAlpha = 0.3 + az() * 0.25; x.lineWidth = 10 + az() * 26; x.beginPath(); x.moveTo(x0, y0); x.bezierCurveTo(x0 + 90, h * 0.35, x1 - 120, h * 0.6, x1, h + 40); x.stroke(); } x.filter = "none";
    x.globalAlpha = 1; x.strokeStyle = veta; x.globalAlpha = 0.5; x.lineWidth = 7; x.strokeRect(0, 0, w, h); x.globalAlpha = 1;
  });
}
const balT = { a: baldosaTex(TONO.a, "#cfccbc"), b: baldosaTex(TONO.b, "#b8a18b") };
const matBal = (t, canto) => { const cara = new THREE.MeshStandardMaterial({ map: t, roughness: 0.16, metalness: 0.05, envMapIntensity: 1.5 }), c = mat(canto, 0.6); return [c, c, cara, c, c, c]; };
const MBAL = { a: matBal(balT.a, 0xdedccf), b: matBal(balT.b, 0xc6b09a) };
const geoBal = new THREE.BoxGeometry(LB - 0.012, 0.012, LB - 0.012);
const PISO = new THREE.InstancedMesh(geoBal, MBAL.a, 48); PISO.receiveShadow = true; scene.add(PISO);
{ let n = 0; const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), ej = V3(0, 1, 0);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { if (i === HUE.i && j === HUE.j) continue; const gira = i < 6 && j < 6 ? ((i * 7 + j * 3) % 4) * Math.PI / 2 : 0; q0.setFromAxisAngle(ej, gira); m4.compose(V3(colX(i), -0.006, filZ(j)), q0, V3(i < 6 ? 1 : 0.665, 1, j < 6 ? 1 : 0.665)); PISO.setMatrixAt(n++, m4); }
  PISO.frustumCulled = false; }
// dos filas más hacia la cámara (el pasillo, mismo porcelanato): el piso no se corta antes del borde de abajo del cuadro
const PISO_P = new THREE.InstancedMesh(geoBal, MBAL.a, 14); PISO_P.receiveShadow = true; PISO_P.frustumCulled = false; scene.add(PISO_P);
for (let i = 0; i < 14; i++) { const c = i % 7, m4 = new THREE.Matrix4(); m4.compose(V3(colX(c), -0.006, 2.3 + LB * Math.floor(i / 7)), new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), c < 6 ? ((i * 5) % 4) * Math.PI / 2 : 0), V3(c < 6 ? 1 : 0.665, 1, 1)); PISO_P.setMatrixAt(i, m4); }
function crearBaldosa(k) { const m = new THREE.Mesh(geoBal, MBAL[k]); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; }
const B_CREMA = crearBaldosa("a"), B_PRIMA = crearBaldosa("b");
const REPUESTO = [0, 1, 2].map(() => crearBaldosa("a"));
{ const cl2 = MBAL.a.map((m) => { const n = m.clone(); n.emissive = new THREE.Color(m.map ? 0x9a988e : 0x7a786e); if (m.map) n.emissiveMap = m.map; return n; }); REPUESTO.forEach((m) => (m.material = cl2)); }   // de canto a la luz: un poco más claras
REPUESTO.forEach((m, k) => { m.rotation.set(0, 0, Math.PI / 2 - 0.2 - k * 0.03); m.position.set(XL + 1.9 - k * 0.07, 0.29, 0.25 + k * 0.17); });
// ---- la junta (el fondo gris entre baldosas) con el agujero, y el hueco hundido con el adhesivo peinado ----
const JUNTA = new THREE.Group(); scene.add(JUNTA);
{
  const sh = new THREE.Shape(); sh.moveTo(-2, -2); sh.lineTo(2, -2); sh.lineTo(2, 2); sh.lineTo(-2, 2); sh.closePath();
  const a = LB / 2 - 0.004, hx = HX - XL, hy = -HZ, ag = new THREE.Path(); ag.moveTo(hx - a, hy - a); ag.lineTo(hx - a, hy + a); ag.lineTo(hx + a, hy + a); ag.lineTo(hx + a, hy - a); ag.closePath(); sh.holes.push(ag);
  const p = mesh(new THREE.ShapeGeometry(sh), M.junta2, XL, -0.006, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false; JUNTA.add(p);
  const q2 = mesh(new THREE.PlaneGeometry(4, 1.2), M.junta2, XL, -0.006, 2.6); q2.rotation.x = -Math.PI / 2; q2.castShadow = false; JUNTA.add(q2);
}
const HUECO = new THREE.Group(); scene.add(HUECO);
{
  const pr = 0.055, t = lienzo(512, 512, (x, w, h) => {   // el contrapiso con el peinado de la llana dentada
    x.fillStyle = "#77797a"; x.fillRect(0, 0, w, h); semilla = 91;
    for (let i = -2; i < 13; i++) { const y = i * 43 + 8 + (az() - 0.5) * 16, k = az() * 46; x.strokeStyle = "#8f9190"; x.lineWidth = 15 + az() * 7; x.beginPath(); x.moveTo(-10, y + 30 + k); x.bezierCurveTo(150, y - 20 + k, 340, y + 50, 530, y - 10 + k * 0.6); x.stroke(); x.strokeStyle = "#565859"; x.lineWidth = 6 + az() * 4; x.beginPath(); x.moveTo(-10, y + 43 + k); x.bezierCurveTo(150, y - 7 + k, 340, y + 63, 530, y + 3 + k * 0.6); x.stroke(); }
    for (const [gx, gy, ga, gb] of [[0, 0, 110, 0], [0, 0, 0, 110], [w, 0, w - 70, 0], [0, h, 0, h - 60]]) { const g = x.createLinearGradient(gx, gy, ga, gb); g.addColorStop(0, "rgba(12,14,18,0.8)"); g.addColorStop(1, "rgba(12,14,18,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  });
  const f = mesh(new THREE.PlaneGeometry(LB, LB), new THREE.MeshStandardMaterial({ map: t, roughness: 1 }), HX, -pr, HZ); f.rotation.x = -Math.PI / 2; f.castShadow = false; HUECO.add(f);
  const mo = mat(0x6a6c6c, 1, { side: THREE.DoubleSide });
  for (const [dx, dz, ry] of [[0, -LB / 2, 0], [0, LB / 2, Math.PI], [-LB / 2, 0, Math.PI / 2], [LB / 2, 0, -Math.PI / 2]]) { const c = mesh(new THREE.PlaneGeometry(LB, pr), mo, HX + dx, -pr / 2, HZ + dz); c.rotation.y = ry; c.castShadow = false; HUECO.add(c); }
}
// ---- el contrapiso (Q1): cemento gris con manchas ----
const CONTRA = new THREE.Group(); scene.add(CONTRA);
{
  const t = lienzo(1024, 1024, (x, w, h) => { x.fillStyle = "#a6a7a2"; x.fillRect(0, 0, w, h); semilla = 19; for (let i = 0; i < 70; i++) { x.fillStyle = i % 2 ? "rgba(120,122,120,0.16)" : "rgba(205,205,198,0.2)"; x.beginPath(); x.ellipse(az() * w, az() * h, 30 + az() * 120, 20 + az() * 70, az() * 3, 0, 7); x.fill(); } x.strokeStyle = "rgba(70,72,74,0.5)"; x.lineWidth = 3; x.beginPath(); x.moveTo(120, 900); x.lineTo(330, 760); x.lineTo(420, 610); x.lineTo(640, 560); x.stroke(); });
  const p = mesh(new THREE.PlaneGeometry(4, 5.2), new THREE.MeshStandardMaterial({ map: t, roughness: 1 }), XL, 0.001, 0.6); p.rotation.x = -Math.PI / 2; p.castShadow = false; CONTRA.add(p);
}
// ---- las cosas de la obra: el balde de Pepe, la bolsa de pegamento, la llana, la maza de goma, el foco colgado ----
const BALDE = crearBalde(); BALDE.rotation.x = Math.PI; scene.add(BALDE);
const COSAS = new THREE.Group(); scene.add(COSAS);
{
  const bt = lienzo(640, 420, (x, w, h) => { x.fillStyle = "#e8dcc0"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, h * 0.3, w, h * 0.4); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PEGAMENTO", 900, 110, w - 60); x.fillText("PEGAMENTO", w / 2, h / 2 + 4); });
  const b = new THREE.Mesh(rbox(0.52, 0.36, 0.2, 0.06, 3), [M.kraft, M.kraft, M.kraft, M.kraft, new THREE.MeshStandardMaterial({ map: bt, roughness: 0.85 }), M.kraft]); b.position.set(XL - 0.02, 0.18, -1.7); b.castShadow = true; COSAS.add(b);
  const b2 = crearBalde(); b2.position.set(XL + 0.6, 0, -1.62); COSAS.add(b2);
  // el foco colgado del techo
  COSAS.add(caja(0.012, 0.5, 0.012, M.navy, XL + 0.62, ALTO_L - 0.25, -0.9, 0.004)); COSAS.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.07, 12), M.navy, XL + 0.62, ALTO_L - 0.53, -0.9));
  COSAS.add(mesh(new THREE.SphereGeometry(0.055, 16, 12), new THREE.MeshBasicMaterial({ color: 0xf6f0da }), XL + 0.62, ALTO_L - 0.61, -0.9));
}
function crearMaza() { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.3, 10), M.madera, 0, 0.1, 0)); const c = mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.15, 18), mat(0x2b2e34, 0.8), 0, 0.27, 0); c.rotation.z = Math.PI / 2; g.add(c); return sombras(g); }
const MAZA = crearMaza(); scene.add(MAZA);
const LLANA = new THREE.Group(); LLANA.add(caja(0.28, 0.008, 0.12, M.metal, 0, 0.004, 0, 0.003)); LLANA.add(caja(0.16, 0.035, 0.035, M.madera, 0, 0.06, 0, 0.012)); for (const s of [-1, 1]) LLANA.add(caja(0.012, 0.05, 0.012, M.metal, s * 0.06, 0.03, 0, 0.003)); sombras(LLANA); scene.add(LLANA);
// ---- la cinta métrica: el cuerpo navy y la hoja verde de marca ----
const CINTA = new THREE.Group(); { CINTA.add(caja(0.11, 0.11, 0.06, M.navy, 0, 0, 0, 0.03)); const d = mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.064, 20), M.g, 0, 0, 0); d.rotation.x = Math.PI / 2; CINTA.add(d); sombras(CINTA); } scene.add(CINTA);
const hojaT = lienzo(2048, 48, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; for (let i = 0; i < 160; i++) x.fillRect(i * 12.8, 0, 3, i % 5 ? 14 : 26); });
const HOJA = new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 0.006), new THREE.MeshStandardMaterial({ map: hojaT, roughness: 0.5, emissive: 0x2a6a08, emissiveIntensity: 0.35 })); HOJA.castShadow = true; scene.add(HOJA);
// ---- la caja de porcelanato: chata, etiqueta en el canto y en la tapa ----
const CJ = { w: 0.62, h: 0.075, d: 0.62 };
const cantoT = (n, tono) => lienzo(1240, 150, (x, w, h) => {
  x.fillStyle = "#6f86ab"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(11,18,32,0.35)"; x.fillRect(0, h - 7, w, 7); x.fillRect(0, 0, w, 4);
  x.fillStyle = "#f8f7f2"; x.fillRect(330, 12, 580, h - 26); x.fillStyle = tono; x.fillRect(345, 24, 90, h - 50); x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.strokeRect(345, 24, 90, h - 50);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 118); x.fillText(n, 675, h / 2 + 3); });
const tapaT = (n, tono) => lienzo(1000, 1000, (x, w, h) => {
  x.fillStyle = "#6f86ab"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.2)"; x.fillRect(w / 2 - 45, 0, 90, h);
  x.fillStyle = "#f8f7f2"; x.fillRect(60, 270, w - 120, 520); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.strokeRect(60, 270, w - 120, 520);
  x.fillStyle = "#16243d"; x.fillRect(60, 270, w - 120, 170); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 140); x.fillText("PARTIDA", w / 2, 360);
  x.fillStyle = "#0b1220"; x.font = F(900, 300); x.fillText(n, w / 2, 630); });
M.cartonP = mat(0x6f86ab, 0.85); M.cartonIn = mat(0x566b8d, 0.95);
const MCJ = {}; for (const [n, k] of [["0427", "a"], ["0512", "b"]]) { const c = new THREE.MeshStandardMaterial({ map: cantoT(n, TONO[k]), roughness: 0.9 }), t = new THREE.MeshStandardMaterial({ map: tapaT(n, TONO[k]), roughness: 0.9 }); MCJ[n] = [M.cartonP, M.cartonP, t, M.cartonP, c, c]; }
const geoCJ = rbox(CJ.w, CJ.h, CJ.d, 0.008, 2);
function crearCajaP(n) { const m = new THREE.Mesh(geoCJ, MCJ[n]); m.castShadow = true; m.receiveShadow = true; return m; }
function pilaCajas(n, cant, y0 = 0.15, sem = 5) { const g = new THREE.Group(); semilla = 70 + sem; for (const z of [-0.26, 0, 0.26]) g.add(caja(0.72, 0.03, 0.12, M.pallet, 0, y0 - 0.016, z, 0.006)); for (const x of [-0.29, 0, 0.29]) g.add(caja(0.09, y0 - 0.03, 0.68, M.pallet, x, (y0 - 0.03) / 2, 0, 0.006)); for (let i = 0; i < cant; i++) { const c = crearCajaP(n); c.position.set((az() - 0.5) * 0.018, y0 + CJ.h / 2 + i * (CJ.h + 0.002), (az() - 0.5) * 0.012); c.rotation.y = (az() - 0.5) * 0.025; g.add(c); } return sombras(g); }
const PILA13 = pilaCajas("0427", 13); scene.add(PILA13);
const ESTIBA = pilaCajas("0512", 21, 0.15, 9); ESTIBA.position.set(0.08, 0, -1.2); ESTIBA.rotation.y = -0.3; scene.add(ESTIBA);   // detrás del mostrador, a la vista en todos los planos de Gustavo
// la caja abierta que trae Gustavo (P2): sin tapa, asoman los cantos de las baldosas tostadas
const CAJA_AB = new THREE.Group(); scene.add(CAJA_AB);
{ const e = 0.012, h = 0.14, w = 0.6, d = 0.34; CAJA_AB.add(caja(w, e, d, M.cartonP, 0, -h / 2, 0, 0.003));
  const cm = new THREE.MeshStandardMaterial({ map: cantoT("0512", TONO.b), roughness: 0.9 });
  const fr = new THREE.Mesh(new THREE.BoxGeometry(w, h, e), [M.cartonP, M.cartonP, M.cartonP, M.cartonP, cm, M.cartonIn]); fr.position.set(0, 0, d / 2); CAJA_AB.add(fr);
  CAJA_AB.add(caja(w, h, e, M.cartonP, 0, 0, -d / 2, 0.003)); for (const s of [-1, 1]) { CAJA_AB.add(caja(e, h, d, M.cartonP, s * w / 2, 0, 0, 0.003)); const so = caja(0.13, e, d, M.cartonP, s * (w / 2 + 0.05), h / 2 - 0.03, 0, 0.003); so.rotation.z = -s * 0.7; CAJA_AB.add(so); }
  for (let i = 0; i < 3; i++) { const t = caja(w - 0.05, 0.16, 0.022, mat(i % 2 ? 0xd0bba6 : 0xc4ae98, 0.3), 0, 0.03, -0.09 + i * 0.075, 0.003); CAJA_AB.add(t); } sombras(CAJA_AB); }
// las dos cajas de las etiquetas (P2e): en el piso del living, vistas de arriba, con una baldosa de cada una asomando
const ETIQ = new THREE.Group(); scene.add(ETIQ);
{ const l = mesh(new THREE.PlaneGeometry(2.4, 3), M.navy3, 0, 0.012, 0); l.rotation.x = -Math.PI / 2; l.castShadow = false; ETIQ.add(l); }   // una lona navy debajo: las baldosas se recortan
{ [["0427", "a", -0.325], ["0512", "b", 0.325]].forEach(([n, k, dx]) => { const c = crearCajaP(n); c.position.set(dx, CJ.h / 2 + 0.013, 0.36); c.rotation.y = dx * 0.06; ETIQ.add(c); const b = new THREE.Mesh(geoBal, MBAL[k]); b.position.set(dx, 0.02, -0.3); b.castShadow = b.receiveShadow = true; ETIQ.add(b); }); }
// ---- el cartón de la cuenta ----
const cartonT = lienzo(1400, 1000, () => {}); 
function dibujarCarton(x, W, H, a, b) {
  x.fillStyle = "#cfae7c"; x.fillRect(0, 0, W, H); x.strokeStyle = "rgba(120,85,45,0.16)"; x.lineWidth = 7; for (let i = 0; i < 40; i++) { x.beginPath(); x.moveTo(i * 36, 0); x.lineTo(i * 36, H); x.stroke(); }
  x.fillStyle = "#1a2238"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(150); x.fillText("LIVING MÓNICA", W / 2, 150); x.font = CAV(170); x.fillText("16 m² ÷ 1,44 =", W / 2, 350);
  x.font = CAV(240); x.fillText("12 CAJAS", W / 2, 570); x.font = CAV(230); x.fillText("JUSTO", W / 2, 800);
  x.strokeStyle = "#1a2238"; x.lineCap = "round"; x.lineWidth = 15; if (a > 0) { x.beginPath(); x.moveTo(420, 905); x.quadraticCurveTo(420 + 280 * a, 892, 420 + 560 * a, 900); x.stroke(); } if (b > 0) { x.beginPath(); x.moveTo(440, 942); x.quadraticCurveTo(440 + 270 * b, 930, 440 + 540 * b, 936); x.stroke(); }
}
const CARTON = new THREE.Group(); scene.add(CARTON);
{
  const W = 0.42, H = 0.3, sh = new THREE.Shape(); semilla = 12; const pts = []; const lado = (x0, y0, x1, y1, n) => { for (let i = 0; i < n; i++) { const u = i / n; pts.push([lerp(x0, x1, u) + (az() - 0.5) * 0.012, lerp(y0, y1, u) + (az() - 0.5) * 0.012]); } };
  lado(-W / 2, -H / 2, W / 2, -H / 2, 12); lado(W / 2, -H / 2, W / 2, H / 2, 9); lado(W / 2, H / 2, -W / 2, H / 2, 12); lado(-W / 2, H / 2, -W / 2, -H / 2, 9);
  pts.forEach(([a, b], i) => (i ? sh.lineTo(a, b) : sh.moveTo(a, b))); sh.closePath();
  const geo = new THREE.ShapeGeometry(sh); const uv = geo.attributes.uv, po = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, po.getX(i) / W + 0.5, po.getY(i) / H + 0.5);
  const fr = mesh(geo, new THREE.MeshStandardMaterial({ map: cartonT, roughness: 0.95 }), 0, 0, 0.004); CARTON.add(fr);
  const cu = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: false }), mat(0xb8935f, 0.95), 0, 0, -0.003); CARTON.add(cu);
}
// el lápiz de carpintero (inserto)
const LAPIZ_I = new THREE.Group(); { const cu = mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.16, 6), mat(0xd9b44a, 0.6), 0, 0.115, 0); LAPIZ_I.add(cu); LAPIZ_I.add(mesh(new THREE.ConeGeometry(0.0085, 0.03, 6), mat(0xe8dcc0, 0.7), 0, 0.02, 0)); LAPIZ_I.children[1].rotation.x = Math.PI; const m = mesh(new THREE.ConeGeometry(0.003, 0.01, 6), M.navy, 0, 0.004, 0); m.rotation.x = Math.PI; LAPIZ_I.add(m); } scene.add(LAPIZ_I);
// ---- la mano de los insertos (de taller-el-repuesto) ----
function crearManoInserto(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), sombra = mat(new THREE.Color(piel).multiplyScalar(0.78).getHex(), 0.6);
  const palma = mesh(new THREE.SphereGeometry(1, 20, 14), m, 0.038, -0.045, -0.03); palma.scale.set(0.05, 0.05, 0.03); g.add(palma);
  for (let i = 0; i < 4; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0115 - i * 0.0008, 0.034 - i * 0.003, 4, 12), i % 2 ? sombra : m, 0.05 - i * 0.002, -0.012 - i * 0.022, -0.004 + i * 0.001); d.rotation.z = Math.PI / 2 + 0.08; g.add(d); }
  const pul = new THREE.Group(); g.add(pul); pul.position.set(0.014, -0.012, 0.006); pul.rotation.z = -0.32;
  pul.add(mesh(new THREE.CapsuleGeometry(0.0125, 0.026, 4, 12), m, 0, 0.012, 0)); const f2 = mesh(new THREE.CapsuleGeometry(0.0108, 0.02, 4, 12), m, 0.002, 0.042, 0.002); f2.rotation.z = -0.12; pul.add(f2);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.085, 1.6, 16), mat(manga, 0.6), 0.24, -0.84, -0.035); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
  return g;
}
const MANO_G = crearManoInserto(PIEL.media, MARCA.cr); scene.add(MANO_G);
// ---- las botas de Pepe (insertos P3b y P4b): botas de trabajo marrones, suela oscura, cordones crema, pantalón gris ----
const BOTAS = new THREE.Group(); scene.add(BOTAS);
const BOTA = [-1, 1].map((s) => {
  const b = new THREE.Group(); BOTAS.add(b); const cu = mat(0x6b452c, 0.7), cu2 = mat(0x553522, 0.75), su = mat(0x201a17, 0.9), pa = mat(0x6b6e75, 0.85), co = mat(0xefeee5, 0.7);
  b.add(caja(0.25, 0.045, 0.52, su, 0, 0.0225, 0.0, 0.02)); b.add(caja(0.235, 0.12, 0.49, cu, 0, 0.1, 0.0, 0.055));
  const pt = mesh(new THREE.SphereGeometry(1, 24, 16), cu2, 0, 0.105, 0.14); pt.scale.set(0.12, 0.085, 0.13); b.add(pt);
  b.add(mesh(new THREE.CylinderGeometry(0.105, 0.115, 0.26, 24), cu, 0, 0.26, -0.1)); const ri = mesh(new THREE.TorusGeometry(0.107, 0.018, 8, 26), cu2, 0, 0.385, -0.1); ri.rotation.x = Math.PI / 2; b.add(ri);
  for (let i = 0; i < 4; i++) { const c = caja(0.11, 0.016, 0.016, co, 0, 0.17 + i * 0.05, 0.075 - i * 0.02, 0.007); c.rotation.z = i % 2 ? 0.2 : -0.2; b.add(c); }
  const pan = mesh(new THREE.CylinderGeometry(0.125, 0.12, 1.1, 24), pa, 0, 0.93, -0.1); b.add(pan); const do_ = mesh(new THREE.TorusGeometry(0.118, 0.022, 8, 26), pa, 0, 0.39, -0.1); do_.rotation.x = Math.PI / 2; b.add(do_);
  b.userData.s = s; b.scale.set(0.95, 0.95, 1.0); sombras(b); return b;
});
// ---- los muebles (P4, Q4): sillón navy y puf contra la pared derecha, planta, lámpara de pie, cuadros, aparador ----
const MUEB = new THREE.Group(); scene.add(MUEB);
const SOF = { x: XL + 1.52, z: 1.15, asiento: 0.44, brazo: 0.62, zb: 0.28 };
M.sofa = mat(0x6a8abb, 0.92); M.sofa2 = mat(0x567399, 0.92); M.hoja = mat(0x3f7a2a, 0.8, { side: THREE.DoubleSide }); M.hoja2 = mat(0x55953a, 0.8, { side: THREE.DoubleSide });
{
  const g = MUEB, S0 = SOF;
  // el sillón: mira a -x
  g.add(caja(0.86, 0.26, 1.72, M.sofa2, S0.x, 0.2, S0.z, 0.05)); g.add(caja(0.26, 0.62, 1.72, M.sofa, S0.x + 0.33, 0.56, S0.z, 0.09));
  for (const s of [-1, 1]) g.add(caja(0.84, 0.44, 0.22, M.sofa, S0.x - 0.01, 0.4, S0.z + s * 0.87, 0.08));
  for (const s of [-1, 1]) g.add(caja(0.62, 0.15, 0.74, M.sofa, S0.x - 0.1, 0.38, S0.z + s * 0.38, 0.06));
  const al = caja(0.12, 0.36, 0.36, M.g, S0.x + 0.12, 0.62, S0.z - 0.5, 0.05); al.rotation.z = -0.25; g.add(al);
  for (const s of [-1, 1]) for (const k of [-1, 1]) g.add(caja(0.05, 0.08, 0.05, M.madera, S0.x + s * 0.36, 0.04, S0.z + k * 0.78, 0.01));
  // el aparador bajo al fondo y un cuadro abstracto arriba
  g.add(caja(1.3, 0.5, 0.36, M.madera, XL + 0.35, 0.36, -1.78, 0.02)); for (const s of [-1, 0, 1]) g.add(caja(0.4, 0.4, 0.02, M.mesada, XL + 0.35 + s * 0.42, 0.36, -1.595, 0.01)), g.add(caja(0.08, 0.02, 0.02, M.navy, XL + 0.35 + s * 0.42, 0.42, -1.58, 0.005));
  for (const s of [-1, 1]) g.add(caja(0.05, 0.12, 0.05, M.navy, XL + 0.35 + s * 0.55, 0.06, -1.78, 0.01));
  const cuT = lienzo(900, 640, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.beginPath(); x.arc(300, 330, 190, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.moveTo(420, 540); x.lineTo(640, 130); x.lineTo(800, 540); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.beginPath(); x.moveTo(90, 560); x.lineTo(820, 560); x.stroke(); });
  g.add(caja(1.02, 0.74, 0.04, M.navy, XL + 0.35, 1.72, -1.97, 0.012)); g.add(plano(0.94, 0.66, cuT, XL + 0.35, 1.72, -1.945));
  { const p = plano(0.8, 0.56, cuT, XL + 1.945, 1.85, 0.62); p.rotation.y = -Math.PI / 2; const m = caja(0.04, 0.64, 0.88, M.navy, XL + 1.97, 1.85, 0.62, 0.012); g.add(m, p); }
  // la planta grande (rincón del fondo a la derecha)
  const px = XL + 1.6, pz = -1.5; g.add(mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.36, 22), M.zoc, px, 0.18, pz)); const ti = mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.02, 22), mat(0x4a3a2c, 1), px, 0.355, pz); g.add(ti);
  const hs = new THREE.Shape(); hs.moveTo(0, 0); hs.bezierCurveTo(0.12, 0.12, 0.13, 0.42, 0, 0.62); hs.bezierCurveTo(-0.13, 0.42, -0.12, 0.12, 0, 0); const hg = new THREE.ShapeGeometry(hs, 8); { const p = hg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, y * y * 0.55 + Math.abs(p.getX(i)) * 0.35); } hg.computeVertexNormals(); }
  semilla = 55; for (let i = 0; i < 13; i++) { const a = i * 2.4, y = 0.36 + (i % 4) * 0.14, h = mesh(hg, i % 2 ? M.hoja : M.hoja2, px + Math.sin(a) * 0.04, y, pz + Math.cos(a) * 0.04); h.rotation.set(0, a, 0); h.rotateX(0.35 + az() * 0.35); h.scale.setScalar(0.9 + az() * 0.5); g.add(h); }
  // la lámpara de pie (rincón del fondo a la izquierda)
  const lx = XL - 1.72, lz = -1.45; g.add(mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.03, 24), M.navy, lx, 0.015, lz)); g.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.5, 10), M.navy, lx, 0.76, lz)); g.add(mesh(new THREE.CylinderGeometry(0.15, 0.22, 0.28, 26, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe3ad, side: THREE.DoubleSide }), lx, 1.6, lz));
  // la cortina
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) g.add(caja(0.075, 1.45, 0.05, i % 2 ? M.cr2 : M.cr, XL - 1.25 + s * (0.42 + i * 0.066), 1.5, -1.9, 0.02)); g.add(caja(1.6, 0.025, 0.025, M.navy, XL - 1.2, 2.25, -1.9, 0.01));
}
fusionar(MUEB);
const PUF = new THREE.Group(); { const p = mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.34, 28), M.sofa, 0, 0.18, 0); PUF.add(p); const c = mesh(new THREE.SphereGeometry(1, 24, 12), M.sofa, 0, 0.34, 0); c.scale.set(0.205, 0.05, 0.205); PUF.add(c); } scene.add(PUF);
const BANDEJA = crearBandejaBizcochos(); BANDEJA.scale.setScalar(1.25); scene.add(BANDEJA);
const MATE_P = crearMate(); MATE_P.scale.setScalar(1.1); scene.add(MATE_P);
// ---- las botas puestas en Pepe (P3k, P4, P4q): las mismas de los insertos en vez de sus zapatos; tapan la baldosa ----
const PIZ_L = new THREE.Mesh(new THREE.PlaneGeometry(1.86, 0.98), new THREE.MeshStandardMaterial({ roughness: 0.7, map: lienzo(1520, 800, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(239,238,229,0.16)"; x.lineWidth = 8; for (let f = 0; f < 5; f++) { x.beginPath(); x.moveTo(90, 160 + f * 120); x.lineTo(w - 90, 160 + f * 120); x.stroke(); if (f < 4) for (let c = 0; c < 6; c++) { const X = 90 + (c + (f % 2 ? 0.5 : 1)) * 223; if (X < w - 90) { x.beginPath(); x.moveTo(X, 160 + f * 120); x.lineTo(X, 280 + f * 120); x.stroke(); } } } }) })); PIZ_L.position.set(-1.05, 2.25, ZF + 0.106); scene.add(PIZ_L);   // el pizarrón sin precios (los tapaban a medias las burbujas): una pared de ladrillos en tiza
