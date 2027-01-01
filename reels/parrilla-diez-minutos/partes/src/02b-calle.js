// =====================================================================================================
// LA CALLE (x = 60): el frente de Parrilla Raúl, de noche. Crema con zócalo navy, alero a rayas verde y crema, puerta navy de dos hojas
// (se abren hacia adentro) y las dos vidrieras en luz cálida con las mesas llenas. Todo lo de la calle lleva el sufijo C.
// =====================================================================================================
const XC = 60, UMB = 0.16;      // UMB: el escalón de la puerta
const CALLE = new THREE.Group(); CALLE.position.set(XC, 0, 0); scene.add(CALLE);
const VA = 0.76;                // medio vano de la puerta
const PUERTAS_C = [], LETRERO = new THREE.Group(); LETRERO.position.x = XC; scene.add(LETRERO);
{
  const add = (o) => { CALLE.add(o); return o; };
  const plano2 = (w, h, m, x, y, z, ry = 0, rx = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z); p.rotation.set(rx, ry, 0); p.castShadow = false; return add(p); };
  const B = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
  const veredaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#7d8290"; x.fillRect(0, 0, w, h); x.fillStyle = "#868b99"; x.fillRect(0, 0, w / 2, h / 2); x.fillRect(w / 2, h / 2, w / 2, h / 2); x.fillStyle = "#666b7a"; for (const k of [0, 128]) { x.fillRect(0, k, w, 7); x.fillRect(k, 0, 7, h); } });
  veredaT.wrapS = veredaT.wrapT = THREE.RepeatWrapping; veredaT.repeat.set(20, 4.2);
  plano2(20, 4.2, new THREE.MeshStandardMaterial({ map: veredaT, roughness: 0.95 }), -3, 0, 2.1, 0, -Math.PI / 2);
  plano2(20, 6, mat(0x262b38, 0.95), -3, -0.1, 7.2, 0, -Math.PI / 2); add(caja(20, 0.12, 0.16, mat(0xa9acb6, 0.8), -3, -0.05, 4.24, 0.01));
  // la fachada
  const facM = mat(0xefeee5, 0.9), zoc = mat(0x1f3254, 0.7), marcoM = mat(0x16243d, 0.55), AL = 4.1;
  for (const s of [-1, 1]) add(caja(3.6, AL, 0.2, facM, s * (VA + 1.8), AL / 2, -0.1, 0.01)); add(caja(2 * VA, AL - 2.52, 0.2, facM, 0, (AL + 2.52) / 2, -0.1, 0.01));
  for (const s of [-1, 1]) { add(caja(3.6, 0.56, 0.06, zoc, s * (VA + 1.8), 0.28, 0.02, 0.01)); add(caja(3.6, 0.04, 0.08, mat(C.gd, 0.6), s * (VA + 1.8), 0.57, 0.02, 0.008)); }
  add(caja(9, 0.16, 0.34, mat(0x1f3254, 0.7), 0, AL, -0.06, 0.02)); plano2(26, 9, B(0x0b1220), 0, 4.5, -6);
  for (const s of [-1, 1]) add(caja(0.1, 2.5, 0.26, marcoM, s * (VA + 0.03), 1.25, -0.1, 0.01)); add(caja(2 * VA + 0.16, 0.1, 0.26, marcoM, 0, 2.5, -0.1, 0.01));
  add(caja(2 * VA + 0.3, UMB, 0.62, mat(0xb9b6aa, 0.85), 0, UMB / 2, 0.16, 0.015)); add(caja(2 * VA + 0.32, 0.03, 0.05, mat(C.gd, 0.6), 0, UMB - 0.01, 0.46, 0.008));   // el escalón
  // adentro, por la puerta: el salón lleno en luz cálida
  const gente = (x, cx, by, k, c, p, pelo) => { x.fillStyle = c; x.beginPath(); x.roundRect(cx - 34 * k, by - 92 * k, 68 * k, 96 * k, 26 * k); x.fill(); x.fillStyle = p; x.beginPath(); x.arc(cx, by - 128 * k, 41 * k, 0, 7); x.fill(); x.fillStyle = pelo; x.beginPath(); x.arc(cx, by - 138 * k, 42 * k, Math.PI, 0); x.fill(); };
  const salonT = (w, h, sem, filas) => lienzo(w, h, (x) => {
    x.fillStyle = "#f2c477"; x.fillRect(0, 0, w, h); x.fillStyle = "#e0a957"; x.fillRect(0, h * 0.52, w, h * 0.48); x.fillStyle = "#3fa60a"; x.fillRect(0, h * 0.5, w, h * 0.022);
    for (let i = 0; i < w / 190; i++) { const cx = 95 + i * 190; x.strokeStyle = "#7a5638"; x.lineWidth = 5; x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, h * 0.11); x.stroke(); x.fillStyle = "#fff3cf"; x.beginPath(); x.arc(cx, h * 0.15, h * 0.045, 0, 7); x.fill(); x.fillStyle = "#2f6a14"; x.beginPath(); x.moveTo(cx - 44, h * 0.15); x.lineTo(cx + 44, h * 0.15); x.lineTo(cx + 14, h * 0.095); x.lineTo(cx - 14, h * 0.095); x.fill(); }
    const R = ["#b0623c", "#6f8f4c", "#8c6a9c", "#486a94", "#c98a3c", "#a04a44"], P = ["#e0a06c", "#c98452", "#a8683c"], H = ["#4a2c1a", "#2e1d14", "#8a6a4a", "#6a3a20"];
    filas.forEach(([fy, k, n, d]) => { for (let i = 0; i < n; i++) { const cx = d + i * (w / n), q = sem + i * 3 + Math.round(fy * 10); gente(x, cx - 48 * k, h * fy, k, R[q % 6], P[q % 3], H[q % 4]); gente(x, cx + 52 * k, h * fy, k, R[(q + 2) % 6], P[(q + 1) % 3], H[(q + 1) % 4]); x.fillStyle = "#fbf3dc"; x.fillRect(cx - 86 * k, h * fy - 34 * k, 176 * k, 40 * k); x.fillStyle = "#e6d6ae"; x.fillRect(cx - 86 * k, h * fy + 4 * k, 176 * k, 60 * k); x.fillStyle = "#3a5a2a"; x.fillRect(cx - 4 * k, h * fy - 74 * k, 12 * k, 40 * k); } });
  });
  plano2(4.4, 3.2, new THREE.MeshBasicMaterial({ map: salonT(900, 640, 1, [[0.68, 0.8, 4, 110], [0.92, 1.15, 3, 150]]), toneMapped: false, color: 0xe2dccc }), 0, 1.75, -2.9); plano2(4.4, 2.8, mat(0xa8834c, 0.9), 0, UMB + 0.001, -1.5, 0, -Math.PI / 2);
  for (const s of [-1, 1]) plano2(2.8, 3.2, B(0xc98f48), s * 1.5, 1.6, -1.5, -s * Math.PI / 2);
  for (const s of [1, -1]) {   // las vidrieras
    plano2(2.3, 1.55, new THREE.MeshBasicMaterial({ map: salonT(900, 610, s > 0 ? 4 : 9, [[0.66, 0.75, 4, 120], [0.93, 1.2, 3, 160]]), toneMapped: false, color: 0xf0eadc }), s * 2.18, 1.52, 0.012);
    for (const [w, h, x, y] of [[2.42, 0.09, 2.18, 2.33], [2.42, 0.09, 2.18, 0.72], [0.09, 1.7, 1.0, 1.52], [0.09, 1.7, 3.36, 1.52], [0.05, 1.6, 2.18, 1.52]]) add(caja(w, h, 0.1, marcoM, s * x, y, 0.03, 0.01));
  }
  // el letrero
  const cmT = lienzo(1600, 290, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, "PARRILLA RAÚL", 900, 220, w - 120); x.fillText("PARRILLA RAÚL", w / 2, h * 0.47); x.fillStyle = "#5ce611"; x.fillRect(70, h - 46, w - 140, 16); });
  LETRERO.add(caja(2.5, 0.5, 0.1, M.navy, 0, 3.34, 0.05, 0.02)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.43, 0.44), new THREE.MeshBasicMaterial({ map: cmT, toneMapped: false })); p.position.set(0, 3.34, 0.105); LETRERO.add(p); }
  // el alero a rayas (verde apagado por la noche)
  { const n = 16, W = 4.6, g = new THREE.Group(); g.position.set(0, 2.98, 0.02); g.rotation.x = 0.42; CALLE.add(g); const v = mat(0x3f9412, 0.8), c = mat(0xdedbcb, 0.8);
    for (let i = 0; i < n; i++) { const x = -W / 2 + (i + 0.5) * (W / n), m = i % 2 ? c : v; g.add(caja(W / n, 0.03, 0.85, m, x, 0, 0.42, 0.004)); const f = mesh(new THREE.CylinderGeometry(W / n / 2, W / n / 2, 0.03, 20, 1, false, -Math.PI / 2, Math.PI), m, x, -0.07, 0.85); f.rotation.set(Math.PI / 2 - 0.42, 0, 0); g.add(f); g.add(caja(W / n, 0.1, 0.03, m, x, -0.03, 0.85, 0.004)); } }
  // las macetas
  const maceta = (x, z, k = 1) => { const m = add(cil(0.19 * k, 0.14 * k, 0.36 * k, mat(0x2c4268, 0.7), 20)); m.position.set(x, 0.18 * k, z); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = 0.1 * k; const h = add(mesh(new THREE.SphereGeometry(1, 10, 8), i % 2 ? mat(0x3f7a2c, 0.85) : mat(0x2f6a1c, 0.85), x + Math.cos(a) * r, (0.5 + 0.06 * (i % 3)) * k, z + Math.sin(a) * r)); h.scale.set(0.08 * k, 0.21 * k, 0.055 * k); h.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * -0.5); } };
  maceta(-1.3, 0.36, 1.1); maceta(1.3, 0.36, 1.1); maceta(3.3, 0.36, 1.1);
  // la cuadra hacia la izquierda: el frente de al lado, cerrado y a oscuras; ahí está el banco
  const fx0 = -11.5, fx1 = -4.4, fc = (fx0 + fx1) / 2; add(caja(fx1 - fx0, 4.6, 0.3, mat(0x5f7898, 0.9), fc, 2.3, -0.14, 0.01)); add(caja(fx1 - fx0, 0.5, 0.08, mat(0x2c4268, 0.8), fc, 0.25, 0.03, 0.01)); add(caja(fx1 - fx0, 0.14, 0.42, mat(0xc9c6b6, 0.8), fc, 3.5, 0.0, 0.02));
  for (const x of [-9.0, -5.5]) { add(caja(1.3, 1.5, 0.06, mat(0xd9d7c9, 0.8), x, 1.95, 0.03, 0.02)); add(caja(1.1, 1.3, 0.05, mat(0x1f3254, 0.5), x, 1.95, 0.05, 0.01)); add(caja(0.05, 1.3, 0.04, mat(0xd9d7c9, 0.8), x, 1.95, 0.08, 0.01)); add(caja(1.1, 0.05, 0.04, mat(0xd9d7c9, 0.8), x, 1.95, 0.08, 0.01)); add(caja(1.5, 0.1, 0.22, mat(0xc9c6b6, 0.8), x, 1.15, 0.08, 0.02)); }
  sombras(CALLE); CALLE.traverse((o) => { if (o.isMesh && o.material.isMeshBasicMaterial) o.castShadow = false; });
}
fusionar(CALLE);
// las dos hojas: marco navy, vidrio y el barral verde. PUERTAS_C[0] = izquierda (bisagra en -x), [1] = derecha. rotation.y > 0 abre la izquierda hacia adentro
for (const s of [-1, 1]) {
  const p = new THREE.Group(); p.position.set(XC + s * (VA - 0.02), UMB, -0.12); scene.add(p); const w = VA - 0.03, h = 2.28, nm = mat(0x1f3254, 0.5), q = new THREE.Group(); q.position.x = -s * w / 2; p.add(q);
  for (const [a, b, x, y] of [[w, 0.1, 0, h - 0.05], [w, 0.34, 0, 0.17], [0.09, h, -w / 2 + 0.045, h / 2], [0.09, h, w / 2 - 0.045, h / 2], [w, 0.07, 0, 1.02]]) q.add(caja(a, b, 0.055, nm, x, y, 0, 0.01));
  const v = mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), new THREE.MeshBasicMaterial({ color: 0xffe2ac, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false }), 0, h / 2, 0); v.castShadow = false; q.add(v);
  q.add(caja(0.045, 0.42, 0.06, M.g, -s * (w / 2 - 0.1), 1.12, 0.05, 0.015)); q.traverse((o) => { if (o.isMesh) o.receiveShadow = true; }); PUERTAS_C.push(p);
}
const abrirHoja = (i, u) => { PUERTAS_C[i].rotation.y = (i ? -1 : 1) * 1.38 * u; };
// ---- el caballete del código (solo parte 2): un dibujo que no lleva a ningún lado ----
const codigo = (x, X, Y, S) => { const n = 9, c = S / n; semilla = 77; x.fillStyle = "#0b1220";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (az() < 0.42) continue; const k = az(); x.beginPath(); if (k < 0.5) x.arc(X + (i + 0.5) * c, Y + (j + 0.5) * c, c * 0.4, 0, 7); else x.roundRect(X + (i + 0.1) * c, Y + (j + 0.1) * c, c * 0.8, c * 0.8, c * 0.2); x.fill(); }
  x.fillStyle = "#ffffff"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.17, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.13, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.font = F(900, S * 0.17); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("R", X + S / 2, Y + S / 2 + S * 0.01); };
