// Voces (assets/voice, ver partes/procesar.sh):
//   w1 Walter "¿Cuánto es, Óscar?" (se reusa en Q1) · o2 Óscar "Dieciocho mil cuatrocientos." · w3 Walter "Te transfiero." ·
//   o4 Óscar "Nada. Andá con cuidado." (o4b: solo "Andá con cuidado.", Q1) · g5 Graciela "Te transfiero a la noche." ·
//   d6 Daniel "Te transfiero mañana." · m7 Maxi "Jefe, ¿transfirieron?" (se reusa en Q3) · o8 Óscar "Está cargando." ·
//   h9 Hugo "Óscar, son sesenta y cuatro mil." (se reusa en Q4) · o10 Óscar "Te transfiero." (se reusa en Q4) · h11 Hugo
//   "Sos el quinto hoy." · nar "Un cobro automático más tarde." · o13 Óscar "Te llegó al celular." · d14 Daniel "Uh, cierto.
//   Ahí va." · o15 Óscar "Ya cargó. Todos." · h16 Hugo "¿Ya? Sos el primero." · o17 Óscar "Comentá COBRO y te mando…"
const VOCES = ["w1", "o2", "w3", "o4", "o4b", "g5", "d6", "m7", "o8", "h9", "o10", "h11", "o13", "d14", "o15", "h16", "o17"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { o17: JSON.parse(fs.readFileSync("assets/voice/palabras-o17.json", "utf8")) };
const T = {};
const ALIAS = { w1b: "w1", m7b: "m7", h9b: "h9", o10b: "o10" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// los silencios internos de una toma ([inicio, fin]): el más largo parte una línea en dos (la burbuja muestra la segunda
// mitad recién cuando suena)
function silencios(k, n = -38, d = 0.08) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=${n}dB:d=${d} -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k, cual = "largo", n, d) => {
  const L = silencios(k, n, d);
  if (!L.length) return r2(LEN[k] * 0.5);
  const s = cual === "ultimo" ? L[L.length - 1] : cual === "primero" ? L[0] : L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m));
  return r2(s[1] - 0.02);
};
const CORTE = Object.fromEntries(["o4", "d14", "o15", "h16"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 · viernes 27/11, 18:30 ----
// P1 · cuadro 0: Óscar con la orden y la llave, Walter estira la mano: "¿Cuánto es, Óscar?" / "Dieciocho mil
// cuatrocientos." / "Te transfiero." · P1k inserto de las manos: el tironcito (Óscar no la suelta) · P1r "Nada. Andá con
// cuidado." y Walter se va
T.w1 = 0.1; T.o2 = r2(fin("w1") + 0.12); T.w3 = r2(fin("o2") + 0.15);
T.p1k = r2(fin("w3") - 0.05); T.agarra = r2(T.p1k + 0.1); T.suelta = r2(T.agarra + 0.72); T.p1r = r2(T.suelta + 0.22); T.o4 = r2(T.p1r + 0.08);
// P2 · el auto se va (bocinazo) · la pizarra "ME TRANSFIEREN" que crece: Walter · Graciela ("Te transfiero a la noche.") ·
// Daniel ("Te transfiero mañana.") · Sergio · TOTAL $ 71.800 · rótulo "De esto, $ 38.600 son repuestos que pagaste vos"
T.p2a = r2(fin("o4") + 0.12); T.bocina = r2(T.p2a + 0.35);
T.p2b = r2(T.p2a + 0.85); T.wr0 = r2(T.p2b + 0.08);
T.p2c = r2(T.wr0 + 0.55); T.g5 = r2(T.p2c + 0.06);
T.p2d = r2(fin("g5") + 0.02); T.wr1 = r2(T.p2d + 0.05);
T.p2e = r2(T.wr1 + 0.55); T.d6 = r2(T.p2e + 0.06);
T.p2f = r2(fin("d6") + 0.02); T.wr2 = r2(T.p2f + 0.05); T.wr3 = r2(T.wr2 + 0.5); T.tot = r2(T.wr3 + 0.5); T.rotRep = r2(T.tot + 0.3);
// P3 · sábado 10:00: "Jefe, ¿transfirieron?" · P3i el pulgar tira para abajo la app del banco, tres veces · P3o "Está cargando."
T.p3 = r2(T.rotRep + 1.35); T.m7 = r2(T.p3 + 0.1);
T.p3i = r2(fin("m7") + 0.08); T.p3o = r2(T.p3i + 1.35); T.o8 = r2(T.p3o + 0.1);
// P4 · lunes 30, 9:00: Hugo entra · P4h "Óscar, son sesenta y cuatro mil." y la factura · rótulo de la cuenta · Óscar mira la
// pizarra (la cámara va y vuelve) · P4o "Te transfiero." · P4l Hugo saca la libreta · P4i el mismo título, escribe "Óscar" ·
// P4u "Sos el quinto hoy."
T.p4 = r2(fin("o8") + 0.35); T.p4h = r2(T.p4 + 0.85); T.h9 = r2(T.p4h + 0.12); T.rotCta = r2(fin("h9") + 0.05);
T.mira = r2(T.rotCta + 0.9); T.p4o = r2(T.mira + 0.85); T.o10 = r2(T.p4o + 0.2);
T.p4l = r2(fin("o10") + 0.25); T.p4i = r2(T.p4l + 0.42); T.escribe = r2(T.p4i + 0.15); T.p4u = r2(T.p4i + 0.95); T.h11 = r2(T.p4u + 0.1);
const P1 = r2(fin("h11") + 0.45);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.1));
// ---- parte 2 · el mismo viernes ----
// Q1 · el cuadro 0 · Q1t Óscar toca "Cerrar orden y enviar" en la tablet · Q1b "¿Cuánto es, Óscar?" / "Te llegó al celular."
// · Q1w el detalle con "Pagar" en el celular de Walter → "Pago recibido" · Q1p la tablet: "Pagado ✓" · Q1k la llave pasa de
// una · "Andá con cuidado."
T.q1 = P2; T.q1t = r2(P2 + 0.45); T.tap = r2(T.q1t + 0.45); T.q1b = r2(T.q1t + 0.95); T.w1b = r2(T.q1b + 0.1); T.o13 = r2(fin("w1b") + 0.08);
T.q1w = r2(fin("o13") + 0.05); T.rotQ1 = r2(T.q1w + 0.2); T.paga = r2(T.q1w + 0.7); T.recibido = r2(T.paga + 0.3);
T.q1p = r2(T.recibido + 0.55); T.q1k = r2(T.q1p + 0.85); T.da = r2(T.q1k + 0.2); T.o4b = r2(T.q1k + 0.3); T.q1r = r2(T.q1k + 0.8);
// Q2 · 18:40, Graciela paga desde la silla (la tablet: 1.613 Pagado) · Q2d sábado 10:00: el recordatorio a Daniel: "Uh,
// cierto. Ahí va." y paga
T.q2 = r2(fin("o4b") + 0.35); T.gpaga = r2(T.q2 + 0.5); T.q2d = r2(T.q2 + 1.3); T.d14 = r2(T.q2d + 0.3); T.dpaga = r2(T.d14 + CORTE.d14 + 0.1); T.rotQ2 = r2(T.q2d + 0.2);
// Q3 · "Jefe, ¿transfirieron?" · Q3t el panel "Por cobrar": "Ya cargó. Todos." · Q3b Maxi borra la pizarra
T.q3 = r2(Math.max(fin("d14") + 0.3, T.rotQ2 + 1.3)); T.m7b = r2(T.q3 + 0.1);
T.q3t = r2(fin("m7b") + 0.05); T.o15 = r2(T.q3t + 0.85); T.cero = r2(T.q3t + 1.5);
T.q3b = r2(Math.max(fin("o15") + 0.1, T.cero + 0.3)); T.q4 = r2(T.q3b + 0.85);
// Q4 · lunes 30, 9:00: "Óscar, son sesenta y cuatro mil." / "Te transfiero." (y toca Confirmar) · Q4n le llega a Hugo ·
// Q4h "¿Ya? Sos el primero." · Q4l tacha "Óscar" en la libreta
T.h9b = r2(T.q4 + 0.15); T.o10b = r2(fin("h9b") + 0.12); T.transf = r2(T.o10b + 0.45);
T.q4n = r2(fin("o10b") + 0.12); T.noti = r2(T.q4n + 0.15); T.q4h = r2(T.q4n + 0.85); T.h16 = r2(T.q4h + 0.05);
T.q4l = r2(fin("h16") + 0.1);
// C · Óscar a cámara: "Comentá COBRO…"
T.c = r2(T.q4l + 0.75); T.o17 = r2(T.c + 0.08);
const iCom = PAL.o17.findIndex((w) => /COBRO/i.test(w.word ?? w.w ?? w.text ?? ""));
T.palabra = r2(T.o17 + Math.max(0.3, (PAL.o17[iCom >= 0 ? iCom : 1].start ?? PAL.o17[iCom >= 0 ? iCom : 1].a) - 0.05));
const DUR = Math.ceil((Math.ceil((T.o17 + LEN.o17 + 0.5) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.6));
