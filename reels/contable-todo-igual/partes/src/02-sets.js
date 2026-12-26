// =====================================================================================================
// EL ESTUDIO (alrededor del origen): paredes crema, muebles navy. Adriana en su escritorio mira a +z (la cámara); la puerta en la pared del fondo
// =====================================================================================================
const OF = new THREE.Group(); scene.add(OF);
const EZ0 = -1.42, MESA_Y = 0.74;
const PTA = { x0: 0.2, x1: 1.12, alto: 2.12 };
const DESK = { x0: -1.05, x1: 0.95, z0: 0.72, z1: 1.36 };
const pinta = mat(0xe9e6d8, 0.95), pinta2 = mat(0xdcd8c6, 0.9);
let puertaG;
{
  const pisoT = lienzo(256, 256, (x, w, h) => { for (let i = 0; i < 4; i++) { x.fillStyle = ["#a97c50", "#b58757", "#a37549", "#b08253"][i]; x.fillRect(0, i * 64, w, 64); x.fillStyle = "#8d6540"; x.fillRect(0, i * 64, w, 3); x.fillRect((i * 97) % 256, i * 64, 3, 64); } });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(6, 6);
  const piso = mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.75 }), 0, 0, 1.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  { const s = new THREE.Shape(); s.moveTo(-3.6, 0); s.lineTo(PTA.x0, 0); s.lineTo(PTA.x0, PTA.alto); s.lineTo(PTA.x1, PTA.alto); s.lineTo(PTA.x1, 0); s.lineTo(3.6, 0); s.lineTo(3.6, 3.4); s.lineTo(-3.6, 3.4); s.closePath();
    const p = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false }), pinta, 0, 0, EZ0 - 0.12); p.castShadow = false; OF.add(p); }
  for (const [a, b] of [[-3.6, PTA.x0 - 0.08], [PTA.x1 + 0.08, 3.6]]) { OF.add(cajaS(b - a, 0.13, 0.03, M.navy3, (a + b) / 2, 0.065, EZ0 + 0.015)); }
  // el marco navy y la hoja navy (bisagra a la izquierda, picaporte a la derecha; abre hacia afuera)
  for (const x of [PTA.x0 - 0.04, PTA.x1 + 0.04]) OF.add(caja(0.09, PTA.alto + 0.05, 0.18, M.navy2, x, (PTA.alto + 0.05) / 2, EZ0, 0.01));
  OF.add(caja(PTA.x1 - PTA.x0 + 0.17, 0.09, 0.18, M.navy2, (PTA.x0 + PTA.x1) / 2, PTA.alto + 0.04, EZ0, 0.01));
  puertaG = new THREE.Group(); puertaG.position.set(PTA.x0 + 0.01, 0, EZ0 - 0.02); OF.add(puertaG);
  const PW = PTA.x1 - PTA.x0 - 0.02, hoja = mat(0x2c4268, 0.6), hoja2 = mat(0x24385b, 0.6);
  puertaG.add(caja(PW, PTA.alto - 0.01, 0.05, hoja, PW / 2, PTA.alto / 2, 0, 0.006));
  for (const [y, h] of [[0.52, 0.72], [1.5, 0.95]]) puertaG.add(caja(PW - 0.24, h, 0.02, hoja2, PW / 2, y, 0.025, 0.01));
  const br = mat(0xc9ccd2, 0.3, { metalness: 0.5 });
  puertaG.add(caja(0.045, 0.16, 0.015, br, PW - 0.075, 1.0, 0.03, 0.006)); puertaG.add(caja(0.13, 0.026, 0.026, br, PW - 0.115, 1.02, 0.075, 0.01)); puertaG.add(caja(0.026, 0.026, 0.05, br, PW - 0.065, 1.02, 0.05, 0.006));
  // afuera de la puerta: el pasillo con luz
  const fuera = mesh(new THREE.PlaneGeometry(4, 3.2), new THREE.MeshBasicMaterial({ color: 0xf6f3e4 }), 0.8, 1.6, EZ0 - 1.5); fuera.castShadow = false; OF.add(fuera);
  const pf = mesh(new THREE.PlaneGeometry(4, 1.5), mat(0xb9b39a, 0.9), 0.8, 0.002, EZ0 - 0.8); pf.rotation.x = -Math.PI / 2; OF.add(pf);
  // un cuadro de marca a la izquierda y el estante navy con biblioratos (todo a la izquierda de la puerta)
  const LOMOS = ["IVA", "BPS", "SUELDOS", "CAJA", "2025", "IRAE", "BANCOS", "SUELDOS", "2026"];
  const lomoT = {}; const texLomo = (t) => (lomoT[t] ??= lienzo(128, 420, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.save(); x.translate(w / 2, h / 2); x.rotate(-Math.PI / 2); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, t, 800, 84, h - 40); x.fillText(t, 0, 4); x.restore(); }));
  const estante = (X, W, sem) => {
    const E = new THREE.Group(); E.position.set(X, 0, EZ0 + 0.19); OF.add(E);
    E.add(caja(W, 2.25, 0.03, M.navy3, 0, 1.125, -0.16, 0.004)); for (const s of [-1, 1]) E.add(caja(0.045, 2.25, 0.34, M.navy2, s * W / 2, 1.125, 0, 0.006));
    [0.35, 0.8, 1.25, 1.7, 2.24].forEach((y, k) => { E.add(caja(W, 0.04, 0.34, M.navy2, 0, y, 0, 0.006)); if (k > 3) return; semilla = sem + k * 5; let x = -W / 2 + 0.08; while (x < W / 2 - 0.1) { const v = az(); const b = new THREE.Group(); b.position.set(x, y + 0.19, 0.03); E.add(b); b.add(caja(0.08, 0.33, 0.26, v < 0.3 ? M.gd : v < 0.62 ? M.cr2 : M.edge, 0, 0, 0, 0.006)); b.add(plano(0.052, 0.21, texLomo(LOMOS[Math.floor(az() * LOMOS.length)]), 0, 0.02, 0.1315)); x += 0.087; } });
  };
  estante(-0.62, 1.1, 5); estante(-1.8, 1.1, 11); estante(1.95, 1.1, 17);
}
// ---- el escritorio navy, la silla, el teclado, papeles, la taza ----
{
  const g = new THREE.Group(); OF.add(g); const W = DESK.x1 - DESK.x0, CX = (DESK.x0 + DESK.x1) / 2, CZ = (DESK.z0 + DESK.z1) / 2, D = DESK.z1 - DESK.z0;
  g.add(caja(W, 0.05, D, mat(0xd7b98a, 0.6), CX, MESA_Y - 0.025, CZ, 0.012));
  g.add(caja(W - 0.08, MESA_Y - 0.06, 0.03, M.navy3, CX, (MESA_Y - 0.05) / 2, DESK.z1 - 0.05, 0.006)); g.add(caja(W - 0.08, 0.05, 0.036, M.g, CX, MESA_Y - 0.1, DESK.z1 - 0.045, 0.004));
  for (let i = 0; i < 3; i++) { const X = CX + (i - 1) * 0.62; g.add(caja(0.56, 0.44, 0.02, M.edge, X, 0.33, DESK.z1 - 0.03, 0.012)); g.add(caja(0.5, 0.38, 0.012, mat(0x34507c, 0.6), X, 0.33, DESK.z1 - 0.019, 0.01)); g.add(caja(0.2, 0.028, 0.03, M.cr2, X, 0.45, DESK.z1, 0.01)); }   // (r1) cajones: el frente no queda liso
  for (const x of [DESK.x0 + 0.05, DESK.x1 - 0.05]) g.add(caja(0.05, MESA_Y - 0.05, D - 0.08, M.navy2, x, (MESA_Y - 0.05) / 2, CZ, 0.006));
}
const TECLADO = new THREE.Group(); OF.add(TECLADO); TECLADO.position.set(-0.3, MESA_Y, 0.94);
TECLADO.add(caja(0.42, 0.018, 0.14, M.navy2, 0, 0.009, 0, 0.006)); for (let r = 0; r < 4; r++) for (let k = 0; k < 12; k++) TECLADO.add(caja(0.027, 0.008, 0.024, M.cr2, -0.171 + k * 0.031, 0.021, -0.045 + r * 0.03, 0.003));
const PAPELES = new THREE.Group(); OF.add(PAPELES); PAPELES.position.set(-0.98, MESA_Y, 1.08); PAPELES.rotation.y = 0.25;
for (let i = 0; i < 5; i++) { const h = caja(0.26, 0.012, 0.35, i % 2 ? M.cr : M.cr2, 0, 0.006 + i * 0.012, 0, 0.003); h.rotation.y = (i % 3 - 1) * 0.05; PAPELES.add(h); }
const TAZA = new THREE.Group(); OF.add(TAZA); TAZA.position.set(0.72, MESA_Y, 0.86);
TAZA.add(mesh(new THREE.CylinderGeometry(0.045, 0.039, 0.11, 22), M.g, 0, 0.055, 0)); TAZA.add(mesh(new THREE.TorusGeometry(0.028, 0.009, 8, 16), M.g, 0.05, 0.06, 0)); TAZA.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.004, 20), mat(0x4a2e1c, 0.4), 0, 0.106, 0));
const SILLA_A = new THREE.Group(); OF.add(SILLA_A); SILLA_A.add(caja(0.52, 0.07, 0.48, M.navy, 0, 0.44, 0)); SILLA_A.add(caja(0.44, 0.46, 0.07, M.navy, 0, 0.72, -0.27)); SILLA_A.add(cajaS(0.05, 0.4, 0.05, M.acero, 0, 0.22, 0));
// ---- el monitor de Adriana (6:5) ----
const MW = 1440, MH = 1200, pantMon = lienzo(MW, MH, () => {});
const MON = new THREE.Group(); OF.add(MON); const MON_W = 0.66, MON_H = 0.55, MON_Y = 0.16;
{
  MON.add(caja(0.05, MON_Y + 0.02, 0.05, M.navy, 0, (MON_Y + 0.02) / 2, -0.05)); MON.add(caja(0.26, 0.018, 0.18, M.navy, 0, 0.009, -0.035)); MON.add(caja(MON_W + 0.034, MON_H + 0.034, 0.03, M.navy, 0, MON_Y + MON_H / 2, 0, 0.012)); MON.add(caja(MON_W * 0.5, MON_H * 0.5, 0.04, M.navy2, 0, MON_Y + MON_H / 2, -0.03, 0.03));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MON_W, MON_H), new THREE.MeshBasicMaterial({ map: pantMon, toneMapped: false })); pm.position.set(0, MON_Y + MON_H / 2, 0.0156); MON.add(pm);
  MON.add(caja(0.09, 0.05, 0.01, M.g, 0, MON_Y + MON_H / 2 + 0.05, -0.052, 0.01));
}
sombras(OF);

