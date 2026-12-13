s=open("gen.mjs").read()
def R(a,b):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,1)
# --- beats ---
R('T.fichas = [0.06, 0.3, 0.54, 0.78].map((d) => r2(T.p2 + d));\nT.p2b = r2(T.p2 + 1.04);','T.fichas = [0.06, 0.4, 0.74].map((d) => r2(T.p2 + d));   // (r1) tres nombres: Gabriel, Gimena, Gustavo\nT.p2b = r2(T.p2 + 1.1);')
R('T.cae = r2(T.p2b + 0.95); T.rot2 = r2(T.p2b + 1.0);\nT.p3 = r2(T.p2b + 1.85);','T.cae = r2(T.p2b + 0.9); T.rot2 = r2(T.cae + 0.35);   // (r1 S9) el rótulo después del golpe\nT.p3 = r2(T.p2b + 1.9);')
R('T.m6 = r2(Math.max(T.p3d + 0.95, fin("n5") + 0.75));','T.m6 = r2(Math.max(T.p3d + 0.88, fin("n5") + 0.75));')
R('T.p3x = r2(fin("m6") + 0.45);\nT.rot = [r2(T.m6 + 0.5), r2(T.p3x + 0.05), r2(T.p3x + 0.85)];\nT.p4 = r2(T.p3x + 1.72);','T.p3x = r2(fin("m6") + 0.3);\n// (r1 G1) la plata en dos pasos legibles: "La misma rutina hace 8 meses" (≥ 1,4 s, cruza el corte) → "4 se fueron así · $ 7.600 por mes" (≥ 1,4 s)\nT.rot = [r2(T.m6 + 0.4), r2(Math.max(T.m6 + 0.4 + 1.42, T.p3x + 0.3))]; T.rot[2] = T.rot[1];\nT.p4 = r2(T.rot[1] + 1.45);')
R('T.p4m = r2(T.p4 + 0.5); T.m7 = r2(T.p4 + 0.25);','T.p4m = r2(T.p4 + 0.45); T.m7 = r2(T.p4 + 0.22);')
R('const P1 = r2(T.p4s + 0.98);','const P1 = r2(T.p4s + 1.42);   // (r1 S7) dos sentadillas completas')
R('T.toca = r2(Math.max(fin("g10") + 0.15, T.q1i + 0.85)); T.ok1 = r2(T.toca + 0.12); T.rotQ1 = r2(fin("g10") + 0.22);\nT.q2 = r2(T.ok1 + 0.7);','T.toca = r2(Math.max(fin("g10") + 0.1, T.q1i + 0.8)); T.ok1 = r2(T.toca + 0.12); T.rotQ1 = r2(T.q1i + 0.15);\nT.q2 = r2(T.ok1 + 0.6);')
R('T.q2i = r2(T.q2 + 0.5); T.m11 = r2(T.q2i + 0.12);\nT.q2n = r2(T.m11 + CORTE.m11[1] - 0.1);\nT.n12 = r2(fin("m11") + 0.15);','// (r1) Q2 ≥ 0,9 s: "Nacho." lo dice todavía en el plano de la tablet; el panel entra con "Semana cuatro."\nT.m11 = r2(T.q2 + 0.5); T.q2i = r2(Math.max(T.q2 + 0.92, T.m11 + CORTE.m11[0] - 0.1));\nT.n12 = r2(fin("m11") + 0.15); T.q2n = r2(T.n12 - 0.18);')
R('T.q2e = r2(fin("m13") + 0.25);\nT.ed = [0.45, 0.85, 1.2].map((d) => r2(T.q2e + d)); T.guarda = r2(T.q2e + 1.6); T.enviada = r2(T.guarda + 0.12);\nT.q2c = r2(T.enviada + 0.7);\nT.q3 = r2(T.q2c + 0.88);','T.q2e = r2(fin("m13") + 0.22);\n// (r1 G5) el editor más rápido: la sentadilla se arrastra y queda la pesa rusa; los otros dos cambian juntos; Guardar y enviar\nT.ed = [0.4, 0.72, 0.72].map((d) => r2(T.q2e + d)); T.guarda = r2(T.q2e + 1.08); T.enviada = r2(T.guarda + 0.12);\nT.q2c = r2(T.enviada + 0.55);\nT.q3 = r2(T.q2c + 1.2);')
R('T.q3s = r2(T.q3 + 1.3);\nT.q4 = r2(T.q3s + 1.15);','T.q3s = r2(T.q3 + 1.8);\nT.q4 = r2(T.q3s + 1.05);')
R('T.g14 = r2(T.q4 + 0.4);','T.g14 = r2(T.q4 + 0.32);')
R('T.q4c = r2(fin("m17") + 0.2); T.ok3 = r2(T.q4c + 0.28);\nT.c = r2(T.q4c + 0.75);','T.q4c = r2(fin("m17") + 0.12); T.ok3 = r2(T.q4c + 0.14);   // (r1 G13) el inserto abre con el toque en curso: "3 de 5 ✓" ≥ 0,9 s\nT.c = r2(T.ok3 + 0.92);')
R('T.m18 = r2(T.c - 0.12);','T.m18 = r2(T.c - 0.45);   // (r1 S11) la voz del cierre arranca sobre el celular: el hueco sin voz queda en ~0,6 s')
# --- escenas ---
R('  ["s02-chip", T.p3, T.p3f, "19:35.", "rojo", 96],\n','')
R('  ["s04-chip", T.q2, T.q2i, "19:02.", "", 96],\n','')
R('''P .caja { position: absolute; left: 50px; right: 50px; top: 1090px; padding: 12px 10px 20px;''','''P .caja { position: absolute; left: 50px; right: 50px; top: 930px; padding: 8px 10px 16px;''')
R('''P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.12 "Lexend", sans-serif;''','''P .a { font: 800 74px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 140px/1.12 "Lexend", sans-serif;''')
R('''P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif;''','''P .c { margin-top: 8px; font: 700 46px/1.18 "Lexend", sans-serif;''')
R('''top: 1600px; padding: 10px 18px 14px;''','''top: 1348px; padding: 8px 18px 12px;''')
R('''P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.02em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 60px/1 "Lexend", sans-serif;''','''P .a { font: 700 42px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.02em; white-space: nowrap; }
    P .b { margin-top: 4px; font: 800 58px/1 "Lexend", sans-serif;''')
