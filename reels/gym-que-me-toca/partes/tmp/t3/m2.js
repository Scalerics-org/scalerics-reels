const RELOJ = new THREE.Group(); RELOJ.position.set(2.05, 2.62, ZF + 0.06); RELOJ.scale.setScalar(0.72); scene.add(RELOJ);
{ RELOJ.add(caja(1.25, 0.52, 0.08, M.navy3, 0, 0, -0.03, 0.02)); RELOJ.add(plano(1.12, 0.42, relojT, 0, 0, 0.012, true)); }
let cReloj = "";
function ponerReloj(hh, mm) { const k = `${hh}:${mm}`; if (k === cReloj) return; cReloj = k; dibujarReloj(relojT.userData.x, 640, 240, hh, mm); relojT.needsUpdate = true; }

// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
const Y = MOS.Y;
const BOX = { x: 1.3, z: -3.9 };            // dónde vive la caja en el mostrador
const TAB = { x: 1.78, z: -3.93 };          // la tablet (parte 2)
// ---- LA CAJA DE ZAPATOS: cartón crema, la tapa abajo (la caja apoyada en su tapa), "FICHAS" a marcador; 180 fichas paradas ----
const BX = { w: 0.22, h: 0.115, l: 0.34, e: 0.006 };
const MARC = (s) => `700 ${s}px "Caveat", cursive`;
const cartonC = "#e6dcc3";
const etiqT = (bandas, ancho) => lienzo(ancho, 256, (x, w, h) => {
  x.fillStyle = cartonC; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineCap = "round";
  if (!bandas) { x.font = MARC(210); x.lineWidth = 7; x.strokeStyle = "#16243d"; x.fillText("FICHAS", w / 2, h / 2 + 6); x.strokeText("FICHAS", w / 2, h / 2 + 6); }
  else { x.font = MARC(120); x.fillStyle = "#6a6f7c"; x.fillText("FICHAS", w / 2, 62); x.strokeStyle = "#c7655b"; x.lineWidth = 12; x.beginPath(); x.moveTo(w / 2 - 170, 70); x.lineTo(w / 2 + 170, 52); x.stroke();
    x.font = MARC(150); x.fillStyle = "#16243d"; x.lineWidth = 5; x.strokeStyle = "#16243d"; x.fillText("BANDAS", w / 2, 178); x.strokeText("BANDAS", w / 2, 178); }
});
const ETQ = { f: [etiqT(false, 512), etiqT(false, 760)], b: [etiqT(true, 512), etiqT(true, 760)] };
M.cartonZ = mat(0xe6dcc3, 0.9); M.cartonZ2 = mat(0xd3c7a8, 0.9);
const CAJA_Z = new THREE.Group(); scene.add(CAJA_Z);
const CAJA_IN = new THREE.Group(); CAJA_Z.add(CAJA_IN);       // lo que se da vuelta con la caja
const ETQ_M = [];
{ const { w, h, l, e } = BX;
  CAJA_IN.add(caja(w, e, l, M.cartonZ, 0, e / 2, 0, 0.002));
  for (const s of [-1, 1]) { CAJA_IN.add(caja(e, h, l, M.cartonZ, s * (w / 2 - e / 2), h / 2, 0, 0.002)); CAJA_IN.add(caja(w, h, e, M.cartonZ, 0, h / 2, s * (l / 2 - e / 2), 0.002)); }
  // las etiquetas: el frente corto (+z), el de atrás (-z) y los dos largos
  const et = (W, H2, i, x, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H2), new THREE.MeshStandardMaterial({ map: ETQ.f[i], roughness: 0.9 })); m.position.set(x, h * 0.5, z); m.rotation.y = ry; m.userData.i = i; CAJA_IN.add(m); ETQ_M.push(m); };
  et(w * 0.9, h * 0.82, 0, 0, l / 2 + 0.0012, 0); et(w * 0.9, h * 0.82, 0, 0, -l / 2 - 0.0012, Math.PI);
  et(l * 0.82, h * 0.82, 1, w / 2 + 0.0012, 0, Math.PI / 2); et(l * 0.82, h * 0.82, 1, -w / 2 - 0.0012, 0, -Math.PI / 2);
  // la tapa: debajo de la caja, corrida (la caja apoyada adentro de su tapa)
  const tapa = new THREE.Group(); tapa.position.set(0.012, 0, -0.02); CAJA_Z.add(tapa); CAJA_Z.userData.tapa = tapa;
  tapa.add(caja(w + 0.03, 0.006, l + 0.03, M.cartonZ2, 0, 0.003, 0, 0.002));
  for (const s of [-1, 1]) { tapa.add(caja(0.006, 0.032, l + 0.03, M.cartonZ2, s * (w / 2 + 0.012), 0.016, 0, 0.002)); tapa.add(caja(w + 0.03, 0.032, 0.006, M.cartonZ2, 0, 0.016, s * (l / 2 + 0.012), 0.002)); }
  CAJA_IN.position.y = 0.007;
  sombras(CAJA_Z); }
// las fichas: láminas de cartulina crema, kraft y celeste apagado, paradas y apretadas, desparejas (semilla fija)
const FICHA_D = { w: 0.19, h: 0.128 };
const fichaTex = lienzo(256, 176, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(60,80,120,0.55)"; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.moveTo(18, 30); x.lineTo(150, 30); x.stroke(); x.lineWidth = 3; x.strokeStyle = "rgba(60,80,120,0.3)"; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(18, 66 + i * 26); x.lineTo(w - 30 - (i % 2) * 50, 66 + i * 26); x.stroke(); } });
const COL_F = [0xf1ead6, 0xefe6cc, 0xe2d2a8, 0xd9c79a, 0xc9d6df, 0xf3eedf];
const FICHAS_IM = new THREE.InstancedMesh(new THREE.BoxGeometry(FICHA_D.w, FICHA_D.h, 0.0013), new THREE.MeshStandardMaterial({ map: fichaTex, roughness: 0.9 }), 180);
{ const d = new THREE.Object3D(), c = new THREE.Color(); let sd = 11; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 180; i++) { const z = -BX.l / 2 + 0.014 + (i / 179) * (BX.l - 0.028); d.position.set((rnd() - 0.5) * 0.012, 0.007 + BX.e + FICHA_D.h / 2 + rnd() * 0.016 + (i % 17 === 0 ? 0.012 : 0), z); d.rotation.set((rnd() - 0.5) * 0.2 - 0.06, (rnd() - 0.5) * 0.05, (rnd() - 0.5) * 0.05); d.updateMatrix(); FICHAS_IM.setMatrixAt(i, d.matrix); FICHAS_IM.setColorAt(i, c.set(COL_F[Math.floor(rnd() * COL_F.length)])); }
  FICHAS_IM.castShadow = true; FICHAS_IM.receiveShadow = true; CAJA_IN.add(FICHAS_IM); }
