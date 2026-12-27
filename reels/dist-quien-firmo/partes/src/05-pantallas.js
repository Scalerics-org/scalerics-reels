
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke();
  x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const pu = (v) => (v <= 0 || v >= 1 ? -1 : Math.round(v * 14) / 14);
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
const AMBAR = "#e9a23b", VOSC = "#2f7d10";
// ---- el celular a pantalla llena (1080 x 1920): un plano opaco pegado a la cámara; la mano va por delante ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// la foto de la entrega: un cuadro de la propia escena de Q2 (se saca una sola vez, en 08)
const FOTO = document.createElement("canvas"); FOTO.width = 1080; FOTO.height = 1080;
// el marco: fondo navy claro, cuerpo negro, pantalla crema con cabecera navy. Zona útil: x 92..988, y 262..1690
function marco(x, a, b, pxB = 66, fondo = "#efeee5") {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 196, 960, 1580, 104); x.fillStyle = "#0b1220"; rr(x, 60, 170, 960, 1580, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 173, 954, 1574, 101); x.stroke();
  x.fillStyle = fondo; rr(x, 92, 202, 896, 1516, 76); x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 202, 896, 318); x.fillStyle = "#5ce611"; x.fillRect(92, 520, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 218, 220, 40, 20); txt(x, a, 138, 350, 900, 90, "#efeee5"); txt(x, b, 138, 454, 800, pxB, "#5ce611");
}
const ola = (x, X, Y, W, H, u, lw = 14) => {   // la firma de Lucía: una ola ilegible
  if (u <= 0) return [X, Y]; x.save(); x.strokeStyle = "#1b3f8f"; x.lineWidth = lw; x.lineCap = x.lineJoin = "round"; x.beginPath(); let f = [X, Y]; const N = 90; for (let i = 0; i <= N * u; i++) { const v = i / N, am = H * 0.5 * (1 - 0.55 * v) * (0.75 + 0.25 * Math.sin(v * 9)); f = [X + W * v + 22 * Math.sin(v * 40), Y - Math.sin(v * 34) * am - H * 0.12 * v]; i ? x.lineTo(...f) : x.moveTo(...f); } x.stroke(); x.restore(); return f; };