const CABALLETE = new THREE.Group(); scene.add(CABALLETE);
{ const tx = lienzo(840, 1180, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 26; x.strokeRect(26, 26, w - 52, h - 52); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 178); x.fillText("¿Hay", w / 2, 150); ajustar(x, "espera?", 900, 190, w - 110); x.fillText("espera?", w / 2, 322); x.fillStyle = "#ffffff"; rr(x, w / 2 - 230, 430, 460, 460, 36); codigo(x, w / 2 - 205, 455, 410); x.fillStyle = "#0b1220"; x.font = F(900, 132); ajustar(x, "Anotate acá", 900, 150, w - 100); x.fillText("Anotate acá", w / 2, 1010); });
  const W = 0.9, H = 1.265; const a = new THREE.Group(); a.rotation.x = -0.13; CABALLETE.add(a); a.add(caja(W + 0.08, H + 0.08, 0.05, M.navy2, 0, H / 2 + 0.12, 0, 0.015)); const p = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tx, color: 0xe6e6e6, toneMapped: false })); p.position.set(0, H / 2 + 0.12, 0.028); a.add(p);
  for (const s of [-1, 1]) a.add(caja(0.06, 0.16, 0.05, M.navy2, s * (W / 2 - 0.02), 0.06, 0, 0.01)); for (const s of [-1, 1]) { const b = caja(0.05, H + 0.1, 0.04, M.navy2, s * (W / 2 - 0.05), H / 2 + 0.05, -0.36, 0.01); b.rotation.x = 0.13; CABALLETE.add(b); } sombras(CABALLETE); p.castShadow = false; CABALLETE.position.set(XC + 1.05, 0, 1.25); CABALLETE.rotation.y = -0.1; }
