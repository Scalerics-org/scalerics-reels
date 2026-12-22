const birome = (t, dur = 0.5, techo = -40) => s("sfx/birome.wav", t, 0, { techo, dur, fin: 0.05 });
// ganancia de cada línea para que todas suenen parejas (partes/ganancias.json: lo escribe partes/nivelar.py)
const GAN = fs.existsSync("partes/ganancias.json") ? JSON.parse(fs.readFileSync("partes/ganancias.json", "utf8")) : {};
const NIV = (k) => GAN[k] ?? -1;
const tecla = (t, techo = -43) => s("sfx/key-press.mp3", t, 0, { desde: 0.1, techo, dur: 0.15, fin: 0.05 });
const papel = (t, techo = -40, dur = 0.6) => s("sfx/papel.wav", t, 0, { desde: 0.38, techo, dur, fin: 0.12 });   // el archivo tiene 0,4 s mudos al principio
const paj = (a, b, techo = -47) => s("sfx/pajaro.wav", a, 0, { techo, dur: r2(Math.min(b - a, 2.4)), fin: 0.4 });
const galpon = (a, b) => { s("sfx/zumbido.wav", a, 0, { loop: true, dur: r2(b - a + 0.02), fi: 0.05, fin: 0.08, techo: -49, lp: 700 }); calle(a, b, -49); };
// la baldosa que se apoya: el deslizamiento (cerámica sobre cerámica) y el apoyo seco (Freesound, CC0: fuentes.md)
const baldosa = (t, techo = -33) => { t -= 0.01; s("sfx/fs-baldosa-raspa.wav", t - 0.22, 0, { techo: techo - 7, dur: 0.3, fin: 0.08 }); s("sfx/fs-ceramica-apoya.wav", t - 0.12, 0, { techo, pico: -9 }); s("sfx/bsb-ladrillo.wav", t - 0.02, 0, { techo: techo - 7, dur: 0.35, fin: 0.12 }); };
// el ambiente del living: la calle lejos por la ventana, continuo aunque la música se corte
const living = (a, b) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a + 0.04), fi: 0.05, fin: 0.05, techo: -55, lp: 1000, sinDuck: true, sinHueco: true });
living(0, T.p1g); living(T.p1m, T.p1c); living(T.p2, P1); living(P2, T.q2); living(T.q3, T.q3g); living(T.q3m, T.q3h); living(T.q4, T.c);
// ---- parte 1 ----
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p2r + 0.04), fin: 0.12, techo: -38 });   // baja en la pausa de "Es prima."
paj(0.3, 2.4); galpon(T.p1g, T.p1m); paj(T.p1m + 0.2, T.p1c);
voz("m1", T.m1, NIV("m1")); whoosh(T.p1g - 0.04, -47); voz("g2", T.g2, NIV("g2")); whoosh(T.p1m - 0.04, -47); voz("m3", T.m3, NIV("m3"));
whoosh(T.p1z - 0.06, -44); pop(T.rot1 + 0.02, -40); for (let k = 1; k < 4; k++) tic(T.rot1 + k * 0.16, -44);
papel(T.p1c - 0.02, -41, 0.35); birome(T.raya1, 0.14); birome(T.raya2, 0.14);
// P2 · al otro día
whoosh(T.p2 - 0.05, -46); paj(T.p2 + 0.1, T.p2z); s("sfx/k-cloth_1.wav", T.p2 + 0.15, 0, { techo: -46 });
baldosa(T.clac, -34);
whoosh(T.p2z - 0.04, -46); s("sfx/k-dos-tonos.wav", T.p2z + 0.3, 0, { techo: -42 });
voz("g4", T.g4, NIV("g4"));
paj(T.p2r - 0.05, T.p2e, -44);   // la pausa: solo el pájaro
voz("m5", T.m5, NIV("m5"));
s("bgm/pizzicato.wav", T.p2e, 0, { desde: 2.0, dur: r2(T.p4m - T.p2e), fi: 0.12, fin: 0.03, techo: -39 });   // corta seca antes de "No lo muevas."
whoosh(T.p2e - 0.04, -46); s("sfx/bsb-cajon-madera.wav", T.p2e + 0.02, 0, { techo: -46, dur: 0.35, fin: 0.12 });
voz("g6", T.g6, NIV("g6"));
// P3 · las botas
whoosh(T.p3 - 0.04, -48); voz("p7", T.p7, NIV("p7"));
whoosh(T.p3b - 0.04, -47); s("sfx/paso-2.wav", T.pisa2, 0, { techo: -35 });
s("sfx/k-cloth_2.wav", T.p3k + 0.05, 0, { techo: -46 });
// P4 · tres meses después
s("sfx/whoosh.mp3", T.p4 - 0.12, 0, { techo: -40 });
voz("t8", T.t8, NIV("t8"));
paj(T.p4p - 0.1, T.p4b, -45);
voz("m9", T.m9, NIV("m9"));
s("sfx/k-cloth_1.wav", T.sube - 0.04, 0, { techo: -42 }); s("sfx/k-creak.wav", T.sube + 0.05, 0, { techo: -46, dur: 0.4, fin: 0.1 }); s("sfx/paso-1.wav", T.baja + 0.12, 0, { techo: -35 });
pop(T.rot4 + 0.02, -39); for (let k = 1; k < 3; k++) tic(T.rot4 + k * 0.18, -44);
s("bgm/pizzicato.wav", T.p4q, 0, { desde: 5.0, dur: r2(P1 - T.p4q), fi: 0.1, fin: 0.1, techo: -42 });
s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: 0.6, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -40 });
s("voice/narrador.wav", P1 + 0.04, 0.5, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.04 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.02, 0.5, MAS]) pop(P1 + d + 0.02, -43);
s("sfx/whoosh.mp3", P2 - 0.25, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 0.8, dur: r2(T.c - P2 + 0.05), fi: 0.4, fin: 0.1, techo: -38 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
// Q1 · la cinta, la calculadora, la partida, la compra
paj(P2 + 0.2, T.q1i); s("sfx/bsb-cinta.wav", P2 - 0.05, 0, { techo: -42, dur: 0.5, fin: 0.15 });
voz("p11", T.p11, NIV("p11"));
whoosh(T.q1i - 0.04, -46); tecla(T.tec1); tecla(T.tec2); pop(T.cortes, -43); tic(T.caj11, -40); tic(T.caj12, -40); tic(T.caj13, -39); ding(T.caj13 + 0.04, -39);
voz("m12", T.m12, NIV("m12")); whoosh(T.q1p - 0.04, -48); voz("p13", T.p13, NIV("p13"));
s("sfx/bsb-cinta.wav", T.enrolla, 0, { techo: -41, dur: 0.6, fin: 0.15, vel: 1.3 });
whoosh(T.q1j - 0.04, -46); pop(T.rotQ1, -42); toque(T.compra, -37); ding(T.reserva + 0.03, -38);
// Q2 · el mostrador: el pedido, la pila, 21 → 8
galpon(T.q2, T.q3); whoosh(T.q2 - 0.04, -47); s("sfx/ding.mp3", T.pedido, 0, { techo: -39, dur: 0.8, fin: 0.3 });
s("sfx/bsb-cajon-madera.wav", T.palmea, 0, { techo: -40, dur: 0.35, fin: 0.12 }); voz("g14", T.g14, NIV("g14"));
whoosh(T.q2t - 0.04, -47); for (let k = 0; k < 5; k++) tic(T.baja8 - 0.24 + k * 0.06, -43); ding(T.baja8 + 0.05, -40);
// Q3 · la última baldosa: clac, la maza
whoosh(T.q3 - 0.05, -46); baldosa(T.clac2, -34); s("sfx/madera-golpe.wav", T.maza - 0.02, 0, { techo: -39, dur: 0.3, fin: 0.1 });
paj(T.q3 + 0.9, T.q3g); voz("m15", T.m15, NIV("m15")); galpon(T.q3g, T.q3m); whoosh(T.q3g - 0.04, -48); voz("g16", T.g16, NIV("g16"));
whoosh(T.q3m - 0.04, -48); voz("m17", T.m17, NIV("m17")); galpon(T.q3h, T.q4); voz("g18", T.g18, NIV("g18"));
// Q4 · tres meses después
s("sfx/whoosh.mp3", T.q4 - 0.12, 0, { techo: -41 }); voz("t8", T.t8b, NIV("t8"));
s("sfx/k-cloth_2.wav", T.q4p + 0.02, 0, { techo: -43 }); s("sfx/sorbo.wav", T.q4p - 0.28, 0, { techo: -40, dur: 0.6, fin: 0.12 });
voz("p19", T.p19, NIV("p19")); whoosh(T.q4m - 0.04, -48); voz("m20", T.m20, NIV("m20"));
whoosh(T.q4i - 0.04, -46); pop(T.rotQ4, -42); toque(T.compra2, -37); ding(T.reserva2 + 0.03, -38);
// C
galpon(T.c, DUR); whoosh(T.c - 0.06, -46); voz("g21", T.g21, NIV("g21")); pop(T.palabra + 0.02, -40); pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja
for (const t of [T.g2, T.m3, T.g4, T.m5, T.g6, T.p7, T.t8, T.t8 + CORTE.t8, T.m9, T.p11, T.m12, T.m12 + CORTE.m12, T.p13, T.g14, T.g14 + CORTE.g14, T.m15, T.g16, T.m17, T.g18, T.t8b, T.t8b + CORTE.t8, T.p19, T.m20]) pop(t - 0.04, -44);
