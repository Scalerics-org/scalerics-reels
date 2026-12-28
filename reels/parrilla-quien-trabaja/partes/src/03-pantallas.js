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
// el mismo celular en los cinco: franja libre abajo para la burbuja o el rótulo (y 1420-1620)
for (const n of ["gaston", "uno", "aprobar", "hoy"]) crearInserto(n, 880, 1130, 540, 802, "navy");
function ponerInserto(nombre, dibujo, t, zoom = 1) {
  const I = INSERTOS[nombre], k = halfK(); I.g.visible = true; I.g.position.set(0, 0, -1); I.g.scale.setScalar(k * PXK * zoom);
  const c = Math.round(t * 30); if (CLV[nombre] !== c) { CLV[nombre] = c; const x = I.tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; dibujo(x, I.IW, I.IH, t); I.tex.needsUpdate = true; }
}
const cabT = (x, W, a, b, H = 236) => { x.fillStyle = NV2; x.fillRect(0, 0, W, H); x.fillStyle = G_; x.fillRect(0, H, W, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = G_; x.font = F(800, 54); x.fillText(a, 48, 72); x.fillStyle = CR_; ajustar(x, b, 900, 92, W - 92); x.fillText(b, 46, 156); };
const chipC = (x, txt, X, Y, px, fondo, tinta) => chipTx(x, txt, X, Y, px, fondo, tinta);
const tarj = (x, X, Y, W, H, fondo = "#ffffff", borde = "#b4b2a3", lw = 6, r = 36) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); x.stroke(); };
const txt = (x, s, X, Y, peso, px, color, al = "left", ancho = 820) => { x.textAlign = al; x.textBaseline = "middle"; x.fillStyle = color; ajustar(x, s, peso, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
const toqueT = (t, a) => 1 - 0.05 * Math.sin(Math.PI * sg(t, a - 0.02, a + 0.14));   // el botón se hunde
const escalar = (x, cx, cy, s, f) => { x.save(); x.translate(cx, cy); x.scale(s, s); x.translate(-cx, -cy); f(); x.restore(); };
const onda = (x, cx, cy, t, a) => { const u = sg(t, a - 0.12, a + 0.2); if (u <= 0 || u >= 1) return; x.save(); x.globalAlpha = 1 - u; x.strokeStyle = NV; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 90 * u, 0, 7); x.stroke(); x.restore(); };
const inicial = (x, cx, cy, r, l, fondo, tinta = CR_) => { x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); txt(x, l, cx, cy + 4, 900, r * 1.15, tinta, "center"); };
// Q1 · el celular de Gastón: tu semana → con quién → todavía no
function dibGaston(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  if (t < T.quien) {
    cabT(x, W, "Gastón", "Tu semana");
    tarj(x, 28, 268, W - 56, 130, "#e2dfd2"); txt(x, "Viernes", 66, 335, 800, 62, GR_); txt(x, "20:00 a 1:00", W - 62, 335, 700, 54, GR_, "right");
    tarj(x, 28, 424, W - 56, 400, "#ffffff", GD_, 9); txt(x, "Sábado", 70, 530, 900, 138, NV); txt(x, "20:00 a 1:00", 72, 662, 800, 86, NV); txt(x, "Salón", 74, 762, 700, 60, GR_);
    escalar(x, W / 2, 975, toqueT(t, T.pide), () => { tarj(x, 28, 860, W - 56, 230, G_, NV, 9, 60); txt(x, "Pedir cambio", W / 2, 980, 900, 100, NV, "center"); }); onda(x, W / 2, 975, t, T.pide);
  } else if (t < T.todavia) {
    cabT(x, W, "Sábado, 20:00 a 1:00", "¿Con quién?"); const e = t >= T.elige;
    escalar(x, W / 2, 500, toqueT(t, T.elige), () => { tarj(x, 28, 276, W - 56, 440, e ? G_ : "#ffffff", e ? NV : GD_, 9); inicial(x, 160, 420, 92, "L", NV2); txt(x, "Lucho", 290, 424, 900, 150, NV, "left", 520); if (!e) { x.fillStyle = "#cfeebc"; rr(x, 66, 562, W - 132, 118, 59); } txt(x, "libre ese día", 120, 624, 800, 76, NV); tilde(x, W - 165, 620, 68, e ? NV : GD_, 18); });
    onda(x, W / 2, 500, t, T.elige);
    tarj(x, 28, 756, W - 56, 320, "#e2dfd2"); inicial(x, 160, 866, 74, "F", "#8a8f98"); txt(x, "Fabián", 290, 868, 900, 108, GR_); txt(x, "ya trabaja ese día", 74, 1004, 700, 66, GR_);
  } else {
    cabT(x, W, "Sábado, 20:00 a 1:00", "Tu cambio"); const s = 0.94 + 0.06 * bk(sg(t, T.todavia, T.todavia + 0.2));
    escalar(x, W / 2, 440, s, () => { txt(x, "Todavía", W / 2, 362, 900, 212, NV, "center"); txt(x, "no.", W / 2, 548, 900, 212, NV, "center"); });
    [["Falta que", "Lucho acepte"], ["Falta que", "Raúl apruebe"]].forEach(([a, b], i) => { const y = 676 + i * 218; tarj(x, 28, y, W - 56, 200); x.strokeStyle = "#c7655b"; x.lineWidth = 15; x.beginPath(); x.arc(126, y + 100, 48, 0, 7); x.stroke(); txt(x, a, 214, y + 58, 800, 60, GR_); txt(x, b, 214, y + 136, 900, 90, NV, "left", 590); });
  }
}
// Q2 · el celular de Raúl: 1 de 2
function dibUno(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Parrilla Raúl", "Sábado, 20:00");
  txt(x, "Mozos confirmados", W / 2, 322, 800, 76, GR_, "center"); txt(x, "1 de 2", W / 2, 500, 900, 256, NV, "center");
  const s = 0.94 + 0.06 * bk(sg(t, T.q2 + 0.06, T.q2 + 0.26)); escalar(x, W / 2, 880, s, () => { tarj(x, 28, 668, W - 56, 430, "#c7655b", "#c7655b", 4, 46); txt(x, "Falta", W / 2, 754, 900, 122, "#ffffff", "center"); txt(x, "confirmar 1", W / 2, 886, 900, 122, "#ffffff", "center"); txt(x, "Gastón pidió cambio", W / 2, 1022, 800, 68, "#ffffff", "center", 740); });
}
// Q3 · falta tu aprobación → Aprobado
function dibAprobar(x, W, H, t) {
  if (t < T.aprob) {
    x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Sábado, 20:00 a 1:00", "Lucho cubre a Gastón");
    tarj(x, 28, 270, W - 56, 158, "#cfeebc", GD_, 7); txt(x, "Lucho aceptó", 70, 352, 900, 84, NV); tilde(x, W - 120, 346, 76, GD_, 20);
    txt(x, "Falta tu", W / 2, 520, 900, 134, "#b04a40", "center"); txt(x, "aprobación", W / 2, 662, 900, 134, "#b04a40", "center");
    escalar(x, W / 2, 920, toqueT(t, T.toca), () => { tarj(x, 28, 776, W - 56, 310, G_, NV, 10, 70); txt(x, "Aprobar", W / 2, 936, 900, 160, NV, "center"); });
  } else {
    x.fillStyle = G_; x.fillRect(0, 0, W, H); const s = 0.86 + 0.14 * bk(sg(t, T.aprob, T.aprob + 0.24));
    escalar(x, W / 2, 400, s, () => { x.fillStyle = NV; x.beginPath(); x.arc(W / 2, 270, 180, 0, 7); x.fill(); tilde(x, W / 2 + 4, 274, 200, G_, 50); txt(x, "Aprobado", W / 2, 566, 900, 176, NV, "center", 810); });
    x.fillStyle = NV2; rr(x, 28, 700, W - 56, 400, 46); txt(x, "Avisados:", 78, 776, 800, 66, G_); ["Gastón", "Lucho"].forEach((a, i) => { txt(x, a, 78, 888 + i * 122, 900, 104, CR_); tilde(x, W - 150, 882 + i * 122, 80, G_, 21); });
  }
}
// Q3b · hoy trabajan
function dibHoy(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Parrilla Raúl", "Hoy trabajan"); const s = 0.94 + 0.06 * bk(sg(t, T.q3b + 0.28, T.q3b + 0.48));
  escalar(x, W / 2, 470, s, () => { tarj(x, 28, 270, W - 56, 410, G_, NV, 9, 46); txt(x, "Mozos confirmados", 74, 350, 900, 70, NV); txt(x, "2 de 2", 66, 536, 900, 236, NV, "left", 530); tilde(x, W - 142, 526, 128, NV, 34); });
  ["Fabián", "Lucho"].forEach((a, i) => { const y = 712 + i * 200; tarj(x, 28, y, W - 56, 180); inicial(x, 132, y + 90, 62, a[0], NV2); txt(x, a, 226, y + 94, 900, 106, NV); tilde(x, W - 130, y + 88, 80, GD_, 22); });
}
const DIB = { gaston: dibGaston, uno: dibUno, aprobar: dibAprobar, hoy: dibHoy };
