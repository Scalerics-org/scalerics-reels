
// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto ANTES de la ganancia final (~+7 dB): en el final, ningún efecto ni la cama pasan -31 LUFS.
const TECHO = -38;
const esCama = (f) => f.startsWith("bgm/") || /calle|pajaro|omnibus|cafeteria|chisporroteo|motor-bajo/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const tel = { lp: 3400, hp: 300 };   // la voz del otro lado del teléfono (cuando no se lo ve)
const vibra = (t, techo = -40, dur = 0.6) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.12 });
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -40) => s("sfx/click-soft.mp3", t, 0, { techo });
let nWh = 0; const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo, vel: [1.0, 0.86, 1.18, 0.93, 1.1][nWh++ % 5] });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 2200 });
const rotiseria = (a, b, techo = -47) => s("sfx/chisporroteo.wav", a, 0, { loop: true, desde: 1.0, dur: r2(b - a), fi: 0.05, fin: 0.06, techo, lp: 3000 });
const oficina = (a, b, techo = -48) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 900 });
const deposito = (a, b, techo = -47) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 3.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 700 });
const fibra = (a, b, techo = -42) => s("sfx/bsb-fibron.wav", a, 0, { desde: 0.8, dur: r2(Math.min(1.85, b - a)), fi: 0.03, fin: 0.08, techo });
const cinta = (t, techo = -42) => { s("sfx/bsb-cinta.wav", t - 0.25, 0, { techo, dur: 0.4, fin: 0.1 }); pop(t + 0.02, -42); };
const imprime = (t, techo = -44) => s("sfx/k-tick-1.wav", t, 0, { techo });
// ---- parte 1 ----
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p4 + 0.02), fin: 0.1, techo: -40 });
deposito(0, T.p2 + 0.02);
voz("h1", T.h1, -1, tel); voz("r1", T.r1, -1);
fibra(T.esc1, T.esc1f); cinta(T.pega1);
// P2: la rotisería arriba, el depósito abajo
whoosh(T.p2 - 0.04, -46); rotiseria(T.p2, T.p3); deposito(T.p2, T.p3, -49);
voz("g1", T.g1, -1); voz("n1", T.n1, 0);
cinta(T.pega2);
// P3: el muelle, la zorra, Marta, el cartón de Darío y la órbita
deposito(T.p3, T.p5, -48);
s("sfx/bsb-rueditas.wav", T.p3, 0, { desde: 7.6, dur: 0.7, fi: 0.03, fin: 0.25, techo: -46, vel: 0.85, lp: 2600 });
voz("m1", T.m1, -1); voz("d1", T.d1, 0);
fibra(T.esc3, T.esc3f, -43); cinta(T.pega3);
whoosh(T.orb0, -42); pop(T.rotUno, -44);
// P4: pasos de los tres, la grúa, el rótulo rojo, silencio antes del remate
pasos(T.p4 - 0.1, T.r2 + 0.3, -45, 0.2);
s("sfx/k-metal-pesado-0.wav", T.p4 + 0.15, 0, { techo: -46, vel: 0.8, lp: 1800 });
voz("r2", T.r2, -1); voz("d2", T.d2, 0); voz("n2", T.n2, 0);
whoosh(T.grua0, -42); s("sfx/glitch-1.mp3", T.rotProm, 0, { techo: -44, dur: 0.22, fin: 0.06 }); pop(T.rotProm + 0.02, -44);
pasos(T.rodea0, T.rodea1, -46, 0.22);
voz("n3", T.n3, 0);
// P5: vibra el celular; Héctor en la vereda; la palmada en la caja; stinger después del remate del remate
vibra(T.vibra1, -42, 0.45);
calle(T.p5, P1 + 0.02, -47);
s("bgm/pizzicato-lleno.wav", T.p5, 0, { desde: 12.0, dur: r2(T.h3 - 0.2 - T.p5), fi: 0.1, fin: 0.25, techo: -42 });
voz("h2", T.h2, -1); voz("r3", T.r3, 0); voz("h3", T.h3, -1);
voz("h4", T.h4, 0);
s("sfx/bsb-palmada.wav", T.palma, 0, { desde: 0.27, dur: 0.4, fin: 0.1, techo: -40 }); s("sfx/k-book_place_1.wav", T.palma + 0.01, 0, { techo: -42 });
s("sfx/stinger.wav", fin("h4") + 0.06, 0, { techo: -33, dur: 0.7, fin: 0.25 });
pop(T.rotPlata, -44);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39, vel: 0.8 });
s("voice/narrador.wav", P1 + NAR0, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + NAR0 - 0.3), r2(P1 + NAR0 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.4, MAS_NAR + NAR0, MAS_NAR + NAR0 + 0.25]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.28, 0, { techo: -38, vel: 1.15 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.1), fi: 0.4, fin: 0.1, techo: -37 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
// Q1: la llamada, el celular (Reservar, Reservado ✓), la etiqueta impresa en los costados
deposito(P2, T.q2, -48);
voz("h1", T.h1b, -1, tel);
whoosh(T.q1i - 0.03, -46); toque(T.toca1); noti(T.ok1, -42);
voz("r1", T.r1b, -1);
whoosh(T.q1p - 0.03, -46); for (let i = 0; i < 2; i++) { imprime(T.etq + i * 0.16); pop(T.etq + i * 0.16 + 0.02, -43); }
pop(T.rotRes, -44);
// Q2: la rotisería arriba; el celular de Nico
rotiseria(T.q2, T.q2i); deposito(T.q2, T.q3, -49);
voz("g1", T.g1b, -1);
whoosh(T.q2i - 0.03, -46); voz("n4", T.n4, 0);
toque(T.toca2); ding(T.ok2, -42); pop(T.rotVe, -44);
// Q3: el muelle; el celular de Rubén (Faltan 200 → Pedido ✓)
deposito(T.q3, T.q5, -48);
voz("m1", T.m1b, -1); voz("d3", T.d3, 0);
whoosh(T.q3i - 0.03, -46); s("sfx/glitch-1.mp3", T.q3i + 0.1, 0, { techo: -42, dur: 0.3, fin: 0.08 }); vibra(T.q3i, -44, 0.4);
toque(T.toca3); ding(T.ok3, -41); pop(T.rotAvisa, -44);
// Q4: la grúa sobre los tres pallets, el panel
whoosh(T.q4 + 0.05, -42); pasos(T.q4 + 0.1, T.q4m - 0.1, -46, 0.24);
whoosh(T.q4m - 0.02, -46); s("sfx/k-tick-1.wav", T.cuenta + 0.2, 0, { techo: -44 }); s("sfx/k-tick-1.wav", T.cuenta + 0.45, 0, { techo: -44 }); s("sfx/cero.mp3", T.cuenta + 0.75, 0, { techo: -40 });
// Q5: la vereda (el camión estaciona), la oficina; el celular
vibra(T.vibra2, -42, 0.4); calle(T.q5, T.q5i, -47.5); oficina(T.q5, T.q5i, -49);
s("sfx/bsb-camion.wav", T.camion, 0, { techo: -42, desde: 1.0, dur: 1.6, fi: 0.2, fin: 0.5, lp: 2500 });
voz("h2", T.h2b, -1); voz("r4", T.r4, 0); voz("h5", T.h5, -1);
whoosh(T.q5i - 0.03, -46); toque(T.toca5); noti(T.toca5 + 0.3, -43);
// C: Rubén a cámara
deposito(T.c, DUR, -48);
voz("r5", T.r5, -1);
pop(T.palabra + 0.02, -42);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja
for (const t of [T.r1, T.g1, T.n1, T.m1, T.d1, T.r2, T.d2, T.n2, T.n3, T.h2, T.r3, T.h3, T.r1b, T.g1b, T.m1b, T.d3, T.h2b, T.r4, T.h5]) pop(t - 0.04, -46);
