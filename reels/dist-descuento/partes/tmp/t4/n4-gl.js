

// ================= GLOBOS Y RÓTULOS =================
const [n1a, n1g] = globo2(["Hecho.", "Para [cerrarlo.]"], 82, [1]);
const [r2a, r2g] = globo2(["Nico. Vendimos", "más que nunca.", "Y ganamos [menos.]"], 70, [2]);
const [h2a, h2g] = globo2(["Rubén, mandame", "lo mismo.", "Con el [quince.]"], 70, [2]);
const [r5a, r5g] = globo2(["Nico. Vendimos", "lo mismo.", "Y ganamos casi", "el [doble.]"], 66, [2, 3]);
const GL = {
  g1: crearGlobo(["Nico, con un [diez]", "te lo cierro."], 66), g1b: crearGlobo(["Nico, con un [diez]", "te lo cierro."], 66),
  n1: n1g, n1a,
  h1: crearGlobo(["Graciela tiene diez.", "Yo, [quince.]"], 68), h1b: crearGlobo(["Graciela tiene diez.", "Yo, [quince.]"], 68),
  n2: crearGlobo(["Quince. Y el flete", "te lo [regalo.]"], 70),
  r1: crearGlobo(["Este Nico es", "un [fenómeno.]"], 76),
  r2: r2g, r2a,
  r3: crearGlobo(["Con Héctor perdemos", "en cada [caja.]"], 66),
  n3: crearGlobo(["Por eso hay que", "[venderle más.]"], 82),
  h2: h2g, h2a,
  n4: crearGlobo(["Diez, si el jefe", "dice que [sí.]"], 76),
  r4: crearGlobo(["Quince,", "ni a mi [madre.]"], 86),
  r5: r5g, r5a,
  n5: crearGlobo(["Entonces", "vendamos [menos.]"], 84),
  h2b: crearGlobo(["…Con el [quince.]"], 84),
  r6: crearGlobo(["Con el [ocho.]"], 100),
  h3: crearGlobo(["[Mandá.]"], 104),
};
const ROJO = "#e7a59d";
const ROTU = {
  desc: crearRotulo([["Descuentos de noviembre", null, 52], ["$ 410.000", ROJO, 76], ["Fletes regalados: 9", ROJO, 52]], 52),
  hec: crearRotulo([["Súper Héctor: 15 % + flete", null, 50], ["−$ 4.200 por pedido", ROJO, 62]], 50),
  precio: crearRotulo([["El quince", null, 66], ["ya es su precio.", ROJO, 66]], 66),
  tope: crearRotulo([["Cada vendedor,", null, 56], ["con su tope", "#5ce611", 64]], 56),
  decides: crearRotulo([["Arriba del tope,", null, 54], ["decidís vos", "#5ce611", 64]], 54),
  contra: crearRotulo([["Contraoferta", null, 58], ["en un toque", "#5ce611", 64]], 58),
};
// las tres notificaciones de P3 ("Pedido ✓" con el total, sin el descuento)
const NOTIS = [["Rotisería Graciela", "$ 43.200"], ["Súper Héctor", "$ 61.200"], ["Autoservicio Norte", "$ 88.000"]].map(([a, b]) => crearTarjeta(900, 150, (x, w, h) => {
  tildeV(x, 80, h / 2, 46); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("Pedido nuevo", 150, 48);
  x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText(a, 150, 104); x.textAlign = "right"; x.font = F(900, 56); x.fillText(b, w - 36, 104); x.textAlign = "left";
}, { fondo: "#ffffff" }));
