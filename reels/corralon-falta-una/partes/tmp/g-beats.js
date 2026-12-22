// Genera todo corralon-falta-una desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca la segunda mitad de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (CORRALONES del cuadro 0, los chips, el cartel "Una tienda online más
//     tarde…", "Comentá CAJAS" y la línea chica final); las burbujas y los rótulos son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): guion.txt
const VOCES = ["m1", "g2", "m3", "g4", "m5", "g6", "p7", "t8", "m9", "p11", "m12", "p13", "g14", "m15", "g16", "m17", "g18", "p19", "m20", "g21"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { g21: JSON.parse(fs.readFileSync("assets/voice/palabras-g21.json", "utf8")) };
const MAS = 1.15;   // "más tarde…" del cartel entra cuando el narrador dice "más"
const T = {};
const ALIAS = { t8b: "t8" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca la segunda mitad de las líneas en dos tiempos (los huecos de partes/procesar.sh)
const CORTE = { t8: 1.78, m12: 1.32, g14: 0.88 };
// ---- parte 1 · viernes 16:00, el living nuevo de Mónica ----
// P1 · cuadro 0: el piso con UN hueco, Pepe en el balde, Mónica en altavoz: "Gustavo, me falta una." · P1g "¿Una caja?" ·
// P1m "Una baldosa." · P1z cenital del hueco con el rótulo de la cuenta · P1c el cartón: "12 CAJAS · JUSTO"
T.m1 = 0.12; T.p1g = r2(fin("m1") + 0.05); T.g2 = r2(T.p1g + 0.06); T.p1m = r2(fin("g2") + 0.05); T.m3 = r2(T.p1m + 0.08);
T.p1z = r2(fin("m3") + 0.06); T.rot1 = r2(T.p1z + 0.06); T.p1c = r2(T.p1z + 1.35); T.vuelta = r2(T.p1c + 0.06); T.raya1 = r2(T.p1c + 0.4); T.raya2 = r2(T.p1c + 0.58);
// P2 · al otro día: Pepe apoya la baldosa (clac) · P2z cenital: es de otro tono · P2g "Es la misma." · P2r la pausa a ras del
// piso · P2m "Es prima." · P2e las dos etiquetas (voz de Gustavo) · P2q su cara en "no queda"
T.p2 = r2(T.p1c + 0.9); T.clac = r2(T.p2 + 0.6); T.p2z = r2(T.clac + 0.18); T.p2g = r2(T.p2z + 0.92); T.g4 = r2(T.p2g + 0.06);
T.p2r = r2(fin("g4") + 0.03); T.p2m = r2(T.p2r + 0.62); T.m5 = r2(T.p2m + 0.08); T.p2e = r2(fin("m5") + 0.16); T.g6 = r2(T.p2e + 0.06); T.p2q = r2(T.g6 + 0.88);
// P3 · remate: "¿Y si me paro acá?" · P3b las botas tapan la baldosa · P3k los tres
T.p3 = r2(fin("g6") + 0.1); T.p7 = r2(T.p3 + 0.12); T.p3b = r2(fin("p7") + 0.06); T.pisa1 = r2(T.p3b + 0.16); T.pisa2 = r2(T.p3b + 0.36); T.p3k = r2(T.p3b + 0.78);
// P4 · tres meses después: Tito "Quedó divino el piso. ¿Y Pepe?" · P4p la pausa: Pepe saluda · P4m "No lo muevas." · P4b el
// pie que se levanta · P4q Pepe entero
T.p4 = r2(T.p3k + 0.62); T.t8 = r2(T.p4 + 0.2); T.p4p = r2(fin("t8") + 0.02); T.m9 = r2(T.p4p + 0.6); T.p4m = r2(T.m9 - 0.08);
T.p4b = r2(fin("m9") + 0.05); T.rot4 = r2(T.p4b + 0.12); T.sube = r2(T.p4b + 0.14); T.baja = r2(T.p4b + 0.72); T.p4q = r2(T.p4b + 0.95);
const P1 = r2(T.rot4 + 1.7);
T.sting = r2(P1 - 0.12);
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.1));
// ---- parte 2 · la solución ----
// Q1 · sábado 9:00, el living en contrapiso: "Cuatro por cuatro." · Q1i la calculadora: 16 m², +10 %, 11 → 12 → 13 cajas · Q1m
// "¿Trece cajas? A mí me daban doce." · Q1p "Te faltan los cortes." (la cinta se enrolla) · Q1j la partida y la compra
T.q1 = P2; T.p11 = r2(P2 + 0.16); T.q1i = r2(fin("p11") + 0.06); T.tec1 = r2(T.q1i + 0.16); T.tec2 = r2(T.q1i + 0.32); T.cortes = r2(T.q1i + 0.55); T.caj11 = r2(T.q1i + 0.8); T.caj12 = r2(T.q1i + 0.98); T.caj13 = r2(T.q1i + 1.16);
T.m12 = r2(T.q1i + 1.5); T.q1m = r2(T.m12 - 0.02); T.q1p = r2(fin("m12") + 0.04); T.p13 = r2(T.q1p + 0.08); T.enrolla = r2(T.q1p + 0.15);
T.q1j = r2(fin("p13") + 0.06); T.rotQ1 = r2(T.q1j + 0.15); T.compra = r2(T.q1j + 1.15); T.reserva = r2(T.compra + 0.15);
// Q2 · el mostrador: la pila de 13: "Trece. Todas hermanas." · Q2t la tablet: quedan 21 → 8
T.q2 = r2(T.q1j + 2.15); T.pedido = r2(T.q2 + 0.05); T.g14 = r2(T.q2 + 0.25); T.palmea = r2(T.g14 + 0.02); T.q2t = r2(fin("g14") + 0.05); T.baja8 = r2(T.q2t + 0.42);
// Q3 · viernes 16:00, el plano del cuadro 0: la última baldosa (clac): "Gustavo, me sobraron tres." · "¿Tres cajas?" · "Tres
// baldosas." · "Guardalas de repuesto."
T.q3 = r2(T.q2t + 0.95); T.clac2 = r2(T.q3 + 0.3); T.maza = r2(T.q3 + 0.55); T.m15 = r2(T.q3 + 0.5); T.q3g = r2(fin("m15") + 0.04); T.g16 = r2(T.q3g + 0.06);
T.q3m = r2(fin("g16") + 0.05); T.m17 = r2(T.q3m + 0.06); T.q3h = r2(fin("m17") + 0.03); T.g18 = r2(T.q3h + 0.06);
// Q4 · tres meses después, el encuadre de P4 sin nadie en el centro (el mismo audio de Tito) · Q4p "Sentado." · Q4m "Ahora voy
// por la cocina." · Q4i el piso de la cocina
T.q4 = r2(fin("g18") + 0.08); T.t8b = r2(T.q4 + 0.2); T.q4p = r2(fin("t8b") + 0.34); T.p19 = r2(T.q4p + 0.08); T.q4m = r2(fin("p19") + 0.05); T.m20 = r2(T.q4m + 0.06);
T.q4i = r2(fin("m20") + 0.04); T.rotQ4 = r2(T.q4i + 0.1); T.compra2 = r2(T.q4i + 0.62); T.reserva2 = r2(T.compra2 + 0.13);
// C · Gustavo a cámara: "Comentá CAJAS…"
T.c = r2(T.q4i + 1.55); T.g21 = r2(T.c + 0.04);
T.palabra = r2(T.g21 + PAL.g21.find((w) => /cajas/i.test(w.text)).start);
const DUR = Math.ceil((Math.ceil((T.g21 + LEN.g21 + 0.05) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 2.1);   // la línea final ≥ 2 s
