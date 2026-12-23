// =====================================================================================================
// PANTALLAS: insertos a pantalla completa pegados a la cámara. Los montos salen de la tabla de fuentes.md
// =====================================================================================================
function avatar(x, cv, cx, cy, r) { x.fillStyle = cv.fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = cv.tinta; x.font = F(900, r * (cv.ini.length > 1 ? 0.85 : 1.15)); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(cv.ini, cx, cy + r * 0.06); x.textAlign = "left"; }
// un rectángulo plano de esquinas redondas (rbox no puede: el radio queda limitado por el espesor)
const rplano = (w, h, _d, r) => { r = Math.min(r, w / 2, h / 2); const s = new THREE.Shape(), X = -w / 2, Y = -h / 2; s.moveTo(X + r, Y); s.lineTo(X + w - r, Y); s.absarc(X + w - r, Y + r, r, -Math.PI / 2, 0); s.lineTo(X + w, Y + h - r); s.absarc(X + w - r, Y + h - r, r, 0, Math.PI / 2); s.lineTo(X + r, Y + h); s.absarc(X + r, Y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(X, Y + r); s.absarc(X + r, Y + r, r, Math.PI, Math.PI * 1.5); return new THREE.ShapeGeometry(s, 10); };
function crearFondoInserto(g, oscuro = false) {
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
function ponerMano(I, cx, cy, marcoR, piel, manga) {
  const { g, IW, IH } = I;
  const pm = new THREE.MeshBasicMaterial({ color: piel }), po = new THREE.MeshBasicMaterial({ color: new THREE.Color(piel).multiplyScalar(0.72) });
  const mm = new THREE.MeshBasicMaterial({ color: manga }), mo = new THREE.MeshBasicMaterial({ color: new THREE.Color(manga).multiplyScalar(0.6) });
  const xl = cx - IW / 2 - marcoR, xr = cx + IW / 2 + marcoR, yb = cy + IH / 2 + marcoR;
  const pieza = (w, h, x, y, z, m, o, rot = 0, r = 40) => {
    const a = new THREE.Mesh(rplano((w + 14) / PXK, (h + 14) / PXK, 0.004, (r + 7) / PXK, 3), o); a.position.set((x - 540) / PXK, (960 - y) / PXK, z - 0.002); a.rotation.z = rot; g.add(a);
    const b = new THREE.Mesh(rplano(w / PXK, h / PXK, 0.004, r / PXK, 3), m); b.position.set((x - 540) / PXK, (960 - y) / PXK, z); b.rotation.z = rot; g.add(b);
  };
  pieza(420, 700, cx + 70, yb + 300, -0.052, mm, mo, 0.12, 60);                 // la manga
  pieza(IW + 150, 440, cx + 20, yb - 130, -0.046, pm, po, 0.04, 110);        // la palma (asoma abajo y a los costados)
  for (let i = 0; i < 4; i++) pieza(120, 112, xr + 34 - i * 4, yb - 300 - i * 122, -0.046, pm, po, 0.1, 52);   // los dedos (derecha)
  pieza(104, 250, xl - 6, yb - 200, -0.012, pm, po, -0.22, 52);                // el pulgar sobre el borde izquierdo
}

const AV = { P: ["#6b7a8f", "Pérez"], L: ["#7d838c", "Leandro"], W: ["#1f3254", "Walter"], S: ["#9a5a48", "Susana"], C: ["#3fa60a", "Carolina"], J: ["#4a5568", "Jimena"] };
const INSERTOS = {};
function crearInserto(nombre, IW, IH, cx, cy, piel, manga, oscuro = false) {
  const I = { g: new THREE.Group() }; crearFondoInserto(I.g, oscuro); const c = crearCelInserto(IW, IH, cx, cy, 32); I.g.add(c.g); I.tex = c.tex; I.IW = IW; I.IH = IH; ponerMano(I, cx, cy, 32, piel, manga);
  let n = 0; const L = []; I.g.traverse((o) => { if (o.isMesh) { o.updateWorldMatrix(true, false); L.push(o); } });
  L.sort((a, b) => a.getWorldPosition(_m).z - b.getWorldPosition(new THREE.Vector3()).z).forEach((o) => (o.userData.orden = n++));
  pegarACamara(I.g, camera, 10); I.g.visible = false; INSERTOS[nombre] = I; return I;
}
crearInserto("carolina", 830, 1290, 540, 950, ELENCO.carolina.piel, C.gd);
crearInserto("falta", 830, 1090, 540, 850, ELENCO.fabian.piel, 0xf7f7f2);
crearInserto("entre6", 830, 1090, 540, 880, ELENCO.fabian.piel, 0xf7f7f2);
crearInserto("pagado", 830, 1040, 540, 880, ELENCO.fabian.piel, 0xf7f7f2);
const CLV = {};
function ponerInserto(nombre, dibujo, t, zoom = 1) {
  const I = INSERTOS[nombre], k = halfK(); I.g.visible = true; I.g.position.set(0, 0, -1); I.g.scale.setScalar(k * PXK * zoom);
  const c = Math.round(t * 30); if (CLV[nombre] !== c) { CLV[nombre] = c; const x = I.tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; dibujo(x, I.IW, I.IH, t); I.tex.needsUpdate = true; }
}
const cab8 = (x, W, a, b) => { x.fillStyle = NV2; x.fillRect(0, 0, W, 220); x.fillStyle = G_; x.fillRect(0, 220, W, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = G_; x.font = F(800, 50); x.fillText(a, 44, 62); x.fillStyle = CR_; x.font = F(900, 86); x.fillText(b, 44, 146); };
const anillo = (x, cx, cy, t, t0) => { const u = sg(t, t0 - 0.06, t0 + 0.34); if (u <= 0 || u >= 1) return; x.strokeStyle = `rgba(11,18,32,${1 - u})`; x.lineWidth = 11; x.beginPath(); x.arc(cx, cy, 36 + u * 62, 0, 7); x.stroke(); };
// Q1i · el celular de Carolina: toca lo suyo y la parte se suma sola
function dibCarolina(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cab8(x, W, "Parrilla Raúl", "Mesa 8 · $ 9.000");
  const F_ = [["Ensalada", "$ 480", T.tic1, 480], ["Agua", "$ 150", T.tic2, 150], ["Flan", "$ 280", T.tic3, 280], ["Provoleta", "$ 450", 999, 0], ["Asado", "$ 800", 999, 0]];
  let suma = 0;
  F_.forEach(([a, p, ti, v], i) => {
    const y = 256 + i * 142, on = t >= ti; if (on) suma += v;
    x.fillStyle = on ? "#dcf6cc" : "#ffffff"; x.strokeStyle = on ? GD_ : "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, y, W - 48, 128, 28); x.fill(); x.stroke();
    const s = on ? 0.8 + 0.2 * bk(sg(t, ti, ti + 0.16)) : 1; x.save(); x.translate(96, y + 64); x.scale(s, s);
    if (on) { x.fillStyle = G_; rr(x, -42, -42, 84, 84, 20); tilde(x, 2, 4, 58, "#0b1220", 14); } else { x.fillStyle = "#ffffff"; x.strokeStyle = "#5d6b80"; x.lineWidth = 8; x.beginPath(); x.roundRect(-40, -40, 80, 80, 20); x.fill(); x.stroke(); }
    x.restore(); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = NV; x.font = F(900, 70); x.fillText(a, 168, y + 68); x.textAlign = "right"; x.font = F(800, 64); x.fillText(p, W - 54, y + 68); x.textAlign = "left"; anillo(x, 96, y + 64, t, ti);
  });
  x.fillStyle = suma ? G_ : "#d3d1c4"; rr(x, 24, 966, W - 48, 296, 44); x.fillStyle = NV; x.font = F(800, 62); x.textAlign = "center"; x.fillText("Tu parte:", W / 2, 1026); x.font = F(900, 180); x.fillText(`$ ${suma}`, W / 2, 1154); x.textAlign = "left";
}
// Q3 · el celular de Fabián: lo marcado y lo que falta marcar
function dibFalta(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cab8(x, W, "Mozo: Fabián", "Mesa 8");
  x.fillStyle = NV; x.font = F(800, 58); x.fillText("Marcado:", 44, 296); x.font = F(900, 112); x.fillText("$ 8.550", 40, 392); const w = x.measureText("$ 8.550").width; x.font = F(800, 56); x.fillStyle = GR_; x.fillText("de $ 9.000", 62 + w, 408);
  x.fillStyle = "#c9c6b6"; rr(x, 44, 474, W - 88, 44, 22); x.fillStyle = G_; rr(x, 44, 474, (W - 88) * 0.95 * eo(sg(t, T.q3 - 0.1, T.q3 + 0.2)), 44, 22);
  const u = sg(t, T.falta, T.falta + 0.2); if (u <= 0) return; const s = 0.86 + 0.14 * bk(u); x.save(); x.translate(W / 2, 800); x.scale(s, s); x.translate(-W / 2, -800);
  x.fillStyle = "#c7655b"; rr(x, 24, 566, W - 48, 480, 46); x.fillStyle = "#ffffff"; x.font = F(800, 74); x.fillText("Falta marcar:", 74, 654); x.font = F(900, 130); x.fillText("Provoleta", 70, 792); x.font = F(900, 150); x.fillText("$ 450", 68, 946); x.restore();
}
// Q3v · la provoleta entre los seis: Pérez ya está; los cinco entran de a uno
function dibEntre6(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cab8(x, W, "Mesa 8", "Provoleta");
  ["P", "L", "W", "S", "C", "J"].forEach((k, i) => {
    const cx = 150 + (i % 3) * 265, cy = 382 + Math.floor(i / 3) * 268, ti = i ? T.pips[i - 1] : -1, on = t >= ti, s = i ? bk(sg(t, ti, ti + 0.16)) : 1;
    x.strokeStyle = "#b4b2a3"; x.lineWidth = 7; x.setLineDash([18, 16]); x.beginPath(); x.arc(cx, cy, 80, 0, 7); x.stroke(); x.setLineDash([]);
    if (on) { x.save(); x.translate(cx, cy); x.scale(s, s); avatar(x, { fondo: AV[k][0], tinta: "#ffffff", ini: k }, 0, 0, 86); x.fillStyle = G_; x.beginPath(); x.arc(66, 58, 36, 0, 7); x.fill(); tilde(x, 68, 60, 38, "#0b1220", 10); x.restore(); }
    x.fillStyle = on ? NV : "#8a8f98"; x.font = F(800, 46); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(AV[k][1], cx, cy + 126); x.textAlign = "left";
  });
  const n = 1 + T.pips.filter((p) => t >= p + 0.1).length, u = sg(t, T.cada, T.cada + 0.2);
  x.fillStyle = u > 0 ? G_ : "#ffffff"; rr(x, 24, 812, W - 48, 250, 44); x.fillStyle = NV; x.textAlign = "center";
  if (u > 0) { const s = 0.88 + 0.12 * bk(u); x.save(); x.translate(W / 2, 937); x.scale(s, s); x.font = F(800, 58); x.fillText("Entre 6", 0, -72); x.font = F(900, 94); x.fillText("$ 75 cada uno", 0, 34); x.restore(); } else { x.font = F(900, 100); x.fillText(`Entre ${n}`, W / 2, 940); }
  x.textAlign = "left";
}
// Q4 · la cuenta entera
function dibPagado(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cab8(x, W, "Mozo: Fabián", "Mesa 8");
  const u = sg(t, T.cero, T.cero + 0.2), s = 0.96 + 0.04 * bk(u), pg = Math.round((9000 * eio(sg(t, T.q4 + 0.04, T.cero - 0.02))) / 50) * 50;   // se ve pasar de "Falta" a "Pagado"
  x.save(); x.translate(W / 2, 480); x.scale(s, s); x.translate(-W / 2, -480); x.fillStyle = u > 0 ? G_ : "#ffffff"; rr(x, 24, 270, W - 48, 420, 46); x.fillStyle = NV; x.font = F(800, 76); x.fillText("Pagado:", 74, 356); x.font = F(900, 158); x.fillText(`$ ${pesos(pg)}`, 66, 520); x.restore();
  if (u > 0) { x.fillStyle = NV; x.beginPath(); x.arc(W - 130, 372, 62, 0, 7); x.fill(); tilde(x, W - 127, 377, 66, G_, 17); }
  x.fillStyle = "#ffffff"; rr(x, 24, 730, W - 48, 270, 46); x.fillStyle = NV; x.font = F(800, 76); x.fillText("Falta:", 60, 866); x.textAlign = "right"; x.font = F(900, pg < 9000 ? 104 : 158); if (pg < 9000) x.fillStyle = "#c7655b"; x.fillText(`$ ${pesos(9000 - pg)}`, W - 74, 870); x.textAlign = "left";
}
