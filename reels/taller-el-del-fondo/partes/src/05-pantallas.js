// =====================================================================================================
// LA TABLET A PANTALLA LLENA: un lienzo de 1080 x 1920 pegado a la cámara, que se redibuja por estado (con clave)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const X0 = 62, X1 = 1018, Y0 = 170, Y1 = 1716;   // la pantalla
const baseTab = (x, titulo, sub) => {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 34, 146, 1040, 1622, 70); x.fillStyle = "#0b1220"; rr(x, 22, 130, 1036, 1626, 70); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(25, 133, 1030, 1620, 67); x.stroke();
  x.save(); x.beginPath(); x.roundRect(X0, Y0, X1 - X0, Y1 - Y0, 34); x.clip(); x.fillStyle = "#efeee5"; x.fillRect(X0, Y0, X1 - X0, Y1 - Y0); x.fillStyle = "#16243d"; x.fillRect(X0, Y0, X1 - X0, 190); x.fillStyle = "#5ce611"; x.fillRect(X0, Y0 + 190, X1 - X0, 12); x.restore();
  txt(x, titulo, 108, Y0 + 100, 900, 100, "#efeee5"); if (sub) txt(x, sub, 972, Y0 + 102, 800, 58, "#5ce611", "right");
};
// un auto visto desde arriba, con la trompa hacia abajo (la salida)
function autoArriba(x, cx, cy, w, h, color, util = false) {
  x.save(); x.translate(cx, cy); x.fillStyle = "rgba(11,18,32,0.35)"; rr(x, -w / 2 + 8, -h / 2 + 10, w, h, w * 0.2); x.fillStyle = color; rr(x, -w / 2, -h / 2, w, h, w * 0.2); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, w * 0.2); x.stroke();
  x.fillStyle = "#16243d"; rr(x, -w * 0.38, h * 0.12, w * 0.76, h * 0.13, 10); if (!util) rr(x, -w * 0.36, -h * 0.4, w * 0.72, h * 0.09, 8); x.fillStyle = "#fff4b0"; rr(x, -w * 0.42, h * 0.42, w * 0.2, h * 0.055, 5); rr(x, w * 0.22, h * 0.42, w * 0.2, h * 0.055, 5); x.restore();
}
const HEX = (n) => "#" + n.toString(16).padStart(6, "0");
const FILAS = [["ÓSCAR", "20:00", "o"], ["DANIEL", "18:30", "d"], ["SERGIO", "17:00", "s"], ["GRACIELA", "12:30", "g"], ["WALTER", "11:00", "w"]];   // del fondo a la salida
// Q1t · el auto de Óscar en el lugar 1: "Va a tapar a 4" (u: cuánto entró el aviso)
function dibujarTapa(u) {
  if (yaDib(celT, `t|${Math.round(u * 12)}`)) return; const { x } = celT.userData; baseTab(x, "Lugar 1", "Auto de Óscar");
  x.fillStyle = "#b9bcbd"; x.fillRect(116, 402, 330, 590); x.fillStyle = "#5ce611"; x.fillRect(100, 402, 16, 590); x.fillRect(446, 402, 16, 590); autoArriba(x, 281, 690, 236, 500, HEX(COL_AUTO.o));
  txt(x, "Sale", 520, 560, 800, 92, "#4a586e"); txt(x, "20:00", 516, 712, 900, 150);
  if (u > 0) { const e = 0.8 + 0.2 * bk(u); x.save(); x.globalAlpha = cl(u * 3); x.translate(540, 1352); x.scale(e, e); x.fillStyle = "#b5564b"; rr(x, -434, -310, 868, 620, 56); txt(x, "Va a tapar", 0, -170, 900, 140, "#ffffff", "center"); x.restore(); x.save(); x.globalAlpha = cl(u * 3); x.translate(540, 1352); x.scale(e, e); txt(x, "a 4", 0, 90, 900, 370, "#ffffff", "center"); x.restore(); }
  celT.needsUpdate = true;
}
// Q2t · "Patio de hoy": los autos entran desde la salida, del 5 al 1; después se agranda el 1
function dibujarPatio(d, u) {
  if (yaDib(celT, `p|${Math.round(d * 60)}|${Math.round(u * 14)}`)) return; const { x } = celT.userData; baseTab(x, "Patio de hoy");
  const Yf = 382, AL = 212, cx = 372, W2 = 232;
  x.save(); x.beginPath(); x.roundRect(X0, Y0, X1 - X0, Y1 - Y0, 34); x.clip();
  x.fillStyle = "#b9bcbd"; x.fillRect(cx - W2 / 2, Yf - 6, W2, AL * 5 + 12); x.fillStyle = "#3fa60a"; x.fillRect(cx - W2 / 2 - 14, Yf - 20, W2 + 28, 16); x.fillStyle = "#16243d"; x.fillRect(cx - W2 / 2 - 14, Yf - 6, 14, AL * 5 + 12); x.fillRect(cx + W2 / 2, Yf - 6, 14, AL * 5 + 12);
  txt(x, "↓ Salida", 540, 1570, 900, 78, "#3fa60a", "center");
  FILAS.forEach(([n, h, k], i) => {
    const y = Yf + AL * i, m = y + AL / 2; if (i) { x.fillStyle = "#efeee5"; x.fillRect(cx - W2 / 2, y - 4, W2, 8); }
    x.fillStyle = "#16243d"; x.beginPath(); x.arc(162, m, 58, 0, 7); x.fill(); txt(x, String(5 - i), 162, m + 6, 900, 84, "#5ce611", "center");
  });
  FILAS.forEach(([n, h, k], i) => { const y = Yf + AL * i, m = y + AL / 2, e = sg(d, -0.14 + i * 0.22, -0.14 + i * 0.22 + 0.26), q = 1 - Math.pow(1 - e, 2.2); if (e > 0) { x.save(); x.beginPath(); x.rect(cx - W2 / 2, Yf - 6, W2, AL * 5 + 40); x.clip(); autoArriba(x, cx, lerp(1700, m, q), 138, 196, HEX(COL_AUTO[k]), k === "d"); x.restore(); } if (e > 0.6) { const a = cl((e - 0.6) / 0.3); x.globalAlpha = a; txt(x, n, 536, m - 46, 800, 64, "#4a586e"); txt(x, h, 532, m + 34, 900, 100); x.globalAlpha = 1; } });
  x.restore();
  if (u > 0) { const e = 0.72 + 0.28 * bk(u); x.save(); x.globalAlpha = cl(u * 7); x.translate(540, 1468); x.scale(e, e); x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, -446, -218, 920, 460, 52); x.fillStyle = "#5ce611"; rr(x, -462, -234, 924, 460, 52); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-462, -234, 924, 460, 52); x.stroke();
    autoArriba(x, -340, -4, 170, 350, HEX(COL_AUTO.w)); txt(x, "WALTER", -222, -146, 900, 96); txt(x, "11:00", -230, -16, 900, 180); x.fillStyle = "#0b1220"; rr(x, -224, 96, 660, 104, 28); txt(x, "Lugar 1 · Llave 1", 106, 150, 900, 70, "#5ce611", "center"); x.restore(); }
  celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
