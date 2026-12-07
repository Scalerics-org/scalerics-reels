// Genera todo inmobiliaria-busqueda desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las
//     voces (bocas) y los tiempos de palabra que usa la escena
//   - compositions/*.html: la capa plana de arriba (INMOBILIARIAS + "Octubre." del cuadro 0, los chips, el cartel "Un
//     sistema más tarde…", "Comentá AVISAME" y la línea chica final); las burbujas, los rótulos y las tarjetas son 3D
//     pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Base: reels/inmobiliaria-alquileres. Línea "ANTES QUE TODO": parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo del
// canvas) y la parte 2 (P2 a DUR, la solución funcionando, con el cierre adentro).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace la
// mezcla. VER=portada: el plano de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): a1 Agustina "Dos dormitorios en Pocitos. Que acepte perro. ¿Me avisás?" ·
// s1 Silvana "Te anoto. Apenas entre algo, te aviso." · al1 don Alberto "Silvana, te dejo el de Pocitos. Dos dormitorios,
// acepta perro." · s2 "¡Divino!" · a2 "¡Silvana! ¡Conseguí!" · s3 "¡Qué bueno! ¿Dónde?" · a3 "Ese. Me avisó otra
// inmobiliaria." · d1 Diego "Silvana. Se te cayó esto." · nar "Un sistema más tarde." (reusado de ya-lo-cargo) · s4
// "Cargada. Cuando entre, te llega." · s5 "Cuatro lo buscaban. Ya les llegó." · a4 "¡Nos avisaron!" · s6 "¿El de
// Pocitos?" · a5 "Ese. Me avisaste vos." · s7 "Comentá: AVISAME. Y te mando cómo funciona para tu inmobiliaria."
// En la parte 2 se reusan a2 y, recortadas, a1c (a1 desde "Que acepte perro.") y al1c (al1 hasta "el de Pocitos.").
const VOCES = ["a1", "s1", "al1", "s2", "a2", "s3", "a3", "d1", "s4", "s5", "a4", "s6", "a5", "s7", "a1c", "al1c"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = {};
for (const k of ["s7"]) PAL[k] = JSON.parse(fs.readFileSync(`assets/voice/palabras-${k}.json`, "utf8")).map((p) => ({ w: p.text ?? p.word, a: r2(p.start ?? p.a), b: r2(p.end ?? p.b) }));
// dónde arranca la segunda frase de una toma de dos tiempos: el fin de la primera pausa interna (silencedetect)
const pausas = (v, dmin = 0.12) => {
  const txt = execSync(`ffmpeg -hide_banner -nostats -i assets/voice/${v}.wav -af silencedetect=noise=-34dB:d=0.08 -f null - 2>&1`).toString();
  return [...txt.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]).filter(([e, d]) => e < LEN[v] - 0.2 && e > 0.25 && d >= dmin).map(([e]) => r2(e));
};
const pausa = (v, dmin = 0.12, i = 0) => { const p = pausas(v, dmin); if (!p.length) throw new Error(`sin pausa interna en ${v}`); return p[Math.min(i, p.length - 1)]; };
const T = {};
// (r1) recorte a ≤ 44 s (revisión de sonido r1 + decisiones del coordinador): don Alberto recortado también en la parte 1,
// "Te anoto. Te aviso.", "¿Dónde?", "Anotada.", Q2i más rápido, palier apretado, Q4 sin abrir la puerta, cierre ~3 s
// ---- parte 1 · octubre ----
// P1 · cuadro 0: Agustina con el cachorro en brazos, Silvana escribiendo el post-it; la burbuja de Agustina desde el cuadro 0
T.a1 = 0.1;
T.s1 = r2(T.a1 + LEN.a1 + 0.1);
T.p1b = r2(T.s1 - 0.08);                       // contraplano: Silvana por encima del hombro de Agustina (el cachorro adelante)
T.teAviso = r2(T.s1 + pausa("s1")); T.rip = r2(T.s1 + LEN.s1 - 0.45); T.pega = r2(T.s1 + LEN.s1 + 0.08);
T.p1i = r2(T.s1 + LEN.s1 - 0.12);              // inserto: el post-it que se pega en el monitor ("¡AVISAR!"); se pega adentro del inserto
// P2 · el montaje mudo: octubre → noviembre → diciembre; caen post-its; el de Agustina se despega y se va atrás del escritorio
T.p2 = r2(T.p1i + 0.7);
T.mes = [0, 0.52, 1.04].map((d) => r2(T.p2 + d));
T.pi = []; for (let m = 0; m < 3; m++) for (let k = 0; k < 6; k++) T.pi.push(r2(T.mes[m] + 0.05 + k * 0.075));
T.cae = r2(T.mes[2] + 0.1); T.rot63 = r2(T.p2 + 0.5);
// P3 · diciembre, lunes: el celular en altavoz: "Silvana, te dejo el de Pocitos." (al1c, el mismo de la parte 2); "¡Divino!";
// Diego pega la ficha en el panel detrás de Silvana
T.p3 = r2(T.p2 + 1.55); T.vibra = r2(T.p3 + 0.05); T.atiende = r2(T.p3 + 0.28); T.al1 = r2(T.atiende + 0.08);
T.p3b = r2(T.al1 + LEN.al1c + 0.04); T.s2 = r2(T.p3b + 0.2);
T.pin = r2(T.p3b + 0.12); T.rot3 = r2(T.p3b + 0.35);
// P4 · jueves: se abre la puerta (campanita), Agustina entra con el cachorro: "¡Silvana! ¡Conseguí!" / "¿Dónde?"
T.p4 = r2(Math.max(T.s2 + LEN.s2 + 0.05, T.rot3 + 1.12)); T.abre = r2(T.p4 + 0.04); T.a2 = r2(T.p4 + 0.26);
T.p4b = r2(T.a2 + LEN.a2 + 0.04); T.s3 = r2(T.p4b + 0.06);
// P5 · la pausita (señala), push-in a la ficha, "Ese. Me avisó otra inmobiliaria.", la pausa (la ficha se apaga)
T.p5 = r2(T.s3 + LEN.s3 + 0.08); T.senala = r2(T.p5 + 0.05);
T.p5i = r2(T.p5 + 0.45); T.a3 = r2(T.p5i + 0.18); T.meAviso = r2(T.a3 + pausa("a3"));
T.p5b = r2(T.meAviso - 0.06);
T.p5c = r2(T.a3 + LEN.a3 + 0.08); T.gris = r2(T.p5c + 0.12); T.rotCom = r2(T.p5c + 0.2);
// P6 · remate del remate: Diego asoma; el post-it con pelusa; el cachorro le ladra; Silvana cierra los ojos
T.p6 = r2(T.p5c + 0.68); T.sube = r2(T.p6 + 0.0); T.d1 = r2(T.p6 + 0.3);
T.p6i = r2(T.d1 + pausa("d1", 0.12, 1) - 0.08);   // la segunda: "Silvana." · silencio partido en dos · "Se te cayó esto."
T.p6b = r2(Math.max(T.d1 + LEN.d1 + 0.35, T.p6i + 1.0)); T.ladra = r2(T.p6b + 0.15);
const P1 = r2(T.p6b + 0.5);
const P2 = r2(P1 + Math.max(2.25, LEN.nar - 0.1));   // la cola de "tarde" se pisa con el iris
// ---- parte 2 ----
// Q1 · octubre otra vez: el monitor limpio; "Que acepte perro. ¿Me avisás?"; Silvana carga la búsqueda; "Anotada."
T.q1 = P2; T.a1b = r2(P2 + 0.12);
T.q1i = r2(T.a1b + 0.6); T.campo = [0, 1, 2, 3, 4, 5].map((i) => r2(T.q1i + 0.15 + i * 0.12)); T.guarda = r2(T.campo[5] + 0.22); T.guardada = r2(T.guarda + 0.16); T.rotQ1 = r2(Math.max(T.q1i + 0.3, T.a1b + LEN.a1c + 0.12));
T.s4 = r2(Math.max(T.guardada + 0.05, T.a1b + LEN.a1c + 0.06));   // "Anotada." sobre el inserto (sin plano de vuelta)
// Q2 · diciembre, lunes: el mismo audio de don Alberto; al cargar la propiedad, "Coincide con 4 búsquedas"; avisos
T.q2 = r2(Math.max(T.s4 + LEN.s4 + 0.12, T.rotQ1 + 0.9)); T.vibra2 = r2(T.q2 + 0.04); T.atiende2 = r2(T.q2 + 0.22); T.al1b = r2(T.atiende2 + 0.08);
T.q2i = r2(T.al1b + 0.7); T.gira = T.q2i;
T.cuenta = [r2(T.q2i + 0.4), r2(T.q2i + 0.9)]; T.fil = [0, 1, 2, 3].map((i) => r2(T.q2i + 0.45 + i * 0.15)); T.env = [0, 1, 2, 3].map((i) => r2(T.fil[3] + 0.2 + i * 0.12)); T.rotQ2 = r2(Math.max(T.q2i + 0.35, T.al1b + LEN.al1c + 0.12));
T.s5 = r2(Math.max(T.cuenta[1] + 0.2, T.al1b + LEN.al1c + 0.06)); T.q2b = r2(Math.max(T.s5 + pausa("s5") - 0.06, T.env[3] + 0.25));   // "Cuatro lo buscaban." con el contador en 4; "Ya les llegó." con ella
// Q3 · lunes 10:02, el palier 3B: a Agustina le llega el aviso con fotos; toca "Quiero visitarla"; "¡Nos avisaron!"
T.q3 = r2(T.s5 + LEN.s5 + 0.15); T.vibA = r2(T.q3 + 0.15);
T.q3i = r2(T.q3 + 0.5); T.rotQ3 = r2(T.q3i + 0.25); T.toca = r2(T.q3i + 0.6); T.visita = r2(T.toca + 0.24);
T.q3b = r2(T.visita + 0.46); T.a4 = r2(T.q3b + 0.06); T.ladra2 = r2(T.a4 + LEN.a4 + 0.02);
// Q4 · jueves: Agustina ya en la puerta (sin abrirla); el mismo "¡Silvana! ¡Conseguí!"; "¿El de Pocitos?"; "Ese. Me avisaste vos."
T.q4 = r2(T.ladra2 + 0.45); T.abre2 = r2(T.q4 - 1.0); T.a2b = r2(T.q4 + 0.08);
T.q4b = r2(T.a2b + LEN.a2 + 0.04); T.s6 = r2(T.q4b + 0.12);
T.q4c = r2(T.s6 + LEN.s6 + 0.08); T.senala2 = r2(T.q4c + 0.02); T.a5 = r2(T.q4c + 0.44); T.q4i = r2(T.a5 - 0.08); T.meAvisaste = r2(T.a5 + pausa("a5"));   // (r1) Q4c 0,36 s (antes 0,22: plano corto)
T.q4d = r2(T.meAvisaste - 0.06);   // contraplano de Agustina en "Me avisaste vos." (como P5b); Q4i: push-in a la ficha en "Ese." (como P5i)
// Q5 · Diego pega el último post-it, "ALQUILADO", en la ficha: se prende en verde
T.q5 = r2(T.a5 + LEN.a5 + 0.1); T.alq = r2(T.q5 + 0.4); T.verde = r2(T.q5 + 0.5); T.rotQ5 = r2(T.q5 + 0.6);
// Z · el cierre: Silvana a cámara; J-cut: "Comentá" arranca sobre la ficha verde; el corte a Z y la tarjeta caen en "AVISAME"
T.s7 = r2(T.q5 + 1.2); T.z = r2(T.s7 + PAL.s7[1].a - 0.06); T.palabra = T.z;
const DUR = Math.ceil((Math.ceil((T.s7 + LEN.s7 + 0.08) * 30) / 30) * 1e4) / 1e4;   // (r2) cierre ≤ 3,0 s
T.cierre = r2(DUR - 1.3);