// tres separadores (más altos, verde apagado, con pestaña)
const SEPS = new THREE.Group(); CAJA_IN.add(SEPS);
for (const [i, z] of [-0.09, 0.02, 0.105].entries()) { const s = caja(FICHA_D.w, FICHA_D.h + 0.02, 0.002, M.verdeA, 0, 0.007 + BX.e + (FICHA_D.h + 0.02) / 2, z, 0.001); SEPS.add(s); SEPS.add(caja(0.05, 0.022, 0.002, M.verdeA, -0.06 + i * 0.055, 0.007 + BX.e + FICHA_D.h + 0.028, z, 0.001)); }
// las fichas desparramadas en el mostrador (P4): posiciones fijas por semilla, apiladas de a 1,5 mm (nada flota ni se cruza)
const SUELTAS = new THREE.InstancedMesh(new THREE.BoxGeometry(FICHA_D.w, 0.0013, FICHA_D.h), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }), 54);
{ const d = new THREE.Object3D(), c = new THREE.Color(); let sd = 23; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 54; i++) { const a = rnd() * 6.28, r = 0.1 + Math.sqrt(rnd()) * 0.52; d.position.set(cl(BOX.x + 0.12 + Math.cos(a) * r * 1.25, MOS.x0 + 0.1, MOS.x1 - 0.1), Y + 0.002 + i * 0.0016, cl(BOX.z + Math.sin(a) * r * 0.42, MOS.z0 + 0.09, MOS.z1 - 0.09)); d.rotation.set(0, rnd() * 3.14, 0); d.updateMatrix(); SUELTAS.setMatrixAt(i, d.matrix); SUELTAS.setColorAt(i, c.set(COL_F[Math.floor(rnd() * COL_F.length)])); }
  SUELTAS.castShadow = true; SUELTAS.receiveShadow = true; scene.add(SUELTAS); }
// las bandas elásticas verdes que asoman (parte 2)
const BANDAS = new THREE.Group(); CAJA_IN.add(BANDAS);
{ const bm = [mat(0x5ce611, 0.6), mat(0x3fa60a, 0.6), mat(0x8fe85a, 0.6)];
  for (let i = 0; i < 7; i++) { const b = mesh(new THREE.TorusGeometry(0.075 + (i % 3) * 0.012, 0.011, 8, 28), bm[i % 3], (hashN(i, 1) - 0.5) * 0.05, 0.085 + hashN(i, 2) * 0.03, -0.12 + i * 0.04); b.rotation.set(Math.PI / 2 - 0.45 + hashN(i, 3) * 0.9, hashN(i, 4) * 1.2, 0); b.scale.set(1, 0.72, 2.2); BANDAS.add(b); }
  BANDAS.add(caja(BX.w - 0.02, 0.05, BX.l - 0.02, bm[1], 0, 0.04, 0, 0.01)); sombras(BANDAS); }
function hashN(i, k) { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); }
// la ficha que Mauro levanta en el montaje (P2a): el nombre grande arriba
const NOMBRES = ["Gabriel", "Gimena", "Gonzalo", "Gustavo"];
const fichaNomT = NOMBRES.map((n, i) => lienzo(760, 512, (x, w, h) => { x.fillStyle = ["#f1ead6", "#e2d2a8", "#f3eedf", "#c9d6df"][i]; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = MARC(190); x.fillText(n, 44, 120); x.strokeStyle = "#1f3254"; x.lineWidth = 8; x.lineCap = "round"; x.beginPath(); x.moveTo(40, 206); x.lineTo(w - 60, 200); x.stroke();
  x.strokeStyle = "rgba(31,50,84,0.45)"; x.lineWidth = 9; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(50, 280 + k * 76); x.lineTo(w - 120 - ((k + i) % 3) * 90, 280 + k * 76); x.stroke(); } }));
const FICHA_UP = new THREE.Group(); scene.add(FICHA_UP);
{ FICHA_UP.add(caja(FICHA_D.w, FICHA_D.h, 0.0016, mat(0xf1ead6, 0.9), 0, 0, 0, 0.0005)); const p = new THREE.Mesh(new THREE.PlaneGeometry(FICHA_D.w, FICHA_D.h), new THREE.MeshStandardMaterial({ map: fichaNomT[0], roughness: 0.9 })); p.position.z = 0.0011; FICHA_UP.add(p); FICHA_UP.userData.p = p; sombras(FICHA_UP); }

// ---- LA FICHA DE NACHO (texturas): frente, dorso (20 tildes) y la segunda ficha abrochada (15 tildes más) ----
const FW = 960, FH = 640, FDY = 400, FK = 1.5;
const TINTA = "#1f3254";
function papelFicha(x, w, h, color, seed) {
  x.fillStyle = color; x.fillRect(0, 0, w, h);
  x.strokeStyle = "rgba(90,120,170,0.22)"; x.lineWidth = 3; for (let y = 150; y < h; y += 74) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  x.fillStyle = "rgba(120,95,50,0.10)"; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(hashN(i, seed) * w, hashN(i, seed + 1) * h, 40 + hashN(i, seed + 2) * 70, 22 + hashN(i, seed + 3) * 40, hashN(i, seed + 4) * 3, 0, 7); x.fill(); }
  // la esquina doblada (arriba a la derecha)
  x.fillStyle = "rgba(120,95,50,0.28)"; x.beginPath(); x.moveTo(w - 78, 0); x.lineTo(w, 78); x.lineTo(w - 78, 78); x.closePath(); x.fill(); x.fillStyle = "#16243d"; x.beginPath(); x.moveTo(w - 78, 0); x.lineTo(w, 0); x.lineTo(w, 78); x.closePath(); x.fill();
}
function tildeMano(x, cx, cy, s, i) { x.strokeStyle = TINTA; x.lineWidth = 9; x.lineCap = "round"; x.lineJoin = "round"; const j = (k) => (hashN(i, k) - 0.5) * s * 0.22; x.beginPath(); x.moveTo(cx - s * 0.42 + j(1), cy + j(2)); x.lineTo(cx - s * 0.1 + j(3), cy + s * 0.34 + j(4)); x.lineTo(cx + s * 0.5 + j(5), cy - s * 0.46 + j(6)); x.stroke(); }
const GR = { x0: 42, dx: 88, s: 76 };   // la grilla de semanas: 10 casilleros por renglón
function grilla(x, y0, filas, hechas, base) { for (let k = 0; k < filas * 10; k++) { const cx = GR.x0 + (k % 10) * GR.dx + GR.s / 2, cy = y0 + Math.floor(k / 10) * 96 + GR.s / 2; x.strokeStyle = TINTA; x.lineWidth = 5; x.strokeRect(cx - GR.s / 2, cy - GR.s / 2, GR.s, GR.s); if (k < hechas) tildeMano(x, cx, cy, GR.s * 0.8, base + k); } }
const fichaFT = lienzo(FW * FK, FH * FK, (x) => { x.scale(FK, FK); papelFicha(x, FW, FH, "#efe6cc", 3);
  // la mancha del vaso
  x.strokeStyle = "rgba(120,90,45,0.3)"; x.lineWidth = 12; x.beginPath(); x.arc(770, 470, 96, 0.3, 5.6); x.stroke();
  x.fillStyle = TINTA; x.textAlign = "left"; x.textBaseline = "middle"; x.font = MARC(74); x.fillText("NACHO · RUTINA A · 13/4", 44, 70);
  x.font = MARC(112); x.fillText("Cambiar en 4 semanas", 44, 196); const wC = x.measureText("Cambiar en 4 semanas").width;
  x.strokeStyle = TINTA; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(40, 250); x.quadraticCurveTo(40 + wC / 2, 240, 52 + wC, 252); x.stroke(); x.beginPath(); x.moveTo(48, 270); x.quadraticCurveTo(40 + wC / 2, 262, 44 + wC, 274); x.stroke();
  x.font = MARC(68); ["Sentadilla  3 × 12", "Remo  3 × 12 · 40 kg", "Press banco  3 × 10", "Plancha  3 × 30 s"].forEach((l, i) => x.fillText("· " + l, 50, 344 + i * 74)); });
