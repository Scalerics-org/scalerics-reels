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
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet);
// ---- EL PRESUPUESTO DEL CASO: los mismos números en todas las pantallas ----
const FILAS = [["Kit de correa", "$ 7.200"], ["Bomba de agua", "$ 3.800"], ["Refrigerante", "$ 900"], ["Mano de obra, 4 h", "$ 6.400"]], TOTAL = "$ 18.300";
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 212); x.fillStyle = "#5ce611"; x.fillRect(0, 212, 960, 12); txt(x, a, 48, 78, 900, 100, "#efeee5"); txt(x, b, 48, 168, 800, 62, "#5ce611"); };
// Q1t · toque en "Correa de distribución" → las filas de a una (n: cuántas; u: la última entrando) → el total (ut)
function dibujarPres(sel, p, n, u, ut) {
  const k = `p|${sel}|${p}|${n}|${Math.round(u * 10)}|${Math.round(ut * 12)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Presupuesto", "SBC 4127 · Walter");
  x.fillStyle = sel ? "#5ce611" : "#ffffff"; rr(x, 34, 252, 892, 124, 40); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(34, 252, 892, 124, 40); x.stroke(); txt(x, "Correa de distribución", 72, 317, 900, 61); if (sel) tilde(x, 872, 312, 46, "#0b1220", 14);
  pulsoV(x, 640, 314, p, 2.2);
  FILAS.forEach(([a, b], i) => { if (i >= n) return; const e = i === n - 1 ? eo(u) : 1, y = 400 + i * 116; x.save(); x.globalAlpha = e; x.translate(90 * (1 - e), 0); x.fillStyle = "#ffffff"; rr(x, 34, y, 892, 104, 28); txt(x, a, 64, y + 54, 800, 56); txt(x, b, 896, y + 54, 900, 64, "#0b1220", "right"); x.restore(); });
  if (ut > 0) { const s = 0.75 + 0.25 * bk(ut); x.save(); x.translate(480, 1006); x.scale(s, s); x.fillStyle = "#16243d"; rr(x, -446, -132, 892, 264, 48); txt(x, "Total", -406, -2, 900, 74, "#efeee5"); txt(x, TOTAL, 410, 2, 900, 128, "#5ce611", "right"); x.restore(); }
  x.fillStyle = "#3fa60a"; rr(x, 34, 1164, 892, 92, 30); tilde(x, 104, 1209, 46, "#efeee5", 13); txt(x, "Precios cargados hoy", 158, 1212, 800, 62, "#ffffff"); pantTabT.needsUpdate = true;
}
// Q3o · la fila de la bomba, sola y grande
function dibujarFila(u) {
  const k = `f|${Math.round(u * 12)}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData; cabTab(x, "Presupuesto", "SBC 4127 · Walter");
  const s = 0.9 + 0.1 * bk(u); x.save(); x.translate(480, 660); x.scale(s, s); x.fillStyle = u > 0 ? "#5ce611" : "#ffffff"; rr(x, -446, -390, 892, 780, 70); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.beginPath(); x.roundRect(-446, -390, 892, 780, 70); x.stroke();
  txt(x, "Bomba de agua", 0, -250, 900, 94, "#0b1220", "center"); txt(x, "$ 3.800", 0, -62, 900, 190, "#0b1220", "center"); if (u > 0) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(0, 208, 122 * bk(u), 0, 7); x.fill(); tilde(x, 4, 214, 122 * bk(u), "#5ce611", 32); } x.restore();
  x.fillStyle = "#3fa60a"; rr(x, 34, 1120, 892, 126, 34); tilde(x, 104, 1180, 50, "#efeee5", 14); txt(x, "Precios cargados hoy", 158, 1186, 800, 66, "#ffffff"); pantTabT.needsUpdate = true;
}
// ---- el celular de Walter a pantalla llena (Q2) ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
// ab: 0 = el aviso entrante, 1 = el presupuesto abierto (sube desde abajo); av: el aviso cayendo
function dibujarCel(ab, av, ap, p) {
  const k = `c|${Math.round(ab * 14)}|${Math.round(av * 10)}|${ap}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData;
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 136, 960, 1690, 104); x.fillStyle = "#0b1220"; rr(x, 60, 110, 960, 1690, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 113, 954, 1684, 101); x.stroke();
  x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip();
  if (ab < 1) {   // bloqueado: la hora y el aviso
    x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 1626); txt(x, "9:01", 540, 470, 900, 230, "#efeee5", "center");
    x.save(); x.translate(0, -260 * (1 - eo(av))); x.globalAlpha = av; x.fillStyle = "#efeee5"; rr(x, 122, 690, 836, 460, 60); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.beginPath(); x.roundRect(122, 690, 836, 460, 60); x.stroke();
    x.fillStyle = "#5ce611"; rr(x, 164, 738, 104, 104, 28); x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.lineCap = "round"; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(190, 768 + i * 23); x.lineTo(i === 2 ? 222 : 242, 768 + i * 23); x.stroke(); }
    txt(x, "Mecánica Óscar", 296, 794, 900, 74); txt(x, "te mandó un", 164, 936, 900, 100); txt(x, "presupuesto", 164, 1056, 900, 112, "#2f7d10"); x.restore();
  }
  if (ab > 0) { x.save(); x.translate(0, 1626 * (1 - eo(ab)));
  x.fillStyle = "#efeee5"; rr(x, 92, 142, 896, 1626, 76); x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 312); x.fillStyle = "#5ce611"; x.fillRect(92, 454, 896, 12); x.restore();
  txt(x, "Mecánica Óscar", 140, 290, 900, 88, "#efeee5"); txt(x, "Presupuesto · SBC 4127", 140, 390, 800, 58, "#5ce611");
  txt(x, "Correa de distribución", 136, 540, 900, 68);
  FILAS.forEach(([a, b], i) => { const y = 600 + i * 114; x.fillStyle = "#ffffff"; rr(x, 124, y, 832, 102, 28); txt(x, a, 150, y + 53, 800, 52); txt(x, b, 934, y + 53, 900, 58, "#0b1220", "right"); });
  x.fillStyle = "#16243d"; rr(x, 124, 1076, 832, 224, 48); txt(x, "Total", 156, 1190, 900, 68, "#efeee5"); txt(x, TOTAL, 930, 1194, 900, 120, "#5ce611", "right");
  txt(x, "IVA incluido · Válido 10 días", 540, 1356, 700, 50, "#3b4759", "center");
  x.fillStyle = ap ? "#16243d" : "#5ce611"; rr(x, 124, 1420, 832, 196, 70); if (!ap) { x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(124, 1420, 832, 196, 70); x.stroke(); txt(x, "Aprobar", 540, 1522, 900, 116, "#0b1220", "center"); } else { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(226, 1518, 64, 0, 7); x.fill(); tilde(x, 228, 1522, 64, "#0b1220", 18); txt(x, "Aprobado 9:02", 316, 1524, 900, 80, "#5ce611"); }
  x.restore(); }
  x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 158, 220, 44, 22);
  pulsoV(x, 540, 1518, p, 2.2); x.fillStyle = "#b4b2a3"; rr(x, 400, 1728, 280, 14, 7); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