// ---------- envolventes de las voces a 30 cuadros por segundo (para mover la boca) ----------
function envolvente(archivo) {
  const pcm = execFileSync("ffmpeg", ["-loglevel", "error", "-i", archivo, "-f", "s16le", "-ac", "1", "-ar", "8000", "-"], { maxBuffer: 1e8 });
  const env = [];
  for (let i = 0; (i * 8000) / 30 < pcm.length / 2; i++) {
    let s = 0, c = 0;
    for (let j = Math.floor((i * 8000) / 30); j < Math.min(pcm.length / 2, Math.floor(((i + 1) * 8000) / 30)); j++) { const v = pcm.readInt16LE(j * 2) / 32768; s += v * v; c++; }
    env.push(Math.sqrt(s / Math.max(1, c)));
  }
  const mx = Math.max(...env);
  return env.map((v) => { const k = v / mx; return r2(k < 0.1 ? 0 : Math.pow(k, 0.8)); });
}
const ENV = Object.fromEntries(VOCES.map((v) => [v, envolvente(`assets/voice/${v}.wav`)]));
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const PAL = ${JSON.stringify(PAL)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

// ================= CAPA PLANA (HTML) =================
const NAVY = "#0b1220", CR = "#efeee5", G = "#5ce611";
const BASE = (P) => `
    @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
    #root { position: absolute; inset: 0; width: 1080px; height: 1920px; overflow: hidden; pointer-events: none; }
    ${P} .esc { position: absolute; inset: 0; }`;
function escena(id, dur, { css, html, js }) {
  const P = `[data-composition-id="${id}"]`;
  fs.writeFileSync(`compositions/${id}.html`, `<template>
  <script src="assets/vendor/gsap.min.js"></script>
  <style>${BASE(P)}${css.replaceAll("P ", P + " ")}
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920" data-duration="${dur}">
    <div id="${id}-esc" class="esc clip" data-start="0" data-duration="${dur}" data-track-index="0">
${html}
    </div>
  </div>
  <script>
    (function () {
      const ID = "${id}";
      const root = document.querySelector('[data-composition-id="' + ID + '"]');
      const q = (s) => root.querySelector(s);
      const qa = (s) => Array.from(root.querySelectorAll(s));
      const tl = gsap.timeline({ paused: true });
${js}
      window.__timelines = window.__timelines || {};
      window.__timelines[ID] = tl;
    })();
  </script>
</template>
`);
}
fs.mkdirSync("compositions", { recursive: true });
for (const f of fs.readdirSync("compositions")) if (f.endsWith(".html")) fs.unlinkSync(`compositions/${f}`);
const ESC = [];     // [id, inicio, duración, capa]  capa: "arriba" (sobre el canvas) o "abajo" (el cartel)

const CHIP = `
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); }`;

// P1 · el rubro: "INMOBILIARIAS" enorme arriba, entero desde el cuadro 0, y el chip "Octubre." debajo; el rubro se va
// antes del corte a Silvana; el chip se queda hasta noviembre (montaje)
{
  const id = "s00-rubro", ini = 0, dur = r2(T.mes[1]), sale = r2(T.p1b - 0.05);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 30px; right: 30px; top: 96px; padding: 26px 6px 28px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 108px/1.06 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 324px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>INMOBILIARIAS</em></span></div></div>
      <div class="chip">Octubre.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to(q(".caja"), { y: -460, duration: 0.22, ease: "power2.in" }, ${r2(sale - 0.22)});
      tl.to(q(".chip"), { y: -228, duration: 0.22, ease: "power2.inOut" }, ${r2(sale - 0.1)});
      tl.to(q(".chip"), { scale: 0.6, opacity: 0, transformOrigin: "0% 50%", duration: 0.16, ease: "power2.in" }, ${r2(dur - 0.2)});   // (r2) se apaga en el lugar (antes salía por el borde y quedaba cortado)`,
  });
}
// los chips de día y hora (arriba a la izquierda)
const CHIPS = [
  ["s02-chip", T.mes[1], T.mes[2], "Noviembre."],
  ["s03-chip", T.mes[2], T.p3, "Diciembre."],
  ["s04-chip", T.p3, T.p3b, "Diciembre, lunes."],
  ["s05-chip", T.p4, T.p4b, "Jueves."],
  ["s06-chip", P2, T.q1i, "Octubre."],
  ["s07-chip", T.q2, T.q2i, "Diciembre, lunes."],
  ["s08-chip", T.q3, T.q3i, "Lunes, 10:02."],
  ["s10-chip", T.q4, T.q4b, "Jueves."],
];
for (const [id, a, b, txt] of CHIPS) {
  const ini = r2(a), dur = r2(b - a);
  ESC.push([id, ini, dur, "arriba"]);
  const entra = id === "s02-chip" || id === "s03-chip" ? `tl.fromTo(q(".chip"), { rotationX: 90, transformOrigin: "50% 50%" }, { rotationX: 0, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`
    : `tl.fromTo(q(".chip"), { scale: 0.6, opacity: 0, transformOrigin: "0% 50%" }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);`;
  const sale = id === "s02-chip" ? "" : `tl.to(q(".chip"), { scale: 0.6, opacity: 0, duration: 0.14, ease: "power2.in" }, ${r2(dur - 0.16)});`;
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      ${entra}
      ${sale}`,
  });
}

// el cartel "Un sistema más tarde…" (time card de dibujito, de marca, hecho de cero; el de resto-reservas). Va
// DEBAJO del canvas. No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraC = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraC).join('<span class="esp"></span>')}</span>`;
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 720px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 146px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 122px; }
    P .linea.c { font-size: 150px; margin-top: 26px; }
    P .l { display: inline-block; position: relative; color: ${CR}; -webkit-text-stroke: 16px ${NAVY}; paint-order: stroke fill; text-shadow: 0 16px 0 ${NAVY}, 10px 16px 0 ${NAVY}; }
    P .esp { display: inline-block; width: 0.32em; }`,
    html: `      <div class="fondo"></div>
      <svg class="manchas" viewBox="0 0 1480 2320" aria-hidden="true">
        <g class="giraA" style="transform-origin: 740px 1160px">
          <path d="M260 300 C 420 150, 640 260, 600 430 C 570 590, 330 640, 230 520 C 130 410, 140 380, 260 300 Z" fill="#3fa60a"/>
          <path d="M1080 420 C 1280 330, 1420 520, 1320 660 C 1220 800, 1000 760, 960 620 C 930 520, 980 470, 1080 420 Z" fill="${CR}" opacity="0.9"/>
          <path d="M180 1500 C 330 1380, 560 1460, 540 1640 C 520 1800, 300 1840, 200 1730 C 110 1630, 90 1570, 180 1500 Z" fill="${CR}" opacity="0.9"/>
          <path d="M1000 1680 C 1180 1580, 1380 1700, 1330 1880 C 1280 2050, 1040 2070, 960 1940 C 900 1840, 900 1740, 1000 1680 Z" fill="#3fa60a"/>
          <path d="M620 2040 C 760 1980, 880 2060, 850 2160 C 820 2260, 660 2270, 610 2190 C 570 2130, 560 2070, 620 2040 Z" fill="#16243d" opacity="0.85"/>
          <path d="M700 120 C 820 70, 920 140, 890 230 C 860 320, 720 320, 680 250 C 650 200, 640 150, 700 120 Z" fill="#16243d" opacity="0.85"/>
        </g>
        <g class="burbujas">
          <circle class="bu" cx="240" cy="1500" r="34" fill="none" stroke="${CR}" stroke-width="10"/>
          <circle class="bu" cx="1150" cy="1700" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1620" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1120" cy="1640" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1960" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="560" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Un", "sistema"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : 0.92 + (i - nAB) * 0.035;   // "más tarde…" entra cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.36)});   // se va antes del iris`,
  });
}

