const COBRAR = [["Walter", 18400], ["Graciela", 9200], ["Daniel", 31500], ["Sergio", 12700]];
const TOT_PARCIAL = [71800, 53400, 44200, 12700, 0];   // (r1) el total baja con cada tilde, con las sumas de verdad
function dibujarPorCobrar(n) {
  const total = TOT_PARCIAL[n];
  if (yaDib(pantTabT, `p|${n}`)) return;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 170, "Por cobrar");
  COBRAR.forEach(([nom, m], i) => {
    const y = 196 + i * 166, ok = i < n;
    x.fillStyle = ok ? "#dff7cf" : "#ffffff"; rr(x, 24, y, w - 48, 150, 28);
    x.fillStyle = "#0b1220"; x.font = F(900, 62); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(nom, 50, y + 52);
    x.fillStyle = "#1f3254"; x.font = F(700, 48); x.fillText("$ " + pesos(m), 50, y + 112);
    if (ok) { x.fillStyle = "#3fa60a"; x.font = F(900, 56); x.textAlign = "right"; x.fillText("Pagado", w - 120, y + 76); x.textAlign = "left"; tick(x, w - 76, y + 76, 34); }
    else { x.fillStyle = "#c7655b"; x.font = F(800, 50); x.textAlign = "right"; x.fillText("debe", w - 56, y + 76); x.textAlign = "left"; }
  });
  x.fillStyle = "#16243d"; x.fillRect(0, 870, w, 410);
  x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(800, 58); x.fillText("Te deben", w / 2, 940);
  x.fillStyle = total > 0 ? "#c7655b" : "#5ce611"; x.font = F(900, 160); x.fillText("$ " + pesos(total), w / 2, 1065);
  x.textAlign = "left"; pantTabT.needsUpdate = true;
}
