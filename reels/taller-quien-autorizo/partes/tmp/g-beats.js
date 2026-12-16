// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh):
//   m1 Maxi "Jefe, las pastillas de adelante: en el hierro." (se reusa en Q1) · o2 Óscar "No atiende." · m3 Maxi "Walter
//   siempre dice que sí." · w4 Walter "¿Y quién te autorizó?" (recuerdo) · o5 Óscar "Esperamos." · m6 Maxi "Está Walter." ·
//   w7 Walter "¡Óscar! ¿Todavía arriba?" · o8 Óscar "Te llamé cinco veces." · w9 Walter "¿Y por qué no las cambiaste?" ·
//   w10 Walter "¡Si yo siempre digo que sí!" · w11 Walter "Uh, el taller. Después llamo." · nar "Una aprobación con foto
//   más tarde." · o13 Óscar "Sacale foto, cargalo y bajalo." · m14 Maxi "Pasá, Graciela." · w15 Walter "Aprobado." ·
//   w16 Walter "¿Y las pastillas? ¿Quién te autorizó?" · o17 Óscar "Vos. A las diez y cuarenta y dos." · w18 Walter "¡Viste!
//   Yo siempre digo que sí." · o19 Óscar "Y ahora queda con hora." · o20 Óscar "Comentá APROBADO y te mando…"
const VOCES = ["m1", "o2", "m3", "w4", "o5", "m6", "w7", "o8", "w9", "w10", "w11", "o13", "m14", "w15", "w16", "o17", "w18", "o19", "o20"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { o20: JSON.parse(fs.readFileSync("assets/voice/palabras-o20.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const MAS = r2(0.06 + (PAL.nar.find((w) => /más/i.test(w.text ?? w.word ?? ""))?.start ?? 1.5) - 0.08);
const T = {};
const ALIAS = { m1b: "m1" };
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
const CORTE = Object.fromEntries(["w7", "w11", "w16", "o17", "w18"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 · martes 15/12, 9:40 ----
// P1 · cuadro 0: el auto de Walter arriba del elevador, la rueda sacada, Maxi alumbra la pinza: "Jefe, las pastillas de
// adelante: en el hierro." · push-in a la pinza y la etiqueta "Pastilla: en el hierro" en "en el hierro"
T.m1 = 0.12; T.pas = r2(fin("m1") - 0.85);
// P1v · inserto: el celular de Walter boca abajo en su escritorio, vibra y se corre (el tono de la llamada de Óscar)
T.p1v = r2(fin("m1") + 0.3); T.vib = r2(T.p1v + 0.1);
// P1n · Óscar con el celular en la oreja: "No atiende." · P1m Maxi se encoge de hombros: "Walter siempre dice que sí."
T.p1n = r2(T.p1v + 1.25); T.o2 = r2(T.p1n + 0.12);
T.p1m = r2(fin("o2") + 0.08); T.m3 = r2(T.p1m + 0.1);
// FL · el recuerdo (gris azulado, "La otra vez."): Walter en el banco levanta la boleta: "¿Y quién te autorizó?"
T.fl = r2(fin("m3") + 0.12); T.w4 = r2(T.fl + 0.32); T.p1e = r2(Math.max(fin("w4") + 0.3, T.fl + 1.55));
// P1e · vuelta al color: Óscar mira el auto arriba: "Esperamos."
T.o5 = r2(T.p1e + 0.15);
// P2 · montaje: el reloj de pared gira 9:40 → 12:30 (el auto sigue arriba) · P2g Graciela en el portón ("¿Hay lugar?",
// muda) / Maxi: "Está Walter." · P2r el reloj gira a 18:05, pasa la camioneta de Daniel, rótulo rojo con guía al elevador
T.p2 = r2(fin("o5") + 0.2);
T.p2g = r2(T.p2 + 0.75); T.gr = r2(T.p2g + 0.06); T.m6 = r2(T.p2g + 0.72);
T.p2r = r2(fin("m6") + 0.12); T.rot1 = r2(T.p2r + 0.35);
// P3 · 18:10: Walter entra por el portón mirando para arriba: "¡Óscar!" · P3a plano a dos: "¿Todavía arriba?" · P3o
// contraplano de Óscar: "Te llamé cinco veces." · P3w Walter abre las manos: "¿Y por qué no las cambiaste?" · P3p la pausa:
// Óscar y Maxi se miran (la música se corta) · P3c primer plano de Walter, mano en el pecho: "¡Si yo siempre digo que sí!"
T.p3 = r2(T.rot1 + 1.5); T.w7 = r2(T.p3 + 0.45); T.p3a = r2(T.w7 + CORTE.w7 - 0.06);
T.p3o = r2(fin("w7") + 0.05); T.o8 = r2(T.p3o + 0.05);
T.p3w = r2(fin("o8") + 0.05); T.w9 = r2(T.p3w + 0.05);
T.p3p = r2(fin("w9") + 0.08);
T.p3c = r2(T.p3p + 0.85); T.w10 = r2(T.p3c + 0.05);
// P3l · plano a dos: Óscar, sin decir nada, marca y se lleva el celular a la oreja; vibra el celular en la mano de Walter ·
// P3i inserto: "Mecánica Óscar · llamando"; "Uh, el taller." y el pulgar corta · P3u "Después llamo." y lo guarda
T.p3l = r2(fin("w10") + 0.22); T.vibW = r2(T.p3l + 0.5);
T.p3i = r2(T.p3l + 0.8); T.w11 = r2(T.p3i + 0.28); T.corta = r2(T.w11 + CORTE.w11 - 0.12);
T.p3u = r2(T.corta + 0.3);
const P1 = r2(fin("w11") + 0.35);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.15));
// ---- parte 2 · el mismo martes ----
// Q1 · el mismo cuadro 0: "Jefe, las pastillas de adelante: en el hierro." · Q1o Óscar: "Sacale foto, cargalo y bajalo." ·
// Q1f Maxi levanta la tablet: flash · Q1t inserto de la tablet: la orden 1.640 con la foto, [Enviar a Walter] → "Esperando
// aprobación"
T.q1 = P2; T.m1b = r2(P2 + 0.12); T.pasb = r2(fin("m1b") - 0.85);
T.q1o = r2(fin("m1b") + 0.25); T.o13 = r2(T.q1o + 0.06);
T.q1f = r2(fin("o13") + 0.02); T.foto = r2(T.q1f + 0.28);
T.q1t = r2(T.q1f + 0.6); T.cargaFoto = r2(T.q1t + 0.12); T.envia = r2(T.q1t + 1.0); T.enviado = r2(T.envia + 0.28); T.rotQ1 = r2(T.q1t + 0.3);
// Q2 · 10:00: el auto de Walter abajo a un costado; Graciela en el portón ("¿Hay lugar?", muda) / "Pasá, Graciela." y su
// auto sube al elevador
T.q2 = r2(T.q1t + 2.0); T.grb = r2(T.q2 + 0.06); T.m14 = r2(T.q2 + 0.5);
T.q2e = r2(fin("m14") + 0.1);
// Q3 · 10:42: Walter en una reunión, el celular boca arriba se ilumina · Q3i inserto del chat: la foto, el precio, [Aprobar]
// [Solo lo pedido] → "Aprobado ✓" · Q3w primer plano de Walter, se tapa la boca: "Aprobado." · Q3t la tablet del taller:
// "Aprobado por Walter · 10:42 ✓" y el panel "Esperando aprobación", rótulo "Elevador parado: 0 horas"
T.q3 = r2(T.q2e + 1.25); T.notiW = r2(T.q3 + 0.22);
T.q3i = r2(T.q3 + 0.7); T.aprueba = r2(T.q3i + 1.25); T.aprobado = r2(T.aprueba + 0.25);
T.q3w = r2(T.q3i + 1.95); T.w15 = r2(T.q3w + 0.1);
T.q3t = r2(fin("w15") + 0.15); T.dingT = r2(T.q3t + 0.12); T.panel = r2(T.q3t + 0.95); T.rotQ3 = r2(T.panel + 0.35);
// Q4 · 18:10: "¿Y las pastillas? ¿Quién te autorizó?" · Q4o Óscar gira la tablet: "Vos." · Q4i inserto: "Aprobado por
// Walter · mar 15/12 · 10:42 ✓" en "A las diez y cuarenta y dos." · Q4w Walter, dedo en alto: "¡Viste! Yo siempre digo que
// sí." · Q4c Óscar: "Y ahora queda con hora."
T.q4 = r2(T.rotQ3 + 1.5); T.w16 = r2(T.q4 + 0.1);
T.q4o = r2(fin("w16") + 0.04); T.o17 = r2(T.q4o + 0.12); T.q4i = r2(T.o17 + CORTE.o17 - 0.08);
T.q4w = r2(fin("o17") + 0.25); T.w18 = r2(T.q4w + 0.05);
T.q4c = r2(fin("w18") + 0.06); T.o19 = r2(T.q4c + 0.06);
// C · Óscar a cámara: "Comentá APROBADO…"
T.c = r2(fin("o19") + 0.2); T.o20 = r2(T.c + 0.05);
const iCom = PAL.o20.findIndex((w) => /APROBADO/i.test(w.word ?? w.w ?? w.text ?? ""));
T.palabra = r2(T.o20 + Math.max(0.3, (PAL.o20[iCom >= 0 ? iCom : 1].start ?? 0.3) - 0.05));
const DUR = Math.ceil((Math.ceil(Math.max(T.o20 + LEN.o20 + 0.3, T.c + 3.0) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.6));

