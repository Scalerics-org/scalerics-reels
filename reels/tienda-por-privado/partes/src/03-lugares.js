// =====================================================================================================
// EL LOCAL DE "CASA PAO · IMPORTADOS" (piso y = 0; la pared del fondo en z = 0)
// =====================================================================================================
const KRAFT = 0xc49a6c, LX = 60, RX = 100;
const LOC = new THREE.Group(); scene.add(LOC);
const PX0 = -5.2, PX1 = 2.4, PZ1 = 6.6, ALTO = 3.6;
const CX0 = -0.14, CX1 = 0.94, CY0 = 0.24, CY1 = 2.5, CZ = 0.1;      // la cortina: de CX0 a CX1, de CY0 a CY1, en z = CZ
const VX0 = CX0 + 0.04, VX1 = CX1 - 0.04, VH = 2.42;                 // el vano de atrás
const PTA = { z: 1.5, w: 1.3, h: 2.36 };                            // la puerta a la calle, en la pared de la izquierda
const nombreT = lienzo(2048, 256, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CASA PAO · IMPORTADOS", 900, 170, w - 160); x.fillText("CASA PAO · IMPORTADOS", w / 2, h / 2 + 8);
});
const letM = mat(C.navy, 0.8), paredM = mat(0xe9e7dc, 0.92);
const kraftM = mat(KRAFT, 0.9), cintaM = mat(C.g, 0.45);
// una caja de regalo: papel + cinta cruzada + moño
function crearMono(m, k = 1, nudoM = m) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.03 * k, 0.011 * k, 8, 18), m, s * 0.03 * k, 0.022 * k, 0); l.rotation.set(Math.PI / 2 - 0.5, s * 0.5, 0); l.scale.set(1.3, 1, 1); g.add(l); }
  g.add(mesh(new THREE.SphereGeometry(0.017 * k, 12, 8), nudoM, 0, 0.014 * k, 0));
  for (const s of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.022 * k, 0.005, 0.07 * k), m, s * 0.022 * k, 0.004, 0.045 * k); c.rotation.y = s * 0.5; g.add(c); }
  return g;
}
function crearRegalo(w, h, d, papelM, cinM, conMono = true, kMono = 1.2) {
  const g = new THREE.Group();
  g.add(mesh(rbox(w, h, d, 0.008, 2), papelM, 0, h / 2, 0));
  g.add(mesh(new THREE.BoxGeometry(w + 0.006, h + 0.006, 0.036), cinM, 0, h / 2, 0)); g.add(mesh(new THREE.BoxGeometry(0.036, h + 0.006, d + 0.006), cinM, 0, h / 2, 0));
  if (conMono) { const mo = crearMono(cinM, kMono); mo.position.y = h + 0.003; g.add(mo); }
  g.userData.alto = h; return sombras(g);
}
const rincM = mat(0x1b2b49, 0.95), rincM2 = mat(0x131f36, 0.95);
{
  const bal = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#e4e0d2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c9c4b2"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo((i * w) / 4, 0); x.lineTo((i * w) / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, (i * h) / 4); x.lineTo(w, (i * h) / 4); x.stroke(); } });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(5, 5);
  const piso = plano(PX1 - PX0, PZ1 + 1.6, bal, (PX0 + PX1) / 2, 0, (PZ1 - 1.6) / 2); piso.rotation.x = -Math.PI / 2; piso.material.roughness = 0.85; LOC.add(piso);
  const G0 = new THREE.Group(); LOC.add(G0);
  // pared del fondo con el vano, las dos de los costados y el frente
  const pf = (a, b, y0, y1) => G0.add(mesh(new THREE.PlaneGeometry(b - a, y1 - y0), paredM, (a + b) / 2, (y0 + y1) / 2, 0));
  pf(PX0, VX0, 0, ALTO); pf(VX1, PX1, 0, ALTO); pf(VX0, VX1, VH, ALTO);
  const za = PTA.z - PTA.w / 2, zb = PTA.z + PTA.w / 2;
  for (const [a, b, y0, y1] of [[0, za, 0, ALTO], [zb, PZ1, 0, ALTO], [za, zb, PTA.h, ALTO]]) { const m = mesh(new THREE.PlaneGeometry(b - a, y1 - y0), paredM, PX0, (y0 + y1) / 2, (a + b) / 2); m.rotation.y = Math.PI / 2; G0.add(m); }
  const pr = mesh(new THREE.PlaneGeometry(PZ1, ALTO), paredM, PX1, ALTO / 2, PZ1 / 2); pr.rotation.y = -Math.PI / 2; G0.add(pr);
  const pt = mesh(new THREE.PlaneGeometry(PX1 - PX0, ALTO), paredM, (PX0 + PX1) / 2, ALTO / 2, PZ1); pt.rotation.y = Math.PI; G0.add(pt);
  // el marco navy de la puerta, la calle y el cielo
  for (const z of [za, zb]) G0.add(caja(0.14, PTA.h, 0.1, M.navy3, PX0, PTA.h / 2, z, 0.01)); G0.add(caja(0.14, 0.1, PTA.w + 0.1, M.navy3, PX0, PTA.h + 0.05, PTA.z, 0.01));
  { const cielo = mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshBasicMaterial({ color: 0xcfe0ee }), PX0 - 3, 2.5, PTA.z); cielo.rotation.y = Math.PI / 2; cielo.castShadow = false; G0.add(cielo); const fr = mesh(new THREE.PlaneGeometry(9, 1.5), new THREE.MeshBasicMaterial({ color: 0xb9cde0 }), PX0 - 2.9, 0.75, PTA.z); fr.rotation.y = Math.PI / 2; G0.add(fr); const ve = mesh(new THREE.PlaneGeometry(3, 9), mat(0xc9ccd2, 0.9), PX0 - 1.5, -0.01, PTA.z); ve.rotation.x = -Math.PI / 2; G0.add(ve); }
  // zócalo, la franja navy con el nombre (fondo e izquierda), techo y tubos
  G0.add(caja(VX0 - PX0, 0.12, 0.03, M.cr2, (PX0 + VX0) / 2, 0.06, 0.015, 0.004)); G0.add(caja(PX1 - VX1, 0.12, 0.03, M.cr2, (PX1 + VX1) / 2, 0.06, 0.015, 0.004));
  G0.add(mesh(new THREE.PlaneGeometry(PX1 - PX0, 0.52), letM, (PX0 + PX1) / 2, 3.04, 0.006)); G0.add(mesh(new THREE.PlaneGeometry(PZ1, 0.52), letM, PX0 + 0.006, 3.04, PZ1 / 2).rotateY(Math.PI / 2));
  for (const x of [0.05, -3.1]) { const nom = plano(2.0, 0.25, nombreT, x, 3.04, 0.012); nom.material.roughness = 0.8; LOC.add(nom); }
  const techo = mesh(new THREE.PlaneGeometry(PX1 - PX0, PZ1), new THREE.MeshBasicMaterial({ color: 0xd6d4c8 }), (PX0 + PX1) / 2, ALTO, PZ1 / 2); techo.rotation.x = Math.PI / 2; G0.add(techo);
  // ---- el marco del vano y el rincón de atrás: un cajón navy ----
  G0.add(caja(0.06, VH, 0.1, M.navy3, VX0 - 0.01, VH / 2, -0.03, 0.008)); G0.add(caja(0.06, VH, 0.1, M.navy3, VX1 + 0.01, VH / 2, -0.03, 0.008)); G0.add(caja(VX1 - VX0 + 0.08, 0.06, 0.1, M.navy3, (VX0 + VX1) / 2, VH, -0.03, 0.008));
  const a = VX0 - 0.4, b = VX1 + 0.4, zf = -1.5;
  const at = mesh(new THREE.PlaneGeometry(b - a, 2.6), rincM, (a + b) / 2, 1.3, zf); G0.add(at);
  for (const [x, g] of [[a, 1], [b, -1]]) { const p = mesh(new THREE.PlaneGeometry(-zf, 2.6), rincM2, x, 1.3, zf / 2); p.rotation.y = (g * Math.PI) / 2; G0.add(p); }
  const pi = mesh(new THREE.PlaneGeometry(b - a, -zf), mat(0x3a4a6a, 0.9), (a + b) / 2, 0.004, zf / 2); pi.rotation.x = -Math.PI / 2; G0.add(pi);
  const te = mesh(new THREE.PlaneGeometry(b - a, -zf), rincM2, (a + b) / 2, 2.6, zf / 2); te.rotation.x = Math.PI / 2; G0.add(te);
  // la espalda de la pared, para que de adentro no se vea el local
  // ---- un estante bajo con mercadería a la izquierda (fuera del encuadre madre; se ve en la fila) y dos cuadritos ----
  const est = (x0, x1) => { for (const y of [0.5, 1.0, 1.5]) G0.add(caja(x1 - x0, 0.04, 0.34, M.navy3, (x0 + x1) / 2, y, 0.18, 0.008)); for (const x of [x0, x1]) G0.add(caja(0.04, 1.52, 0.34, M.navy3, x, 0.76, 0.18, 0.008)); };
  est(-4.5, -1.75);
  const P0 = [mat(C.cr, 0.8), mat(C.celeste, 0.8), mat(0x3f5f8f, 0.75), kraftM, mat(C.cr2, 0.8)], CI = [cintaM, mat(C.navy2, 0.5), mat(C.cr, 0.5), cintaM, mat(C.navy3, 0.5)];
  semilla = 19; [0.52, 1.02, 1.52].forEach((y, n) => { for (let i = 0; i < 6; i++) { const k = (i * 2 + n * 3) % 5, g = crearRegalo(0.26 + 0.06 * az(), [0.26, 0.2, 0.32, 0.24, 0.3][(i + n) % 5], 0.24, P0[k], CI[k], n === 2, 1.0); g.position.set(-4.28 + i * 0.46, y, 0.18); g.rotation.y = (az() - 0.5) * 0.25; G0.add(g); } });
  const cuadroT = lienzo(300, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(60, 300); x.bezierCurveTo(100, 100, 200, 340, 240, 110); x.stroke(); x.fillStyle = "#1f3254"; x.beginPath(); x.arc(215, 95, 34, 0, 7); x.fill(); });
  for (const [x, y] of [[-0.78, 1.95]]) { G0.add(caja(0.46, 0.6, 0.03, M.navy, x, y, 0.02, 0.008)); LOC.add(plano(0.38, 0.52, cuadroT, x, y, 0.04)); }
  sombras(G0); fusionar(G0);
}
// ---- la mesa de exhibición, a la izquierda de la cortina ----
const MES = { x: -0.84, z: 0.36, y: 0.84 };
const MESG = new THREE.Group(); LOC.add(MESG);
{ const g = MESG; g.add(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.035, 40), M.navy3, MES.x, MES.y - 0.0175, MES.z)); g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, MES.y - 0.05, 16), M.navy, MES.x, MES.y / 2, MES.z)); g.add(mesh(new THREE.CylinderGeometry(0.19, 0.2, 0.03, 36), M.navy, MES.x, 0.015, MES.z)); }
const MERC = new THREE.Group(); LOC.add(MERC);   // parte 1: lo que hay en la mesa mientras la lámpara anda en manos de alguien
{ const a = crearRegalo(0.2, 0.15, 0.2, mat(C.celeste, 0.8), mat(C.navy3, 0.5), false); a.position.set(MES.x - 0.06, MES.y, MES.z - 0.02); a.rotation.y = 0.3; MERC.add(a); const b = crearRegalo(0.15, 0.12, 0.15, mat(C.cr, 0.8), mat(C.navy2, 0.5), true, 0.9); b.position.set(MES.x - 0.05, MES.y + 0.155, MES.z - 0.02); b.rotation.y = -0.2; MERC.add(b); }

