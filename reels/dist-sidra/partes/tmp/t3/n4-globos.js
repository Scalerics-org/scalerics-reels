
// ================= GLOBOS Y RÓTULOS =================
const [n3a, n3g] = globo2(["Tranquilo, jefe.", "Le queda un [costado.]"], 74, [1]);
const GL = {
  h1: crearGlobo(["Rubén, ¿me apartás", "un pallet de [sidra?]"], 66), h1b: crearGlobo(["Rubén, ¿me apartás", "un pallet de [sidra?]"], 66),
  r1: crearGlobo(["Héctor.", "Es [tuyo.]"], 92), r1b: crearGlobo(["Héctor.", "Es [tuyo.]"], 92),
  g1: crearGlobo(["Nico, ¿y la sidra", "de las [fiestas?]"], 66), g1b: crearGlobo(["Nico, ¿y la sidra", "de las [fiestas?]"], 66),
  n1: crearGlobo(["Tuya, Graciela.", "[Palabra.]"], 76),
  m1: crearGlobo(["Darío, ¿esa sidra", "es de [alguien?]"], 70), m1b: crearGlobo(["Darío, ¿esa sidra", "es de [alguien?]"], 70),
  d1: crearGlobo(["Ahora es [suya.]"], 88),
  r2: crearGlobo(["Darío, cargá", "la de [Héctor.]"], 74),
  d2: crearGlobo(["¿Héctor?", "Es de [Marta.]"], 76),
  n2: crearGlobo(["De [Graciela.]"], 80),
  n3: n3g, n3a,
  h2: crearGlobo(["Rubén,", "¿y mi [sidra?]"], 84), h2b: crearGlobo(["Rubén,", "¿y mi [sidra?]"], 84),
  r3: crearGlobo(["Héctor…"], 92),
  h3: crearGlobo(["Conseguí", "en otro lado."], 82),
  h4: crearGlobo(["¿Te [vendo?]"], 116),
  n4: crearGlobo(["Esa es de Héctor.", "Te reservo [otra.]"], 70),
  d3: crearGlobo(["De Héctor. De los", "cuatro [lados.]"], 74),
  r4: crearGlobo(["En el camión.", "¿Te vendo [pan dulce?]"], 70),
  h5: crearGlobo(["Mandame", "dos [cajas.]"], 84),
};
const ROJO = "#e7a59d";
const ROTU = {
  uno: crearRotulo([["1 pallet", null, 62], ["100 cajas", "#5ce611", 62]], 62),
  prom: crearRotulo([["Prometidas: 300 cajas", ROJO, 58], ["Hay: 100", null, 62]], 58),
  plata: crearRotulo([["Graciela y Marta: sin sidra", null, 46], ["200 cajas sin vender: $ 180.000", ROJO, 46], ["Héctor, con otro proveedor", null, 46]], 46),
  res: crearRotulo([["Cada pedido de fiestas", null, 50], ["reserva stock con nombre", "#5ce611", 50]], 50),
  ve: crearRotulo([["Antes de prometer,", null, 54], ["ve lo que hay", "#5ce611", 58]], 54),
  avisa: crearRotulo([["Si lo prometido pasa lo que hay,", null, 44], ["avisa el 9, no el 23", "#5ce611", 54]], 44),
};
