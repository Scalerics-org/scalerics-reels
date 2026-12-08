
// =====================================================================================================
// EL PORTAL DEL EDIFICIO DE PUNTA CARRETAS (x = PTX; vereda y = 0; la fachada en z = 0 mirando a +z)
//   plataforma de granito gris (y 0,40, dos escalones de 0,20) delante del portal; portal de hierro navy de dos hojas con
//   vidrio grande, manijas verticales de bronce; marquesina navy; portero eléctrico de 8 botones; cartel ALQUILA en el
//   vidrio; ventanas a los costados; vereda de baldosas; el plátano de tronco manchado; el cordón y la calle.
//   EL HALL (z < 0, piso y 0,40): granito, buzones metálicos, la puerta del ascensor al fondo.
// =====================================================================================================
const PTX = 60;
const PT = new THREE.Group(); PT.position.x = PTX; scene.add(PT);
const PLAT = 0.4;                                   // la altura de la plataforma y del hall
const PUE = { x0: -0.8, x1: 0.8, alto: 2.5 };       // el vano del portal (sobre la plataforma)
let hojaI, hojaD, portero;
{
  const piedraT = lienzo(1024, 1024, (x, w, h) => {
    x.fillStyle = "#dcd8cb"; x.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) { const ox = (r % 2) * 128; x.fillStyle = (r * 5 + c * 3) % 4 === 0 ? "#d3cfc1" : "#e2ded2"; x.fillRect(c * 256 + ox + 4, r * 128 + 4, 248, 120); x.fillRect(c * 256 + ox - 256 + 4, r * 128 + 4, 248, 120); }
  });
  piedraT.wrapS = piedraT.wrapT = THREE.RepeatWrapping; piedraT.repeat.set(10 / 2.4, 7 / 2.4);
  const pm = new THREE.MeshStandardMaterial({ map: piedraT, roughness: 0.9 });
  const tramo = (a, b, y0, y1) => { const w = cajaS(b - a, y1 - y0, 0.3, pm, (a + b) / 2, (y0 + y1) / 2, -0.15); w.castShadow = false; PT.add(w); };
  tramo(-5, PUE.x0 - 0.12, 0, 7); tramo(PUE.x1 + 0.12, 5, 0, 7); tramo(PUE.x0 - 0.12, PUE.x1 + 0.12, PLAT + PUE.alto + 0.1, 7);
  // el marco navy grueso del portal
  for (const x of [PUE.x0 - 0.06, PUE.x1 + 0.06]) PT.add(caja(0.12, PUE.alto + 0.1, 0.34, M.navy, x, PLAT + PUE.alto / 2 + 0.05, -0.12, 0.01));
  PT.add(caja(PUE.x1 - PUE.x0 + 0.24, 0.12, 0.34, M.navy, 0, PLAT + PUE.alto + 0.06, -0.12, 0.01));
  // la marquesina
  PT.add(caja(2.6, 0.1, 0.75, M.navy3, 0, PLAT + PUE.alto + 0.42, 0.36, 0.02));
  // la plataforma de granito con dos escalones
  const granitoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#8d9096"; x.fillRect(0, 0, w, h); semilla = 3; for (let i = 0; i < 1600; i++) { x.fillStyle = az() < 0.5 ? "#6f737a" : "#b3b6bb"; x.fillRect(az() * w, az() * h, 3 + az() * 4, 3 + az() * 4); } });
  granitoT.wrapS = granitoT.wrapT = THREE.RepeatWrapping;
  const gm = new THREE.MeshStandardMaterial({ map: granitoT, roughness: 0.45 });
  PT.add(cajaS(2.2, PLAT, 0.55, gm, 0, PLAT / 2, 0.27));
  PT.add(cajaS(2.2, PLAT / 2, 0.32, gm, 0, PLAT / 4, 0.7));
  // las dos hojas del portal (bisagras en los parantes; abren hacia adentro, a -z)
  const vidM = new THREE.MeshStandardMaterial({ color: 0x9fb8c8, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.42, depthWrite: false });
  const alqT = lienzo(700, 480, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 28; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#3fa60a"; x.fillRect(28, 28, w - 56, 190); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ALQUILA", 900, 150, w - 120); x.fillText("ALQUILA", w / 2, 128); x.fillStyle = "#16243d"; ajustar(x, "SILVANA", 900, 96, w - 120); x.fillText("SILVANA", w / 2, 296); ajustar(x, "PROPIEDADES", 800, 66, w - 120); x.fillText("PROPIEDADES", w / 2, 392); });
  const hoja = (lado) => {
    const g = new THREE.Group(); g.position.set(lado < 0 ? PUE.x0 : PUE.x1, PLAT, -0.08); PT.add(g);
    const W = (PUE.x1 - PUE.x0) / 2 - 0.01, s = lado < 0 ? 1 : -1;
    const H = PUE.alto - 0.02;
    for (const [w, h, x, y] of [[W, 0.16, W / 2, H - 0.08], [W, 0.3, W / 2, 0.15], [0.12, H, 0.06, H / 2], [0.12, H, W - 0.06, H / 2]]) g.add(caja(w, h, 0.06, M.navy, s * x, y, 0, 0.01));
    const v = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.22, H - 0.44), vidM); v.position.set(s * W / 2, H / 2 + 0.07, 0); v.renderOrder = 2; g.add(v);
    // manija vertical de bronce del lado del medio y la cerradura
    g.add(caja(0.03, 0.42, 0.03, bronce, s * (W - 0.13), 1.05, 0.06, 0.012)); g.add(caja(0.03, 0.42, 0.03, bronce, s * (W - 0.13), 1.05, -0.06, 0.012));
    if (lado > 0) { g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.07, 14).rotateX(Math.PI / 2), bronce, s * (W - 0.13), 0.86, 0)); }
    if (lado < 0) { const c = new THREE.Group(); c.position.set(s * W / 2, 1.32, 0.004); g.add(c); c.add(caja(0.52, 0.36, 0.008, M.cr, 0, 0, 0, 0.004)); c.add(plano(0.5, 0.343, alqT, 0, 0, 0.0045)); }
    return sombras(g);
  };
  hojaI = hoja(-1); hojaD = hoja(1);
  // el portero eléctrico: placa metálica con 8 botones y la rejilla del parlante (a la derecha del portal)
  portero = new THREE.Group(); portero.position.set(PUE.x1 + 0.38, PLAT + 1.2, 0.005); PT.add(portero);
  portero.add(caja(0.17, 0.36, 0.025, plata, 0, 0, 0, 0.008));
  for (let i = 0; i < 4; i++) portero.add(caja(0.11, 0.008, 0.008, M.navy3, 0, 0.13 - i * 0.014, 0.014, 0.002));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) portero.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.012, 14).rotateX(Math.PI / 2), M.navy3, -0.04 + c * 0.08, 0.03 - r * 0.055, 0.016));
  sombras(portero);
  // las ventanas de planta baja (marco navy, vidrio celeste apagado) y un macetero
  const venM = new THREE.MeshStandardMaterial({ color: 0x7f9bb0, roughness: 0.15, metalness: 0.3 });
  for (const cx of [-2.35, 2.35]) { PT.add(caja(1.7, 1.6, 0.1, M.navy, cx, 1.75, 0.03, 0.01)); const v = mesh(new THREE.PlaneGeometry(1.5, 1.4), venM, cx, 1.75, 0.085); PT.add(v); PT.add(caja(0.06, 1.4, 0.04, M.navy, cx, 1.75, 0.1)); PT.add(caja(1.86, 0.08, 0.2, M.cr2, cx, 0.92, 0.1)); }
  for (const cx of [-1.45, 1.45]) { PT.add(caja(0.5, 0.42, 0.42, M.navy3, cx, 0.21, 0.35, 0.02)); semilla = cx > 0 ? 9 : 11; for (let i = 0; i < 9; i++) { const h = mesh(new THREE.SphereGeometry(0.1, 10, 8), M.hoja, cx + (az() - 0.5) * 0.36, 0.5 + az() * 0.3, 0.35 + (az() - 0.5) * 0.3); h.scale.set(1, 1.5, 0.8); PT.add(h); } }
  // la vereda: baldosas grises en damero chico, el cordón y la calle
  const baldT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c9c6bb"; x.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = (r + c) % 2 ? "#bdbab0" : "#d3d0c6"; x.fillRect(c * 128 + 3, r * 128 + 3, 122, 122); } });
  baldT.wrapS = baldT.wrapT = THREE.RepeatWrapping; baldT.repeat.set(14 / 1.2, 4 / 1.2);
  const ver = mesh(new THREE.PlaneGeometry(14, 4), new THREE.MeshStandardMaterial({ map: baldT, roughness: 0.85 }), 0, 0, 2.0); ver.rotation.x = -Math.PI / 2; ver.castShadow = false; PT.add(ver);
  PT.add(cajaS(14, 0.16, 0.18, M.cr3, 0, -0.08, 4.05));
  const calle = mesh(new THREE.PlaneGeometry(14, 10), mat(0x4a4f58, 0.9), 0, -0.16, 9.1); calle.rotation.x = -Math.PI / 2; calle.castShadow = false; PT.add(calle);
  // el plátano: tronco manchado (beige, gris verdoso, crema), la reja del cantero y algo de copa
  const tronT = lienzo(512, 1024, (x, w, h) => { x.fillStyle = "#b7ad93"; x.fillRect(0, 0, w, h); semilla = 21; for (let i = 0; i < 70; i++) { x.fillStyle = ["#8f8a6e", "#d8d2bd", "#9aa08a", "#c4b89a"][i % 4]; x.beginPath(); x.ellipse(az() * w, az() * h, 20 + az() * 50, 30 + az() * 80, az() * 3, 0, 7); x.fill(); } });
  const tron = mesh(new THREE.CylinderGeometry(0.15, 0.19, 4.2, 18), new THREE.MeshStandardMaterial({ map: tronT, roughness: 0.85 }), -3.2, 2.1, 3.25); PT.add(tron);
  PT.add(caja(0.9, 0.04, 0.9, M.navy3, -3.2, 0.02, 3.25, 0.01));
  semilla = 33; for (let i = 0; i < 16; i++) { const h = mesh(new THREE.SphereGeometry(0.55, 10, 8), mat(0x5d8a45, 0.85), -3.2 + (az() - 0.5) * 2.6, 4.3 + az() * 1.4, 3.25 + (az() - 0.5) * 2.0); h.scale.set(1.2, 0.8, 1.1); PT.add(h); }
  // EL HALL: piso de granito, paredes crema, buzones, el ascensor
  const hp = mesh(new THREE.PlaneGeometry(3.4, 5.2), gm, 0, PLAT, -2.7); hp.rotation.x = -Math.PI / 2; hp.castShadow = false; PT.add(hp);
  granitoT.repeat.set(3, 3);
  const hallM = mat(0xece9de, 0.92);
  for (const x of [-1.7, 1.7]) { const w = cajaS(0.1, 3.2, 5.2, hallM, x, PLAT + 1.6, -2.7); w.castShadow = false; PT.add(w); PT.add(caja(0.03, 0.12, 5.2, M.navy3, x - Math.sign(x) * 0.065, PLAT + 0.06, -2.7)); }
  { const w = cajaS(3.4, 3.2, 0.1, hallM, 0, PLAT + 1.6, -5.3); w.castShadow = false; PT.add(w); }
  PT.add(cajaS(3.4, 0.1, 5.2, mat(0xf2f0e8, 0.95, { emissive: 0xb8b6ac, emissiveIntensity: 0.6 }), 0, PLAT + 3.2, -2.7));
  { const l = mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshBasicMaterial({ color: 0xfbfaf4 }), 0, PLAT + 3.14, -2.4); l.rotation.x = Math.PI / 2; PT.add(l); }
  // el ascensor (puerta de acero de dos paneles con marco navy)
  PT.add(caja(1.1, 2.2, 0.06, M.navy, 0, PLAT + 1.1, -5.22, 0.01)); PT.add(caja(0.47, 2.06, 0.03, plata, -0.245, PLAT + 1.06, -5.18, 0.006)); PT.add(caja(0.47, 2.06, 0.03, plata, 0.245, PLAT + 1.06, -5.18, 0.006));
  PT.add(caja(0.08, 0.14, 0.02, M.navy3, 0.72, PLAT + 1.2, -5.24, 0.006));
  // los buzones (pared izquierda): 3 × 5 puertitas metálicas con ranura, sin nombres
  const buz = new THREE.Group(); buz.position.set(-1.64, PLAT + 1.25, -2.2); buz.rotation.y = Math.PI / 2; PT.add(buz);
  buz.add(caja(1.1, 0.7, 0.06, M.navy3, 0, 0, -0.02, 0.01));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { buz.add(caja(0.19, 0.2, 0.02, plata, -0.42 + c * 0.21, 0.22 - r * 0.22, 0.02, 0.006)); buz.add(caja(0.12, 0.012, 0.01, M.navy, -0.42 + c * 0.21, 0.27 - r * 0.22, 0.032, 0.003)); }
  sombras(buz);
  // un felpudo
  PT.add(caja(1.2, 0.02, 0.6, mat(0x2c3a52, 0.95), 0, PLAT + 0.01, -0.55, 0.01));
}
const solPT = new THREE.DirectionalLight(0xfff3e2, 2.2);
solPT.castShadow = true; solPT.shadow.mapSize.set(2048, 2048); solPT.shadow.bias = -0.0008; solPT.shadow.radius = 3;
Object.assign(solPT.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 0.5, far: 24 });
solPT.position.set(PTX + 3.5, 7, 8); solPT.target.position.set(PTX, 0.8, 0.8); scene.add(solPT, solPT.target);
const cieloPT = new THREE.HemisphereLight(0xeaf2f8, 0x6b6a62, 1.8); scene.add(cieloPT);
const hallL = new THREE.PointLight(0xfff4e0, 6, 6, 1.6); hallL.position.set(PTX, PLAT + 2.8, -2.3); scene.add(hallL);

