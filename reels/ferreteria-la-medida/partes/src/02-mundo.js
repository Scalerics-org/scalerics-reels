// =====================================================================================================
// LOS LUGARES. Todos miran a +z (los contraplanos tienen su propio decorado): la entrada de "Materiales Gustavo" (x = 0), el mostrador
// con Gustavo atrás (XG = 20), la mesa de la sierra (XS = 30) y la cocina de Walter con el hueco de la heladera (XL = 40)
// =====================================================================================================
Object.assign(M, { blanco: mat(C.blanco, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), acero2: mat(0xd4d9de, 0.28, { metalness: 0.7, side: THREE.DoubleSide }), fondo: mat(0x22365a, 0.95), frente: mat(0x1f3358, 0.92), piso: mat(0xd8d2c0, 0.92), calle: new THREE.MeshBasicMaterial({ color: 0xa9c1d1 }), vereda: new THREE.MeshBasicMaterial({ color: 0xc9cbc6 }), fachada: new THREE.MeshBasicMaterial({ color: 0x8fadc2 }) });
const cil = (r1, r2_, h, m, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
// ---- la madera de pino: tres tonos, vetas a lo largo ----
const pinoT = (tono, sem, vert = false) => lienzo(vert ? 256 : 1024, vert ? 1024 : 256, (x, w, h) => { x.fillStyle = tono; x.fillRect(0, 0, w, h); semilla = sem; if (vert) { x.translate(w, 0); x.rotate(Math.PI / 2); [w, h] = [h, w]; } for (let i = 0; i < 26; i++) { const y = az() * h; x.strokeStyle = `rgba(140,88,36,${0.1 + az() * 0.16})`; x.lineWidth = 1.5 + az() * 4; x.beginPath(); x.moveTo(0, y); for (let X = 0; X <= w; X += 64) x.lineTo(X, y + Math.sin(X * 0.006 + i) * 7); x.stroke(); } for (let i = 0; i < 3; i++) { x.fillStyle = "rgba(120,70,28,0.4)"; x.beginPath(); x.ellipse(az() * w, az() * h, 15, 8, 0, 0, 7); x.fill(); } });
const PINO = ["#efcf98", "#e3bb7e", "#d6a765"].map((c, i) => new THREE.MeshStandardMaterial({ map: pinoT(c, 11 + i * 7), roughness: 0.8 }));
const PINOV = ["#efcf98", "#e3bb7e", "#d6a765"].map((c, i) => new THREE.MeshStandardMaterial({ map: pinoT(c, 41 + i * 7, true), roughness: 0.8 }));
const etiqT = (a, b, fondo = "#5ce611") => lienzo(1200, 640, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#0b1220"; rr(x, 0, 0, w, h, 60); x.fillStyle = fondo; rr(x, 20, 20, w - 40, h - 40, 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, a, 900, 230, w - 110); x.fillText(a, w / 2, h * 0.3); ajustar(x, b, 900, 270, w - 110); x.fillText(b, w / 2, h * 0.72); });
// ---- EL ESTANTE: la tabla de frente (ancho w, fondo h, 3 cm de canto), con su etiqueta. Origen en el centro ----
function crearTabla(w, h, etiq = null, kE = 0.34) {
  const g = new THREE.Group(); g.add(mesh(rbox(w, h, 0.03, 0.006, 2), h > w ? PINOV[0] : PINO[0])); for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.004, h - 0.012, 0.024), M.madera, s * (w / 2 - 0.001), 0, 0));
  if (etiq) { const e = new THREE.Mesh(new THREE.PlaneGeometry(kE, kE * 640 / 1200), new THREE.MeshStandardMaterial({ map: etiqT(...etiq), roughness: 0.6, transparent: true })); e.position.set(0, h > w ? h * 0.3 : 0, 0.0165); g.add(e); g.userData.etiq = e; }
  sombras(g); if (g.userData.etiq) g.userData.etiq.castShadow = false; g.userData.w = w; g.userData.h = h; g.visible = false; scene.add(g); return g;
}
const TB = {
  crudo: crearTabla(0.84, 0.25), corta: crearTabla(0.8, 0.25),
  vert: crearTabla(0.25, 0.82, ["WALTER", "82 × 25"], 0.24),
  walter: crearTabla(0.82, 0.25, ["WALTER", "82 × 25"], 0.4), susana: crearTabla(0.6, 0.4, ["SUSANA", "60 × 40"], 0.4), graciela: crearTabla(0.4, 0.4, ["GRACIELA", "40 × 40"], 0.36),
};
// ---- la cinta métrica: el cuerpo navy y la hoja verde de marca ----
const CINTA = new THREE.Group(); { CINTA.add(caja(0.13, 0.13, 0.07, M.navy, 0, 0, 0, 0.035)); const d = mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.075, 24), M.g); d.rotation.x = Math.PI / 2; CINTA.add(d); sombras(CINTA); } scene.add(CINTA);
const hojaT = lienzo(2048, 128, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; for (let i = 0; i <= 84; i++) x.fillRect(i * (w / 84) - 2, 0, i % 10 ? 4 : 8, i % 5 ? 34 : i % 10 ? 52 : 74); x.fillRect(0, 0, w, 5); x.fillRect(0, h - 5, w, 5); });
hojaT.wrapS = THREE.RepeatWrapping;
const HOJA = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.005), new THREE.MeshStandardMaterial({ map: hojaT, roughness: 0.5, emissive: 0x2a6a08, emissiveIntensity: 0.4 })); HOJA.castShadow = true; scene.add(HOJA);
// estira la hoja entre dos puntos (alto = ancho de la hoja)
function hoja(a, b, alto = 0.05) { const d = b.clone().sub(a); HOJA.visible = d.length() > 0.02; HOJA.position.copy(a).add(b).multiplyScalar(0.5); HOJA.scale.set(d.length(), alto, 1); hojaT.repeat.x = d.length() / 0.84; HOJA.rotation.set(0, Math.atan2(-d.z, d.x), Math.atan2(d.y, Math.hypot(d.x, d.z))); }
// ---- la medida que se ve: rayitas verdes en el aire, de palma a palma; cuando se pierde, se caen ----
const NR = 9, RAYAS = [0, 1, 2].map((gi) => { const g = new THREE.Group(); if (gi === 1) for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(rbox(1, 0.036, 0.016, 0.004, 2), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.064, 0.006), new THREE.MeshBasicMaterial({ color: C.navy })); b.position.z = -0.008; m.add(b); g.add(m); }
  else for (let i = 0; i < NR; i++) { const m = new THREE.Mesh(rbox(1, 0.022, 0.012, 0.006, 2), new THREE.MeshBasicMaterial({ color: C.g, toneMapped: false })); g.add(m); } g.visible = false; scene.add(g); return g; });
