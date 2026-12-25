
// =====================================================================================================
// LOS PERSONAJES: Paola y Mica (las de tienda-cambio), los tres Reyes y el camello
// =====================================================================================================
const paola = crearPersonaje({ ...DEFECTO, nombre: "Paola", mejillasBajas: true, piel: PIEL.media, pelo: 0x2a1a12, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x22160f, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.g, mangas: "largas", cuello: MARCA.g, cuelloBotones: false, cuelloAlto: 0.07, pantalon: MARCA.navy2, zapatos: MARCA.cr, aros: MARCA.cr,
  labiosPegados: true, labios: 0xa8524f, mejillas: 0xd08470, panza: 1.0, nariz: 0.048, alto: 1.0, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const mica = crearPersonaje({ ...DEFECTO, nombre: "Mica", mejillasBajas: true, piel: PIEL.clara, pelo: 0x8a5a34, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x6a4428, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.08, chaleco: { color: MARCA.cr2, botones: MARCA.navy3 },
  pantalon: 0x3a3f4a, zapatos: 0xf6f5ee, labiosPegados: true, labios: 0xb35a5a, mejillas: 0xe8968a, panza: 0.96, nariz: 0.045, alto: 0.95, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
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
const melchor = crearRey(REYES.melchor), gaspar = crearRey(REYES.gaspar), baltasar = crearRey(REYES.baltasar);
const camello = crearCamello(); const CAMK = 1.5; camello.raiz.scale.setScalar(CAMK); scene.add(camello.raiz);
const BOCADO = new THREE.Group(); camello.mand.add(BOCADO); BOCADO.visible = false;   // el pasto que mastica en el cierre
for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1, m = mesh(new THREE.ConeGeometry(0.009, 0.2, 5), mat(i % 3 ? 0x86a83c : 0xa8b85a, 0.9), s * 0.05, -0.045, 0.28 + i * 0.015); m.rotation.set((i - 4) * 0.12, 0, s * -(1.2 + (i % 3) * 0.2)); BOCADO.add(m); }
for (const b of mica.brazos) b.puno.material = mat(MARCA.cr, 0.6);   // (r2) puños crema: la manga navy se perdía contra la tapa
const REY3 = [melchor, gaspar, baltasar], TODOS = [paola, mica, ...REY3];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// Paola despeinada (P3 y P4): mechones sueltos que salen del rodete y de la frente
const DESPEINE = new THREE.Group(); paola.cabeza.add(DESPEINE);
for (const [p, r] of [[[[0.05, 0.6, 0.1], [0.12, 0.68, 0.14], [0.2, 0.66, 0.2]], 0.011], [[[-0.08, 0.59, 0.1], [-0.17, 0.67, 0.1], [-0.25, 0.62, 0.15]], 0.011], [[[0.1, 0.55, 0.19], [0.17, 0.5, 0.27], [0.19, 0.41, 0.29]], 0.012], [[[-0.04, 0.56, 0.21], [-0.1, 0.52, 0.29], [-0.13, 0.45, 0.3]], 0.011], [[[0.02, 0.68, -0.14], [0.09, 0.78, -0.16], [0.17, 0.79, -0.1]], 0.012], [[[-0.03, 0.68, -0.14], [-0.12, 0.76, -0.12], [-0.2, 0.72, -0.08]], 0.011], [[[0.24, 0.42, 0.05], [0.33, 0.38, 0.09], [0.35, 0.28, 0.1]], 0.011], [[[-0.25, 0.42, 0.04], [-0.33, 0.35, 0.08], [-0.34, 0.26, 0.09]], 0.011]]) { const m = tuboVar(p.map((q, i) => (i ? q.map((v, j) => lerp(p[0][j], v, 0.82)) : q.map((v, j) => (p[0][1] > 0.65 && p[0][2] < 0 ? v : (v - (j === 1 ? CCY : 0)) * 0.84 + (j === 1 ? CCY : 0))))), [r * 0.75, r * 0.65, r * 0.15], 0x2a1a12, { nu: 20, nv: 8 }); m.castShadow = true; DESPEINE.add(m); }
// los celulares: el de Paola (funda crema) y el de Melchor (funda verde apagado), con cámara en la espalda
const pantP = lienzo(600, 1110, () => {}), pantM = lienzo(600, 1110, () => {});
const CEL_K = 1.55, CEL_H = 0.162 * CEL_K;
const conCamara = (c) => { const k = CEL_K, m = mesh(rbox(0.03 * k, 0.03 * k, 0.006, 0.008, 2), M.navy, -0.018 * k, 0.055 * k, -0.009); c.add(m); for (const [x, y] of [[-0.024, 0.061], [-0.012, 0.049]]) { const l = mesh(new THREE.CylinderGeometry(0.005 * k, 0.005 * k, 0.004, 16).rotateX(Math.PI / 2), M.gris, x * k, y * k, -0.0135); c.add(l); } return c; };
const celP = conCamara(crearCelular(pantP, MARCA.cr, 0.08 * CEL_K, CEL_H)); scene.add(celP);
const celM = conCamara(crearCelular(pantM, 0x3f6f35, 0.08 * CEL_K, CEL_H)); scene.add(celM);

// ---- avatares: la cara del personaje 3D renderizada chica en un círculo (los celulares y las burbujas) ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, 0.25, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + 1.6); cam.lookAt(c.x, c.y - 0.03, c.z);
    if (per.ojoLejano) per.ojoLejano(cam.position);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d");
    const id = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  AVATAR.paola = leer(paola, 0xefeee5);
  AVATAR.melchor = leer(melchor, 0x9fb4dc);
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };


// ================= PANTALLAS =================
const tarjetaBlanca = (x, X, Y, W, H, r = 28, borde = null, lw = 6) => { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
const caj = (x, X, Y, W, H, fondo, r = 30, borde = null, lw = 6) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
const txt = (x, t, X, Y, peso, px, color, ancho = 900, al = "center") => { x.textAlign = al; x.textBaseline = "middle"; x.fillStyle = color; ajustar(x, t, peso, px, ancho); x.fillText(t, X, Y); };
const cabCel = (x, w, t1) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 116); x.fillStyle = "#5ce611"; x.fillRect(0, 116, w, 8); txt(x, t1, 30, 62, 800, 46, "#efeee5", w - 60, "left"); };
// el monopatín dibujado de costado (la foto de la ficha)
function dibujoMono(x, cx, cy, s) {
  x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "#16243d"; x.lineWidth = s * 0.055; x.beginPath(); x.moveTo(cx - s * 0.4, cy + s * 0.3); x.lineTo(cx + s * 0.27, cy + s * 0.3); x.lineTo(cx + s * 0.14, cy - s * 0.4); x.stroke();
  x.strokeStyle = "#3fa60a"; x.lineWidth = s * 0.075; x.beginPath(); x.moveTo(cx + s * 0.0, cy - s * 0.4); x.lineTo(cx + s * 0.24, cy - s * 0.42); x.stroke();
  for (const X of [-0.42, 0.3]) { x.fillStyle = "#16243d"; x.beginPath(); x.arc(cx + X * s, cy + s * 0.38, s * 0.1, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx + X * s, cy + s * 0.38, s * 0.045, 0, 7); x.fill(); }
}
const boton = (x, w, y, h, t, on, px = 50) => { caj(x, 26, y, w - 52, h, on ? "#3fa60a" : "#5ce611", 34, "#0b1220", on ? 12 : 6); txt(x, t, 54, y + h / 2 + 2, 900, px, "#0b1220", w - 172, "left"); };   // (r1) texto a la izquierda: el toque cae a la derecha, sin pisarlo
const selector = (x, w, y, t, on) => { txt(x, "¿A qué departamento?", 34, y, 800, 48, "#0b1220", w - 60, "left"); caj(x, 26, y + 38, w - 52, 104, "#ffffff", 26, on ? "#5ce611" : "#16243d", on ? 12 : 6); txt(x, t, 60, y + 92, 900, 56, "#0b1220", 400, "left"); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(w - 112, y + 80); x.lineTo(w - 86, y + 104); x.lineTo(w - 60, y + 80); x.stroke(); };
let claveM = "";
function dibujarCelM(modo, u = 0) {
  const w = 600, h = 1110, { x } = pantM.userData, clave = `${modo}|${u}`; if (clave === claveM) return; claveM = clave;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
if (modo === "audio") { // P1: un chat genérico, grabando un audio
    x.fillStyle = "#dfe9f2"; x.fillRect(0, 0, w, h); cabCel(x, w, "Casa Pao"); caj(x, 150, 180, 424, 190, "#5ce611", 40); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.lineCap = "round"; for (let i = 0; i < 13; i++) { const a = 18 + 52 * Math.abs(Math.sin(i * 1.7 + 0.6)); x.beginPath(); x.moveTo(190 + i * 28, 275 - a); x.lineTo(190 + i * 28, 275 + a); x.stroke(); }
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 900, 130, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(w / 2 - 34, 815, 68, 115, 34); x.fill(); x.lineWidth = 14; x.beginPath(); x.arc(w / 2, 885, 58, 0.2, Math.PI - 0.2); x.moveTo(w / 2, 945); x.lineTo(w / 2, 985); x.stroke();
  } else if (modo === "ficha" || modo === "menu") {
    cabCel(x, w, "Casa Pao · Tienda online");
    caj(x, 26, 150, w - 52, 340, "#cfe0ee", 30); dibujoMono(x, w / 2, 316, 300);
    txt(x, "Monopatín", 34, 552, 900, 72, "#0b1220", 520, "left"); txt(x, "$ 1.890", 34, 636, 900, 76, "#2f8206", 520, "left");
    selector(x, w, 724, "Elegí", u >= 1);
    if (modo === "menu") { const L = ["Montevideo", "Paysandú", "Rivera", "Rocha", "Salto"]; caj(x, 26, 372, w - 52, 540, "#ffffff", 30, "#16243d", 8); L.forEach((d, i) => { const y = 390 + i * 101, on = u >= 2 && i === 2; if (on) caj(x, 40, y, w - 80, 98, "#5ce611", 20); txt(x, d, 70, y + 52, on ? 900 : 700, 58, "#0b1220", 460, "left"); }); }
    else txt(x, "Elegís y te dice qué día llega", w / 2, 936, 700, 36, "#3a4250", w - 60);
  } else if (modo === "rivera" || modo === "artigas" || modo === "retirar") {
    const ok = modo === "rivera"; cabCel(x, w, "Monopatín · $ 1.890"); selector(x, w, 176, ok ? "Rivera" : "Artigas", false);
    if (modo === "retirar") { caj(x, 26, 350, w - 52, 470, "#5ce611", 40, "#0b1220", 7); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 462, 74, 0, 7); x.fill(); tilde(x, w / 2, 468, 84, "#5ce611"); txt(x, "Pagado", w / 2, 596, 900, 104, "#0b1220", w - 90); txt(x, "Retirás el", w / 2, 688, 800, 60, "#0b1220", w - 90); txt(x, "martes 5", w / 2, 762, 900, 84, "#0b1220", w - 90); txt(x, "En el local de Casa Pao", w / 2, 890, 800, 46, "#1f3254", w - 60); }
    else {
      caj(x, 26, 344, w - 52, ok ? 262 : 344, ok ? "#5ce611" : "#ffffff", 36, ok ? "#0b1220" : "#b9574d", ok ? 7 : 10);
      if (ok) { txt(x, "Llega el", 60, 416, 900, 74, "#0b1220", 460, "left"); txt(x, "martes 5", 60, 520, 900, 100, "#0b1220", 380, "left"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w - 100, 512, 50, 0, 7); x.fill(); tilde(x, w - 100, 516, 58, "#5ce611");
        txt(x, "Para Reyes, compralo", w / 2, 664, 800, 48, "#0b1220", w - 60); txt(x, "hasta hoy, 20:00", w / 2, 726, 900, 56, "#0b1220", w - 60); boton(x, w, 784, 118, "Pagar $ 1.890 + envío", u >= 1, 48); txt(x, "Fecha estimada con los días", w / 2, 948, 600, 34, "#4a5262", w - 40); txt(x, "de reparto de la tienda", w / 2, 990, 600, 34, "#4a5262", w - 40); }
      else { txt(x, "Llega el jueves 7", w / 2, 408, 900, 60, "#0b1220", w - 90); txt(x, "No llega", w / 2, 510, 900, 104, "#b9574d", w - 90); txt(x, "para Reyes", w / 2, 620, 900, 88, "#b9574d", w - 90); boton(x, w, 734, 130, "Retirar en el local", u >= 1, 54); }
    }
  } else if (modo === "pagado") {
    x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 370, 130, 0, 7); x.fill(); tilde(x, w / 2, 380, 150, "#5ce611"); txt(x, "Pagado", w / 2, 630, 900, 130, "#0b1220", w - 60); txt(x, "Compra 1 de 19", w / 2, 770, 800, 62, "#0b1220", w - 60);
  } else if (modo === "compras") {
    caj(x, 0, 0, w, 214, u >= 18 ? "#5ce611" : "#16243d", 0); const c = u >= 18 ? "#0b1220" : "#efeee5"; txt(x, `${Math.min(18, u)} llegan`, w / 2, 66, 900, 78, c, w - 40); txt(x, "antes de Reyes" + (u >= 18 ? " ✓" : ""), w / 2, 152, 900, 60, c, w - 40);
    const orden = ["Rivera", ...DEPTOS.filter((d) => d !== "Rivera" && d !== "Artigas"), "Artigas"];
    orden.forEach((d, i) => { const X = i < 10 ? 12 : 304, y = 232 + (i % 10) * 74, art = d === "Artigas", ok = i < u && !art; caj(x, X, y, 284, 66, art ? "#ffffff" : ok ? "#d5f5bf" : "#ffffff", 16, art && u >= 18 ? "#b9574d" : null, 6); txt(x, d, X + 14, y + 35, 800, 33, art && u >= 18 ? "#b9574d" : "#0b1220", 214, "left"); if (ok) tilde(x, X + 254, y + 36, 32, "#2f8206", 9); });
  }
  pantM.needsUpdate = true;
}
// (r1) el agarre del celular: la mano queda detrás; por un borde asoma el pulgar apoyado en el marco y por el otro tres yemas
function crearAgarre(cel, piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), W = (0.08 * CEL_K) / 2; cel.add(g);
  const th = tuboVar([[W + 0.004, -0.085, -0.03], [W + 0.014, -0.062, -0.004], [W + 0.006, -0.038, 0.013], [W - 0.007, -0.018, 0.017]], [0.02, 0.019, 0.017, 0.014], piel, { nu: 24, nv: 14, rough: 0.55 }); g.add(th);
  for (let i = 0; i < 3; i++) { const c = mesh(new THREE.CapsuleGeometry(0.0125, 0.022, 6, 12).rotateX(Math.PI / 2), m, -W - 0.007, -0.075 + i * 0.027, -0.006); g.add(c); }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g;
}
const AGARRE_M = crearAgarre(celM, PIEL.clara), AGARRE_P = crearAgarre(celP, PIEL.media);
// los dedos que rodean el marcador
const DEDOS_MARCA = new THREE.Group(); marcador.add(DEDOS_MARCA);
for (let i = 0; i < 3; i++) { const t = mesh(new THREE.TorusGeometry(0.026, 0.0125, 10, 22, Math.PI * 1.35), mat(PIEL.media, 0.55), 0, 0.116 + i * 0.023, 0); t.rotation.set(Math.PI / 2, 0, 0); DEDOS_MARCA.add(t); }
// el pulso verde de cada toque (en px de la pantalla), pegado al celular
const PULSO = new THREE.Group(); celM.add(PULSO);
{ const a = new THREE.Mesh(new THREE.RingGeometry(0.72, 1, 40), new THREE.MeshBasicMaterial({ color: C.g, transparent: true, depthWrite: false, toneMapped: false })), b = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.1, 40), new THREE.MeshBasicMaterial({ color: C.navy, transparent: true, depthWrite: false })); PULSO.add(b, a); }
function ponerPulso(t, toques) { PULSO.visible = false; for (const [t0, X, Y] of toques) { const u = sg(t, t0 - 0.16, t0 + 0.02); if (u > 0 && u < 1) { PULSO.visible = true; PULSO.position.set((X / 600 - 0.5) * (0.08 * CEL_K - 0.004), (0.5 - Y / 1110) * (CEL_H - 0.006), 0.0085); PULSO.scale.setScalar(lerp(0.004, 0.0074, eo(u))); PULSO.children.forEach((m) => (m.material.opacity = u < 0.6 ? 1 : (1 - u) / 0.4)); } } }
// ---- el celular de Paola: tres consultas iguales, sin contestar ----
{
  const w = 600, h = 1110, { x } = pantP.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); txt(x, "Consultas", 34, 70, 900, 66, "#efeee5", 500, "left");
  [["¿Llega a Salto?", "S"], ["¿Llega antes", "N", "del 6?"], ["¿Cuánto demora", "C", "a Melo?"]].forEach(([a, l, b], i) => { const y = 160 + i * 300; caj(x, 20, y, w - 40, 274, "#ffffff", 34); x.fillStyle = ["#b9cde0", "#d9d7c9", "#c9ccd2"][i]; x.beginPath(); x.arc(84, y + 70, 44, 0, 7); x.fill(); txt(x, l, 84, y + 73, 900, 50, "#16243d"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w - 84, y + 70, 36, 0, 7); x.fill(); txt(x, "1", w - 84, y + 73, 900, 44, "#ffffff"); txt(x, a, 44, y + (b ? 160 : 190), 900, 64, "#0b1220", w - 88, "left"); if (b) txt(x, b, 44, y + 228, 900, 64, "#0b1220", w - 88, "left"); }); pantP.needsUpdate = true;
}
// ---- la tablet del mostrador: apagada · Q2 "Sin contestar: 0" · Q3 "Melchor · retira 2" ----
let claveL = "";
function dibujarTabL(modo) {
  const w = 800, h = 1120, { x } = pantL.userData; if (modo === claveL) return; claveL = modo;
  if (modo === "off") { x.fillStyle = "#101826"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.05)"; x.beginPath(); x.moveTo(0, 0); x.lineTo(w * 0.6, 0); x.lineTo(0, h * 0.7); x.closePath(); x.fill(); pantL.needsUpdate = true; return; }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 124); x.fillStyle = "#5ce611"; x.fillRect(0, 124, w, 10);
  txt(x, modo === "q2" ? "Casa Pao · Envíos" : "Retiros de hoy", 40, 66, 800, 66, "#efeee5", w - 80, "left");
  if (modo === "q2") {
    caj(x, 24, 160, w - 48, 330, "#5ce611", 36, "#0b1220", 6); txt(x, "Sin contestar", 60, 252, 900, 74, "#0b1220", 440, "left"); txt(x, "consultas de hoy", 60, 380, 700, 50, "#0b1220", 440, "left"); txt(x, "0", w - 140, 332, 900, 290, "#0b1220");
    txt(x, "Salen hoy: 27 pedidos", 40, 552, 900, 66, "#0b1220", w - 80, "left");
    [["Salto", "llega lunes 4"], ["Rivera", "llega martes 5"], ["Canelones", "llega jueves 31"]].forEach(([a, b], i) => { const y = 604 + i * 162; caj(x, 24, y, w - 48, 148, "#ffffff", 28, "#b4b2a3", 5); txt(x, a, 54, y + 50, 900, 58, "#0b1220", 560, "left"); txt(x, b, 54, y + 108, 800, 48, "#2f8206", 560, "left"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 96, y + 74, 42, 0, 7); x.fill(); tilde(x, w - 96, y + 78, 48, "#0b1220", 11); });
  } else {
    caj(x, 24, 180, w - 48, 620, "#ffffff", 40, "#5ce611", 12); txt(x, "Melchor", w / 2, 310, 900, 168, "#0b1220", w - 110); txt(x, "retira 2", w / 2, 480, 900, 136, "#2f8206", w - 110); txt(x, "Monopatín × 2", w / 2, 620, 800, 72, "#0b1220", w - 110); caj(x, 170, 690, w - 340, 84, "#5ce611", 42); txt(x, "Pagado ✓", w / 2, 734, 900, 58, "#0b1220");
    txt(x, "martes 5 de enero", w / 2, 890, 700, 52, "#4a5262", w - 80);
  }
  pantL.needsUpdate = true;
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
function crearGlobo(lineas, px = 80, { cab = null, minW = 0 } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const cabH = cab ? Math.round(px * 1.15) : 0, cabF = Math.max(Math.round(px * 0.6), 40);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + cabF * 2.4 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.max(minW, Math.round(anchoT + px * 1.2)), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) {
      const r = cabF * 0.78, cy = px * 0.25 + r, cx = px * 0.35 + r;
      if (cab.icono) parlante(x, cx, cy, r); else avatar(x, cab.cv, cx, cy, r);
      x.fillStyle = "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2);
    }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  });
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

