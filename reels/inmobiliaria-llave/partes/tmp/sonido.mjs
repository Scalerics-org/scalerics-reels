// ---- parte 1 ----
// ambiente: la calle (portal) y la calle con pájaros (Carrasco); en la oficina, el zumbido bajo
const calle = (a, b, desde = 0, techo = -50) => s("sfx/calle.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.05, fin: 0.12, techo, hp: 75 });
const amb = (a, b, desde = 0, techo = -54) => s("sfx/zumbido.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.05, fin: 0.2, techo, lp: 600 });
const llaves = (t, techo = -40, o = {}) => s("sfx/llaves.wav", t, 0, { techo, ...o });
const pip = (t, techo = -40) => s("sfx/bsb-pip.wav", t, 0, { techo });
const tick = (t, techo = -40) => s("sfx/k-tick-1.wav", t, 0, { techo });
calle(0, T.p2, 0); calle(T.p3, P1, 6);
calle(T.p2, T.p3, 3, -53); s("sfx/pajaro.wav", T.p2 + 0.2, 0, { techo: -46, fin: 0.4 });
s("sfx/auto-pasa.wav", T.p3 + 0.3, 0, { techo: -50, fin: 0.6 }); s("sfx/auto-pasa.wav", T.p4g - 0.6, 0, { techo: -52, fin: 0.6, vel: 0.92 });
// la música: baja 0,5 s antes de "La puerta." (no se corta), queda baja en el remate y corta seca en el stinger
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(P1 + 0.02), fin: 0.03, techo: -33, duck: [[r2(T.d4 - 0.85), r2(T.d4 + LEN.d4 + 0.3), 0.75]] });
// P1 · el celular al bolsillo; "¿Y la llave?" / "La tiene Romina. Ya viene."; el rótulo
s("sfx/k-cloth_1.wav", 0.02, 0, { techo: -46 });
voz("a1", T.a1);
voz("d1", T.d1);
tick(T.rotR, -42);
// P2 · el corte a Carrasco; el llavero; el inserto de la etiqueta; "¡Esa!" por el altavoz; "¿Punta Carretas o Paso Carrasco?"
s("sfx/whoosh-short.mp3", T.p2 - 0.05, 0, { techo: -44 });
llaves(T.p2 + 0.02, -38);
voz("r1", T.r1);
s("sfx/whoosh-short.mp3", T.p2i - 0.05, 0, { techo: -46 }); tick(T.p2i + 0.05, -40); llaves(T.p2i + 0.02, -44, { dur: 0.6, fin: 0.2 });
s("sfx/whoosh-short.mp3", T.p2b - 0.04, 0, { techo: -48 });
voz("d2", T.d2, -2);
voz("r2", T.r2);
llaves(T.r2 + 0.25, -44, { dur: 0.7, fin: 0.25 });
// P3 · 10:40: "Tenemos otra a las once."; se van (pasos)
s("sfx/whoosh-short.mp3", T.p3 - 0.05, 0, { techo: -46 });
s("sfx/k-cloth_1.wav", T.p3 + 0.1, 0, { techo: -46 });
voz("a2", T.a2);
tick(T.rotMA, -42);
pasos(T.seVan, T.p4 - 0.05, 6, -46);
// P4 · 10:55: Romina llega corriendo (pasos rápidos, el llavero sacudido); "¡Llegué! ¿Y ellos?" / "Se fueron." / "¿Les mostraste algo?"
s("sfx/whoosh-short.mp3", T.p4 - 0.05, 0, { techo: -46 });
pasos(T.p4 + 0.05, T.r3 + 0.35, 6, -44);
llaves(T.p4 + 0.15, -40, { dur: 0.8, fin: 0.3 });
voz("r3", T.r3);
voz("d3", T.d3);
s("sfx/whoosh-short.mp3", T.p4r - 0.04, 0, { techo: -50 });
voz("r4", T.r4);
s("sfx/whoosh-short.mp3", T.p4d - 0.04, 0, { techo: -52 });
voz("d4", T.d4);
// los rótulos (nada encima del remate)
tick(T.rotP, -40); tick(T.rotP2, -40);
// P5 · el portal se abre desde adentro; Ramón y su llavero del cinturón (más grave); el stinger
s("sfx/whoosh-short.mp3", T.p5 - 0.04, 0, { techo: -48 });
s("sfx/puerta-abre.wav", T.abre, 0, { techo: -38 });
llaves(T.abre + 0.25, -44, { vel: 0.8, lp: 3000 });
voz("ra", T.ra);
s("sfx/whoosh-short.mp3", T.p5b - 0.04, 0, { techo: -50 });
tick(T.rotC, -42);
s("sfx/whoosh-short.mp3", T.p5c - 0.04, 0, { techo: -50 });
llaves(T.p5c + 0.15, -46, { dur: 0.5, fin: 0.2 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.04 + LEN.nar + 0.45)]);
for (const d of [0.12, 0.45, 0.95, 1.4]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.6, fin: 0.8, techo: -37 });
amb(P2, T.q1b); calle(T.q1b, T.q2, 9, -53); amb(T.q2, T.q3); calle(T.q3, T.q4, 2); amb(T.q4, DUR);
// Q1 · el celular de Diego: los campos, Guardar, el aviso, "La tiene Romina.", pedirle que la devuelva
s("sfx/whoosh.mp3", T.q1i - 0.1, 0, { techo: -42 });
T.campo.forEach((t) => pop(t, -42));
toque(T.guarda, -36); s("sfx/k-tono.wav", T.aviso, 0, { techo: -40 });
voz("d1c", T.d1c);
pop(T.rotQ1, -42);
toque(T.pide, -36); ding(T.enviado, -37);
// Q1b · Carrasco: vibra el celular de Romina; el aviso; el llavero; la etiqueta nueva; "Dice «Punta Carretas». Entero."
s("sfx/whoosh-short.mp3", T.q1b - 0.05, 0, { techo: -46 });
vibra(T.vibra, -35, 0.35); noti(T.vibra + 0.06, -36);
s("sfx/whoosh-short.mp3", T.q1bi - 0.05, 0, { techo: -46 });
s("sfx/whoosh-short.mp3", T.q1be - 0.05, 0, { techo: -46 }); llaves(T.q1be - 0.02, -42, { dur: 0.7, fin: 0.25 }); pop(T.q1be + 0.08, -42);
voz("r5", T.r5);
s("sfx/whoosh-short.mp3", T.q1bf - 0.04, 0, { techo: -50 });
// Q2 · el tablero: la llave al gancho, el escaneo (pip + ding); el sábado: la retira y escanea
s("sfx/whoosh-short.mp3", T.q2 - 0.05, 0, { techo: -46 });
s("sfx/k-metal-click.wav", T.cuelga, 0, { techo: -40 }); pip(T.escanea, -38);
s("sfx/whoosh-short.mp3", T.q2i - 0.05, 0, { techo: -48 }); ding(T.devuelta, -38); pop(T.reservada, -42); pop(T.rotQ2, -42);
s("sfx/whoosh.mp3", T.q2s - 0.08, 0, { techo: -42 });
s("sfx/k-metal-click.wav", T.saca, 0, { techo: -40 }); llaves(T.saca + 0.05, -46, { dur: 0.5, fin: 0.2 }); pip(T.escanea2, -38);
s("sfx/whoosh-short.mp3", T.q2si - 0.05, 0, { techo: -48 }); ding(T.retirada, -38);
// Q3 · el mismo portal: "¿Y la llave?" / "Acá." (tintinea); abre el portal; entran; el ascensor lejos
s("sfx/whoosh-short.mp3", T.q3 - 0.05, 0, { techo: -46 });
voz("a1", T.a1b);
llaves(T.levanta, -38, { dur: 0.8, fin: 0.3 });
voz("d5", T.d5);
s("sfx/puerta-abre.wav", T.abre2, 0, { techo: -40 });
pasos(T.entran, T.q4 - 0.1, 4, -46);
s("sfx/elevador.wav", T.entran + 0.1, 0, { techo: -52, dur: 1.2, fin: 0.4, lp: 2500 });
// Q4 · la oficina: pasos de Diego; "¿Les mostraste algo?" / "Todo. El lunes firman."; cuelga (click + pip); el panel
s("sfx/whoosh-short.mp3", T.q4 - 0.05, 0, { techo: -46 });
pasos(T.q4 + 0.05, T.r4b + 0.3, 3, -46);
voz("r4", T.r4b);
s("sfx/whoosh-short.mp3", T.q4d - 0.04, 0, { techo: -50 });
voz("d6", T.d6);
s("sfx/k-metal-click.wav", T.pip - 0.12, 0, { techo: -42 }); pip(T.pip, -40);
s("sfx/whoosh.mp3", T.q4i - 0.08, 0, { techo: -42 });
T.num.forEach((t) => tick(t, -40)); pop(T.fila, -42);
s("sfx/cero.mp3", T.reserv, 0, { techo: -36 }); ding(T.comV, -37);
// Z · el cierre: Silvana a cámara; pop en la tarjeta; la línea chica
s("sfx/whoosh-short.mp3", T.z - 0.06, 0, { techo: -46 });
voz("s1", T.s1);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
