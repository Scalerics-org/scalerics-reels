
// =====================================================================================================
// LAS PANTALLAS: la tablet del mostrador (la entrega nueva con el pin; el panel del día), el celular de Mónica (el aviso
// "Tu pedido salió · Llega 10:40"; "Entregado"), el celular de Cacho (la llamada; "Llegaste") y el de Gustavo (la llamada
// entrante de Cacho). Chat genérico: crema y navy, sin el verde ni el logo de WhatsApp. Mapa dibujado de cero (sin el estilo
// de ninguna app de mapas). Textos ≥ 42 px en el lienzo.
// =====================================================================================================
// el camioncito navy de Materiales Gustavo (de costado) para los mapas
function camioncito(x, cx, cy, s, dir = 1) {
  x.save(); x.translate(cx, cy); x.scale(dir, 1);
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(-s * 0.62, -s * 0.42, s * 0.86, s * 0.62, s * 0.1); x.fill();
  x.fillStyle = "#c9a86a"; x.beginPath(); x.roundRect(-s * 0.56, -s * 0.36, s * 0.74, s * 0.3, s * 0.08); x.fill();
  x.fillStyle = "#1f3254"; x.beginPath(); x.roundRect(-s * 0.56, -s * 0.08, s * 0.74, s * 0.22, s * 0.04); x.fill();
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(s * 0.22, -s * 0.22, s * 0.42, s * 0.42, s * 0.1); x.fill();
  x.fillStyle = "#b9cde0"; x.fillRect(s * 0.34, -s * 0.14, s * 0.2, s * 0.14);
  for (const wx of [-s * 0.36, s * 0.4]) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(wx, s * 0.22, s * 0.13, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(wx, s * 0.22, s * 0.05, 0, 7); x.fill(); }
  x.restore();
}
// el pin dibujado (gota verde con el punto crema y borde navy); caer 0..1 (cae desde arriba con rebote)
function pinDib(x, px, py, R, caer = 1) {
  if (caer <= 0) return;
  const dy = (1 - bk(caer)) * -R * 5;
  x.save(); x.translate(px, py + dy);
  x.fillStyle = "rgba(11,18,32,0.25)"; x.beginPath(); x.ellipse(0, -dy, R * 0.6 * caer, R * 0.22 * caer, 0, 0, 7); x.fill();
  x.fillStyle = "#0b1220"; x.beginPath(); x.arc(0, -R * 1.35, R * 1.12, Math.PI * 0.82, Math.PI * 0.18); x.lineTo(0, R * 0.12); x.closePath(); x.fill();
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, -R * 1.35, R * 0.92, Math.PI * 0.8, Math.PI * 0.2); x.lineTo(0, -R * 0.12); x.closePath(); x.fill();
  x.fillStyle = "#efeee5"; x.beginPath(); x.arc(0, -R * 1.35, R * 0.38, 0, 7); x.fill();
  x.restore();
}
// el mapa del camino viejo: el balasto crema, dos filas de eucaliptos (círculos verde gris), los terrenos, la tranquera de lo de
// Mónica; la ruta verde del camión hasta el pin (u: dónde va el camioncito; ruta: 0..1 cuánto se dibuja)
const MAPA_EU = 14;
function mapaCamino(x, X, Y, W, H, { pin = 1, u = -1, ruta = 0, ojo = false } = {}) {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, 26); x.clip();
  x.fillStyle = "#d9dcc4"; x.fillRect(X, Y, W, H);
  // los terrenos (navy muy claro) y el de Mónica (terracota apagado, con el ladrillo)
  x.fillStyle = "#c4ccd6"; for (let j = 0; j < 4; j++) { x.fillRect(X + W * 0.04, Y + H * (0.04 + j * 0.24), W * 0.3, H * 0.2); x.fillRect(X + W * 0.66, Y + H * (0.04 + j * 0.24), W * 0.3, H * 0.2); }
  x.fillStyle = "#d9a58f"; x.fillRect(X + W * 0.04, Y + H * 0.28, W * 0.3, H * 0.2);
  // el camino
  x.fillStyle = "#f1ead6"; x.fillRect(X + W * 0.42, Y, W * 0.16, H);
  x.fillStyle = "#e3d9bd"; x.fillRect(X + W * 0.47, Y, W * 0.02, H); x.fillRect(X + W * 0.51, Y, W * 0.02, H);
  // los eucaliptos: todos iguales
  for (let i = 0; i < MAPA_EU; i++) for (const s of [-1, 1]) {
    const cx = X + W * (0.5 + s * 0.13), cy = Y + H * (0.03 + i * 0.072), r = W * 0.032;
    x.fillStyle = "#6d8070"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = "#8fa391"; x.beginPath(); x.arc(cx - r * 0.25, cy - r * 0.25, r * 0.55, 0, 7); x.fill();
  }
  // la ruta: desde abajo por el camino hasta la tranquera y adentro del terreno
  const P = [[0.5, 1.0], [0.5, 0.38], [0.26, 0.38]];
  if (ruta > 0) {
    x.strokeStyle = "#5ce611"; x.lineWidth = W * 0.035; x.lineCap = "round"; x.lineJoin = "round";
    const L1 = 0.62, L2 = 0.24, tot = L1 + L2, r = ruta * tot;
    x.beginPath(); x.moveTo(X + P[0][0] * W, Y + P[0][1] * H);
    if (r <= L1) x.lineTo(X + 0.5 * W, Y + (1 - r) * H); else { x.lineTo(X + 0.5 * W, Y + 0.38 * H); x.lineTo(X + (0.5 - (r - L1)) * W, Y + 0.38 * H); }
    x.stroke();
  }
  if (u >= 0) { const yy = lerp(0.98, 0.42, u); camioncito(x, X + W * 0.5, Y + H * yy, W * 0.13, 1); }
  pinDib(x, X + W * 0.2, Y + H * 0.4, W * 0.055, pin);
  x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, W, H, 26); x.stroke();
}
// ---- Q1t · la tablet: "Nueva entrega" (el pin cae en el terreno de Mónica y la tarjeta se completa) ----
const TW = 1000, TH = 1430;
const tabT = lienzo(TW, TH, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); });
const TABLET = crearTablet(tabT, 0.2, 0.286, 0.28); scene.add(TABLET);
function fila2(x, X, Y, W, et, val, ok = false) {
  x.fillStyle = "#ffffff"; x.strokeStyle = ok ? "#3fa60a" : "#b4b2a3"; x.lineWidth = ok ? 8 : 5; x.beginPath(); x.roundRect(X, Y, W, 104, 22); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#3a4256"; x.font = F(800, 46); x.fillText(et, X + 28, Y + 54);
  x.fillStyle = "#0b1220"; x.font = F(900, 50); const xx = X + 28 + x.measureText(et).width + 20; ajustar(x, val, 900, 50, W - (xx - X) - 90); x.fillText(val, xx, Y + 54);
  if (ok) tilde(x, X + W - 52, Y + 54, 44, "#3fa60a", 11);
}
function dibujarEntrega(x, W, H, { pin = 0, datos = 0, agendada = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Nueva entrega · Martes", "Obra Casa Mónica");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 214, W - 72, 120, 24); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 54); x.fillText("Arena gruesa 3 m³", 68, 274); x.textAlign = "right"; x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText("$ 7.200", W - 66, 276);
  // el mapa con la ubicación
  x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = F(800, 46); x.fillText(pin > 0.9 ? "Ubicación" : "Ubicación: esperando…", 44, 384);
  if (pin > 0.9) tilde(x, 44 + x.measureText("Ubicación").width + 40, 384, 42, "#3fa60a", 11);
  mapaCamino(x, 36, 420, W - 72, 520, { pin });
  if (pin <= 0) { x.fillStyle = "rgba(239,238,229,0.55)"; x.beginPath(); x.roundRect(36, 420, W - 72, 520, 26); x.fill(); }
  const rows = [["Contacto:", "Mónica · 099 3·· ···"], ["Recibe:", "Pepe"], ["Franja:", "10:00 a 11:00"]];
  rows.forEach(([a, b], i) => { if (datos > i) fila2(x, 36, 968 + i * 120, W - 72, a, b, true); });
  if (agendada) {
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(36, 1330 - 4, W - 72, 92, 46); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 56); const tx = "Entrega agendada"; const tw = x.measureText(tx).width; x.fillText(tx, W / 2 - 30, 1374); tilde(x, W / 2 - 30 + tw / 2 + 40, 1374, 46, "#0b1220", 12);
  }
}
// ---- Q5i · la tablet: el panel "Entregas de hoy" ----
const ENTREGAS = [["10:41", "Casa Mónica", "arena 3 m³"], ["11:28", "Rulo", "20 portland"], ["12:05", "Susana", "arena 2 m³"], ["13:10", "Obra Tito", "arena 3 m³"], ["14:02", "Beto", "40 portland"], ["14:40", "Carmen", "ladrillo"], ["15:25", "Néstor", "pedregullo"], ["16:05", "Daniel", "hierro del 8"], ["16:50", "Raúl", "arena 2 m³"]];
function dibujarPanel(x, W, H, { n = 9, numero = 1 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Entregas de hoy", "Martes · Materiales Gustavo");
  ENTREGAS.forEach(([h, q, m], i) => {
    if (i >= n) return; const y = 214 + i * 92;
    x.fillStyle = i === 3 ? "#cfeebc" : "#ffffff"; x.strokeStyle = "#c9c6bb"; x.lineWidth = 4; x.beginPath(); x.roundRect(30, y, W - 60, 80, 18); x.fill(); x.stroke();
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#3a4256"; x.font = F(800, 42); x.fillText(h, 54, y + 41);
    x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText(q, 210, y + 41); x.fillStyle = "#3a4256"; x.font = F(700, 40); x.fillText(m, 560, y + 41);
    x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(W - 78, y + 40, 26, 0, 7); x.fill(); tilde(x, W - 78, y + 41, 30, "#0b1220", 8);
  });
  if (numero) {
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(30, 1050, W - 60, 330, 36); x.fill();
    x.fillStyle = "#5ce611"; x.textAlign = "center"; x.font = F(900, 128); x.fillText("9 de 9", W / 2, 1150);
    x.fillStyle = "#efeee5"; x.font = F(800, 56); x.fillText("a la primera", W / 2, 1250);
    x.fillStyle = "#b9c3d3"; x.font = F(800, 46); x.fillText("Segundos viajes: 0", W / 2, 1330);
  }
}
// ---- el celular de Mónica (inserto) ----
// Q2c · "Tu pedido salió" · "Llega 10:40" · el camioncito avanza por el mapa
function dibujarSalio(x, W, H, { llega = 1, u = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  fecha(x, W, 214, "HOY 8:02");
  const dy = (1 - eo(Math.min(1, llega))) * 60, X = 26, Y = 300 + dy, w = W - 52;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, 940, [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(X + 20, Y + 20, w - 40, 84, 18); x.fill();
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 50); x.fillText("Tu pedido salió", X + 46, Y + 63);
  x.fillStyle = "#3a4256"; x.font = F(800, 46); x.fillText("Arena gruesa 3 m³", X + 30, Y + 160);
  x.fillStyle = "#0b1220"; x.font = F(900, 98); x.fillText("Llega", X + 30, Y + 270); x.fillStyle = "#3fa60a"; x.fillText("10:40", X + 30 + x.measureText("Llega ").width, Y + 270);
  mapaCamino(x, X + 20, Y + 350, w - 40, 440, { pin: 1, u, ruta: 1 });
  boton(x, X + 20, Y + 820, w - 40, 96, "Ver el camión", { px: 50 });
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
}
// Q4i · "Entregado 10:41 · Recibió: Pepe" con la foto y la firma
function firmaCorta(x, cx, cy, s, p = 1) {
  const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push([cx - s + u * s * 2, cy + Math.sin(u * 9) * s * 0.18 - Math.sin(u * 3.1) * s * 0.22 + (u > 0.8 ? (u - 0.8) * s * 0.9 : 0)]); }
  const N = Math.max(2, Math.round(pts.length * cl(p)));
  x.strokeStyle = "#22325a"; x.lineWidth = s * 0.06; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(...pts[0]); for (let i = 1; i < N; i++) x.lineTo(...pts[i]); x.stroke();
}
function dibujarEntregado(x, W, H, { llega = 1 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  // el aviso de antes, arriba y chico
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 4; x.beginPath(); x.roundRect(26, 214, W - 52, 110, [8, 26, 26, 26]); x.fill(); x.stroke();
  x.fillStyle = "#3a4256"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 42); x.fillText("Tu pedido salió · Llega 10:40", 50, 270);
  fecha(x, W, 350, "HOY 10:41");
  const dy = (1 - eo(Math.min(1, llega))) * 60, X = 26, Y = 436 + dy, w = W - 52;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, 800, [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(X + 20, Y + 20, w - 40, 96, 22); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Entregado 10:41", X + 44, Y + 70); tilde(x, X + w - 76, Y + 70, 50, "#0b1220", 13);
  x.save(); x.beginPath(); x.roundRect(X + 20, Y + 136, w - 40, 380, 20); x.clip(); x.drawImage(AVATAR.foto, X + 20, Y + 136, w - 40, (w - 40) * 0.75); x.restore();
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Recibió: Pepe", X + 30, Y + 576);
  x.fillStyle = "#3a4256"; x.font = F(800, 44); x.fillText("Firma:", X + 30, Y + 680);
  x.strokeStyle = "#c9c6bb"; x.lineWidth = 4; x.beginPath(); x.moveTo(X + 190, Y + 730); x.lineTo(X + w - 40, Y + 730); x.stroke();
  firmaCorta(x, X + 400, Y + 690, 150, 1);
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
}
// ---- los celulares 3D (pantallas chicas, 400 x 810) ----
function llamada(x, w, h, cv, nombre, estado, entrante = false) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  avatar(x, cv, w / 2, 250, 120);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, nombre, 900, 62, w - 40); x.fillText(nombre, w / 2, 450);
  x.fillStyle = "#5ce611"; ajustar(x, estado, 800, 44, w - 40); x.fillText(estado, w / 2, 520);
  if (entrante) { x.fillStyle = "#c7655b"; x.beginPath(); x.arc(100, 690, 56, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 100, 690, 56, 0, 7); x.fill(); }
  else { x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 690, 56, 0, 7); x.fill(); }
}
let claveCel3 = {};
function celular3D(tex, k, f) { if (claveCel3[tex.uuid] === k) return; claveCel3[tex.uuid] = k; f(tex.userData.x, 400, 810); tex.needsUpdate = true; }
function pantallasCel(t, pa) {
  celular3D(celGuT, t >= T.vibra ? "cacho" : "mon", (x, w, h) => t >= T.vibra ? llamada(x, w, h, AVATAR.cacho, "Cacho", "llamando…", true) : llamada(x, w, h, AVATAR.monica, "Mónica", "en llamada"));
  celular3D(celCaT, t >= P2 ? "llegaste" : "llam", (x, w, h) => {
    if (t >= P2) { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 52); x.fillText("Llegaste", w / 2, 76); mapaCamino(x, 20, 180, w - 40, 470, { pin: 1, u: 1, ruta: 1 }); x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText("Casa Mónica", w / 2, 720); }
    else llamada(x, w, h, AVATAR.gustavo, "Gustavo", "altavoz");
  });
  celular3D(celMoT, t >= P2 ? (t >= T.q4 ? "ent" : "salio") : "llam", (x, w, h) => {
    if (t < P2) { llamada(x, w, h, AVATAR.gustavo, "Gustavo", "en llamada"); return; }
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#5ce611"; x.fillRect(0, 120, w, 6);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(20, 170, w - 40, 340, 24); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 44); x.fillText("Tu pedido salió", 40, 230);
    x.font = F(900, 70); x.fillText("Llega", 40, 330); x.fillStyle = "#3fa60a"; x.fillText("10:40", 40, 420);
  });
  celular3D(celCaMT, "firma", (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 44); x.fillText("Casa Mónica", 28, 66);
    x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("Recibe: Pepe", 28, 200);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(20, 260, w - 40, 300, 22); x.fill(); x.stroke();
    firmaCorta(x, w / 2, 410, 120, 1);
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(20, 620, w - 40, 110, 55); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 48); x.fillText("Confirmar", w / 2, 676);
  });
}
// ---- los insertos a pantalla (pegados a la cámara) ----
// la tablet en el mostrador (fondo del galpón) y el celular de Mónica en su obra (cielo claro, el ladrillo y la tierra)
const INS_T = { g: new THREE.Group() }; crearFondoInserto(INS_T.g);
const TAB = crearCelInserto(Math.round(TW * 0.94), Math.round(TH * 0.94), 540, 1000, 36, { funda: 0x0b1220 }); INS_T.g.add(TAB.g);
{ const at = new THREE.Mesh(rbox(560 / PXK, 46 / PXK, 0.005, 16 / PXK, 2), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); at.position.set(0, (960 - 1720) / PXK, -0.034); INS_T.g.add(at); }
const INS_O = { g: new THREE.Group() };
{
  const g = INS_O.g;
  const cie = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xdde4e2 })); cie.position.z = -0.06; g.add(cie);
  const t = ladMurT.clone(); t.needsUpdate = true; t.repeat.set(3.5, 4.5);
  const mu = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 900 / PXK), new THREE.MeshBasicMaterial({ map: t })); mu.position.set(0, (960 - 1340) / PXK, -0.059); g.add(mu);
  const ti = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 340 / PXK), new THREE.MeshBasicMaterial({ color: 0xcfc9b6 })); ti.position.set(0, (960 - 1880) / PXK, -0.058); g.add(ti);
}
const CELO = crearCelInserto(CW, CH, 540, 1000, 34, { camara: true, funda: 0x1f3254 }); INS_O.g.add(CELO.g);
for (const I of [INS_T, INS_O]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
let claveTab = "", claveTab3 = "", claveCel = "";
const q = (v, n = 8) => Math.round(cl(v) * n) / n;
function dibujarTabInserto(t, pa) {
  let e, f;
  if (pa === "Q1t") { e = { k: "ent", pin: q(sg(t, T.pin, T.pin + 0.4), 10), datos: Math.min(3, Math.floor(Math.max(0, t - T.pin - 0.3) / 0.12)), agendada: t >= T.agendada ? 1 : 0 }; f = (x) => dibujarEntrega(x, TW, TH, e); }
  else if (pa === "Q5i") { e = { k: "pan", n: Math.min(9, Math.floor((t - T.q5i) / 0.07) + 4), numero: t >= T.q5i + 0.55 ? 1 : 0 }; f = (x) => dibujarPanel(x, TW, TH, e); }
  else return;
  const k = JSON.stringify(e); if (k === claveTab) return; claveTab = k;
  const x = TAB.tex.userData.x;
  x.save(); x.setTransform(TAB.IW / TW, 0, 0, TAB.IH / TH, 0, 0); f(x); x.restore(); TAB.tex.needsUpdate = true;
}
// la tablet 3D del mostrador: en Q1 muestra la entrega nueva; en Q5 y el cierre el panel
function ponerTablet3D(t) {
  const e = t >= T.q5 ? "pan" : t >= T.q1t ? "ent2" : "ent0";
  if (e === claveTab3) return; claveTab3 = e;
  const x = tabT.userData.x;
  if (e === "pan") dibujarPanel(x, TW, TH, { n: 9, numero: 1 }); else dibujarEntrega(x, TW, TH, e === "ent2" ? { pin: 1, datos: 3, agendada: 1 } : { pin: 0, datos: 0 });
  tabT.needsUpdate = true;
}
function dibujarCelInserto(t, pa) {
  let k, f;
  if (pa === "Q2c") { const e = { llega: q(sg(t, T.llega, T.llega + 0.3), 6), u: q(sg(t, T.q2c + 0.2, T.q2m) * 0.35, 20) }; k = pa + JSON.stringify(e); f = (x) => dibujarSalio(x, CW, CH, e); }
  else if (pa === "Q4i") { const e = { llega: q(sg(t, T.entregado, T.entregado + 0.3), 6) }; k = pa + JSON.stringify(e); f = (x) => dibujarEntregado(x, CW, CH, e); }
  else return;
  if (k === claveCel) return; claveCel = k;
  f(CELO.tex.userData.x); CELO.tex.needsUpdate = true;
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos en dos tiempos: la "a" hasta CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const GL = {
  m1a: crearGlobo(["Gustavo,", "¿y la [arena?]"], 76), m1: crearGlobo(["Gustavo, ¿y la arena?", "Tengo a Pepe", "abrazado a la [pala.]"], 64),
  g2: crearGlobo(["Salió a las [ocho.]"], 76),
  c3a: crearGlobo(["Gustavo."], 80), c3: crearGlobo(["Gustavo.", "Acá dice: después", "del [eucalipto.]"], 64),
  g4a: crearGlobo(["Sí."], 84), g4: crearGlobo(["Sí. Después", "del [eucalipto.]"], 76),
  c5: crearGlobo(["Son todos", "[eucaliptos.]"], 86),
  m6: crearGlobo(["Gustavo,", "llegó la [arena.]"], 76),
  g7: crearGlobo(["¿[Viste?]"], 86),
  m8: crearGlobo(["Al de [al lado.]"], 86),
  t9: crearGlobo(["¡Gracias,", "[Gustavo!]"], 86),
  g11: crearGlobo(["¿[Dirección?]"], 86),
  m12: crearGlobo(["Después del", "[eucalipto.]"], 80),
  g13: crearGlobo(["Mandame la", "[ubicación.]"], 80),
  m14: crearGlobo(["Pepe:", "[diez y cuarenta.]"], 74),
  p15: crearGlobo(["Suelto", "la [pala.]"], 86),
  c16: crearGlobo(["Era este", "[eucalipto.]"], 86),
  t17a: crearGlobo(["Gustavo,"], 80), t17: crearGlobo(["Gustavo, ¿no", "se te pierde", "otra [arena?]"], 70),
  g18a: crearGlobo(["Ya no."], 86), g18: crearGlobo(["Ya no.", "Mandame la", "[ubicación.]"], 76),
  rotP3: crearRotulo([["La dirección:", "#efeee5", 56], ["en un papel", "#efeee5", 56]], 56, ROJO),
  rotP5: crearRotulo([["Arena al vecino: $ 7.200", "#efeee5", 52], ["Segundo viaje: sin cobrar", "#efeee5", 46], ["Pepe: desde las 8 con la pala", "#efeee5", 46]], 46, ROJO),
  rotQ1: crearRotulo([["Cada entrega con [ubicación],", null, 50], ["contacto y franja", null, 50]], 50),
  rotQ2: crearRotulo([["Al cliente le avisa solo:", null, 52], ["sale y a qué [hora] llega", null, 52]], 52),
  rotQ3: crearRotulo([["El chofer va al [pin],", null, 56], ["no al eucalipto", null, 56]], 56),
  rotQ4: crearRotulo([["Foto y [firma]", null, 58], ["de cada entrega", null, 54]], 56),
  rotQ5: crearRotulo([["Todas las entregas", null, 54], ["del día, a la [vista]", null, 54]], 54),
};
const GUIAS = [crearGuia(), crearGuia()];
