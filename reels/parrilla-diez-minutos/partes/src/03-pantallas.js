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
// LAS FOTOS DEL PUNTO: el mismo entrecot de la mesa, en un plato, dibujado una sola vez al cargar con el mismo renderer y copiado a un lienzo
const FOTOS = (() => {
  const E = new THREE.Scene(); E.background = new THREE.Color(0xf3efe2); E.environment = ENTORNO; E.environmentIntensity = 0.5;
  const l = new THREE.DirectionalLight(0xfff4e4, 2.0); l.position.set(-1.2, 2.4, 1.6); E.add(l, new THREE.HemisphereLight(0xffffff, 0x8a8070, 1.7));
  const pl = crearPlato(2.4); E.add(pl); const e = crearEntrecot(1); e.scale.setScalar(1.06); e.position.set(0, 0.155, 0.055); e.rotation.x = -0.6; E.add(e);
  const c = new THREE.PerspectiveCamera(33, 1080 / 1920, 0.05, 10), F_ = {}; c.position.set(0, 0.92, 1.28); c.lookAt(0, 0.145, 0.0); const som = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false;
  for (const n of [1, 2, 3, 4]) { nivelDe(e, n); renderer.render(E, c); const k = document.createElement("canvas"); k.width = 1080; k.height = 1300; k.getContext("2d").drawImage(canvas, 0, 310, 1080, 1300, 0, 0, 1080, 1300); F_[n] = k; }
  renderer.shadowMap.enabled = som;
  window.__jugoso = () => { nivelDe(e, 1); pl.visible = false; E.background = new THREE.Color(0x16243d); renderer.render(E, c); const k = document.createElement("canvas"); k.width = 1080; k.height = 540; k.getContext("2d").drawImage(canvas, 0, 640, 1080, 540, 0, 0, 1080, 540); pl.visible = true; return k.toDataURL("image/png").split(",")[1]; };   // assets/jugoso.png (la carne del cierre): node jugoso.mjs
  return F_;
})();
// los insertos: celular grande, con aire abajo para la burbuja (y 1500-1640)
for (const n of ["eligeW", "eligeS", "comanda"]) crearInserto(n, 940, 1390, 540, 975, "navy");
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
const PUNTOS = [["Jugoso", 1], ["Rosado", 2], ["Apenas rosado", 3], ["Bien cocido", 4]];
// Q1 · "¿Cómo lo querés?": cuatro fotos del mismo entrecot; se toca una
const FX = [24, 480], FY = [250, 818], FW = 436, FH = 400;   // las fotos, y el nombre abajo
function dibElige(quien, toc, cual) { return (x, W, H, t) => {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); x.fillStyle = NV2; x.fillRect(0, 0, W, 232); x.fillStyle = G_; x.fillRect(0, 232, W, 10);
  txt(x, quien, 30, 56, 900, 58, G_); txt(x, "Entrecot · $ 950", W - 30, 56, 800, 54, CR_, "right", 520); txt(x, "¿Cómo lo querés?", W / 2, 160, 900, 100, CR_, "center", W - 50);
  const e = t >= toc;
  PUNTOS.forEach(([nom, n], i) => { const CH = 552, X = FX[i % 2], Y = FY[i >> 1] + 8, si = e && n === cual;
    escalar(x, X + FW / 2, Y + 240, n === cual ? toqueT(t, toc) : 1, () => {
      x.save(); x.globalAlpha = e && !si ? 0.38 : 1; x.fillStyle = si ? G_ : "#ffffff"; rr(x, X, Y, FW, CH, 34); x.save(); x.beginPath(); x.roundRect(X + 10, Y + 10, FW - 20, FH - 10, 26); x.clip(); x.drawImage(FOTOS[n], 10, 160, 1060, 1060 * (FH - 10) / (FW - 20), X + 10, Y + 10, FW - 20, FH - 10); x.restore();
      nom.split(" ").forEach((l, k, L) => txt(x, l, X + FW / 2, Y + 478 + (k - (L.length - 1) / 2) * 66, 900, 70, NV, "center", FW - 24)); x.restore();
      if (si) { x.strokeStyle = NV; x.lineWidth = 9; x.beginPath(); x.roundRect(X, Y, FW, CH, 34); x.stroke(); const s = bk(sg(t, toc + 0.1, toc + 0.32)); if (s > 0) escalar(x, X + FW - 66, Y + 70, s, () => { x.fillStyle = G_; x.strokeStyle = NV; x.lineWidth = 9; x.beginPath(); x.arc(X + FW - 66, Y + 70, 52, 0, 7); x.fill(); x.stroke(); tilde(x, X + FW - 64, Y + 72, 56, NV, 15); }); }
    }); if (n === cual) onda(x, X + FW / 2, Y + 210, t, toc); });
}; }
// Q2 · la pantalla de la parrilla: el pedido con foto, nombre y silla
function dibComanda(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); x.fillStyle = NV2; x.fillRect(0, 0, W, 168); x.fillStyle = G_; x.fillRect(0, 168, W, 10); txt(x, "Mesa 5", 40, 90, 900, 104, CR_); txt(x, "21:42", W - 40, 90, 900, 88, G_, "right");
  [["SUSANA", "silla 1", ["Jugoso"], 1, 0.02], ["WALTER", "silla 2", ["Apenas", "rosado"], 3, 0.02]].forEach(([nom, si, pun, n], i) => { const Y = 200 + i * 594, s = 0.95 + 0.05 * bk(sg(t, T.q2i + 0.45 + i * 0.25, T.q2i + 0.65 + i * 0.25));
    escalar(x, W / 2, Y + 248, s, () => { tarj(x, 22, Y, W - 44, 576, "#ffffff", GD_, 9, 40); x.save(); x.beginPath(); x.roundRect(48, Y + 28, 446, 520, 30); x.clip(); x.drawImage(FOTOS[n], 0, 20, 1080, 1259, 48, Y + 28, 446, 520); x.restore();
      txt(x, nom, 522, Y + 104, 900, 92, NV, "left", 346); txt(x, si, 524, Y + 194, 800, 68, GR_, "left", 340);
      x.fillStyle = G_; rr(x, 518, Y + 270, 362, 250, 34); pun.forEach((l, k) => txt(x, l, 699, Y + 398 + (k - (pun.length - 1) / 2) * 92, 900, pun.length > 1 ? 86 : 92, NV, "center", 320)); }); });
}
const DIB = { eligeW: dibElige("Walter", T.toc1, 3), eligeS: dibElige("Susana", T.toc2, 1), comanda: dibComanda };
// el celular chico que acompaña cada plato en Q3: la foto elegida
const FOTO_T = Object.fromEntries([["walter", 3, ["Apenas", "rosado"]], ["susana", 1, ["Jugoso"]]].map(([k, n, l]) => [k, lienzo(500, 980, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.drawImage(FOTOS[n], 20, 20, 1040, 1269, 0, 0, w, 610); l.forEach((s, i) => txt(x, s, w / 2, 790 + (i - (l.length - 1) / 2) * 130, 900, 128, NV, "center", w - 40)); })]));
const MENU_T = lienzo(500, 980, (x, w, h) => { x.fillStyle = CR_; x.fillRect(0, 0, w, h); x.fillStyle = NV2; x.fillRect(0, 0, w, 150); [1, 2, 3, 4].forEach((n, i) => x.drawImage(FOTOS[n], 100, 210, 880, 880, 20 + (i % 2) * 240, 180 + (i >> 1) * 390, 220, 330)); });
const CEL = {}; for (const k of ["walter", "susana"]) { CEL[k] = crearCelular(MENU_T, 0x23262c, 0.09, 0.176); scene.add(CEL[k]); }
const pant = (c, tx) => { const m = c.userData.pantalla.material; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } };
const COM_T = lienzo(500, 980, (x, w, h) => { x.fillStyle = CR_; x.fillRect(0, 0, w, h); x.fillStyle = NV2; x.fillRect(0, 0, w, 150); txt(x, "Mesa 5", w / 2, 80, 900, 96, CR_, "center", w - 40); [[1, 0], [3, 1]].forEach(([n, i]) => { x.drawImage(FOTOS[n], 40, 290, 1000, 780, 20, 180 + i * 400, w - 40, 370); }); });
