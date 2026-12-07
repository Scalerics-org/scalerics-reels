
const ALT = { icono: "parlante", nombre: "Diego · altavoz" };
const CD = { cv: AVATAR.diego, nombre: "Diego" };
const GL = {
  a1: crearGlobo(["¿Y la [llave?]"], 96),
  d1a: crearGlobo(["La tiene Romina."], 76, { minW: 700 }),
  d1: crearGlobo(["La tiene Romina.", "Ya [viene.]"], 76, { minW: 700 }),
  r1a: crearGlobo(["Tengo una", "que dice…"], 74, { minW: 620 }),
  r1: crearGlobo(["Tengo una", "que dice [«P. C.»]"], 74, { minW: 620 }),
  d2: crearGlobo(["¡[Esa!]"], 100, { cab: ALT }),
  r2: crearGlobo(["¿Punta Carretas", "o [Paso Carrasco?]"], 74),
  a2: crearGlobo(["Tenemos otra", "a las [once.]"], 80),
  r3a: crearGlobo(["¡Llegué!"], 84, { minW: 560 }),
  r3: crearGlobo(["¡Llegué!", "¿Y [ellos?]"], 84, { minW: 560 }),
  d3: crearGlobo(["Se [fueron.]"], 88),
  r4: crearGlobo(["¿Les mostraste", "[algo?]"], 82),
  d4: crearGlobo(["La [puerta.]"], 100),
  raA: crearGlobo(["¿Para el 4A?"], 82, { minW: 680 }),
  ra: crearGlobo(["¿Para el 4A?", "Yo tengo [copia.]"], 82, { minW: 680 }),
  d1c: crearGlobo(["La tiene [Romina.]"], 72, { cab: CD }),
  r5a: crearGlobo(["Dice «Punta Carretas»."], 70, { minW: 860 }),
  r5: crearGlobo(["Dice «Punta Carretas».", "[Entero.]"], 70, { minW: 860 }),
  a1b: crearGlobo(["¿Y la [llave?]"], 96),
  d5: crearGlobo(["[Acá.]"], 104),
  r4b: crearGlobo(["¿Les mostraste", "[algo?]"], 82),
  d6a: crearGlobo(["Todo."], 84, { minW: 640 }),
  d6: crearGlobo(["Todo.", "El lunes [firman.]"], 84, { minW: 640 }),
};
const ROJO = "#e0857b", VERDE = "#5ce611";
const ROT = {
  rotR: crearRotulo([["Romina: en Carrasco", null, 58]], 58),
  ma: crearRotulo([["Martín y Ana", null, 54], ["se mudan el 1°", ROJO, 56]], 54),
  p1: crearRotulo([["11:40 · alquilaron", ROJO, 54], ["el de las once", ROJO, 54]], 54, { minW: 860 }),
  p2: crearRotulo([["Comisión de este alquiler:", null, 50], ["$ 32.000", ROJO, 66]], 52, { minW: 860 }),
  c: crearRotulo([["Copias de la llave del 4A: 3", null, 50], ["anotadas: 0", ROJO, 58]], 52),
  q1: crearRotulo([["Al agendar, te avisa", null, 54], ["si la llave está afuera", VERDE, 54]], 54),
  q2: crearRotulo([["Cada llave: quién la tiene", null, 52], ["y para qué visita", VERDE, 56]], 54),
};
// "Comisión de este alquiler: $ 32.000" en verde, con la tilde dibujada (Q4)
const COMV = crearTarjeta(900, 200, (x, w, h) => {
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Comisión de este alquiler", w / 2 - 10, 62);
  x.fillStyle = "#5ce611"; x.font = F(900, 74); x.fillText("$ 32.000", w / 2 - 50, 142); x.beginPath(); x.arc(w / 2 + 190, 140, 40, 0, 7); x.fill(); tilde(x, w / 2 + 190, 143, 44, "#0b1220");
}, { fondo: "#16243d", borde: C.cr });
const GUIAS = [crearGuia(), crearGuia()];