const fichaDT = lienzo(FW * FK, FH * FK, (x) => { x.scale(FK, FK); papelFicha(x, FW, FH, "#e9dfc2", 9); x.fillStyle = TINTA; x.textAlign = "left"; x.textBaseline = "middle"; x.font = MARC(72); x.fillText("Semanas hechas:", 44, 62); grilla(x, 116, 2, 20, 100); });
const ficha2DT = lienzo(FW * FK, FH * FK, (x) => { x.scale(FK, FK); papelFicha(x, FW, FH, "#e2d2a8", 14); x.fillStyle = TINTA; x.textAlign = "left"; x.textBaseline = "middle"; x.font = MARC(64); x.fillText("(sigue)", 44, 52); grilla(x, 100, 3, 15, 200); });
const ficha2FT = lienzo(FW * FK, FH * FK, (x) => { x.scale(FK, FK); papelFicha(x, FW, FH, "#e2d2a8", 21); });
// la ficha chica 3D que Mauro tiene en la mano en los planos a dos
const FICHA_3D = new THREE.Group(); scene.add(FICHA_3D);
{ const w = 0.2, h = 0.133; const a = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: fichaFT, roughness: 0.9, side: THREE.FrontSide })); a.position.z = 0.001; FICHA_3D.add(a);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: fichaDT, roughness: 0.9 })); b.rotation.y = Math.PI; b.position.z = -0.001; FICHA_3D.add(b);
  const c = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: ficha2FT, roughness: 0.9, side: THREE.DoubleSide })); c.position.set(0.006, -0.083, -0.003); c.rotation.z = -0.05; FICHA_3D.add(c); sombras(FICHA_3D); }

// ---- el cronómetro de Mauro (digital, navy, botón verde; cordón verde al cuello) ----
const cronoT = lienzo(200, 120, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.font = F(900, 84); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("0:14", w / 2, h / 2 + 6); });
const CRONO = new THREE.Group(); scene.add(CRONO);
{ CRONO.add(caja(0.085, 0.1, 0.026, mat(0x16243d, 0.45), 0, 0, 0, 0.02)); CRONO.add(plano(0.066, 0.04, cronoT, 0, 0.008, 0.0135, true)); CRONO.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.018, 12), M.g, 0, 0.056, 0)); CRONO.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.014, 10), M.cr2, 0.03, 0.05, 0).rotateZ(-0.6)); sombras(CRONO); }
// ---- el bidón de Graciela ----
const BIDON = new THREE.Group(); scene.add(BIDON);
{ BIDON.add(caja(0.12, 0.26, 0.09, mat(0xf3f1e6, 0.35), 0, 0.13, 0, 0.035)); BIDON.add(mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.04, 16), mat(0xf3f1e6, 0.35), 0, 0.28, 0));
  BIDON.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.035, 16), M.g, 0, 0.315, 0)); BIDON.add(caja(0.126, 0.07, 0.096, M.navy3, 0, 0.13, 0, 0.01)); sombras(BIDON); }
// ---- celulares 3D (pantalla chica): el de Graciela (funda lila) y el de Nacho (funda verde apagado) ----
const celGT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#5ce611"; rr(x, 16, 110, w - 32, 90, 18); for (let i = 0; i < 5; i++) { x.fillStyle = "#ffffff"; rr(x, 16, 220 + i * 70, w - 32, 56, 12); x.fillStyle = "#16243d"; x.fillRect(70, 242 + i * 70, 150, 12); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.strokeRect(28, 232 + i * 70, 30, 30); } });
const CEL_G = crearCelular(celGT, 0x8f7fa6, 0.075, 0.155); CEL_G.scale.setScalar(1.4); scene.add(CEL_G);
const CEL_N = crearCelular(celGT, 0x365f28, 0.075, 0.155); CEL_N.scale.setScalar(1.3); scene.add(CEL_N);
// ---- la tablet en su atril (parte 2) y la que Mauro lleva bajo el brazo (Q4) ----
const tabT = lienzo(520, 720, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#efeee5"; x.font = F(900, 56); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Rutinas", 28, 62); x.fillStyle = "#5ce611"; x.fillRect(0, 120, w, 8);
  for (let i = 0; i < 3; i++) { x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(22, 170 + i * 150, w - 44, 128, 20); x.fill(); x.stroke(); x.fillStyle = "#16243d"; x.fillRect(46, 200 + i * 150, 200, 22); x.fillStyle = "#b4b2a3"; x.fillRect(46, 246 + i * 150, 260, 14); x.fillStyle = "#5ce611"; rr(x, w - 170, 204 + i * 150, 120, 56, 28); } });
const TABLET = crearTablet(tabT, 0.21, 0.29, 0.38); TABLET.scale.setScalar(1.15); scene.add(TABLET);
const TAB2 = new THREE.Group(); scene.add(TAB2);
{ TAB2.add(caja(0.23, 0.31, 0.014, mat(0x0b1220, 0.35), 0, 0, 0, 0.012)); TAB2.add(plano(0.2, 0.275, tabT, 0, 0, 0.0075, true)); const d = caja(0.235, 0.315, 0.008, M.edge, 0, 0, -0.008, 0.012); TAB2.add(d); sombras(TAB2); }
// ---- la mancuerna de Graciela (Q3) y la pesa rusa verde de Nacho (Q4, cierre), las mancuernas chicas de los de atrás ----
const MANC_G = crearMancuerna(0.058, M.navy3); scene.add(MANC_G);
const KETTLE_N = crearKettle(M.g, 1.15); scene.add(KETTLE_N);
const MANCS = [0, 1, 2, 3].map(() => { const m = crearMancuerna(0.042, M.hierro); scene.add(m); return m; });

