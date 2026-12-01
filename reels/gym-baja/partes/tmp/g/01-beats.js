// Genera todo gym-baja desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca cada etapa de las líneas en varios tiempos)
//   - compositions/*.html: la capa plana de arriba (GIMNASIOS del cuadro 0, los chips de fecha, el cartel "Un aviso a tiempo
//     más tarde…", "Comentá SOCIOS" y la línea chica final); las burbujas y los rótulos son 3D pegados a la cámara
//     (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/corralon-presupuesto (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): n1 Nacho "Mauro, vengo a darme de baja." (P1 y Q5) · m2 Mauro "¿Baja? ¿Vos?
// ¡Si venís siempre!" (P1 y Q5) · n3 "No vengo desde marzo." · m4 "¿Y seguiste pagando?" · n5 "Iba a arrancar el lunes."
// (P3 y Q2) · n6 "Mirá. La banana no faltó nunca." · nar "Un aviso a tiempo más tarde." · n8 "Dale. El martes." · n9 "De la
// tarde. Me paso a la de las siete." · m10 "Comentá SOCIOS y te mando cómo funciona para tu gimnasio."
const VOCES = ["n1", "m2", "n3", "m4", "n5", "n6", "n8", "n9", "m10"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { m10: JSON.parse(fs.readFileSync("assets/voice/palabras-m10.json", "utf8")) };
const T = {};
const ALIAS = { n1b: "n1", m2b: "m2", n5b: "n5" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca cada etapa de las líneas en varios tiempos (medido con silencedetect sobre assets/voice, ver NOTAS)
const CORTE = { m2: [0.8, 1.4], n6: [0.66], n8: [0.63], n9: [0.88] };
// ---- parte 1 ----
// P1 · cuadro 0, lunes 18:50: Nacho ya apoyado en el mostrador, Mauro pasa con la toalla al cuello y la botella: "Mauro,
// vengo a darme de baja." · P1m Mauro frena y se ríe: "¿Baja? ¿Vos? ¡Si venís siempre!" · P1n los dos y el 12 con candado
// entre ambos: "No vengo desde marzo."
T.n1 = 0.12;
T.p1m = r2(fin("n1") + 0.02); T.m2 = r2(T.p1m + 0.08);
T.p1n = r2(fin("m2") + 0.04); T.n3 = r2(T.p1n + 0.1);
// P2 · el montaje sin voz: marzo, abril, mayo, junio. El 12 cerrado con su candado; los de al lado se abren. Desde abril,
// abajo, la notificación de la cuota
T.p2 = r2(fin("n3") + 0.12);
T.mes = [0, 0.56, 1.12, 1.68].map((d) => r2(T.p2 + d)); T.rot3 = r2(T.mes[3] + 0.1);
// P3 · de vuelta al mostrador: "¿Y seguiste pagando?" / pausa de 0,6 s / "Iba a arrancar el lunes."
T.p3 = r2(T.p2 + 2.36); T.m4 = r2(T.p3 + 0.08);
T.p3n = r2(fin("m4") + 0.06); T.n5 = r2(fin("m4") + 0.66);
// la pausa: Mauro anota "Nacho" en la planilla BAJAS · JUNIO (su punto de vista); rótulos
T.pp = r2(fin("n5") + 0.22); T.rotB = r2(T.pp + 0.12); T.rotA = r2(T.pp + 0.62);
// P4 · el locker 12: Nacho lo abre (P4a) y levanta la banana negra (P4b): "Mirá. La banana no faltó nunca." · P4c Mauro mira
// la banana, mira la planilla
T.p4 = r2(T.pp + 1.4); T.abre = r2(T.p4 + 0.08);
T.p4b = r2(T.p4 + 0.72); T.n6 = r2(T.p4b + 0.04);
T.p4c = r2(fin("n6") + 0.04);
const P1 = r2(T.p4c + 0.55);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.08));
// ---- parte 2 ----
// Q1 · marzo: Mauro con el mate detrás del mostrador; vibra el celular · Q1c el aviso "Nacho · 10 días sin venir" con el
// mensaje listo; lo toca: "Enviado ✓"
T.q1 = P2; T.vibra = r2(P2 + 0.22);
T.q1c = r2(P2 + 0.8); T.rotQ1 = r2(T.q1c + 0.15); T.toca = r2(T.q1c + 1.3); T.enviado = r2(T.toca + 0.1); T.rotQ1b = r2(T.toca + 0.12);
// Q2 · el living de Nacho: le llega el mensaje; el mismo audio de P3, medio dormido · Q2b se incorpora: "Dale. El martes." ·
// Q2c el chat: lo escribe y lo manda
T.q2 = r2(T.q1c + 2.15); T.noti = r2(T.q2 + 0.18); T.n5b = r2(T.q2 + 0.62);
T.q2b = r2(fin("n5b") + 0.2); T.n8 = r2(T.q2b + 0.1);
T.q2c = r2(fin("n8") + 0.04); T.manda = r2(T.q2c + 0.42);
// Q3 · martes 19:00: Nacho pasa el celular por el QR · Q3c "Asistencia registrada ✓" · Q3l el locker 12: la banana negra
// al tacho y una amarilla al estante
T.q3 = r2(T.q2c + 0.95); T.bip = r2(T.q3 + 0.5);
T.q3c = r2(T.q3 + 0.75); T.rotQ3 = r2(T.q3c + 0.2);
T.q3l = r2(T.q3c + 1.15); T.tira = r2(T.q3l + 0.08); T.clonc = r2(T.q3l + 0.42); T.deja = r2(T.q3l + 0.7);
// Q4 · junio: el panel "Dejaron de venir" en la tablet: las filas entran de a una, "Volvieron" sube a 5
T.q4 = r2(T.q3l + 1.1); T.filasP = [0, 1, 2, 3, 4, 5].map((i) => r2(T.q4 + 0.15 + i * 0.17)); T.rotQ4 = r2(T.q4 + 0.3);
// Q5 · el cuadro 0 otra vez, con los mismos audios · Q5t la ficha de Nacho en la tablet · Q5n "De la tarde. Me paso a la de
// las siete." y el mordisco a la banana
T.q5 = r2(T.q4 + 2.4); T.n1b = r2(T.q5 + 0.12);
T.q5m = r2(fin("n1b") + 0.02); T.m2b = r2(T.q5m + 0.08);
T.q5t = r2(fin("m2b") + 0.04);
T.q5n = r2(T.q5t + 0.8); T.n9 = r2(T.q5n + 0.08);
T.muerde = r2(fin("n9") + 0.3);
// C · Mauro a cámara en la recepción, los lockers atrás (el 12 abierto y vacío): "Comentá SOCIOS…"
T.c = r2(T.muerde + 0.4); T.m10 = r2(T.c + 0.06);
const iCom = PAL.m10.findIndex((w) => /SOCIOS/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.m10 + Math.max(0.2, (PAL.m10[iCom >= 0 ? iCom : 1].start ?? 0.4) - 0.1));
const DUR = Math.ceil((Math.ceil((T.m10 + LEN.m10 + 0.14) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.9));