// ---- el banco a la vuelta, debajo del farol ----
const BANCO = { x: XC - 7.2, z: 0.75 };
const BANCO_G = new THREE.Group(); scene.add(BANCO_G); BANCO_G.position.set(BANCO.x, 0, BANCO.z);
{ const md = mat(0xa8774a, 0.7), h = mat(0x16243d, 0.5); for (const z of [-0.12, 0.04, 0.2]) BANCO_G.add(caja(1.9, 0.05, 0.14, md, 0, 0.215, z, 0.012)); for (const y of [0.44, 0.62]) { const b = caja(1.9, 0.13, 0.045, md, 0, y, -0.27 - (y - 0.44) * 0.2, 0.012); b.rotation.x = -0.15; BANCO_G.add(b); } for (const s of [-1, 1]) { BANCO_G.add(caja(0.07, 0.2, 0.42, h, s * 0.78, 0.1, 0.03, 0.01)); BANCO_G.add(caja(0.06, 0.62, 0.06, h, s * 0.78, 0.38, -0.29, 0.01)); }
  const f = new THREE.Group(); f.position.set(1.22, 0, -0.1); BANCO_G.add(f); const p = cil(0.045, 0.065, 2.75, h, 16); p.position.y = 1.375; f.add(p); f.add(caja(0.16, 0.08, 0.16, h, 0, 0.04, 0, 0.01)); const br = cil(0.025, 0.025, 0.5, h, 10); br.rotation.z = Math.PI / 2; br.position.set(-0.22, 2.72, 0); f.add(br); f.add(mesh(new THREE.CylinderGeometry(0.06, 0.24, 0.16, 24), h, -0.46, 2.66, 0)); const l = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffedbf, toneMapped: false })); l.position.set(-0.46, 2.57, 0); f.add(l);
  sombras(BANCO_G); l.castShadow = false; fusionar(BANCO_G); }