// =====================================================================================================
// LA CORTINA: función pura de u (0 cerrada, 1 abierta). El borde derecho queda fijo; el ancho baja al 24 % y los pliegues se
// aprietan y se hacen más hondos. s = 0 es el borde que corre (izquierda), s = 1 el fijo. vel = cuánto se mueve (la tela de abajo llega tarde)
// =====================================================================================================
const NP = 9;
const cortAncho = (u) => (CX1 - CX0) * (1 - 0.76 * u);
function cortPt(s, y, u, vel = 0) {
  const w = cortAncho(u), v = (CY1 - y) / (CY1 - CY0), A = lerp(0.034, 0.075, u) * (0.75 + 0.35 * v), f = Math.PI * 2 * NP * s + 0.6;
  return V3(CX1 - w * (1 - s) + vel * v * v * (1 - s * 0.7) + 0.006 * Math.sin(s * 23 + 2) * v, y, CZ + A * Math.sin(f) + 0.012 * v * Math.sin(s * 7.3 + 1) + 0.25 * vel * v * v * Math.sin(s * 5));
}
function crearCortina(color, ruedo) {
  const g = new THREE.Group(), NU = NP * 14, FILAS = [CY1, 2.1, 1.7, 1.3, 0.9, 0.55, CY0 + 0.07, CY0 + 0.07, CY0];
  const n = (NU + 1) * FILAS.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), idx = [], a = new THREE.Color(color), b = new THREE.Color(ruedo);
  for (let j = 0; j < FILAS.length; j++) for (let i = 0; i <= NU; i++) { const k = (j * (NU + 1) + i) * 3, c = j >= FILAS.length - 2 ? b : a; col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b; if (j < FILAS.length - 1 && i < NU) { const p = j * (NU + 1) + i; idx.push(p, p + NU + 1, p + 1, p + 1, p + NU + 1, p + NU + 2); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); geo.setIndex(idx);
  const tela = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide })); tela.castShadow = tela.receiveShadow = true; tela.frustumCulled = false; g.add(tela);
  const barral = mesh(new THREE.CylinderGeometry(0.02, 0.02, CX1 - CX0 + 0.22, 16).rotateZ(Math.PI / 2), M.navy, (CX0 + CX1) / 2, CY1 + 0.055, CZ); g.add(barral);
  for (const x of [CX0 - 0.11, CX1 + 0.11]) { g.add(mesh(new THREE.SphereGeometry(0.036, 18, 12), M.navy, x, CY1 + 0.055, CZ)); g.add(caja(0.03, 0.03, CZ, M.navy, x + (x < 0 ? 0.05 : -0.05), CY1 + 0.055, CZ / 2, 0.005)); }
  const aros = Array.from({ length: NP }, () => { const r = mesh(new THREE.TorusGeometry(0.036, 0.0075, 8, 22), M.gris); r.rotation.y = Math.PI / 2; g.add(r); return r; });
  let clave = "";
  g.userData.poner = (u, vel = 0) => {
    const k = u.toFixed(4) + "|" + vel.toFixed(4); if (k === clave) return; clave = k;
    const N = geo.attributes.normal.array, h = 1 / NU;
    for (let j = 0; j < FILAS.length; j++) for (let i = 0; i <= NU; i++) {
      const s = i / NU, p = cortPt(s, FILAS[j], u, vel), q = cortPt(s + h * 0.5, FILAS[j], u, vel), r = cortPt(s - h * 0.5, FILAS[j], u, vel), m = (j * (NU + 1) + i) * 3;
      pos[m] = p.x; pos[m + 1] = p.y; pos[m + 2] = p.z; const tx = q.x - r.x, tz = q.z - r.z, L = Math.hypot(tx, tz) || 1; N[m] = -tz / L; N[m + 1] = 0; N[m + 2] = tx / L;
    }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
    aros.forEach((r, i) => { const s = (i + 0.4) / NP; r.position.set(cortPt(s, CY1, u, 0).x, CY1 + 0.045, CZ); });
  };
  return g;
}
const cortina = crearCortina(0x2c4268, C.g); LOC.add(cortina); cortina.userData.poner(0);

