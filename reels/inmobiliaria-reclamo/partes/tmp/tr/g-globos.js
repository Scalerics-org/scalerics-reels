const MIC = { icono: "micro", nombre: "Nota de voz" };
const ALT = { icono: "parlante", nombre: "Don Alberto · altavoz" };
const TEL_A = { cv: AVATAR.agustina, nombre: "Agustina" };
const TEL_S = { cv: AVATAR.silvana, nombre: "Silvana" };
const GL = {
  a1: crearGlobo(["Silvana, ¿vino", "el [sanitario?]"], 78, { cab: MIC }),
  a1b: crearGlobo(["Silvana, ¿vino", "el [sanitario?]"], 78, { cab: MIC }),
  s2: crearGlobo(["Diego, ¿vino", "el [sanitario?]"], 80),
  d3a: crearGlobo(["Mandó presupuesto."], 74, { minW: 760 }),
  d3: crearGlobo(["Mandó presupuesto.", "Lo tengo [acá.]"], 74, { minW: 760 }),
  s4: crearGlobo(["Agustina,", "¿sigue [goteando?]"], 80),
  a5a: crearGlobo(["No."], 96, { cab: TEL_A }),
  a5: crearGlobo(["No.", "Ahora [llueve.]"], 92),
  al6a: crearGlobo(["Silvana."], 76, { cab: ALT, minW: 820 }),
  al6b: crearGlobo(["Silvana.", "Me llamó el de abajo."], 76, { cab: ALT, minW: 820 }),
  al6: crearGlobo(["¿Qué [gotera?]"], 104, { cab: ALT }),
  a7a: crearGlobo(["Listo."], 84, { minW: 560 }),
  a7: crearGlobo(["Listo.", "[N.º 128.]"], 84, { minW: 560 }),
  s2b: crearGlobo(["Diego, ¿vino", "el [sanitario?]"], 80),
  d8a: crearGlobo(["Viene el jueves."], 80, { minW: 680 }),
  d8: crearGlobo(["Viene el jueves.", "A las [diez.]"], 80, { minW: 680 }),
  al10a: crearGlobo(["$ 6.800."], 90, { minW: 600 }),
  al10: crearGlobo(["$ 6.800.", "[Aprobado.]"], 90, { minW: 600 }),
  a11: crearGlobo(["¡Vino el", "[sanitario!]"], 90),
  s4t: crearGlobo(["Agustina,", "¿sigue [goteando?]"], 78, { cab: TEL_S }),
  a12a: crearGlobo(["No."], 88, { minW: 720 }),
  a12: crearGlobo(["No.", "Guardé el [paraguas.]"], 84, { minW: 720 }),
};
const ROJO = "#e0857b", VERDE = "#5ce611";
// el rótulo con la tilde verde dibujada al final de la última línea (Lexend no tiene ✓)
function crearRotuloOK(lineas, px = 54, minW = 0) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l], i) => { med.font = F(800, px); return med.measureText(l).width + (i === lineas.length - 1 ? px * 1.3 : 0); }));
  const H = Math.round(lineas.length * px * 1.25 + px * 0.6), Wg = Math.max(minW, Math.round(ancho + px * 1.0));
  return crearTarjeta(Wg, H, (x, w) => {
    let y = px * 0.3; x.textAlign = "left"; x.textBaseline = "middle";
    lineas.forEach(([l, color], i) => {
      x.font = F(800, px); const tw = x.measureText(l).width + (i === lineas.length - 1 ? px * 1.3 : 0); const x0 = (w - tw) / 2;
      x.fillStyle = color ?? "#efeee5"; x.fillText(l, x0, y + px * 0.62);
      if (i === lineas.length - 1) { const cx = x0 + tw - px * 0.5; x.fillStyle = VERDE; x.beginPath(); x.arc(cx, y + px * 0.6, px * 0.48, 0, 7); x.fill(); tilde(x, cx, y + px * 0.64, px * 0.52, "#0b1220"); }
      y += px * 1.25;
    });
  }, { fondo: "#16243d", borde: C.cr });
}
const ROT = {
  pdf: crearRotulo([["En el celular de Diego", ROJO, 54], ["desde el lunes", null, 54], ["Don Alberto no lo vio", ROJO, 54]], 54),
  r5: crearRotulo([["Reclamos del 3B: 5", ROJO, 60], ["en 9 días", null, 54]], 56),
  b2: crearRotulo([["2B · también", null, 56], ["de don Alberto", ROJO, 56]], 56),
  al: crearRotulo([["Don Alberto: 3 apartamentos", null, 52], ["administración", null, 52], ["$ 7.200 por mes", ROJO, 70]], 52, { minW: 860 }),
  q2: crearRotulo([["Cada reclamo con número,", null, 52], ["foto y estado", VERDE, 56]], 52),
  q3: crearRotulo([["El propietario ve la foto", null, 52], ["y aprueba con un toque", VERDE, 54]], 52),
  v1: crearRotuloOK([["Agustina renueva en marzo", VERDE]], 50),
  v2: crearRotuloOK([["Don Alberto: sus 3", null], ["apartamentos, con Silvana", VERDE]], 50),
};
// el chat con la MISMA foto mandada otra vez (P3, lunes): tres fotos iguales, la mancha cada vez más grande, sin respuesta
const CHAT3 = crearTarjeta(520, 760, (x, w, h) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 96); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Silvana Propiedades", 800, 40, w - 40); x.fillText("Silvana Propiedades", 24, 50);
  [["jue 23:40", 0.8], ["sáb 22:15", 1.0], ["lun 21:30", 1.25]].forEach(([hora, k], i) => {
    const y = 112 + i * 214; rr(x, 70, y, w - 86, 200, 20, "#dfe9f2", "#b9cde0", 4); fotoMancha(x, 82, y + 10, w - 110, 146, k, 3);
    x.fillStyle = "#1f3254"; x.font = F(700, 34); x.textAlign = "right"; x.fillText(hora, w - 66, y + 180); tildes(x, w - 36, y + 180, 22, "#59606c"); x.textAlign = "left";
  });
}, { fondo: "#e6e4da" });
const GUIAS = [crearGuia(), crearGuia()];
