const esCama = (f) => f.startsWith("bgm/") || /murmullo|ventilador/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + (o.dur ?? LEN[f]) + 0.4)]); };
const noti = (t, techo = -40, full = false) => s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12, full });
const vibra = (t, techo = -42) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.5, fin: 0.1 });
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo, full: true });
const toque = (t, techo = -41) => s("sfx/click-soft.mp3", t, 0, { techo, full: true });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -40) => s("sfx/whoosh-short.mp3", t, 0, { techo: Math.max(techo, -40) });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo, hp: 200 }); };
const MUS = (t0, t1, o = {}) => s("bgm/spinning.mp3", t0, 0, { desde: 8 + (t0 % 30), dur: r2(t1 - t0), fi: 0.15, fin: 0.15, techo: -42, ...o });
const murmullo = (a, b, techo = -46, o = {}) => s("sfx/bsb-murmullo.wav", a, 0, { loop: true, desde: (a * 1.7) % 6, dur: r2(b - a), fi: 0.12, fin: 0.15, techo, ...o });
const hierro = (t, techo = -46, k = 0) => s(`sfx/${["k-metal-pesado-0", "k-metal-medio-1", "k-metal-pesado-2", "k-metal-medio-3"][k % 4]}.wav`, t, 0, { techo, lp: 2600 });
const carton = (t, techo = -42) => s("sfx/k-book_flip_1.wav", t, 0, { techo });
// ---- parte 1 ----
// la sala: murmullo, la música de gimnasio baja (más baja todavía en la pausa de las tildes), hierros lejos
murmullo(0, P1, -47);
MUS(0, P1, { techo: -44, fi: 0.05, fin: 0.03, duck: [[T.p3d - 0.2, fin("m6") + 0.3, 0.85]] });
[1.1, 3.6, 6.2, 9.4, 16.9, 19.6].forEach((t, k) => { if (t < P1 - 0.5) hierro(t, -47, k); });
// P1 · el cronómetro (un tic por segundo), el título, las burbujas; Mauro se para; la grúa
for (let t = 0.02; t < T.para - 0.2; t += 1.0) tic(t, -45);
pop(0.25, -44);
voz("g1", T.g1, -1);
s("sfx/k-cloth_1.wav", T.para, 0, { techo: -44, dur: 0.3, fin: 0.1 }); whoosh(T.para + 0.1, -44);
voz("m2", T.m2, -1);
// P2 · la caja: cartón por cada ficha; la cola: pop por burbuja, tic por número del contador; Nacho se desploma; el rótulo
whoosh(T.p2 - 0.04, -44);
T.fichas.forEach((t) => carton(t, -41));
whoosh(T.p2b - 0.04, -45);
for (let k = 0; k < 5; k++) pop(T.p2b + 0.08 + k * 0.17, -47);
T.cont.forEach((t) => tic(t, -42));
s("sfx/k-book_place_1.wav", T.cae + 0.12, 0, { techo: -40, lp: 1800 }); s("sfx/k-cloth_2.wav", T.cae + 0.1, 0, { techo: -42, dur: 0.35, fin: 0.1 });
pop(T.rot2, -42);
// P3 · la esquina del mostrador: la ficha sale de un tirón; se da vuelta; el dedo por las tildes; los rótulos de la plata
whoosh(T.p3 - 0.04, -45);
voz("n3", T.n3, -1);
s("sfx/papel.wav", T.saca - 0.02, 0, { techo: -40, dur: 0.4, fin: 0.1 }); pop(T.p3f, -45);
voz("m4", T.m4, -1);
voz("n5", T.n5, -1);
s("sfx/k-page-turn.wav", T.p3d - 0.02, 0, { techo: -40 });
for (let k = 0; k < 7; k++) tic(T.p3d + 0.36 + k * ((T.m6 - 0.1 - (T.p3d + 0.36)) / 7), -45);
voz("m6", T.m6, -1);
pop(T.rot[0], -43); pop(T.rot[1], -42); s("sfx/glitch-1.mp3", T.rot[2] - 0.02, 0, { techo: -42, dur: 0.4, fin: 0.15 }); pop(T.rot[2], -42);
// P4 · la caja dada vuelta (cartón y fichas), la sentadilla a la par (pop por número), el stinger
s("sfx/k-book_place_1.wav", T.p4 + 0.02, 0, { techo: -40 }); s("sfx/papel.wav", T.p4 + 0.08, 0, { techo: -41, dur: 0.45, fin: 0.15, desde: 0.1 });
voz("m7", T.m7, -1);
voz("g8", T.g8, -1);
whoosh(T.p4s - 0.04, -44); pop(T.p4s + 0.1, -44); pop(T.p4s + 0.72, -44);
// ---- cartel ----
s("sfx/stinger.wav", P1 + 0.02, 0, { techo: -38, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.06 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -42, sinDuck: true, sinHueco: true });
for (const d of [0.02, Number(process.env.LC ?? 0.78)]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.3, 0, { techo: -44 });
// ---- parte 2 ----
// la sala otra vez: la música más llena, menos murmullo
murmullo(P2, DUR, -49);
MUS(P2, DUR, { techo: -41, fi: 0.2, fin: 0.4 });
[P2 + 2.2, T.q2 + 0.3, T.q3s + 0.4, T.q4 + 2.4].forEach((t, k) => hierro(t, -47, k + 1));
// Q1 · 0:30 ✓ (ding), Nacho se levanta, el celular de Graciela: el toque y el ✓
for (let t = P2 + 0.05; t < T.crono - 0.1; t += (T.crono - P2) / 3) tic(t, -45);
ding(T.crono + 0.02, -42); s("sfx/k-cloth_1.wav", T.levanta + 0.1, 0, { techo: -44, dur: 0.3, fin: 0.1 }); whoosh(T.sube + 0.1, -45);
voz("m9", T.m9, -1);
voz("g10", T.g10, -1);
whoosh(T.q1i - 0.04, -45); toque(T.toca - 0.04, -42); pop(T.ok1 + 0.02, -42); pop(T.rotQ1, -45);
// Q2 · la tablet: el panel, el editor (arrastra, dos toques, Guardar y enviar → ding), el celular de Nacho que vibra
whoosh(T.q2 - 0.04, -45); toque(T.q2 + 0.3, -44); whoosh(T.q2i - 0.04, -46);
voz("m11", T.m11, -1);
voz("n12", T.n12, -1);
voz("m13", T.m13, -1); toque(T.m13 + 0.1, -44);
whoosh(T.q2e - 0.04, -45); pop(T.q2e + 0.3, -46);
s("sfx/whoosh-short.mp3", T.ed[0] - 0.22, 0, { techo: -44 }); pop(T.ed[0], -43);
toque(T.ed[1] - 0.04, -42); tic(T.ed[1] + 0.05, -44); toque(T.ed[2] - 0.04, -42); tic(T.ed[2] + 0.05, -44);
toque(T.guarda - 0.04, -41); ding(T.enviada + 0.03, -41);
vibra(T.q2c - 0.02, -41); noti(T.q2c + 0.18, -41, true); pop(T.q2c + 0.3, -46);
// Q3 · el panel del turno: el 23 de 23 en tics, el ✓; la sala
whoosh(T.q3 - 0.04, -45); pop(T.q3 + 0.05, -44);
for (let k = 0; k < 6; k++) tic(T.q3 + 0.27 + k * 0.11, -45); ding(T.q3 + 1.0, -43);
whoosh(T.q3s - 0.04, -45); pop(T.q3s + 0.1, -46);
// Q4 · el aire de la pesa rusa (en ritmo), los pasos de Mauro, el celular de Graciela (✓)
whoosh(T.q4 - 0.04, -45);
for (let t = T.q4 + 0.35; t < T.q4c - 0.2; t += (2 * Math.PI) / 5.2) s("sfx/whoosh-short.mp3", t, 0, { techo: -47, lp: 1800 });
voz("g14", T.g14, -1);
voz("n15", T.n15, -1);
voz("g16", T.g16, -1);
pasos(T.g16 - 0.25, T.m17 - 0.15, -47, 0.28);
voz("m17", T.m17, -1);
whoosh(T.q4c - 0.04, -46); toque(T.ok3 - 0.05, -42); pop(T.ok3 + 0.02, -42);
// C · Mauro a cámara: pop en RUTINA, la línea chica
whoosh(T.c - 0.04, -46);
voz("m18", T.m18, -1);
pop(T.palabra + 0.02, -40);
pop(T.chica + 0.05, -45);
// pop suave en la entrada de cada burbuja
for (const k of VOCES) if (k !== "m18") pop(T[k] - 0.04, -46);