// ---- detrás de la cortina en la parte 2: el estante de 3 × 3 con las nueve cajas ----
const NOMBRES = ["Lucía", "Rodrigo", "Susana", "Marta", "Graciela", "Caro", "Nelson", "Julia", "Beto"];
const ESTQ = new THREE.Group(); LOC.add(ESTQ); let BOXG = null;
{
  const x0 = -0.03, x1 = 0.83, z = -1.22, cx = (x0 + x1) / 2, ys = [0.56, 1.1, 1.64];
  for (const y of ys) ESTQ.add(caja(x1 - x0 + 0.06, 0.035, 0.32, mat(0xefeee5, 0.7), cx, y - 0.0175, z, 0.006)); ESTQ.add(caja(x1 - x0 + 0.06, 0.035, 0.32, mat(0xefeee5, 0.7), cx, 2.14, z, 0.006)); for (const x of [x0 - 0.03, x1 + 0.03]) ESTQ.add(caja(0.035, 1.62, 0.32, mat(0xefeee5, 0.7), x, 1.34, z, 0.006));
  NOMBRES.forEach((nom, i) => {
    const f = Math.floor(i / 3), c = i % 3, g = crearRegalo(0.255, 0.27, 0.24, kraftM, cintaM, true, 1.5); g.position.set(lerp(x0 + 0.14, x1 - 0.14, c / 2), ys[2 - f], z + 0.01); ESTQ.add(g);
    const t = lienzo(440, 180, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, nom, 900, 120, w - 24); x.fillText(nom, w / 2, h / 2 + 6); });
    const p = plano(0.235, 0.096, t, 0, 0.115, 0.125); g.add(p); if (nom === "Graciela") BOXG = g;
  });
}