# --- sonido ---
R('const carton = (t, techo = -42) => s("sfx/k-book_flip_1.wav", t, 0, { techo });','const carton = (t, techo = -42) => s("sfx/k-book_flip_1.wav", t - 0.04, 0, { techo, desde: 0.5 });   // (r1 S1) el chasquido del archivo está en 0,56 s')
R('const vibra = (t, techo = -42) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.5, fin: 0.1 });','const vibra = (t, techo = -42) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.5, fin: 0.1, full: true, hp: 150 });   // (r1 S8)')
R('MUS(0, P1, { techo: -44, fi: 0.05, fin: 0.03,','MUS(0, r2(P1 - 0.24), { techo: -44, fi: 0.05, fin: 0.03,')
R('s("sfx/k-book_place_1.wav", T.cae + 0.12, 0, { techo: -40, lp: 1800 });','s("sfx/k-book_place_1.wav", T.cae + 0.12, 0, { techo: -38, lp: 2500, full: true });')
R('pop(T.rot2, -42);','pop(T.rot2, -46);')
R('s("sfx/papel.wav", T.saca - 0.02, 0, { techo: -40, dur: 0.4, fin: 0.1 }); pop(T.p3f, -45);','s("sfx/papel.wav", T.saca - 0.04, 0, { techo: -38, desde: 0.26, dur: 0.3, fin: 0.08, full: true }); carton(T.saca + 0.06, -39); pop(T.p3f, -45);   // (r1 S4) el tirón')
R('s("sfx/k-page-turn.wav", T.p3d - 0.02, 0, { techo: -40 });','s("sfx/k-page-turn.wav", T.p3d - 0.02, 0, { techo: -39, desde: 0.5, full: true });   // (r1 S2)')
R('pop(T.rot[0], -43); pop(T.rot[1], -42); s("sfx/glitch-1.mp3", T.rot[2] - 0.02, 0, { techo: -42, dur: 0.4, fin: 0.15 }); pop(T.rot[2], -42);','pop(T.rot[0], -43); s("sfx/glitch-1.mp3", T.rot[1] - 0.02, 0, { techo: -42, dur: 0.4, fin: 0.15 }); pop(T.rot[1], -42);')
R('whoosh(T.p4s - 0.04, -44); pop(T.p4s + 0.1, -44); pop(T.p4s + 0.72, -44);','whoosh(T.p4s - 0.04, -44); pop(T.p4s + 0.1, -44); pop(T.p4s + 0.72, -44);\nfor (const t of [T.p4s + 0.35, T.p4s + 0.97]) s("sfx/k-cloth_1.wav", t, 0, { techo: -45, dur: 0.25, fin: 0.1 });')
R('s("sfx/stinger.wav", P1 + 0.02, 0, { techo: -38, dur: 0.6, fin: 0.25 });\ns("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.06 + LEN.nar + 0.3)]);','s("sfx/stinger.wav", P1 - 0.24, 0, { techo: -36, dur: 0.7, fin: 0.25, full: true });   // (r1 S3) el stinger ANTES del narrador, con la música cortada ahí\ns("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + 0.02), r2(P1 + 0.06 + LEN.nar + 0.3)]);')
R('for (const d of [0.02, Number(process.env.LC ?? 0.78)]) pop(P1 + d + 0.02, -44);','for (const d of [0.02, Number(process.env.LC ?? 0.78)]) pop(P1 + d + 0.04, -44);')
R('whoosh(T.q2 - 0.04, -45); toque(T.q2 + 0.3, -44); whoosh(T.q2i - 0.04, -46);','whoosh(T.q2 - 0.04, -45); toque(T.q2 + 0.3, -44); whoosh(T.q2i - 0.04, -46); pop(T.q2i + 0.3, -46);')
R('toque(T.ed[1] - 0.04, -42); tic(T.ed[1] + 0.05, -44); toque(T.ed[2] - 0.04, -42); tic(T.ed[2] + 0.05, -44);','toque(T.ed[1] - 0.04, -42); tic(T.ed[1] + 0.05, -44);')
R('vibra(T.q2c - 0.02, -41); noti(T.q2c + 0.18, -41, true); pop(T.q2c + 0.3, -46);','vibra(T.q2c - 0.02, -38); noti(T.q2c + 0.3, -41, true);')
R('for (let k = 0; k < 6; k++) tic(T.q3 + 0.27 + k * 0.11, -45); ding(T.q3 + 1.0, -43);','for (let k = 0; k < 6; k++) tic(T.q3 + 0.27 + k * 0.11, -45); ding(T.q3 + 1.0, -43); pop(T.q3 + 1.3, -44);')
R('const HUECO_K = Number(process.env.HUECO_K ?? 0.27);','const HUECO_K = Number(process.env.HUECO_K ?? 0.12);   // (r1 S10) la cama más pareja en los huecos sin voz')
open("gen.mjs","w").write(s)
