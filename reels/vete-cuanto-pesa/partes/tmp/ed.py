import re
s=open('gen.mjs').read()
a=s.index('// Voces (assets/voice'); b=s.index('// ---------- envolventes de las voces')
s=s[:a]+'''// Voces (assets/voice, partes/procesar.sh). i1 suena cuatro veces; g2, g5 y g7, dos: el mismo audio en la parte 1 y en la 2.
const VOCES = ["i1", "g2", "i3", "g4", "g5", "i6", "g7", "b8", "g9", "b10", "i12", "g13", "i14", "b15", "w16", "w17", "g18", "i19"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// ---- parte 1 ----
// P1 la balanza: la pregunta, "Ochenta.", la cuenta (total, persona, resultado) · P1i Inés "¿Quince?" · P1k Coco "¿Coco?" · P1g "Es el pelo.", la pausa, "Ochenta y nueve." · P1f la cuenta corregida
T.i1 = 0.12; T.g2 = r2(T.i1 + LEN.i1 + 0.22); T.cu1 = [r2(T.g2 + 0.12), r2(T.g2 + 0.4), r2(T.g2 + LEN.g2 + 0.12)]; T.p1i = r2(T.cu1[2] + 0.5); T.i3 = r2(T.p1i + 0.1); T.p1k = r2(T.i3 + 0.8);
T.p1g = r2(T.i3 + LEN.i3 + 0.08); T.g4 = r2(T.p1g + 0.12); T.calla = r2(T.g4 + LEN.g4 + 0.02); T.g5 = r2(T.calla + 1.1); T.p1f = r2(T.g5 + LEN.g5 + 0.06); T.cu2 = r2(T.p1f + 0.08); T.i6 = r2(T.p1f + 0.22);
// P2 el mostrador · P2g "¿Yo? Ah… Quince." · P2c la mano empuja la caja
T.p2 = r2(T.i6 + LEN.i6 + 0.12); T.g7 = r2(T.p2 + 0.12); T.b8 = r2(T.g7 + LEN.g7 + 0.1); T.p2g = r2(T.b8 + LEN.b8 + 0.04); T.g9 = r2(T.p2g + 0.12); T.g9b = r2(T.g9 + 0.8); T.p2c = r2(T.g9 + LEN.g9 + 0.02);
// P3 vuelve abierta: cae en la pila; el rótulo por renglones
T.p3 = r2(T.p2c + 0.8); T.cae = r2(T.p3 + 0.36); T.ren = [0.12, 0.42, 0.74].map((d) => r2(T.p3 + d));
// P4 el mismo encuadre: ahora se pesa Bruno · P4i Inés mira a cámara
T.p4 = r2(T.ren[2] + 1.84); T.i1b = r2(T.p4 + 0.1); T.b10 = r2(T.i1b + LEN.i1 + 0.22); T.cu3 = [r2(T.b10 + 0.12), r2(T.b10 + 0.38), r2(T.b10 + LEN.b10 + 0.1)]; T.p4i = r2(T.cu3[2] + 0.68);
const P1 = r2(T.p4i + 0.62);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + LEN.nar + 0.3);
// ---- parte 2 ----
// Q1 la misma escena con la tablet · Q1t "¿Seguro?" · Q1m Inés le muestra la tablet · Q1g "Ochenta y nueve." · Q1u guardado
T.i1c = r2(P2 + 0.12); T.g2b = r2(T.i1c + LEN.i1 + 0.16); T.q1t = r2(T.g2b + LEN.g2 + 0.08); T.seg = r2(T.q1t + 0.5); T.q1m = r2(T.q1t + 1.62); T.i12 = r2(T.q1m + 0.12); T.q1g = r2(T.i12 + LEN.i12 + 0.06); T.g5b = r2(T.q1g + 0.42); T.q1u = r2(T.g5b + LEN.g5 + 0.06); T.guarda = r2(T.q1u + 0.3);
// Q1b en confianza
T.q1b = r2(T.q1u + 1.36); T.g13 = r2(T.q1b + 0.16); T.i14 = r2(T.g13 + LEN.g13 + 0.1);
// Q2 el mostrador · Q2f la ficha · Q2c "Esta."
T.q2 = r2(T.i14 + LEN.i14 + 0.34); T.g7b = r2(T.q2 + 0.12); T.q2f = r2(T.g7b + LEN.g7 + 0.06); T.b15 = r2(T.q2f + 0.86); T.q2c = r2(T.b15 + 0.98); T.rq2 = r2(T.q2c + 0.42); T.cero = r2(T.rq2 + 0.36);
// Q3 el celular de Walter
T.q3 = r2(T.rq2 + 1.5); T.toca = r2(T.q3 + 1.92);
// Q4 Walter y Simón · Q4g "Sumale nueve." · Q4f la cuenta se corrige
T.q4 = r2(T.q3 + 2.75); T.w16 = r2(T.q4 + 0.16); T.i1d = r2(T.w16 + LEN.w16 + 0.12); T.w17 = r2(T.i1d + LEN.i1 + 0.2); T.cu4 = [r2(T.w17 + 0.1), r2(T.w17 + 0.34), r2(T.w17 + LEN.w17 + 0.1)]; T.pau = r2(T.cu4[2] + 0.06); T.q4g = r2(T.cu4[2] + 0.62); T.g18 = r2(T.q4g + 0.46); T.q4f = r2(T.g18 + LEN.g18 + 0.12); T.cu5 = r2(T.q4f + 0.3); T.rq4 = r2(T.cu5 + 0.4);
// C Inés a cámara, la balanza vacía atrás
T.c = r2(T.rq4 + 1.22); T.i19 = r2(T.c + 0.06);
const DUR = Math.ceil((Math.ceil((T.i19 + LEN.i19 + 0.3) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 1.6);

'''+s[b:]
s=s.replace('export const BAJA = ${BAJA};\\n','')
s=s.replace('const id = "s00-rubro", ini = 0, dur = r2(T.tac1 - 0.12);','const id = "s00-rubro", ini = 0, dur = r2(T.g2 - 0.1);').replace("// cuando Coco termina de tragar","// cuando Gerardo contesta")
s=s.replace('el cartel "Catorce recordatorios más tarde…"','el cartel "Un historial de peso más tarde…"').replace('["Catorce"]','["Un", "historial"]').replace('["recordatorios"]','["de", "peso"]')
s=s.replace('font: 900 168px/1.1','font: 900 142px/1.1').replace('P .linea.b { font-size: 122px;','P .linea.b { font-size: 176px;').replace('process.env.MAS ?? 1.1','process.env.MAS ?? 1.42').replace('0.55 + (i - nA) * 0.025','0.86 + (i - nA) * 0.03')
s=s.replace('PASTILLA','BALANZA').replace('Cada toma, con su recordatorio','El último peso,<br>en la ficha y en el mostrador')
s=s.replace('top: 1448px; padding: 12px 22px 16px;','top: 1444px; padding: 10px 22px 16px;')
a=s.index('const masca = (t, dur'); b=s.index('// la cama +4 dB')
s=s[:a]+'''const pip = (t, techo = -35) => s("sfx/bsb-pip.wav", t, 0, { techo });   // el visor: siempre el mismo
const cuenta = (L, mal = true) => { tic(L[0], -37, 0); tic(L[1], -37, 0); if (mal) { s("sfx/k-tick-4.wav", L[2], 0, { techo: -33, hp: 500 }); pop(L[2], -38); } };
const caja = (t, techo = -33) => s("sfx/madera-golpe.wav", t, 0, { techo, dur: 0.2, fin: 0.1 });
const papel = (t, techo = -35) => s("sfx/bsb-papel.wav", t, 0, { techo, dur: 0.4, fin: 0.12 });
// ---- parte 1 ---- (la música se corta seca en la pausa de "Es el pelo." y vuelve con la cuenta corregida)
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: T.calla, fin: 0.03, techo: -30 });
s("bgm/pizzicato.wav", T.p1f, 0, { loop: true, desde: 1.0, dur: r2(T.cu3[2] - T.p1f), fi: 0.05, fin: 0.04, techo: -30 });
ambiente(0, P1);
pop(0.04, -38); pip(0.03, -35); tela(0.3, -40); tela(0.95, -40); voz("i1", T.i1); voz("g2", T.g2); cuenta(T.cu1); whoosh(T.p1i); voz("i3", T.i3); tela(T.p1k + 0.05, -39); voz("g4", T.g4); tela(T.calla + 0.32, -38); voz("g5", T.g5);
whoosh(T.p1f); ding(T.cu2 + 0.02, -33); voz("i6", T.i6);
pop(T.p2 + 0.03, -40); whoosh(T.p2); voz("g7", T.g7); voz("b8", T.b8); whoosh(T.p2g); voz("g9", T.g9); tela(T.p2c + 0.02, -38); s("sfx/papel.wav", T.p2c + 0.14, 0, { techo: -36, dur: 0.35, fin: 0.12 }); caja(T.p2c + 0.46, -34);
whoosh(T.p3); caja(T.cae, -32); papel(T.cae + 0.02, -34); T.ren.forEach((a, i) => { pop(a, i === 2 ? -36 : -39); s("sfx/k-tick-2.wav", a, 0, { techo: i === 2 ? -33 : -36, hp: 600 }); });
whoosh(T.p4); pip(T.p4 + 0.05, -35); tela(T.p4 + 0.5, -40); voz("i1", T.i1b); voz("b10", T.b10); cuenta(T.cu3); s("sfx/stinger.wav", T.p4i + 0.02, 0, { techo: -31.5, pico: -7, desde: 1.35, dur: 1.0, fin: 0.35 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -44 });
s("voice/narrador.wav", P1 + 0.05, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.05 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.3, fin: 0.3, techo: -38, sinDuck: true });
for (const d of [0.02, 0.86, 1.42]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ---- (la música: hasta la pausa de Q4 y vuelve con la cuenta corregida)
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.pau - P2), fi: 0.4, fin: 0.03, techo: -30 });
s("bgm/pizzicato.wav", T.cu5, 0, { loop: true, desde: 1.0, dur: r2(DUR - T.cu5), fi: 0.05, fin: 0.35, techo: -30 });
ambiente(P2, DUR);
pip(P2 + 0.04, -35); tela(P2 + 0.5, -41); voz("i1", T.i1c); voz("g2", T.g2b); whoosh(T.q1t); tic(T.q1t + 0.08, -37, 0); s("sfx/k-tick-4.wav", T.seg, 0, { techo: -33, hp: 500 }); pop(T.seg, -36); whoosh(T.q1m); voz("i12", T.i12); tela(T.q1g + 0.1, -39); voz("g5", T.g5b); whoosh(T.q1u); toque(T.guarda - 0.04, -35); ding(T.guarda + 0.02, -32);
tela(T.q1b + 0.05, -39); s("sfx/paso-1.wav", T.q1b + 0.1, 0, { techo: -37 }); voz("g13", T.g13); voz("i14", T.i14); tela(T.i14 + LEN.i14 + 0.02, -39);
pop(T.q2 + 0.03, -40); whoosh(T.q2); voz("g7", T.g7b); toque(T.q2f, -35); ding(T.q2f + 0.22, -35); voz("b15", T.b15); s("sfx/papel.wav", T.q2c + 0.02, 0, { techo: -36, dur: 0.35, fin: 0.12 }); pop(T.rq2, -38); ding(T.cero, -32);
vibra(T.q3 + 0.02, -38, 0.35); noti(T.q3 + 0.08, -34); toque(T.toca - 0.04, -33); pop(T.toca + 0.12, -38); ding(T.toca + 0.14, -35);
whoosh(T.q4); pip(T.q4 + 0.05, -35); voz("w16", T.w16); voz("i1", T.i1d); voz("w17", T.w17); cuenta(T.cu4); tela(T.q4g + 0.05, -40); voz("g18", T.g18); whoosh(T.q4f); pip(T.cu5 - 0.02, -37); ding(T.cu5 + 0.02, -32); pop(T.rq4, -38); toque(T.rq4 + 0.02, -37);
pip(T.c + 0.04, -38); voz("i19", T.i19); pop(T.c + 0.1, -40); pop(T.cierre + 0.05, -42);
'''+s[b:]
s=s.replace('· cierre ${T.cierre}`','· cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`')
open('gen.mjs','w').write(s)
