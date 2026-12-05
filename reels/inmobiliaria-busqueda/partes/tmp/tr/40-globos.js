
const ALT = { icono: "parlante", nombre: "Don Alberto · altavoz" };
const CD = { cv: AVATAR.diego, nombre: "Diego" };
const GL = {
  a1: crearGlobo(["Dos dormitorios en [Pocitos.]", "Que acepte perro.", "¿Me avisás?"], 64),
  s1a: crearGlobo(["Te anoto."], 70, { minW: 820 }),
  s1: crearGlobo(["Te anoto.", "Apenas entre algo, [te aviso.]"], 62, { minW: 820 }),
  al1a: crearGlobo(["Silvana, te dejo", "el de [Pocitos.]"], 72, { cab: ALT }),
  al1: crearGlobo(["Dos dormitorios,", "acepta [perro.]"], 72, { cab: ALT }),
  s2: crearGlobo(["¡[Divino!]"], 100),
  a2: crearGlobo(["¡Silvana!", "¡[Conseguí!]"], 84),
  s3: crearGlobo(["¡Qué bueno!", "¿[Dónde?]"], 80),
  a3a: crearGlobo(["[Ese.]"], 110),
  a3: crearGlobo(["Me avisó [otra]", "inmobiliaria."], 76, { minW: 760 }),
  d1a: crearGlobo(["Silvana."], 76, { cab: CD, minW: 640 }),
  d1: crearGlobo(["Silvana.", "Se te cayó [esto.]"], 76, { cab: CD, minW: 640 }),
  a1c: crearGlobo(["Que acepte perro.", "¿Me [avisás?]"], 70),
  s4a: crearGlobo(["[Cargada.]"], 80, { minW: 760 }),
  s4: crearGlobo(["Cargada.", "Cuando entre, [te llega.]"], 66, { minW: 760 }),
  al1c: crearGlobo(["Silvana, te dejo", "el de [Pocitos.]"], 72, { cab: ALT }),
  s5a: crearGlobo(["[Cuatro] lo buscaban."], 68, { minW: 720 }),
  s5: crearGlobo(["Cuatro lo buscaban.", "Ya les [llegó.]"], 68, { minW: 720 }),
  a4: crearGlobo(["¡Nos [avisaron!]"], 84),
  a2b: crearGlobo(["¡Silvana!", "¡[Conseguí!]"], 84),
  s6: crearGlobo(["¿El de [Pocitos?]"], 84),
  a5a: crearGlobo(["[Ese.]"], 110),
  a5: crearGlobo(["Me avisaste", "[vos.]"], 76, { minW: 760 }),
};
const ROT = {
  r63: crearRotulo([["Búsquedas anotadas: 63", null, 54], ["en post-its, cuaderno y chats", "#e0857b", 50]], 52, { minW: 860 }),
  r3: crearRotulo([["Lo tienen 3 inmobiliarias", null, 52], ["cobra la que lo alquila", "#e0857b", 52]], 52),
  com: crearRotulo([["Comisión de este alquiler: $ 38.000", null, 48], ["para otra inmobiliaria", "#e0857b", 56]], 50),
  q1: crearRotulo([["Cada búsqueda, cargada", null, 52], ["con todo lo que pidió", "#5ce611", 52]], 52),
  q2: crearRotulo([["Entra una propiedad: el sistema", null, 48], ["te dice a quién le sirve", "#5ce611", 52]], 50),
  q3: crearRotulo([["El aviso le llega solo,", null, 52], ["con fotos y para agendar", "#5ce611", 52]], 52),
  q5b: crearRotulo([["Búsquedas activas: 63", null, 44], ["avisadas esta semana: 11", "#5ce611", 44]], 44),
};
// "Comisión de este alquiler: $ 38.000" con la tilde verde dibujada (Q5)
const COMV = crearTarjeta(900, 200, (x, w, h) => {
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Comisión de este alquiler", w / 2 - 10, 62);
  x.fillStyle = "#5ce611"; x.font = F(900, 74); x.fillText("$ 38.000", w / 2 - 50, 142); x.beginPath(); x.arc(w / 2 + 190, 140, 40, 0, 7); x.fill(); tilde(x, w / 2 + 190, 143, 44, "#0b1220");
}, { fondo: "#16243d", borde: C.cr });
const GUIAS = [crearGuia(), crearGuia()];
