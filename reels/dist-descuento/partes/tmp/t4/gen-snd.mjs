const sticker = (t, techo = -42) => { s("sfx/bsb-cinta.wav", t - 0.12, 0, { techo: techo - 2, dur: 0.22, fin: 0.08 }); pop(t + 0.01, techo); };
const caeCaja = (t, techo = -45) => s("sfx/k-book_place_1.wav", t, 0, { techo });
// ---- parte 1 ----
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p4 + 0.02), fin: 0.1, techo: -40 });
rotiseria(0, T.p2); deposito(0, T.p3, -49); calle(T.p2, T.p3, -48);
voz("g1", T.g1, -1, tel); voz("n1", T.n1, 0);
sticker(T.pegaG);
whoosh(T.p2 - 0.04, -46);
voz("h1", T.h1, -1, tel); voz("n2", T.n2, 0);
sticker(T.pegaH1); sticker(T.pegaH2);
// P3: la oficina, tres notificaciones
whoosh(T.p3 - 0.04, -46); oficina(T.p3, T.p4g, -49);
for (const k of ["not1", "not2", "not3"]) noti(T[k], -43);
// P4: crecen las pilas (las cajas caen de a una; los fajos)
for (let i = 0; i < 5; i++) caeCaja(T.crece + 0.1 + i * 0.13, -46);
for (let i = 0; i < 5; i++) s("sfx/k-tick-1.wav", T.crece + 0.25 + i * 0.1, 0, { techo: -47, vel: 0.8 });
voz("r2", T.r2, -1);
// P4g: la grúa sobre el depósito
s("sfx/whoosh.mp3", T.p4g - 0.05, 0, { techo: -41, vel: 0.9 }); deposito(T.p4g, T.p4n, -48);
s("sfx/glitch-1.mp3", T.rotDesc, 0, { techo: -44, dur: 0.22, fin: 0.06 }); pop(T.rotDesc + 0.02, -44); pop(T.rotHec, -44);
voz("r3", T.r3, -1);
// P4n: silencio y el remate
whoosh(T.p4n - 0.03, -48); oficina(T.p4n, T.p5, -50);
voz("n3", T.n3, 0);
// P5: vibra, Héctor en la vereda, Rubén entre las pilas; stinger después de "Con el quince."
vibra(T.vibra1, -42, 0.45);
calle(T.p5, P1 + 0.02, -47); oficina(T.p5, P1, -50);
voz("h2", T.h2, -1, tel);
s("sfx/stinger.wav", T.rotPrecio, 0, { techo: -33, dur: 0.7, fin: 0.25 });
pop(T.rotPrecio + 0.05, -44);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39, vel: 0.8 });
s("voice/narrador.wav", P1 + NAR0, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + NAR0 - 0.3), r2(P1 + NAR0 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.4, MAS_NAR + NAR0, MAS_NAR + NAR0 + 0.25]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.28, 0, { techo: -38, vel: 1.15 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.1), fi: 0.4, fin: 0.1, techo: -37 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
// Q1: la partida, el celular de Nico (slider, tope, Enviado), el de Rubén (Aprobar)
rotiseria(P2, T.q1n); deposito(P2, T.q1r, -49);
voz("g1", T.g1b, -1, tel);
whoosh(T.q1n - 0.03, -46); for (let i = 0; i < 4; i++) s("sfx/k-tick-1.wav", T.sl0 + 0.1 + i * 0.16, 0, { techo: -46, vel: 1.2 });
s("sfx/glitch-1.mp3", r2((T.sl0 + T.sl1) / 2), 0, { techo: -45, dur: 0.18, fin: 0.05 });
voz("n4", T.n4, 0);
toque(T.toca1); noti(T.env1, -43);
whoosh(T.q1r - 0.03, -46); oficina(T.q1r, T.q2, -50); toque(T.toca2); ding(T.ok2, -42);
pop(T.rotTope, -45); pop(T.rotDecides, -45);
// Q2: la partida (Héctor), el celular de Rubén en rojo, Rubén, la contraoferta
whoosh(T.q2 - 0.03, -46); calle(T.q2, T.q2r, -48); deposito(T.q2, T.q2r, -49);
voz("h1", T.h1b, -1, tel);
whoosh(T.q2r - 0.03, -46); s("sfx/glitch-1.mp3", T.q2r + 0.1, 0, { techo: -42, dur: 0.3, fin: 0.08 }); oficina(T.q2r, T.q4, -50);
whoosh(T.q2b - 0.03, -48); voz("r4", T.r4, -1);
whoosh(T.q2c - 0.03, -46); toque(T.toca3); toque(T.env3); noti(T.ok3, -42); pop(T.rotContra, -45);
// Q4: las pilas (los fajos crecen y pasan la marca), el panel, Nico
whoosh(T.q4 - 0.03, -46); oficina(T.q4, T.q5, -50);
for (let i = 0; i < 10; i++) s("sfx/k-tick-1.wav", T.crece2 + 0.15 + i * 0.07, 0, { techo: -47, vel: 0.8 + (i % 3) * 0.08 });
ding(T.crece2 + 0.9, -43);
voz("r5", T.r5, -1);
whoosh(T.q4m - 0.02, -46); s("sfx/k-tick-1.wav", T.cuenta + 0.12, 0, { techo: -44 }); s("sfx/k-tick-1.wav", T.cuenta + 0.28, 0, { techo: -44 }); s("sfx/cero.mp3", T.cuenta + 0.4, 0, { techo: -40 });
whoosh(T.q4n - 0.03, -48); voz("n5", T.n5, 0);
// Q5: vibra; la cola de Héctor; Rubén con el mate
vibra(T.vibra2, -42, 0.4); calle(T.q5, T.c, -47.5);
s("voice/h2.wav", T.h2b, -1, { voz: true, fin: 0.04, desde: H2COLA, tel: true }); VOZ.push([r2(T.h2b - 0.3), r2(T.h2b + LEN.h2 - H2COLA + 0.4)]);
voz("r6", T.r6, 0); voz("h3", T.h3, -1, tel);
// C: Rubén a cámara
whoosh(T.c - 0.03, -48); oficina(T.c, DUR, -50);
voz("r7", T.r7, -1);
pop(T.palabra + 0.02, -42);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja
for (const t of [T.g1, T.n1, T.h1, T.n2, T.r1, T.r2, T.r3, T.n3, T.h2, T.g1b, T.n4, T.h1b, T.r4, T.r5, T.n5, T.h2b, T.r6, T.h3]) pop(t - 0.04, -46);
