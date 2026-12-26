// =====================================================================================================
// PANTALLAS: insertos a pantalla completa pegados a la cámara. Datos y precios: fuentes.md
// =====================================================================================================
// un rectángulo plano de esquinas redondas (rbox no puede: el radio queda limitado por el espesor)
const rplano = (w, h, _d, r) => { r = Math.min(r, w / 2, h / 2); const s = new THREE.Shape(), X = -w / 2, Y = -h / 2; s.moveTo(X + r, Y); s.lineTo(X + w - r, Y); s.absarc(X + w - r, Y + r, r, -Math.PI / 2, 0); s.lineTo(X + w, Y + h - r); s.absarc(X + w - r, Y + h - r, r, 0, Math.PI / 2); s.lineTo(X + r, Y + h); s.absarc(X + r, Y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(X, Y + r); s.absarc(X + r, Y + r, r, Math.PI, Math.PI * 1.5); return new THREE.ShapeGeometry(s, 10); };
function crearFondoInserto(g, tipo = "navy") {
  if (tipo === "mesa") { const tx = mantelT.clone(); tx.needsUpdate = true; tx.repeat.set(1400 / 330, 2400 / 330); const b = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); b.position.z = -0.06; g.add(b); return; }
  { const b = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0x3c5f98 })); b.position.z = -0.06; g.add(b); return; }
  const oscuro = false;
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: oscuro ? 0x0b1220 : 0x16243d })); bg.position.z = -0.06; g.add(bg);
  const mos = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 700 / PXK), new THREE.MeshBasicMaterial({ color: oscuro ? 0x241a14 : 0x4a3628 })); mos.position.set(0, -900 / PXK, -0.058); g.add(mos);
  const fil = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 24 / PXK), new THREE.MeshBasicMaterial({ color: oscuro ? 0x2a6a10 : 0x5ce611 })); fil.position.set(0, -560 / PXK, -0.057); g.add(fil);
}
function crearCelInserto(IW, IH, cx, cy, marcoR = 30) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(rplano((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(rplano((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(IW / PXK, IH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
  const brillo = new THREE.Mesh(rplano((IW + 2 * marcoR - 10) / PXK, (IH + 2 * marcoR - 10) / PXK, 0.005, 76 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); brillo.position.set((cx - 540 - 3) / PXK, (960 - cy + 3) / PXK, -0.035); g.add(brillo);
  const cam = new THREE.Mesh(new THREE.CircleGeometry(Math.max(8, marcoR * 0.35) / PXK, 20), new THREE.MeshBasicMaterial({ color: 0x050a14 })); cam.position.set((cx - 540) / PXK, (960 - cy + IH / 2 + marcoR * 0.5) / PXK, -0.019); g.add(cam);
  return { g, tex, IW, IH };
}
const G_ = "#5ce611", GD_ = "#3fa60a", NV = "#0b1220", NV2 = "#16243d", NV3 = "#1f3254", CR_ = "#efeee5", GR_ = "#4a5568";
function chipTx(x, txt, X, Y, px, fondo, tinta, al = "left") {
  x.font = F(900, px); const w = x.measureText(txt).width + px * 0.9, h = px * 1.45;
  const X0 = al === "right" ? X - w : X; x.fillStyle = fondo; rr(x, X0, Y - h / 2, w, h, h / 2);
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X0 + w / 2, Y + px * 0.04); x.textAlign = "left"; return w;
}
const popS = (t, a, d = 0.2) => 0.85 + 0.15 * bk(sg(t, a, a + d));
const entra = (x, t, a, cy, W, dibujo) => { if (t < a) return; const k = eo(sg(t, a, a + 0.18)); x.save(); x.globalAlpha = k; x.translate(0, (1 - k) * 30); dibujo(); x.restore(); };

const INSERTOS = {}, CLV = {};
function crearInserto(nombre, IW, IH, cx, cy, tipo) {
  const I = { g: new THREE.Group() }; crearFondoInserto(I.g, tipo); const c = crearCelInserto(IW, IH, cx, cy, 32); I.g.add(c.g); I.tex = c.tex; I.IW = IW; I.IH = IH;
  let n = 0; const L = []; I.g.traverse((o) => { if (o.isMesh) { o.updateWorldMatrix(true, false); L.push(o); } });
  L.sort((a, b) => a.getWorldPosition(_m).z - b.getWorldPosition(new THREE.Vector3()).z).forEach((o) => (o.userData.orden = n++));
  pegarACamara(I.g, camera, 10); I.g.visible = false; INSERTOS[nombre] = I; return I;
}
crearInserto("carta", 880, 1210, 540, 760, "mesa");
crearInserto("raul", 880, 1300, 540, 940, "navy");
crearInserto("tira", 880, 1300, 540, 940, "navy");
crearInserto("resumen", 880, 1400, 540, 880, "navy");
function ponerInserto(nombre, dibujo, t, zoom = 1) {
  const I = INSERTOS[nombre], k = halfK(); I.g.visible = true; I.g.position.set(0, 0, -1); I.g.scale.setScalar(k * PXK * zoom);
  const c = Math.round(t * 30); if (CLV[nombre] !== c) { CLV[nombre] = c; const x = I.tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; dibujo(x, I.IW, I.IH, t); I.tex.needsUpdate = true; }
}
const cabT = (x, W, a, b, H = 230) => { x.fillStyle = NV2; x.fillRect(0, 0, W, H); x.fillStyle = G_; x.fillRect(0, H, W, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = G_; x.font = F(800, 54); x.fillText(a, 48, 72); x.fillStyle = CR_; x.font = F(900, 92); x.fillText(b, 46, 156); };
const chipC = (x, txt, X, Y, px, fondo, tinta) => chipTx(x, txt, X, Y, px, fondo, tinta);
// Q2 · la carta en el celular de la mesa: descuenta, se apaga y se cierra; los de abajo suben (los avisos y el rótulo van AFUERA del celular)
const CARTA_R = [["Entrecot", "$ 950"], ["Tira de asado", "$ 800"], ["Vacío", "$ 850"], ["Provoleta", "$ 450"], ["Flan", "$ 280"], ["Ensalada", "$ 480"]];
function dibCarta(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  const off = sg(t, T.gris, T.gris + 0.12), cie = eio(sg(t, T.cierra, T.cierra + 0.4)), h1 = 252, h = 175, n = t < T.baja2 ? 3 : t < T.gris ? 2 : 0;
  let y = 254;
  CARTA_R.forEach(([a, p], i) => {
    const alto = i ? h : h1 * (1 - cie); if (alto < 3) return;
    if (i === 5 && cie <= 0) return;   // la ensalada recién se ve cuando sube la lista
    x.save(); x.beginPath(); x.rect(0, y, W, alto); x.clip(); const g = i ? 0 : off;
    x.globalAlpha = i ? 1 : 1 - 0.75 * sg(t, T.cierra + 0.1, T.cierra + 0.4);
    x.fillStyle = g ? "#c9c6b6" : "#ffffff"; x.strokeStyle = g ? "#a9a698" : i ? "#b4b2a3" : GD_; x.lineWidth = 6; x.beginPath(); x.roundRect(26, y + 7, W - 52, (i ? h : h1) - 15, 30); x.fill(); x.stroke();
    x.fillStyle = g ? "#6b7280" : NV; x.textBaseline = "middle"; x.textAlign = "left"; ajustar(x, a, 900, 80, 470); const yy = y + (i ? h / 2 + 2 : 80); x.fillText(a, 64, yy); x.textAlign = "right"; x.font = F(800, 72); x.fillText(p, W - 62, yy); x.textAlign = "left";
    if (!i) { const s = 0.88 + 0.12 * bk(sg(t, T.baja2, T.baja2 + 0.2)); x.save(); x.translate(62, y + 180); if (t >= T.baja2) x.scale(s, s); chipTx(x, g ? "se terminó" : `quedan ${n}`, 0, 0, 70, g ? "#6b7280" : t >= T.baja2 ? "#f2c94c" : G_, g ? "#ffffff" : NV); x.restore(); }
    x.restore(); y += alto;
  });
  cabT(x, W, "Parrilla Raúl", "Carta · Mesa 5");
}
// Q3 · el celular de Raúl
function dibRaul(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Parrilla Raúl", "Hoy, 22:14");
  x.fillStyle = "#c7655b"; rr(x, 26, 276, W - 52, 560, 46); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#ffffff"; x.font = F(900, 136); x.fillText("Entrecot", 72, 394); x.font = F(800, 92); x.fillText("se terminó", 74, 536); x.font = F(900, 210); x.fillText("22:13", 64, 706);
  [["Tira de asado", "quedan 9"], ["Vacío", "quedan 5"]].forEach(([a, b], i) => { const y = 866 + i * 208; x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(26, y, W - 52, 188, 34); x.fill(); x.stroke(); x.fillStyle = NV; ajustar(x, a, 900, 66, 390); x.fillText(a, 62, y + 97); chipTx(x, b, W - 60, y + 95, 56, G_, NV, "right"); });
}
function dibTira(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Parrilla Raúl", "Hoy, 22:14");
  x.fillStyle = "#c9c6b6"; rr(x, 26, 266, W - 52, 176, 34); x.fillStyle = "#6b7280"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 60); x.fillText("Entrecot", 62, 356); x.font = F(800, 48); x.textAlign = "right"; x.fillText("se terminó 22:13", W - 60, 356); x.textAlign = "left";
  const s = 0.94 + 0.06 * bk(sg(t, T.q3t, T.q3t + 0.18)); x.save(); x.translate(W / 2, 760); x.scale(s, s); x.translate(-W / 2, -760);
  x.fillStyle = G_; rr(x, 26, 470, W - 52, 580, 46); x.fillStyle = NV; x.font = F(900, 116); x.fillText("Tira", 72, 590); x.fillText("de asado", 72, 722); x.textAlign = "right"; x.font = F(900, 104); x.fillText("$ 800", W - 70, 590); x.textAlign = "left"; x.fillStyle = NV; rr(x, 66, 830, W - 132, 172, 86); x.fillStyle = G_; x.font = F(900, 92); x.fillText("Disponible", 118, 920); tilde(x, W - 172, 920, 78, G_, 20); x.restore();
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(26, 1080, W - 52, 188, 34); x.fill(); x.stroke(); x.fillStyle = NV; x.font = F(900, 66); x.fillText("Vacío", 62, 1177); chipTx(x, "quedan 5", W - 60, 1175, 56, G_, NV, "right");
}
// Q4 · domingo: qué se terminó, a qué hora, y la próxima compra
function dibResumen(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Qué se terminó", "el sábado");
  [["Entrecot", "24 porciones", "22:13", true], ["Provoleta", "20 porciones", "23:25", true], ["Vacío", "sobraron 2", "", false]].forEach(([a, b, c, r], i) => {
    const y = 262 + i * 232, H1 = 214; x.fillStyle = "#ffffff"; x.strokeStyle = r ? "#c7655b" : GD_; x.lineWidth = 8; x.beginPath(); x.roundRect(28, y, W - 56, H1, 36); x.fill(); x.stroke(); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = NV; ajustar(x, a, 900, 80, 380); x.fillText(a, 66, y + 72); x.font = F(700, 52); x.fillStyle = GR_; x.fillText(b, 68, y + 156);
    x.textAlign = "right"; if (r) { x.font = F(900, 130); x.fillStyle = "#b04a40"; x.fillText(c, W - 62, y + 112); } else tilde(x, W - 140, y + 108, 92, GD_, 22); x.textAlign = "left"; });
  const u = sg(t, T.compra, T.compra + 0.22); x.fillStyle = u > 0 ? G_ : "#ffffff"; x.strokeStyle = u > 0 ? G_ : "#b4b2a3"; x.lineWidth = 8; x.beginPath(); x.roundRect(28, 972, W - 56, 396, 44); x.fill(); x.stroke(); x.fillStyle = NV; x.textAlign = "center"; ajustar(x, "Próxima compra: entrecot", 800, 62, W - 130); x.fillText("Próxima compra: entrecot", W / 2, 1042);
  if (u <= 0) { x.font = F(900, 210); x.fillText("24", W / 2, 1220); } else { x.font = F(900, 150); x.fillStyle = "rgba(11,18,32,0.72)"; x.fillText("24", 210, 1224); x.fillStyle = NV; x.fillRect(338, 1212, 110, 22); x.beginPath(); x.moveTo(436, 1178); x.lineTo(498, 1223); x.lineTo(436, 1268); x.fill(); const s = 0.8 + 0.2 * bk(u); x.save(); x.translate(656, 1218); x.scale(s, s); x.font = F(900, 220); x.fillText("32", 0, 0); x.restore(); } x.textAlign = "left";
}
