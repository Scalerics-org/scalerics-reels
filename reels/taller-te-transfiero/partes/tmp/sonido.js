// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
const marcador = (t, d = 0.45, techo = -40) => s("sfx/bsb-marcador.wav", t, 0, { desde: 0.65, dur: d, fi: 0.03, fin: 0.08, techo });
// ---- parte 1 ----
calle(0, P1 + 0.02, -47);
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p3 + 0.02), fin: 0.1, techo: -38 });
voz("w1", T.w1); voz("o2", T.o2); voz("w3", T.w3);
s("sfx/papel.wav", T.o2 - 0.15, 0, { dur: 0.3, fin: 0.1, techo: -45 });                      // la orden de papel
// P1k · el tironcito: la llave tintinea, el piolín se tensa; la suelta
whoosh(T.p1k - 0.04, -46);
s("sfx/llaves.wav", T.agarra, 0, { dur: 0.35, fin: 0.1, techo: -40 });
s("sfx/k-cloth_1.wav", T.agarra + 0.18, 0, { techo: -42, vel: 1.2 });
s("sfx/llaves.wav", T.suelta - 0.02, 0, { desde: 0.2, dur: 0.4, fin: 0.12, techo: -40 });
voz("o4", T.o4);
// P2 · el auto se va: puerta, motor, bocinazo de saludo
s("sfx/puerta-auto.wav", T.p2a - 0.45, 0, { techo: -44, dur: 0.5, fin: 0.1 });
s("sfx/auto-pasa.wav", T.p2a, 0, { dur: 1.1, fi: 0.05, fin: 0.3, techo: -38 });
s("sfx/bocina.wav", T.bocina, 0, { techo: -39, lp: 3500 }); s("sfx/bocina.wav", T.bocina + 0.24, 0, { techo: -40, lp: 3500 });
// la pizarra: el marcador en cada renglón y en el total
for (const t of [T.wr0, T.wr1, T.wr2, T.wr3]) marcador(t, 0.42);
marcador(T.tot, 0.5, -39);
whoosh(T.p2b - 0.04, -47); whoosh(T.p2d - 0.04, -47); whoosh(T.p2f - 0.04, -47);
voz("g5", T.g5); voz("d6", T.d6);
s("sfx/glitch-1.mp3", T.rotRep + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 });
// P3 · sábado: el mate, la app del banco (un tic por tirón del pulgar)
s("bgm/pizzicato.wav", T.p3 - 0.02, 0, { desde: 1.0, dur: r2(T.p4 - T.p3 + 0.1), fi: 0.1, fin: 0.2, techo: -41 });
voz("m7", T.m7);
whoosh(T.p3i - 0.04, -46);
for (const d of [0.15, 0.55, 0.95]) { tic(T.p3i + d, -42); tic(T.p3i + d + 0.3, -46); }
voz("o8", T.o8);
// P4 · el lunes: el furgón, los pasos de Hugo, la factura, el rótulo; la música se corta antes de "Te transfiero."
s("sfx/bsb-camion.wav", T.p4 - 0.4, 0, { desde: 2.0, dur: 1.2, fi: 0.1, fin: 0.4, techo: -42, lp: 2500 });
pasos(T.p4 + 0.05, T.p4h - 0.05, -45, 0.28);
s("bgm/pizzicato-lleno.wav", T.p4 - 0.02, 0, { desde: 6.0, dur: r2(T.mira + 0.05 - T.p4), fi: 0.1, fin: 0.12, techo: -40 });
voz("h9", T.h9);
s("sfx/papel.wav", T.h9 + 0.3, 0, { dur: 0.35, fin: 0.1, techo: -42 });
s("sfx/glitch-1.mp3", T.rotCta + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 });
s("sfx/whoosh.mp3", T.mira, 0, { techo: -45 }); s("sfx/whoosh.mp3", T.mira + 0.62, 0, { techo: -46 });
voz("o10", T.o10, 1);   // EL remate: +2 dB
s("sfx/papel.wav", T.p4l + 0.1, 0, { desde: 0.3, dur: 0.3, fin: 0.1, techo: -44 });
s("sfx/birome.wav", T.escribe, 0, { desde: 0.2, dur: 0.6, fi: 0.03, fin: 0.1, techo: -40 });
voz("h11", T.h11);
s("bgm/pizzicato.wav", T.h11 + LEN.h11 + 0.05, 0, { desde: 3.0, dur: r2(P1 - T.h11 - LEN.h11 + 0.05), fi: 0.05, fin: 0.05, techo: -42 });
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
calle(P2, DUR, -48);
// Q1 · el toque en "Cerrar orden", el celular de Walter vibra, "Pagar", "Pago recibido", "Pagado ✓", la llave de una
whoosh(T.q1t - 0.04, -46); toque(T.tap - 0.02, -40);
noti(T.tap + 0.35, -41);
voz("w1", T.w1b); voz("o13", T.o13);
whoosh(T.q1w - 0.04, -46); toque(T.paga - 0.02, -40); ding(T.recibido, -39); pop(T.rotQ1, -45);
whoosh(T.q1p - 0.04, -47); ding(T.q1p + 0.12, -37);
s("sfx/llaves.wav", T.da - 0.05, 0, { dur: 0.45, fin: 0.12, techo: -42 });
voz("o4b", T.o4b);
// Q2 · Graciela paga (ding de la tablet) · el recordatorio a Daniel, "Pagar", el ding
toque(T.gpaga - 0.25, -44); ding(T.gpaga, -40);
whoosh(T.q2d - 0.04, -46); noti(T.q2d + 0.12, -41); pop(T.rotQ2, -45);
voz("d14", T.d14);
toque(T.dpaga - 0.02, -40); ding(T.dpaga + 0.25, -39);
// Q3 · "Jefe, ¿transfirieron?" · el panel: un tic por renglón pagado, el ding del $ 0 · el borrado de la pizarra
voz("m7", T.m7b);
whoosh(T.q3t - 0.04, -46);
for (const d of [0.15, 0.35, 0.55, 0.75]) tic(T.q3t + d, -40);
ding(T.cero, -36);
voz("o15", T.o15);
whoosh(T.q3b - 0.04, -47); s("sfx/bsb-marcador.wav", T.q3b + 0.1, 0, { desde: 0.65, dur: 0.65, fi: 0.05, fin: 0.1, techo: -41, vel: 0.8 });
// Q4 · el lunes: "Óscar, son sesenta y cuatro mil." / "Te transfiero." (toca Confirmar) · le suena a Hugo · tacha
voz("h9", T.h9b); voz("o10", T.o10b);
toque(T.transf - 0.02, -41); ding(T.transf + 0.15, -42);
whoosh(T.q4n - 0.04, -46); noti(T.noti + 0.05, -39);
voz("h16", T.h16);
whoosh(T.q4l - 0.04, -47); s("sfx/birome.wav", T.q4l + 0.15, 0, { desde: 1.2, dur: 0.4, fi: 0.03, fin: 0.1, techo: -40 }); ding(T.q4l + 0.5, -42);
// C · Óscar a cámara: pop en COBRO, la línea chica
whoosh(T.c - 0.08, -44);
voz("o17", T.o17);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.w1, T.o2, T.w3, T.o4, T.o4 + CORTE.o4, T.g5, T.d6, T.m7, T.o8, T.h9, T.o10, T.h11, T.w1b, T.o13, T.o4b, T.d14, T.d14 + CORTE.d14, T.m7b, T.o15, T.o15 + CORTE.o15, T.h9b, T.o10b, T.h16, T.h16 + CORTE.h16]) pop(t - 0.04, -42);
