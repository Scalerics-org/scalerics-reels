// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh). Parte 1: g1 Graciela "Nico, con un diez te lo cierro." · n1 Nico "Hecho.
// Para cerrarlo." · h1 Héctor "Graciela tiene diez. Yo, quince." · n2 Nico "Quince. Y el flete te lo regalo." · (P3 muda:
// "Este Nico es un fenómeno.") · r2 Rubén "Nico. Vendimos más que nunca. Y ganamos menos." · r3 "Con Héctor perdemos en
// cada caja." · n3 "Por eso hay que venderle más." (remate) · h2 Héctor "Rubén, mandame lo mismo. Con el quince." (remate
// del remate) · nar "Un sistema más tarde." · Parte 2 (g1, h1 y la cola de h2 son el MISMO archivo): n4 "Diez, si el jefe
// dice que sí." · r4 "Quince, ni a mi madre." · r5 "Nico. Vendimos lo mismo. Y ganamos casi el doble." · n5 "Entonces
// vendamos menos." · r6 "Con el ocho." · h3 "Mandá." · r7 "Comentá descuento y te mando cómo funciona para tu distribuidora."
const VOCES = ["g1", "n1", "h1", "n2", "r2", "r3", "n3", "h2", "n4", "r4", "r5", "n5", "r6", "h3", "r7"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
const ALIAS = { g1b: "g1", h1b: "h1" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function silencios(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * 0.45); const s = L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)); return r2(s[1] - 0.02); };
const corteUlt = (k) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * 0.6); return r2(L.at(-1)[1] - 0.02); };
const CORTE = { n1: corteVoz("n1"), r2: corteUlt("r2"), h2: corteVoz("h2"), r5: corteUlt("r5") };
const H2COLA = r2(CORTE.h2 - 0.06);   // Q5: solo "…Con el quince." (la cola del mismo archivo)
// ---- parte 1 ----
// P1 · noviembre, pantalla partida: arriba Graciela en la rotisería; abajo Nico en el muelle con el pedido de Graciela: pega
// el sticker "−10 %"
T.g1 = 0.08; T.n1 = r2(fin("g1") + 0.1); T.pegaG = r2(T.n1 + CORTE.n1 + 0.1);
T.p2 = r2(fin("n1") + 0.15);
// P2 · partida: arriba Héctor en la vereda; abajo Nico frente al pedido de Héctor: "−15 %" y "FLETE GRATIS"
T.h1 = r2(T.p2 + 0.06); T.n2 = r2(fin("h1") + 0.08); T.pegaH1 = r2(T.n2 + 0.45); T.pegaH2 = r2(fin("n2") - 0.2);
T.p3 = r2(fin("n2") + 0.2);
// P3 · la oficina: Rubén sentado con el celular, llegan tres "Pedido ✓" (solo el total) · burbuja muda "Este Nico es un
// fenómeno."
T.not1 = r2(T.p3 + 0.1); T.not2 = r2(T.p3 + 0.3); T.not3 = r2(T.p3 + 0.5); T.r1 = r2(T.p3 + 0.35);
T.p4 = r2(T.p3 + 1.45);
// P4 · 30 de noviembre, 19:00: crecen las dos pilas · "Nico. Vendimos más que nunca. Y ganamos menos."
T.crece = r2(T.p4 + 0.05); T.r2 = r2(T.p4 + 0.4);
T.p4g = r2(fin("r2") + 0.08);
// P4g · la grúa sobre el depósito lleno de stickers (descuentos de noviembre) que termina en el pedido de Héctor: "Con
// Héctor perdemos en cada caja."
T.rotDesc = r2(T.p4g + 0.15); T.r3 = r2(T.p4g + 0.2); T.rotHec = r2(T.rotDesc + 1.25);
T.p4n = r2(fin("r3") + 0.1); T.n3 = r2(T.p4n + 0.62);
T.p5 = r2(fin("n3") + 0.28);
// P5 · vibra: partida, arriba Héctor en la vereda; abajo Rubén entre las pilas · "Rubén, mandame lo mismo. Con el quince."
T.vibra1 = r2(T.p5 - 0.22); T.h2 = r2(T.p5 + 0.08);
T.rotPrecio = r2(fin("h2") + 0.06);
const P1 = r2(T.rotPrecio + 1.2);
const NAR0 = -0.1;
const MAS_NAR = (() => { const txt = execSync(`ffmpeg -hide_banner -i assets/voice/narrador.wav -af silencedetect=n=-38dB:d=0.06 -f null - 2>&1`).toString(); const fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]).filter((x) => x < LEN.nar - 0.3); return fn.length ? fn.at(-1) : LEN.nar * 0.72; })();
const P2 = r2(P1 + Math.max(2.05, NAR0 + LEN.nar + 0.02));
// ---- parte 2 ----
// Q1 · la partida de P1 (el mismo audio de Graciela), Nico mira el celular · Q1n el celular de Nico: el slider a 10 %,
// "Tu tope: 5 %", Pedir aprobación → Enviado ✓ · "Diez, si el jefe dice que sí." · Q1r el celular de Rubén: Aprobar ✓
T.q1 = P2; T.g1b = r2(P2 + 0.08);
T.q1n = r2(fin("g1b") + 0.04); T.n4 = r2(T.q1n + 0.12); T.sl0 = r2(T.q1n + 0.15); T.sl1 = r2(T.q1n + 0.85);
T.toca1 = r2(Math.max(T.sl1 + 0.15, fin("n4") - 0.25)); T.env1 = r2(T.toca1 + 0.22); T.rotTope = r2(T.q1n + 0.1);
T.q1r = r2(T.env1 + 0.4); T.toca2 = r2(T.q1r + 0.8); T.ok2 = r2(T.toca2 + 0.22); T.rotDecides = r2(T.q1r + 0.1);
T.q2 = r2(T.ok2 + 0.5);
// Q2 · la partida de P2 (el mismo audio de Héctor) · Q2r el celular de Rubén en rojo (15 % + flete: −$ 4.200) · Q2b Rubén
// en la oficina: "Quince, ni a mi madre." · Q2c el celular: Contraoferta 8 % → Enviar → Aceptado ✓
T.h1b = r2(T.q2 + 0.08);
T.q2r = r2(fin("h1b") + 0.06); T.q2b = r2(T.q2r + 1.0); T.r4 = r2(T.q2b + 0.1);
T.q2c = r2(fin("r4") + 0.05); T.toca3 = r2(T.q2c + 0.3); T.hoja3 = r2(T.toca3 + 0.15); T.env3 = r2(T.hoja3 + 0.75); T.ok3 = r2(T.env3 + 0.4); T.rotContra = r2(T.q2c + 0.1);
T.q4 = r2(T.ok3 + 0.55);
// Q4 · 30 de noviembre: las mismas pilas, los fajos pasan la marca de octubre · "Nico. Vendimos lo mismo. Y ganamos casi
// el doble." · Q4m el panel por vendedor · Q4n Nico: "Entonces vendamos menos."
T.crece2 = r2(T.q4 + 0.05); T.r5 = r2(T.q4 + 0.35);
T.q4m = r2(fin("r5") + 0.05); T.cuenta = r2(T.q4m + 0.1);
T.q4n = r2(T.q4m + 0.95); T.n5 = r2(T.q4n + 0.22);
T.q5 = r2(fin("n5") + 0.4);
// Q5 · partida: arriba Héctor (la cola del mismo audio: "…Con el quince."); abajo Rubén sentado con el mate: "Con el ocho." ·
// "Mandá."
T.vibra2 = r2(T.q5 - 0.2); T.h2b = r2(T.q5 + 0.06); T.r6 = r2(T.h2b + (LEN.h2 - H2COLA) + 0.1); T.h3 = r2(fin("r6") + 0.15);
// C · Rubén a cámara frente a la pila de fajos: "Comentá DESCUENTO y te mando cómo funciona para tu distribuidora."
T.c = r2(fin("h3") + 0.3); T.r7 = r2(T.c + 0.05);
T.palabra = r2(T.r7 - 0.02);
const DUR = Math.ceil((Math.ceil((T.r7 + LEN.r7 + 0.08) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.r7 + 1.2, DUR - 1.8));
