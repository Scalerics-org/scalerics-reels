// Genera todo gym-que-me-toca desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca cada frase de las líneas en varios tiempos)
//   - compositions/*.html: la capa plana de arriba (GIMNASIOS del cuadro 0, los chips de hora, el cartel "Un sistema más
//     tarde…", "Comentá RUTINA" y la línea chica final); las burbujas, los rótulos, los contadores, la ficha, los celulares y
//     la tablet son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/gym-clase-suspendida (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): g1 Graciela "Mauro, ¿qué me toca hoy?" · m2 Mauro "Ya te digo. Busco tu ficha." ·
// n3 Nacho "Mauro, ¿me cambiás la rutina?" · m4 "Acá dice: cambiar en cuatro semanas." · n5 "¿Y cuántas van?" · m6 "…Treinta y
// cinco." · m7 "Graciela, la tuya no aparece. Hacé la de Nacho." · g8 "Esa la sé de memoria." · nar "Un sistema más tarde." ·
// m9 "Graciela, ¿qué te toca hoy?" · g10 "Piernas. Acá la tengo." · m11 "Nacho. Semana cuatro. Te toca cambio." · n12 "¿Ya?
// ¿Cuántas van?" · m13 "Cuatro." · g14 "Nacho, ¿y eso?" · n15 "Rutina nueva." · g16 "Esa no la sé." · m17 "Dale cuatro semanas." ·
// m18 "Comentá RUTINA y te mando cómo funciona para tu gimnasio."
const VOCES = ["g1", "m2", "n3", "m4", "n5", "m6", "m7", "g8", "m9", "g10", "m11", "n12", "m13", "g14", "n15", "g16", "m17", "m18"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = Object.fromEntries(VOCES.map((v) => [v, JSON.parse(fs.readFileSync(`assets/voice/palabras-${v}.json`, "utf8"))]));
const ini = (v, re) => { const w = PAL[v].find((w) => re.test(w.text ?? w.word ?? "")); if (!w) throw new Error(`no encuentro ${re} en ${v}`); return r2(w.start); };
// dónde arranca cada frase de las líneas en varios tiempos (del STT por palabra)
const CORTE = { m2: [ini("m2", /Busco/i)], m4: [ini("m4", /cambiar/i)], m7: [ini("m7", /Hac/i)], g10: [ini("g10", /Ac/i)], m11: [ini("m11", /Semana/i), ini("m11", /^Te/i)], n12: [ini("n12", /Cu/i)] };
const T = {};
const fin = (k) => r2(T[k] + LEN[k]);
// ---- parte 1 · lunes, 19:00, la sala llena ----
// P1 · cuadro 0: GIMNASIOS, Mauro agachado con el cronómetro junto a Nacho en plancha, Graciela le toca el hombro: "Mauro, ¿qué
// me toca hoy?" · Mauro se para: "Ya te digo. Busco tu ficha."
T.g1 = 0.3;
T.para = r2(fin("g1") + 0.02); T.m2 = r2(fin("g1") + 0.28);
// P2 · el montaje: P2a la caja de zapatos, los dedos pasan Gabriel, Gimena, Gonzalo, Gustavo · P2b la cola desde atrás del
// mostrador: las burbujas mudas, el contador 1 → 9 → 23, el reloj 19:00 → 19:35; al fondo Nacho se desploma; el rótulo rojo
T.p2 = r2(fin("m2") + 0.12);
T.fichas = [0.08, 0.36, 0.64, 0.92].map((d) => r2(T.p2 + d));
T.p2b = r2(T.p2 + 1.24);
T.cont = [0.12, 0.5, 0.88].map((d) => r2(T.p2b + d));
T.cae = r2(T.p2b + 0.95); T.rot2 = r2(T.p2b + 1.0);
T.p3 = r2(T.p2b + 2.1);
// P3 · 19:35, la esquina del mostrador: "Mauro, ¿me cambiás la rutina?" · saca la ficha · P3f la ficha de frente: "Acá dice:
// cambiar en cuatro semanas." · P3n Nacho: "¿Y cuántas van?" · P3d el dorso: el dedo cuenta las tildes (pausa ≥ 0,7) · P3m
// "…Treinta y cinco." · P3x Nacho quieto con los rótulos de la plata
T.n3 = r2(T.p3 + 0.22);
T.saca = r2(fin("n3") + 0.05); T.p3f = r2(T.saca + 0.3); T.m4 = r2(T.p3f + 0.08);
T.p3n = r2(fin("m4") + 0.1); T.n5 = r2(T.p3n + 0.1);
T.p3d = r2(fin("n5") + 0.08);
T.m6 = r2(Math.max(T.p3d + 1.05, fin("n5") + 0.75)); T.p3m = r2(T.m6 - 0.12);
T.p3x = r2(fin("m6") + 0.5);
T.rot = [r2(T.m6 + 0.55), r2(T.p3x + 0.06), r2(T.p3x + 1.0)];
T.p4 = r2(T.p3x + 2.05);
// P4 · la caja dada vuelta: "Graciela, la tuya no aparece. Hacé la de Nacho." / pausa / "Esa la sé de memoria." · P4s la
// sentadilla a la par (dos socios más los siguen); stinger
T.p4m = r2(T.p4 + 0.55); T.m7 = r2(T.p4 + 0.3);
T.p4g = r2(fin("m7") + 0.1); T.g8 = r2(fin("m7") + 0.5);
T.p4s = r2(fin("g8") + 0.12);
const P1 = r2(T.p4s + 1.15);
const P2 = r2(P1 + Math.max(1.7, LEN.nar + 0.1));
// ---- parte 2 · el mismo lunes, otra vez ----
// Q1 · el MISMO encuadre del cuadro 0: el cronómetro llega a 0:30 ✓, Nacho se levanta; entra Graciela mirando su celular;
// pregunta Mauro: "Graciela, ¿qué te toca hoy?" / "Piernas. Acá la tengo." · Q1i su celular: toca el primero → 1 de 5
T.q1 = P2; T.crono = r2(P2 + 0.55); T.levanta = r2(T.crono + 0.1); T.sube = r2(T.crono + 0.2);
T.m9 = r2(T.sube + 0.3); T.g10 = r2(fin("m9") + 0.2);
T.q1i = r2(T.g10 + CORTE.g10[0] - 0.12);
T.toca = r2(Math.max(fin("g10") + 0.2, T.q1i + 0.9)); T.ok1 = r2(T.toca + 0.12); T.rotQ1 = r2(fin("g10") + 0.3);
T.q2 = r2(T.ok1 + 0.75);
// Q2 · el mostrador: la tablet donde estaba la caja (la caja dice BANDAS) · Q2i el panel: "Nacho. Semana cuatro. Te toca
// cambio." · Q2n a dos con Nacho: "¿Ya? ¿Cuántas van?" · Q2m "Cuatro." · Q2e el editor: tres cambios, Guardar y enviar →
// Enviada a Nacho ✓ · 19:02 · Q2c el celular de Nacho: Rutina B
T.q2i = r2(T.q2 + 0.6); T.m11 = r2(T.q2i + 0.12);
T.q2n = r2(T.m11 + CORTE.m11[1] - 0.1);
T.n12 = r2(fin("m11") + 0.2);
T.q2m = r2(fin("n12") + 0.08); T.m13 = r2(fin("n12") + 0.22);
T.q2e = r2(fin("m13") + 0.3);
T.ed = [0.5, 0.95, 1.35].map((d) => r2(T.q2e + d)); T.guarda = r2(T.q2e + 1.8); T.enviada = r2(T.guarda + 0.12);
T.q2c = r2(T.enviada + 0.75);
T.q3 = r2(T.q2c + 1.15);
// Q3 · 19:35, el panel del turno: "¿Qué me toca?: 0", 23 de 23, vencidas 0 · Q3s Mauro le acomoda la sentadilla a Graciela
T.q3s = r2(T.q3 + 1.55);
T.q4 = r2(T.q3s + 1.35);
// Q4 · Nacho balancea la pesa rusa; Graciela arranca a copiarlo y se frena: "Nacho, ¿y eso?" / "Rutina nueva." / "Esa no la
// sé." / Mauro pasa por detrás: "Dale cuatro semanas." · Q4c el celular de Graciela: 3 de 5 ✓
T.g14 = r2(T.q4 + 0.6);
T.q4n = r2(fin("g14") + 0.06); T.n15 = r2(fin("g14") + 0.2);
T.q4g = r2(fin("n15") + 0.1); T.g16 = r2(fin("n15") + 0.3);
T.m17 = r2(fin("g16") + 0.3);
T.q4c = r2(fin("m17") + 0.25); T.ok3 = r2(T.q4c + 0.3);
T.c = r2(T.q4c + 0.85);
// C · Mauro a cámara, apoyado en el mostrador con la tablet: "Comentá RUTINA y te mando cómo funciona para tu gimnasio."
T.m18 = r2(T.c - 0.12);
const iPal = PAL.m18.findIndex((w) => /rutina/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(Math.max(T.c + 0.03, T.m18 + Math.max(0.05, (PAL.m18[iPal >= 0 ? iPal : 1].start ?? 0.4) - 0.3)));
const DUR = Math.ceil((Math.ceil((fin("m18") + 0.3) * 30) / 30) * 1e4) / 1e4;
T.chica = r2(DUR - 1.5);

// ---------- envolventes de las voces a 30 cuadros por segundo (para mover la boca) ----------
