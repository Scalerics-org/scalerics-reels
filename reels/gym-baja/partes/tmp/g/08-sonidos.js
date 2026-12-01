const metal = (t, techo = -42, k = 0) => s(["sfx/k-metal-liviano-2.wav", "sfx/k-metal-medio-1.wav", "sfx/k-metal-medio-3.wav"][k % 3], t, 0, { techo });   // puerta de locker
const candado = (t, techo = -40) => s("sfx/k-metal-click.wav", t, 0, { techo });
const MUS = (t0, t1, o = {}) => s("bgm/spinning.mp3", t0, 0, { desde: 8 + (t0 % 30), dur: r2(t1 - t0), fi: 0.15, fin: 0.15, techo: -40, ...o });
// ---- parte 1 ----
// P1 · la recepción: el ventilador de la sala muy bajo y la música de spinning apagada detrás de la puerta
s("sfx/ventilador.wav", 0, 0, { loop: true, dur: r2(P1 + 0.05), fi: 0.05, fin: 0.1, techo: -47, lp: 900 });
MUS(0, T.p2, { lp: 700, fi: 0.05 });
pasos(0.1, 1.5, -47, 0.34);   // Graciela pasa hacia la sala
voz("n1", T.n1, -1);
whoosh(T.p1m - 0.05, -48);
voz("m2", T.m2, -1);
whoosh(T.p1n - 0.05, -49);
voz("n3", T.n3, -1);
// P2 · el montaje: una puerta de locker y el clic del candado por chip; desde abril, la notificación del pago
MUS(T.p2, T.p3, { lp: 700 });
whoosh(T.p2 - 0.04, -46);
T.mes.forEach((t, i) => { metal(t + 0.03, -40, i); s("sfx/k-creak.wav", t + 0.06, 0, { techo: -46, dur: 0.3, fin: 0.1 }); candado(t + 0.26, -41); if (i >= 1) s("sfx/notification.mp3", t + 0.08, 0, { techo: -39, dur: 0.35, fin: 0.12 }); });
pop(T.rot3, -40);
// P3 · el mostrador: "¿Y seguiste pagando?"; la música baja en la pausa; el remate seco
MUS(T.p3, r2(T.p3n + 0.25), { lp: 700, fin: 0.35 });
whoosh(T.p3 - 0.05, -48);
voz("m4", T.m4, -1);
s("sfx/k-cloth_1.wav", T.n5 - 0.3, 0, { techo: -46, dur: 0.35, fin: 0.1 });   // se encoge de hombros
voz("n5", T.n5, -1);
// la pausa: la tabla sobre el mostrador, la birome sobre el papel, los rótulos
s("sfx/k-plastico.wav", T.pp + 0.02, 0, { techo: -44 });
s("sfx/birome.wav", T.pp + 0.1, 0, { techo: -38, dur: 1.05, fin: 0.15, hp: 300 });
pop(T.rotB, -41); pop(T.rotA, -41);
// P4 · el locker 12: el candado que abre, el chirrido de la puerta; la banana; stinger al cartel
whoosh(T.p4 - 0.05, -47);
candado(T.abre, -39); s("sfx/k-creak.wav", T.abre + 0.14, 0, { techo: -40 }); metal(T.abre + 0.5, -42, 1);
whoosh(T.p4b - 0.05, -47);
voz("n6", T.n6, -1);
s("sfx/k-tono.wav", T.p4c + 0.02, 0, { techo: -44, dur: 0.5, fin: 0.3, lp: 600 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -42 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -38, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.04 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -42, sinDuck: true, sinHueco: true });
for (const d of [0.02, 0.5, Number(process.env.MAS ?? 1.4)]) pop(P1 + d + 0.02, -44);   // un pop por renglón del cartel
s("sfx/whoosh.mp3", P2 - 0.3, 0, { techo: -44 });
// ---- parte 2 ----
// la música de spinning, ahora abierta (el estudio funcionando), menos en el living
MUS(P2, T.q2, { lp: 2600, techo: -39, fi: 0.4 });
s("sfx/ventilador.wav", P2, 0, { loop: true, dur: r2(T.q2 - P2), fi: 0.1, fin: 0.15, techo: -48, lp: 900 });
// Q1 · vibra el celular de Mauro; el aviso; el toque y el "fiu" de enviado
s("sfx/vibra.wav", T.vibra, 0, { techo: -38, dur: 0.55, fin: 0.1 });
whoosh(T.q1c - 0.04, -48); s("sfx/notification.mp3", T.q1c + 0.02, 0, { techo: -41, dur: 0.35, fin: 0.12 });
pop(T.rotQ1, -42);
toque(T.toca, -38); s("sfx/whoosh.mp3", T.enviado + 0.03, 0, { techo: -44, vel: 1.5, dur: 0.4, fin: 0.1 }); pop(T.rotQ1b, -43);
// Q2 · el living: el tono del cuarto, la notificación, el mismo audio de P3, "Dale. El martes.", el teclado y el envío
s("sfx/zumbido.wav", T.q2, 0, { loop: true, dur: r2(T.q3 - T.q2), fi: 0.1, fin: 0.15, techo: -48, lp: 500 });
s("bgm/pizzicato.wav", T.q2, 0, { desde: 2.0, dur: r2(T.q3 - T.q2), fi: 0.2, fin: 0.2, techo: -41 });
whoosh(T.q2 - 0.05, -48);
noti(T.noti, -39);
voz("n5", T.n5b, -1);
whoosh(T.q2b - 0.05, -49); s("sfx/k-cloth_2.wav", T.q2b - 0.02, 0, { techo: -46, dur: 0.4, fin: 0.1 });
voz("n8", T.n8, -1);
whoosh(T.q2c - 0.04, -49);
for (let t = T.q2c + 0.06, i = 0; t < T.manda - 0.06; t += 0.075, i++) tecla(t, -44);
s("sfx/whoosh.mp3", T.manda, 0, { techo: -43, vel: 1.5, dur: 0.4, fin: 0.1 });
// Q3 · martes 19:00: la música abierta, los pasos, el bip del QR y el ding · el locker: la banana al tacho (clonc)
MUS(T.q3, T.q5, { lp: 2600, techo: -39 });
s("sfx/ventilador.wav", T.q3, 0, { loop: true, dur: r2(DUR - T.q3), fi: 0.1, fin: 0.3, techo: -48, lp: 900 });
whoosh(T.q3 - 0.05, -47);
s("sfx/bsb-pip.wav", T.bip, 0, { techo: -38 });
whoosh(T.q3c - 0.04, -49); ding(T.q3c + 0.12, -39); pop(T.rotQ3, -43);
whoosh(T.q3l - 0.05, -47); s("sfx/whoosh-short.mp3", T.tira, 0, { techo: -45, vel: 1.3 });
s("sfx/k-chapa-pesada.wav", T.clonc, 0, { techo: -38, dur: 0.4, fin: 0.12 }); s("sfx/k-metal-pesado-0.wav", T.clonc + 0.02, 0, { techo: -41 });
pop(T.deja + 0.05, -42);
// Q4 · el panel: un tic por fila y el ding de cada "Volvió"; el contador
whoosh(T.q4 - 0.04, -47);
T.filasP.forEach((t, i) => { tic(t, -43); if (i < 5) s("sfx/cero.mp3", t + 0.08, 0, { techo: i === 4 ? -39 : -43, vel: 1 + i * 0.06 }); });
pop(T.rotQ4, -43);
// Q5 · el cuadro 0 otra vez: los mismos audios; la ficha; "De la tarde…"; el mordisco
MUS(T.q5, DUR, { lp: 2200, techo: -40, fin: 0.5 });
whoosh(T.q5 - 0.05, -47);
pasos(T.q5 + 0.1, T.q5 + 1.4, -47, 0.34);   // Majo pasa hacia la sala
voz("n1", T.n1b, -1);
whoosh(T.q5m - 0.05, -48);
voz("m2", T.m2b, -1);
whoosh(T.q5t - 0.04, -48); toque(T.q5t - 0.02, -41); ding(T.q5t + 0.15, -40);
whoosh(T.q5n - 0.05, -49);
voz("n9", T.n9, -1);
if (fs.existsSync("assets/sfx/mordisco.wav")) s("sfx/mordisco.wav", T.muerde, 0, { techo: -36 });
// C · Mauro a cámara: pop en SOCIOS, la línea chica
whoosh(T.c - 0.06, -46);
voz("m10", T.m10, -1);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de cada etapa de las líneas en varios tiempos)
for (const t of [T.n1, T.m2, T.m2 + CORTE.m2[0], T.m2 + CORTE.m2[1], T.n3, T.m4, T.n5, T.n6, T.n6 + CORTE.n6[0], T.n5b, T.n8, T.n8 + CORTE.n8[0], T.n1b, T.m2b, T.m2b + CORTE.m2[0], T.m2b + CORTE.m2[1], T.n9, T.n9 + CORTE.n9[0]]) pop(t - 0.04, -44);