// Q1 · el reparto de hoy, en el celular del Ruso
function dibujarReparto(u) {
  const k = `rep|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Reparto de hoy", "Martes · 18 entregas");
  const s = 0.94 + 0.06 * bk(u); x.save(); x.translate(540, 830); x.scale(s, s); x.fillStyle = "#ffffff"; rr(x, -412, -250, 824, 500, 52); x.strokeStyle = AMBAR; x.lineWidth = 14; x.beginPath(); x.roundRect(-412, -250, 824, 500, 52); x.stroke(); txt(x, "Súper Héctor", -364, -160, 900, 100); txt(x, "24 cajas", -364, -42, 800, 82, "#3b4759"); x.fillStyle = AMBAR; rr(x, -364, 40, 728, 156, 78); txt(x, "Sin entregar", 0, 122, 900, 100, "#0b1220", "center"); x.restore();
  [["Rotisería Graciela", "10 cajas"], ["Cafetería Marta", "6 cajas"]].forEach(([a, b], i) => { const y = 1130 + i * 162; x.fillStyle = "#ffffff"; rr(x, 128, y, 824, 142, 34); txt(x, a, 160, y + 46, 800, 54); txt(x, b, 160, y + 104, 700, 46, "#3b4759"); x.fillStyle = AMBAR; x.beginPath(); x.arc(890, y + 71, 26, 0, 7); x.fill(); });
  x.fillStyle = "#16243d"; rr(x, 128, 1478, 824, 150, 40); txt(x, "Se firma al entregar", 540, 1556, 900, 72, "#5ce611", "center"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1680, 280, 14, 7); celT.needsUpdate = true;
}
// Q2 · la entrega: ¿quién recibe? (n letras) y la firma (f 0..1). Devuelve dónde está la punta del dedo
const NOMBRE = "Lucía · cajera", FIRMA_L = { X: 230, Y: 1330, W: 600, H: 190 };
function dibujarEntrega(n, f) {
  f = Math.round(f * 40) / 40; const k = `ent|${n}|${f}`; const p = (() => { const v = f, am = FIRMA_L.H * 0.5 * (1 - 0.55 * v) * (0.75 + 0.25 * Math.sin(v * 9)); return [FIRMA_L.X + FIRMA_L.W * v + 22 * Math.sin(v * 40), FIRMA_L.Y - Math.sin(v * 34) * am - FIRMA_L.H * 0.12 * v]; })(); if (yaDib(celT, k)) return p;
  const { x } = celT.userData; marco(x, "Súper Héctor", "24 cajas · Entrega");
  txt(x, "¿Quién recibe?", 138, 626, 900, 82); x.fillStyle = "#ffffff"; rr(x, 128, 690, 824, 190, 40); x.strokeStyle = n >= NOMBRE.length ? "#5ce611" : "#16243d"; x.lineWidth = 12; x.beginPath(); x.roundRect(128, 690, 824, 190, 40); x.stroke(); x.font = F(900, 100); const s = NOMBRE.slice(0, n); txt(x, s, 170, 790, 900, 100); if (n < NOMBRE.length) { x.font = F(900, 100); x.fillStyle = "#3fa60a"; x.fillRect(178 + x.measureText(s).width, 735, 9, 104); }
  txt(x, "Firma", 138, 968, 900, 82); x.fillStyle = "#ffffff"; rr(x, 128, 1032, 824, 500, 40); x.strokeStyle = f > 0 ? "#5ce611" : "#b4b2a3"; x.lineWidth = 12; x.beginPath(); x.roundRect(128, 1032, 824, 500, 40); x.stroke(); x.fillStyle = "#b4b2a3"; x.fillRect(200, 1450, 680, 7); ola(x, FIRMA_L.X, FIRMA_L.Y, FIRMA_L.W, FIRMA_L.H, f, 18);
  x.fillStyle = "#b4b2a3"; rr(x, 400, 1680, 280, 14, 7); celT.needsUpdate = true; return p;
}
// Q2 · la foto sacada y "Entregado ✓ 10:52"
function dibujarEntregado(u) {
  const k = `ok|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Súper Héctor", "Nombre, firma, foto, hora", 58); foto(x, 128, 570, 824, 700, 0, 40);
  x.fillStyle = "#ffffff"; rr(x, 128, 1290, 824, 116, 30); txt(x, "Lucía · cajera", 160, 1350, 900, 70); ola(x, 730, 1360, 170, 66, 1, 9);
  const s = 0.8 + 0.2 * bk(u); if (u > 0) { x.save(); x.translate(540, 1520); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -412, -92, 824, 184, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(-412, -92, 824, 184, 60); x.stroke(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(-314, 0, 60, 0, 7); x.fill(); tilde(x, -312, 4, 60, "#5ce611", 17); txt(x, "Entregado 10:52", -236, 4, 900, 72); x.restore(); }
  x.fillStyle = "#b4b2a3"; rr(x, 400, 1680, 280, 14, 7); celT.needsUpdate = true;
}
// la foto en un recuadro; z = 0 entera (Lucía, las cajas y Héctor atrás), 1 = acercada a la cara de Héctor (FOCO_H, en 08)
let FOCO_H = [0.7, 0.4], FOCO_L = [0.3, 0.45];
function foto(x, X, Y, W, H, z, R = 40) { const asp = W / H, h0 = Math.min(1080, 1080 / asp), w0 = h0 * asp, k = lerp(1, 0.6, z), w = w0 * k, h = h0 * k; let sx = lerp((1080 - w0) / 2, FOCO_H[0] * 1080 - w / 2, z), sy = lerp((1080 - h0) * 0.35, FOCO_H[1] * 1080 - h / 2, z); sx = cl(sx, 0, 1080 - w); sy = cl(sy, 0, 1080 - h); x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip(); x.drawImage(FOTO, sx, sy, w, h, X, Y, W, H); x.restore(); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); }
// Q3 · Rubén busca (paso 0, n letras) → la ficha (1) → la entrega (2)
const BUSCA = "Súper Héctor";
function dibujarFicha(paso, n, u, p) {
  const k = `fic|${paso}|${n}|${Math.round(u * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData;
  if (paso === 0) { marco(x, "Entregas", "Buscar cliente"); x.fillStyle = "#ffffff"; rr(x, 128, 580, 824, 170, 85); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.beginPath(); x.roundRect(128, 580, 824, 170, 85); x.stroke(); x.lineWidth = 14; x.beginPath(); x.arc(214, 658, 32, 0, 7); x.moveTo(238, 684); x.lineTo(262, 708); x.stroke(); txt(x, BUSCA.slice(0, n), 300, 668, 900, 88); if (n >= 4) { x.fillStyle = "#ffffff"; rr(x, 128, 800, 824, 230, 44); txt(x, "Súper Héctor", 170, 880, 900, 88); txt(x, "Última entrega: martes", 170, 970, 700, 56, "#3b4759"); pulsoV(x, 850, 915, p, 2.4); } }
  else if (paso === 1) { marco(x, "Súper Héctor", "Sus entregas"); const s = 0.94 + 0.06 * bk(u); x.save(); x.translate(540, 800); x.scale(s, s); x.fillStyle = "#ffffff"; rr(x, -412, -220, 824, 440, 52); x.strokeStyle = "#5ce611"; x.lineWidth = 14; x.beginPath(); x.roundRect(-412, -220, 824, 440, 52); x.stroke(); txt(x, "Martes", -364, -134, 900, 96); txt(x, "24 cajas", -364, -18, 800, 80, "#3b4759"); txt(x, "$ 28.800", 364, -18, 900, 92, "#0b1220", "right"); x.fillStyle = "#5ce611"; rr(x, -364, 62, 728, 120, 60); txt(x, "Entregado 10:52", 0, 126, 900, 76, "#0b1220", "center"); x.restore(); [["Viernes", "18 cajas"], ["Martes pasado", "20 cajas"]].forEach(([a, b], i) => { const y = 1070 + i * 170; x.fillStyle = "#ffffff"; rr(x, 128, y, 824, 148, 34); txt(x, a, 160, y + 76, 800, 60); txt(x, b, 920, y + 76, 700, 56, "#3b4759", "right"); }); pulsoV(x, 850, 690, p, 2.4); }
  else { marco(x, "Súper Héctor", "Martes · 24 cajas"); const d = 40 * (1 - eo(u)); x.save(); x.translate(0, d); x.globalAlpha = 0.3 + 0.7 * u; foto(x, 128, 566, 824, 560, 0, 40); x.fillStyle = "#ffffff"; rr(x, 128, 1146, 824, 190, 40); txt(x, "Firma", 164, 1242, 800, 58, "#3b4759"); ola(x, 400, 1262, 440, 130, 1, 15); x.fillStyle = "#5ce611"; rr(x, 128, 1356, 824, 296, 52); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(128, 1356, 824, 296, 52); x.stroke(); ajustar(x, "Recibió: Lucía", 900, 118, 760); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.fillText("Recibió: Lucía", 540, 1456); txt(x, "Martes, 10:52", 540, 1578, 800, 72, "#0b1220", "center"); x.restore(); }
  x.fillStyle = "#b4b2a3"; rr(x, 400, 1690, 280, 14, 7); celT.needsUpdate = true;
}
// Q3 · la foto a pantalla llena que se agranda hacia el de atrás
function dibujarFoto(z) { z = Math.round(z * 40) / 40; const k = `fot|${z}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "", ""); foto(x, 112, 552, 856, 1120, z, 44); celT.needsUpdate = true; }
// ---- el celular de Héctor: le llegó la foto ----
function dibujarCelH() { const tex = CEL_H.children[1].material.map; if (yaDib(tex, "h")) return; const { x } = tex.userData; x.setTransform(0.5, 0, 0, 0.5, 0, 0); x.fillStyle = "#efeee5"; x.fillRect(0, 0, 440, 930); x.fillStyle = "#16243d"; x.fillRect(0, 0, 440, 120); txt(x, "Distribuidora", 220, 62, 800, 54, "#efeee5", "center"); foto(x, 24, 150, 392, 500, 0, 26); x.fillStyle = "#5ce611"; rr(x, 24, 680, 392, 180, 30); txt(x, "Entrega", 220, 730, 900, 64, "#0b1220", "center"); txt(x, "del martes", 220, 804, 900, 64, "#0b1220", "center"); tex.needsUpdate = true; }
// ---- el celular de Rubén con la entrega abierta (Q3r, Q3h) ----
const CEL_F = crearCel(lienzo(440, 930, () => {}), C.navy);
function dibujarCelF() { const tex = CEL_F.children[1].material.map; if (yaDib(tex, "f")) return; const { x } = tex.userData; x.setTransform(1, 0, 0, 1, 0, 0); x.scale(2, 2); x.fillStyle = "#efeee5"; x.fillRect(0, 0, 440, 930); x.fillStyle = "#16243d"; x.fillRect(0, 0, 440, 110); foto(x, 20, 132, 400, 330, 0, 24); x.fillStyle = "#ffffff"; rr(x, 20, 482, 400, 170, 24); ola(x, 70, 580, 290, 110, 1, 13); x.fillStyle = "#5ce611"; rr(x, 20, 672, 400, 230, 30); txt(x, "Recibió:", 220, 734, 900, 66, "#0b1220", "center"); txt(x, "Lucía", 220, 832, 900, 104, "#0b1220", "center"); tex.needsUpdate = true; }
// ---- Q4 · el monitor: Entregas del mes ----
const panT = lienzo(1000, 1240, () => {});
const PANEL = new THREE.Group(); scene.add(PANEL); { PANEL.add(caja(1.06, 1.3, 0.05, M.navy, 0, 0, -0.03, 0.03)); const p = plano(1.0, 1.24, panT, 0, 0, 0.0, true); p.receiveShadow = false; PANEL.add(p); PANEL.add(caja(0.14, 0.4, 0.05, M.navy2, 0, -0.8, -0.05, 0.01)); PANEL.add(caja(0.5, 0.04, 0.3, M.navy2, 0, -0.98, -0.04, 0.01)); }
function dibujarPanel(u, v) {   // u: el 6 se tacha y entra el 0 · v: Pagó
  const k = `pan|${Math.round(u * 14)}|${Math.round(v * 12)}`; if (yaDib(panT, k)) return; const { x } = panT.userData, w = 1000; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1240); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, w, 12); txt(x, "Entregas del mes", 54, 92, 900, 92, "#efeee5");
  x.fillStyle = "#ffffff"; rr(x, 40, 226, 920, 640, 54); txt(x, "Sin saber quién recibió", 500, 318, 900, 74, "#0b1220", "center");
  const a = eo(cl(u * 2)), b = bk(cl(u * 2 - 1)); txt(x, "6", lerp(500, 270, b), 620, 900, lerp(400, 300, b), "#8d96a5", "center"); if (a > 0) { const cx = lerp(500, 270, b), s = lerp(1, 0.78, b); x.strokeStyle = "#c7655b"; x.lineWidth = 34; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - 170 * s, 700); x.lineTo(lerp(cx - 170 * s, cx + 170 * s, a), lerp(700, 520, a)); x.stroke(); } if (b > 0) { x.save(); x.translate(680, 610); x.scale(b, b); txt(x, "0", 0, 0, 900, 480, "#3fa60a", "center"); x.restore(); }
  const s = v > 0 ? 0.85 + 0.15 * bk(v) : 1; x.save(); x.translate(500, 1050); x.scale(s, s); x.fillStyle = v > 0 ? "#5ce611" : "#ffffff"; rr(x, -460, -148, 920, 296, 54); txt(x, "Súper Héctor", -410, -62, 900, 84); txt(x, "$ 28.800", -410, 58, 900, 104); if (v > 0) { txt(x, "Pagó", 196, 58, 900, 84, "#0b1220", "center"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(378, 54, 56, 0, 7); x.fill(); tilde(x, 381, 58, 56, "#5ce611", 17); } x.restore(); panT.needsUpdate = true;
}