// =====================================================================================================
// "PANADERÍA MARCELO" (x = PX): azulejo blanco con guarda verde. Marcelo detrás del mostrador (sobre una tarima); el mostrador TERMINA en PX + MX1
// y ahí, de este lado, se para el que viene. Atrás, el perchero de los delantales
// =====================================================================================================
const PAN = new THREE.Group(); PAN.position.x = PX; scene.add(PAN);
const MOST_Y = 0.86, MX0 = -1.6, MX1 = 0.22, PZ0 = -0.62;
const FRENTE = new THREE.Group(); PAN.add(FRENTE);   // la vidriera y la puerta de calle: solo en Q4r (la cámara de los otros planos está de ese lado)
{
  const W = 6, alto = 3.2;
  const azT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d3d1c8"; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = "#f5f5ef"; x.fillRect(i * 128 + 4, j * 128 + 4, 120, 120); } });
  azT.wrapS = azT.wrapT = THREE.RepeatWrapping; azT.repeat.set(W / 0.6, alto / 0.6);
  const pared = mesh(new THREE.PlaneGeometry(W, alto), new THREE.MeshStandardMaterial({ map: azT, roughness: 0.5 }), 0, alto / 2, PZ0); pared.castShadow = false; PAN.add(pared);
  PAN.add(caja(W, 0.11, 0.03, M.g, 0, 2.2, PZ0 + 0.015, 0.006));
  const pisoT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#cfc8b4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b9b19a"; x.lineWidth = 6; x.strokeRect(0, 0, w, h); }); pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(12, 12);
  const piso = mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.8 }), 0, 0, 2.3); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; PAN.add(piso);
  const mad = mat(0xd7b98a, 0.6), CX = (MX0 + MX1) / 2, MW_ = MX1 - MX0;
  PAN.add(caja(MW_, 0.05, 0.6, mad, CX, MOST_Y - 0.025, 0.82, 0.012)); PAN.add(caja(MW_ - 0.05, MOST_Y - 0.05, 0.52, M.navy3, CX, (MOST_Y - 0.05) / 2, 0.82, 0.01));
  const fT = lienzo(1024, 460, (x, w, h) => { x.fillStyle = "#d3d1c8"; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) { x.fillStyle = "#f5f5ef"; x.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); } x.fillStyle = "#5ce611"; x.fillRect(0, 60, w, 34); x.fillStyle = "#16243d"; x.fillRect(0, h - 50, w, 50); });
  PAN.add(plano(MW_ - 0.05, MOST_Y - 0.05, fT, CX, (MOST_Y - 0.05) / 2, 0.82 + 0.262));
  { const l = plano(0.52, MOST_Y - 0.05, fT, MX1 - 0.022, (MOST_Y - 0.05) / 2, 0.82); l.rotation.y = Math.PI / 2; PAN.add(l); }
  // el horno a la izquierda, con la ventana encendida · el estante de los panes arriba
  const H = new THREE.Group(); H.position.set(-1.28, 0, PZ0 + 0.33); PAN.add(H);
  H.add(caja(0.95, 1.95, 0.6, M.navy3, 0, 0.975, 0, 0.03)); for (const y of [0.62, 1.3]) { H.add(caja(0.8, 0.5, 0.03, M.navy, 0, y, 0.3, 0.02)); H.add(mesh(new THREE.PlaneGeometry(0.62, 0.3), new THREE.MeshBasicMaterial({ color: 0xf2a94e }), 0, y - 0.02, 0.318)); H.add(caja(0.7, 0.035, 0.035, M.acero, 0, y + 0.2, 0.34, 0.012)); for (let i = 0; i < 4; i++) { const p = crearPanFlauta(0.22); p.position.set(-0.21 + i * 0.14, y - 0.09, 0.325); p.rotation.z = Math.PI / 2; p.scale.set(0.8, 0.8, 0.2); H.add(p); } }
}
const BANDEJA_M = BANDEJA_B(); PAN.add(BANDEJA_M);
const CANASTO = new THREE.Group();
{ // (r1) el estante de los panes arriba y el canasto en el piso, delante del mostrador: llenan los planos de a dos
  PAN.add(caja(3.2, 0.05, 0.3, mat(0xd7b98a, 0.6), 0.2, 2.36, PZ0 + 0.17, 0.01)); const mim = mat(0xb08c58, 0.8);
  for (let k = 0; k < 4; k++) { const c = new THREE.Group(); c.position.set(-0.9 + k * 0.74, 2.385, PZ0 + 0.17); c.add(caja(0.6, 0.16, 0.25, mim, 0, 0.08, 0, 0.03)); for (let i = 0; i < 6; i++) { const f = crearPanFlauta(0.4); f.position.set(-0.22 + i * 0.09, 0.19 + (i % 2) * 0.03, (i % 3 - 1) * 0.05); f.rotation.set(0, 0.15, 0.95 + (i % 2) * 0.12); c.add(f); } PAN.add(c); }
  const b = CANASTO; b.position.set(-0.42, 0, 1.42); b.add(mesh(new THREE.CylinderGeometry(0.25, 0.2, 0.42, 28), mim, 0, 0.21, 0)); for (const y of [0.08, 0.21, 0.34]) { const t = mesh(new THREE.TorusGeometry(0.208 + y * 0.12, 0.014, 8, 36), mat(0x8f6d40, 0.85), 0, y, 0); t.rotation.x = Math.PI / 2; b.add(t); }
  for (let i = 0; i < 9; i++) { const f = crearPanFlauta(0.62); const a = i * 0.7; f.position.set(Math.cos(a) * 0.12, 0.44, Math.sin(a) * 0.1); f.rotation.set(0, a, Math.PI / 2 - 0.16 + (i % 3) * 0.05); f.scale.setScalar(1.15); b.add(f); } PAN.add(b); sombras(b);
}   // los bizcochos del mostrador
function BANDEJA_B() { const g = new THREE.Group(); g.name = "bandejas"; const b = crearBandejaBizcochos(); b.position.set(-1.0, MOST_Y, 0.86); b.scale.setScalar(1.3); g.add(b); return g; }
// ---- el perchero con los delantales: NADIA · RODRIGO (con polvo) · ELENA (a los costados quedan tapados por las cabezas: el de RODRIGO va en el hueco) ----
const PERCHA = new THREE.Group(); PAN.add(PERCHA); PERCHA.position.set(0.14, 0, PZ0 + 0.09);
function delantalColgado(nombre, polvo) {
  const g = new THREE.Group(), base = polvo ? "#a3a79c" : "#efeee5";
  const T = lienzo(640, 1000, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); x.strokeStyle = polvo ? "#8b9085" : "#5ce611"; x.lineWidth = 26; x.strokeRect(13, 13, w - 26, h - 26);
    x.fillStyle = polvo ? "#8f9489" : "#d9d7c9"; rr(x, 130, 640, 380, 200, 20);
    x.fillStyle = "#16243d"; rr(x, 30, 190, w - 60, 210, 24); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, nombre, 900, 150, w - 100); x.fillText(nombre, w / 2, 302);
    if (polvo) { semilla = 19; for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(238,234,220,${0.12 + az() * 0.3})`; x.beginPath(); x.arc(az() * w, az() * h, 3 + az() * 16, 0, 7); x.fill(); } x.strokeStyle = "rgba(240,238,228,0.85)"; x.lineWidth = 5; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(w, 60 + k * 34); x.quadraticCurveTo(w - 60 - k * 16, 50 + k * 14, w - 70 - k * 34, 0); x.stroke(); } x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(900, 118); }
  });
  const s = new THREE.Shape(); s.moveTo(-0.12, 0); s.lineTo(0.12, 0); s.quadraticCurveTo(0.14, -0.16, 0.22, -0.2); s.lineTo(0.235, -0.72); s.lineTo(-0.235, -0.72); s.lineTo(-0.22, -0.2); s.quadraticCurveTo(-0.14, -0.16, -0.12, 0);
  const cuerpo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 12 });
  g.add(mesh(cuerpo, mat(polvo ? 0xa3a79c : 0xefeee5, 0.9), 0, 0, 0));
  const pl = plano(0.41, 0.5, T, 0, -0.46, 0.0405); pl.material.roughness = 0.95; g.add(pl);
  for (const k of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.16, 8), mat(polvo ? 0x8b9085 : 0x5ce611, 0.8), k * 0.055, 0.06, 0.012); c.rotation.z = k * 0.7; g.add(c); }
  return sombras(g);
}
const DEL_ROD = delantalColgado("RODRIGO", true);
{
  PERCHA.add(caja(1.9, 0.1, 0.035, M.navy3, 0.35, 1.93, -0.04, 0.012));
  [["ELENA", -0.55], ["RODRIGO", 0], ["NADIA", 0.55], ["TITO", 1.1]].forEach(([n, x]) => { const d = n === "RODRIGO" ? DEL_ROD : delantalColgado(n, false); d.position.set(x, 1.8, 0); PERCHA.add(d); const c = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.09, 12), M.acero, x, 1.93, 0.02); c.rotation.x = Math.PI / 2; PERCHA.add(c); PERCHA.add(mesh(new THREE.SphereGeometry(0.022, 14, 10), M.acero, x, 1.93, 0.065)); });
}
// ---- la puerta de calle (Q4r): vidrio, marco navy, la campanita, la vereda de día ----
let hojaCalle, campanita;
const PC = { x0: -0.08, x1: 0.92, z: 3.35 };
{
  const m = M.navy3, alto = 3.2, v = new THREE.MeshBasicMaterial({ color: 0xcfe0ea });
  const cielo_ = mesh(new THREE.PlaneGeometry(9, 5), v, 0.4, 2.2, PC.z + 3.2); cielo_.rotation.y = Math.PI; cielo_.castShadow = false; FRENTE.add(cielo_);
  const casas = mat(0xd9d2bd, 0.9), casas2 = mat(0xc7bda3, 0.9); [[-1.9, 2.6, casas], [0.2, 2.1, casas2], [2.4, 2.9, casas]].forEach(([x, h, mm], i) => { FRENTE.add(cajaS(2.05, h, 0.2, mm, x, h / 2, PC.z + 2.9)); FRENTE.add(cajaS(0.7, 0.9, 0.05, M.navy2, x + (i - 1) * 0.3, 1.2, PC.z + 2.78)); });
  const ver = mesh(new THREE.PlaneGeometry(9, 3.2), M.hormigon, 0.4, 0.004, PC.z + 1.6); ver.rotation.x = -Math.PI / 2; FRENTE.add(ver);
  const azul = mat(0xf0eee2, 0.9);
  { const s = new THREE.Shape(); [[-2.7, 0], [PC.x0 - 0.06, 0], [PC.x0 - 0.06, 2.2], [PC.x1 + 0.06, 2.2], [PC.x1 + 0.06, 0], [3.6, 0], [3.6, alto], [-2.7, alto]].forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath(); FRENTE.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false }), azul, 0, 0, PC.z - 0.07)); }   // (r2) una sola pieza: se veían las juntas
  FRENTE.add(caja(2.6, 0.12, 0.03, M.g, PC.x0 - 0.06 - 1.3, 1.2, PC.z - 0.08, 0.004)); FRENTE.add(caja(2.6, 0.12, 0.03, M.g, PC.x1 + 0.06 + 1.3, 1.2, PC.z - 0.08, 0.004));
  for (const x of [PC.x0 - 0.02, PC.x1 + 0.02]) FRENTE.add(caja(0.08, 2.24, 0.2, m, x, 1.12, PC.z, 0.01)); FRENTE.add(caja(PC.x1 - PC.x0 + 0.12, 0.09, 0.2, m, (PC.x0 + PC.x1) / 2, 2.22, PC.z, 0.01));
  hojaCalle = new THREE.Group(); hojaCalle.position.set(PC.x1 - 0.02, 0, PC.z - 0.02); FRENTE.add(hojaCalle);   // bisagra del lado de x1; abre hacia adentro
  const PW = PC.x1 - PC.x0 - 0.04; for (const x of [-0.05, -PW + 0.05]) hojaCalle.add(caja(0.1, 2.14, 0.05, m, x, 1.08, 0, 0.008)); for (const [y, h] of [[0.2, 0.36], [2.08, 0.12]]) hojaCalle.add(caja(PW, h, 0.05, m, -PW / 2, y, 0, 0.008));
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.2, 1.66), new THREE.MeshPhysicalMaterial({ color: 0xdfeef2, roughness: 0.05, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })); vid.position.set(-PW / 2, 1.2, 0); hojaCalle.add(vid); hojaCalle.add(caja(0.035, 0.42, 0.05, M.g, -PW + 0.13, 1.1, -0.05, 0.01));
  campanita = new THREE.Group(); campanita.position.set(PC.x0 + 0.3, 2.13, PC.z - 0.2); FRENTE.add(campanita); const br = mat(0xd9a441, 0.35, { metalness: 0.5 }); campanita.add(mesh(new THREE.ConeGeometry(0.075, 0.11, 24, 1, true), br, 0, -0.09, 0)); campanita.add(mesh(new THREE.SphereGeometry(0.04, 16, 12), br, 0, -0.04, 0)); campanita.add(mesh(new THREE.SphereGeometry(0.02, 12, 8), M.navy, 0, -0.15, 0)); campanita.add(caja(0.015, 0.08, 0.015, M.acero, 0, 0.0, 0, 0.004));
  sombras(FRENTE); cielo_.castShadow = false; vid.castShadow = false;
}
