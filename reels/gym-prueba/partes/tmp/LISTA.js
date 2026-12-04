const grillos = (a, b, techo = -46) => s("sfx/grillos.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.15, fin: 0.15, techo, lp: 3500 });
const ring = (t, dur, techo = -44) => s("sfx/bsb-ring.wav", t, 0, { desde: 0.2, dur, fin: 0.08, techo, lp: 1800, hp: 400 });
// ---- parte 1 ----
// P1 · la recepción de noche: el ventilador y la música de spinning apagada detrás de la puerta (la última clase)
s("sfx/ventilador.wav", 0, 0, { loop: true, dur: r2(T.p4 + 0.05), fi: 0.05, fin: 0.1, techo: -47, lp: 900 });
MUS(0, T.p4, { lp: 650, fi: 0.05, techo: -44 });
voz("m1", T.m1, -1);
// el teléfono del otro lado: atiende, el taller detrás (la pistola neumática, lejos), "Gomería, buenas."; el bip de cortar
s("sfx/k-metal-click.wav", T.g2 - 0.18, 0, { techo: -46, lp: 2500 });
s("sfx/bsb-neumatica.wav", T.g2 - 0.1, 0, { desde: 0.25, dur: 1.4, fi: 0.05, fin: 0.3, techo: -45, lp: 2200, hp: 300 });
voz("g2", T.g2, -1, { lp: 3400, hp: 300 });
voz("m3", T.m3, -1);
s("sfx/k-tono.wav", T.cuelga, 0, { dur: 0.35, fin: 0.1, techo: -44 });
// P2 · el flashback: la birome sobre el papel, la botella que pasa de mano (pop), "¡Me mató!", el "toc" sobre la planilla
whoosh(T.p2 - 0.04, -46);
s("sfx/birome.wav", T.p2 + 0.02, 0, { techo: -42, dur: 0.5, fin: 0.12, hp: 300 });
s("sfx/k-cloth_1.wav", T.da, 0, { techo: -46, dur: 0.3, fin: 0.1 });
voz("f4", T.f4, -1);
s("sfx/k-plastico.wav", T.apoya, 0, { techo: -41 });
s("sfx/gota.wav", T.levanta - 0.05, 0, { techo: -46 });
// P3 · la planilla: papel, los círculos (birome), los rótulos
papel(T.p3 - 0.02, -43, 0.5);
s("sfx/birome.wav", T.circ, 0, { techo: -44, dur: 0.45, fin: 0.1, hp: 300 });
pop(T.rot3a, -42); pop(T.rot3b, -42); pop(T.rot3c, -42);
// P4 · la vereda de noche: la puerta de vidrio, la calle, los grillos, la música de la clase de enfrente apagada por el vidrio
s("sfx/puerta-abre.wav", T.p4 - 0.02, 0, { techo: -44, dur: 0.6, fin: 0.15 });
calle(T.p4, P1, -46); grillos(T.p4, P1, -47);
s("bgm/spinning.mp3", T.p4, 0, { desde: 30, dur: r2(P1 - T.p4), fi: 0.2, fin: 0.2, techo: -44, lp: 500 });
voz("m5", T.m5, -1);
voz("g6", T.g6, -1);
voz("m7", T.m7, -1);
voz("g8", T.g8, -1);
s("sfx/sorbo.wav", T.toma + 0.1, 0, { techo: -45, dur: 0.6, fin: 0.15 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -42 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -38, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.04 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -42, sinDuck: true, sinHueco: true });
for (const d of [0.02, 0.6, Number(process.env.MAS ?? 1.45)]) pop(P1 + d + 0.02, -44);   // un pop por renglón del cartel
s("sfx/whoosh.mp3", P2 - 0.3, 0, { techo: -44 });
// ---- parte 2 ----
// Q1 · lo de Vera: la música de la clase abierta, el murmullo; el mismo audio de Flor; la tablet: teclas y el ding de Guardado
MUS(P2, T.q2, { lp: 2600, techo: -41, fi: 0.3 });
s("sfx/bsb-murmullo.wav", P2, 0, { desde: 12, dur: r2(T.q2 - P2), fi: 0.2, fin: 0.2, techo: -48, lp: 2500 });
voz("f4", T.f4b, -1);
whoosh(T.q1i - 0.04, -48); pop(T.rotQ1, -43);
for (let t = T.q1i + 0.1, i = 0; t < T.guarda - 0.12; t += 0.08, i++) tecla(t, -42);
toque(T.guarda - 0.04, -40); ding(T.guarda + 0.05, -40);
// Q2 · jueves: arriba la recepción vacía (el ventilador), abajo la oficina; vibra; "Ah, mirá. Se acordaron."; el chat
s("sfx/ventilador.wav", T.q2, 0, { loop: true, dur: r2(T.q2f - T.q2), fi: 0.05, fin: 0.1, techo: -47, lp: 900 });
s("sfx/bsb-cafeteria.wav", T.q2, 0, { desde: 22, dur: r2(T.q3 - T.q2), fi: 0.15, fin: 0.15, techo: -50, lp: 2000 });
whoosh(T.q2 - 0.05, -48); pop(T.rotQ2n, -45);
noti(T.vibra + 0.2, -41);
s("sfx/whoosh-short.mp3", T.q2f - 0.05, 0, { techo: -47 });
voz("f10", T.f10, -1);
whoosh(T.q2c - 0.04, -48); pop(T.rotQ2, -43);
toque(T.toca, -39); s("sfx/whoosh.mp3", T.toca + 0.03, 0, { techo: -45, vel: 1.5, dur: 0.4, fin: 0.1 }); ding(T.reserva + 0.05, -41);
// Q3 · viernes: la lista, el toque en Llamar, el tono de llamada, "¿Pilar?…", la respuesta (muda) y el tilde
MUS(T.q3, T.q4, { lp: 2400, techo: -43, fi: 0.2 });
whoosh(T.q3 - 0.05, -47); pop(T.rotQ3, -43);
toque(T.llamar, -39);
s("sfx/k-dos-tonos.wav", T.llamar + 0.12, 0, { techo: -45, dur: 0.5, fin: 0.12, lp: 2500 });
voz("v11", T.v11, -1);
pop(T.pilar - 0.02, -43); ding(T.anoto, -41);
// Q4 · la pantalla partida: arriba la birome roja, abajo un tic por fila del panel
whoosh(T.q4 - 0.04, -46);
s("sfx/birome.wav", T.cuenta, 0, { techo: -44, dur: 0.6, fin: 0.12, hp: 300 });
T.filas.forEach((t, i) => { tic(t, -46); if (i === 1) s("sfx/cero.mp3", t + 0.05, 0, { techo: -44 }); });
pop(T.rotQ4, -43);
// Q5 · adentro de lo de Vera: la clase (música abierta, un kettlebell que se apoya), "Linda botella." / "Me la regaló…"
MUS(T.q5, T.c2, { lp: 2600, techo: -42, fi: 0.2 });
s("sfx/bsb-murmullo.wav", T.q5, 0, { desde: 20, dur: r2(T.c - T.q5), fi: 0.2, fin: 0.2, techo: -49, lp: 2500 });
whoosh(T.q5 - 0.05, -47);
s("sfx/k-metal-pesado-0.wav", T.q5 + 0.15, 0, { techo: -46 });
voz("v12", T.v12, -1);
voz("f13", T.f13, -1);
s("sfx/k-cloth_2.wav", T.saluda, 0, { techo: -47, dur: 0.35, fin: 0.1 });
// C · Vera a cámara: pop en PRUEBA · C2 Mauro: las teclas del celular, el "fiu" del comentario, "Prueba.", la línea chica
whoosh(T.c - 0.05, -47);
voz("v14", T.v14, -1);
pop(T.palabra + 0.02, -40);
s("sfx/ventilador.wav", T.c2, 0, { loop: true, dur: r2(DUR - T.c2), fi: 0.05, fin: 0.2, techo: -47, lp: 900 });
whoosh(T.c2 - 0.05, -47);
for (let t = T.tipea, i = 0; t < T.envia - 0.06; t += 0.08, i++) tecla(t, -43);
s("sfx/whoosh.mp3", T.envia, 0, { techo: -45, vel: 1.5, dur: 0.4, fin: 0.1 });
voz("m15", T.m15, -1);
pop(T.cierre + 0.05, -45);
// pop suave en la entrada de cada burbuja (y de cada etapa de las líneas en varios tiempos)
for (const t of [T.m1, T.m1 + CORTE.m1[0], T.g2, T.m3, T.f4, T.m5, T.g6, T.g6 + CORTE.g6[0], T.m7, T.g8, T.f4b, T.f10, T.v11, T.v12, T.f13]) pop(t - 0.04, -45);
