
// ================= GLOBOS Y RÓTULOS =================
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
const GL = {};
GL.w1 = crearGlobo(["Son [veinte minutos,]", "¿no?"], 70); GL.w1b = crearGlobo(["Son [veinte minutos,]", "¿no?"], 70);
G2("o2", ["[Veinte.]", "Maxi, alcanzame", "un filtro."], 70, [1, 2]); G2("o2b", ["[Veinte.]", "Maxi, alcanzame", "un filtro."], 70, [1, 2]);
G2("m3", ["Jefe…", "[está vacía.]"], 80, [1]);
G2("o4", ["Imposible.", "De esos [siempre hay.]"], 68, [1]);
GL.w6 = crearGlobo(["Óscar, ¿ya van", "[los veinte?]"], 70);
GL.w7 = crearGlobo(["¡Qué [surtido]", "tenés, Óscar!"], 76); GL.w7b = crearGlobo(["¡Qué [surtido]", "tenés, Óscar!"], 76);
GL.o8 = crearGlobo(["[De cajas.]"], 96);
G2("o9", ["Dejala.", "Que se vea [que hay.]"], 72, [1]);
G2("m10", ["Jefe…", "[está llena.]"], 80, [1]);
GL.o11 = crearGlobo(["De esos", "[siempre hay.]"], 74);
GL.m12 = crearGlobo(["Jefe, quedan [tres.]"], 70);
GL.o13 = crearGlobo(["Ya está [pedido.]"], 76);
G2("w14", ["¿Ya?", "[¡Veinte minutos!]"], 76, [1]);
GL.o15 = crearGlobo(["[Veinte.]"], 80);
GL.o16 = crearGlobo(["[Y con algo adentro.]"], 96);
GL.o17 = crearGlobo(["Ahora se ve", "[lo que hay.]"], 76);
const ROJO = "#c7655b", VERDE = "#5ce611";
const ROT_ = {
  nadie: crearRotulo([["46 cajas en el estante.", null, 54], ["¿Cuántas con algo adentro?", null, 54], ["Nadie sabe.", ROJO, 66]], 54),
  aceite: crearRotulo([["El aceite ya está afuera.", ROJO, 58], ["El auto no baja.", ROJO, 58]], 58),
  turno: crearRotulo([["Turno de las 9:30 → 10:00", ROJO, 58], ["y se corre todo el día", null, 54]], 58),
  plata: crearRotulo([["Filtro de apuro: $ 690", ROJO, 62], ["Al proveedor: $ 420", null, 56]], 62),
  q1: crearRotulo([["Al agendar el turno,", null, 54], ["el repuesto queda apartado", VERDE, 58]], 54),
  q2: crearRotulo([["Se descuenta solo y", null, 54], ["el pedido ya está armado", VERDE, 58]], 54),
  q3: crearRotulo([["Antes de levantar el auto,", null, 54], ["ya sabés si está", VERDE, 62]], 54),
};
// el contador del elevador parado (se redibuja: 0:00 → 1:30)
let claveCont = "";
const CONT = crearTarjeta(560, 210, () => {}, { fondo: "#16243d", borde: C.cr });
function dibujarCont(min) {
  const k = `${min}`; if (k === claveCont) return; claveCont = k;
  const tex = CONT.userData.tex, { x } = tex.userData, w = 560, h = 210;
  x.save(); x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(800, 54); x.fillText("Elevador parado", w / 2, 56);
  x.fillStyle = ROJO; x.font = F(900, 104); x.fillText(`${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`, w / 2, 142);
  x.restore(); tex.needsUpdate = true;
}
dibujarCont(0);
const GUIAS = [crearGuia(), crearGuia()];
