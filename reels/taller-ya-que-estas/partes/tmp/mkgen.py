s=open('/home/user/scalerics-reels/reels/taller-la-de-diez/gen.mjs').read()
def entre(a,z,new):
    global s
    i=s.index(a); j=s.index(z,i); s=s[:i]+new+s[j:]
def rep(a,b):
    global s
    assert a in s,a; s=s.replace(a,b)
entre('// Genera todo','import fs','''// Genera todo taller-ya-que-estas desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (silencio interno)
//   - compositions/*.html: la capa plana de arriba (TALLERES MECÁNICOS, los chips de hora, el contador "Ya que estás × N", el total de
//     la parte 2, el cartel "Una orden al día más tarde…", "Comentá SUMA" y la línea chica); burbujas y rótulos son 3D (assets/tres.js)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// Esqueleto de reels/taller-la-de-diez. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no
// rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
''')
entre('// Voces (assets/voice','const LEN =','''// Voces (assets/voice, ver partes/procesar.sh): o Óscar · m Maxi · w Walter · nar el cartel
const VOCES = ["w1", "w2", "o3", "w4", "w5", "w6", "w7", "m8", "o9", "w10", "o11", "m12", "w13", "o15", "w16", "w17", "o18", "m19", "w20", "o21", "o22", "w23", "o24"];
''')
rep('o22: JSON.parse(fs.readFileSync("assets/voice/palabras-o22.json", "utf8"))','o24: JSON.parse(fs.readFileSync("assets/voice/palabras-o24.json", "utf8"))')
rep('const ALIAS = { o1b: "o1" };','const ALIAS = { w2b: "w2", w7b: "w7", m8b: "m8" };')
rep('["w7", "m10", "m14", "m16", "w19"]','["w1", "w2", "w4", "o11", "m12", "w13", "m19", "w20", "o21", "w23"]')
entre('// ---- parte 1 · miércoles','const DUR =','''// ---- parte 1 · jueves 9:00 ----
// P1 · cuadro 0: Walter y Óscar al lado del auto, el carrito con el bidón ACEITE cerrado adelante: "El aceite, Óscar. Nada más." · amaga a
// irse y vuelve: "Ya que estás… la luz de atrás." con push-in al piloto apagado · P1o Óscar: "Una pavada."
T.w1 = 0.1;
T.giro = r2(fin("w1") - 0.1); T.w2 = r2(fin("w1") + 0.27);
T.push = r2(T.w2 + CORTE.w2 - 0.22);
T.p1o = r2(fin("w2") + 0.06); T.o3 = r2(T.p1o + 0.1); T.n1 = r2(T.o3 + 0.3);
// P2a el limpiaparabrisas · P2b la bocina (muda) · P2c el asiento (crac) · P2d detrás del vidrio · P2o "Que ya que estoy."
T.p2a = r2(fin("o3") + 0.08); T.w4 = r2(T.p2a + 0.1); T.n2 = r2(T.w4 + CORTE.w4 + 0.5);
T.p2b = r2(fin("w4") + 0.05); T.boc = r2(T.p2b + 0.14); T.n3 = r2(T.p2b + 0.3);
T.p2c = r2(T.p2b + 0.94); T.w5 = r2(T.p2c + 0.08); T.crac = r2(fin("w5") + 0.06); T.w6 = r2(T.crac + 0.52); T.n4 = r2(T.w6 + 0.3);
T.p2d = r2(fin("w6") + 0.08); T.w7 = r2(T.p2d + 0.08); T.n5 = r2(T.w7 + 0.75); T.m8 = r2(T.w7 + 1.32);
T.p2o = r2(fin("m8") + 0.05); T.o9 = r2(T.p2o + 0.14);
// P3 · 12:00: "¿Cuánto es?" · P3o "El aceite, Walter. Lo otro, pavadas." y el rótulo de las 3 horas · P3m "Jefe… el aceite no lo
// hicimos." · P3i el bidón con el precinto (pausa, música cortada) · P3w "Ah. ¿Entonces no te debo nada?" · P3x Óscar a cámara
T.p3 = r2(fin("o9") + 0.08); T.w10 = r2(T.p3 + 0.24);
T.p3o = r2(fin("w10") + 0.06); T.o11 = r2(T.p3o + 0.06); T.rot = r2(T.o11 + CORTE.o11 + 0.02);
T.p3m = r2(fin("o11") + 0.24); T.m12 = r2(T.p3m + 0.1); T.rotfin = r2(Math.max(T.rot + 1.95, T.m12 + CORTE.m12 - 0.05));
T.p3i = r2(fin("m12") + 0.02);
T.p3w = r2(T.p3i + 0.86); T.w13 = r2(T.p3w + 0.06);
T.p3x = r2(fin("w13") + 0.04); T.sting = r2(T.p3x + 0.04);
const P1 = r2(T.p3x + 0.9);
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.26));
// ---- parte 2 · el mismo jueves, con la orden que suma ----
// Q1 el mismo cuadro 0 y el mismo audio, con la tablet · Q1o "Sumala, Maxi." · Q1t la fila que entra y el total que gira
T.q1 = P2; T.w2b = r2(P2 + 0.1);
T.q1o = r2(fin("w2b") + 0.06); T.o15 = r2(T.q1o + 0.08);
T.q1t = r2(fin("o15") + 0.06); T.fila = r2(T.q1t + 0.3); T.gira = r2(T.fila + 0.24); T.rotQ1 = r2(T.q1t + 0.1);
// Q2 · el celular de Walter: [Confirmar] → "Confirmado ✓ 9:02"
T.q2 = r2(T.q1t + 1.86); T.w16 = r2(T.q2 + 0.72); T.conf = r2(T.q2 + 0.94);
// Q3 · la misma escalada, sumando: limpiaparabrisas, bocina, asiento, ventanilla
T.q3a = r2(T.q2 + 1.64); T.t1 = r2(T.q3a + 0.26);
T.q3b = r2(T.q3a + 0.9); T.boc2 = r2(T.q3b + 0.12); T.t2 = r2(T.q3b + 0.3);
T.q3c = r2(T.q3b + 0.86); T.crac2 = r2(T.q3c + 0.3); T.w17 = r2(T.crac2 + 0.42); T.t3 = r2(T.w17 + 0.2);
T.q3d = r2(T.w17 + 0.74); T.w7b = r2(T.q3d + 0.06); T.m8b = r2(T.w7b + 1.24);
T.q3o = r2(fin("m8b") + 0.05); T.o18 = r2(T.q3o + 0.12); T.t4 = r2(T.o18 + 0.34);
// Q4 · 12:20, la orden entera
T.q4 = r2(T.t4 + 0.62); T.m19 = r2(T.q4 + 0.16); T.lista = r2(T.q4 + 0.08); T.totalQ4 = r2(T.lista + 0.92);
// Q5 · "Quedó bárbaro, Óscar. ¡Nos vemos!" · Q5o "Walter… ya que estás." · Q5e Walter frena y se da vuelta (pausa) · Q5p "Pagame." ·
// Q5w "Y sí. Ya que estoy." · Q5t la tablet: "Cobrado $ 12.100 ✓ · Sin cobrar: $ 0"
T.q5 = r2(T.q4 + 2.5); T.w20 = r2(T.q5 + 0.08); T.seva = r2(T.w20 + CORTE.w20 + 0.16);
T.q5o = r2(fin("w20") + 0.06); T.o21 = r2(T.q5o + 0.08);
T.q5e = r2(fin("o21") + 0.02);
T.q5p = r2(T.q5e + 0.72); T.o22 = r2(T.q5p + 0.06);
T.q5w = r2(fin("o22") + 0.05); T.w23 = r2(T.q5w + 0.04);
T.q5t = r2(fin("w23") - 0.5); T.cobrado = r2(T.q5t + 0.06); T.cero = r2(T.q5t + 0.36);
// C · Óscar a cámara: "Comentá SUMA…"
T.c = r2(T.q5t + 1.3); T.o24 = r2(T.c + 0.03);
T.palabra = r2(T.o24 + Math.max(0.3, palT("o24", /SUMA/i, 0.55) - 0.05));
''')
rep('T.c + LEN.o22 + 0.1','T.c + LEN.o24 + 0.08')
# capa plana: rubro
rep('"s00-rubro", ini = 0, dur = r2(T.push + 0.1)','"s00-rubro", ini = 0, dur = 1.5')
rep('''
      <div class="chip">Miércoles, 9:40.</div>`,''','`,')
