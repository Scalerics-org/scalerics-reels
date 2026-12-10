const viento = (a, b, techo = -44) => s("sfx/bsb-viento.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.15, fin: 0.2, techo, lp: 2600 });   // viento en las hojas (BigSoundBank #0595, CC0)
const motor = (a, b, techo = -44, lp = 900) => s("sfx/k-motor-bajo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.15, fin: 0.25, techo, lp });
const telV = (t) => voz;   // (la voz por el altavoz lleva filtro de línea: ver voz(..., { tel: true }))
// ---- parte 1 ----
// P1 · la obra parada de mañana: pájaros, la calle lejos, viento suave; la música arranca seca
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p3c + 0.02), fin: 0.05, techo: -38 });
viento(0, T.p2 + 0.05, -48); s("sfx/pajaro.wav", 0.3, 0, { techo: -46, dur: 2.4, fin: 0.5 });
voz("m1", T.m1, -1);
// P2 · el mostrador: el galpón, el tubo; el celular que vibra; whoosh hacia la cabina
s("sfx/zumbido.wav", T.p2, 0, { loop: true, dur: r2(T.p3 - T.p2 + 0.02), fi: 0.05, fin: 0.08, techo: -48, lp: 700 });
whoosh(T.p2 - 0.05, -47);
voz("g2", T.g2, -1);
s("sfx/vibra.wav", T.vibra - 0.05, 0, { techo: -40, dur: 0.55, fin: 0.1 });
s("sfx/whoosh.mp3", T.p3 - 0.22, 0, { techo: -43 });
// P3 · la cabina: el motor en ralentí, viento afuera; la hoja; "Sí. Después del eucalipto." por el altavoz (filtro de línea)
motor(T.p3, T.p4 - 0.1, -45);
viento(T.p3, T.p4, -46);
voz("c3", T.c3, -1);
papel(T.p3h - 0.02, -44, 0.45); pop(T.rotP3, -43);
voz("g4", T.g4, -1, { hp: 320, lp: 3400 });
s("sfx/whoosh.mp3", T.grua + 0.2, 0, { techo: -44, vel: 0.8 });   // la grúa sube
s("sfx/pajaro.wav", T.grua + 1.0, 0, { techo: -45, dur: 1.8, fin: 0.4 });
whoosh(T.p3c - 0.05, -47);
voz("c5", T.c5, -1);
// la pausa: solo el viento y el motor (la música ya se cortó en T.p3c)
// P4 · 10:30, la obra: Mónica al celular; la hormigonera del vecino a lo lejos
whoosh(T.p4 - 0.05, -46); pop(T.p4 + 0.02, -45);
s("bgm/pizzicato.wav", T.p4, 0, { desde: 2.0, dur: r2(P1 - T.p4 + 0.02), fi: 0.15, fin: 0.12, techo: -40 });
viento(T.p4, P1 + 0.02, -48);
s("sfx/bsb-hormigonera.wav", T.p4, 0, { dur: r2(P1 - T.p4 + 0.02), fi: 0.3, fin: 0.15, techo: -48, lp: 1600 });
voz("m6", T.m6, -1);
voz("g7", T.g7, -1, { hp: 320, lp: 3400 });
s("sfx/k-tierra-2.wav", T.puntas, 0, { techo: -46 });
voz("m8", T.m8, -1);
// P5 · la cámara cruza la medianera: la pala en la arena, el camión que se va, el rótulo; stinger al cartel
s("sfx/whoosh.mp3", T.p5 - 0.12, 0, { techo: -44 });
s("sfx/bsb-pala.wav", T.p5 + 0.15, 0, { techo: -44, dur: 1.3, fin: 0.2 });
s("sfx/bsb-camion.wav", T.p5 + 0.2, 0, { techo: -43, dur: r2(P1 - T.p5 - 0.2), fi: 0.2, fin: 0.5, lp: 1200 });
voz("t9", T.t9, -1);
pop(T.rotP5, -40); for (let k = 1; k < 3; k++) tic(T.rotP5 + k * 0.18, -44);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -42 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -38, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.04 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -42, sinDuck: true, sinHueco: true });
for (const d of [0.02, 0.62, Number(process.env.MAS ?? 1.5)]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.3, 0, { techo: -44 });
// ---- parte 2 ----
{ const LL = r2(durWav("assets/bgm/pizzicato-lleno.wav") - 1.0), t2 = r2(P2 + LL - 0.35), t3 = r2(t2 + LL - 0.35);
  s("bgm/pizzicato-lleno.wav", P2, 0, { desde: 1.0, dur: LL, fi: 0.4, fin: 0.35, techo: -38 });
  s("bgm/pizzicato-lleno.wav", t2, 0, { desde: 1.0, dur: r2(Math.min(LL, DUR - t2)), fi: 0.35, fin: 0.35, techo: -38 });
  if (t3 < DUR - 0.5) s("bgm/pizzicato-lleno.wav", t3, 0, { desde: 1.0, dur: r2(DUR - t3), fi: 0.35, fin: 0.5, techo: -38 }); }
