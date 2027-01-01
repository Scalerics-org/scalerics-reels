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
// el celular de Walter y la tablet de Fabián, a pantalla llena
crearInserto("celular", 920, 1500, 540, 985, "navy"); crearInserto("tablet", 980, 1420, 540, 985, "navy");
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
// px del lienzo de un inserto -> px de pantalla
const aPant = (n, X, Y) => { const I = INSERTOS[n]; return [540 - I.IW / 2 + X, 985 - I.IH / 2 + Y]; };
// Q1 · el celular: anotarse · y cuántas mesas hay antes
const BOT = [1, 2, 3, 4, "5+"].map((n, i) => [n, 108 + i * 176]);
function dibCelular(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Lista de espera", "Parrilla Raúl", 250);
  if (t < T.num - 0.06) {
    txt(x, "Nombre", 50, 340, 800, 60, GR_); tarj(x, 44, 388, W - 88, 170, "#ffffff", "#b4b2a3", 7, 30); txt(x, "Walter", 84, 476, 900, 104, NV);
    txt(x, "¿Cuántos son?", 50, 660, 900, 92, NV);
    const e = t >= T.tocN; BOT.forEach(([n, cx], i) => { const si = e && n === 2; escalar(x, cx, 830, n === 2 ? toqueT(t, T.tocN) : 1, () => { tarj(x, cx - 78, 732, 156, 196, si ? G_ : "#ffffff", si ? NV : "#b4b2a3", si ? 9 : 7, 30); txt(x, String(n), cx, 836, 900, n === "5+" ? 88 : 112, NV, "center", 140); }); });
    onda(x, BOT[1][1], 830, t, T.tocN);
    escalar(x, W / 2, 1100, toqueT(t, T.tocA), () => { x.fillStyle = e ? G_ : "#c9d9bd"; rr(x, 44, 1000, W - 88, 200, 44); if (e) { x.strokeStyle = NV; x.lineWidth = 9; x.beginPath(); x.roundRect(44, 1000, W - 88, 200, 44); x.stroke(); } txt(x, "Anotarme", W / 2, 1106, 900, 112, e ? NV : "#6b7a62", "center"); });
    onda(x, W / 2, 1100, t, T.tocA); txt(x, "Sin bajar nada.", W / 2, 1310, 700, 60, GR_, "center"); return;
  }
  const s = popS(t, T.num - 0.06);
  x.fillStyle = G_; x.fillRect(0, 262, W, 150); txt(x, "Estás en la lista", 54, 342, 900, 82, NV, "left", 690); tilde(x, W - 104, 340, 78, NV, 20);
  txt(x, "Walter · Mesa para 2", W / 2, 492, 800, 76, NV, "center", W - 90);
  escalar(x, W / 2, 790, s, () => { x.fillStyle = NV; rr(x, 190, 560, W - 380, 470, 70); x.fillStyle = G_; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 500); x.fillText("3", W / 2, 822); x.textAlign = "left"; });
  txt(x, "mesas antes que vos", W / 2, 1110, 900, 84, NV, "center", W - 70);
  x.fillStyle = "#d9d7c9"; rr(x, 40, 1192, W - 80, 250, 36); txt(x, "Andá a dar una vuelta:", W / 2, 1272, 800, 68, NV, "center", W - 120); txt(x, "te avisamos.", W / 2, 1362, 800, 68, NV, "center", W - 120);
}
// Q2 · la tablet: quiénes esperan · Q3 · la mesa 4 se liberó: a quién le toca
function dibTablet(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  if (t < T.q3i) {
    x.fillStyle = NV2; x.fillRect(0, 0, W, 170); x.fillStyle = G_; x.fillRect(0, 170, W, 12); txt(x, "En espera", 44, 92, 900, 92, CR_); txt(x, "22:00", W - 44, 92, 900, 92, G_, "right");
    txt(x, "4 grupos", W / 2, 330, 900, 218, NV, "center", W - 60); txt(x, "11 personas", W / 2, 496, 800, 96, "#2f7a0c", "center");
    [["Nora", 2], ["Walter", 2], ["Graciela", 2], ["Leandro", 5]].forEach(([n, k], i) => { const Y = 590 + i * 202, a = T.q2i + 0.3 + i * 0.12, s = 0.96 + 0.04 * bk(sg(t, a, a + 0.16)), on = t >= a; escalar(x, W / 2, Y + 90, s, () => { tarj(x, 34, Y, W - 68, 180, on ? "#ffffff" : "#f6f4ea", on ? GD_ : "#c9c6b6", 7, 34); x.fillStyle = NV2; x.beginPath(); x.arc(126, Y + 90, 56, 0, 7); x.fill(); txt(x, String(i + 1), 126, Y + 96, 900, 72, G_, "center"); txt(x, n, 214, Y + 96, 900, 100, NV); txt(x, String(k), W - 78, Y + 96, 900, 108, NV, "right"); }); });
    return;
  }
  x.fillStyle = G_; x.fillRect(0, 0, W, 330); txt(x, "Mesa 4 libre", W / 2, 128, 900, 138, NV, "center", W - 70); txt(x, "2 lugares", W / 2, 254, 800, 84, NV, "center");
  txt(x, "Le toca a", W / 2, 430, 800, 92, GR_, "center"); tarj(x, 34, 500, W - 68, 400, "#ffffff", GD_, 10, 50); txt(x, "Walter · 2", W / 2, 712, 900, 170, NV, "center", W - 190);
  const e = t >= T.avisa + 0.08; escalar(x, W / 2, 1120, toqueT(t, T.avisa), () => { x.fillStyle = e ? NV : G_; rr(x, 34, 990, W - 68, 270, 56); x.strokeStyle = e ? G_ : NV; x.lineWidth = 11; x.beginPath(); x.roundRect(34, 990, W - 68, 270, 56); x.stroke(); txt(x, e ? "Avisado" : "Avisar", W / 2 - (e ? 80 : 0), 1132, 900, e ? 132 : 150, e ? G_ : NV, "center"); if (e) tilde(x, W / 2 + 320, 1124, 96, G_, 24); });
  onda(x, W / 2, 1120, t, T.avisa);
}
const DIB = { celular: dibCelular, tablet: dibTablet };
// los aparatos en 3D: el celular de Walter (la lista), el aviso, y la tablet de Fabián (de atrás)
const LISTA_T = lienzo(500, 980, (x, w, h) => { x.fillStyle = CR_; x.fillRect(0, 0, w, h); x.fillStyle = NV2; x.fillRect(0, 0, w, 150); x.fillStyle = G_; x.fillRect(0, 150, w, 110); x.fillStyle = NV; rr(x, 90, 320, w - 180, 380, 50); x.fillStyle = G_; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 380); x.fillText("3", w / 2, 530); x.fillStyle = "#d9d7c9"; rr(x, 40, 750, w - 80, 170, 30); });
const AVISO_T = lienzo(500, 980, (x, w, h) => { x.fillStyle = NV2; x.fillRect(0, 0, w, h); x.fillStyle = G_; rr(x, 24, 260, w - 48, 380, 50); tilde(x, w / 2, 450, 190, NV, 50); });
const CEL_W = crearCelular(LISTA_T, 0x23262c, 0.09, 0.176); CEL_W.scale.setScalar(1.6); scene.add(CEL_W);
{ CEL_W.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; CEL_W.add(l); } }
const pant = (c, tx) => { const m = c.userData.pantalla.material; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } };
const TABLET = new THREE.Group(); scene.add(TABLET); { TABLET.add(caja(0.34, 0.46, 0.022, mat(0xe4e1d4, 0.45), 0, 0, 0, 0.02)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42), new THREE.MeshBasicMaterial({ color: 0xefeee5 })); p.position.z = -0.0125; p.rotation.y = Math.PI; TABLET.add(p); TABLET.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.006, 18).rotateX(Math.PI / 2), M.navy, 0.13, 0.19, 0.012)); TABLET.add(caja(0.15, 0.05, 0.004, M.g, 0, 0, 0.0115, 0.01)); sombras(TABLET); }
