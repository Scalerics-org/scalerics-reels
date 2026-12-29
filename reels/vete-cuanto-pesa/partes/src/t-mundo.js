// =====================================================================================================
// DOS LUGARES de "Veterinaria Inés". EL RINCÓN DE LA BALANZA (x = 0): la plataforma de acero, la columna con el visor; Inés a la derecha.
// EL MOSTRADOR (x = KB): se ve de punta: Gerardo a la izquierda, Bruno a la derecha, las cajas adelante. Pared verde muy clara, zócalo y
// piso navy, luz de mañana. Solo se dibuja el que se ve.
// =====================================================================================================
M.pared2 = mat(0xcfeebc, 0.92, { emissive: 0xcfeebc, emissiveIntensity: 0.1 }); M.cr = mat(C.cr, 0.75, { emissive: 0xefeee5, emissiveIntensity: 0.1 });
const KB = 20, ZW = -1.75;
const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(24, 24, w - 48, h - 48); x.fillStyle = "#5ce611"; huella(x, w / 2, 215, 1.9); x.fillStyle = "#efeee5"; x.fillRect(60, 420, w - 120, 26); });
function estante(g, x0, x1, z, y, sem = 0) {
  g.add(caja(x1 - x0, 0.04, 0.26, M.navy3, (x0 + x1) / 2, y, z + 0.13, 0.008)); const n = Math.floor((x1 - x0) / 0.33);
  for (let i = 0; i < n; i++) { const k = i + sem, x = x0 + 0.18 + i * 0.33; if (k % 5 === 3) { g.add(mesh(new THREE.SphereGeometry(0.095, 20, 14), k % 2 ? M.g : M.gd, x, y + 0.115, z + 0.13)); continue; } const h = [0.27, 0.2, 0.3, 0.2, 0.24][k % 5]; g.add(caja(0.23, h, 0.16, [M.g, M.navy2, M.edge, M.cr, M.gd][k % 5], x, y + 0.02 + h / 2, z + 0.13, 0.025)); }
}
function banderines(g, x0, x1, z, y) {
  const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.lineTo(0, -0.21); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false });
  for (let x = x0, i = 0; x < x1; x += 0.27, i++) g.add(mesh(tg, [M.g, M.navy2, M.gd][i % 3], x, y - 0.06 * Math.sin(((i % 6) / 6) * Math.PI), z));
}
function salon(cx, armar) {
  const g = new THREE.Group(); g.position.x = cx; scene.add(g);
  const piso = mesh(new THREE.PlaneGeometry(9, 9), mat(0x3a5688, 0.85), 0, 0, 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; g.add(piso);
  const muro = (x, z, ry, w) => { const m = new THREE.Group(); m.position.set(x, 0, z); m.rotation.y = ry; g.add(m); const p = mesh(new THREE.BoxGeometry(w, 3.6, 0.1), M.pared2, 0, 1.8, -0.05); p.castShadow = false; m.add(p); m.add(caja(w, 0.34, 0.03, M.navy2, 0, 0.17, 0.012, 0.008)); m.add(caja(w, 0.035, 0.045, M.g, 0, 0.355, 0.014, 0.006)); return m; };
  muro(0, ZW, 0, 9); muro(-2.6, 2, Math.PI / 2, 9); muro(2.6, 2, -Math.PI / 2, 9);
  armar(g); sombras(g); fusionar(g); return g;
}
const SAL = salon(0, (g) => {
  estante(g, -0.35, 1.95, ZW, 2.32, 1); banderines(g, -2.4, 2.5, ZW + 0.03, 3.12);
});
const MOS = { alto: 0.94, frente: 0.72, z0: 0.6, z1: 1.18, w: 1.24 };
const MOSG = new THREE.Group(); MOSG.position.x = KB; scene.add(MOSG);
const REC = salon(KB, (g) => {
  estante(g, -1.9, 1.95, ZW, 2.28, 0); banderines(g, -2.4, 2.5, ZW + 0.03, 3.1);
 
});
{ // el mostrador en T: angosto entre los dos, ancho adelante (donde van las cajas). Tapa crema
  const zc = (MOS.z0 + MOS.z1) / 2, d = MOS.z1 - MOS.z0, W = MOS.w, y = MOS.alto, f = MOS.frente;   // el frente, más bajo: las cajas no tapan las caras
  MOSG.add(caja(0.56, 0.055, 1.9, M.cr, 0, y - 0.0276, -0.34, 0.015)); MOSG.add(caja(0.5, y - 0.05, 1.86, M.navy3, 0, (y - 0.05) / 2, -0.34, 0.012));
  MOSG.add(caja(W + 0.08, 0.06, d + 0.08, M.cr, 0, f - 0.03, zc, 0.018)); MOSG.add(caja(W, f - 0.05, d, M.navy3, 0, (f - 0.05) / 2, zc, 0.012)); MOSG.add(caja(W - 0.02, 0.06, 0.02, M.g, 0, f - 0.12, MOS.z1 + 0.005, 0.01));
  sombras(MOSG); fusionar(MOSG);
}
const POSTB = new THREE.Group(); POSTB.position.set(KB, 1.6, ZW); POSTB.add(caja(0.62, 0.79, 0.02, M.navy, 0, 0, 0.01, 0.006)); POSTB.add(plano(0.56, 0.73, posterT, 0, 0, 0.025)); scene.add(POSTB);   // el póster del mostrador (no va en P3: quedaba detrás de la pila)
const POSTA = new THREE.Group(); POSTA.position.set(-0.9, 2.06, ZW); POSTA.add(caja(0.62, 0.79, 0.02, M.navy, 0, 0, 0.01, 0.006)); POSTA.add(plano(0.56, 0.73, posterT, 0, 0, 0.025)); scene.add(POSTA);   // el de la balanza (no va en Q4g ni en el cierre: chocaba con la burbuja)
