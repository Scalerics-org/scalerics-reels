// ---- la caja registradora (la de ferreteria-encargo: cuerpo crema, teclado navy de botones redondos, visor navy) con la
// ranura de los tickets. A la derecha de Gustavo (su mano derecha marca en cada "Diez por ciento.") ----
const CR = { x: -1.12, z: -0.03, giro: 0.6 };
const REG = new THREE.Group(); REG.position.set(CR.x, Y, CR.z); REG.rotation.y = CR.giro; scene.add(REG);
const visT = lienzo(256, 96, () => {});
let claveVis = "";
function ponerVisor(txt) { if (txt === claveVis) return; claveVis = txt; const x = visT.userData.x; x.fillStyle = "#16243d"; x.fillRect(0, 0, 256, 96); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.textBaseline = "middle"; x.font = F(800, 62); x.fillText(txt, 236, 51); visT.needsUpdate = true; }
ponerVisor("0");
{
  const cr = mat(0xe9e5d6, 0.55), n3 = M.navy3;
  REG.add(caja(0.4, 0.17, 0.36, cr, 0, 0.085, 0, 0.025));
  REG.add(caja(0.38, 0.02, 0.012, mat(0xd9d4c2, 0.6), 0, 0.012, -0.182, 0.004));
  const tp = caja(0.36, 0.06, 0.2, cr, 0, 0.19, -0.04, 0.02); tp.rotation.x = 0.32; REG.add(tp);
  const tecl = new THREE.Group(); tecl.position.set(0, 0.225, -0.04); tecl.rotation.x = 0.32; REG.add(tecl);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const b = cil(0.016, 0.016, 0.012, i === 4 && j === 0 ? M.g : n3, 14); b.position.set(-0.12 + i * 0.06, 0.0, -0.06 + j * 0.055); tecl.add(b); }
  REG.add(caja(0.05, 0.12, 0.05, n3, -0.1, 0.23, 0.12, 0.01));
  REG.add(caja(0.2, 0.08, 0.05, M.navy, -0.1, 0.32, 0.12, 0.012));
  for (const s of [-1, 1]) { const p = plano(0.17, 0.06, visT, -0.1, 0.32, 0.12 + s * 0.026, true); if (s < 0) p.rotation.y = Math.PI; REG.add(p); }
  // la ranura y el ticket que asoma (papel térmico crema)
  REG.add(caja(0.13, 0.012, 0.03, M.navy, 0.1, 0.176, 0.11, 0.004));
  const tk = caja(0.1, 0.09, 0.002, M.blanco, 0.1, 0.215, 0.11, 0.0008); tk.rotation.x = -0.25; REG.add(tk); REG.userData.ticket = tk;
  sombras(REG);
}
// la tecla que marca Gustavo (en el mundo)
const TECLA = () => { REG.updateMatrixWorld(true); return REG.localToWorld(V3(0.06, 0.27, -0.06)); };