// =====================================================================================================
// LA LÁMPARA LUNA y LA ETIQUETA (una sola lámpara por plano)
// =====================================================================================================
const LUNA = new THREE.Group(); scene.add(LUNA);   // origen en la base
const lunaT = lienzo(1024, 512, (x, w, h) => {
  x.fillStyle = "#f3ead2"; x.fillRect(0, 0, w, h); semilla = 77;
  for (let i = 0; i < 70; i++) { const r = 8 + az() * 46, cx = az() * w, cy = 40 + az() * (h - 80); x.fillStyle = `rgba(170,150,110,${0.18 + az() * 0.2})`; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = "rgba(255,250,235,0.35)"; x.beginPath(); x.arc(cx - r * 0.2, cy - r * 0.2, r * 0.7, 0, 7); x.fill(); }
});
const LR = 0.15, LUY = 0.045 + LR * 0.95;
const lunaM = new THREE.MeshStandardMaterial({ map: lunaT, emissive: 0xffe9b8, emissiveMap: lunaT, emissiveIntensity: 1.1, roughness: 0.8 });
const lunaEsf = mesh(new THREE.SphereGeometry(LR, 40, 28), lunaM, 0, LUY, 0); LUNA.add(lunaEsf);
LUNA.add(mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.045, 28), mat(0xb08c5a, 0.6), 0, 0.0225, 0));
const HALO = new THREE.Group(); LUNA.add(HALO); for (const [r, op] of [[LR * 1.25, 0.2], [LR * 1.6, 0.09]]) { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), new THREE.MeshBasicMaterial({ color: 0xffd99a, transparent: true, opacity: op, depthWrite: false })); h.position.y = LUY; HALO.add(h); }
const luzLuna = new THREE.PointLight(0xffd99a, 1.2, 2.4, 1.7); scene.add(luzLuna);
const prender = (on, k = 1) => { lunaM.emissiveIntensity = on ? 1.1 * k : 0.12; HALO.visible = on; };
// la etiqueta: cartulina crema con ojal; cuelga de la base con dos hilos. Origen arriba al centro (el ojal)
const ETW = 0.46, ETH = 0.361;
function qr(x, X, Y, S, tinta = "#0b1220", fondo = "#ffffff") {
  const N = 21, c = S / N; x.fillStyle = fondo; x.fillRect(X - c, Y - c, S + 2 * c, S + 2 * c); x.fillStyle = tinta; semilla = 1590;
  const enOjo = (i, j) => (i < 8 && j < 8) || (i >= N - 8 && j < 8) || (i < 8 && j >= N - 8);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const r = az(); if (!enOjo(i, j) && r < 0.48) x.fillRect(X + i * c, Y + j * c, c + 0.6, c + 0.6); }
  for (const [i, j] of [[0, 0], [N - 7, 0], [0, N - 7]]) { x.fillStyle = tinta; x.fillRect(X + i * c, Y + j * c, 7 * c, 7 * c); x.fillStyle = fondo; x.fillRect(X + (i + 1) * c, Y + (j + 1) * c, 5 * c, 5 * c); x.fillStyle = tinta; x.fillRect(X + (i + 2) * c, Y + (j + 2) * c, 3 * c, 3 * c); }
}
const cartul = (x, w, h) => { x.fillStyle = "#f6f2e0"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#16243d"; x.beginPath(); x.arc(w / 2, 44, 15, 0, 7); x.fill(); };
const etqPriv = lienzo(1050, 825, (x, w, h) => { cartul(x, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(330); x.fillText("Precio", w / 2, 250); let s = 300; x.font = CAV(s); while (x.measureText("por privado").width > w - 90) x.font = CAV(--s); x.fillText("por privado", w / 2, 540); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(200, 700); x.quadraticCurveTo(w / 2, 665, w - 200, 695); x.stroke(); });
const etqPrecio = lienzo(1050, 825, (x, w, h) => { cartul(x, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "$ 1.590", 900, 400, w - 170); x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(40, 100, w - 80, 320, 40); x.fill(); x.fillStyle = "#0b1220"; x.fillText("$ 1.590", w / 2, 272); qr(x, 90, 490, 250); x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = F(800, 106); x.fillText("Está en", 410, 560); x.fillText("la página", 410, 690); });
const etqDorso = lienzo(525, 412, (x, w, h) => { x.fillStyle = "#ece7d2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 6; x.strokeRect(7, 7, w - 14, h - 14); x.fillStyle = "#16243d"; x.beginPath(); x.arc(w / 2, 22, 7.5, 0, 7); x.fill(); });
const ETQ = new THREE.Group(); scene.add(ETQ);
const etqGira = new THREE.Group(); ETQ.add(etqGira);
const etqF = new THREE.MeshStandardMaterial({ map: etqPriv, roughness: 0.9 }), etqD = new THREE.MeshStandardMaterial({ map: etqDorso, roughness: 0.9 }), etqC = mat(0xe6e0c8, 0.9);
const etqPl = mesh(new THREE.BoxGeometry(ETW, ETH, 0.006), [etqC, etqC, etqC, etqC, etqF, etqD], 0, -ETH / 2, 0); etqGira.add(etqPl);
const hilos = [0, 1].map(() => { const h = mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 1, 6), mat(0xd9c79a, 0.9)); scene.add(h); return h; });
const _y = V3(0, 1, 0);
const tirante = (h, a, b) => { const d = b.clone().sub(a), L = d.length(); h.visible = true; h.position.copy(a).addScaledVector(d, 0.5); h.scale.set(1, L, 1); h.quaternion.setFromUnitVectors(_y, d.normalize()); };
// la etiqueta colgada `baja` metros por debajo de la base de la luna, corrida `ade` hacia la cámara (dirección `dir`, unitaria en el piso)
function colgarEtq(baja, ade, dir, gira = 0, bal = 0) {
  LUNA.updateMatrixWorld(true); const b = LUNA.localToWorld(V3(0, 0.02, 0)); ETQ.visible = true; ETQ.position.copy(b).addScaledVector(dir, ade); ETQ.position.y -= baja; ETQ.rotation.set(0, Math.atan2(dir.x, dir.z), bal, "YXZ"); etqGira.rotation.y = gira; ETQ.updateMatrixWorld(true);
  const o = ETQ.localToWorld(V3(0, -0.018, 0.0)); [-1, 1].forEach((s, i) => tirante(hilos[i], LUNA.localToWorld(V3(0, 0.02, 0)).add(V3(dir.z * s * 0.085, 0, -dir.x * s * 0.085)).addScaledVector(dir, 0.03), o));
}
// ---- el vaso de agua de Paola ----
const VASO = new THREE.Group(); scene.add(VASO);
{ const v = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.034, 0.13, 26, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xdfeefa, roughness: 0.08, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })); v.position.y = 0.065; VASO.add(v); VASO.add(mesh(new THREE.CylinderGeometry(0.036, 0.033, 0.055, 26), new THREE.MeshStandardMaterial({ color: 0x9fc6e6, roughness: 0.15 }), 0, 0.03, 0)); const r = mesh(new THREE.TorusGeometry(0.042, 0.003, 8, 30), M.cr, 0, 0.13, 0); r.rotation.x = Math.PI / 2; VASO.add(r); }
// ---- la caja de Graciela (Q4): kraft con moño verde y su nombre ----
const CAJAG = crearRegalo(0.34, 0.3, 0.28, kraftM, cintaM, true, 1.7); scene.add(CAJAG);
{ const t = lienzo(440, 180, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Graciela", 900, 120, w - 24); x.fillText("Graciela", w / 2, h / 2 + 6); }); CAJAG.add(plano(0.27, 0.11, t, 0, 0.14, 0.145)); }
// ---- la tablet de pedidos (Q3) ----
const pantL = lienzo(800, 1120, () => {}), TAB_W = 0.25, TAB_H = 0.35;
const tabL = crearTablet(pantL, TAB_W, TAB_H, 0.3); scene.add(tabL);

// =====================================================================================================
// EL RINCÓN para los planos al oído (x = 100): dos paredes navy en penumbra y la cortina cerrada a un costado
// =====================================================================================================
const RIN = new THREE.Group(); RIN.position.x = RX; scene.add(RIN);
{
  const g = grilla(40, 20, (u, v) => { const x = lerp(-2.2, 2.2, u), y = lerp(0, 3.2, v), d = Math.hypot(x * 0.75, y - 1.35); return [x, y, -0.95, lerp(1.25, 0.42, suave(d / 1.5))]; }, 0x22365b); g.receiveShadow = true; RIN.add(g);
  // la tela vista de atrás, a la izquierda, con sus pliegues
  const t = grilla(90, 2, (u, v) => { const s = lerp(0, 5.5, u); return [-1.5 + u * 0.95, lerp(0.24, 3.2, v), -0.72 + 0.05 * Math.sin(s * Math.PI * 2), 0.62 + 0.2 * Math.sin(s * Math.PI * 2)]; }, 0x2c4268); RIN.add(t);
}

// =====================================================================================================
// EL LIVING DE GRACIELA (x = 60), de noche (de tienda-cambio)
// =====================================================================================================
const LIV = new THREE.Group(); LIV.position.x = LX; scene.add(LIV);
{
  const parq = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c9a774"; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#bf9c68" : "#d1b081"; x.fillRect(0, i * 64, w, 60); } x.strokeStyle = "rgba(90,60,30,0.25)"; x.lineWidth = 3; for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(((i % 2) * 64) + k * 128, i * 64); x.lineTo(((i % 2) * 64) + k * 128, i * 64 + 60); x.stroke(); } });
  parq.wrapS = parq.wrapT = THREE.RepeatWrapping; parq.repeat.set(4, 4);
  const piso = plano(7, 7, parq, 0, 0, 0.5); piso.rotation.x = -Math.PI / 2; LIV.add(piso);
  const G0 = new THREE.Group(); LIV.add(G0); const par = mat(0xcfd6dc, 0.92);
  G0.add(mesh(new THREE.PlaneGeometry(7, 3.4), par, 0, 1.7, -1.1)); G0.add(caja(7, 0.1, 0.02, M.cr, 0, 0.05, -1.09, 0.004));
  const lat = mesh(new THREE.PlaneGeometry(7, 3.4), par, -2.2, 1.7, 0.5); lat.rotation.y = Math.PI / 2; G0.add(lat);
  // la ventana: noche, con luces de otros edificios
  const noche = lienzo(440, 520, (x, w, h) => { x.fillStyle = "#0f1a30"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 300, 190, 220); x.fillRect(230, 220, 210, 300); semilla = 5; for (let i = 0; i < 26; i++) { const a = i % 2, X = a ? 250 + (i % 5) * 36 : 20 + (i % 4) * 42, Y = (a ? 250 : 330) + Math.floor(i / 5) * 46; if (az() > 0.35) { x.fillStyle = "#f2d48a"; x.fillRect(X, Y, 20, 26); } } x.fillStyle = "#efeee5"; x.beginPath(); x.arc(110, 110, 34, 0, 7); x.fill(); });
  LIV.add(plano(1.1, 1.3, noche, -1.3, 1.75, -1.09, true));
  for (const [w, h, x, y] of [[1.2, 0.06, -1.3, 2.42], [1.2, 0.06, -1.3, 1.08], [0.06, 1.4, -1.87, 1.75], [0.06, 1.4, -0.73, 1.75], [0.04, 1.3, -1.3, 1.75]]) G0.add(caja(w, h, 0.05, M.cr, x, y, -1.07, 0.01));
  const sm = mat(0x16243d, 0.85), sm2 = mat(0x1f3254, 0.85);
  G0.add(caja(1.9, 0.3, 0.85, sm, 0, 0.2, -0.55, 0.06)); for (const x of [-0.46, 0.46]) G0.add(caja(0.9, 0.16, 0.74, sm2, x, 0.42, -0.5, 0.07));
  G0.add(caja(1.9, 0.62, 0.22, sm, 0, 0.6, -0.9, 0.08)); for (const x of [-0.98, 0.98]) G0.add(caja(0.22, 0.6, 0.85, sm, x, 0.35, -0.55, 0.08));
  const mant = mat(0xefeee5, 0.95); G0.add(caja(0.3, 0.08, 0.86, mant, 1.0, 0.67, -0.5, 0.035)); G0.add(caja(0.28, 0.4, 0.04, mant, 1.1, 0.48, -0.1, 0.02));
  // el velador prendido, a la derecha
  G0.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.25, 12), M.navy, 1.42, 0.62, -0.7)); G0.add(mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.03, 30), M.navy, 1.42, 0.015, -0.7));
  const pant = mesh(new THREE.CylinderGeometry(0.15, 0.23, 0.3, 34, 1, true), new THREE.MeshBasicMaterial({ color: 0xffedc4, side: THREE.DoubleSide }), 1.42, 1.38, -0.7); pant.castShadow = false; LIV.add(pant);
  sombras(G0); fusionar(G0);
}
// ---------- luces ----------
const cieloDep = new THREE.HemisphereLight(0xf8f8f2, 0xb5ae9e, 3.1), tubos = new THREE.DirectionalLight(0xfffaf0, 2.1), relleno = new THREE.DirectionalLight(0xf0f3fa, 0.7);
tubos.position.set(1.8, 6.2, 5.6); tubos.target.position.set(-0.6, 0.6, 0); tubos.castShadow = true; tubos.shadow.mapSize.set(2048, 2048); tubos.shadow.radius = 4; Object.assign(tubos.shadow.camera, { left: -4.5, right: 4, top: 4, bottom: -4, near: 0.5, far: 16 }); tubos.shadow.bias = -0.0008; tubos.shadow.normalBias = 0.012;
relleno.position.set(-1, 2.5, 6); relleno.target.position.set(0, 1, 0); scene.add(cieloDep, tubos, tubos.target, relleno, relleno.target);
const LUCES_L = [cieloDep, tubos, relleno];
const cieloR = new THREE.HemisphereLight(0xa9bde6, 0x4a5a7c, 1.15), frenteR = new THREE.DirectionalLight(0xc4d2f2, 0.95), calida = new THREE.SpotLight(0xffd49a, 9, 4, 0.9, 0.7, 1.4), contraR = new THREE.DirectionalLight(0x9fc0ff, 1.2);
frenteR.position.set(RX + 0.6, 2.4, 5); frenteR.target.position.set(RX, 1.3, 0); calida.position.set(RX, 0.55, 1.15); calida.target.position.set(RX, 1.5, 0); contraR.position.set(RX - 2.5, 3.2, -2.5); contraR.target.position.set(RX, 1.3, 0); scene.add(cieloR, frenteR, frenteR.target, calida, calida.target, contraR, contraR.target);
const LUCES_R = [cieloR, frenteR, calida, contraR];
const cieloLiv = new THREE.HemisphereLight(0xfbf3e2, 0x9a9486, 2.9), solLiv = new THREE.DirectionalLight(0xffe8c4, 1.9); solLiv.position.set(LX + 2.6, 3.4, 2.5); solLiv.target.position.set(LX - 0.3, 0.6, -0.5); solLiv.castShadow = true; solLiv.shadow.mapSize.set(1024, 1024); Object.assign(solLiv.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 12 }); solLiv.shadow.bias = -0.0008; solLiv.shadow.normalBias = 0.012; scene.add(cieloLiv, solLiv, solLiv.target);
const LUCES_V = [cieloLiv, solLiv];
