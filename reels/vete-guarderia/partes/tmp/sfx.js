// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico, libre (el techo es la meta medida) }]
// Techo por efecto: cada SFX (y la música) queda como mucho en TECHO LUFS (momentánea máxima del tramo que suena); las
// voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -31;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(Math.max(0, t)), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.75), r2(t + LEN[f] + 0.95)]); };
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const ding = (t, techo = -35) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -33) => s("sfx/click-soft.mp3", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t - 0.06, 0, { techo });
const vibra = (t, techo = -36, dur = 0.5) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.1 });
const noti = (t, techo = -37) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.45, fin: 0.15 });
const campanita = (t, techo = -35) => s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 });
const ambiente = (a, b, techo = -52) => s("sfx/zumbido-lazo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.05, fin: 0.08, techo, lp: 900 });
const ladrido = (t, f = "ladrido-golden_fs146343_1", techo = -40) => s(`sfx/${f}.wav`, t, 0, { techo, pico: -14, dur: 0.4, fin: 0.1, lp: 3000 });
// el aullido a coro (BigSoundBank "Dog singing" #2450 y #2451, CC0) y los fuegos lejanos ("Fireworks far Away" #1050, CC0)
const aullido = (t, techo = -33) => { s("sfx/bsb-aullido-1.wav", t, 0, { techo, dur: 1.4, fin: 0.35 }); s("sfx/bsb-aullido-2.wav", t + 0.18, 0, { techo: techo - 3, dur: 1.3, fin: 0.35, vel: 0.85 }); };
const fuegos = (t, dur, techo = -36) => s("sfx/bsb-fuegos-lejos.wav", t, 0, { techo, dur, fi: 0.05, fin: 0.3, lp: 5000 });
// ---- parte 1 ----
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.p5g + 0.02), fin: 0.03, techo: -30, duck: [[r2(T.b7 - 0.7), r2(T.b7 + 0.2), 0.7], [r2(T.g9 + LEN.g9 - 0.3), r2(T.p5g), 0.8]] });
ambiente(0, P1);
// P1 · la campanita de la puerta (Walter recién entró), un ladrido lejano desde los caniles, la bolsa que se acomoda
campanita(0.0, -37); pop(0.08, -42); s("sfx/k-cloth_1.wav", 0.12, 0, { techo: -42, dur: 0.4, fin: 0.1 });
voz("w1", T.w1, -1);
ladrido(T.w1 + LEN.w1 * 0.55, "ladrido-golden_fs146343_2", -45);
voz("b2", T.b2, -1);
voz("w3", T.w3, -1);
// P2 · el cuaderno (la hoja), "Ese está vacío.", el travelling al canil, "Es de Coco." / "¿Y Coco?" / pausa / "Viene."
s("sfx/k-page-turn.wav", T.abre, 0, { techo: -36 }); whoosh(T.p2i, -46);
whoosh(T.p2v + 0.3, -44);
voz("w4", T.w4, -1);
voz("b5", T.b5, -1);
voz("w6", T.w6, -1);
voz("b7", T.b7, -1);
s("sfx/puerta-abre.wav", T.vase + 0.2, 0, { techo: -40, dur: 0.6, fin: 0.15 }); campanita(T.vase + 0.25, -38);
// P3 · el teléfono suena, "Lleno.", el chat, el contador
s("sfx/bsb-ring.wav", T.ring, 0, { techo: -36, dur: 0.45, fin: 0.1 }); pop(T.lleno1, -40);
T.cont.forEach((t, i) => tic(t + 0.02, -40, i));
whoosh(T.p3i, -44); noti(T.msg3, -39); s("sfx/whoosh-short.mp3", T.lleno2, 0, { techo: -41, vel: 1.3 });
// P4 · la foto, el audio, el rótulo de la plata
whoosh(T.p4i, -44); noti(T.audio1 - 0.05, -37);
voz("g8", T.g8, -1, { hp: 250, lp: 4000 });
whoosh(T.p4c, -46); tic(T.rot, -38, 1); pop(T.rot, -40); tic(T.rot + 0.3, -38, 2);
// P5 · otro audio; la tiza; "Reservado."; 00:00: fuegos, aullido a coro, stinger
noti(T.p5 + 0.02, -37);
voz("g9", T.g9, -1, { hp: 250, lp: 4000 });
s("sfx/k-cloth_2.wav", T.borra, 0, { techo: -40, dur: 0.4, fin: 0.1 });
s("sfx/tiza.wav", T.escribe, 0, { techo: -35, dur: 0.85, fin: 0.15 });
voz("b10", T.b10, -1);
fuegos(T.fuegos, r2(P1 - T.fuegos + 0.1), -35);
aullido(T.aulla, -33);
s("sfx/stinger.wav", P1 - 0.55, 0, { techo: -38, dur: 0.6, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -44 });
s("voice/narrador.wav", P1 + 0.05, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.05 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.3, fin: 0.3, techo: -38, sinDuck: true });
for (const d of [0.12, 0.38, 0.62, 1.15]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ---- (la música más presente desde Q2)
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.9, fin: 0.5, techo: -30, duck: [[P2, T.q2, 0.3]] });
ambiente(P2, T.c);
// Q1 · la campanita (de día), "guardame a Coco", "Te mando el link.", el link: fechas, la ficha, Pagar, Reservado ✓
campanita(P2 + 0.02, -38);
voz("g12", T.g12, -1);
voz("b13", T.b13, -1);
whoosh(T.q1i, -46); noti(T.q1i + 0.05, -42); toque(T.elige, -37); toque(T.elige + 0.25, -38); pop(T.ficha, -41); toque(T.pagar, -36); ding(T.reservado1, -36);
// Q2 · el recordatorio, "No vamos", liberado; el de Walter: Reservar, Reservado ✓
whoosh(T.q2, -44); noti(T.q2 + 0.08, -38); toque(T.novamos, -36); pop(T.liberado, -40);
whoosh(T.q2w, -44); vibra(T.q2w + 0.05, -40, 0.3); toque(T.reservar, -36); ding(T.reservado2, -36);
// Q3 · la campanita, "Bruno, ¿me lo cuidás?" (el mismo audio), "Nueve. Ya las reservaste.", el check-in, la reja
campanita(T.q3 + 0.02, -37); s("sfx/k-cloth_1.wav", T.q3 + 0.12, 0, { techo: -42, dur: 0.4, fin: 0.1 });
voz("w1", T.w1b, -1);
voz("b14", T.b14, -1);
whoosh(T.q3i, -46); toque(T.ingreso, -36); ding(T.ingreso + 0.05, -38);
// Q4 · "¿Y Coco?" / "Avisó.", el panel: el 9 que pasa a 0
s("sfx/bsb-bolsa-piso.wav", T.q4 + 0.05, 0, { techo: -42, dur: 0.5, fin: 0.15 });
voz("i15", T.i15, -1);
voz("b16", T.b16, -1);
whoosh(T.q4t, -46); for (let i = 0; i < 4; i++) tic(T.q4t + 0.12 + i * 0.1, -41, i); ding(T.cero, -35);
// Q5 · 00:00: fuegos, el audio (el mismo), "Nueva reserva", "Reservado.", el aullido a coro
fuegos(T.q5, r2(T.c - T.q5 + 0.2), -36);
noti(T.q5 + 0.05, -38);
voz("g9", T.g9b, -1, { hp: 250, lp: 4000 });
ding(T.nueva, -35);
voz("b17", T.b17, -1);
aullido(T.aulla2, -33);
// C · Inés a cámara: la tarjeta y la línea chica
whoosh(T.c, -44);
voz("i18", T.i18, -1);
pop(T.palabraR + 0.02, -38);
pop(T.cierre + 0.05, -42);