// F · "Comentá AVISAME" + "y te mando cómo funciona para tu inmobiliaria", debajo de la cara de Silvana
{
  const id = "s05-palabra", ini = T.palabra, dur = r2(DUR - T.palabra + 0.1);   // hasta el último cuadro
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 40px; right: 40px; top: 1240px; padding: 14px 10px 22px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 84px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 116px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 14px; font: 700 46px/1.2 "Lexend", sans-serif; color: ${NAVY}; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>AVISAME</em></span></div><div class="c">y te mando cómo funciona<br>para tu inmobiliaria</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.7, y: 60 }, { scale: 1, y: 0, duration: 0.26, ease: "back.out(1.1)", immediateRender: true }, 0);   // (r1) el rebote ya no toca los bordes
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.45);`,
  });
}
// la línea chica final (abajo): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1690px; padding: 12px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 40px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 6px; font: 800 58px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cada búsqueda cargada y el aviso</div><div class="a">solo cuando entra la propiedad</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 420 }, { y: 0, duration: 0.3, ease: "back.out(1.4)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto: cada SFX (y la música y el ambiente) queda como mucho en TECHO LUFS (sonoridad momentánea máxima del
// tramo que suena); las voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -31;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, pan = 0) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, pan }); VOZ.push([r2(t - 0.75), r2(t + LEN[f] + 0.95)]); };
const pasos = (a, b, n, techo = -46) => { for (let i = 0; i < n; i++) s(`sfx/paso-${i % 5}.wav`, a + ((b - a) * i) / n, 0, { techo, lp: 2500 }); };
const vibra = (t, techo = -38, dur = 0.5) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.1 });
const noti = (t, techo = -38) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.35, fin: 0.12 });
const tic = (t, techo = -42) => s("sfx/tic-real.mp3", t, 0, { techo, dur: 0.12, fin: 0.04 });
const ding = (t, techo = -38) => s("sfx/ding.mp3", t, 0, { techo, hp: 500 });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tecla = (t, techo = -42) => s("sfx/key-press.mp3", t, 0, { techo, dur: 0.12, fin: 0.04 });
const ladrido = (t, f = "corgi_fs630648", techo = -33) => s(`sfx/ladrido-${f}.wav`, t, 0, { techo });
const campana = (t, techo = -36) => s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 });
// ---- parte 1 ----
const amb = (a, b, desde = 0, techo = -52) => s("sfx/zumbido.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.05, fin: 0.2, techo, lp: 600 });
amb(0, P1);
// la música: baja en "Ese." (P5), queda colgada en la pausa y se corta seca en "esto." (P6)
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.d1 + LEN.d1 - 0.05), fin: 0.03, techo: -33, duck: [[r2(T.a3 - 0.2), r2(T.p6 + 0.1), 0.5]] });
// P1 · la birome, el riiip del post-it, el pegado
s("sfx/papel.wav", 0.02, 0, { techo: -44, dur: 0.5, fin: 0.2, hp: 1500 });
voz("a1", T.a1);
s("sfx/whoosh-short.mp3", T.p1b - 0.05, 0, { techo: -48 });
voz("s1", T.s1);
s("sfx/k-page-turn.wav", T.rip, 0, { techo: -42, dur: 0.4, fin: 0.12 });
toque(T.pega, -40);   // (r1) -4 dB: pisaban la cola de "Te aviso."
s("sfx/whoosh-short.mp3", T.p1i - 0.05, 0, { techo: -46 });
// P2 · el montaje: un tic por mes, un pop bajito por post-it, el que cae
s("sfx/whoosh.mp3", T.p2 - 0.1, 0, { techo: -42 });
T.mes.forEach((t) => tic(t, -38));
T.pi.forEach((t, i) => pop(t, -44 + (i % 3)));
s("sfx/whoosh-short.mp3", T.cae + 0.15, 0, { techo: -42, lp: 3000 });
pop(T.rot63, -40);
// P3 · vibra, atiende; el altavoz; "¡Divino!"; la ficha al panel
s("sfx/whoosh-short.mp3", T.p3 - 0.05, 0, { techo: -46 });
vibra(T.vibra, -35, 0.26); toque(T.atiende, -38);
voz("al1c", T.al1, 1);
s("sfx/whoosh-short.mp3", T.p3b - 0.04, 0, { techo: -48 });
voz("s2", T.s2);
s("sfx/whoosh-short.mp3", T.pin - 0.35, 0, { techo: -48 });
s("sfx/k-page-turn.wav", T.pin - 0.12, 0, { techo: -40, dur: 0.3, fin: 0.1 }); toque(T.pin, -36);
pop(T.rot3, -40);
// P4 · la puerta y la campanita; pasos; "¡Silvana! ¡Conseguí!" / "¡Qué bueno! ¿Dónde?"
s("sfx/whoosh-short.mp3", T.p4 - 0.05, 0, { techo: -46 });
s("sfx/puerta-abre.wav", T.abre, 0, { techo: -40, dur: 0.6, fin: 0.2 }); campana(T.abre + 0.06, -34);
pasos(T.abre + 0.25, T.p4b, 3, -46);
voz("a2", T.a2);
s("sfx/whoosh-short.mp3", T.p4b - 0.04, 0, { techo: -48 }); s("sfx/k-creak.wav", T.s3 - 0.05, 0, { techo: -46, dur: 0.3, fin: 0.1 });
voz("s3", T.s3);
// P5 · señala; el push-in; "Ese. Me avisó otra inmobiliaria."; la ficha se apaga
s("sfx/k-cloth_1.wav", T.senala, 0, { techo: -44 });
s("sfx/whoosh.mp3", T.p5i - 0.08, 0, { techo: -42 });
voz("a3", T.a3);
s("sfx/whoosh-short.mp3", T.p5b - 0.04, 0, { techo: -50 });
s("sfx/whoosh-short.mp3", T.p5c - 0.04, 0, { techo: -50 });
s("sfx/k-tick-1.wav", T.gris, 0, { techo: -38 }); pop(T.rotCom, -40);
// P6 · Diego asoma (silla), el papelito; la música se corta seca en "esto."; el ladrido
s("sfx/k-creak.wav", T.p6, 0, { techo: -44, dur: 0.35, fin: 0.1 }); s("sfx/papel.wav", T.sube + 0.2, 0, { techo: -42, dur: 0.3, fin: 0.1, hp: 1200 });
voz("d1", T.d1);
s("sfx/whoosh-short.mp3", T.p6i - 0.05, 0, { techo: -46 });
s("sfx/whoosh-short.mp3", T.p6b - 0.04, 0, { techo: -48 });
ladrido(T.ladra, "corgi_fs630648", -31);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.04 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.45, 0.95, 1.4]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.6, fin: 0.8, techo: -39 });
amb(P2, T.q3, 2, -54); amb(T.q4, DUR, 5, -54);
// Q1 · el mismo "¿Me avisás?"; los campos con tecla; Guardar; guardada
voz("a1c", T.a1b);
s("sfx/whoosh.mp3", T.q1i - 0.1, 0, { techo: -42 });
pop(T.rotQ1, -42);
T.campo.forEach((t, i) => { tecla(t - 0.06, -40); tecla(t, -40); });
toque(T.guarda, -35); ding(T.guardada, -36);
voz("s4", T.s4);
// Q2 · vibra, atiende; el mismo don Alberto; el monitor que gira; el contador; las coincidencias; los avisos
s("sfx/whoosh-short.mp3", T.q2 - 0.05, 0, { techo: -46 });
vibra(T.vibra2, -35, 0.2); toque(T.atiende2, -38);
voz("al1c", T.al1b, 1);
s("sfx/whoosh.mp3", T.q2i - 0.1, 0, { techo: -42 }); s("sfx/k-creak.wav", T.gira, 0, { techo: -46, dur: 0.35, fin: 0.1 });
pop(T.rotQ2, -42);
for (let k = 0; k < 5; k++) tic(T.cuenta[0] + (k * (T.cuenta[1] - T.cuenta[0])) / 4, -40);
T.fil.forEach((t) => pop(t, -40));
T.env.forEach((t, i) => s("sfx/whoosh-short.mp3", t, 0, { techo: -42 + (i % 2) }));
ding(T.env[3] + 0.12, -36);
s("sfx/whoosh-short.mp3", T.q2b - 0.04, 0, { techo: -48 });
voz("s5", T.s5);
// Q3 · el palier: la puerta, vibra + aviso, toca, visita; "¡Nos avisaron!"; el ladrido contento
s("sfx/zumbido.wav", T.q3, 0, { loop: true, desde: 1, dur: r2(T.q4 - T.q3), fi: 0.1, fin: 0.1, techo: -56, lp: 500 });
s("sfx/k-metal-click.wav", T.q3 + 0.04, 0, { techo: -42 });
vibra(T.vibA, -35, 0.35); noti(T.vibA + 0.06, -35);
s("sfx/whoosh-short.mp3", T.q3i - 0.06, 0, { techo: -44 });
pop(T.rotQ3, -42); toque(T.toca, -34); ding(T.visita, -35);
s("sfx/whoosh-short.mp3", T.q3b - 0.04, 0, { techo: -50 });
voz("a4", T.a4);
ladrido(T.ladra2, "fs261286_1", -32); ladrido(T.ladra2 + 0.3, "corgi_fs630648", -34);
// Q4 · la puerta, la campanita, el mismo "¡Silvana! ¡Conseguí!"; "¿El de Pocitos?"; "Ese. Me avisaste vos."
s("sfx/whoosh-short.mp3", T.q4 - 0.05, 0, { techo: -46 });
campana(T.q4 + 0.02, -35);   // (r1) ya está en la puerta: la campanita todavía suena
pasos(T.q4 + 0.1, T.q4b, 2, -46);
voz("a2", T.a2b);
s("sfx/whoosh-short.mp3", T.q4b - 0.04, 0, { techo: -48 });
voz("s6", T.s6);
s("sfx/whoosh-short.mp3", T.q4c - 0.04, 0, { techo: -50 }); s("sfx/k-cloth_1.wav", T.senala2, 0, { techo: -44 }); s("sfx/whoosh-short.mp3", T.q4d - 0.04, 0, { techo: -50 });
s("sfx/whoosh.mp3", T.q4i - 0.08, 0, { techo: -42 });
voz("a5", T.a5);
// Q5 · el riiip del último post-it, el pegado, la ficha en verde
s("sfx/whoosh.mp3", T.q5 - 0.08, 0, { techo: -42 });
s("sfx/k-page-turn.wav", T.q5 + 0.05, 0, { techo: -38, dur: 0.35, fin: 0.1 }); toque(T.alq, -35);
s("sfx/cero.mp3", T.verde, 0, { techo: -35 }); ding(T.verde + 0.04, -37); pop(T.rotQ5, -40);
// Z · el cierre: Silvana a cámara; pop en la tarjeta; la línea chica
s("sfx/whoosh-short.mp3", T.z - 0.06, 0, { techo: -46 });
voz("s7", T.s7);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// (r1) los whooshes de corte +3 dB (en el celular no se oían)
for (const x of S) if (x[0].startsWith("sfx/whoosh")) x[3].techo = Math.min(-34, (x[3].techo ?? -40) + 3);
// la cama +7 dB; en los tramos sin voz (el ding de P6, Q3) los SFX +4 dB (nunca por encima del techo)
for (const x of S) { const [f, t0, , o] = x; if (o.voz) continue; if (f.startsWith("bgm/")) { o.techo = Math.min(TECHO, (o.techo ?? TECHO) + 7); continue; }
}
// la música: duck debajo de cada voz (~0,3) para que la voz quede ≥ 6 LU arriba; en la pausa P3b se corta seca
for (const x of S) if (x[0] === "bgm/pizzicato.wav" && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.3])]; }
function en(t, a, b) { return t >= a && t < b; }

// SFX: el archivo que no existe en assets falla acá, no en el render
for (const x of S) if (!fs.existsSync(`assets/${x[0]}`)) throw new Error(`falta assets/${x[0]}`);

for (const x of S) { const o = x[3]; if (o.fin && !o.dur) o.dur = r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 assets/${x[0]}`).toString()) / (o.vel ?? 1) - (o.desde ?? 0)); }
const filtroVel = (o) => (o.vel && o.vel !== 1 ? `asetrate=${Math.round(48000 * o.vel)},aresample=48000,` : "");
const lufs = {};
function lufsTramo(f, o) {
  const k = `${f}@${o.desde ?? 0}@${o.dur ?? "todo"}@${o.lp ?? 0}@${o.hp ?? 0}@${o.vel ?? 1}`;
  if (lufs[k] === undefined) {
    const corte = o.desde || o.dur ? `atrim=start=${o.desde ?? 0}${o.dur ? `:duration=${o.dur}` : ""},` : "";
    const lp = (o.lp ? `lowpass=f=${o.lp},` : "") + (o.hp ? `highpass=f=${o.hp},` : "");
    const txt = execSync(`ffmpeg -hide_banner -nostats ${o.loop ? "-stream_loop 2 " : ""}-i assets/${f} -af "aresample=48000,${filtroVel(o)}${corte}${lp}aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128=peak=true" -f null - 2>&1`).toString();
    const ms = [...txt.matchAll(/M:\s*(-?[\d.]+)/g)].map((m) => Number(m[1])).filter((v) => v > -69);
    const pk = [...txt.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].at(-1);
    lufs[k] = { M: ms.length ? Math.max(...ms) : -30, pk: pk ? Number(pk[1]) : -20 };
  }
  return lufs[k];
}
const PICO = Number(process.env.PICO ?? -19);
// el bus suma +6 dB antes del limitador: el techo se cumple DESPUÉS del bus (por eso -6)
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, Math.min(o.techo ?? TECHO, TECHO) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
function mezcla(lista, salida, dur) {
  const args = ["-y", "-loglevel", "error"];
  const filtros = [];
  lista.forEach((x, i) => {
    const [f, ini, , o] = x;
    if (o.loop) args.push("-stream_loop", "-1");
    args.push("-i", `assets/${f}`);
    let c = `[${i}:a]aresample=48000,${filtroVel(o)}aformat=channel_layouts=stereo`;
    if (o.desde || o.dur) c += `,atrim=start=${o.desde ?? 0}${o.dur ? `:duration=${o.dur}` : ""},asetpts=PTS-STARTPTS`;
    if (o.lp) c += `,lowpass=f=${o.lp}`;
    if (o.hp) c += `,highpass=f=${o.hp}`;
    if (o.fin && o.dur) c += `,afade=t=out:st=${r2(o.dur - o.fin)}:d=${o.fin}`;
    if (o.fi) c += `,afade=t=in:st=0:d=${o.fi}`;
    if (o.pan) c += `,pan=stereo|c0=${r2(Math.min(1, 1 - o.pan))}*c0|c1=${r2(Math.min(1, 1 + o.pan))}*c1`;
    if (o.voz) c += ",acompressor=threshold=-28dB:ratio=5:attack=3:release=100:makeup=4,alimiter=limit=0.34:attack=1.5:release=40:level=false";
    c += `,volume=${ganancia(x)}dB`;
    for (const [a0, b0, k] of o.duck || []) { if (!k) continue; const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1-${k}*clip((t-${a})/0.4,0,1)*clip((${b}-t)/0.4,0,1)':eval=frame`; }
    c += `,adelay=${Math.round(ini * 1000)}|${Math.round(ini * 1000)},apad=whole_dur=${dur}[a${i}]`;
    filtros.push(c);
  });
  filtros.push(`${lista.map((_, i) => `[a${i}]`).join("")}amix=inputs=${lista.length}:normalize=0:dropout_transition=0,atrim=duration=${dur}[m]`);
  args.push("-filter_complex", filtros.join(";"), "-map", "[m]", "-ar", "48000", "-c:a", "pcm_s16le", salida);
  execFileSync("ffmpeg", args, { maxBuffer: 1e8 });
}
if (!process.env.SINAUDIO) {
  fs.mkdirSync("assets/audio", { recursive: true });
  mezcla(S, "assets/audio/mezcla-cruda.wav", DUR);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,alimiter=limit=0.5:attack=2:release=60:level=false", "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla-lim.wav"]);
  fs.renameSync("assets/audio/mezcla-lim.wav", "assets/audio/mezcla-cruda.wav");
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  const OBJ = Number(process.env.OBJ ?? -14);
  const txt = execSync(`ffmpeg -hide_banner -i assets/audio/mezcla-cruda.wav -af ebur128 -f null - 2>&1`).toString();
  const I = Number([...txt.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", `volume=${r2(OBJ - I)}dB,atrim=duration=${DUR}`, "-ar", "48000", "assets/audio/mezcla.wav"]);
  fs.writeFileSync("assets/audio/ganancia.txt", String(r2(OBJ - I)));
  fs.unlinkSync("assets/audio/mezcla-cruda.wav");
}

// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 10 + i, 1)).join("\n"); // el cartel va siempre
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 1000px";   // el iris se abre desde el centro (Q1: el mismo encuadre del cuadro 0)
fs.writeFileSync("index.html", `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
      @font-face { font-family: "Caveat"; font-weight: 400 700; font-display: block; src: url("assets/fonts/Caveat-var.woff2") format("woff2"); }
      #precarga { position: absolute; left: -9999px; font: 800 40px "Lexend"; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #0b1220; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #0b1220; }
      #fondo { position: absolute; inset: 0; background: #0b1220; z-index: 0; }
      #capa3d { position: absolute; inset: 0; width: 1080px; height: 1920px; z-index: 2; transform-origin: 540px 960px; }
      #tres { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; display: block; }
      .scene { position: absolute; inset: 0; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
      <div id="precarga">Avisame<span style="font-family: 'Caveat'">¿?</span></div>
      <div id="fondo" class="clip" data-start="0" data-duration="${DUR}" data-track-index="0"></div>
${abajo}
      <div id="capa3d" class="clip" data-start="0" data-duration="${DUR}" data-track-index="1"><canvas id="tres" width="1080" height="1920"></canvas></div>
${arriba}
      <audio id="mezcla" src="assets/audio/mezcla.wav" data-start="0" data-duration="${DUR}" data-track-index="30" data-volume="1"></audio>
    </div>
    <script>
      window.__hf = window.__hf || {};
      window.__hf.buildReady = window.__hf.buildReady || {};
      window.__hf.buildReady["tres"] = new Promise((ok) => { window.__tresListo = ok; });
    </script>
    <script type="module" src="assets/tres.js"></script>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      tl.to("#fondo", { opacity: 1, duration: ${DUR} }, 0);
      // corte seco al cartel; la parte 2 entra por un iris
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(0px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.z} (${r2(DUR - T.z)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