// ---- los pocillos (el de Pérez y el de Walter son el mismo) ----
function crearPocillo() { const g = new THREE.Group(), m = mat(0xfaf8f0, 0.3), v = mat(C.gd, 0.4); m.side = THREE.DoubleSide;
  const t = new THREE.Group(); g.add(t); t.add(mesh(new THREE.LatheGeometry([[0, 0], [0.026, 0], [0.03, 0.006], [0.042, 0.05], [0.044, 0.064], [0.04, 0.064], [0.037, 0.05], [0, 0.046]].map(([r, y]) => new THREE.Vector2(r, y)), 28), m)); const a = mesh(new THREE.TorusGeometry(0.019, 0.0055, 8, 20), m, 0.055, 0.036, 0); t.add(a); const c = mesh(new THREE.CircleGeometry(0.038, 24), mat(0x3a1f10, 0.25), 0, 0.053, 0); c.rotation.x = -Math.PI / 2; t.add(c); const r = mesh(new THREE.TorusGeometry(0.0435, 0.003, 6, 28), v, 0, 0.061, 0); r.rotation.x = Math.PI / 2; t.add(r); g.userData.taza = t; return sombras(g); }
function crearPlatito() { const m = mat(0xfaf8f0, 0.3); m.side = THREE.DoubleSide; return sombras(new THREE.Group().add(mesh(new THREE.LatheGeometry([[0, 0], [0.04, 0], [0.072, 0.012], [0.072, 0.016], [0.038, 0.006], [0, 0.006]].map(([r, y]) => new THREE.Vector2(r, y)), 30), m))); }
const POC = [0, 1].map(() => { const g = crearPocillo(); g.scale.setScalar(1.75); scene.add(g); return g; }), PLATITO = [0, 1].map(() => { const g = crearPlatito(); g.scale.setScalar(1.75); scene.add(g); return g; });
// ---- las mesas de atrás con las sillas arriba (Q5, 0:40) ----
const CIERRE = new THREE.Group(); scene.add(CIERRE);
for (const [x, z, k] of [[-1.3, -0.55, 1.15], [1.3, -0.55, 1.15], [0.05, -1.2, 1.15]]) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(k); CIERRE.add(g); g.add(caja(0.95, 0.05, 0.6, MADERA2, 0, MESA_H - 0.02, 0, 0.01)); for (const a of [-1, 1]) for (const b of [-1, 1]) g.add(caja(0.05, MESA_H - 0.04, 0.05, MADERA, a * 0.4, (MESA_H - 0.04) / 2, b * 0.24, 0.008)); for (const s of [-1, 1]) { const c = crearSilla(); c.rotation.set(Math.PI, s > 0 ? 0.12 : Math.PI - 0.1, 0); c.position.set(s * 0.24, MESA_H + 0.012 + 0.47, s * 0.03); g.add(c); } }
sombras(CIERRE); fusionar(CIERRE);
