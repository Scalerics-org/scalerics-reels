// ---- las fichas de propiedades (A4 crema con encabezado VENDE navy / ALQUILA verde oscuro, la casita y el precio) ----
function texFicha(tipo, barrio, dorm, precio) {
  return lienzo(840, 1188, (x) => {
    x.scale(2, 2); const w = 420, h = 594;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
    x.fillStyle = tipo === "VENDE" ? "#16243d" : "#3fa60a"; x.fillRect(0, 0, w, 120);
    x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; ajustar(x, tipo, 800, 90, w - 56); x.fillText(tipo, w / 2, 66);
    x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineJoin = "round";
    x.beginPath(); x.moveTo(90, 300); x.lineTo(210, 190); x.lineTo(330, 300); x.moveTo(115, 280); x.lineTo(115, 390); x.lineTo(305, 390); x.lineTo(305, 280); x.stroke();
    x.strokeRect(185, 315, 50, 75);
    x.fillStyle = "#16243d"; ajustar(x, barrio, 900, 64, w - 30); x.fillText(barrio, w / 2, 448);
    x.font = F(700, 42); x.fillText(dorm, w / 2, 502);
    x.fillStyle = tipo === "VENDE" ? "#0b1220" : "#3fa60a"; ajustar(x, precio, 900, 54, w - 30); x.fillText(precio, w / 2, 556);
  });
}
// la foto dibujada del living de Pocitos (ventana con el río, sillón navy, planta, lámpara): se usa en la ficha y en el chat
function fotoLiving(x, a, b, w, h) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  x.fillStyle = "#f3eee0"; x.fillRect(a, b, w, h);
  x.fillStyle = "#d9cfb6"; x.fillRect(a, b + h * 0.74, w, h * 0.26);                           // el piso de madera clara
  rr(x, a + w * 0.1, b + h * 0.1, w * 0.46, h * 0.46, 6, "#bfe0f0", "#16243d", Math.max(3, w * 0.014));   // la ventana
  x.fillStyle = "#7fb7d6"; x.fillRect(a + w * 0.1 + 3, b + h * 0.36, w * 0.46 - 6, h * 0.2 - 3);  // el río
  x.strokeStyle = "#16243d"; x.lineWidth = Math.max(3, w * 0.012); x.beginPath(); x.moveTo(a + w * 0.33, b + h * 0.1); x.lineTo(a + w * 0.33, b + h * 0.56); x.stroke();
  rr(x, a + w * 0.08, b + h * 0.56, w * 0.56, h * 0.2, 10, "#1f3254");                          // el sillón
  rr(x, a + w * 0.08, b + h * 0.5, w * 0.12, h * 0.26, 8, "#16243d"); rr(x, a + w * 0.52, b + h * 0.5, w * 0.12, h * 0.26, 8, "#16243d");
  rr(x, a + w * 0.24, b + h * 0.53, w * 0.13, h * 0.1, 6, "#5ce611");                           // el almohadón verde
  x.fillStyle = "#16243d"; x.fillRect(a + w * 0.78, b + h * 0.62, w * 0.1, h * 0.14);             // la maceta
  x.fillStyle = "#4f7a3a"; for (const [dx, dy, r] of [[0.83, 0.5, 0.08], [0.77, 0.56, 0.06], [0.89, 0.56, 0.06], [0.83, 0.42, 0.06]]) { x.beginPath(); x.arc(a + w * dx, b + h * dy, w * r, 0, 7); x.fill(); }
  x.restore();
}
function fotoDormitorio(x, a, b, w, h) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  x.fillStyle = "#eef0ea"; x.fillRect(a, b, w, h); x.fillStyle = "#d9cfb6"; x.fillRect(a, b + h * 0.72, w, h * 0.28);
  rr(x, a + w * 0.12, b + h * 0.46, w * 0.76, h * 0.3, 10, "#efeee5", "#16243d", 4); rr(x, a + w * 0.12, b + h * 0.3, w * 0.76, h * 0.2, 10, "#16243d");
  rr(x, a + w * 0.2, b + h * 0.42, w * 0.22, h * 0.1, 8, "#ffffff"); rr(x, a + w * 0.58, b + h * 0.42, w * 0.22, h * 0.1, 8, "#ffffff");
  rr(x, a + w * 0.12, b + h * 0.58, w * 0.76, h * 0.12, 6, "#5ce611");
  x.restore();
}
function fotoBalcon(x, a, b, w, h) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  x.fillStyle = "#bfe0f0"; x.fillRect(a, b, w, h); x.fillStyle = "#7fb7d6"; x.fillRect(a, b + h * 0.42, w, h * 0.2);
  x.fillStyle = "#c9ccd2"; x.fillRect(a, b + h * 0.62, w, h * 0.38);
  x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.moveTo(a, b + h * 0.62); x.lineTo(a + w, b + h * 0.62); for (let i = 0; i <= 8; i++) { x.moveTo(a + (w * i) / 8, b + h * 0.62); x.lineTo(a + (w * i) / 8, b + h); } x.stroke();
  x.fillStyle = "#16243d"; x.fillRect(a + w * 0.12, b + h * 0.72, w * 0.12, h * 0.2); x.fillStyle = "#4f7a3a"; x.beginPath(); x.arc(a + w * 0.18, b + h * 0.66, w * 0.08, 0, 7); x.fill();
  x.restore();
}
// la ficha protagonista: "ALQUILA · POCITOS · 2 dorm. · acepta mascotas · $ 38.000", con la foto del living y borde verde;
// estado: "verde" (recién pegada) · "gris" (la alquiló otra) · "alquilada" (parte 2: con el post-it ALQUILADO, prendida)
const FPRO = { W: 0.4, H: 0.566 };
const fichaProT = lienzo(840, 1188, () => {});
let claveFicha = "";
function dibujarFicha(estado) {
  if (estado === claveFicha) return; claveFicha = estado;
  const { x } = fichaProT.userData; x.setTransform(1, 0, 0, 1, 0, 0); x.scale(2, 2); const w = 420, h = 594;
  const gris = estado === "gris", verde = gris ? "#9a9da4" : "#3fa60a";
  x.fillStyle = gris ? "#dddcd4" : "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = verde; x.fillRect(0, 0, w, 96);
  x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; ajustar(x, "ALQUILA", 900, 74, w - 60); x.fillText("ALQUILA", w / 2, 52);
  fotoLiving(x, 26, 112, w - 52, 190);
  x.strokeStyle = "#16243d"; x.lineWidth = 4; x.strokeRect(26, 112, w - 52, 190);
  x.fillStyle = gris ? "#5d626c" : "#16243d"; ajustar(x, "POCITOS", 900, 70, w - 30); x.fillText("POCITOS", w / 2, 352);
  x.font = F(800, 38); x.fillText("2 dorm. · acepta mascotas", w / 2, 410);
  x.fillStyle = gris ? "#7d828c" : "#3fa60a"; ajustar(x, "$ 38.000", 900, 74, w - 30); x.fillText("$ 38.000", w / 2, 476);
  x.fillStyle = gris ? "#7d828c" : "#16243d"; x.font = F(700, 30); x.fillText("por mes", w / 2, 528);
  x.strokeStyle = gris ? "#9a9da4" : "#5ce611"; x.lineWidth = estado === "alquilada" ? 26 : 16; x.strokeRect(x.lineWidth / 2, x.lineWidth / 2, w - x.lineWidth, h - x.lineWidth);
  fichaProT.needsUpdate = true;
}
dibujarFicha("verde");
let fichaPro, fichaHalo;
{
  // el panel de fichas en la pared del fondo, a la derecha del cuadro: listón navy3 y broches; la protagonista en el medio
  const P = new THREE.Group(); P.position.set(0.95, 0.3, OFI.z0 + 0.02); OF.add(P);
  P.add(caja(1.6, 0.035, 0.03, M.navy3, 0, 1.68, 0.02, 0.008));
  const fich = [["VENDE", "CORDÓN", "2 dorm.", "USD 165.000", -0.56, 1.32], ["ALQUILA", "CENTRO", "2 dorm.", "$ 28.500", 0.56, 1.32],
    ["VENDE", "BUCEO", "3 dorm.", "USD 245.000", -0.56, 0.86], ["ALQUILA", "AGUADA", "1 dorm.", "$ 22.000", 0.56, 0.86]];
  for (const [tp, b, d, p, x, y] of fich) { const w = 0.28; P.add(plano(w, w * 1.414, texFicha(tp, b, d, p), x, y, 0.035)); P.add(caja(0.03, 0.022, 0.012, M.navy, x, y + w * 0.707 - 0.01, 0.045, 0.004)); }
  fichaPro = new THREE.Group(); fichaPro.position.set(0, 1.1, 0.04); P.add(fichaPro);
  fichaHalo = new THREE.Mesh(new THREE.PlaneGeometry(FPRO.W + 0.06, FPRO.H + 0.06), new THREE.MeshBasicMaterial({ color: 0x5ce611, transparent: true, opacity: 0, toneMapped: false })); fichaHalo.position.z = -0.002; fichaPro.add(fichaHalo);
  fichaPro.add(new THREE.Mesh(new THREE.PlaneGeometry(FPRO.W, FPRO.H), new THREE.MeshStandardMaterial({ map: fichaProT, roughness: 0.7, emissive: 0xffffff, emissiveMap: fichaProT, emissiveIntensity: 0.12 })));
  fichaPro.add(caja(0.035, 0.024, 0.012, M.red, 0, FPRO.H / 2 - 0.012, 0.008, 0.004));
  fichaPro.userData.centro = V3(0, 0, 0.001);
}
// ---- LOS ESCRITORIOS: tapa crema, patas navy3 ----
const MADERA_CR = mat(0xe8e2d0, 0.6);
function escritorio(x0, x1, z0, z1) {
  const g = new THREE.Group();
  const DW = x1 - x0, DD = z1 - z0, CX = (x0 + x1) / 2, CZ = (z0 + z1) / 2;
  g.add(caja(DW, 0.045, DD, MADERA_CR, CX, MESA_Y - 0.022, CZ, 0.01));
  for (const x of [x0 + 0.04, x1 - 0.04]) g.add(caja(0.045, MESA_Y - 0.045, DD - 0.08, M.navy3, x, (MESA_Y - 0.045) / 2, CZ));
  g.add(caja(DW - 0.1, 0.42, 0.02, M.navy3, CX, MESA_Y - 0.28, z1 - 0.05));   // el faldón, del lado de la cámara
  return g;
}
function silla(m = M.navy) {
  const g = new THREE.Group();
  g.add(caja(0.5, 0.07, 0.48, m, 0, 0.47, 0)); g.add(caja(0.46, 0.55, 0.07, m, 0, 0.82, -0.24));
  g.add(cajaS(0.05, 0.4, 0.05, M.gris, 0, 0.24, 0));
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = cajaS(0.3, 0.03, 0.04, M.gris, Math.cos(a) * 0.15, 0.04, Math.sin(a) * 0.15); p.rotation.y = -a; g.add(p); }
  return sombras(g);
}
const sillaS = silla(); sillaS.position.set(SIL.x, 0, SIL.z - 0.02); OF.add(sillaS);
sillaD = silla(M.edge); sillaD.position.set(DG.x, 0, DG.z); sillaD.rotation.y = Math.PI; OF.add(sillaD);
// ---- los post-its: cuadrados amarillo apagado, con la punta de abajo levemente curvada, texto a birome navy (Caveat) ----
const AMA = "#e8d27a";
const PI_L = 0.078;
const postitGeo = (() => {
  const g = new THREE.PlaneGeometry(PI_L, PI_L, 1, 6); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = (PI_L / 2 - p.getY(i)) / PI_L; p.setZ(i, v > 0.55 ? Math.pow((v - 0.55) / 0.45, 2) * 0.012 : 0); }
  g.computeVertexNormals(); return g;
})();
const postitDorso = new THREE.MeshStandardMaterial({ color: 0xd9c46e, roughness: 0.85, side: THREE.BackSide });
function texPostit(lineas, { px = 92, rojo = -1, subraya = false, pelusa = false } = {}) {
  return lienzo(512, 512, (x, w, h) => {
    x.fillStyle = AMA; x.fillRect(0, 0, w, h);
    x.fillStyle = "#d9c062"; x.fillRect(0, 0, w, 40);   // la franja de pegamento
    x.textAlign = "center"; x.textBaseline = "middle";
    const n = lineas.length, y0 = h / 2 + 18 - ((n - 1) * px * 1.0) / 2;
    lineas.forEach((l, i) => {
      x.fillStyle = i === rojo ? "#c7655b" : "#1f3254"; x.font = `700 ${i === rojo ? px * 1.2 : px}px "Caveat", cursive`;
      const s = ajustarC(x, l, i === rojo ? px * 1.2 : px, w - 40); x.fillText(l, w / 2, y0 + i * px * 1.0);
      if (i === rojo && subraya) { const lw = x.measureText(l).width; x.strokeStyle = "#c7655b"; x.lineWidth = 9; x.lineCap = "round"; for (const dy of [s * 0.52, s * 0.7]) { x.beginPath(); x.moveTo(w / 2 - lw / 2, y0 + i * px + dy); x.quadraticCurveTo(w / 2, y0 + i * px + dy + 8, w / 2 + lw / 2 + 6, y0 + i * px + dy - 4); x.stroke(); } }
    });
    if (pelusa) { semilla = 41; for (let k = 0; k < 70; k++) { const borde = az() < 0.5, ex = borde ? (az() < 0.5 ? az() * 60 : w - az() * 60) : az() * w, ey = borde ? az() * h : (az() < 0.5 ? h - az() * 50 : 40 + az() * 30); x.strokeStyle = `rgba(110,110,115,${0.5 + az() * 0.4})`; x.lineWidth = 2 + az() * 3; x.beginPath(); x.moveTo(ex, ey); x.quadraticCurveTo(ex + (az() - 0.5) * 50, ey + (az() - 0.5) * 50, ex + (az() - 0.5) * 60, ey + (az() - 0.5) * 60); x.stroke(); } }
  });
}
function ajustarC(x, txt, px, ancho) { let s = px; x.font = `700 ${s}px "Caveat", cursive`; while (x.measureText(txt).width > ancho && s > 20) { s -= 3; x.font = `700 ${s}px "Caveat", cursive`; } return s; }
function crearPostit(tex) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(postitGeo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: THREE.FrontSide })); m.castShadow = true; g.add(m);
  const d = new THREE.Mesh(postitGeo, postitDorso); d.castShadow = true; g.add(d);
  g.userData.tex = tex; return g;
}
const AG_LINEAS = ["Agustina", "Pocitos · 2 dorm.", "perro", "¡AVISAR!"];
const texAg = texPostit(AG_LINEAS, { px: 92, rojo: 3, subraya: true });
const texAgPelusa = texPostit(AG_LINEAS, { px: 92, rojo: 3, subraya: true, pelusa: true });
const postitAg = crearPostit(texAg); scene.add(postitAg);
const postitAlq = crearPostit(texPostit(["ALQUILADO"], { px: 120 })); scene.add(postitAlq);
// ---- el monitor de Silvana (vertical, en la esquina izquierda de su escritorio, mirando hacia ella) ----
const PIT = [];   // los post-its del marco: [grupo, x, y, rot, capa, desde (t de aparición; -1 = siempre en la parte 1)]
const POSTIT_TXT = ["Buceo · garaje", "llamar a Rosa", "1 dorm. Centro", "mono. Tres Cruces", "Carrasco · piscina",
  "3 dorm. Malvín", "monoamb. Cordón", "casa con fondo · Prado", "local · 18 de Julio", "2 dorm. Parque Rodó", "oficina · Ciudad Vieja",
  "apto. Punta Carretas", "1 dorm. con patio", "Pocitos · terraza", "2 dorm. La Blanqueada", "casa · Malvín Norte", "Cordón · 1 dorm.",
  "Prado · 3 dorm.", "garaje · Cordón", "Malvín · 2 dorm.", "Centro · local", "Buceo · 1 dorm.", "Tres Cruces · mono."];
{
  monS = new THREE.Group(); monS.position.set(MS.x, MESA_Y, MS.z); monS.rotation.y = MS.ry; OF.add(monS);
  monS.add(caja(0.08, 0.16, 0.06, M.navy, 0, 0.08, -0.05)); monS.add(caja(0.26, 0.018, 0.18, M.navy, 0, 0.009, -0.04));
  const CY = 0.17 + MS.H / 2;
  monS.add(caja(MS.W + 0.05, MS.H + 0.05, 0.04, M.navy, 0, CY, 0, 0.016));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MS.W, MS.H), new THREE.MeshBasicMaterial({ map: pantMS, toneMapped: false })); pm.position.set(0, CY, 0.0205); monS.add(pm);
  monS.userData.centro = V3(0, CY, 0.0205); monS.userData.CY = CY;
  // los lugares del marco: arriba (sobresalen para arriba), a los costados (para afuera) y abajo (cuelgan)
  const hx = (MS.W + 0.05) / 2, hy = (MS.H + 0.05) / 2, s = PI_L / 2 - 0.022;
  const lugares = [
    [-0.12, hy + s, 0.1], [0.02, hy + s, -0.06], [0.13, hy + s + 0.004, 0.12], [-0.03, hy + s + 0.01, 0.2],
    [hx + s, 0.2, -0.08], [hx + s, 0.06, 0.1], [hx + s, -0.1, -0.05], [hx + s + 0.004, -0.22, 0.14],
    [-hx - s, 0.18, 0.07], [-hx - s, 0.03, -0.1], [-hx - s, -0.12, 0.06], [-hx - s - 0.004, -0.24, -0.12],
    [-0.1, -hy - s, -0.08], [0.06, -hy - s, 0.1],
  ];
  semilla = 17;
  const usar = (i, desde, capa, jx = 0, jy = 0) => { const [x, y, r] = lugares[i % lugares.length]; const g = crearPostit(texPostit([POSTIT_TXT[PIT.length % POSTIT_TXT.length].split(" · ")[0], POSTIT_TXT[PIT.length % POSTIT_TXT.length].split(" · ")[1] || ""].filter(Boolean), { px: 96 })); g.position.set(x + jx, CY + y + jy, 0.0215 + capa * 0.0015); g.rotation.z = r + (az() - 0.5) * 0.1; monS.add(g); PIT.push([g, desde]); };
  // octubre: 5 (los del cuadro 0)
  [0, 4, 9, 6, 13].forEach((i) => usar(i, -1, 0));
  // el montaje: 6 por mes, en tres capas; en noviembre dos tapan el de Agustina (abajo a la izquierda)
  const orden = [[1, 5, 8, 12, 2, 10], [12, 11, 3, 7, 0, 13], [9, 4, 1, 6, 2, 8]];
  orden.forEach((fila, m) => fila.forEach((i, k) => usar(i, T.pi[m * 6 + k], m + 1, (az() - 0.5) * 0.03, (az() - 0.5) * 0.03)));
  monS.userData.lugarAg = V3(-0.1 + 0.018, CY - hy - s + 0.012, 0.0215 + 0.0008);   // el de Agustina: abajo a la izquierda (visto por ella)
  sombras(monS);
}
// ---- el teclado de Silvana, el taco de post-its, la birome, el celular parado, el lapicero ----
const tecS = new THREE.Group(); tecS.position.set(0.04, MESA_Y, 1.0); tecS.rotation.y = 0.02; OF.add(tecS);
tecS.add(caja(0.42, 0.02, 0.14, M.navy3, 0, 0.01, 0, 0.008));
for (let i = 0; i < 3; i++) for (let k = 0; k < 10; k++) tecS.add(caja(0.028, 0.01, 0.028, M.cr2, -0.17 + k * 0.038, 0.024, -0.04 + i * 0.038, 0.004));
const TACO = { x: -0.26, z: 1.04 };
const taco = new THREE.Group(); taco.position.set(TACO.x, MESA_Y, TACO.z); taco.rotation.y = 0.25; OF.add(taco);
{
  const ladoT = lienzo(256, 64, (x, w, h) => { x.fillStyle = AMA; x.fillRect(0, 0, w, h); x.strokeStyle = "#c9b45c"; x.lineWidth = 2; for (let y = 4; y < h; y += 6) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } });
  const arribaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = AMA; x.fillRect(0, 0, w, h); });
  const lm = new THREE.MeshStandardMaterial({ map: ladoT, roughness: 0.85 });
  const tm = new THREE.Mesh(new THREE.BoxGeometry(PI_L, 0.03, PI_L), [lm, lm, new THREE.MeshStandardMaterial({ map: arribaT, roughness: 0.85 }), lm, lm, lm]); tm.position.y = 0.015; tm.castShadow = true; tm.receiveShadow = true; taco.add(tm);
  taco.userData.cubo = tm;
}
const birome = new THREE.Group();
{ birome.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 10), M.navy, 0, 0.065, 0)); birome.add(mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.03, 10), M.g, 0, 0.12, 0)); birome.add(mesh(new THREE.ConeGeometry(0.0055, 0.014, 10).rotateX(Math.PI), M.gris, 0, -0.007, 0)); scene.add(birome); }
telS = new THREE.Group(); telS.position.set(TEL.x, MESA_Y, TEL.z); telS.rotation.y = -0.12; OF.add(telS);
{
  telS.add(caja(0.12, 0.012, 0.1, M.navy3, 0, 0.006, 0, 0.004)); telS.add(caja(0.1, 0.07, 0.012, M.navy3, 0, 0.04, -0.035, 0.004));
  const piv = new THREE.Group(); piv.position.set(0, 0.018, 0.0); piv.rotation.x = -0.3; telS.add(piv);
  const S = 1.5, W = 0.08 * S, H = 0.16 * S;
  piv.add(caja(W + 0.008, H + 0.008, 0.013, mat(0xe0dccb, 0.5), 0, H / 2, 0, 0.012));
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: pantS, toneMapped: false })); sp.position.set(0, H / 2, 0.0072); piv.add(sp);
  telS.userData = { piv, sp, centro: V3(0, H / 2, 0.0072), H, W };
}
lapicero = new THREE.Group(); lapicero.position.set(0.6, MESA_Y, 1.02); OF.add(lapicero);
lapicero.add(mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.11, 18), M.navy3, 0, 0.055, 0));
for (const [dx, c, rz] of [[-0.016, M.cr, 0.12], [0.014, M.red, -0.1]]) { const l = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.16, 6), c, dx, 0.12, -0.006); l.rotation.z = rz; lapicero.add(l); }
// ---- el escritorio de Diego (atrás a la izquierda) con su monitor vertical (fichas, de decorado) ----
{
  OF.add(escritorio(DESK_S.x0, DESK_S.x1, DESK_S.z0, DESK_S.z1));
  OF.add(escritorio(DESK_D.x0, DESK_D.x1, DESK_D.z0, DESK_D.z1));
  monitor = new THREE.Group(); monitor.position.set(MON.x, MESA_Y, MON.z); monitor.rotation.y = MON.ry; OF.add(monitor);
  monitor.add(caja(0.08, 0.22, 0.08, M.navy, 0, 0.11, -0.05)); monitor.add(caja(0.28, 0.02, 0.2, M.navy, 0, 0.01, -0.03));
  monitor.add(caja(MON.W + 0.05, MON.H + 0.05, 0.045, M.navy, 0, 0.2 + MON.H / 2, 0, 0.018));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MON.W, MON.H), new THREE.MeshBasicMaterial({ map: pantM, toneMapped: false })); pm.position.set(0, 0.2 + MON.H / 2, 0.024); monitor.add(pm);
  const tec = new THREE.Group(); tec.position.set(-0.83, MESA_Y, -1.84); tec.rotation.y = 0.08; OF.add(tec);
  tec.add(caja(0.42, 0.02, 0.14, M.navy3, 0, 0.01, 0, 0.008));
  OF.add(caja(0.24, 0.02, 0.32, M.gd, -0.42, MESA_Y + 0.01, -2.02, 0.006)); OF.add(caja(0.24, 0.02, 0.32, M.navy3, -0.41, MESA_Y + 0.03, -2.03, 0.006));
  // la pantalla de Diego: fichas de propiedades en grilla (decorado)
  const { x } = pantM.userData, w = 1000, h = 1600;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#efeee5"; x.font = F(800, 70); x.textBaseline = "middle"; x.fillText("Propiedades", 44, 88);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const a = 40 + c * 470, b = 210 + r * 345; rr(x, a, b, 450, 320, 24, "#ffffff", "#d9d7c9", 5); fotoLiving(x, a + 18, b + 18, 414, 170); x.fillStyle = "#59606c"; x.fillRect(a + 22, b + 214, 260, 22); x.fillStyle = "#3fa60a"; x.fillRect(a + 22, b + 262, 180, 26); }
  pantM.needsUpdate = true;
  sombras(OF);
}
// ---- LA PUERTA VIDRIADA (adelante a la izquierda, entre los parantes x = -1.4 y 0) con la campanita ----
const PUE = { x0: -1.22, x1: -0.2, alto: 2.12 };
let puertaOf, campana;
{
  const z = OFI.z1 - 0.02;
  for (const x of [PUE.x0, PUE.x1]) OF.add(caja(0.07, PUE.alto + 0.04, 0.1, M.navy3, x, PUE.alto / 2, z));
  OF.add(caja(PUE.x1 - PUE.x0 + 0.07, 0.07, 0.1, M.navy3, (PUE.x0 + PUE.x1) / 2, PUE.alto + 0.02, z));
  puertaOf = new THREE.Group(); puertaOf.position.set(PUE.x0 + 0.04, 0, z - 0.02); OF.add(puertaOf);
  const PW = PUE.x1 - PUE.x0 - 0.08;
  for (const [w, h, x, y] of [[PW, 0.09, PW / 2, PUE.alto - 0.07], [PW, 0.14, PW / 2, 0.1], [0.07, PUE.alto - 0.08, 0.035, PUE.alto / 2], [0.07, PUE.alto - 0.08, PW - 0.035, PUE.alto / 2]]) puertaOf.add(caja(w, h, 0.045, M.navy3, x, y, 0, 0.008));
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.12, PUE.alto - 0.3), new THREE.MeshBasicMaterial({ color: 0xcfe2f2, transparent: true, opacity: 0.22, depthWrite: false })); vid.position.set(PW / 2, PUE.alto / 2 + 0.02, 0); puertaOf.add(vid);
  // el vinilo "SILVANA PROPIEDADES" (se lee al revés desde adentro)
  const vt = lienzo(1024, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.save(); x.translate(w, 0); x.scale(-1, 1); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SILVANA", 900, 120, w - 60); x.fillText("SILVANA", w / 2, 86); x.font = F(800, 70); x.fillText("PROPIEDADES", w / 2, 190); x.restore(); });
  const vin = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.175), new THREE.MeshBasicMaterial({ map: vt, transparent: true, depthWrite: false })); vin.position.set(PW / 2, 1.42, -0.004); vin.rotation.y = Math.PI; puertaOf.add(vin);
  puertaOf.add(caja(0.03, 0.26, 0.05, M.gris, PW - 0.1, 1.05, -0.04, 0.012));   // el tirador
  // la campanita de bronce apagado colgada de un brazo arriba de la puerta (adentro)
  const bronce = mat(0xb08d57, 0.35, { metalness: 0.55 });
  OF.add(caja(0.03, 0.03, 0.2, M.navy3, PUE.x0 + 0.3, PUE.alto + 0.1, z - 0.12, 0.006));
  campana = new THREE.Group(); campana.position.set(PUE.x0 + 0.3, PUE.alto + 0.09, z - 0.2); OF.add(campana);
  campana.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.06, 6), M.navy, 0, -0.03, 0));
  campana.add(mesh(new THREE.CylinderGeometry(0.018, 0.045, 0.07, 18, 1, true), bronce, 0, -0.095, 0));
  campana.add(mesh(new THREE.SphereGeometry(0.018, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), bronce, 0, -0.06, 0));
  campana.add(mesh(new THREE.SphereGeometry(0.01, 10, 8), M.navy, 0, -0.13, 0));
  sombras(campana);
}
