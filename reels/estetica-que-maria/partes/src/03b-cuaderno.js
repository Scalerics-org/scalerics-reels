// =====================================================================================================
// EL CUADERNO (una sola textura para todo el reel): agenda con las horas impresas y los nombres a birome, trazo por trazo.
// 15:00 dice "Mario": la última letra es una "o" cerrada arriba con la cola que se le escapa hacia abajo. De lejos se lee "Maria".
// Las otras "a" (Carla, la de "Mar") tienen la panza separada y el palito recto hasta el renglón. NO hay otra versión de la letra.
// =====================================================================================================
const CUA = { W: 1400, H: 1500 };
// cada letra: trazos [[x, y], ...] en una caja donde la x-altura es 1 (y 0 = renglón, y 1 = alto de una minúscula)
const LETRA = {
  M: { a: 1.75, t: [[[0.05, -0.02], [0.18, 0.9], [0.3, 1.78], [0.52, 1.2], [0.78, 0.55], [1.04, 1.2], [1.3, 1.82], [1.4, 0.9], [1.5, 0.0], [1.6, -0.03]]] },
  C: { a: 1.25, t: [[[1.05, 1.5], [0.8, 1.76], [0.42, 1.62], [0.16, 1.1], [0.14, 0.5], [0.42, 0.06], [0.82, 0.04], [1.14, 0.28]]] },
  // la "a": la panza abierta arriba, el palito recto pegado a la derecha, de arriba hasta el renglón, y el pie
  a: { a: 1.08, t: [[[0.76, 0.84], [0.54, 0.98], [0.24, 0.84], [0.07, 0.45], [0.18, 0.08], [0.44, 0.04], [0.68, 0.32], [0.8, 0.8], [0.81, 0.97]], [[0.81, 1.0], [0.8, 0.7], [0.79, 0.35], [0.84, 0.05], [1.02, 0.08]]] },
  r: { a: 0.8, t: [[[0.1, 0.96], [0.15, 0.5], [0.16, 0.0]], [[0.16, 0.52], [0.3, 0.86], [0.52, 0.98], [0.72, 0.88]]] },
  i: { a: 0.46, t: [[[0.16, 0.94], [0.16, 0.5], [0.2, 0.06], [0.38, 0.05]], [[0.17, 1.4], [0.2, 1.36]]] },
  l: { a: 0.5, t: [[[0.16, 1.9], [0.15, 1.0], [0.18, 0.08], [0.38, 0.05]]] },
  // la "o" mal cerrada: una vuelta entera, redonda, que se cierra arriba; la birome sigue de largo y baja pegada al costado derecho
  o: { a: 1.1, t: [[[0.62, 0.93], [0.42, 0.98], [0.16, 0.8], [0.06, 0.45], [0.17, 0.1], [0.42, 0.0], [0.67, 0.12], [0.79, 0.46], [0.74, 0.8], [0.56, 0.97], [0.46, 0.97]], [[0.5, 0.98], [0.68, 1.0], [0.82, 0.93], [0.84, 0.6], [0.83, 0.3], [0.87, 0.05], [1.05, 0.07]]] },
};
const suave = (P, n = 14) => { const c = new THREE.CatmullRomCurve3(P.map(([a, b]) => new THREE.Vector3(a, b, 0)), false, "centripetal"); return c.getPoints((P.length - 1) * n).map((v) => [v.x, v.y]); };
// escribe una palabra: (X, Y) = arranque en el renglón, e = x-altura en px. Devuelve la posición de cada letra
function aBirome(x, pal, X, Y, e, lw, color = "#1d3f8f", incl = 0.1) {
  const pos = []; let cx = X; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = color;
  for (const ch of pal) {
    const L = LETRA[ch]; pos.push([cx, L.a * e]);
    for (const tr of L.t) {
      const P = suave(tr), at = ([a, b]) => [cx + (a + b * incl) * e, Y - b * e];
      for (let i = 1; i < P.length; i++) { const [a, b] = at(P[i - 1]), [c, d] = at(P[i]); x.lineWidth = lw * (0.92 + 0.16 * Math.sin(i * 0.31 + a * 0.02)); x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }
    }
    cx += L.a * e + 0.1 * e;
  }
  return pos;
}
const REN = { y0: 520, d: 400, e: 128, x: 560 };   // renglones de 14:00, 15:00 y 16:00
const OJO = {};   // dónde quedó la última letra y la "a" de "Mar" (px de la textura)
function dibujarCuaderno(x) {
  const { W, H } = CUA;
  x.fillStyle = "#f3f1e6"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 208); x.fillStyle = "#5ce611"; x.fillRect(0, 208, W, 10);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 104); x.fillText("Miércoles 13", 70, 110);
  x.textAlign = "right"; x.font = F(600, 70); x.fillStyle = "#c9d2e0"; x.fillText("enero", W - 70, 114); x.textAlign = "left";
  ["14:00", "15:00", "16:00"].forEach((h, i) => { const y = REN.y0 + i * REN.d; x.fillStyle = "#a9b3c4"; x.fillRect(0, y + 14, W, 5); x.fillStyle = "#16243d"; x.font = F(800, 128); x.fillText(h, 60, y - 58); });
  x.fillStyle = "rgba(199,101,91,0.55)"; x.fillRect(490, 218, 5, H);
  aBirome(x, "Carla", REN.x, REN.y0, REN.e * 0.92, 13);
  x.lineWidth = 13; x.beginPath(); x.moveTo(REN.x - 20, REN.y0 - 40); x.quadraticCurveTo(REN.x + 300, REN.y0 - 120, REN.x + 640, REN.y0 - 78); x.stroke();
  const p = aBirome(x, "Mario", REN.x, REN.y0 + REN.d, REN.e, 14);
  OJO.a = [p[1][0] + 0.5 * REN.e, REN.y0 + REN.d - 0.5 * REN.e]; OJO.o = [p[4][0] + 0.53 * REN.e, REN.y0 + REN.d - 0.5 * REN.e]; OJO.ox = p[4][0]; OJO.oy = REN.y0 + REN.d;
}
// el trazo verde que recorre la "o" (los mismos puntos de la tinta): u = cuánto se recorrió
function repasarO(x, u) { const P = suave(LETRA.o.t[0].slice(0, -1)), n = Math.round((P.length - 1) * u); if (n < 1) return; x.lineCap = x.lineJoin = "round"; if (u >= 0.97) { x.strokeStyle = "rgba(243,241,230,0.74)"; x.lineWidth = 19; const Q = suave(LETRA.o.t[1]); x.beginPath(); Q.forEach(([a, b], i) => x[i ? "lineTo" : "moveTo"](OJO.ox + (a + b * 0.1) * REN.e, OJO.oy - b * REN.e)); x.stroke(); }   // la cola que se le escapó, apagada
  for (const [c, l] of [["#0b1220", 28], ["#5ce611", 18]]) { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); for (let i = 0; i <= n; i++) { const [a, b] = P[i]; x[i ? "lineTo" : "moveTo"](OJO.ox + (a + b * 0.1) * REN.e, OJO.oy - b * REN.e); } x.stroke(); } }