// =====================================================================================================
// LA VEREDA DE CARRASCO (x = CAX; vereda y = 0; la reja en z = 0 mirando a +z)
//   reja blanca baja (pilares y barrotes gruesos), cerco verde detrás, jardín, la casa crema de techo de teja al fondo,
//   el cartel VENDE de Silvana Propiedades en la reja; la vereda de baldosas con franja de pasto y un árbol
// =====================================================================================================
const CAX = 120;
const CA = new THREE.Group(); CA.position.x = CAX; scene.add(CA);
{
  const blanco = mat(0xf4f3ee, 0.55);
  // la reja: pilares cada 1,6 m, travesaños y barrotes de 4 cm
  for (let i = -4; i <= 4; i++) { const x = i * 1.6; CA.add(caja(0.26, 1.15, 0.26, blanco, x, 0.575, 0, 0.02)); CA.add(caja(0.32, 0.06, 0.32, blanco, x, 1.18, 0, 0.01)); }
  for (const y of [0.25, 0.95]) CA.add(caja(13, 0.06, 0.05, blanco, 0, y, 0, 0.01));
  for (let x = -6.4; x < 6.4; x += 0.16) if (Math.abs((x + 6.4) % 1.6) > 0.18 && Math.abs((x + 6.4) % 1.6) < 1.42) CA.add(cajaS(0.04, 0.78, 0.04, blanco, x, 0.6, 0));
  CA.add(caja(13, 0.18, 0.3, mat(0xd9d7c9, 0.85), 0, 0.09, 0, 0.01));
  // el cerco verde (bloques con poca variación) y el pasto del jardín
  const cercoM = mat(0x4f7a3a, 0.9);
  for (let i = -6; i <= 6; i++) { const b = caja(1.15, 1.55 + ((i * 7) % 3) * 0.04, 0.7, cercoM, i * 1.08, 0.78, -0.65, 0.18); CA.add(b); }
  const pasto = mesh(new THREE.PlaneGeometry(14, 9), mat(0x6f9a4e, 0.95), 0, 0.01, -5); pasto.rotation.x = -Math.PI / 2; pasto.castShadow = false; CA.add(pasto);
  // la casa: muro crema, techo de teja (prisma), ventanas con marco navy, la puerta
  const casa = new THREE.Group(); casa.position.set(0.6, 0, -7.5); CA.add(casa);
  casa.add(caja(9, 3.0, 4, mat(0xeee7d4, 0.9), 0, 1.5, 0, 0.02));
  const techo = new THREE.Shape(); techo.moveTo(-4.9, 0); techo.lineTo(4.9, 0); techo.lineTo(0, 1.9); techo.closePath();
  const tg = new THREE.ExtrudeGeometry(techo, { depth: 4.6, bevelEnabled: false }); tg.translate(0, 0, -2.3);
  const tejaT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#a8573f"; x.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) { x.fillStyle = r % 2 ? "#9a4e38" : "#b5634a"; x.fillRect(0, r * 64, w, 56); } });
  tejaT.wrapS = tejaT.wrapT = THREE.RepeatWrapping; tejaT.repeat.set(0.4, 0.5);
  casa.add(mesh(tg, new THREE.MeshStandardMaterial({ map: tejaT, roughness: 0.8 }), 0, 3.0, 0));
  for (const cx of [-2.8, 2.6]) { casa.add(caja(1.5, 1.3, 0.1, M.navy, cx, 1.6, 2.02, 0.01)); casa.add(mesh(new THREE.PlaneGeometry(1.32, 1.12), mat(0x8fa9bb, 0.2, { metalness: 0.2 }), cx, 1.6, 2.08)); }
  casa.add(caja(1.0, 2.2, 0.1, M.navy3, -0.2, 1.1, 2.02, 0.01));
  // los árboles del fondo
  semilla = 51; for (const [tx, tz] of [[-5.5, -3.5], [5.8, -4.5]]) { CA.add(mesh(new THREE.CylinderGeometry(0.14, 0.18, 3, 12), mat(0x7a6650, 0.9), tx, 1.5, tz)); for (let i = 0; i < 10; i++) { const h = mesh(new THREE.SphereGeometry(0.7, 10, 8), mat(0x527f3e, 0.85), tx + (az() - 0.5) * 2, 3.3 + az() * 1.2, tz + (az() - 0.5) * 1.6); CA.add(h); } }
  // la vereda (baldosa clara), la franja de pasto con un árbol de copa redonda, el cordón y la calle
  const baldT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d6d3c9"; x.fillRect(0, 0, w, h); x.strokeStyle = "#bfbcb2"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } });
  baldT.wrapS = baldT.wrapT = THREE.RepeatWrapping; baldT.repeat.set(14 / 1.6, 2.2 / 1.6);
  const ver = mesh(new THREE.PlaneGeometry(14, 2.2), new THREE.MeshStandardMaterial({ map: baldT, roughness: 0.85 }), 0, 0, 1.25); ver.rotation.x = -Math.PI / 2; ver.castShadow = false; CA.add(ver);
  const fr = mesh(new THREE.PlaneGeometry(14, 1.3), mat(0x76a052, 0.95), 0, 0.005, 3.0); fr.rotation.x = -Math.PI / 2; fr.castShadow = false; CA.add(fr);
  CA.add(cajaS(14, 0.16, 0.18, M.cr3, 0, -0.08, 3.7));
  const calle = mesh(new THREE.PlaneGeometry(14, 10), mat(0x4a4f58, 0.9), 0, -0.16, 8.7); calle.rotation.x = -Math.PI / 2; calle.castShadow = false; CA.add(calle);
  CA.add(mesh(new THREE.CylinderGeometry(0.13, 0.16, 3.2, 14), mat(0x7a6650, 0.9), -2.6, 1.6, 3.0));
  semilla = 61; for (let i = 0; i < 12; i++) CA.add(mesh(new THREE.SphereGeometry(0.6, 10, 8), mat(0x5d8a45, 0.85), -2.6 + (az() - 0.5) * 2.2, 3.5 + az() * 1.1, 3.0 + (az() - 0.5) * 1.8));
  // el cartel VENDE de Silvana Propiedades atado a la reja (a la derecha de Romina)
  const vT = lienzo(800, 520, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 28; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#16243d"; x.fillRect(28, 28, w - 56, 250); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; const sp = 18; x.font = F(900, 200); const L = [..."VENDE"], ws = L.map((c) => x.measureText(c).width); let xx = (w - ws.reduce((a, b) => a + b, 0) - sp * 4) / 2; L.forEach((c, i) => { x.textAlign = "left"; x.fillText(c, xx, 160); xx += ws[i] + sp; }); x.textAlign = "center"; x.fillStyle = "#16243d"; ajustar(x, "SILVANA", 900, 104, w - 120); x.fillText("SILVANA", w / 2, 352); ajustar(x, "PROPIEDADES", 800, 70, w - 120); x.fillText("PROPIEDADES", w / 2, 444); });
  const cv = new THREE.Group(); cv.position.set(1.15, 0.72, 0.06); CA.add(cv);
  cv.add(caja(0.82, 0.54, 0.02, M.cr, 0, 0, -0.012, 0.008)); cv.add(plano(0.8, 0.52, vT, 0, 0, 0.0));
  sombras(CA);
}
const solCA = new THREE.DirectionalLight(0xfff3e2, 2.3);
solCA.castShadow = true; solCA.shadow.mapSize.set(2048, 2048); solCA.shadow.bias = -0.0008; solCA.shadow.radius = 3;
Object.assign(solCA.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 0.5, far: 24 });
solCA.position.set(CAX - 3, 7, 8); solCA.target.position.set(CAX, 0.8, 0.5); scene.add(solCA, solCA.target);
const cieloCA = new THREE.HemisphereLight(0xeaf2f8, 0x5d6b4c, 1.8); scene.add(cieloCA);
