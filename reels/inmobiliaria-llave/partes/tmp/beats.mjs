// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): a1 Ana "¿Y la llave?" (P1 y Q3) · d1 Diego "La tiene Romina. Ya viene." ·
// r1 Romina "Tengo una que dice «P. C.»." · d2 Diego por el altavoz "¡Esa!" · r2 "¿Punta Carretas o Paso Carrasco?" ·
// a2 "Tenemos otra a las once." · r3 "¡Llegué! ¿Y ellos?" · d3 "Se fueron." · r4 "¿Les mostraste algo?" (P4 y Q4) ·
// d4 "La puerta." · ra Ramón "¿Para el 4A? Yo tengo copia." · nar "Un sistema más tarde." (reusado) · d1c "La tiene
// Romina." (Q1, recorte de d1) · r5 "Dice «Punta Carretas». Entero." · d5 "Acá." · d6 "Todo. El lunes firman." ·
// s1 Silvana "Comentá LLAVES y te mando cómo funciona para tu inmobiliaria."
const VOCES = ["a1", "d1", "r1", "d2", "r2", "a2", "r3", "d3", "r4", "d4", "ra", "d1c", "r5", "d5", "d6", "s1"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = {};
// dónde arranca la segunda frase de una toma de dos tiempos: el fin de la primera pausa interna (silencedetect)
const pausas = (v, dmin = 0.12) => {
  const txt = execSync(`ffmpeg -hide_banner -nostats -i assets/voice/${v}.wav -af silencedetect=noise=-34dB:d=0.08 -f null - 2>&1`).toString();
  return [...txt.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]).filter(([e, d]) => e < LEN[v] - 0.2 && e > 0.25 && d >= dmin).map(([e]) => r2(e));
};
const pausa = (v, dmin = 0.12, i = 0) => { const p = pausas(v, dmin); if (!p.length) throw new Error(`sin pausa interna en ${v}`); return p[Math.min(i, p.length - 1)]; };
const T = {};
// ---- parte 1 · sábado 10:00, el portal del edificio de Punta Carretas ----
// P1 · cuadro 0: el portal, Diego en el escalón, Ana (carpeta) y Martín (reloj); "¿Y la llave?" / "La tiene Romina. Ya viene."
T.a1 = 0.1;
T.d1 = r2(T.a1 + LEN.a1 + 0.14);
T.yaViene = r2(T.d1 + 0.97);                     // d1 no tiene pausa: el valle de energía entre las dos frases (partes/env.py)
T.rotR = r2(T.d1 + 0.5);                         // "Romina: en Carrasco" con la guía hacia afuera del cuadro
// P2 · Carrasco: Romina con el llavero de 25 y el celular en altavoz; el inserto de la etiqueta "P. C."
T.p2 = r2(Math.max(T.d1 + LEN.d1 + 0.25, T.rotR + 1.25));
T.r1 = r2(T.p2 + 0.22); T.pc = r2(T.r1 + 0.88);  // "pe, ce" (palabras de r1)
T.p2i = r2(T.pc - 0.06);                         // inserto: la etiqueta "P. C." (≥ 55 %)
T.p2b = r2(T.r1 + LEN.r1 + 0.06);                // vuelve a Romina: "¡Esa!" por el altavoz / "¿Punta Carretas o Paso Carrasco?"
T.d2 = r2(T.p2b + 0.04);
T.r2 = r2(T.d2 + LEN.d2 + 0.06);
// P3 · 10:40: el portal; Diego baja el celular; "Tenemos otra a las once."; se van por la izquierda saludando
T.p3 = r2(T.r2 + LEN.r2 + 0.22);
T.a2 = r2(T.p3 + 0.4); T.rotMA = r2(T.a2 + 0.5); T.seVan = r2(T.a2 + LEN.a2 - 0.25);
// P4 · 10:55: Diego sentado en el escalón; Romina llega corriendo con el llavero en alto
T.p4 = r2(Math.max(T.a2 + LEN.a2 + 0.45, T.rotMA + 1.3));
T.r3 = r2(T.p4 + 0.62); T.yEllos = r2(T.r3 + pausa("r3"));
T.d3 = r2(T.r3 + LEN.r3 + 0.1);
T.p4r = r2(T.d3 + LEN.d3 + 0.02); T.r4 = r2(T.p4r + 0.08);   // plano medio de Romina: "¿Les mostraste algo?"
T.p4d = r2(T.r4 + LEN.r4 + 0.3); T.d4 = r2(T.r4 + LEN.r4 + 0.68);   // primer plano de Diego: la pausa y "La puerta."
T.p4g = r2(T.d4 + LEN.d4 + 0.35); T.rotP = r2(T.p4g + 0.1); T.rotP2 = r2(T.rotP + 0.45);   // los dos quietos; el rótulo de a una línea
// P5 · el portal se abre desde adentro: Ramón, el portero: "¿Para el 4A? Yo tengo copia."
T.p5 = r2(T.rotP + 1.4); T.abre = r2(T.p5 + 0.05);
T.ra = r2(T.p5 + 0.4); T.yoTengo = r2(T.ra + pausa("ra"));
T.p5b = r2(T.yoTengo - 0.08);                    // Ramón de frente, el llavero del cinturón
T.rotC = r2(T.yoTengo + 0.3);
T.p5c = r2(T.ra + LEN.ra + 0.04);                // los dos se miran; Romina baja el llavero
const P1 = r2(Math.max(T.p5c + 0.62, T.rotC + 1.25));
const P2 = r2(P1 + Math.max(2.2, LEN.nar - 0.1));   // la cola de "tarde" se pisa con el iris
// ---- parte 2 ----
// Q1 · viernes 17:00, la oficina: Diego agenda la visita en el celular; al guardar, "Llave PTC-07: afuera · la tiene Romina"
T.q1 = P2; T.q1i = r2(P2 + 0.5);
T.campo = [0, 1, 2].map((i) => r2(T.q1i + 0.12 + i * 0.12)); T.guarda = r2(T.q1i + 0.55); T.aviso = r2(T.guarda + 0.16);
T.d1c = r2(T.aviso + 0.18); T.pide = r2(T.d1c + LEN.d1c + 0.15); T.enviado = r2(T.pide + 0.18); T.rotQ1 = r2(T.d1c + LEN.d1c + 0.05);
// Q1b · Carrasco: le vibra el celular a Romina; el aviso; la etiqueta nueva; "Dice «Punta Carretas». Entero."
T.q1b = r2(Math.max(T.enviado + 0.45, T.rotQ1 + 1.25)); T.vibra = r2(T.q1b + 0.04);
T.q1bi = r2(T.q1b + 0.36);
T.q1be = r2(T.q1bi + 1.1); T.r5 = r2(T.q1be + 0.12); T.entero = r2(T.r5 + pausa("r5", 0.2));
T.q1bf = r2(T.entero - 0.06);                    // vuelve a Romina en "Entero." (sonríe con el llavero en alto)
// Q2 · viernes 18:30, el tablero: Romina cuelga la PTC-07 y escanea; el registro de la tablet
T.q2 = r2(T.r5 + LEN.r5 + 0.2); T.cuelga = r2(T.q2 + 0.35); T.escanea = r2(T.q2 + 0.62);
T.q2i = r2(T.escanea + 0.12); T.devuelta = r2(T.q2i + 0.15); T.reservada = r2(T.q2i + 0.5); T.rotQ2 = r2(T.q2i + 0.3);
// Q2s · sábado 9:30: Diego la retira escaneando (el mismo tablero) y el registro
T.q2s = r2(T.q2i + 1.35); T.saca = r2(T.q2s + 0.3); T.escanea2 = r2(T.q2s + 0.55); T.q2si = r2(T.escanea2 + 0.12); T.retirada = r2(T.q2si + 0.12);
// Q3 · sábado 10:00: el MISMO encuadre del cuadro 0; el mismo "¿Y la llave?"; "Acá." (la llave en alto); entran; Ramón saluda
T.q3 = r2(T.q2si + 1.3); T.a1b = r2(T.q3 + 0.15);
T.d5 = r2(T.a1b + LEN.a1 + 0.1); T.levanta = r2(T.d5 - 0.15);
T.abre2 = r2(T.d5 + LEN.d5 + 0.3); T.entran = r2(T.abre2 + 0.35);
// Q4 · sábado 11:10, la oficina: Diego entra; el mismo "¿Les mostraste algo?"; "Todo. El lunes firman."; cuelga y escanea;
//      el monitor de Silvana: "Dónde está cada llave", RESERVADO ✓, la comisión en verde
T.q4 = r2(T.entran + 0.95); T.r4b = r2(T.q4 + 0.45);
T.q4d = r2(T.r4b + LEN.r4 + 0.02); T.d6 = r2(T.q4d + 0.08); T.lunes = r2(T.d6 + pausa("d6", 0.2));
T.q4i = r2(T.d6 + LEN.d6 + 0.12); T.pip = r2(T.q4i - 0.05);
T.num = [0, 1, 2].map((i) => r2(T.q4i + 0.25 + i * 0.12)); T.fila = r2(T.q4i + 0.62); T.reserv = r2(T.q4i + 0.85); T.comV = r2(T.q4i + 1.05);
// Z · el cierre: Silvana a cámara; la tarjeta "Comentá LLAVES" desde "Comentá"
T.z = r2(T.q4i + 1.9); T.s1 = r2(T.z + 0.1); T.palabra = r2(T.s1 + 0.05);
const DUR = Math.ceil((Math.ceil((T.s1 + LEN.s1 + 0.12) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 1.5);
