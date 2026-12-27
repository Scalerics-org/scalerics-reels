
// =====================================================================================================
// EL GARABATO: un solo dibujo (caja 1000 x 400). Acostado es un pescado; girado 90° a la derecha, un pulpo. Se dibuja por largo.
// =====================================================================================================
const GAR = (() => {
  const B = [[640, 150], [520, 20, 300, 0, 170, 90], [70, 160, 70, 250, 180, 310], [320, 385, 520, 350, 640, 215], [700, 150, 760, 90, 850, 60], [800, 110, 770, 130, 740, 160], [800, 140, 860, 130, 910, 140], [850, 165, 800, 180, 750, 190], [810, 200, 870, 215, 915, 245], [850, 240, 790, 230, 735, 215], [780, 250, 820, 285, 845, 330], [770, 300, 690, 240, 640, 150]];
  const P = [[B[0][0], B[0][1], 0]]; let [px, py] = B[0], L = 0;
  for (const [a, b, c, d, e, f] of B.slice(1)) { const N = 28; let [qx, qy] = [px, py]; for (let i = 1; i <= N; i++) { const u = i / N, v = 1 - u, X = v * v * v * px + 3 * v * v * u * a + 3 * v * u * u * c + u * u * u * e, Y = v * v * v * py + 3 * v * v * u * b + 3 * v * u * u * d + u * u * u * f; L += Math.hypot(X - qx, Y - qy); P.push([X, Y, L]); qx = X; qy = Y; } px = e; py = f; }
  return { P, L };
})();
const OJO = [222, 167];
const U_OJO = 0.93;                                 // hasta acá el trazo; después, el golpe del ojo
function puntaGar(u) {   // dónde está la punta de la birome (caja 1000 x 400, centrada en 0,0)
  if (u >= U_OJO) { const k = eio(sg(u, U_OJO, 0.98)), f = GAR.P[GAR.P.length - 1]; return [lerp(f[0], OJO[0], k) - 500, lerp(f[1], OJO[1], k) - 195, Math.sin(k * Math.PI)]; }
  const l = (u / U_OJO) * GAR.L; let i = GAR.P.findIndex((p) => p[2] >= l); if (i < 1) i = 1; const a = GAR.P[i - 1], b = GAR.P[i], k = cl((l - a[2]) / (b[2] - a[2] || 1)); return [lerp(a[0], b[0], k) - 500, lerp(a[1], b[1], k) - 195, 0];
}
function garabato(x, cx, cy, s, u = 1, color = "#1b3f8f", lw = 15) {
  if (u <= 0) return; x.save(); x.translate(cx, cy); x.scale(s, s); x.translate(-500, -195); x.strokeStyle = x.fillStyle = color; x.lineWidth = lw; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(GAR.P[0][0], GAR.P[0][1]); const l = Math.min(1, u / U_OJO) * GAR.L; for (const p of GAR.P) { if (p[2] > l) break; x.lineTo(p[0], p[1]); } x.stroke();
  if (u >= 0.98) { x.beginPath(); x.arc(OJO[0], OJO[1], 19, 0, 7); x.fill(); } x.restore();
}
// ---- LOS PAPELES (1200 x 1300): remito y vacaciones, con la firma en el MISMO lugar y del mismo tamaño ----
const PW = 1200, PH = 1300, F_Y = 905, F_S = 1.06;
const REMITOS = { rem: ["Súper Héctor", "24 cajas", "$ 28.800"], remG: ["Rotisería Graciela", "10 cajas", "$ 12.000"], remM: ["Cafetería Marta", "6 cajas", "$ 7.200"] };
function papel(x, tipo, u) {
  x.fillStyle = "#fdfcf6"; x.fillRect(0, 0, PW, PH); x.strokeStyle = "#c9c6b8"; x.lineWidth = 6; x.strokeRect(3, 3, PW - 6, PH - 6);
  const vac = tipo === "vac"; x.fillStyle = vac ? "#3fa60a" : "#16243d"; x.fillRect(0, 0, PW, 176); x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 118); x.fillText(vac ? "VACACIONES" : "REMITO", 60, 94);
  x.fillStyle = "#0b1220"; ajustar(x, vac ? "Nico" : REMITOS[tipo][0], 900, 118, PW - 120); x.fillText(vac ? "Nico" : REMITOS[tipo][0], 60, 288); x.font = F(900, 112);
  if (vac) x.fillText("30 días", 60, 436); else { x.fillText(REMITOS[tipo][1], 60, 436); x.textAlign = "right"; x.fillText(REMITOS[tipo][2], PW - 60, 436); }
  x.textAlign = "left"; x.fillStyle = "#c9c6b8"; x.fillRect(60, 520, PW - 120, 6); x.fillStyle = "#3b4759"; x.font = F(800, 84); x.fillText(vac ? "Autorizado:" : "Recibí conforme:", 60, 604);
  x.fillStyle = "#8d96a5"; x.fillRect(60, 1180, PW - 120, 7);
  garabato(x, PW / 2, F_Y, F_S, u);
}
const papelT = (tipo, u) => { const t = lienzo(PW, PH, (x) => papel(x, tipo, u)); t.userData.tipo = tipo; t.userData.u = u; return t; };
function firmar(tex, u) { u = Math.round(u * 60) / 60; if (tex.userData.u === u) return; tex.userData.u = u; papel(tex.userData.x, tex.userData.tipo, u); tex.needsUpdate = true; }
// una hoja (origen en el centro, cara hacia +z): W de ancho
function crearHoja(tex, W = 1) { const H = (W * PH) / PW, g = new THREE.Group(); const p = plano(W, H, tex, 0, 0, 0.0015 * W, true); p.receiveShadow = false; g.add(p); const b = cajaS(W, H, 0.002 * W, M.blanco, 0, 0, 0); b.receiveShadow = false; g.add(b); scene.add(g); return g; }
const remT = papelT("rem", 1), vacT = papelT("vac", 0), FAJO_T = ["remG", "remM", "rem"].map((k) => papelT(k, 0));
// ================= LA MESA DE LOS CENITALES (x = 50): la tapa de las cajas de Héctor, vista de arriba. Arriba de la pantalla = -z =================
const MX = 50, MESA = new THREE.Group(); MESA.position.x = MX; scene.add(MESA);
const kraftTopT = lienzo(1024, 1024, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#bb945a"; for (let i = 0; i < 26; i++) x.fillRect(0, i * 40 + 12, w, 3); x.fillStyle = "#dcbf8c"; x.fillRect(w / 2 - 70, 0, 140, h); x.strokeStyle = "#7d5f33"; x.lineWidth = 12; x.strokeRect(0, 0, w, h); });
{ const m = new THREE.MeshStandardMaterial({ map: kraftTopT, roughness: 0.9 }); for (let i = -1; i <= 1; i++) for (let j = -2; j <= 2; j++) { const p = mesh(new THREE.PlaneGeometry(0.985, 0.985), m, i * 1.0, -0.004, j * 1.0); p.rotation.x = -Math.PI / 2; p.castShadow = false; MESA.add(p); } const f = mesh(new THREE.PlaneGeometry(6, 8), mat(0x6e5530, 0.9), 0, -0.02, 0); f.rotation.x = -Math.PI / 2; MESA.add(f); }
const mesaCremaT = lienzo(64, 64, (x) => { x.fillStyle = "#e4e1d2"; x.fillRect(0, 0, 64, 64); });
const TAPA_MESA = mesh(new THREE.PlaneGeometry(6, 8), new THREE.MeshStandardMaterial({ map: mesaCremaT, roughness: 0.9 }), MX, 0.0005, 0); TAPA_MESA.rotation.x = -Math.PI / 2; scene.add(TAPA_MESA);
const H_REM = crearHoja(remT), H_VAC = crearHoja(vacT), FAJO = FAJO_T.map((t) => crearHoja(t));
// acostada en la mesa: x, z del centro, alto, giro (rad, + = a la derecha visto de arriba)
function acostar(g, x, z, y, giro = 0) { g.visible = true; g.rotation.set(-Math.PI / 2, 0, -giro); g.position.set(MX + x, y, z); }
const firmaZ = (F_Y - PH / 2) / PW;                   // la firma respecto del centro de la hoja (W = 1)
// ---- la carpeta ENTREGADOS: base, los remitos adentro, la tapa que se cierra (bisagra a la izquierda) ----
const CARP = new THREE.Group(), CARP_TAPA = new THREE.Group(); scene.add(CARP);
const entT = lienzo(1000, 1080, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#5ce611"; x.lineWidth = 18; x.strokeRect(34, 34, w - 68, h - 68); x.fillStyle = "#efeee5"; rr(x, 70, 330, w - 140, 300, 34); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ENTREGADOS", 900, 150, w - 190); x.fillText("ENTREGADOS", w / 2, 488); });
{
  const W = 1.06, H = 1.145; CARP.add(cajaS(W, H, 0.012, M.navy2, 0, 0, -0.012)); CARP_TAPA.position.set(-W / 2, 0, 0.034); CARP.add(CARP_TAPA);
  CARP_TAPA.add(cajaS(W, H, 0.012, M.navy2, W / 2, 0, 0)); CARP_TAPA.add(plano(W * 0.985, H * 0.985, entT, W / 2, 0, 0.0075, true)); { const d = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.985, H * 0.985), M.navy3); d.position.set(W / 2, 0, -0.0072); d.rotation.y = Math.PI; CARP_TAPA.add(d); } sombras(CARP);
}
// la misma, chica, en la mano del Ruso
const CARP_R = new THREE.Group(); scene.add(CARP_R); { CARP_R.add(caja(0.42, 0.45, 0.03, M.navy2, 0, 0, 0, 0.01)); for (let i = 0; i < 3; i++) CARP_R.add(cajaS(0.38, 0.43, 0.004, M.blanco, 0.012 + 0.006 * i, 0.016, -0.018 - 0.005 * i)); CARP_R.add(plano(0.405, 0.4374, entT, 0, 0, 0.0165, true)); sombras(CARP_R); }
// ---- la birome (la punta en el origen, el cuerpo hacia +y) ----
function crearBirome() { const g = new THREE.Group(), v = mat(0x5ce611, 0.35), n = mat(C.navy, 0.35); g.add(mesh(new THREE.ConeGeometry(0.014, 0.05, 16).rotateX(Math.PI), mat(0xb4b2a3, 0.3, { metalness: 0.4 }), 0, 0.025, 0)); g.add(mesh(new THREE.CylinderGeometry(0.0165, 0.0165, 0.34, 18), v, 0, 0.22, 0)); g.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.07, 18), n, 0, 0.42, 0)); g.add(caja(0.01, 0.13, 0.012, n, 0, 0.385, 0.022, 0.003)); return sombras(g); }
// ---- la mano que firma, vista de arriba: origen = la punta de la birome; el antebrazo sale hacia abajo a la derecha (+x, +z) ----
function crearManoFirma(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.82).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), mg = mat(manga, 0.7);
  const b = crearBirome(); b.rotation.set(0.42, 0, -0.62, "YXZ"); g.add(b); const e = (w, h, d, x, y, z, ry = 0) => { const o = mesh(new THREE.SphereGeometry(1, 24, 18), m, x, y, z); o.scale.set(w, h, d); o.rotation.y = ry; g.add(o); return o; };
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); return o; };
  e(0.1, 0.055, 0.115, 0.215, 0.07, 0.215, 0.75);                                                        // el dorso
  cap(0.031, V3(0.155, 0.1, 0.13), V3(0.088, 0.115, 0.045)); cap(0.028, V3(0.088, 0.115, 0.045), V3(0.06, 0.075, 0.02));   // índice, apoyado en la birome
  cap(0.032, V3(0.13, 0.07, 0.225), V3(0.075, 0.075, 0.135)); cap(0.029, V3(0.075, 0.075, 0.135), V3(0.05, 0.07, 0.07));   // pulgar
  cap(0.03, V3(0.19, 0.06, 0.12), V3(0.13, 0.04, 0.05)); cap(0.029, V3(0.23, 0.05, 0.13), V3(0.185, 0.032, 0.06)); cap(0.027, V3(0.268, 0.045, 0.155), V3(0.235, 0.03, 0.09));   // los otros tres
  { const o = mesh(new THREE.SphereGeometry(1, 14, 10), un, 0.064, 0.101, 0.017); o.scale.set(0.014, 0.008, 0.018); o.rotation.y = 0.7; g.add(o); }
  cap(0.068, V3(0.3, 0.07, 0.31), V3(0.36, 0.075, 0.38)); cap(0.105, V3(0.41, 0.075, 0.44), V3(1.25, 0.12, 1.42), mg); { const t = mesh(new THREE.TorusGeometry(0.09, 0.026, 12, 30), mg, 0.385, 0.075, 0.41); t.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(0.64, 0.04, 0.76).normalize()); g.add(t); }
  scene.add(g); return sombras(g);
}
// la mano que empuja un papel desde abajo (la de Nico): palma sobre la hoja, dedos hacia arriba de la pantalla; origen en la yema del medio
function crearManoEmpuja(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), mg = mat(manga ?? piel, 0.6);
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  { const o = mesh(new THREE.SphereGeometry(1, 24, 18), m, 0, 0.055, 0.25); o.scale.set(0.115, 0.05, 0.125); g.add(o); }
  [[-0.078, 0.03], [-0.026, 0], [0.026, 0.008], [0.076, 0.045]].forEach(([x, z]) => { cap(0.027, V3(x * 0.95, 0.055, 0.2), V3(x * 1.1, 0.032, z + 0.03)); const o = mesh(new THREE.SphereGeometry(1, 14, 10), un, x * 1.1, 0.056, z + 0.022); o.scale.set(0.015, 0.006, 0.02); g.add(o); });
  cap(0.03, V3(-0.09, 0.05, 0.27), V3(-0.165, 0.035, 0.16)); cap(0.072, V3(0, 0.06, 0.34), V3(0.03, 0.08, 1.4)); if (manga) cap(0.1, V3(0.01, 0.07, 0.52), V3(0.04, 0.1, 1.6), mg);
  scene.add(g); return sombras(g);
}
const MANO_R = crearManoFirma(ELENCO.ruben.piel, MARCA.navy3), MANO_N = crearManoEmpuja(ELENCO.empleado.piel, null), MANO_RU = crearManoEmpuja(ELENCO.ruso.piel, null);
// =====================================================================================================
// EL PALLET DE HÉCTOR: 24 cajas iguales (4 capas de 6), film y el cartón, que está dado vuelta arriba (abajo del mate) y cae de frente en P5
// =====================================================================================================
const PAL = { x: 0, z: -1.7, W: 1.14, D: 0.8, y: 0.93 };
const cajaKT = lienzo(512, 280, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#dcbf8c"; x.fillRect(w / 2 - 34, 0, 68, h); x.strokeStyle = "#94703c"; x.lineWidth = 10; x.strokeRect(2, 2, w - 4, h - 4); x.strokeStyle = "#7d5f33"; x.lineWidth = 7; for (const cx of [70, 120]) { x.beginPath(); x.moveTo(cx, 220); x.lineTo(cx, 160); x.moveTo(cx - 16, 178); x.lineTo(cx, 158); x.lineTo(cx + 16, 178); x.stroke(); } });
const filmT = lienzo(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.10)"; x.fillRect(0, 0, w, h); semilla = 77; for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(255,255,255,${0.12 + 0.3 * az()})`; x.lineWidth = 2 + 6 * az(); const y = az() * h, k = (az() - 0.5) * 90; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y + k, w * 0.7, y - k, w, y + k * 0.6); x.stroke(); } });
const PALLET = new THREE.Group(); scene.add(PALLET);
{
  const g = new THREE.Group(); PALLET.add(g); const p = crearPallet(); p.scale.set(0.97, 1, 0.88); g.add(p); const k = mat(C.kraft, 0.85), f = new THREE.MeshStandardMaterial({ map: cajaKT, roughness: 0.85 }), geo = rbox(0.374, 0.189, 0.394, 0.012, 2);
  for (let n = 0; n < 4; n++) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(mesh(geo, [k, k, k, k, f, f], (i - 1) * 0.38, 0.15 + 0.097 + n * 0.194, (j - 0.5) * 0.4));
  sombras(g); const film = new THREE.Mesh(new THREE.BoxGeometry(PAL.W + 0.014, 0.75, PAL.D + 0.014), [0, 1, 2, 3, 4, 5].map((i) => new THREE.MeshBasicMaterial({ map: filmT, transparent: true, depthWrite: false, opacity: i === 2 || i === 3 ? 0 : 0.8 }))); film.position.y = 0.53; film.renderOrder = 3; PALLET.add(film);
}
const cartonT = lienzo(1200, 640, (x, w, h) => { x.fillStyle = "#f3ecd9"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 22; x.strokeRect(20, 20, w - 40, h - 40); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SÚPER HÉCTOR", 900, 170, w - 110); x.fillText("SÚPER HÉCTOR", w / 2, 230); x.font = F(900, 170); x.fillStyle = "#16243d"; x.fillText("24 cajas", w / 2, 450); });
const CARTON = new THREE.Group(); PALLET.add(CARTON); { const W = 0.86, H = 0.459; CARTON.position.set(-0.125, PAL.y + 0.012, PAL.D / 2 + 0.022); CARTON.add(caja(W, H, 0.012, mat(0xb8935a, 0.9), 0, -H / 2, 0, 0.004)); CARTON.add(plano(W * 0.98, H * 0.98, cartonT, 0, -H / 2, 0.0065, true)); sombras(CARTON); }
const ponerCarton = (u) => { const b = u <= 0 ? 0 : u < 0.62 ? Math.pow(u / 0.62, 1.7) : 1; let a = lerp(Math.PI / 2 + 0.015, Math.PI * 2, b); if (u >= 0.62 && u < 1) a -= Math.abs(Math.sin(((u - 0.62) / 0.38) * Math.PI * 2)) * 0.22 * (1 - (u - 0.62) / 0.38); CARTON.rotation.x = a; };
// ---- la mesa de trabajo de la parte 2, en el mismo lugar ----
const BANCO = new THREE.Group(); scene.add(BANCO); { BANCO.add(caja(1.3, 0.06, 0.84, mat(0xe4e1d2, 0.7), 0, PAL.y - 0.03, 0, 0.015)); BANCO.add(caja(1.32, 0.03, 0.02, M.g, 0, PAL.y - 0.075, 0.42, 0.005)); BANCO.add(caja(1.2, 0.05, 0.7, M.navy3, 0, 0.3, 0, 0.01)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) BANCO.add(caja(0.08, PAL.y - 0.06, 0.08, M.navy2, sx * 0.58, (PAL.y - 0.06) / 2, sz * 0.35, 0.01)); BANCO.add(caja(0.42, 0.26, 0.36, M.kraft, -0.3, 0.46, 0, 0.012)); BANCO.add(caja(0.34, 0.2, 0.34, M.navy3, 0.28, 0.43, 0, 0.02)); BANCO.add(caja(1.2, 0.05, 0.05, M.navy2, 0, 0.62, 0.35, 0.01)); sombras(BANCO); BANCO.position.set(PAL.x, 0, PAL.z); }
// ---- celulares: el de la mesa (en llamada), el de la oreja de Rubén, el del Ruso, el de Héctor ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const llamT = lienzo(440, 930, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 250, 120, 0, 7); x.fill(); x.fillStyle = "#1f3254"; x.font = F(900, 140); x.fillText("H", w / 2, 258); x.fillStyle = "#efeee5"; x.font = F(900, 92); x.fillText("Súper", w / 2, 450); x.fillText("Héctor", w / 2, 548); x.fillStyle = "#5ce611"; x.font = F(800, 62); x.fillText("En altavoz", w / 2, 650); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 798, 78, 0, 7); x.fill(); x.fillStyle = "#efeee5"; rr(x, w / 2 - 44, 782, 88, 32, 14); });
const CEL_M = crearCel(llamT, C.navy), CEL_O = crearCel(null, C.navy), CEL_RU = crearCel(lienzo(220, 465, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#ffffff"; rr(x, 14, 110, w - 28, 150, 22); x.fillStyle = "#e9a23b"; rr(x, 30, 200, w - 60, 44, 20); x.fillStyle = "#16243d"; rr(x, 30, 128, 130, 26, 10); x.fillStyle = "#d9d7c9"; rr(x, 14, 280, w - 28, 74, 18); rr(x, 14, 368, w - 28, 74, 18); }), C.g);
const CEL_H = crearCel(lienzo(220, 465, () => {}), C.navy);
const mate = crearMate(); mate.scale.setScalar(1.25); scene.add(mate); mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
// ---- la transpaleta que lleva el pallet (Q1z, P6) ----
const ZORRA = new THREE.Group(); scene.add(ZORRA); { const v = mat(C.g, 0.5); for (const s of [-1, 1]) ZORRA.add(caja(0.16, 0.05, 1.0, v, s * 0.27, 0.075, 0, 0.01)); ZORRA.add(caja(0.62, 0.3, 0.16, v, 0, 0.2, 0.56, 0.03)); ZORRA.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 18).rotateZ(Math.PI / 2), M.goma, 0, 0.09, 0.62)); const p = caja(0.05, 0.95, 0.05, M.navy, 0, 0.72, 0.74, 0.015); p.rotation.x = 0.3; ZORRA.add(p); ZORRA.add(caja(0.42, 0.05, 0.05, M.navy, 0, 1.17, 0.88, 0.02)); sombras(ZORRA); }
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
