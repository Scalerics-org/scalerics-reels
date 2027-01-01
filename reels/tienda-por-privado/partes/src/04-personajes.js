
// LOS PERSONAJES: Paola, Mica, Graciela, Walter (los de tienda-cambio) y los ocho de la fila
// LOS PERSONAJES: Paola y Mica (las de tienda-cambio), los tres Reyes y el camello
// =====================================================================================================
const paola = crearPersonaje({ ...DEFECTO, nombre: "Paola", mejillasBajas: true, piel: PIEL.media, pelo: 0x2a1a12, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x22160f, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.g, mangas: "largas", cuello: MARCA.g, cuelloBotones: false, cuelloAlto: 0.07, pantalon: MARCA.navy2, zapatos: MARCA.cr, aros: MARCA.cr,
  labiosPegados: true, labios: 0xa8524f, mejillas: 0xd08470, panza: 1.0, nariz: 0.048, alto: 1.0, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const mica = crearPersonaje({ ...DEFECTO, nombre: "Mica", mejillasBajas: true, piel: PIEL.clara, pelo: 0x8a5a34, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x6a4428, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.08, chaleco: { color: MARCA.cr2, botones: MARCA.navy3 },
  pantalon: 0x3a3f4a, zapatos: 0xa9743f, labiosPegados: true, labios: 0xb35a5a, mejillas: 0xe8968a, panza: 0.96, nariz: 0.045, alto: 0.95, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "TorusGeometry" && Math.abs((o.geometry.parameters.radius || 0) - 0.075) < 0.001) o.scale.multiplyScalar(1.12); });
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "LatheGeometry" && o.material.color && o.material.color.getHex() === MARCA.cr2) { o.scale.x *= 1.035; o.scale.z *= 1.035; } });
{ const pn = mica.poner; mica.poner = (p) => { pn(p); for (const b of mica.brazos) b.bola.scale.multiplyScalar(1.2); }; }   // (r3) el hombro de la manga más grande: tapa el borde del chaleco (asomaban astillas crema)
{ const cr2 = new THREE.Color(MARCA.cr2).getHex(), cr2o = new THREE.Color(MARCA.cr2).multiplyScalar(0.8).getHex();
  mica.cuerpo.traverse((o) => {
    if (!o.isMesh || !o.material || !o.material.color) return;
    const h = o.material.color.getHex();
    if (o.geometry.type === "TorusGeometry" && Math.abs((o.geometry.parameters.radius ?? 0) - 0.075) < 1e-3) { o.visible = false; return; }   // (r3) sin las sisas: sus aros atravesaban la manga
    if (h === cr2 || h === cr2o) { o.material = o.material.clone(); o.material.polygonOffset = true; o.material.polygonOffsetFactor = 2; o.material.polygonOffsetUnits = 8; }   // el chaleco pierde contra la manga donde se cruzan
  }); }
