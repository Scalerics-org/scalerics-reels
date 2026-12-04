// Genera todo dist-sidra desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de las líneas en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (DISTRIBUIDORAS del cuadro 0, los chips de fecha, el marco de la
//     llamada de Héctor, el cartel "Un sistema de reservas más tarde…", "Comentá RESERVA" y la línea chica final); las
//     burbujas y los rótulos son 3D pegados a la cámara
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/dist-armado. LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz /
// resto. SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh). Parte 1: h1 Héctor "Rubén, ¿me apartás un pallet de sidra?" · r1 Rubén
// "Héctor. Es tuyo." · g1 Graciela "Nico, ¿y la sidra de las fiestas?" · n1 Nico "Tuya, Graciela. Palabra." · m1 Marta
// "Darío, ¿esa sidra es de alguien?" · d1 Darío "Ahora es suya." · r2 "Darío, cargá la de Héctor." · d2 "¿Héctor? Es de
// Marta." · n2 "De Graciela." · n3 "Tranquilo, jefe. Le queda un costado." · h2 "Rubén, ¿y mi sidra?" · r3 "Héctor…" · h3
// "Conseguí en otro lado." · h4 "¿Te vendo?" · nar "Un sistema de reservas más tarde." · Parte 2 (h1, r1, g1, m1 y h2 son
// el MISMO archivo): n4 "Esa es de Héctor. Te reservo otra." · d3 "De Héctor. De los cuatro lados." · r4 "En el camión.
// ¿Te vendo pan dulce?" · h5 "Mandame dos cajas." · r5 "Comentá reserva y te mando cómo funciona para tu distribuidora."
const VOCES = ["h1", "r1", "g1", "n1", "m1", "d1", "r2", "d2", "n2", "n3", "h2", "r3", "h3", "h4", "n4", "d3", "r4", "h5", "r5"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
const ALIAS = { h1b: "h1", r1b: "r1", g1b: "g1", m1b: "m1", h2b: "h2" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function silencios(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * 0.45); const s = L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)); return r2(s[1] - 0.02); };
const CORTE = { n3: corteVoz("n3"), r1: corteVoz("r1"), d3: corteVoz("d3"), r4: corteVoz("r4") };
const Q4_EXTRA = Number(process.env.Q4_EXTRA ?? 0);   // estirar el panel sin voz de Q4 si la parte 2 queda < 50 %
// ---- parte 1 ----
// P1 · 1 de diciembre: el pallet de sidra en el pasillo; Rubén con el celular al oído escribe HÉCTOR a fibra en el cartón
// del costado de adelante; arriba a la derecha, el recuadro de la llamada (Héctor en la vereda del súper)
T.h1 = 0.1; T.r1 = r2(fin("h1") + 0.04);
T.esc1 = r2(T.r1 - 0.25); T.esc1f = r2(T.r1 + 1.05); T.pega1 = r2(fin("r1") - 0.12);
T.p2 = r2(fin("r1") + 0.22);
// P2 · 3 de diciembre, pantalla partida: arriba Graciela en la rotisería; abajo Nico de espaldas contra el costado
// izquierdo, el celular al hombro; pega GRACIELA sin darse vuelta
T.g1 = r2(T.p2 + 0.08); T.n1 = r2(fin("g1") + 0.04); T.pega2 = r2(T.n1 + 0.95);
T.p3 = r2(fin("n1") + 0.2);
// P3 · 9 de diciembre, el muelle: Marta señala; Darío mira su costado (liso), escribe MARTA y lo pega · la órbita de
// 270° (MARTA → HÉCTOR → GRACIELA → el costado liso) y el rótulo "1 pallet · 100 cajas"
T.m1 = r2(T.p3 + 0.06); T.mira3 = r2(fin("m1") - 0.15); T.d1 = r2(fin("m1") + 0.22);
T.esc3 = r2(T.d1 - 0.05); T.esc3f = r2(T.d1 + 0.6); T.pega3 = r2(fin("d1") + 0.05);
T.orb0 = r2(T.pega3 + 0.15); T.orb1 = r2(T.orb0 + 1.15); T.rotUno = r2(T.orb1 - 0.55);
T.p4 = r2(T.orb1 + 0.6);
// P4 · 23 de diciembre, 7:00: los tres llegan cada uno por su costado · "Darío, cargá la de Héctor." / "¿Héctor? Es de
// Marta." / "De Graciela." · la grúa (rótulo "Prometidas: 300 cajas · Hay: 100") · Nico rodea hasta el costado liso ·
// P4n "Tranquilo, jefe. Le queda un costado." · P4r primer plano de Rubén
T.r2 = r2(T.p4 + 0.2); T.d2 = r2(fin("r2") + 0.04); T.n2 = r2(fin("d2") + 0.04);
T.grua0 = r2(fin("n2") - 0.05); T.rotProm = r2(T.grua0 + 0.15); T.grua1 = r2(T.grua0 + 1.35);
T.rodea0 = r2(T.grua0 + 0.55); T.rodea1 = r2(T.grua1 + 0.05);
T.p4n = r2(T.grua1); T.n3 = r2(T.grua1 + 0.42);
T.p4r = r2(fin("n3") + 0.06); T.p5 = r2(T.p4r + 0.5);
// P5 · pantalla partida: arriba Héctor sentado en las cajas grises de otro proveedor; abajo Rubén junto al pallet ·
// P5h · Héctor solo (push-in): "¿Te vendo?" y la palmada en la caja · el rótulo de la plata
T.vibra1 = r2(T.p5 - 0.22); T.h2 = r2(T.p5 + 0.1); T.r3 = r2(fin("h2") + 0.06); T.h3 = r2(fin("r3") + 0.06);
T.p5h = r2(fin("h3") + 0.06); T.h4 = r2(fin("h3") + 0.55); T.palma = r2(T.h4 + 0.12);
T.rotPlata = r2(fin("h4") + 0.2);
const P1 = r2(T.rotPlata + 2.0);
const NAR0 = -0.1;
const MAS_NAR = (() => { const txt = execSync(`ffmpeg -hide_banner -i assets/voice/narrador.wav -af silencedetect=n=-38dB:d=0.06 -f null - 2>&1`).toString(); const fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]).filter((x) => x < LEN.nar - 0.3); return fn.length ? fn.at(-1) : LEN.nar * 0.72; })();
const P2 = r2(P1 + Math.max(2.05, NAR0 + LEN.nar + 0.35));
// ---- parte 2 ----
// Q1 · 1 de diciembre (callback de P1, el mismo audio): Rubén con el celular en la mano · Q1i el celular a pantalla:
// Disponible 100 → Reservar → Súper Héctor · 100 → Reservado ✓ · Disponible 0 · Q1p el pallet: la etiqueta impresa
T.q1 = P2; T.h1b = r2(P2 + 0.1);
T.q1i = r2(fin("h1b") + 0.04); T.r1b = r2(T.q1i + 0.3); T.toca1 = r2(T.q1i + 0.42); T.ok1 = r2(T.q1i + 1.05);
T.q1p = r2(Math.max(T.ok1 + 0.6, fin("r1b") + 0.05)); T.etq = r2(T.q1p + 0.12); T.rotRes = r2(T.q1p + 0.2);
T.q2 = r2(T.rotRes + 1.25);
// Q2 · 3 de diciembre, la misma pantalla partida (el mismo audio de Graciela) · Q2i el celular de Nico: Disponible 0 ·
// Reservado: Súper Héctor → "Esa es de Héctor. Te reservo otra." → Reservar a pedido ✓
T.g1b = r2(T.q2 + 0.08); T.q2i = r2(fin("g1b") + 0.04); T.n4 = r2(T.q2i + 0.3);
T.toca2 = r2(fin("n4") - 0.35); T.ok2 = r2(T.toca2 + 0.3); T.rotVe = r2(T.q2i + 0.45);
T.q3 = r2(Math.max(fin("n4") + 0.35, T.ok2 + 0.7));
// Q3 · 9 de diciembre, el muelle (el mismo audio de Marta): Darío señala la etiqueta: "De Héctor. De los cuatro lados." ·
// Q3i el celular de Rubén: Faltan 200 → Pedir al proveedor → Pedido ✓ · Llega el 15
T.m1b = r2(T.q3 + 0.06); T.senala = r2(fin("m1b") - 0.3); T.d3 = r2(fin("m1b") + 0.06);
T.q3i = r2(fin("d3") + 0.05); T.toca3 = r2(T.q3i + 0.95); T.ok3 = r2(T.toca3 + 0.3); T.rotAvisa = r2(T.q3i + 0.15);
T.q4 = r2(T.ok3 + 0.85);
// Q4 · 23 de diciembre, 7:00 (sin voz): la grúa sobre los tres pallets etiquetados · Q4m el panel de reservas de fiestas
T.q4m = r2(T.q4 + 1.2 + Q4_EXTRA / 2); T.cuenta = r2(T.q4m + 0.15);
T.q5 = r2(T.q4m + 1.35 + Q4_EXTRA / 2);
// Q5 · pantalla partida: arriba Héctor en su vereda (el camión de Rubén estaciona atrás); abajo Rubén en la oficina con el
// mate (el mismo audio de Héctor) · Q5i el celular de Rubén: Pan dulce × 2 ✓
T.vibra2 = r2(T.q5 - 0.2); T.h2b = r2(T.q5 + 0.1); T.r4 = r2(fin("h2b") + 0.05); T.camion = r2(T.q5 + 0.2);
T.h5 = r2(fin("r4") + 0.35); T.q5i = r2(fin("h5") + 0.03); T.toca5 = r2(T.q5i + 0.3);
// C · Rubén a cámara frente a los pallets etiquetados: "Comentá RESERVA y te mando cómo funciona para tu distribuidora."
T.c = r2(T.q5i + 0.95); T.r5 = r2(T.c + 0.1);
T.palabra = r2(T.r5 - 0.02);
const DUR = Math.ceil((Math.ceil((T.r5 + LEN.r5 + 0.35) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.r5 + 1.2, DUR - 1.9));
