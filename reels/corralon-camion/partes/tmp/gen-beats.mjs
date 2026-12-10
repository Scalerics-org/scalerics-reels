// Genera todo corralon-camion desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca la segunda mitad de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (CORRALONES del cuadro 0, los chips de hora, el cartel "Un sistema de
//     reparto más tarde…", "Comentá REPARTO" y la línea chica final); las burbujas y los rótulos son 3D pegados a la cámara
//     (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/corralon-cuenta (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): m1 Mónica "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala." · g2
// Gustavo "Salió a las ocho." · c3 Cacho "Gustavo. Acá dice: después del eucalipto." · g4 Gustavo (altavoz) "Sí. Después del
// eucalipto." · c5 "Son todos eucaliptos." · m6 "Gustavo, llegó la arena." · g7 "¿Viste?" · m8 "Al de al lado." · t9 Tito
// "¡Gracias, Gustavo!" · nar "Un sistema de reparto más tarde." · g11 "¿Dirección?" · m12 "Después del eucalipto." · g13
// "Mandame la ubicación." · m14 "Pepe: diez y cuarenta." · p15 Pepe "Suelto la pala." · c16 "Era este eucalipto." · t17
// "Gustavo, ¿no se te pierde otra arena?" · g18 "Ya no. Mandame la ubicación." · g19 "Comentá REPARTO y te mando…"
const VOCES = ["m1", "g2", "c3", "g4", "c5", "m6", "g7", "m8", "t9", "g11", "m12", "g13", "m14", "p15", "c16", "t17", "g18", "g19"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { g19: JSON.parse(fs.readFileSync("assets/voice/palabras-g19.json", "utf8")) };
const T = {};
const ALIAS = {};
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca la segunda mitad de las líneas en dos tiempos (los huecos de partes/procesar.sh)
const CORTE = { m1: 1.76, c3: 0.95, g4: 0.39, t17: 0.96, g18: 0.86 };
// ---- parte 1 · martes de mañana ----
// P1 · cuadro 0: la obra de Mónica parada, Pepe abrazado a la pala: "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala."
T.m1 = 0.12;
// P2 · el mostrador: Gustavo con el tubo: "Salió a las ocho." · le vibra el celular ("Cacho") y la cámara entra
T.p2 = r2(fin("m1") + 0.1); T.g2 = r2(T.p2 + 0.12); T.vibra = r2(fin("g2") + 0.05);
// P3 · la cabina: Cacho con la hoja en el parasol: "Gustavo. Acá dice: después del eucalipto." · P3h el inserto de la hoja
T.p3 = r2(T.vibra + 0.5); T.c3 = r2(T.p3 + 0.15); T.p3h = r2(T.c3 + CORTE.c3 - 0.08); T.rotP3 = r2(T.p3h + 0.35);
// P3g · "Sí. Después del eucalipto." por el altavoz y la grúa: la cámara sale por el parabrisas y sube: la fila de eucaliptos
T.g4 = r2(fin("c3") + 0.12); T.grua = r2(T.g4 - 0.05);
// P3c · primer plano de Cacho: "Son todos eucaliptos." · la pausa
T.p3c = r2(fin("g4") + 0.75); T.c5 = r2(T.p3c + 0.3);
// P4 · 10:30, la obra: "Gustavo, llegó la arena." / "¿Viste?" / sube en puntas de pie: "Al de al lado."
T.p4 = r2(fin("c5") + 0.55); T.m6 = r2(T.p4 + 0.15); T.g7 = r2(fin("m6") + 0.12); T.puntas = r2(fin("g7") + 0.05); T.m8 = r2(fin("g7") + 0.35);
// P5 · la cámara cruza la medianera: la arena en la obra de Tito: "¡Gracias, Gustavo!" · el rótulo de la plata · el camión se va
T.p5 = r2(fin("m8") + 0.08); T.t9 = r2(T.p5 + 0.6); T.rotP5 = r2(fin("t9") + 0.08);
const P1 = r2(T.rotP5 + 1.25);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.12));
// ---- parte 2 ----
// Q1 · lunes 18:00, el mostrador: "¿Dirección?" / "Después del eucalipto." / "Mandame la ubicación." · Q1t la tablet: el pin cae
T.q1 = P2; T.g11 = r2(P2 + 0.25); T.m12 = r2(fin("g11") + 0.12); T.ceja = r2(fin("m12") + 0.02); T.g13 = r2(fin("m12") + 0.3);
T.q1t = r2(fin("g13") + 0.04); T.pin = r2(T.q1t + 0.3); T.rotQ1 = r2(T.q1t + 0.55); T.agendada = r2(T.q1t + 1.05);
// Q2c · martes 8:00: el aviso en el celular de Mónica ("Tu pedido salió · Llega 10:40") · Q2m la obra: "Pepe: diez y cuarenta."
// / "Suelto la pala."
T.q2c = r2(T.q1t + 1.6); T.llega = r2(T.q2c + 0.1); T.rotQ2 = r2(T.q2c + 0.35);
T.q2m = r2(T.q2c + 1.45); T.m14 = r2(T.q2m + 0.12); T.p15 = r2(fin("m14") + 0.1); T.levanta = r2(T.p15 - 0.1);
// Q3 · 10:38, el camino: el pin sobre UN eucalipto · Q3c Cacho: "Era este eucalipto."
T.q3 = r2(fin("p15") + 0.3); T.rotQ3 = r2(T.q3 + 0.45); T.q3c = r2(T.q3 + 1.55); T.c16 = r2(T.q3c + 0.12);
// Q4 · 10:41, la obra: la batea descarga en lo de Mónica, Pepe firma, la foto · Q4i el celular de Mónica: "Entregado"
T.q4 = r2(fin("c16") + 0.3); T.descarga = r2(T.q4 + 0.05); T.firma = r2(T.q4 + 0.95); T.foto = r2(T.q4 + 1.45); T.tito4 = r2(T.q4 + 0.4);
T.q4i = r2(T.q4 + 1.75); T.entregado = r2(T.q4i + 0.2); T.rotQ4 = r2(T.q4i + 0.3);
// Q5 · el mostrador: Tito "Gustavo, ¿no se te pierde otra arena?" / "Ya no. Mandame la ubicación." · Q5i el panel del día
T.q5 = r2(T.q4i + 1.3); T.t17 = r2(T.q5 + 0.12); T.g18 = r2(fin("t17") + 0.1);
T.q5i = r2(fin("g18") + 0.03); T.rotQ5 = r2(T.q5i + 0.3);
// C · Gustavo a cámara: "Comentá REPARTO…"
T.c = r2(T.q5i + 1.35); T.g19 = r2(T.c + 0.04);
const iCom = PAL.g19.findIndex((w) => /REPARTO/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.g19 + Math.max(0.2, (PAL.g19[iCom >= 0 ? iCom : 1].start ?? 0.2) + 0.02));
const DUR = Math.ceil((Math.ceil((T.g19 + LEN.g19) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 2.05));   // la línea final ≥ 2 s