rep('entero desde el cuadro 0, y el chip "Miércoles, 9:40." debajo','entero desde el cuadro 0 (1,5 s)')
entre('const CHIPS = [','// el cartel "Un código','''const CHIPS = [
  ["s01-chip", 0, 1.5, "Jueves, 9:00.", "", 440],
  ["s01b-chip", 1.5, r2(T.push + 0.12), "Jueves, 9:00.", "", 200],
  ["s02-chip", T.p3, T.p3o, "12:00.", "rojo", 200],
  ["s03-chip", r2(P2 + 0.02), T.q1o, "Jueves, 9:00.", "verde", 200],
];
for (const [id, ini0, fin0, txt, cls, top] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: ini0 === 0 ? "" : `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}
// EL CONTADOR: "Ya que estás × N" (parte 1) y su espejo en pesos (parte 2). Queda puesto a través de los cortes y golpea en cada suba.
const CONT = [
  ["n1", T.n1, T.n2, null, "Ya que estás", "× 1", ""], ["n2", T.n2, T.n3, null, "Ya que estás", "× 2", ""], ["n3", T.n3, T.n4, null, "Ya que estás", "× 3", ""],
  ["n4", T.n4, T.n5, null, "Ya que estás", "× 4", ""], ["n5", T.n5, T.p3, null, "Ya que estás", "× 5", ""],
  ["t0", T.q3a, T.t1, "+ Luz de atrás · $ 400", "Total", "$ 7.700", "v"], ["t1", T.t1, T.t2, "+ Limpiaparabrisas · $ 400", "Total", "$ 8.100", "v"], ["t2", T.t2, T.t3, "+ Bocina · $ 400", "Total", "$ 8.500", "v"],
  ["t3", T.t3, T.t4, "+ Asiento · $ 1.600", "Total", "$ 10.100", "v"], ["t4", T.t4, T.q4, "+ Ventanilla · $ 2.000", "Total", "$ 12.100", "v"],
];
for (const [k, a, b, sub, txt, num, cls] of CONT) {
  const id = `s2-${k}`, dur = r2(b - a);
  ESC.push([id, a, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .pos { position: absolute; left: 0; right: 0; top: 200px; text-align: center; }
    P .caja { display: inline-block; padding: 16px 34px 22px; border-radius: 30px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 12px 14px 0 rgba(3,6,12,0.55); white-space: nowrap; }
    P .caja.v { border-color: ${G}; }
    P .sub { font: 800 46px/1.2 "Lexend", sans-serif; color: ${CR}; margin-bottom: 10px; }
    P .lin { font: 900 80px/1.05 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${CR}; }
    P .num { display: inline-block; margin-left: 20px; padding: 2px 20px 8px; border-radius: 14px; background: ${G}; color: ${NAVY}; }
    P .tk { display: inline-block; vertical-align: -10px; margin-left: 22px; width: 72px; height: 72px; }`,
    html: `      <div class="pos"><div class="caja ${cls}">${sub ? `<div class="sub">${sub}</div>` : ""}<div class="lin">${txt}<span class="num">${num}</span>${cls ? `<svg class="tk" viewBox="0 0 72 72"><circle cx="36" cy="36" r="36" fill="${G}"/><path d="M19 37 L31 49 L54 23" fill="none" stroke="${NAVY}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ""}</div></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: ${k === "n1" ? 0.6 : 1.12} }, { scale: 1, duration: 0.24, ease: "back.out(2)", immediateRender: true }, 0);
      tl.fromTo(q(".num"), { scale: 0.6, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2.6)", immediateRender: true }, 0);`,
  });
}
''')
rep('el cartel "Un código en cada llave más tarde…"','el cartel "Una orden al día más tarde…"')
rep('["Un", "código"]','["Una", "orden"]'); rep('["en", "cada", "llave"]','["al", "día"]')
rep('// "Un código" entra con el narrador, "en cada llave" cuando dice "en"','// "Una orden" entra con el narrador, "al día" cuando dice "al"')
rep('/^en$/i, 0.5','/^al$/i, 0.7')
rep('P .linea { display: block; font: 900 140px','P .linea { display: block; font: 900 158px'); rep('P .linea.b { font-size: 126px;','P .linea.b { font-size: 158px;'); rep('P .linea.d { font-size: 150px;','P .linea.d { font-size: 142px;')
rep('"Comentá DIEZ" + ','"Comentá SUMA" + '); rep('<em>DIEZ</em>','<em>SUMA</em>'); rep('T.o22 + 0.05), dur = Math.ceil','T.o24 + 0.05), dur = Math.ceil'); rep('T.palabra - T.o22','T.palabra - T.o24')
rep('Cada herramienta: quién la tiene</div><div class="a">y en qué auto','Cada agregado, en la orden</div><div class="a">y en la cuenta')
# sonido
entre('// ---- parte 1 ----\nconst clinc','// duck de la cama','''// ---- parte 1 ----
const LIMPIO_LP = 500;
const tapada = (f, t, db) => voz(f, t, db, { lp: 520 });          // detrás del vidrio: no se entiende
const adentro = (f, t, db) => voz(f, t, db, { lp: 2600 });        // desde adentro del auto: se entiende
const bocinazo = (t, techo = -36) => s("sfx/bocina.wav", t, 0, { techo, vel: 1.45, dur: 0.42, fin: 0.08, hp: 500 });
const barridas = (a, b, techo) => { for (let t = a, i = 0; t < b; t += 0.3, i++) s(`sfx/k-cloth_${1 + (i % 2)}.wav`, t, 0, { techo, dur: 0.28, fin: 0.08 }); };
const crac = (t, techo = -36) => { s("sfx/k-metal-click.wav", t, 0, { techo }); s("sfx/madera-golpe.wav", t + 0.2, 0, { techo: techo - 1, lp: 900 }); s("sfx/k-cloth_2.wav", t + 0.04, 0, { techo: techo - 8 }); };
const suma = (t, techo = -39) => { pop(t, techo); };
calle(0, T.p3i, -47); calle(T.p3w - 0.1, P1 + 0.02, -49);
s("sfx/calle-tramo.wav", T.p3i, 0, { loop: true, desde: 6.0, dur: r2(T.p3w - T.p3i), fi: 0.1, fin: 0.1, techo: -58, lp: 1200, sinHueco: true });
s("bgm/pizzicato-lleno.wav", 0, 0, { loop: true, dur: r2(T.p3i + 0.02), fin: 0.03, techo: -39 });   // corta seca en la pausa del bidón
s("sfx/bsb-neumatica.wav", 0.5, 0, { desde: 0.1, dur: 0.6, fi: 0.05, fin: 0.25, techo: -52, lp: 2200 });
voz("w1", T.w1, 0.5); s("sfx/paso-0.wav", T.giro + 0.1, 0, { techo: -42 }); s("sfx/paso-1.wav", T.giro + 0.34, 0, { techo: -42 });
voz("w2", T.w2, 0.5); s("sfx/whoosh.mp3", T.push - 0.02, 0, { techo: -44 });
whoosh(T.p1o - 0.04, -48); voz("o3", T.o3, 0.5); suma(T.n1);
whoosh(T.p2a - 0.04, -47); toque(T.p2a + 0.02, -42); barridas(T.p2a + 0.06, T.p2b - 0.1, -42); voz("w4", T.w4, 0.5); suma(T.n2);
whoosh(T.p2b - 0.04, -48); bocinazo(T.boc); suma(T.n3 + 0.1);
whoosh(T.p2c - 0.04, -48); voz("w5", T.w5, 0.5); crac(T.crac); adentro("w6", T.w6, 1.5); suma(T.n4);
whoosh(T.p2d - 0.04, -48); tapada("w7", T.w7, 1); suma(T.n5); voz("m8", T.m8, -2.5);
whoosh(T.p2o - 0.04, -48); voz("o9", T.o9, 1);
// P3 · la cuenta
whoosh(T.p3 - 0.04, -45); voz("w10", T.w10, 0.5);
whoosh(T.p3o - 0.04, -48); voz("o11", T.o11, 0.5); s("sfx/glitch-1.mp3", T.rot + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 }); tic(T.rot + 0.2, -42);
whoosh(T.p3m - 0.04, -50); voz("m12", T.m12, -1.6);
s("sfx/madera-golpe.wav", T.p3i + 0.02, 0, { techo: -42, lp: 700 });
whoosh(T.p3w - 0.04, -50); voz("w13", T.w13, 0.5);
s("bgm/pizzicato.wav", T.p3w, 0, { desde: 5.0, dur: r2(P1 - T.p3w), fi: 0.12, fin: 0.1, techo: -44 });
s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: 0.6, fin: 0.25 }); pop(T.p3x + 0.04, -41);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -43 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, r2(palT("nar", /^al$/i, 0.7) + 0.04), MAS + 0.02, MAS + 0.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 0.8, dur: r2(T.q5e - P2 + 0.02), fi: 0.4, fin: 0.04, techo: -40 });   // corta en la pausa antes de "Pagame."
s("bgm/pizzicato-lleno.wav", T.w23 - 0.02, 0, { desde: 3.0, dur: r2(T.c - T.w23), fi: 0.1, fin: 0.1, techo: -40 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -40 });
calle(P2, DUR, -50);
voz("w2", T.w2b, 0.5);
whoosh(T.q1o - 0.04, -48); voz("o15", T.o15, 0.5);
whoosh(T.q1t - 0.04, -46); toque(T.fila, -41); for (let i = 0; i < 5; i++) tic(T.gira + i * 0.07, -42); ding(T.gira + 0.42, -41.5); pop(T.rotQ1, -46);
whoosh(T.q2 - 0.04, -47); noti(T.q2 + 0.1, -39); voz("w16", T.w16, 2.5); toque(T.conf - 0.02, -40); ding(T.conf + 0.12, -39);
whoosh(T.q3a - 0.04, -47); barridas(T.q3a + 0.04, T.q3b - 0.1, -42); ding(T.t1, -39);
whoosh(T.q3b - 0.04, -48); bocinazo(T.boc2, -37); ding(T.t2 + 0.14, -41);
whoosh(T.q3c - 0.04, -48); crac(T.crac2, -38.5); adentro("w17", T.w17, 0.5); ding(T.t3, -40);
whoosh(T.q3d - 0.04, -48); tapada("w7", T.w7b, 1); voz("m8", T.m8b, -2.5);
whoosh(T.q3o - 0.04, -48); voz("o18", T.o18, 1); ding(T.t4, -39);
whoosh(T.q4 - 0.04, -46); for (let i = 0; i < 6; i++) toque(T.lista + i * 0.14, -43); ding(T.totalQ4, -40); voz("m19", T.m19, -1);
// Q5 · se va, frena (sin música), "Pagame."
whoosh(T.q5 - 0.04, -46); voz("w20", T.w20, 0.5); pasos(T.seva + 0.1, T.q5o + 0.9, -45, 0.32);
whoosh(T.q5o - 0.04, -50); voz("o21", T.o21, 0.5);
s("sfx/calle-tramo.wav", T.q5e, 0, { loop: true, desde: 6.0, dur: r2(T.q5w - T.q5e), fi: 0.1, fin: 0.1, techo: -56, lp: 1400, sinHueco: true });
s("sfx/paso-2.wav", T.q5e + 0.04, 0, { techo: -40 }); s("sfx/paso-4.wav", T.q5e + 0.42, 0, { techo: -44 });
whoosh(T.q5p - 0.04, -54); voz("o22", T.o22, 1);
whoosh(T.q5w - 0.04, -50); voz("w23", T.w23, 0.5);
whoosh(T.q5t - 0.04, -50); ding(T.cobrado + 0.04, -40); s("sfx/notification.mp3", T.cero, 0, { techo: -39, dur: 0.35, fin: 0.12 });
// C · Óscar a cámara
whoosh(T.c - 0.08, -44);
voz("o24", T.o24, 0.5);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (no en las pausas mudas)
for (const t of [T.w1, T.w2, T.o3, T.w4, T.p2b + 0.1, T.w5, T.w7, T.m8, T.o9, T.w10, T.o11, T.w2b, T.o15, T.w7b, T.m8b, T.w20, T.o21, T.w23]) pop(t - 0.04, -44);
''')
rep('const IRIS_C = "760px 900px";   // el iris abre sobre el panel','const IRIS_C = "430px 1000px";   // el iris abre sobre los dos')
rep('const LIMPIO_LP = 500;\n','')
open('gen.mjs','w').write(s)