// Q1 · el mostrador de tarde: "¿Dirección?" / "Después del eucalipto." / "Mandame la ubicación."; la tablet: el pin cae
s("sfx/zumbido.wav", P2, 0, { loop: true, dur: r2(T.q2c - P2), fi: 0.1, fin: 0.2, techo: -48, lp: 700 });
calle(P2, T.q2c, -48);
voz("g11", T.g11, -1);
voz("m12", T.m12, -1);
voz("g13", T.g13, -1);
s("sfx/vibra.wav", T.g13 + LEN.g13 - 0.1, 0, { techo: -44, dur: 0.35, fin: 0.1 });   // Mónica manda la ubicación
whoosh(T.q1t - 0.04, -48); toque(T.q1t + 0.1, -42);
s("sfx/whoosh-short.mp3", T.pin - 0.15, 0, { techo: -45, vel: 1.3 }); ding(T.pin + 0.12, -40); pop(T.rotQ1, -43);
toque(T.agendada - 0.08, -42); ding(T.agendada + 0.02, -41);
// Q2c · martes 8:00: la notificación ("Tu pedido salió · Llega 10:40"), el camioncito que avanza en el mapa
whoosh(T.q2c - 0.05, -46); noti(T.llega, -40); pop(T.rotQ2, -43);
// Q2m · la obra: Mónica avisa; Pepe se levanta y suelta la pala
viento(T.q2m, T.q3, -48); s("sfx/pajaro.wav", T.q2m + 0.2, 0, { techo: -47, dur: 1.5, fin: 0.4 });
whoosh(T.q2m - 0.05, -48);
voz("m14", T.m14, -1);
voz("p15", T.p15, -1);
s("sfx/madera-golpe.wav", fin("p15") + 0.05, 0, { techo: -45, dur: 0.25, fin: 0.06 });   // la pala contra la pared
// Q3 · el camino: el camión llega, viento en los eucaliptos, el pin; "Era este eucalipto."
s("sfx/whoosh.mp3", T.q3 - 0.15, 0, { techo: -45, vel: 0.85 });
viento(T.q3, T.q4, -45);
s("sfx/bsb-camion.wav", T.q3, 0, { techo: -44, dur: r2(T.q4 - T.q3), fi: 0.2, fin: 0.3, lp: 1100 });
ding(T.q3 + 0.35, -42); pop(T.rotQ3, -43);
whoosh(T.q3c - 0.05, -48);
voz("c16", T.c16, -1);
// Q4 · la obra: la batea hidráulica y la arena que cae, la firma, el obturador; el celular de Mónica: "Entregado"
whoosh(T.q4 - 0.05, -46);
s("sfx/bsb-descarga.wav", T.descarga, 0, { techo: -40, dur: 1.9, fi: 0.05, fin: 0.35 });
s("sfx/k-tierra-4.wav", T.descarga + 0.6, 0, { techo: -44 });
toque(T.firma, -43); s("sfx/birome.wav", T.firma + 0.05, 0, { techo: -47, dur: 0.4, fin: 0.1, hp: 900 });
s("sfx/bsb-foto.wav", T.foto - 0.02, 0, { techo: -40 });
whoosh(T.q4i - 0.04, -46); noti(T.entregado, -40); pop(T.rotQ4, -43);
// Q5 · el mostrador: Tito, los codos; "Ya no. Mandame la ubicación."; el panel
s("sfx/zumbido.wav", T.q5, 0, { loop: true, dur: r2(DUR - T.q5), fi: 0.1, fin: 0.2, techo: -48, lp: 700 });
calle(T.q5, DUR, -48);
whoosh(T.q5 - 0.05, -47); s("sfx/madera-golpe.wav", T.q5 + 0.04, 0, { techo: -45, dur: 0.3, fin: 0.08 });
voz("t17", T.t17, -1);
voz("g18", T.g18, -1);
whoosh(T.q5i - 0.04, -47); for (let k = 0; k < 5; k++) tic(T.q5i + 0.12 + k * 0.09, -46); ding(T.q5i + 0.6, -41); pop(T.rotQ5, -43);
// C · Gustavo a cámara: pop en REPARTO, la línea chica
whoosh(T.c - 0.06, -47);
voz("g19", T.g19, -1, { fin: 0.1 });
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.m1, T.m1 + CORTE.m1, T.g2, T.c3, T.c3 + CORTE.c3, T.g4, T.c5, T.m6, T.g7, T.m8, T.t9, T.g11, T.m12, T.g13, T.m14, T.p15, T.c16, T.t17, T.t17 + CORTE.t17, T.g18, T.g18 + CORTE.g18]) pop(t - 0.04, -45);
