// =====================================================================================================
// PANTALLAS: insertos pegados a la cámara. Textos: fuentes.md
// =====================================================================================================
// un rectángulo plano de esquinas redondas (rbox no puede: el radio queda limitado por el espesor)
const rplano = (w, h, _d, r) => { r = Math.min(r, w / 2, h / 2); const s = new THREE.Shape(), X = -w / 2, Y = -h / 2; s.moveTo(X + r, Y); s.lineTo(X + w - r, Y); s.absarc(X + w - r, Y + r, r, -Math.PI / 2, 0); s.lineTo(X + w, Y + h - r); s.absarc(X + w - r, Y + h - r, r, 0, Math.PI / 2); s.lineTo(X + r, Y + h); s.absarc(X + r, Y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(X, Y + r); s.absarc(X + r, Y + r, r, Math.PI, Math.PI * 1.5); return new THREE.ShapeGeometry(s, 10); };
function crearFondoInserto(g, tipo = "navy") {
  if (tipo === "mesa") { const tx = mantelT.clone(); tx.needsUpdate = true; tx.repeat.set(1400 / 330, 2400 / 330); const b = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); b.position.z = -0.06; g.add(b); return; }
  { const b = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0x1f3254, toneMapped: false })); b.position.z = -0.06; g.add(b); return; }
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
crearInserto("anota", 900, 1370, 536, 1068, "navy");
for (const n of ["receta", "costo"]) crearInserto(n, 920, 1440, 536, 985, "navy");
function ponerInserto(nombre, dibujo, t, zoom = 1, dx = 0) {
  const I = INSERTOS[nombre], k = halfK(); I.g.visible = true; I.g.position.set(dx * k, 0, -1); I.g.scale.setScalar(k * PXK * zoom);
  const c = Math.round(t * 30); if (CLV[nombre] !== c) { CLV[nombre] = c; const x = I.tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; dibujo(x, I.IW, I.IH, t); I.tex.needsUpdate = true; }
}
const cabT = (x, W, a, b, H = 236) => { x.fillStyle = NV2; x.fillRect(0, 0, W, H); x.fillStyle = G_; x.fillRect(0, H, W, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = G_; x.font = F(800, 54); x.fillText(a, 48, 72); x.fillStyle = CR_; ajustar(x, b, 900, 92, W - 92); x.fillText(b, 46, 156); };
const chipC = (x, txt, X, Y, px, fondo, tinta) => chipTx(x, txt, X, Y, px, fondo, tinta);
const tarj = (x, X, Y, W, H, fondo = "#ffffff", borde = "#b4b2a3", lw = 6, r = 36) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); x.stroke(); };
const txt = (x, s, X, Y, peso, px, color, al = "left", ancho = 820) => { x.textAlign = al; x.textBaseline = "middle"; x.fillStyle = color; ajustar(x, s, peso, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
const toqueT = (t, a) => 1 - 0.05 * Math.sin(Math.PI * sg(t, a - 0.02, a + 0.14));   // el botón se hunde
const escalar = (x, cx, cy, s, f) => { x.save(); x.translate(cx, cy); x.scale(s, s); x.translate(-cx, -cy); f(); x.restore(); };
const onda = (x, cx, cy, t, a) => { const u = sg(t, a - 0.01, a + 0.32); if (u <= 0 || u >= 1) return; x.save(); x.globalAlpha = 1 - u; x.strokeStyle = NV; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 90 * u, 0, 7); x.stroke(); x.restore(); };
const inicial = (x, cx, cy, r, l, fondo, tinta = CR_) => { x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); txt(x, l, cx, cy + 4, 900, r * 1.15, tinta, "center"); };
// la cabecera de la tablet: navy con la línea verde
const cabX = (x, W, a) => { x.fillStyle = CR_; x.fillRect(0, 0, W, 2000); x.fillStyle = NV2; x.fillRect(0, 0, W, 190); x.fillStyle = G_; x.fillRect(0, 190, W, 12); txt(x, a, W / 2, 100, 900, 96, CR_, "center", W - 70); };
// Q2 · la receta: el paso 3, el orégano
// Q1 · la anota una persona: "__ g", el dedo, "12 g"
function dibAnota(x, W, H, t, toc) {
  cabX(x, W, "Chimichurri de Raúl"); const si = t >= toc; onda(x, 690, 1050, t, toc); txt(x, "Orégano", W / 2, 330, 900, 150, NV, "center");
  tarj(x, 60, 440, W - 120, 440, si ? G_ : "#ffffff", si ? GD_ : "#b4b2a3", 10, 48); const s = si ? 0.85 + 0.15 * bk(sg(t, toc, toc + 0.22)) : 1;
  escalar(x, W / 2, 660, s, () => { if (si || t >= toc - 0.24) txt(x, "12 g", W / 2, 676, 900, 330, si ? NV : "#8f8d80", "center", W - 190); else { x.fillStyle = "#b4b2a3"; rr(x, 190, 760, 290, 20, 10); txt(x, "g", 620, 676, 900, 300, "#b4b2a3", "center"); } });
  escalar(x, W / 2, 1060, toqueT(t, toc), () => { x.fillStyle = NV2; rr(x, 140, 960, W - 280, 210, 50); txt(x, si ? "Anotado" : "Anotar", W / 2, 1072, 900, 110, CR_, "center"); });
}
function dibReceta(x, W, H, t, t0) { const toc = t0 === 0 ? 999 : T.listo, si = t >= toc;
  cabX(x, W, "Chimichurri de Raúl"); const e = (d) => eo(sg(t, t0 + d, t0 + d + 0.18));
  txt(x, "Cocina: Fabián · 1 litro", W / 2, 282, 800, 74, GR_, "center");
  tarj(x, 40, 350, W - 80, 830, "#ffffff", GD_, 10, 48); txt(x, "Orégano", W / 2, 466, 900, 150, NV, "center");
  const s = 0.9 + 0.1 * bk(sg(t, t0 + 0.12, t0 + 0.34)); escalar(x, W / 2, 790, s, () => { x.fillStyle = G_; rr(x, 84, 560, W - 168, 570, 44); txt(x, "12 g", W / 2, 866, 900, 440, NV, "center", W - 220); });
  txt(x, "Paso 6 de 6", 52, 1296, 900, 80, NV); for (let i = 0; i < 6; i++) { x.fillStyle = i < 6 ? GD_ : "#cfccbd"; rr(x, 54 + i * 78, 1368, 62, 26, 13); }
  escalar(x, W - 179, 1331, toqueT(t, toc), () => { x.fillStyle = si ? G_ : NV2; rr(x, W - 314, 1246, 270, 170, 40); if (si) tilde(x, W - 179, 1331, 90, NV, 24); else txt(x, "Listo", W - 179, 1336, 900, 84, CR_, "center"); }); onda(x, W - 179, 1331, t, toc);
  void e;
}
// Q3 · el costo del plato: primero el número, después lo que subió
function dibCosto(x, W, H, t, t0) {
  cabX(x, W, "Entrecot con papas"); const s = 0.9 + 0.1 * bk(sg(t, t0 + 0.04, t0 + 0.26));
  txt(x, "Te cuesta en mercadería", W / 2, 292, 800, 78, GR_, "center");
  escalar(x, W / 2, 560, s, () => txt(x, "$ 410", W / 2, 570, 900, 360, NV, "center", W - 70));
  entra(x, t, t0 + 0.22, 800, W, () => { txt(x, "Antes: $ 368", W / 2, 830, 800, 96, GR_, "center"); });
  entra(x, t, t0 + 0.42, 1100, W, () => { x.fillStyle = "#f6dcd6"; x.strokeStyle = "#c7655b"; x.lineWidth = 10; x.beginPath(); x.roundRect(40, 950, W - 80, 440, 48); x.fill(); x.stroke(); txt(x, "La carne subió: + $ 42", W / 2, 1086, 900, 82, "#8f3a31", "center", W - 140); txt(x, "¿Revisás el precio?", W / 2, 1268, 800, 92, NV, "center", W - 140); });
}
const DIB = { anota: (x, W, H, t) => dibAnota(x, W, H, t, T.anoto), receta: (x, W, H, t) => dibReceta(x, W, H, t, T.q2i), costo: (x, W, H, t) => dibCosto(x, W, H, t, T.q3i) };
// la tablet en su atril, sobre la mesada (la misma pantalla, quieta)
// Q3, antes de la pregunta: la lista de platos (el costo se ve recién en la pantalla llena)
function dibLista(x, W) { cabX(x, W, "Tus platos"); [["Entrecot", 1], ["Provoleta", 0], ["Asado", 0], ["Vacío", 0]].forEach(([n, s], i) => { tarj(x, 40, 250 + i * 290, W - 80, 250, s ? G_ : "#ffffff", s ? GD_ : "#b4b2a3", 10, 44); txt(x, n, W / 2, 382 + i * 290, 900, 130, NV, "center"); }); }
const TAB_T = { vacia: lienzo(960, 1480, (x, w, h) => dibAnota(x, w, h, 0, 99)), lista: lienzo(960, 1480, (x, w, h) => dibLista(x, w, h)), receta: lienzo(960, 1480, (x, w, h) => dibReceta(x, w, h, 99, 0)), costo: lienzo(960, 1480, (x, w, h) => dibCosto(x, w, h, 99, 0)) };
const TABLET = new THREE.Group(); scene.add(TABLET);
const TAB_P = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.385), new THREE.MeshBasicMaterial({ map: TAB_T.receta, toneMapped: false }));
{ const q = new THREE.Group(); q.position.y = 0.03; q.rotation.x = -0.3; TABLET.add(q); q.add(caja(0.275, 0.412, 0.016, M.navy, 0, 0.206, 0, 0.012)); TAB_P.position.set(0, 0.206, 0.0092); q.add(TAB_P); TABLET.add(caja(0.2, 0.03, 0.14, MADERA, 0, 0.015, 0.0, 0.008)); TABLET.add(caja(0.2, 0.05, 0.02, MADERA, 0, 0.028, 0.03, 0.006)); sombras(TABLET); TAB_P.castShadow = false; }
const tabPant = (k) => { if (TAB_P.material.map !== TAB_T[k]) { TAB_P.material.map = TAB_T[k]; TAB_P.material.needsUpdate = true; } };