// =====================================================================================================
// LOS PERSONAJES: Mauro (dueño y profe), Graciela, Nacho y diez socios de relleno
// =====================================================================================================
const mauro = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
// el cordón verde del cronómetro: un lazo fino del cuello al pecho
const CORDON = mesh(new THREE.TorusGeometry(0.15, 0.006, 6, 36), mat(MARCA.g, 0.6), 0, 0.4, 0.085); CORDON.rotation.x = Math.PI / 2 - 0.95; CORDON.scale.set(0.82, 1.25, 1); CORDON.castShadow = false; mauro.cuerpo.add(CORDON);
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.cr, aros: null, dedos: true, parpadeoCada: 999 });
const VINCHA_G = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); VINCHA_G.rotation.x = Math.PI / 2 - 0.42; VINCHA_G.scale.set(1.04, 1.06, 0.62); VINCHA_G.castShadow = false; graciela.cabeza.add(VINCHA_G);
const TOALLA_G = crearToallaCuello(1.05, { franjas: [], flecos: false }); graciela.cuerpo.add(TOALLA_G);
const nacho = crearPersonaje({ ...ELENCO.nachoGym, dedos: true, parpadeoCada: 999 });
const TOALLA_N = crearToallaCuello(1.02, { color: 0x2c4268, rayaC: 0xefeee5, franjas: [0.14, 0.86], flecos: false }); nacho.cuerpo.add(TOALLA_N);
const ROPA = { cr: MARCA.cr, navyC: 0x2c4268, verdeA: 0x365f28, navy3: MARCA.navy3, celeste: 0xb9cde0, cr2: MARCA.cr2 };
const RELLENO = [
  { nombre: "A", piel: PIEL.media, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xa8484f, camisa: ROPA.navyC, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "B", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: ROPA.celeste, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "C", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xb5555a, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "D", piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.4, camisa: ROPA.navy3, mangas: "cortas", pantalon: 0x3a3f4a, alto: 1.03 },
  { nombre: "E", piel: PIEL.clara, pelo: PELO.canoso, peinado: "corto", cejasColor: 0xb9b6b0, camisa: ROPA.celeste, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.0 },
  { nombre: "F", piel: PIEL.morena, pelo: PELO.negro, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x1e1a18, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0x8e3f3c, camisa: ROPA.cr, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "G", piel: PIEL.media, pelo: PELO.castaño, peinado: "texturado", texturaAlto: 0.8, cejasColor: 0x4a3222, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "H", piel: PIEL.trigueña, pelo: 0x6b4429, peinado: "melena", cejasColor: 0x4a3222, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xa8484f, camisa: ROPA.navyC, mangas: "cortas", pantalon: MARCA.navy2, alto: 0.95 },
  { nombre: "I", piel: PIEL.clara, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.4, cejasColor: 0x2a2220, camisa: ROPA.navy3, mangas: "cortas", pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "J", piel: PIEL.media, pelo: PELO.gris, peinado: "pelado", cejasColor: 0x5a5550, camisa: ROPA.cr2, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.02 },
].map((c) => crearPersonaje({ ...DEFECTO, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c, dedos: true, parpadeoCada: 999 }));
const TODOS = [mauro, graciela, nacho, ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.rotation.order = "YXZ"; p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

// =====================================================================================================
// POSES
// =====================================================================================================
const SONRIE = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 } };
const RISA = { ...CARA.feliz, ojos: { abiertos: 0.95, tension: 0, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.9, abierta: 0.12, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 0.85, feliz: 0.0 }, cejas: { alto: 0.1, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } };
const DECIDIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.3, ang: -0.15, asim: 0 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } };
const CONCENTRA = { ...CARA.neutra, ojos: { abiertos: 0.95, y: -0.5 }, cejas: { alto: -0.1, ang: -0.25, asim: 0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } };
const PERDIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.85, ang: 0.4, asim: 0.2 }, boca: { sonrisa: -0.1, abierta: 0.08, ancho: 0.8 } };
const CONTENTO = { ...CARA.neutra, ojos: { abiertos: 0.95, y: 0.05, feliz: 0.15 }, cejas: { alto: 0.35, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } };
const ESFUERZO = { ...CARA.neutra, ojos: { abiertos: 0.8, tension: 0.5 }, cejas: { alto: -0.2, ang: 0.55, asim: 0 }, boca: { sonrisa: -0.45, abierta: 0.12, ancho: 1.05 } };
const CAIDA = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.6 }, cejas: { alto: 0.5, ang: 0.8, asim: 0 }, boca: { sonrisa: -0.3, abierta: 0.25, ancho: 0.85 } };
const YBUENO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.25 }, cejas: { alto: 0.55, ang: 0.45, asim: 0.2 }, boca: { sonrisa: 0.12, abierta: 0, ancho: 1.0 } };
const CUENTA = { ...CARA.neutra, ojos: { abiertos: 0.88, tension: 0.45, y: -0.4 }, cejas: { alto: 0.35, ang: 0.7, asim: 0 }, boca: { sonrisa: -0.4, abierta: 0, ancho: 0.9 } };
const PICARA = { ...CARA.neutra, ojos: { abiertos: 0.9, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.7 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } };
const EXTRANADA = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.15, asim: 0.8 }, boca: { sonrisa: -0.2, abierta: 0.05, ancho: 0.85 } };
const COSTADO_D = BRAZOS.costado.manoD, COSTADO_I = BRAZOS.costado.manoI;
const LEJOS = { x: 500, z: 500 };
const lejos = (n = 0) => ({ x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
const fin = (k) => T[k] + LEN[k];
// agacharse: la raíz baja d y los pies quedan en el piso (IK de las piernas, las rodillas adelante)
const agacha = (p, d, zf = 0.02) => { p.y = (p.y || 0) - d; p.pies = { I: [zf, d], D: [zf, d] }; return p; };
// sentadilla: fase 0..1 (0 arriba, 1 abajo)
const sentadilla = (p, u, hondo = 0.26) => { agacha(p, hondo * u, 0.03); p.inclina = 0.06 + 0.42 * u; p.manoI = [0.13, 0.34 + 0.16 * u, 0.36 + 0.1 * u]; p.manoD = [-0.13, 0.34 + 0.16 * u, 0.36 + 0.1 * u]; p.codoI = [0.8, -0.6, -0.1]; p.codoD = [-0.8, -0.6, -0.1]; p.cabeza.asiente = -0.3 * u; return p; };
const cicloSent = (t, t0, per = 1.25) => 0.5 - 0.5 * Math.cos(((t - t0) / per) * 2 * Math.PI);
// plancha de antebrazos: el cuerpo recto, inclinado ang desde la vertical (la raíz rota en x: se aplica en render con TUMBA)
const TUMBA = new Map();
function plancha(per, p, { tiembla = 0, caido = 0, t = 0 } = {}) {
  const ang = lerp(1.325, 1.44, caido) + Math.sin(t * 41) * 0.012 * tiembla * (1 - caido), s = Math.sin(ang), c = Math.cos(ang);
  TUMBA.set(per, ang); p.y = lerp(0.1, 0.125, caido) + Math.sin(t * 37) * 0.004 * tiembla * (1 - caido); p.inclina = 0; p.respira = 0.4;
  const ey = 0.44 - 0.285 * c, ez = 0.285 * s;
  const A = { I: [0.12, ey + 0.27 * s, ez + 0.27 * c], D: [-0.12, ey + 0.27 * s, ez + 0.27 * c] }, Bc = { I: [0.5, ey + 0.34 * s, 0.26], D: [-0.5, ey + 0.34 * s, 0.26] };
  p.manoI = A.I.map((v, i) => lerp(v, Bc.I[i], caido)); p.manoD = A.D.map((v, i) => lerp(v, Bc.D[i], caido));
  p.codoI = [lerp(0.25, 1, caido), -0.3, 1]; p.codoD = [-lerp(0.25, 1, caido), -0.3, 1]; p.dedoI = 0; p.dedoD = 0;
  p.cabeza = { giro: lerp(0.5, 1.25, caido), asiente: lerp(-0.95, -0.15, caido), ladea: 0 };
  return p;
}
// dónde están los protagonistas
const MAU0 = { x: 0.05, z: -1.42 }, GRA0 = { x: -0.62, z: -1.68 };
const MAUC = { x: 1.55, z: -4.5 }, ESQ = { x: 0.5, z: -3.82 };
const SQ_G = { x: -0.55, z: -1.9 }, SQ_N = { x: 0.45, z: -1.9 };
const NPL = { x: MATP.x + 0.82, z: MATP.z };                 // los pies de Nacho en la plancha (la cabeza hacia -x)
const CIERRE_M = { x: 2.15, z: -3.22 };
const fichaArriba = (t) => { let i = -1; for (let k = 0; k < T.fichas.length; k++) if (t >= T.fichas[k]) i = k; if (i < 0) return [0, 0]; const a = T.fichas[i], b = T.fichas[i + 1] ?? a + 0.3; return [i, bk(sg(t, a, a + 0.1)) * (1 - eio(sg(t, b - 0.07, b)))]; };
const fichaUpPos = (t) => { const [i, u] = fichaArriba(t); return V3(BOX.x, Y + 0.012 + FICHA_D.h / 2 + 0.1 * u, BOX.z + 0.02 - i * 0.022); };
const enMostrador1 = (t) => t >= T.p2 && t < T.p4s;
// ---- Mauro ----
function poseMauro(t, pa) {
  const q = t >= P2;
  if (pa === "P1" || pa === "Q1") {
    const t0 = q ? T.q1 : 0, tp = q ? T.sube : T.para, tv = q ? T.m9 : T.m2;
    const claves = [
      [t0, { x: MAU0.x, z: MAU0.z, giro: 0.5, inclina: 0.24, ...aC(0.25, 0.42, 0.0), ...CONCENTRA, manoD: [-0.1, 0.34, 0.37], codoD: [-0.8, -0.6, 0.1], manoI: [0.2, 0.12, 0.3], codoI: [0.8, -0.6, 0.0], respira: 0.8 }],
    ];
    if (!q) claves.push([0.55, { ...aC(-0.55, 0.0, 0.04), ...CARA.neutra, cejas: { alto: 0.5, ang: 0.15, asim: 0.3 }, ojos: { abiertos: 1, x: -0.4 } }, 0.3],
      [tp + 0.38, { giro: -0.15, inclina: 0.03, ...aC(-0.5, 0.05, 0.03), ...SONRIE, manoD: [-0.14, 0.26, 0.3], manoI: COSTADO_I }, 0.38],
      [fin("m2") - 0.2, { giro: 0.9, ...aC(0.5, 0.0, 0.0), ...DECIDIDO, manoD: [-0.2, 0.2, 0.25] }, 0.4]);
    else claves.push([T.crono + 0.1, { ...aC(0.2, 0.3, 0.0), ...SONRIE }, 0.2],
      [tp + 0.4, { giro: -0.2, inclina: 0.03, ...aC(-0.5, 0.05, 0.03), ...SONRIE, manoD: [-0.14, 0.26, 0.3], manoI: COSTADO_I }, 0.4],
      [T.g10 + 0.3, { ...aC(-0.55, 0.22, 0.03), ...CONTENTO, ojos: { abiertos: 1, y: -0.4, x: -0.3 } }, 0.3]);
    const p = poseEn(t, claves);
    agacha(p, 0.36 * (1 - eio(sg(t, tp, tp + 0.4))), 0.04);
    if (!q) { const u = eio(sg(t, fin("m2") - 0.25, fin("m2") + 0.25)); p.x += 0.35 * u; p.z -= 0.25 * u; p.paso = u > 0.02 && u < 0.98 ? 0.8 : 0; }
    p.t = t; bocaVoz(p, t, tv, ENV[q ? "m9" : "m2"], 0.6); return p;
  }
  if (pa === "P2a" || pa === "P2b") {
    const p = poseEn(t, [[0, { x: BOX.x + 0.2, z: MAUC.z + 0.04, giro: -0.12, inclina: 0.34, ...aC(-0.1, 0.5, 0.0), ...CONCENTRA, manoI: [0.26, 0.26, 0.42], codoI: [0.9, -0.5, 0.0], manoD: [-0.1, 0.3, 0.5], codoD: [-0.9, -0.3, 0.0], dedoD: 0.0 }]]);
    const w = fichaUpPos(pa === "P2a" ? t : T.p2b - 0.01 + 0.0).add(V3(0.0, FICHA_D.h / 2 + 0.012 + (pa === "P2b" ? 0.03 * Math.abs(Math.sin(t * 9)) : 0), -0.012));
    manoA(mauro, p, w, 1, "D");
    manoA(mauro, p, V3(BOX.x + 0.13, Y + 0.14, BOX.z - 0.1), 1, "I");
    p.t = t; return p;
  }
  if (t >= T.p3 && t < T.p4) {
    // P3: detrás del mostrador, girado hacia Nacho; saca la ficha, la lee seguro; la da vuelta y cuenta: la cara se le cae
    const claves = [
      [T.p3, { x: MAUC.x, z: MAUC.z, giro: -0.5, inclina: 0.16, ...aC(-0.1, 0.4, 0.0), ...CONCENTRA, manoI: [0.24, 0.3, 0.4], codoI: [0.9, -0.5, 0.0], manoD: [-0.16, 0.3, 0.44], codoD: [-0.9, -0.4, 0.0] }],
      [T.n3 + 0.35, { inclina: 0.08, ...aC(-0.45, 0.0, 0.04), ...SONRIE }, 0.3],
      [T.saca + 0.22, { inclina: 0.06, ...aC(-0.2, 0.3, 0.0), ...DECIDIDO, ojos: { abiertos: 1, y: -0.5 }, manoD: [-0.2, 0.5, 0.44], codoD: [-0.9, -0.5, 0.0], manoI: [0.2, 0.24, 0.36] }, 0.2],
      [T.p3d + 0.3, { ...aC(-0.15, 0.36, 0.02), ...CARA.neutra, ojos: { abiertos: 1, y: -0.55 }, cejas: { alto: 0.3, ang: 0.3, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 } }, 0.3],
      [T.m6 - 0.15, { ...aC(-0.12, 0.34, 0.03), ...CUENTA }, 0.35],
      [fin("m6") - 0.1, { ...aC(-0.4, 0.06, 0.05), ...CUENTA, ojos: { abiertos: 0.9, tension: 0.4, x: -0.3, y: 0 } }, 0.3],
    ];
    const p = poseEn(t, claves);
    p.t = t; bocaVoz(p, t, T.m4, ENV.m4, 0.6); bocaVoz(p, t, T.m6, ENV.m6, 0.5); return p;
  }
  if (t >= T.p4 && t < T.p4s) {
    // P4: la caja dada vuelta; las manos abiertas: "la tuya no aparece. Hacé la de Nacho."
    const p = poseEn(t, [
      [T.p4, { x: MAUC.x, z: MAUC.z, giro: -0.5, inclina: 0.16, ...aC(-0.05, 0.42, 0.0), ...CUENTA, manoI: [0.3, 0.3, 0.42], manoD: [-0.3, 0.3, 0.42], codoI: [0.9, -0.5, 0.0], codoD: [-0.9, -0.5, 0.0] }],
      [T.m7 + 0.15, { inclina: 0.06, ...aC(-0.42, 0.03, 0.05), ...YBUENO, manoI: [0.4, 0.36, 0.3], manoD: [-0.4, 0.36, 0.3] }, 0.3],
      [T.m7 + (CORTE.m7[0] ?? 1.5) + 0.1, { ...aC(-0.3, 0.0, -0.04), ...YBUENO, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 }, manoD: [-0.42, 0.5, 0.3], dedoD: 1, codoD: [-0.9, -0.3, 0.0], manoI: [0.3, 0.3, 0.42] }, 0.25],
      [fin("m7") + 0.3, { manoD: [-0.3, 0.3, 0.42], dedoD: 0 }, 0.3],
    ]);
    p.t = t; bocaVoz(p, t, T.m7, ENV.m7, 0.6); return p;
  }
  if (pa === "P4s") { const p = poseEn(t, [[0, { x: 1.05, z: -2.9, giro: -0.35, inclina: 0.02, ...aC(-0.25, 0.08, 0.05), ...YBUENO, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 }, ...BRAZOS.ofrece(0.24, 0.3, 0.36) }]]); p.t = t; return p; }
  if (t >= T.q2 && t < T.q3) {
    // Q2: en la tablet; "Nacho. Semana cuatro. Te toca cambio." / "Cuatro." (el dedo ya en "Cambiar")
    const claves = [
      [T.q2, { x: TAB.x, z: MAUC.z + 0.02, giro: 0.0, inclina: 0.2, ...aC(0.0, 0.5, 0.0), ...CONTENTO, ojos: { abiertos: 1, y: -0.5, feliz: 0.1 }, manoI: [0.26, 0.3, 0.38], codoI: [0.9, -0.5, 0.0], manoD: [-0.06, 0.36, 0.46], codoD: [-0.9, -0.4, 0.0], dedoD: 1 }],
      [T.q2n + 0.1, { giro: -0.45, inclina: 0.08, ...aC(-0.45, 0.02, 0.04), ...SONRIE }, 0.3],
      [T.m13 - 0.1, { ...aC(-0.4, 0.03, -0.03), ...CONTENTO, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 }, cejas: { alto: 0.3, ang: 0, asim: 0.4 } }, 0.25],
    ];
    const p = poseEn(t, claves);
    p.t = t; bocaVoz(p, t, T.m11, ENV.m11, 0.6); bocaVoz(p, t, T.m13, ENV.m13, 0.5); return p;
  }
  if (pa === "Q3s") {
    // al lado de Graciela, dos dedos en su hombro
    const p = poseEn(t, [[0, { x: BANCO.x + 0.74, z: BANCO.z + 0.52, giro: -1.25, inclina: 0.12, ...aC(-0.1, 0.22, 0.03), ...CONTENTO, ojos: { abiertos: 1, y: -0.3 }, manoD: COSTADO_D, manoI: [0.2, 0.5, 0.4], codoI: [0.9, -0.5, 0.0], dedoI: 1 }]]);
    graciela.raiz.updateMatrixWorld(true); manoA(mauro, p, graciela.cuerpo.localToWorld(V3(0.2, 0.47, 0.02)), 1, "I");
    p.t = t; return p;
  }
  if (t >= T.q4 && t < T.c) {
    // Q4: pasa por detrás con la tablet bajo el brazo; se frena un instante entre los dos: "Dale cuatro semanas."
    const x = lerp(2.2, 0.0, eio(sg(t, T.g16 - 0.3, T.m17 - 0.05))) - 1.9 * eio(sg(t, fin("m17") + 0.15, fin("m17") + 1.4));
    const anda = (t > T.g16 - 0.3 && t < T.m17 - 0.1) || t > fin("m17") + 0.2;
    const p = poseEn(t, [[0, { x, z: -3.0, giro: -1.25, ...aC(0.5, 0.05, 0.03), ...CONTENTO, manoD: COSTADO_D, manoI: [0.27, 0.16, 0.08], codoI: [1, -0.3, -0.4] }],
      [T.m17, { giro: -0.3, ...aC(-0.1, 0.05, 0.04), ...SONRIE, cejas: { alto: 0.35, ang: 0, asim: 0.5 } }, 0.3], [fin("m17") + 0.35, { giro: -1.3, ...aC(0.6, 0.0, 0.0) }, 0.3]]);
    p.x = x; p.paso = anda ? 0.9 : 0; p.pasoVel = 11;
    p.t = t; bocaVoz(p, t, T.m17, ENV.m17, 0.6); return p;
  }
  if (pa === "C") {
    const p = poseEn(t, [[T.c, { x: CIERRE_M.x, z: CIERRE_M.z, giro: Math.PI + 0.08, inclina: 0.14, ...aC(-0.05, 0.02, 0.03), ...SONRIE, ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.3, ang: 0.05 }, manoI: [0.3, 0.3, 0.38], manoD: [-0.28, 0.3, 0.38], codoI: [0.9, -0.5, 0.0], codoD: [-0.9, -0.5, 0.0], respira: 1.2 }],
      [T.m18 + 0.5, { ...aC(0.04, 0.05, -0.03), manoD: [-0.3, 0.48, 0.42], dedoD: 0.0 }, 0.3], [T.m18 + 1.6, { ...aC(-0.03, 0.0, 0.03), manoD: [-0.28, 0.3, 0.38] }, 0.35]]);
    p.t = t; bocaVoz(p, t, T.m18, ENV.m18, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(0)]]); p.t = t; return p;
}
// ---- Graciela ----
function poseGraciela(t, pa) {
  if (pa === "P1") {
    // le toca el hombro a Mauro (cuadro 0 con el gesto en curso); cuando él se para, lo sigue con la mirada
    const claves = [
      [0, { x: GRA0.x, z: GRA0.z, giro: 0.55, inclina: 0.2, ...aC(0.3, 0.3, 0.05), ...CONTENTO, ojos: { abiertos: 1, y: -0.3, x: 0.2, feliz: 0.1 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.3, 0.2, 0.3], codoI: [0.9, -0.3, -0.2] }],
      [T.para + 0.35, { inclina: 0.03, giro: 0.45, ...aC(0.35, -0.05, 0.03), ...CONTENTO, manoI: COSTADO_I }, 0.35],
      [fin("m2") - 0.1, { ...aC(0.6, 0.0, 0.0), ...SONRIE }, 0.4],
    ];
    const p = poseEn(t, claves);
    const k = 1 - eio(sg(t, T.para - 0.05, T.para + 0.3));
    if (k > 0) { mauro.raiz.updateMatrixWorld(true); manoA(graciela, p, mauro.cuerpo.localToWorld(V3(-0.2, 0.5, 0.02)).add(V3(0, 0.03 * Math.max(0, Math.sin(t * 9)), 0)), k, "I"); }
    p.t = t; bocaVoz(p, t, T.g1, ENV.g1, 0.55); return p;
  }
  if (t >= T.p4 && t < T.p4s) {
    // P4: esperando en la esquina del mostrador; mira a Nacho (en la sala), mira a Mauro: "Esa la sé de memoria."
    const claves = [
      [T.p4, { x: ESQ.x, z: ESQ.z, giro: 0.95, ...aC(0.2, 0.05, 0.03), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.2 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.24, 0.3, 0.3], codoI: [0.9, -0.5, 0.0] }],
      [fin("m7") + 0.25, { ...aC(-0.75, 0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 1, x: -0.5 }, cejas: { alto: 0.5, ang: 0, asim: 0.5 } }, 0.22],
      [T.g8 - 0.05, { ...aC(0.15, 0.0, 0.05), ...PICARA }, 0.22],
      [fin("g8") - 0.25, { giro: 0.2, ...aC(-0.3, 0.0, 0.0), ...PICARA }, 0.3],
    ];
    const p = poseEn(t, claves);
    p.t = t; bocaVoz(p, t, T.g8, ENV.g8, 0.55); return p;
  }
  if (pa === "P4s") { const p = poseEn(t, [[0, { x: SQ_G.x, z: SQ_G.z, giro: 0.0, ...aC(0, 0, 0), ...CARA.neutra, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }]]); sentadilla(p, cicloSent(t, T.p4s - 0.35)); p.t = t; return p; }
  if (pa === "Q1") {
    // entra mirando su celular (en la izquierda); no le toca el hombro; se lo muestra: "Piernas. Acá la tengo."
    const u = eio(sg(t, T.q1, T.q1 + 1.3)), x = lerp(GRA0.x - 0.9, GRA0.x - 0.05, u);
    const claves = [
      [T.q1, { x, z: GRA0.z, giro: 0.9, inclina: 0.06, ...aC(0.0, 0.42, 0.0), ...CONTENTO, ojos: { abiertos: 1, y: -0.6, feliz: 0.1 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.1, 0.36, 0.34], codoI: [0.8, -0.7, -0.1] }],
      [T.m9 + 0.45, { giro: 0.5, ...aC(0.35, 0.0, 0.04), ...SONRIE }, 0.3],
      [T.g10 + 0.25, { ...aC(0.4, -0.03, 0.04), ...PICARA, manoI: [0.34, 0.56, 0.4], codoI: [0.9, -0.6, -0.1] }, 0.25],
    ];
    const p = poseEn(t, claves); p.x = x; p.paso = u > 0.02 && u < 0.97 ? 0.8 : 0;
    p.t = t; bocaVoz(p, t, T.g10, ENV.g10, 0.55); return p;
  }
  if (pa === "Q3s") {
    // sentadilla al banco con la mancuerna en copa; Mauro le acomoda el hombro
    const p = poseEn(t, [[0, { x: BANCO.x, z: BANCO.z + 0.43, giro: 0.35, ...aC(0, 0, 0), ...CONCENTRA, ojos: { abiertos: 1, y: 0 } }]]);
    const u = eio(sg(t, T.q3s - 0.2, T.q3s + 0.75)); sentadilla(p, u, 0.2); p.manoI = [0.07, 0.36 + 0.1 * u, 0.3]; p.manoD = [-0.07, 0.36 + 0.1 * u, 0.3]; p.cabeza.asiente = -0.2 * u;
    p.t = t; return p;
  }
  if (t >= T.q4 && t < T.c) {
    // Q4: arranca a copiar el balanceo de Nacho (sin pesa) y se frena a mitad de camino; "Nacho, ¿y eso?" / "Esa no la sé."
    const claves = [
      [T.q4, { x: SQ_G.x, z: SQ_G.z, giro: 0.12, ...aC(0.1, 0.0, 0.0), ...CARA.neutra, manoI: [0.08, 0.0, 0.26], manoD: [-0.08, 0.0, 0.26] }],
      [T.g14 - 0.12, { ...aC(0.75, 0.05, 0.05), ...EXTRANADA, ojos: { abiertos: 1, x: 0.5 }, manoI: [0.1, 0.36, 0.44], manoD: [-0.1, 0.36, 0.44] }, 0.25],
      [T.g16 - 0.1, { ...aC(0.7, 0.02, -0.04), ...CARA.incredula, ojos: { abiertos: 0.85, x: 0.5 }, cejas: { alto: 0.3, ang: -0.1, asim: 0.9 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.9 }, manoI: [0.3, 0.2, 0.0], manoD: [-0.3, 0.2, 0.0], codoI: [1, 0, -0.3], codoD: [-1, 0, -0.3] }, 0.3],
      [fin("m17") + 0.15, { ...aC(0.2, -0.05, 0.06), ...RISA }, 0.25],
      [T.q4c - 0.02, { ...aC(0.0, 0.4, 0.0), ...SONRIE, manoI: [0.1, 0.4, 0.34], codoI: [0.8, -0.7, -0.1], manoD: COSTADO_D }, 0.25],
    ];
    const p = poseEn(t, claves);
    const sw = (1 - sg(t, T.g14 - 0.45, T.g14 - 0.25)) * Math.max(0, Math.sin((t - T.q4) * 5.0 - 0.3)); if (sw > 0) { p.manoI[1] += 0.3 * sw; p.manoD[1] += 0.3 * sw; p.manoI[2] += 0.16 * sw; p.manoD[2] += 0.16 * sw; p.inclina += 0.14 * (1 - sw); }
    p.t = t; bocaVoz(p, t, T.g14, ENV.g14, 0.55); bocaVoz(p, t, T.g16, ENV.g16, 0.55); return p;
  }
  if (pa === "C") { const p = poseEn(t, [[0, { x: 1.2, z: -1.35, giro: Math.PI - 0.2, ...aC(0, 0, 0), ...CONTENTO }]]); sentadilla(p, cicloSent(t, T.c, 1.5), 0.22); p.t = t; return p; }
  const p = poseEn(t, [[0, lejos(2)]]); p.t = t; return p;
}
// ---- Nacho ----
function balanceo(p, t, t0, k = 1) { const f = 0.5 - 0.5 * Math.cos((t - t0) * 5.2); p.inclina = 0.42 - 0.3 * f; agacha(p, 0.12 * (1 - f), 0.03); p.manoI = [0.05, lerp(-0.06, 0.5, f) * k, lerp(0.2, 0.52, f)]; p.manoD = [-0.05, lerp(-0.06, 0.5, f) * k, lerp(0.2, 0.52, f)]; p.codoI = [0.8, -0.5, -0.2]; p.codoD = [-0.8, -0.5, -0.2]; p.cabeza.asiente = -0.25 * (1 - f); return f; }
function poseNacho(t, pa) {
  TUMBA.delete(nacho);
  if (t < T.p3) {
    // la plancha en la colchoneta (la cabeza hacia -x); tiembla cada vez más; se desploma
    const p = poseEn(t, [[0, { x: NPL.x, z: NPL.z, giro: -Math.PI / 2, ...ESFUERZO }], [T.cae + 0.25, { ...CAIDA }, 0.2]]);
    plancha(nacho, p, { tiembla: 0.35 + 1.4 * sg(t, T.p2, T.cae), caido: eio(sg(t, T.cae, T.cae + 0.22)), t });
    p.t = t; return p;
  }
  if (pa === "Q1") {
    const u = eio(sg(t, T.levanta, T.levanta + 0.6));
    const p = poseEn(t, [[T.q1, { x: NPL.x, z: NPL.z, giro: -Math.PI / 2, ...ESFUERZO, boca: { sonrisa: -0.2, abierta: 0.05, ancho: 1 } }], [T.levanta + 0.6, { ...RISA }, 0.5], [T.levanta + 1.3, { ...CONTENTO, giro: -0.9, ...aC(0.3, 0, 0.03) }, 0.4]]);
    if (u < 1) {
      plancha(nacho, p, { tiembla: 0.25, caido: 0, t }); const a0 = TUMBA.get(nacho); TUMBA.set(nacho, a0 * (1 - u));
      p.y = lerp(p.y, 0, u); p.manoI = p.manoI.map((v, i) => lerp(v, COSTADO_I[i], u)); p.manoD = p.manoD.map((v, i) => lerp(v, COSTADO_D[i], u)); p.cabeza.asiente = lerp(-0.95, 0, u); p.cabeza.giro = lerp(0.5, 0.2, u);
      p.x = NPL.x - 0.5 * u;
      const d = 0.3 * Math.sin(u * Math.PI); if (d > 0.01) agacha(p, d, 0.05);
    } else { p.x = NPL.x - 0.5; p.manoI = [0.2, 0.4, 0.3]; p.manoD = COSTADO_D; }
    p.t = t; return p;
  }
  if ((t >= T.p3 && t < T.p4) || (t >= T.q2 && t < T.q3)) {
    // en la esquina del mostrador, secándose con la toalla (la agarra con la izquierda, del lado de la cámara)
    const q = t >= P2, t0 = q ? T.q2 : T.p3;
    const u = eio(sg(t, t0, t0 + (q ? 1.4 : 0.5))), x = lerp(ESQ.x - (q ? 1.1 : 0.45), ESQ.x, u);
    const claves = [[t0, { x, z: ESQ.z, giro: 1.0, ...aC(0.1, 0.0, 0.03), ...CONTENTO, manoD: COSTADO_D, manoI: [0.16, 0.56, 0.3], codoI: [0.9, -0.6, 0.0], respira: 2.2 }]];
    if (!q) claves.push([T.n3 + 0.9, { manoI: [0.14, 0.34, 0.3] }, 0.4], [T.saca + 0.3, { ...aC(0.2, 0.12, 0.0), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.1 } }, 0.25],
      [T.n5 - 0.1, { ...aC(0.12, 0.02, 0.06), ...CARA.neutra, cejas: { alto: 0.65, ang: 0.2, asim: 0.3 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 } }, 0.2],
      [T.p3x + 0.1, { ...aC(0.1, 0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.75, ang: 0.35, asim: 0 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.8 }, respira: 0.2 }, 0.25]);
    else claves.push([T.n12 - 0.1, { manoI: [0.14, 0.34, 0.3], ...aC(0.12, -0.03, 0.05), ...CARA.sorpresa, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }, 0.25], [T.m13 + 0.3, { ...RISA }, 0.3]);
    const p = poseEn(t, claves); p.x = x; p.paso = u > 0.02 && u < 0.97 ? 0.8 : 0;
    p.t = t; bocaVoz(p, t, T.n3, ENV.n3, 0.55); bocaVoz(p, t, T.n5, ENV.n5, 0.55); bocaVoz(p, t, T.n12, ENV.n12, 0.55); return p;
  }
  if (pa === "P4s") { const p = poseEn(t, [[0, { x: SQ_N.x, z: SQ_N.z, giro: 0.0, ...aC(0, 0, 0), ...CARA.neutra, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } }]]); sentadilla(p, cicloSent(t, T.p4s - 0.35)); p.t = t; return p; }
  if (t >= T.q4 && t < T.c) {
    const p = poseEn(t, [[T.q4, { x: SQ_N.x, z: SQ_N.z, giro: -0.12, ...aC(0, 0, 0), ...CONTENTO }], [T.n15 - 0.1, { ...aC(-0.55, 0, 0.04), ...SONRIE }, 0.25], [fin("n15") + 0.4, { ...aC(0, 0, 0), ...CONTENTO }, 0.3]]);
    const g = p.cabeza.giro; balanceo(p, t, T.q4); p.cabeza.giro = g;
    p.t = t; bocaVoz(p, t, T.n15, ENV.n15, 0.55); return p;
  }
  if (pa === "C") { const p = poseEn(t, [[0, { x: 2.95, z: -1.55, giro: Math.PI + 0.25, ...aC(0, 0, 0), ...CONTENTO }]]); balanceo(p, t, T.c); p.t = t; return p; }
  if (pa === "P4" || pa === "P4m" || pa === "P4g") { const p = poseEn(t, [[0, { x: SQ_N.x, z: SQ_N.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p; }
  const p = poseEn(t, [[0, lejos(3)]]); p.t = t; return p;
}
// ---- los socios de relleno ----
const COLA = [[1.5, -3.05], [1.92, -2.45], [1.5, -1.85], [1.95, -1.25], [1.6, -0.65]];
const COLA_QUIEN = [6, 5, 0, 1, 9];
const BASE_R = { 2: [BANCO.x - 0.28, BANCO.z, 0.25, "sentado"], 3: [-2.0, -4.2, Math.PI, "curl"], 4: [XL + 1.05, -1.2, Math.PI / 2, "sent"], 7: [-2.5, 1.0, 0.6, "curl"], 8: [2.2, 1.5, Math.PI + 0.3, "sent"], 9: [2.55, 0.15, Math.PI, "espera"] };
function lugarSocio(i, t, pa) {
  const q = t >= P2;
  if (pa === "C") return { 5: [1.85, 0.2, Math.PI, "curl"], 6: [1.15, 1.25, Math.PI - 0.2, "sent"], 8: [2.35, 1.7, Math.PI + 0.2, "sent"], 9: [3.0, 0.1, Math.PI + 0.4, "espera"], 0: [0.45, -0.3, Math.PI - 0.3, "espera"] }[i] ?? BASE_R[i] ?? null;
  if (pa === "P2a" || pa === "P2b") { const k = COLA_QUIEN.indexOf(i); if (k >= 0) return [COLA[k][0], COLA[k][1], Math.PI + (k % 2 ? 0.12 : -0.1), "cola", k]; }
  if (pa === "P1" || pa === "Q1") { if (i === 0) return [-1.2, -2.45, 0.1, q ? "curl" : "mano", 0]; if (i === 1) return [1.0, -2.35, -0.15, q ? "sent" : "mano", 1]; if (i === 5) return [2.5, -2.8, Math.PI, q ? "sent" : "espera"]; if (i === 6) return [1.9, -3.05, Math.PI, q ? "curl" : "espera"]; }
  if (pa === "P4s") { if (i === 0) return [-1.12, -2.95, 0.05, "sigue", 0]; if (i === 1) return [-0.02, -3.1, -0.05, "sigue", 1]; }
  if (pa === "Q3s") { if (i === 0) return [0.3, -3.3, 0.2, "curl"]; if (i === 1) return [1.0, -2.2, 0, "sent"]; if (i === 2) return null; }
  if (!q) { if (i === 0) return [-1.3, -2.3, 0.2, "espera"]; if (i === 1) return [-0.45, -1.25, 0.5, "espera"]; if (i === 5) return [2.95, -2.45, Math.PI + 0.3, "espera"]; if (i === 6) return [2.55, -3.1, Math.PI + 0.15, "espera"]; }
  else { if (i === 0) return [-1.12, -2.95, 0.05, "curl"]; if (i === 1) return [-0.02, -3.1, -0.05, "sent"]; if (i === 5) return [2.6, -1.9, Math.PI, "sent"]; if (i === 6) return [2.9, -2.9, Math.PI, "curl"]; }
  return BASE_R[i] ?? null;
}
function poseSocio(per, i, t, pa) {
  const L = lugarSocio(i, t, pa);
  if (!L) { const p = poseEn(t, [[0, lejos(4 + i)]]); p.t = t; return p; }
  const [x, z, giro, tipo, k = 0] = L;
  const p = poseEn(t, [[0, { x, z, giro, ...aC(0.1 * Math.sin(i * 1.7), 0.02), ...CARA.neutra, ...BRAZOS.costado, respira: 1.3 }]]);
  if (tipo === "mano") { const s = k ? -1 : 1, w = Math.sin(t * 7 + k) * 0.03; Object.assign(p, s > 0 ? { manoI: [0.36 + w, 0.9, 0.12], codoI: [1, -0.6, -0.2], dedoI: 1 } : { manoD: [-0.36 - w, 0.9, 0.12], codoD: [-1, -0.6, -0.2], dedoD: 1 }); p.cabeza = { giro: (k ? 0.2 : -0.2), asiente: -0.05, ladea: 0 }; p.cejas = { alto: 0.6, ang: 0.2, asim: 0 }; p.boca = { sonrisa: 0.3, abierta: 0.0, ancho: 1 }; }
  if (tipo === "cola") { p.cabeza = { giro: 0.15 * Math.sin(k * 2.1 + t * 0.8), asiente: 0.02, ladea: 0.04 * Math.sin(k) }; p.cejas = { alto: 0.3 + 0.15 * (k % 2), ang: 0.25, asim: 0 }; p.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.9 }; if (k % 2) { p.manoI = [0.3, 0.2, -0.02]; p.manoD = [-0.3, 0.2, -0.02]; p.codoI = [1, 0, -0.3]; p.codoD = [-1, 0, -0.3]; } }
  if (tipo === "sent") sentadilla(p, cicloSent(t, i * 0.37, 1.9), 0.2);
  if (tipo === "sigue") { sentadilla(p, cicloSent(t - 0.31, T.p4s - 0.35)); p.cabeza.giro = k ? 0.25 : 0.2; p.ojos = { ...p.ojos, x: 0.4 }; }
  if (tipo === "curl") { const f = 0.5 - 0.5 * Math.cos(t * 3.1 + i); p.manoI = [0.22, lerp(0.0, 0.42, f), lerp(0.12, 0.3, f)]; p.manoD = [-0.22, lerp(0.0, 0.42, 1 - f), lerp(0.12, 0.3, 1 - f)]; p.codoI = [0.5, -0.8, -0.4]; p.codoD = [-0.5, -0.8, -0.4]; }
  if (tipo === "sentado") { p.y = BANCO.h - per.CADERA * (per.cfg.alto ?? 1) + 0.02; p.sentado = 1; p.inclina = 0.3; p.manoI = [0.16, 0.12, 0.36]; p.manoD = [-0.16, 0.12, 0.36]; p.cabeza.asiente = 0.2; }
  if (tipo === "espera") { p.ladea = 0.02 * Math.sin(t * 1.1 + i); p.cabeza.giro += 0.12 * Math.sin(t * 0.7 + i * 2); }
  p.t = t; return p;
}
