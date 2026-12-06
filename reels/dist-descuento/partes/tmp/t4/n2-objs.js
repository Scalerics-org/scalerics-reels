// =====================================================================================================
// LOS OBJETOS DE dist-descuento
// =====================================================================================================
const FONT = new FontLoader().parse(LEXEND);
// un número 3D (TextGeometry, Lexend 800) centrado en x; los espacios separan piezas (la fuente no trae el espacio)
function num3D(s, size, m) {
  const g = new THREE.Group();
  const geos = s.split(" ").map((p) => { const geo = new TextGeometry(p, { font: FONT, size, depth: size * 0.3, curveSegments: 5, bevelEnabled: true, bevelThickness: size * 0.05, bevelSize: size * 0.025, bevelSegments: 2 }); geo.computeBoundingBox(); return geo; });
  const esp = size * 0.28, W = geos.reduce((a, q) => a + q.boundingBox.max.x - q.boundingBox.min.x, 0) + esp * (geos.length - 1);
  let cx = -W / 2;
  for (const geo of geos) { const w = geo.boundingBox.max.x - geo.boundingBox.min.x; g.add(mesh(geo, m, cx - geo.boundingBox.min.x, 0, 0)); cx += w + esp; }
  g.userData.W = W;
  return g;
}
// ---- el sticker de descuento: redondo, rojo apagado, borde dentado de estrella de oferta, texto crema; "FLETE GRATIS"
// ovalado con un camioncito ----
function dibujarSticker(x, w, h, txt, oval) {
  x.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2, n = oval ? 30 : 22;
  const R = oval ? [w * 0.48, h * 0.47] : [w * 0.48, h * 0.48], r = oval ? [w * 0.44, h * 0.41] : [w * 0.43, h * 0.43];
  x.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, k = i % 2 ? r : R; const px = cx + Math.cos(a) * k[0], py = cy + Math.sin(a) * k[1]; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
  x.closePath(); x.fillStyle = "#efeee5"; x.fill();
  x.beginPath(); x.ellipse(cx, cy, r[0] - 10, r[1] - 10, 0, 0, 7); x.fillStyle = "#c7655b"; x.fill(); x.strokeStyle = "#8f3f37"; x.lineWidth = 6; x.stroke();
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle";
  if (!oval) { ajustar(x, txt, 900, 120, w * 0.72); x.fillText(txt, cx, cy + 6); }
  else {
    ajustar(x, "FLETE", 900, 96, w * 0.56); x.fillText("FLETE", cx, cy - 42); ajustar(x, "GRATIS", 900, 96, w * 0.62); x.fillText("GRATIS", cx, cy + 50);
    // el camioncito
    x.fillRect(cx - w * 0.33, cy - 18, 54, 34); x.fillRect(cx - w * 0.33 + 56, cy - 4, 24, 20);
  }
}
const STK_T = {};
const texSticker = (txt) => (STK_T[txt] ??= lienzo(txt === "FLETE GRATIS" ? 420 : 300, 300, (x, w, h) => dibujarSticker(x, w, h, txt, txt === "FLETE GRATIS")));
function crearSticker(txt, d = 0.3) {
  const oval = txt === "FLETE GRATIS", tex = texSticker(txt);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(oval ? d * 1.4 : d, d), new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.5, roughness: 0.5, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.12 }));
  m.castShadow = false; m.receiveShadow = true; m.userData.txt = txt;
  return m;
}
// el rollo de stickers en la mano de Nico
const rollo = new THREE.Group(); scene.add(rollo);
{ const c = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 20), mat(0xc7655b, 0.5)); c.rotation.x = Math.PI / 2; rollo.add(c); const n = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.075, 12), M.cr); n.rotation.x = Math.PI / 2; rollo.add(n); const lg = mesh(new THREE.BoxGeometry(0.06, 0.004, 0.065), mat(0xc7655b, 0.5), 0.04, -0.058, 0); lg.rotation.z = -0.3; rollo.add(lg); sombras(rollo); }
// ---- LOS PEDIDOS: un pallet con un bloque de 4 capas de 2 × 3 cajas (una malla con la cara de cada caja dibujada); el
// frente (+z) con las etiquetas de producto ----
const PED = { w: 0.9, h: 1.2, d: 0.96, base: 0.15 };
const frenteT = (prods) => lienzo(1024, 1400, (x, w, h) => { for (let k = 0; k < 4; k++) for (let i = 0; i < 2; i++) { x.save(); x.translate(i * 512, k * 350); caraCaja(x, 512, 350, prods[(k * 2 + i) % prods.length]); x.restore(); x.strokeStyle = "#8f6f42"; x.lineWidth = 8; x.strokeRect(i * 512 + 4, k * 350 + 4, 504, 342); } });
const ladoPedT = lienzo(960, 1200, (x, w, h) => { for (let k = 0; k < 4; k++) for (let i = 0; i < 3; i++) { x.fillStyle = (i + k) % 2 ? "#c9a46b" : "#c29c62"; x.fillRect(i * 320, k * 300, 320, 300); x.strokeStyle = "#8f6f42"; x.lineWidth = 8; x.strokeRect(i * 320 + 4, k * 300 + 4, 312, 292); x.fillStyle = "#b08a52"; x.fillRect(i * 320 + 4, k * 300 + 120, 312, 50); } });
const techoPedT = lienzo(900, 960, (x, w, h) => { for (let i = 0; i < 2; i++) for (let k = 0; k < 3; k++) { x.fillStyle = (i + k) % 2 ? "#c9a46b" : "#c29c62"; x.fillRect(i * 450, k * 320, 450, 320); x.strokeStyle = "#8f6f42"; x.lineWidth = 8; x.strokeRect(i * 450 + 4, k * 320 + 4, 442, 312); x.fillStyle = "#b08a52"; x.fillRect(i * 450 + 200, k * 320 + 4, 50, 312); } });
const FRENTES = { a: frenteT(["aceite", "arroz", "fideos", "azucar"]), b: frenteT(["arroz", "arroz", "aceite", "aceite"]), c: frenteT(["fideos", "azucar", "arroz", "fideos"]) };
const matPed = (fr) => [matTex(ladoPedT), matTex(ladoPedT), matTex(techoPedT), mat(C.kraft, 0.9), new THREE.MeshStandardMaterial({ map: FRENTES[fr], roughness: 0.8, emissive: 0xffffff, emissiveMap: FRENTES[fr], emissiveIntensity: 0.1 }), matTex(ladoPedT)];
function crearPedido(fr, stickers) {
  const g = new THREE.Group(); g.add(crearPallet());
  const b = new THREE.Mesh(new THREE.BoxGeometry(PED.w, PED.h, PED.d), matPed(fr)); b.position.y = PED.base + PED.h / 2; b.castShadow = b.receiveShadow = true; g.add(b);
  // los stickers: [texto, capa (0 abajo), columna (0 izquierda), "frente" | "techo"]
  const stk = stickers.map(([txt, capa, col, cara]) => {
    const s = crearSticker(txt, cara === "techo" ? 0.42 : 0.3);
    if (cara === "techo") { s.rotation.x = -Math.PI / 2; s.rotation.z = (col - 0.5) * 0.5; s.position.set((col - 0.5) * 0.3, PED.base + PED.h + 0.004, (capa - 1) * 0.3); }
    else { s.position.set((col - 0.5) * PED.w / 2, PED.base + 0.15 + capa * 0.3, PED.d / 2 + 0.004); s.rotation.z = (col ? 1 : -1) * 0.12; }
    s.userData.cara = cara; g.add(s); return s;
  });
  g.userData = { stk };
  return g;
}
const matTex = (t, r = 0.85) => new THREE.MeshStandardMaterial({ map: t, roughness: r });
// el muelle: el pedido de Graciela (G) y el de Héctor (H) adelante; atrás, los del mes (todos con sus stickers)
const PG = { x: 4.45, z: -6.2 }, PH = { x: 6.35, z: -6.2 };
const pedG = crearPedido("a", [["−10 %", 2, 0, "frente"], ["−10 %", 1, 0, "techo"]]);
const pedH = crearPedido("b", [["−15 %", 2, 1, "frente"], ["FLETE GRATIS", 1, 0, "frente"], ["−15 %", 1, 1, "techo"]]);
pedG.position.set(PG.x, DEP_Y, PG.z); pedH.position.set(PH.x, DEP_Y, PH.z); scene.add(pedG, pedH);
const OTROS = [];
{
  const lista = [[2.55, -6.2, "c", [["−12 %", 2, 1, "frente"], ["−12 %", 0, 0, "techo"]]], [2.55, -8.1, "a", [["FLETE GRATIS", 2, 0, "frente"], ["−10 %", 1, 1, "techo"]]],
    [4.45, -8.1, "b", [["−15 %", 1, 0, "frente"], ["−15 %", 1, 0, "techo"], ["FLETE GRATIS", 2, 1, "techo"]]], [6.35, -8.1, "c", [["−10 %", 2, 1, "frente"], ["−10 %", 2, 1, "techo"]]],
    [2.55, -10.0, "b", [["−15 %", 2, 0, "frente"], ["−12 %", 1, 0, "techo"]]], [4.45, -10.0, "c", [["−10 %", 1, 1, "frente"], ["FLETE GRATIS", 1, 1, "techo"]]], [6.35, -10.0, "a", [["−12 %", 2, 0, "frente"], ["−12 %", 1, 1, "techo"]]]];
  for (const [x, z, fr, st] of lista) { const p = crearPedido(fr, st); p.position.set(x, DEP_Y, z); scene.add(p); OTROS.push(p); }
}
const PEDIDOS = [pedG, pedH, ...OTROS];
// ---- EL PODIO DE LA OFICINA (P4, P5, Q4, C): la pila de VENTAS (cajas) y la pila de GANANCIA (fajos de billetes) con la
// marca de octubre ----
const VEN = { x: -0.5, z: 0.62 }, GAN = { x: 0.8, z: 0.62 }, RUBP = { x: 0.14, z: 0.1 };
const PLINTO = 0.35, FAJO = { w: 0.36, h: 0.077, d: 0.2 };
const PODIO = new THREE.Group(); OF.add(PODIO);
for (const P of [VEN, GAN]) { PODIO.add(caja(0.6, PLINTO, 0.5, M.navy3, P.x, PLINTO / 2, P.z, 0.03)); PODIO.add(caja(0.62, 0.03, 0.52, M.g, P.x, PLINTO - 0.01, P.z, 0.01)); }
const ventas = [];
for (let i = 0; i < 5; i++) { const c = crearCaja(["aceite", "arroz", "fideos", "azucar", "aceite"][i]); c.position.set(VEN.x, PLINTO + CJA.h / 2 + i * (CJA.h + 0.003), VEN.z); c.rotation.y = (i % 2 ? 1 : -1) * 0.04; PODIO.add(c); ventas.push(c); }
const VEN_TOPE = PLINTO + 5 * (CJA.h + 0.003);
const placaRecT = lienzo(520, 150, (x, w, h) => { x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(6, 6, w - 12, h - 12, 30); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 96); x.fillText("RÉCORD", w / 2, h / 2 + 6); });
const placaRec = plano(0.42, 0.12, placaRecT, VEN.x, VEN_TOPE - 0.16, VEN.z + CJA.d / 2 + 0.012, true); PODIO.add(placaRec);
const M_NAVY_N = mat(C.navy, 0.35), M_RED_N = mat(0xb3534a, 0.4), M_G_N = mat(C.g, 0.4);
const numVentas = num3D("$ 4.800.000", 0.1, M_NAVY_N); numVentas.position.set(VEN.x + 0.12, VEN_TOPE + 0.12, VEN.z); PODIO.add(numVentas);
// los fajos: bloque crema verdoso, el canto de hojas a rayas, la faja navy de papel con "$"
const cantoT = lienzo(512, 128, (x, w, h) => { x.fillStyle = "#dfe6cf"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b9c4a6"; x.lineWidth = 3; for (let i = 6; i < h; i += 9) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } x.fillStyle = "#16243d"; x.fillRect(w * 0.4, 0, w * 0.2, h); });
const caraFajoT = lienzo(512, 300, (x, w, h) => { x.fillStyle = "#cfdcb9"; x.fillRect(0, 0, w, h); x.strokeStyle = "#8fa37a"; x.lineWidth = 10; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = "#a9bb92"; x.beginPath(); x.arc(w * 0.25, h / 2, 60, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.fillRect(w * 0.4, 0, w * 0.2, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 110); x.fillText("$", w / 2, h / 2 + 4); });
const FAJO_M = [matTex(cantoT, 0.9), matTex(cantoT, 0.9), matTex(caraFajoT, 0.85), matTex(caraFajoT, 0.85), matTex(cantoT, 0.9), matTex(cantoT, 0.9)];
const FAJO_G = rbox(FAJO.w, FAJO.h, FAJO.d, 0.01, 2);
const fajos = [];
semilla = 5;
for (let i = 0; i < 10; i++) { const f = new THREE.Mesh(FAJO_G, FAJO_M); f.castShadow = f.receiveShadow = true; f.position.set(GAN.x + (az() - 0.5) * 0.03, PLINTO + FAJO.h / 2 + i * (FAJO.h + 0.002), GAN.z + (az() - 0.5) * 0.03); f.rotation.y = (az() - 0.5) * 0.25; PODIO.add(f); fajos.push(f); }
const OCT_H = 9.2 * (FAJO.h + 0.002);   // la marca de octubre ($ 615.000) = 9,2 fajos
const marcaOct = new THREE.Group(); PODIO.add(marcaOct);
{
  const w = 0.46, d = 0.3, h = OCT_H, e = 0.018, gm = new THREE.MeshBasicMaterial({ color: C.gd, toneMapped: false });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) marcaOct.add(cajaS(e, h, e, gm, sx * w / 2, h / 2, sz * d / 2));
  for (const sz of [-1, 1]) marcaOct.add(cajaS(w + e, e * 1.6, e * 1.6, gm, 0, h, sz * d / 2));
  for (const sx of [-1, 1]) marcaOct.add(cajaS(e * 1.6, e * 1.6, d + e, gm, sx * w / 2, h, 0));
  marcaOct.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  const octT = lienzo(640, 150, (x, W, H) => { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(4, 4, W - 8, H - 8, 26); x.fill(); x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.stroke(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 56); x.fillText("Octubre: $ 615.000", W / 2, H / 2 + 4); });
  const et = plano(0.46, 0.108, octT, 0, h + 0.075, d / 2 + 0.01, true); marcaOct.add(et); marcaOct.userData.et = et;
  marcaOct.position.set(GAN.x, PLINTO, GAN.z);
}
const numGan1 = num3D("$ 333.700", 0.075, M_RED_N), numGan2 = num3D("$ 660.500", 0.085, M_G_N);
PODIO.add(numGan1, numGan2);
// el rollo de stickers y la caja de notificaciones no van en el podio; el podio solo se ve en P4, P5, Q4 y C
