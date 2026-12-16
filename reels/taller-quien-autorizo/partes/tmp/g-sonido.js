// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto ANTES de la ganancia final (~+7 dB): en el final, ningún efecto ni la cama pasan -31 LUFS.
const TECHO = -38;
const esCama = (f) => f.startsWith("bgm/") || /calle|murmullo/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.4)]); };
const vibra = (t, d = 0.5, techo = -40) => s("sfx/vibra.wav", t, 0, { techo, dur: d, fin: 0.08 });
const noti = (t, techo = -38) => { vibra(t - 0.2, 0.45, techo - 2); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const tono = (t, techo = -42) => s("sfx/k-tono.wav", t, 0, { techo, lp: 3400 });   // el tono de la llamada saliente (Kenney, CC0)
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
// ---- parte 1 ----
calle(0, T.p1v, -47); calle(T.p1n, P1 + 0.02, -47);
s("sfx/bsb-neumatica.wav", 0.9, 0, { desde: 0.1, dur: 0.6, fi: 0.05, fin: 0.25, techo: -49, lp: 2200 });   // la neumática de fondo
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p1v + 0.02), fin: 0.12, techo: -38 });
s("sfx/k-metal-click.wav", 0.02, 0, { techo: -46 });   // la linterna
voz("m1", T.m1);
s("sfx/glitch-1.mp3", T.pas + 0.05, 0, { desde: 0.2, techo: -46, dur: 0.2, fin: 0.06 });   // la etiqueta de la pastilla
// P1v · el celular boca abajo: el tono de la llamada de Óscar y la vibración en la mesa (de a saltitos)
whoosh(T.p1v - 0.04, -46);
tono(T.p1v + 0.02, -44); tono(T.p1v + 0.66, -45);
vibra(T.vib, 0.42, -38); vibra(T.vib + 0.6, 0.42, -38);
voz("o2", T.o2); voz("m3", T.m3);
// FL · el recuerdo: whoosh de entrada y de salida; la música se apaga
s("sfx/whoosh.mp3", T.fl - 0.12, 0, { techo: -42 });
s("bgm/pizzicato.wav", T.fl, 0, { desde: 2.0, dur: r2(T.p1e - T.fl), fi: 0.1, fin: 0.2, techo: -44, lp: 1200 });
s("sfx/papel.wav", T.w4 - 0.15, 0, { dur: 0.35, fin: 0.1, techo: -44 });   // la boleta
voz("w4", T.w4);
s("sfx/whoosh.mp3", T.p1e - 0.1, 0, { techo: -44 });
voz("o5", T.o5);
// P2 · el montaje: la música vuelve, el reloj tictaquea rápido, Graciela, la camioneta de Daniel que pasa, el rótulo
s("bgm/pizzicato.wav", T.p2 - 0.02, 0, { desde: 1.0, dur: r2(T.p3p - T.p2 + 0.02), fi: 0.1, fin: 0.03, techo: -40 });   // se corta seca en la pausa
whoosh(T.p2 - 0.04, -47);
for (let t = T.p2 + 0.05; t < T.p2g - 0.05; t += 0.12) tic(t, -46);
for (let t = T.p2r + 0.05; t < T.rot1 + 0.9; t += 0.12) tic(t, -46);
whoosh(T.p2g - 0.04, -47); pop(T.gr - 0.02, -44);
s("sfx/paso-1.wav", T.p2g + 0.2, 0, { techo: -46 });
voz("m6", T.m6);
whoosh(T.p2r - 0.04, -47);
s("sfx/auto-pasa.wav", T.p2r + 0.1, 0, { dur: 1.2, fi: 0.1, fin: 0.4, techo: -46, lp: 1800 });   // la camioneta de Daniel pasa de largo
s("sfx/glitch-1.mp3", T.rot1 + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 });
// P3 · 18:10: Walter entra (pasos), el diálogo, la pausa en seco, el remate; Óscar marca, el celular de Walter vibra, corta
pasos(T.p3 + 0.05, T.w7 + 0.5, -45, 0.32);
voz("w7", T.w7); voz("o8", T.o8); voz("w9", T.w9);
voz("w10", T.w10, 0.5);   // el remate: +1,5 dB
s("bgm/pizzicato.wav", T.p3l + 0.05, 0, { desde: 5.0, dur: r2(P1 - T.p3l - 0.05), fi: 0.15, fin: 0.1, techo: -42 });
s("sfx/click-soft.mp3", T.p3l + 0.12, 0, { techo: -46 }); s("sfx/click-soft.mp3", T.p3l + 0.26, 0, { techo: -47 });   // marca
vibra(T.vibW, 0.5, -39);
whoosh(T.p3i - 0.04, -47); vibra(T.p3i + 0.05, 0.4, -40);
voz("w11", T.w11);
toque(T.corta, -39);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.28, 1.12, 1.3]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.05), fi: 0.4, fin: 0.1, techo: -38 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
calle(P2, T.q3, -50); calle(T.q3t, DUR, -50);
// Q1 · la misma línea, "Sacale foto…", el flash, la orden en la tablet, [Enviar a Walter]
s("sfx/k-metal-click.wav", P2 + 0.02, 0, { techo: -46 });
voz("m1", T.m1b);
s("sfx/glitch-1.mp3", T.pasb + 0.05, 0, { desde: 0.2, techo: -46, dur: 0.2, fin: 0.06 });
voz("o13", T.o13);
whoosh(T.q1f - 0.04, -47); s("sfx/bsb-foto.wav", T.foto - 0.04, 0, { techo: -38 });
whoosh(T.q1t - 0.04, -46); pop(T.cargaFoto, -45); pop(T.rotQ1, -46);
toque(T.envia - 0.02, -40); ding(T.enviado, -41);
// Q2 · 10:00: Graciela, "Pasá, Graciela.", su auto sube al elevador
whoosh(T.q2 - 0.04, -46); pop(T.grb - 0.02, -44);
voz("m14", T.m14);
s("sfx/elevador.wav", T.q2e - 0.05, 0, { desde: 1.0, dur: 1.3, fi: 0.1, fin: 0.3, techo: -44, lp: 2000 });
pop(T.q2e + 0.15, -46);
// Q3 · 10:42: la reunión (murmullo), la notificación, [Aprobar], "Aprobado." en voz baja; la tablet del taller hace ding
s("sfx/bsb-murmullo.wav", T.q3 - 0.05, 0, { desde: 3.0, dur: r2(T.q3t - T.q3 + 0.1), fi: 0.15, fin: 0.15, techo: -46, lp: 3000 });
noti(T.notiW, -40);
whoosh(T.q3i - 0.04, -47);
toque(T.aprueba - 0.02, -40); ding(T.aprobado, -41);
voz("w15", T.w15, 1.5);   // el susurro: +2,5 dB (sale más bajo)
whoosh(T.q3t - 0.04, -46); ding(T.dingT, -40);
s("sfx/k-plastico.wav", T.panel - 0.03, 0, { techo: -46 });
for (const d of [0.1, 0.25, 0.4]) tic(T.panel + d, -46);
ding(T.rotQ3 + 0.05, -42);
// Q4 · 18:10: "¿Y las pastillas?…", Óscar gira la tablet, el inserto, "¡Viste!…", "Y ahora queda con hora."
voz("w16", T.w16);
s("sfx/k-plastico.wav", T.q4o + 0.25, 0, { techo: -45 });
voz("o17", T.o17);
whoosh(T.q4i - 0.04, -48);
voz("w18", T.w18); voz("o19", T.o19);
s("sfx/k-cloth_1.wav", T.o19 + 0.2, 0, { techo: -46 });
// C · Óscar a cámara: pop en APROBADO, la línea chica
whoosh(T.c - 0.08, -44);
voz("o20", T.o20);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.m1, T.o2, T.m3, T.w4, T.o5, T.m6, T.w7, T.w7 + CORTE.w7, T.o8, T.w9, T.w10, T.w11, T.w11 + CORTE.w11, T.m1b, T.o13, T.m14, T.w16, T.w16 + CORTE.w16, T.o17, T.o17 + CORTE.o17, T.w18, T.w18 + CORTE.w18, T.o19]) pop(t - 0.04, -43);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.5])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.42);
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, HUECO_K, 0.12])];
}
if (process.env.DBG) { const [a, b] = process.env.DBG.split(",").map(Number); for (const x of S) { const e = x[1] + (x[3].dur ?? 1); if (x[1] < b && e > a) console.error(x[0], x[1], x[3].techo ?? "", x[3].dur ?? ""); } }