const graciela = crearPersonaje({ ...ELENCO.clienta, sinPatillas: true, mejillasBajas: true, camisa: 0xb9cde0, cuello: MARCA.cr, pantalon: MARCA.navy3, zapatos: 0x6b3f2e, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const walter = crearPersonaje({ ...ELENCO.walter, corbata: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
walter.campera.traverse((o) => { if (o.geometry && (o.geometry.type === "TorusGeometry" || o.geometry.type === "CylinderGeometry")) o.visible = false; });   // (r1) ni el ruedo ni el cuello navy: se cruzaban con el buzo en puntas
graciela.cabeza.children.filter((o) => o.isMesh && Math.abs(o.scale.y - 0.07) < 0.005 && Math.abs(o.scale.x - 0.011) < 0.002).forEach((o) => { o.visible = false; });   // el puente de los anteojos (se metía en el lente)
// ---- LA FILA: ocho del elenco con ropa de la paleta (nadie de verde), las manos vacías ----
const GRIS = 0x9aa3b0;
const SIN = { franja: null, delantal: null, delantalBorde: null, chaleco: null, auriculares: null, boina: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] };
const EXTRAS = [
  ["oscar", { camisa: MARCA.cr2, cuello: MARCA.cr2, pantalon: MARCA.navy2 }], ["carolina", { peinado: "coletaAlta", sinFlequillo: true, camisa: GRIS, cuello: MARCA.cr }],
  ["sergio", { cortoMechas: true, camisa: MARCA.cr, campera: { color: 0x3f5f8f, cuello: MARCA.cr, cierre: MARCA.navy2, abierta: true } }], ["vero", { campera: { color: MARCA.navy3, cuello: MARCA.cr, cierre: MARCA.navy2, abierta: true } }],
  ["joaco", { camisa: MARCA.cr2, cuello: MARCA.navy3 }], ["lorena", { camisa: MARCA.navy2, cuello: null, pantalon: MARCA.navy, peinado: "coletaAlta", sinFlequillo: true }],
  ["jimena", { camisa: 0xb9cde0, cuello: MARCA.cr, pantalon: 0x3a3f4a }], ["alicia", { camisa: GRIS, cuello: MARCA.navy2, aros: MARCA.cr }],
].map(([k, ropa]) => crearPersonaje({ ...ELENCO[k], ...SIN, ...ropa }));
for (const e of EXTRAS) if (e.campera) e.campera.scale.set(1.05, 1, 1.05);   // (r2) la remera asomaba en puntas por la campera
const TODOS = [paola, mica, graciela, walter, ...EXTRAS];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const b of mica.brazos) b.puno.material = mat(MARCA.cr, 0.6);   // (r2) puños crema: la manga navy se perdía contra la tapa
// Paola despeinada (P3 y P4): mechones sueltos que salen del rodete y de la frente
const DESPEINE = new THREE.Group(); paola.cabeza.add(DESPEINE);
for (const [p, r] of [[[[0.05, 0.6, 0.1], [0.12, 0.68, 0.14], [0.2, 0.66, 0.2]], 0.011], [[[-0.08, 0.59, 0.1], [-0.17, 0.67, 0.1], [-0.25, 0.62, 0.15]], 0.011], [[[0.1, 0.55, 0.19], [0.17, 0.5, 0.27], [0.19, 0.41, 0.29]], 0.012], [[[-0.04, 0.56, 0.21], [-0.1, 0.52, 0.29], [-0.13, 0.45, 0.3]], 0.011], [[[0.02, 0.68, -0.14], [0.09, 0.78, -0.16], [0.17, 0.79, -0.1]], 0.012], [[[-0.03, 0.68, -0.14], [-0.12, 0.76, -0.12], [-0.2, 0.72, -0.08]], 0.011], [[[0.24, 0.42, 0.05], [0.33, 0.38, 0.09], [0.35, 0.28, 0.1]], 0.011], [[[-0.25, 0.42, 0.04], [-0.33, 0.35, 0.08], [-0.34, 0.26, 0.09]], 0.011]]) { const m = tuboVar(p.map((q, i) => (i ? q.map((v, j) => lerp(p[0][j], v, 0.82)) : q.map((v, j) => (p[0][1] > 0.65 && p[0][2] < 0 ? v : (v - (j === 1 ? CCY : 0)) * 0.84 + (j === 1 ? CCY : 0))))), [r * 0.75, r * 0.65, r * 0.15], 0x2a1a12, { nu: 20, nv: 8 }); m.castShadow = true; DESPEINE.add(m); }
// el celular de Graciela (funda crema), con cámara en la espalda
const pantG = lienzo(600, 1110, () => {});
const CEL_K = 1.55, CEL_H = 0.162 * CEL_K;
const conCamara = (c) => { const k = CEL_K, m = mesh(rbox(0.03 * k, 0.03 * k, 0.006, 0.008, 2), M.navy, -0.018 * k, 0.055 * k, -0.009); c.add(m); for (const [x, y] of [[-0.024, 0.061], [-0.012, 0.049]]) { const l = mesh(new THREE.CylinderGeometry(0.005 * k, 0.005 * k, 0.004, 16).rotateX(Math.PI / 2), M.gris, x * k, y * k, -0.0135); c.add(l); } return c; };
const celG = conCamara(crearCelular(pantG, MARCA.cr, 0.08 * CEL_K, CEL_H)); scene.add(celG);
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };


// ================= PANTALLAS =================
const tarjetaBlanca = (x, X, Y, W, H, r = 28, borde = null, lw = 6) => { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
const caj = (x, X, Y, W, H, fondo, r = 30, borde = null, lw = 6) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
const txt = (x, t, X, Y, peso, px, color, ancho = 900, al = "center") => { x.textAlign = al; x.textBaseline = "middle"; x.fillStyle = color; ajustar(x, t, peso, px, ancho); x.fillText(t, X, Y); };
const cabCel = (x, w, t1) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 116); x.fillStyle = "#5ce611"; x.fillRect(0, 116, w, 8); txt(x, t1, 30, 62, 800, 46, "#efeee5", w - 60, "left"); };
// la foto de la lámpara luna (dibujada)
function fotoLuna(x, cx, cy, r) {
  const g = x.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 1.9); g.addColorStop(0, "rgba(255,217,154,0.55)"); g.addColorStop(1, "rgba(255,217,154,0)"); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r * 1.9, 0, 7); x.fill();
  x.fillStyle = "#b08c5a"; x.beginPath(); x.roundRect(cx - r * 0.55, cy + r * 0.9, r * 1.1, r * 0.3, r * 0.08); x.fill();
  x.fillStyle = "#fbf0d2"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  for (const [a, b, c] of [[-0.35, -0.3, 0.22], [0.3, -0.45, 0.14], [0.35, 0.15, 0.26], [-0.25, 0.4, 0.17], [-0.62, 0.1, 0.1], [0.05, 0.02, 0.1], [0.05, 0.68, 0.11]]) { x.fillStyle = "rgba(200,172,112,0.55)"; x.beginPath(); x.arc(cx + a * r, cy + b * r, c * r, 0, 7); x.fill(); }
}
const BOT = (x, w, y, h, t, on, px = 62) => { caj(x, 26, y, w - 52, h, on ? "#3fa60a" : "#5ce611", 34, "#0b1220", on ? 12 : 6); txt(x, t, w / 2, y + h / 2 + 3, 900, px, "#0b1220", w - 100); };
let claveG = "";
// modo: ficha (on = Comprar apretado) · entrega (sel = retiro marcado, on = Pagar apretado) · pagado
function dibujarCelG(modo, sel = 0, on = 0) {
  const w = 600, h = 1110, { x } = pantG.userData, clave = `${modo}|${sel}|${on}`; if (clave === claveG) return; claveG = clave;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cabCel(x, w, modo === "ficha" ? "Casa Pao" : modo === "entrega" ? "Tu compra" : "Casa Pao");
  if (modo === "ficha") {
    caj(x, 26, 148, w - 52, 330, "#16243d", 30); fotoLuna(x, w / 2, 292, 108);
    txt(x, "Lámpara luna", 34, 532, 800, 62, "#0b1220", w - 60, "left");
    txt(x, "$ 1.590", 30, 652, 900, 158, "#2f8206", w - 56, "left");
    txt(x, "Envío a Montevideo: $ 190", 34, 772, 700, 50, "#0b1220", w - 64, "left"); txt(x, "Quedan 12", 34, 846, 800, 54, "#1f3254", w - 60, "left");
    BOT(x, w, 916, 150, "Comprar", on, 78);
  } else if (modo === "entrega") {
    txt(x, "¿Cómo lo querés?", 34, 206, 800, 60, "#0b1220", w - 60, "left");
    const op = (y, a, b, m) => { caj(x, 26, y, w - 52, 196, m ? "#d5f5bf" : "#ffffff", 30, m ? "#3fa60a" : "#b4b2a3", m ? 12 : 5); x.strokeStyle = "#16243d"; x.lineWidth = 8; x.beginPath(); x.arc(96, y + 98, 34, 0, 7); x.stroke(); if (m) { x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(96, y + 98, 34, 0, 7); x.fill(); tilde(x, 96, y + 100, 38, "#ffffff", 10); } txt(x, a, 160, y + 66, 900, 56, "#0b1220", 390, "left"); txt(x, b, 160, y + 136, 700, 50, m ? "#2f8206" : "#1f3254", 390, "left"); };
    op(262, "Envío", "$ 190", false); op(482, "Retiro en el local", "sin costo", !!sel);
    txt(x, "Total", 34, 790, 800, 62, "#0b1220", 200, "left"); txt(x, "$ 1.590", w - 34, 790, 900, 92, "#0b1220", 380, "right");
    BOT(x, w, 880, 160, "Pagar", on, 84);
  } else {
    x.fillStyle = "#5ce611"; x.fillRect(0, 124, w, h - 124); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 370, 128, 0, 7); x.fill(); tilde(x, w / 2, 380, 148, "#5ce611"); txt(x, "Pagado", w / 2, 612, 900, 138, "#0b1220", w - 50);
    txt(x, "Retirá tu lámpara", w / 2, 760, 800, 58, "#0b1220", w - 50); txt(x, "mañana desde", w / 2, 834, 800, 58, "#0b1220", w - 50); txt(x, "las 10:00", w / 2, 918, 900, 80, "#0b1220", w - 50);
  }
  pantG.needsUpdate = true;
}
// el pulso verde de cada toque (en px de la pantalla), pegado al celular
const PULSO = new THREE.Group(); celG.add(PULSO);
{ const a = new THREE.Mesh(new THREE.RingGeometry(0.72, 1, 40), new THREE.MeshBasicMaterial({ color: C.g, transparent: true, depthWrite: false, toneMapped: false })), b = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.1, 40), new THREE.MeshBasicMaterial({ color: C.navy, transparent: true, depthWrite: false })); PULSO.add(b, a); }
function ponerPulso(t, toques) { PULSO.visible = false; for (const [t0, X, Y] of toques) { const u = sg(t, t0 - 0.16, t0 + 0.02); if (u > 0 && u < 1) { PULSO.visible = true; PULSO.position.set((X / 600 - 0.5) * (0.08 * CEL_K - 0.004), (0.5 - Y / 1110) * (CEL_H - 0.006), 0.0085); PULSO.scale.setScalar(lerp(0.004, 0.0074, eo(u))); PULSO.children.forEach((m) => (m.material.opacity = u < 0.6 ? 1 : (1 - u) / 0.4)); } } }
// ---- la tablet: "Pedidos de anoche" · 9 · Pagados · 8 envíos · 1 retiro ----
{
  const w = 800, h = 1120, { x } = pantL.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 140); x.fillStyle = "#5ce611"; x.fillRect(0, 140, w, 10); txt(x, "Pedidos de anoche", w / 2, 74, 800, 76, "#efeee5", w - 60);
  caj(x, 30, 184, w - 60, 560, "#5ce611", 44, "#0b1220", 8); txt(x, "9", w / 2, 486, 900, 560, "#0b1220");
  caj(x, 30, 778, w - 60, 130, "#16243d", 65); txt(x, "Pagados", w / 2 - 50, 846, 900, 84, "#efeee5", 500); tilde(x, w / 2 + 220, 848, 76, "#5ce611", 17);
  txt(x, "8 envíos · 1 retiro", w / 2, 1002, 800, 80, "#0b1220", w - 60); pantL.needsUpdate = true;
}
// ================= TARJETAS PEGADAS A LA CÁMARA: globos, rótulos, guías (de veterinaria-vacunas) =================
const PXK = 1000;
function crearTarjeta(Wg, H, dibujo, { fondo = "#efeee5", borde = C.navy, sombraC = 0x050a14 } = {}) {
  const tex = lienzo(Wg * 2, H * 2, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.save(); x.scale(2, 2); dibujo(x, Wg, H); x.restore(); });
  const g = new THREE.Group();
  const bordeM = new THREE.MeshBasicMaterial({ color: borde, transparent: true });
  const cuerpoM = new THREE.MeshBasicMaterial({ color: new THREE.Color(fondo), transparent: true });
  const sombraM = new THREE.MeshBasicMaterial({ color: sombraC, transparent: true });
  const w = Wg / PXK, h = H / PXK, R = Math.min(h / 2, 40 / PXK), B = 8 / PXK;
  const sombra = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), sombraM); sombra.position.set(12 / PXK, -14 / PXK, -0.016); g.add(sombra);
  const bord = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), bordeM); bord.position.z = -0.012; g.add(bord);
  const caja2 = new THREE.Mesh(rbox(w, h, 0.03, R, 4), [cuerpoM, cuerpoM, cuerpoM, cuerpoM, new THREE.MeshBasicMaterial({ map: tex, transparent: true }), cuerpoM]); g.add(caja2);
  const colaG = new THREE.Group(); g.add(colaG);
  const tri = (ancho, largo) => { const s = new THREE.Shape(); s.moveTo(-ancho / 2, 0); s.lineTo(ancho / 2, 0); s.lineTo(0, -largo); s.closePath(); return new THREE.ShapeGeometry(s); };
  const cs = new THREE.Mesh(tri(80 / PXK, 104 / PXK), sombraM); cs.position.set(12 / PXK, -8 / PXK, -0.017); colaG.add(cs);
  const cb = new THREE.Mesh(tri(80 / PXK, 104 / PXK), bordeM); cb.position.z = -0.013; cb.position.y = 6 / PXK; colaG.add(cb);
  const cc = new THREE.Mesh(tri(54 / PXK, 78 / PXK), cuerpoM); cc.position.z = 0.016; cc.position.y = 4 / PXK; colaG.add(cc);
  sombra.userData.orden = 0; cs.userData.orden = 0; bord.userData.orden = 1; cb.userData.orden = 2; cc.userData.orden = 3; caja2.userData.orden = 4;
  g.userData = { W: Wg, H, cola: colaG, tex, dibujo, fondo };
  return pegarACamara(g, camera, 40);
}
function textoSel(x, l, cx, y, px, tinta = "#0b1220") {
  const limpio = (s) => s.replace(/[[\]]/g, "");
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = l.split(/(\[[^\]]+\])/).filter(Boolean);
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else if (p.startsWith("{")) { x.fillStyle = "#c7655b"; x.fillText(p.slice(1, -1), xx, y + px * 0.04); }
    else { x.fillStyle = tinta; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
// globo de diálogo (texto grande); cab = { cv, nombre } (avatar) o { icono: "parlante", nombre }; minW = ancho mínimo
function crearGlobo(lineas, px = 80, { cab = null, minW = 0, susurro = false } = {}) {   // susurro: borde punteado
  const med = document.createElement("canvas").getContext("2d");
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const cabH = cab ? Math.round(px * 1.15) : 0, cabF = Math.max(Math.round(px * 0.6), 40);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + cabF * 2.4 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.max(minW, Math.round(anchoT + px * 1.2)), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) {
      const r = cabF * 0.78, cy = px * 0.25 + r, cx = px * 0.35 + r;
      // sin avatar
      x.fillStyle = "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2);
    }
    if (susurro) { x.strokeStyle = "#16243d"; x.lineWidth = 7; x.setLineDash([22, 15]); x.beginPath(); x.roundRect(9, 9, w - 18, h - 18, 30); x.stroke(); x.setLineDash([]); }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  }, susurro ? { borde: 0xcfcab8 } : {});
}
// el rótulo: caja navy, texto crema (o rojo apagado), borde crema
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#16243d", borde: C.cr });
}
function crearGuia() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); b.userData.orden = 0; g.add(b);
  const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.userData.orden = 1; l.position.z = 0.001; g.add(l);
  const p = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: C.cr })); p.userData.orden = 2; p.position.z = 0.002; g.add(p);
  const pb = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: C.navy })); pb.userData.orden = 1; pb.position.z = 0.0015; g.add(pb);
  g.userData = { b, l, p, pb };
  return pegarACamara(g, camera, 38);
}
const halfK = () => (2 * Math.tan((camera.fov * D2R) / 2)) / 1920;
function ponerGuia(g, x0, y0, x1, y1, u = 1) {
  g.visible = u > 0.02; if (!g.visible) return;
  const k = halfK(), { b, l, p, pb } = g.userData;
  const xe = lerp(x0, x1, u), ye = lerp(y0, y1, u), L = Math.hypot(xe - x0, ye - y0), a = Math.atan2(-(ye - y0), xe - x0);
  g.position.set(0, 0, -1); g.scale.setScalar(k);
  for (const [m, grosor] of [[b, 16], [l, 8]]) { m.position.set((x0 + xe) / 2 - 540, 960 - (y0 + ye) / 2, m.position.z); m.scale.set(L, grosor, 1); m.rotation.z = a; }
  p.position.set(xe - 540, 960 - ye, 0.002); p.scale.setScalar(u > 0.95 ? 12 : 0.001); pb.position.set(xe - 540, 960 - ye, 0.0015); pb.scale.setScalar(u > 0.95 ? 19 : 0.001);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 38 + (o.userData.orden || 0); });
}
function ponerGlobo(g, cx, cy, s, objetivo, orden = 0) {
  g.visible = s > 0.03;
  const op = cl(s / 0.85); s = Math.max(s, 0.85);
  g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = op)); });
  if (!g.visible) return;
  const k = halfK();
  const { W: Wg, H, cola } = g.userData;
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  cy = cl(cy, H / 2 + 60, 1860 - H / 2);
  g.position.set((cx - 540) * k, (960 - cy) * k, -1);
  g.scale.set(k * PXK * s, k * PXK * s, k * PXK * s);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 40 + orden * 6 + (o.userData.orden || 0); });
  cola.visible = !!objetivo;
  if (!objetivo) return;
  const [ox, oy] = objetivo;
  const lado = cl((ox - cx) / (Wg / 2), -0.8, 0.8);
  if (oy >= cy) {
    cola.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0);
    cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -1.15, 1.15);
  } else {
    cola.position.set((lado * Wg) / 2 / PXK, H / 2 / PXK - 4 / PXK, 0);
    cola.rotation.z = Math.PI - cl(Math.atan2(ox - (cx + (lado * Wg) / 2), (cy - H / 2) - oy), -1.15, 1.15);
  }
}
const _v = new THREE.Vector3();
function enPantalla(v) { _v.copy(v).project(camera); return [(_v.x + 1) * 540, (1 - _v.y) * 960]; }
const bocaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.181, 0.3))); };
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
// REGLA DE BURBUJAS (de veterinaria-vacunas): la burbuja va arriba del que habla, con su borde de abajo ~100 px sobre la
// coronilla y la cola terminando en el pelo, nunca en la cara. Si no entra (o el que habla queda cortado), se anota en
// AVISOS (prev.mjs lo imprime).
const AVISOS = [];
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250) {
  const [hx, hy] = coronillaPx(per), [mx, my] = bocaPx(per);
  const { H } = g.userData;
  const cy = hy - 100 - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, Math.max(cy, H / 2 + minY), s, [hx, hy + 6], orden);
}

