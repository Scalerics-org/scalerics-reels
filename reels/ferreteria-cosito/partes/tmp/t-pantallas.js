// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
// las fotos: cada pieza 3D renderizada una vez a un lienzo (la misma pieza que se ve en el mostrador)
function foto(obj, W, H, { giro = [0, 0, 0], fondo = "#dfe6ea", llena = 0.8 } = {}) {
  const s = new THREE.Scene(); s.background = new THREE.Color(fondo); s.environment = scene.environment; s.environmentIntensity = 0.7;
  const g = new THREE.Group(); g.add(obj); g.rotation.set(...giro); s.add(g); g.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3()), t = b.getSize(new THREE.Vector3());
  const l = new THREE.DirectionalLight(0xffffff, 2.2); l.position.set(c.x - 1, c.y + 2, c.z + 2.5); l.target.position.copy(c); s.add(l, l.target); s.add(new THREE.HemisphereLight(0xffffff, 0x9aa4b0, 1.3));
  const f = 24, d = Math.max(t.y, (t.x * H) / W) / llena / (2 * Math.tan((f * D2R) / 2)) + t.z / 2, cam = new THREE.PerspectiveCamera(f, W / H, 0.01, 50); cam.position.set(c.x, c.y + d * 0.12, c.z + d); cam.lookAt(c);
  const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  renderer.setRenderTarget(rt); renderer.render(s, cam); const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px); renderer.setRenderTarget(null); rt.dispose();
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d"), im = x.createImageData(W, H);
  const aS = (v) => { v /= 255; return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); };   // el render target guarda lineal
  for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const a = ((H - 1 - y) * W + i) * 4, o = (y * W + i) * 4; for (let k = 0; k < 3; k++) im.data[o + k] = aS(px[a + k]); im.data[o + 3] = 255; }
  x.putImageData(im, 0, 0); return cv;
}
const FOTOS = { flot: foto(crearFlotador(), 520, 440, { giro: [0, -0.35, -1.12] }), cart: foto(crearCartucho(), 440, 440, { giro: [0.25, 0.5, 0.35] }), sif: foto(crearSifon(), 440, 440, { giro: [0.1, -0.35, 0] }) };
FOTOS.cartW = foto(crearCartucho(), 664, 330, { giro: [0.25, 0.5, 1.15], llena: 0.7 });
const ponFoto = (x, cv, X, Y, w, h, R = 28) => { x.save(); x.beginPath(); x.roundRect(X, Y, w, h, R); x.clip(); const k = Math.max(w / cv.width, h / cv.height); x.drawImage(cv, X + (w - cv.width * k) / 2, Y + (h - cv.height * k) / 2, cv.width * k, cv.height * k); x.restore(); };
const lupa = (x, cx, cy, r, c) => { x.strokeStyle = c; x.lineWidth = r * 0.34; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + r * 0.75, cy + r * 0.75); x.lineTo(cx + r * 1.6, cy + r * 1.6); x.stroke(); };
const tabT = lienzo(960, 1280, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET);
const barra = (x, w, txt, cursor, alto = 230) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12);
  x.fillStyle = "#ffffff"; rr(x, 34, 40, w - 68, alto - 80, 46); lupa(x, 104, alto / 2 - 6, 26, "#16243d");
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; const p = ajustar(x, txt || " ", 800, 96, w - 270); x.font = F(800, p); x.fillText(txt, 176, alto / 2 + 4); if (cursor) { const tw = x.measureText(txt).width; x.fillStyle = "#3fa60a"; x.fillRect(184 + tw, alto / 2 - 48, 9, 96); }
};
// el buscador: n letras de "cosito", c tarjetas que ya entraron, sel la elegida
function dibujarBuscador(n, c, sel = -1) {
  if (yaDib(tabT, `b|${n}|${c}|${sel}`)) return; const { x } = tabT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280); barra(x, w, "cosito".slice(0, n), c < 3);
  if (c > 0) { x.fillStyle = "#16243d"; x.font = F(800, 66); x.fillText("3 cositos", 44, 302); }
  const L = [[FOTOS.flot, "Flotador de", "cisterna"], [FOTOS.cart, "Cartucho de", "canilla 35 mm"], [FOTOS.sif, "Sifón de", "pileta"]];
  L.slice(0, c).forEach(([f, a, b], i) => { const y = 356 + i * 304; x.fillStyle = i === sel ? "#5ce611" : "#ffffff"; rr(x, 34, y, w - 68, 286, 40); if (i === sel) { x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(34, y, w - 68, 286, 40); x.stroke(); }
    ponFoto(x, f, 54, y + 20, 290, 246); x.fillStyle = "#0b1220"; x.font = F(800, 74); x.fillText(a, 374, y + 100); x.fillText(b, 374, y + 192, 530); });
  tabT.needsUpdate = true;
}
function dibujarFicha(u) {
  if (yaDib(tabT, `f|${Math.round(u * 10)}`)) return; const { x } = tabT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 262); x.fillStyle = "#5ce611"; x.fillRect(0, 262, w, 12);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(900, 104); x.fillText("Flotador", 44, 82); x.fillText("de cisterna", 44, 190);
  ponFoto(x, FOTOS.flot, 34, 304, 440, 350, 36);
  const s = 0.88 + 0.12 * bk(u); x.save(); x.translate(710, 479); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -216, -175, 432, 350, 40); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(800, 80); x.fillText("Gaveta", 0, -96); x.font = F(900, 200); x.fillText("115", 0, 56); x.restore();
  x.textAlign = "left"; x.fillStyle = "#ffffff"; rr(x, 34, 684, w - 68, 270, 36); x.fillStyle = "#5d6b80"; x.font = F(800, 58); x.fillText("Le dicen:", 74, 744); x.font = F(800, 72); { const a = x.measureText("cosito").width; x.fillStyle = "#5ce611"; rr(x, 62, 778, a + 24, 86, 16); x.fillStyle = "#0b1220"; x.fillText("cosito", 74, 822); x.fillText("de la cisterna,", 74 + a + 26, 822, 860 - a - 50); } x.fillText("boya", 74, 904);
  x.fillStyle = "#ffffff"; rr(x, 34, 984, 420, 262, 36); rr(x, 474, 984, 452, 262, 36); x.fillStyle = "#5d6b80"; x.font = F(800, 58); x.fillText("Quedan", 74, 1050); x.fillText("Precio", 514, 1050); x.fillStyle = "#0b1220"; x.font = F(900, 124); x.fillText("12", 74, 1160); x.fillText("$ 650", 508, 1160, 390);
  tabT.needsUpdate = true;
}
// el celular de Gustavo (Q3i): el mismo buscador, "cosito de la canilla"
function dibujarCel(e) {
  if (yaDib(celT, `c|${e}`)) return; const { x } = celT.userData, w = 720; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1440);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 330); x.fillStyle = "#5ce611"; x.fillRect(0, 330, w, 12); x.fillStyle = "#ffffff"; rr(x, 28, 84, w - 56, 212, 44); lupa(x, 92, 184, 24, "#16243d");
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(800, 70); const l1 = "cosito de la", l2 = "canilla"; const n = Math.round(e * 20); x.fillText(l1.slice(0, n), 158, 148); if (n > 12) x.fillText(l2.slice(0, n - 12), 158, 236);
  if (e >= 1) { ponFoto(x, FOTOS.cartW, 28, 372, w - 56, 330, 40); x.fillStyle = "#0b1220"; x.font = F(900, 80); x.fillText("Cartucho de", 36, 764); x.fillText("canilla 35 mm", 36, 858, w - 70);
    x.fillStyle = "#5ce611"; rr(x, 28, 926, w - 56, 200, 40); x.fillStyle = "#0b1220"; x.font = F(800, 74); x.fillText("Gaveta", 68, 1030); x.font = F(900, 140); x.textAlign = "right"; x.fillText("103", w - 66, 1032);
    x.textAlign = "left"; x.fillStyle = "#ffffff"; rr(x, 28, 1152, 316, 226, 36); rr(x, 364, 1152, 328, 226, 36); x.fillStyle = "#5d6b80"; x.font = F(800, 54); x.fillText("Quedan", 60, 1210); x.fillText("Precio", 394, 1210); x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText("8", 60, 1310); x.fillText("$ 220", 390, 1310, 280); }
  celT.needsUpdate = true;
}