function rayas(j, a, b, cae = 0) { const g = RAYAS[j], N = g.children.length, L = a.distanceTo(b), d = L / (N + (N - 1) * 0.75), y = Math.atan2(-(b.z - a.z), b.x - a.x), z = Math.atan2(b.y - a.y, Math.hypot(b.x - a.x, b.z - a.z)); g.visible = cae < 1; g.children.forEach((m, i) => { const u = (0.5 * d + i * 1.75 * d) / L, k = ((i * 37) % 11) / 11, q = cae <= 0 ? 0 : cl(cae * 1.5 - k * 0.4); m.position.lerpVectors(a, b, u); m.position.y -= 1.6 * q * q; m.position.x += (k - 0.5) * 0.3 * q; m.scale.set(d * (1 - 0.3 * q), 1, 1); m.rotation.set(0, y, z + (k - 0.4) * 7 * q); }); }
// tablas paradas contra una pared: n tablas desde x0 hacia dir
function tablasParadas(g, x0, x1, z, sem, { alto = 2.1, ry = 0 } = {}) { semilla = sem; const p = new THREE.Group(); for (let x = x0; x < x1;) { const w = 0.1 + az() * 0.09, h = alto - az() * 0.55, k = Math.floor(az() * 3); const b = mesh(rbox(w, h, 0.03, 0.004, 1), PINOV[k], x + w / 2, h / 2, az() * 0.05); b.rotation.x = -0.05 - az() * 0.02; p.add(b); x += w + 0.012; } p.position.z = z; p.rotation.y = ry; g.add(p); return p; }
// ---- LA ENTRADA ----
const ZD = -0.95, ENT = new THREE.Group(); scene.add(ENT);
const VANO = 0.47;   // medio vano: Walter pasa justo
{
  const g = ENT, W = 2.3, H = 2.12;
  for (const s of [-1, 1]) g.add(cajaS(W, 4.4, 0.12, M.frente, s * (VANO + W / 2), 2.2, ZD - 0.06)); g.add(cajaS(2 * VANO, 4.4 - H, 0.12, M.frente, 0, H + (4.4 - H) / 2, ZD - 0.06));
  for (const s of [-1, 1]) g.add(caja(0.07, H + 0.07, 0.17, M.edge, s * (VANO + 0.02), H / 2, ZD - 0.03, 0.01)); g.add(caja(2 * VANO + 0.11, 0.08, 0.17, M.edge, 0, H + 0.03, ZD - 0.03, 0.01));
  g.add(cajaS(5, 0.05, 0.03, M.g, 0, 2.44, ZD + 0.012));
  // el altillo: tablas largas acostadas arriba de la puerta
  g.add(caja(4.6, 0.05, 0.42, M.edge, 0, 3.02, ZD + 0.2, 0.01)); const PINOS = PINO.map((m) => { const o = m.clone(); o.color.set(0x6f6660); return o; }); semilla = 57; for (let y = 3.05; y < 4.1;) { const h = 0.05 + az() * 0.05, L = 3.6 + az() * 1.1; g.add(mesh(rbox(L, h, 0.26 + az() * 0.08, 0.006, 1), PINOS[Math.floor(az() * 3)], (az() - 0.5) * 0.7, y + h / 2, ZD + 0.2)); y += h + 0.006; }
  // la hoja de la puerta: abierta hacia adentro, contra la pared
  const p = new THREE.Group(); p.position.set(VANO + 0.05, 0, ZD + 0.05); p.rotation.y = 0.16; g.add(p); const w = 0.86; const vid = new THREE.MeshStandardMaterial({ color: 0x6f8fa6, roughness: 0.25 });
  p.add(cajaS(w - 0.1, H - 0.2, 0.012, vid, w / 2, H / 2, 0)); for (const [a, b, x, y] of [[0.07, H - 0.04, 0.035, H / 2], [0.07, H - 0.04, w - 0.035, H / 2], [w, 0.1, w / 2, 0.07], [w, 0.07, w / 2, H - 0.05]]) p.add(caja(a, b, 0.045, M.edge, x, y, 0, 0.008)); p.add(caja(0.03, 0.3, 0.05, M.g, w - 0.035, 1.05, 0.045, 0.012));
  // la vereda y la fachada de enfrente (planos claros)
  g.add(new THREE.Mesh(new THREE.PlaneGeometry(14, 6), M.calle)).children.at(-1).position.set(0, 2.4, -5.2);
  const pl = (w_, h_, m, x, y, z) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w_, h_), m); q.position.set(x, y, z); g.add(q); return q; };
  pl(14, 1.9, M.fachada, 0, 0.55, -5.1); const ve = pl(14, 4.2, M.vereda, 0, -0.02, -3.1); ve.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) { const c = mesh(new THREE.PlaneGeometry(9, 4.4), M.fondo, s * 2.05, 2.2, 2.6); c.rotation.y = -s * Math.PI / 2; g.add(c); }
  const piso = mesh(new THREE.PlaneGeometry(5, 9), M.piso, 0, 0, 3.55); piso.rotation.x = -Math.PI / 2; g.add(piso);
  g.add(cajaS(2 * VANO + 0.2, 0.01, 0.5, M.frente, 0, 0.005, ZD + 0.4));
  tablasParadas(g, -1.95, -0.98, ZD + 0.14, 5, { alto: 2.3 }); tablasParadas(g, 1.5, 2.0, ZD + 0.14, 19, { alto: 2.3 });
  fusionar(g);
}
// ---- EL MOSTRADOR ----
const XG = 20, MOS = { h: 0.98, z: 0, P: 0.6 }, MOST = new THREE.Group(); scene.add(MOST);
{
  const g = MOST, Z = -1.75; g.add(cajaS(8, 4.4, 0.1, M.fondo, XG, 2.2, Z - 0.05));
  tablasParadas(g, XG - 1.9, XG - 0.5, Z + 0.1, 23, { alto: 2.75 }); tablasParadas(g, XG + 0.52, XG + 1.9, Z + 0.1, 67, { alto: 2.75 });
  g.add(caja(1.02, 0.04, 0.24, M.madera, XG, 2.62, Z + 0.12, 0.008)); semilla = 91; for (let x = XG - 0.46; x < XG + 0.36;) { const w = 0.12 + az() * 0.1, h = 0.12 + az() * 0.13, k = Math.floor(az() * 4); g.add(caja(w, h, 0.18, [M.kraft, M.edge, M.gd, M.cr2][k], x + w / 2, 2.64 + h / 2, Z + 0.12, 0.012)); x += w + 0.03; }
  for (const y of [0.9, 1.72]) for (const s of [-1, 1]) g.add(caja(1.45, 0.05, 0.05, M.navy, XG + s * 1.22, y, Z + 0.22, 0.01));
  g.add(caja(3.8, 0.06, MOS.P, M.madera, XG, MOS.h - 0.03, 0, 0.015)); g.add(caja(3.7, MOS.h - 0.06, MOS.P - 0.1, M.edge, XG, (MOS.h - 0.06) / 2, 0, 0.01)); g.add(caja(3.74, 0.06, 0.02, M.g, XG, 0.86, MOS.P / 2 - 0.043, 0.008));
  const piso = mesh(new THREE.PlaneGeometry(9, 9), M.piso, XG, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  fusionar(g);
}
// el atril donde esperan los tres estantes (Q2e): dos parantes y un listón por estante
const ATRIL = new THREE.Group(); scene.add(ATRIL); ATRIL.visible = false; const YE = { walter: 1.02, susana: 1.31, graciela: 1.75 };
for (const s of [-1, 1]) ATRIL.add(caja(0.06, 1.24, 0.05, M.edge, XG + s * 0.15, MOS.h + 0.62, -0.02, 0.01)); for (const [k, w] of [["walter", 0.9], ["susana", 0.7], ["graciela", 0.5]]) ATRIL.add(caja(w, 0.035, 0.11, M.edge, XG, YE[k] - 0.02, 0.05, 0.008));
// ---- LA SIERRA: mesa navy con ranura, guarda crema, medio disco que gira. El corte va a lo largo de z en x = XS + 0.2 ----
const XS = 30, SIE = new THREE.Group(), XC = XS + 0.17, YM = 0.92; scene.add(SIE);
const DISCO = new THREE.Group();
{
  const g = SIE; g.add(cajaS(7, 4.4, 0.1, M.fondo, XS, 2.2, -1.9)); tablasParadas(g, XS - 1.8, XS + 1.8, -1.75, 77, { alto: 2.5 });
  g.add(caja(1.7, 0.07, 1.0, M.edge, XS, YM - 0.035, 0, 0.015)); g.add(caja(1.5, YM - 0.07, 0.8, M.frente, XS, (YM - 0.07) / 2, 0, 0.02)); g.add(caja(1.7, 0.03, 0.02, M.g, XS, YM - 0.035, 0.505, 0.006));
  g.add(cajaS(0.022, 0.004, 0.62, M.navy, XC, YM + 0.0015, 0)); g.add(caja(1.6, 0.07, 0.04, M.metal, XS, YM + 0.035, -0.36, 0.008));
  const piso = mesh(new THREE.PlaneGeometry(9, 6), M.piso, XS, 0, 1); piso.rotation.x = -Math.PI / 2; g.add(piso); fusionar(g);
  // el disco con dientes y la guarda
  const s = new THREE.Shape(), n = 36, R = 0.2; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, b = ((i + 0.75) / n) * Math.PI * 2; s[i ? "lineTo" : "moveTo"](Math.cos(a) * R, Math.sin(a) * R); s.lineTo(Math.cos(b) * (R + 0.014), Math.sin(b) * (R + 0.014)); } s.closePath();
  const d = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }), M.acero2); d.position.z = -0.003; DISCO.add(d); DISCO.add(cil(0.05, 0.05, 0.02, M.navy)).children.at(-1).rotation.x = Math.PI / 2; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, h = mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 14), M.navy2, Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0); h.rotation.x = Math.PI / 2; DISCO.add(h); }
  const ej = new THREE.Group(); ej.position.set(XC, YM - 0.02, -0.03); ej.rotation.y = Math.PI / 2; ej.add(DISCO); g.add(ej);
  const gu = mesh(new THREE.TorusGeometry(0.235, 0.026, 12, 40, Math.PI * 0.62), M.cr, XC, YM - 0.02, -0.03); gu.rotation.y = Math.PI / 2; gu.rotation.order = "YXZ"; gu.rotation.z = Math.PI * 0.38; g.add(gu);
}
// la tabla que se corta y el pedacito (dos piezas a los lados del disco)
const CORTA = { a: mesh(new THREE.BoxGeometry(0.7, 0.03, 0.25), PINO[0]), b: mesh(new THREE.BoxGeometry(0.07, 0.034, 0.25), PINO[1]) }; for (const k in CORTA) { CORTA[k].visible = false; scene.add(CORTA[k]); }
const ASERRIN = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.008, 0.008), PINO[0], 40); ASERRIN.frustumCulled = false; ASERRIN.visible = false; scene.add(ASERRIN);
// ---- LA COCINA DE WALTER: el hueco de 82 entre la pared y la heladera ----
const XL = 40, GAP = 0.41, LIV = new THREE.Group(), LIVF = new THREE.Group(), LIVO = new THREE.Group(); scene.add(LIV); LIV.add(LIVF);
M.tiza = new THREE.MeshStandardMaterial({ color: 0xe9e3d2, roughness: 1 }); M.crema2 = mat(0xdcd4bf, 0.95); M.helad = mat(0xf4f3ee, 0.4); M.azul = mat(0x3d5c86, 0.85); M.g2azul = mat(0x6d8db8, 0.8);
{
  const g = LIV; g.add(caja(1.6, 3.2, 0.7, M.azul, XL - GAP - 0.8, 1.6, -0.35, 0.008)); g.add(caja(1.62, 0.12, 0.72, M.navy3, XL - GAP - 0.8, 0.06, -0.345, 0.006));   // la pared de costado
  g.add(caja(0.78, 1.82, 0.7, M.helad, XL + GAP + 0.39, 0.93, -0.35, 0.045)); g.add(caja(0.74, 0.012, 0.01, M.cr3, XL + GAP + 0.39, 1.28, 0.003, 0.002)); g.add(caja(0.035, 0.3, 0.05, M.navy, XL + GAP + 0.09, 1.5, 0.03, 0.015)); g.add(caja(0.035, 0.42, 0.05, M.navy, XL + GAP + 0.09, 0.98, 0.03, 0.015));   // la heladera y sus manijas
  g.add(cajaS(0.02, 3.1, 0.012, M.g2azul, XL - GAP - 0.01, 1.6, 0.002));
  const piso = mesh(new THREE.PlaneGeometry(9, 9), M.madera, XL, 0, 1); piso.rotation.x = -Math.PI / 2; g.add(piso);
  const fondo = mesh(new THREE.PlaneGeometry(9, 4.4), M.tiza, XL, 2.2, -0.72); LIVF.add(fondo);
  // la otra pared de la cocina (de frente a la cámara que mira desde adentro del hueco): la ventana de noche y los azulejos
  const o = LIVO; o.position.set(XL, 0, 2.6); o.rotation.y = Math.PI; g.add(o); o.add(mesh(new THREE.PlaneGeometry(9, 4.4), M.crema2, 0, 2.2, 0)); o.add(caja(3.2, 0.9, 0.5, M.azul, 0.2, 0.45, 0.25, 0.02)); o.add(caja(3.3, 0.05, 0.54, M.madera, 0.2, 0.92, 0.26, 0.01));
  o.add(cajaS(1.0, 0.86, 0.02, new THREE.MeshBasicMaterial({ color: 0x14213b }), -0.72, 1.86, 0.02)); for (const [w, h, x, y] of [[1.1, 0.07, -0.72, 2.31], [1.1, 0.07, -0.72, 1.41], [0.07, 0.96, -1.24, 1.86], [0.07, 0.96, -0.2, 1.86], [0.04, 0.9, -0.72, 1.86]]) o.add(caja(w, h, 0.06, M.blanco, x, y, 0.04, 0.008)); const lu = new THREE.Mesh(new THREE.CircleGeometry(0.07, 24), new THREE.MeshBasicMaterial({ color: 0xf3eeda })); lu.position.set(-0.5, 2.08, 0.034); o.add(lu);
}
