// ---- luces de la oficina ----
const solOf = new THREE.DirectionalLight(0xfff6ea, 1.5);
solOf.castShadow = true; solOf.shadow.mapSize.set(2048, 2048); solOf.shadow.bias = -0.0008; solOf.shadow.radius = 3;
Object.assign(solOf.shadow.camera, { left: -4, right: 4, top: 4.5, bottom: -4.5, near: 0.5, far: 22 });
solOf.position.set(1.2, 4.5, 7.5); solOf.target.position.set(0, 0.8, 0.5); scene.add(solOf, solOf.target);
const cieloOf = new THREE.HemisphereLight(0xf7f4ec, 0x4a4e5a, 2.0); scene.add(cieloOf);
const rellenoOf = new THREE.DirectionalLight(0xe8eefa, 0.7); rellenoOf.position.set(-3, 2.5, 3); rellenoOf.target.position.set(0, 1, 1); scene.add(rellenoOf, rellenoOf.target);

// =====================================================================================================
// EL PALIER 3B DE PUNTA CARRETAS (x = PX, piso y = 0): pared crema z = 0 con la puerta 3B (navy3, mirilla, "3B" de
// bronce), el felpudo crema, una planta en maceta navy, el piso de baldosa clara; detrás de la puerta, el apartamento claro
// =====================================================================================================
const PX = 120;
const PA = new THREE.Group(); PA.position.x = PX; scene.add(PA);
const PUERTA = { x0: -0.46, x1: 0.46, alto: 2.08 };
let puerta3B, llaveP;
const bronce = mat(0xb08d57, 0.35, { metalness: 0.55 });
{
  const pm = mat(0xefeee5, 0.92);
  const balT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, h); x.fillStyle = "#e2dfd2"; x.fillRect(8, 8, w / 2 - 16, h / 2 - 16); x.fillRect(w / 2 + 8, h / 2 + 8, w / 2 - 16, h / 2 - 16); x.strokeStyle = "#bcb7a6"; x.lineWidth = 6; x.strokeRect(0, 0, w, h); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); });
  balT.wrapS = balT.wrapT = THREE.RepeatWrapping; balT.repeat.set(8 / 0.8, 6 / 0.8);
  const piso = mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshStandardMaterial({ map: balT, roughness: 0.75 }), 0, 0, 2.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; PA.add(piso);
  const tramo = (a, b, y0, y1) => { const w = cajaS(b - a, y1 - y0, 0.16, pm, (a + b) / 2, (y0 + y1) / 2, -0.08); w.castShadow = false; PA.add(w); };
  tramo(-4, PUERTA.x0, 0, 2.7); tramo(PUERTA.x1, 4, 0, 2.7); tramo(PUERTA.x0, PUERTA.x1, PUERTA.alto, 2.7);
  PA.add(cajaS(8, 0.1, 6, mat(0xe8e6dc, 0.95), 0, 2.75, 2.6));
  const lat = cajaS(0.12, 2.7, 6, pm, -2.2, 1.35, 2.6); lat.castShadow = false; PA.add(lat);
  PA.add(caja(8, 0.1, 0.02, M.navy3, 0, 0.05, 0.01));
  // el marco de la puerta (navy) y la hoja (navy3) con la mirilla, el 3B de bronce y el picaporte
  for (const x of [PUERTA.x0, PUERTA.x1]) PA.add(caja(0.07, PUERTA.alto + 0.04, 0.06, M.navy, x, PUERTA.alto / 2, 0.02));
  PA.add(caja(PUERTA.x1 - PUERTA.x0 + 0.14, 0.07, 0.06, M.navy, 0, PUERTA.alto + 0.02, 0.02));
  puerta3B = new THREE.Group(); puerta3B.position.set(PUERTA.x0 + 0.035, 0, -0.01); PA.add(puerta3B);
  const PW = PUERTA.x1 - PUERTA.x0 - 0.07;
  puerta3B.add(caja(PW, PUERTA.alto - 0.02, 0.05, M.navy3, PW / 2, PUERTA.alto / 2, 0, 0.01));
  for (const y of [0.55, 1.45]) puerta3B.add(caja(PW - 0.2, 0.62, 0.012, M.navy2, PW / 2, y, 0.028, 0.01));
  puerta3B.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 16).rotateX(Math.PI / 2), bronce, PW / 2, 1.58, 0.035));
  const nT = lienzo(256, 160, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#b08d57"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 130); x.fillText("3B", w / 2, h / 2 + 6); });
  const num = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.125), new THREE.MeshStandardMaterial({ map: nT, transparent: true, roughness: 0.35, metalness: 0.2, emissive: 0x6a5230, emissiveMap: nT })); num.position.set(PW / 2, 1.78, 0.032); puerta3B.add(num);
  puerta3B.add(caja(0.14, 0.03, 0.05, bronce, PW - 0.1, 1.0, 0.05, 0.01)); puerta3B.add(caja(0.04, 0.12, 0.012, bronce, PW - 0.07, 0.96, 0.03, 0.006));
  puerta3B.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 12).rotateX(Math.PI / 2), M.navy, PW - 0.07, 0.92, 0.038));
  // la llave con el llavero verde (en la cerradura); la mueve Silvana
  llaveP = new THREE.Group(); PA.add(llaveP);
  llaveP.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 20).rotateX(Math.PI / 2), bronce, 0, 0, 0.02));
  llaveP.add(cajaS(0.012, 0.012, 0.03, bronce, 0, 0, 0.0));
  llaveP.add(mesh(new THREE.TorusGeometry(0.02, 0.005, 8, 16), M.gris, 0, -0.04, 0.02));
  llaveP.add(caja(0.05, 0.075, 0.012, M.g, 0, -0.085, 0.02, 0.01));
  // el felpudo, la planta en maceta navy, una lámpara de pared
  PA.add(caja(0.9, 0.02, 0.55, mat(0xd8cfb4, 0.95), 0, 0.01, 0.45, 0.01));
  PA.add(caja(0.8, 0.022, 0.45, mat(0xc4b996, 0.95), 0, 0.012, 0.45, 0.01));
  const mac = new THREE.Group(); mac.position.set(-1.25, 0, 0.35); PA.add(mac);
  mac.add(mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.45, 20), M.navy3, 0, 0.225, 0));
  semilla = 23; for (let i = 0; i < 13; i++) { const h = mesh(new THREE.SphereGeometry(0.12, 10, 8), M.hoja, (az() - 0.5) * 0.34, 0.62 + az() * 0.6, (az() - 0.5) * 0.3); h.scale.set(1, 1.7, 0.6); h.rotation.z = (az() - 0.5) * 1.2; mac.add(h); }
  PA.add(caja(0.22, 0.12, 0.08, M.cr2, 1.3, 1.95, 0.04, 0.02)); PA.add(mesh(new THREE.SphereGeometry(0.07, 14, 10), new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xffe7b0, emissiveIntensity: 0.6 }), 1.3, 1.88, 0.1));
  // adentro del 3B: piso de madera clara y la pared del fondo iluminada (se ve al abrir)
  const adentro = mesh(new THREE.PlaneGeometry(3, 3), mat(0xd7b98a, 0.7), 0, 0.002, -1.6); adentro.rotation.x = -Math.PI / 2; adentro.castShadow = false; PA.add(adentro);
  PA.add(cajaS(3, 2.7, 0.1, new THREE.MeshStandardMaterial({ color: 0xf6f3e8, emissive: 0xe9e4d2, emissiveIntensity: 0.6 }), 0, 1.35, -3.0));
  PA.add(cajaS(0.1, 2.7, 3, pm, -1.5, 1.35, -1.5)); PA.add(cajaS(0.1, 2.7, 3, pm, 1.5, 1.35, -1.5));
  sombras(PA);
}
const solPa = new THREE.DirectionalLight(0xfff4e6, 1.3);
solPa.castShadow = true; solPa.shadow.mapSize.set(2048, 2048); solPa.shadow.bias = -0.0008; solPa.shadow.radius = 3;
Object.assign(solPa.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 14 });
solPa.position.set(PX + 1.6, 3.4, 4.2); solPa.target.position.set(PX, 0.9, 0.3); scene.add(solPa, solPa.target);
const cieloPa = new THREE.HemisphereLight(0xf7f4ec, 0x6e6a60, 1.9); scene.add(cieloPa);
