// Genera todo gym-prueba desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca cada etapa de las líneas en varios tiempos)
//   - compositions/*.html: la capa plana de arriba (GIMNASIOS del cuadro 0, los chips de fecha, los chips de la pantalla
//     partida, el cartel "Dos semanas antes, enfrente…", "Comentá PRUEBA" y la línea chica final); las burbujas y los
//     rótulos son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/gym-baja (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): m1 Mauro "Flor… ¿o Flavia?" · g2 gomero "Gomería, buenas." · m3 "Perdón." ·
// f4 Flor "¡Me mató! Me encantó." (P2 y Q1) · m5 "¿Esa no es Flor?" · g6 Graciela "Se anotó enfrente. Le escribieron al
// otro día." · m7 "Pero la clase se la di yo." · g8 "Y la botella." · nar "Dos semanas antes, enfrente." · f10 "Ah, mirá. Se
// acordaron." · v11 Vera "¿Pilar? Soy Vera, del estudio." · v12 "Linda botella." · f13 "Me la regaló el de enfrente." ·
// v14 "Comentá PRUEBA y te mando cómo funciona para tu gimnasio." · m15 "Prueba."
const VOCES = ["m1", "g2", "m3", "f4", "m5", "g6", "m7", "g8", "f10", "v11", "v12", "f13", "v14", "m15"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { v14: JSON.parse(fs.readFileSync("assets/voice/palabras-v14.json", "utf8")) };
const T = {};
const ALIAS = { f4b: "f4" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca cada etapa de las líneas en varios tiempos (silencedetect -38 dB sobre assets/voice, ver NOTAS)
const CORTE = { m1: [0.99], f4: [1.09], g6: [1.36], f10: [0.92], v11: [0.71] };
// ---- parte 1 · Estudio Mauro, viernes 30 de enero ----
// P1 · cuadro 0: Mauro detrás del mostrador, la planilla en la mano y el celular en la oreja: "Flor… ¿o Flavia?" · P1i el
// renglón de la planilla (la aureola) · P1b "Gomería, buenas." (burbuja desde el celular) · "Perdón." y cuelga
T.m1 = 0.25;
T.p1i = r2(T.m1 + CORTE.m1[0] - 0.12);
T.p1b = r2(fin("m1") + 0.18); T.g2 = r2(T.p1b + 0.12);
T.m3 = r2(fin("g2") + 0.3); T.cuelga = r2(fin("m3") + 0.05);
// P2 · flashback, martes 13: Flor firma con la birome del piolín, Mauro le da la botella: "¡Me mató! Me encantó." · P2i la
// botella mojada sobre el renglón (la aureola)
T.p2 = r2(fin("m3") + 0.22); T.da = r2(T.p2 + 0.55); T.f4 = r2(T.p2 + 0.3);
T.p2i = r2(T.f4 + CORTE.f4[0] + 0.15); T.apoya = r2(T.p2i + 0.22); T.levanta = r2(T.p2i + 0.8);
// P3 · viernes 30: la planilla entera, sin voz; los dos SOCIO ✓ en un círculo y los tres rótulos rojos
T.p3 = r2(Math.max(fin("f4") + 0.05, T.p2i + 1.05));
T.rot3a = r2(T.p3 + 0.15); T.circ = r2(T.p3 + 0.45); T.rot3b = r2(T.p3 + 0.85); T.rot3c = r2(T.p3 + 1.55);
// P4 · la vereda: Mauro y Graciela en la puerta, de espaldas; enfrente la vidriera de Vera: "¿Esa no es Flor?" / "Se anotó
// enfrente. Le escribieron al otro día." · P4b el contraplano: "Pero la clase se la di yo." / pausa / "Y la botella." · P4c la
// vidriera: Flor toma de la botella ESTUDIO MAURO
T.p4 = r2(T.p3 + 2.65); T.m5 = r2(T.p4 + 0.4);
T.g6 = r2(fin("m5") + 0.15);
T.p4b = r2(fin("g6") + 0.08); T.m7 = r2(T.p4b + 0.12);
T.g8 = r2(fin("m7") + 0.65);
T.p4c = r2(fin("g8") + 0.1); T.toma = r2(T.p4c + 0.12);
const P1 = r2(T.p4c + 0.95);
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.3));
// ---- parte 2 · Estudio Vera, del 14 al 30 de enero ----
// Q1 · miércoles 14: Flor en el mostrador de Vera, con la botella; el mismo audio · Q1i la tablet: la ficha de la prueba
T.q1 = P2; T.f4b = r2(P2 + 0.3);
T.q1i = r2(T.f4b + CORTE.f4[0] + 0.25); T.rotQ1 = r2(T.q1i + 0.12); T.guarda = r2(T.q1i + 0.95);
// Q2 · jueves 15: pantalla partida (lo de Mauro, nada / Flor en la oficina, vibra) · Q2f Flor entera con la notificación:
// "Ah, mirá. Se acordaron." · Q2c el chat: toca "Sí, guardame" → "Reservado ✓"
T.q2 = r2(T.q1i + 1.5); T.vibra = r2(T.q2 + 0.45); T.rotQ2n = r2(T.q2 + 0.2);
T.q2f = r2(T.q2 + 1.2); T.noti = r2(T.q2f + 0.05); T.f10 = r2(T.q2f + 0.25);
T.q2c = r2(fin("f10") + 0.08); T.rotQ2 = r2(T.q2c + 0.1); T.toca = r2(T.q2c + 0.75); T.reserva = r2(T.toca + 0.15);
// Q3 · viernes 16: el celular de Vera, "Pruebas de esta semana" (toca Llamar) · Q3v Vera con el celular en la oreja: "¿Pilar?
// Soy Vera, del estudio." · la burbuja muda de Pilar · la fila pasa a "Se anotó ✓"
T.q3 = r2(T.reserva + 0.85); T.rotQ3 = r2(T.q3 + 0.12); T.llamar = r2(T.q3 + 1.0);
T.q3v = r2(T.q3 + 1.3); T.v11 = r2(T.q3v + 0.15);
T.pilar = r2(fin("v11") + 0.08); T.anoto = r2(T.pilar + 0.4);
// Q4 · fin de enero: pantalla partida, la planilla (12 → 2) / el panel de Vera (12 → 8 ✓)
T.q4 = r2(T.anoto + 0.75); T.cuenta = r2(T.q4 + 0.25); T.filas = [0.2, 0.45, 0.7, 0.95, 1.2].map((d) => r2(T.q4 + d)); T.rotQ4 = r2(T.q4 + 1.35);
// Q5 · el contraplano de P4: Flor junto a la vidriera con la botella; Vera pasa: "Linda botella." / "Me la regaló el de
// enfrente." · Vera saluda a Mauro, del otro lado; Mauro devuelve el saludo a medias
T.q5 = r2(T.q4 + 2.75); T.v12 = r2(T.q5 + 0.3);
T.f13 = r2(fin("v12") + 0.15); T.saluda = r2(fin("f13") + 0.12); T.q5m = r2(T.saluda + 0.55);
// C · Vera a cámara: "Comentá PRUEBA…" · C2 Mauro escribe "PRUEBA" en la caja de comentario: "Prueba."
T.c = r2(T.q5m + 0.85); T.v14 = r2(T.c + 0.12);
const iPal = PAL.v14.findIndex((w) => /PRUEBA/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.v14 + Math.max(0.15, (PAL.v14[iPal >= 0 ? iPal : 1].start ?? 0.4) - 0.08));
T.c2 = r2(fin("v14") + 0.12); T.tipea = r2(T.c2 + 0.1); T.envia = r2(T.c2 + 0.62); T.m15 = r2(T.c2 + 0.6);
const DUR = Math.ceil((Math.ceil((fin("m15") + 0.45) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(T.c2 + 0.05);

