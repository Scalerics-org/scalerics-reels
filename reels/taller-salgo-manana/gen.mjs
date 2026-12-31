// Genera todo taller-salgo-manana desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE
//   - compositions/*.html: la capa plana de arriba (TALLERES MECÁNICOS, los chips, el cartel, "Comentá VIAJE" y la
//     línea final); burbujas y rótulos son 3D (assets/tres.js, que se arma con ./mk.sh)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): o Óscar · w Walter · m Maxi · g Graciela · nar el cartel
const VOCES = ["w1", "o2", "m3", "w4", "m5", "m6", "o7", "w8", "g9", "w11", "g12", "o13", "m14", "o15", "o16", "o17"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const MAS = 1.5;       // "más tarde" en la toma del cartel (assets/voice/palabras-nar.json: 1,55)
const T = {};
const ALIAS = { m6b: "m6", w1b: "w1", g9b: "g9" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca la segunda mitad de cada línea partida (por la onda): la burbuja la muestra recién cuando suena
const CORTE = { w1: 1.49, o7: 1.03, o16: 0.92 };
// ---- parte 1 ----
// P1 · viernes 8, el encuadre madre: "Mañana salgo para Rocha. ¿Le pegás una mirada?" · Óscar recorre la carga con la vista · "¿Una mirada?"
T.w1 = 0.05; T.sube = 1.5; T.recorre = r2(fin("w1") - 0.1); T.o2 = r2(fin("w1") + 0.6);
// P2 · Maxi con la linterna: "Jefe, ¿y la de auxilio?" · P2w Walter: "Abajo de todo."
T.p2 = r2(fin("o2") + 0.14); T.m3 = r2(T.p2 + 0.1);
T.p2w = r2(fin("m3") + 0.04); T.w4 = r2(T.p2w + 0.06);
// P3 · el mismo encuadre, a saltos: el baúl se vacía. Tres tandas (17:30, 18:10, 19:00)
T.p3 = r2(fin("w4") + 0.16); T.s2 = r2(T.p3 + 0.85); T.s3 = r2(T.p3 + 1.75); T.rueda = r2(T.p3 + 2.1);
// P4 · "La de auxilio, perfecta." · P4i la correa: "La correa, no." · P4o "Así no salís. Llega el lunes." · P4f se miran · FLOP · giran
T.p4 = r2(T.p3 + 2.75); T.m5 = r2(T.p4 + 0.1); T.palmada = r2(T.m5 + 0.98);
T.p4i = r2(fin("m5") + 0.2); T.m6 = r2(T.p4i + 0.08);
T.p4o = r2(fin("m6") + 0.12); T.o7 = r2(T.p4o + 0.06);
T.p4f = r2(fin("o7") + 0.06); T.flop = r2(T.p4f + 0.42); T.gira = r2(T.flop + 0.1);
// P5 · la trampa: Walter y el "cielo" · la cámara se va para atrás: la playa está en el taller
T.p5 = r2(T.flop + 0.72); T.w8 = r2(T.p5 + 0.22); T.atras = r2(Math.max(fin("w8") + 0.05, T.p5 + 1.55)); T.frena = r2(T.atras + 0.9);
T.rot = r2(T.frena + 0.72); T.g9 = r2(T.frena + 0.76); T.sting = r2(fin("g9") + 0.02);
const P1 = r2(Math.max(T.rot + 2.3, fin("g9") + 0.35));
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.1));
// ---- parte 2 ----
// Q1 · 14 de diciembre, la cocina: "¿Viajamos en enero?" · Q1g Graciela: "Yo ya estoy pronta." · Q1t el celular
T.q1 = P2; T.vib = r2(P2 + 0.1); T.w11 = r2(P2 + 0.55); T.q1g = r2(fin("w11") + 0.04); T.g12 = r2(T.q1g + 0.1);
T.q1t = r2(fin("g12") + 0.12); T.tsi = r2(T.q1t + 0.62); T.q = r2(T.tsi + 0.18); T.sab = r2(T.q + 0.36); T.turno = r2(T.sab + 0.55); T.res = r2(T.turno + 1.35);
// Q2 · lunes 4, el mismo encuadre con el baúl vacío: "¿Y la de auxilio?" / "Abajo de nada." · Q2i la correa · Q2o "Llega mañana." · Q2t la tablet
T.q2 = r2(T.res + 0.95); T.o13 = r2(T.q2 + 0.2); T.alza = r2(fin("o13") - 0.1); T.m14 = r2(fin("o13") + 0.14);
T.q2i = r2(fin("m14") + 0.1); T.m6b = r2(T.q2i + 0.06); T.q2o = r2(fin("m6b") + 0.04); T.o15 = r2(T.q2o + 0.06);
T.q2t = r2(fin("o15") + 0.08); T.cor = r2(T.q2t + 0.28); T.pron = r2(T.q2t + 0.52);
// Q3 · la semana en la tablet
T.q3 = r2(T.q2t + 2.25); T.cob = r2(T.q3 + 0.85);
// Q4 · viernes 8, idéntico a P1 · Q4e solo los ojos (1,0) y "Ya está. La mirada es gratis." · Q4r se ríe, FLOP · Q4f el general
T.q4 = r2(T.q3 + 2.15); T.w1b = r2(T.q4 + 0.06); T.q4e = r2(fin("w1b") + 0.04); T.ojos = r2(T.q4e + 0.08); T.o16 = r2(T.q4e + 1.12);
T.q4r = r2(fin("o16") + 0.04); T.flop2 = r2(T.q4r + 0.4); T.q4f = r2(T.flop2 + 0.14); T.llega = r2(T.q4f + 0.36); T.g9b = r2(T.llega + 0.12);
// C · Óscar en la reposera: "Comentá VIAJE…"
T.c = r2(fin("g9b") + 0.12); T.o17 = r2(T.c + 0.04); T.palabra = r2(T.o17 + 0.36);
const DUR = Math.ceil((Math.ceil((T.c + LEN.o17 + 0.55) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(T.c + 1.1);
// los saltos de P3: qué sale y cuándo (los usa la escena y el sonido)
const SALTOS = [["pel", T.p3 + 0.08], ["somb", T.p3 + 0.24], ["rol", T.p3 + 0.24], ["rep2", T.p3 + 0.42], ["rep1", T.p3 + 0.6], ["bol", T.s2], ["valN", T.s2 + 0.24], ["valK", T.s2 + 0.44], ["hel", T.s3]].map(([k, t]) => [k, r2(t)]);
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
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const CORTE = ${JSON.stringify(CORTE)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const SALTOS = ${JSON.stringify(SALTOS)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

// ================= CAPA PLANA (HTML) =================
const NAVY = "#0b1220", CR = "#efeee5", G = "#5ce611", RED = "#c7655b";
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
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); white-space: nowrap; }
    P .chip.rojo { color: ${RED}; border-color: ${RED}; }
    P .chip.verde { color: ${G}; border-color: ${G}; }
    P .chip.gris { color: #c9ccd2; border-color: #c9ccd2; background: #2a2f38; }`;


// P1 · el rubro: "TALLERES / MECÁNICOS" enorme arriba, entero desde el cuadro 0 (1,5 s)
{
  const id = "s00-rubro", ini = 0, dur = T.sube;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 128px; padding: 10px 4px 16px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 130px/1.03 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 14px; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 440px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>TALLERES</em></span></div><div class="tx"><span class="sel"><b></b><em>MECÁNICOS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.sube, T.p2, "Viernes 8 de enero, 17:30.", "", 132],
  ["s03a-chip", T.p3, T.s2, "17:30.", "", 132, 84],
  ["s03b-chip", T.s2, T.s3, "18:10.", "", 132, 84],
  ["s03c-chip", T.s3, T.p4, "19:00.", "rojo", 132, 84],
  ["s04-chip", r2(T.o7 + CORTE.o7), T.p4f, "Correa: llega el lunes 11", "rojo", 132],
  ["s05-chip", r2(T.p5 + 0.02), T.atras, "Sábado, 9:00.", "", 132],
  ["s06-chip", r2(P2 + 0.02), T.q1t, "Antes: lunes 28 de diciembre.", "verde", 132],
  ["s07-chip", T.q2, T.q2i, "Lunes 4 de enero, 8:30.", "verde", 132],
  ["s08-chip", T.q4, T.q4e, "Viernes 8 de enero, 17:30.", "verde", 132],
];
for (const [id, ini0, fin0, txt, cls, top, px = 62] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; font-size: ${px}px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: ini0 === 0 ? "" : `      tl.fromTo(q(".chip"), { scale: 0.86, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}
// el cartel "Un aviso en diciembre más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 176px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 134px; margin-top: 14px; }
    P .linea.d { font-size: 150px; margin-top: 22px; }
    P .l { display: inline-block; position: relative; color: ${CR}; -webkit-text-stroke: 16px ${NAVY}; paint-order: stroke fill; text-shadow: 0 16px 0 ${NAVY}, 10px 16px 0 ${NAVY}; }
    P .esp { display: inline-block; width: 0.32em; }`,
    html: `      <div class="fondo"></div>
      <svg class="manchas" viewBox="0 0 1480 2320" aria-hidden="true">
        <g class="giraA" style="transform-origin: 740px 1160px">
          <path d="M260 300 C 420 150, 640 260, 600 430 C 570 590, 330 640, 230 520 C 130 410, 140 380, 260 300 Z" fill="#3fa60a"/>
          <path d="M1080 420 C 1280 330, 1420 520, 1320 660 C 1220 800, 1000 760, 960 620 C 930 520, 980 470, 1080 420 Z" fill="${CR}" opacity="0.9"/>
          <path transform="translate(-40 330)" d="M180 1500 C 330 1380, 560 1460, 540 1640 C 520 1800, 300 1840, 200 1730 C 110 1630, 90 1570, 180 1500 Z" fill="${CR}" opacity="0.9"/>
          <path d="M1000 1680 C 1180 1580, 1380 1700, 1330 1880 C 1280 2050, 1040 2070, 960 1940 C 900 1840, 900 1740, 1000 1680 Z" fill="#3fa60a"/>
          <path d="M620 2040 C 760 1980, 880 2060, 850 2160 C 820 2260, 660 2270, 610 2190 C 570 2130, 560 2070, 620 2040 Z" fill="#16243d" opacity="0.85"/>
          <path d="M700 120 C 820 70, 920 140, 890 230 C 860 320, 720 320, 680 250 C 650 200, 640 150, 700 120 Z" fill="#16243d" opacity="0.85"/>
        </g>
        <g class="burbujas">
          <circle class="bu" cx="240" cy="1500" r="34" fill="none" stroke="${CR}" stroke-width="10"/>
          <circle class="bu" cx="1270" cy="1560" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1620" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1400" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1960" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="560" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Un", "aviso"])}
        ${lin("b", ["en", "diciembre"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Un aviso en diciembre" entra con el narrador, "más tarde…" cuando dice "más"
        const t0 = i < nAB ? i * 0.032 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});`,
  });
}
// C · "Comentá VIAJE" + "y te mando cómo funciona para tu taller", debajo de la cara de Óscar
{
  const id = "s10-palabra", ini = r2(T.o17 + 0.02), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1036px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 156px/1.08 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 14px"><span class="sel"><b></b><em>VIAJE</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu taller</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.88, y: 20 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.035, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.o17 - 0.02)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.o17 + 0.14)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1512px; padding: 8px 14px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Aviso, turno y revisión</div><div class="a">antes del viaje</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.85 }, { scale: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}
// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto ANTES de la ganancia final (~+7 dB): en el final, ningún efecto ni la cama pasan -31 LUFS.
const TECHO = -38;
const esCama = (f) => f.startsWith("bgm/") || /calle|murmullo/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.4)]); };
const vibra = (t, d = 0.5, techo = -40) => s("sfx/vibra.wav", t, 0, { techo, dur: d, fin: 0.08 });
const noti = (t, techo = -38) => { vibra(t - 0.2, 0.45, techo - 2); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo, desde: 0.055 });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo, lp: 2600, fi: 0.004, dur: 0.05, fin: 0.03, pico: -36 });   // (r1) sin el clic digital del archivo
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const tono = (t, techo = -42) => s("sfx/k-tono.wav", t, 0, { techo, lp: 3400 });   // el tono de la llamada saliente (Kenney, CC0)
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
const motorSfx = (a, b, techo = -50) => s("sfx/motor.mp3", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 900 });
const aire = (a, b, techo = -54) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 1300, sinHueco: true });
const musica = (a, b, desde, o = {}) => s("bgm/pizzicato-lleno.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.12, fin: 0.05, techo: -40, ...o });
const flop = (t) => { s("sfx/k-cloth_2.wav", t - 0.02, 0, { techo: -36, pico: -12 }); s("sfx/k-cloth_1.wav", t, 0, { techo: -36, vel: 0.7 }); s("sfx/k-bolsa-0.wav", t + 0.02, 0, { techo: -37, vel: 0.75 }); };   // la sombrilla: la tela que se infla y el golpe
const COSAS = ["k-cloth_1.wav", "k-bolsa-m.wav", "k-metal-medio-1.wav", "k-bolsa-0.wav"];
// ---- parte 1 ----
calle(0, T.p4f, -48); musica(0, T.flop - 0.02, 0, { fi: 0, fin: 0.04, techo: -39 });                    // corta seca en el FLOP
s("sfx/llaves.wav", 0.02, 0, { techo: -42, dur: 0.4, fin: 0.15 }); voz("w1", T.w1, 0.5); voz("o2", T.o2, 0.5);
whoosh(T.p2 - 0.05, -46); tic(T.p2 + 0.06, -44); s("sfx/k-cloth_1.wav", T.p2 + 0.5, 0, { techo: -45 }); voz("m3", T.m3, 0.5); whoosh(T.p2w - 0.04, -49); voz("w4", T.w4, 0.5); s("sfx/k-bolsa-m.wav", T.w4 + 0.9, 0, { techo: -43 });
whoosh(T.p3 - 0.05, -45); SALTOS.forEach(([, t0], i) => s(`sfx/${COSAS[i % 4]}`, t0 + 0.1, 0, { techo: -41 })); for (const t of [T.s2, T.s3]) tic(t, -41);
s("sfx/fs-rueda.wav", T.rueda + 0.32, 0, { techo: -39, dur: 0.6, fin: 0.2 }); pop(T.s2 + 0.1, -42); pop(T.s3 + 0.1, -42);
whoosh(T.p4 - 0.05, -46); voz("m5", T.m5, 0.5); s("sfx/k-bolsa-0.wav", T.palmada, 0, { techo: -36 }); whoosh(T.p4i - 0.04, -47); voz("m6", T.m6, 0.5); s("sfx/glitch-1.mp3", T.m6 + 0.55, 0, { desde: 0.2, techo: -43, dur: 0.2, fin: 0.06 });
whoosh(T.p4o - 0.04, -48); voz("o7", T.o7, 0.5); aire(T.p4f, T.p5, -52); flop(T.flop);
// P5 · la playa: olas y gaviota, que se cortan secas cuando la cámara se va
s("sfx/bsb-olas.wav", T.p5, 0, { desde: 3.0, dur: r2(T.atras + 0.12 - T.p5), fi: 0.06, fin: 0.03, extra: 5.5 }); s("sfx/gaviota.wav", T.p5 + 0.08, 0, { extra: 5.5, dur: r2(T.atras + 0.04 - T.p5), fin: 0.05 }); voz("w8", T.w8, 0.5);
s("sfx/whoosh.mp3", T.atras + 0.3, 0, { techo: -41 }); aire(T.atras + 0.05, T.atras + 0.6, -56); calle(T.atras + 0.34, P1 + 0.1, -46); s("sfx/k-metal-medio-1.wav", T.frena + 0.1, 0, { techo: -41, dur: 0.5, fin: 0.2 });
s("sfx/glitch-1.mp3", T.rot, 0, { desde: 0.2, techo: -40, dur: 0.22, fin: 0.06 }); voz("g9", T.g9, 0.5); s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: r2(Math.max(0.4, P1 - T.sting)), fin: 0.2 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -43 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.36, MAS + 0.02, MAS + 0.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
aire(P2 - 0.1, T.q2 + 0.1, -52); musica(P2 - 0.25, T.q4e - 0.02, 0.8, { fi: 0.25, fin: 0.04, techo: -41.5 });   // corta seca en la mirada de Q4
vibra(T.vib, 0.4, -37); voz("w11", T.w11, 0.5); whoosh(T.q1g - 0.04, -49); voz("g12", T.g12, 0.5);
whoosh(T.q1t - 0.04, -46); pop(T.q1t + 0.12, -43); toque(T.tsi, -37); pop(T.q + 0.02, -42); pop(T.sab, -41); whoosh(T.turno - 0.02, -43); ding(T.turno + 0.24, -41); toque(T.res, -36); ding(T.res + 0.14, -38);
whoosh(T.q2 - 0.04, -46); calle(T.q2, T.q2t, -48); voz("o13", T.o13, 0.5); s("sfx/fs-rueda.wav", T.alza, 0, { techo: -40, dur: 0.4, fin: 0.15 }); voz("m14", T.m14, 0.5); whoosh(T.q2i - 0.04, -48); voz("m6", T.m6b, 0.5); whoosh(T.q2o - 0.04, -49); voz("o15", T.o15, 0.5);
whoosh(T.q2t - 0.04, -46); for (let i = 0; i < 4; i++) tic(T.q2t + 0.06 + i * 0.06, -41); pop(T.cor, -42); ding(T.pron, -38);
whoosh(T.q3 - 0.04, -46); for (let i = 0; i < 5; i++) tic(T.q3 + 0.08 + i * 0.13, -42); s("sfx/bsb-caja.wav", T.cob, 0, { techo: -38, dur: 0.6, fin: 0.2 });
// Q4 · el mismo encuadre y el mismo audio; la mirada, sin música
whoosh(T.q4 - 0.04, -46); calle(T.q4, T.q4e, -48); voz("w1", T.w1b, 0.5); aire(T.q4e, T.c + 0.15, -52); voz("o16", T.o16, 0.5);
flop(T.flop2); s("sfx/whoosh.mp3", T.q4f - 0.02, 0, { techo: -39 }); voz("g9", T.g9b, 0.5); musica(T.c - 0.06, DUR, 8.0, { fi: 0.12, fin: 0.6 });
// C
calle(T.c, DUR, -50); whoosh(T.c - 0.08, -44); voz("o17", T.o17, 0.5); pop(T.palabra + 0.02, -40); pop(T.cierre + 0.05, -42);
// pop suave en la entrada de cada burbuja (no en las pausas mudas)
for (const t of [T.o2, T.m3, T.w4, T.m5, T.m6, T.o7, T.w8, T.g9, T.w11, T.g12, T.o13, T.m14, T.m6b, T.o15, T.w1b, T.o16, T.g9b]) pop(t - 0.04, -45);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.6])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.3);   // (r1) 0,42 → 0,3: los huecos no quedan en pozo
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, x[0].startsWith("bgm/") && a >= P2 - 0.3 ? 0 : HUECO_K, 0.12])];   // (r1) desde la solución, la música no baja en los huecos (+3 dB)
}
if (process.env.DBG) { const [a, b] = process.env.DBG.split(",").map(Number); for (const x of S) { const e = x[1] + (x[3].dur ?? 1); if (x[1] < b && e > a) console.error(x[0], x[1], x[3].techo ?? "", x[3].dur ?? ""); } }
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
// el bus suma +6 dB antes de la ganancia: el techo se cumple DESPUÉS del bus (por eso -6)
// CAMA: la música y la calle suben CAMA dB sobre su techo (se oyen bajo la voz); los huecos sin voz se verifican con
// medir-sfx.py (≤ -31)
const CAMA = Number(process.env.CAMA ?? 7.5);   // (r1) 9 → 7,5: los arranques y colas de voz quedaban < 6 LU sobre la cama
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, Math.min(o.techo ?? TECHO, TECHO) - 6 - L.M, (o.pico ?? PICO) - L.pk) + (esCama(f) ? CAMA : 0) + (o.extra ?? 0)); };
function mezcla(lista, salida, dur) {
  const args = ["-y", "-loglevel", "error"];
  const filtros = [];
  lista.forEach((x, i) => {
    const [f, ini, , o] = x;
    if (o.loop) args.push("-stream_loop", "-1");
    args.push("-i", `assets/${f}`);
    let c = `[${i}:a]aresample=48000,${filtroVel(o)}aformat=channel_layouts=stereo`;
    if (o.desde || o.dur) c += `,atrim=start=${o.desde ?? 0}${o.dur ? `:duration=${o.dur}` : ""},asetpts=PTS-STARTPTS`;
    if (o.lp) c += `,lowpass=f=${o.lp}`; if (o.lp2) c += `,lowpass=f=${o.lp2}`;
    if (o.hp) c += `,highpass=f=${o.hp}`;
    if (o.fin && o.dur) c += `,afade=t=out:st=${r2(o.dur - o.fin)}:d=${o.fin}`;
    if (o.fi) c += `,afade=t=in:st=0:d=${o.fi}`;
    if (o.voz) c += ",acompressor=threshold=-24dB:ratio=2:attack=8:release=150:makeup=2.5";
    c += `,volume=${ganancia(x)}dB`;
    for (const [a0, b0, k, rr = 0.4] of o.duck || []) { if (!k) continue; const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1-${k}*clip((t-${a})/${rr},0,1)*clip((${b}-t)/${rr},0,1)':eval=frame`; }
    c += `,adelay=${Math.round(ini * 1000)}|${Math.round(ini * 1000)},apad=whole_dur=${dur}[a${i}]`;
    filtros.push(c);
  });
  filtros.push(`anullsrc=r=48000:cl=stereo,atrim=duration=${dur}[z]`);   // ancla: amix sin entrada en t = 0 daba silencio
  filtros.push(`[z]${lista.map((_, i) => `[a${i}]`).join("")}amix=inputs=${lista.length + 1}:normalize=0:dropout_transition=0,atrim=duration=${dur}[m]`);
  args.push("-filter_complex", filtros.join(";"), "-map", "[m]", "-ar", "48000", "-c:a", "pcm_f32le", salida);
  execFileSync("ffmpeg", args, { maxBuffer: 1e8 });
}
if (!process.env.SINAUDIO) {
  fs.mkdirSync("assets/audio", { recursive: true });
  mezcla(S, "assets/audio/mezcla-cruda.wav", DUR);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,acompressor=threshold=-24dB:ratio=1.5:attack=30:release=400:makeup=1", "-ar", "48000", "-c:a", "pcm_f32le", "assets/audio/mezcla-bus.wav"]);
  if (process.env.MEDIR) {
    // (r1) los stems pasan por el MISMO bus que la mezcla (volumen +6 y compresor): medir.py mide lo que suena
    for (const [f, filt] of [["voz", (x) => x[3].voz], ["resto", (x) => !x[3].voz]]) { mezcla(S.filter(filt), `assets/audio/stem-${f}-crudo.wav`, DUR); execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", `assets/audio/stem-${f}-crudo.wav`, "-af", "volume=6dB,acompressor=threshold=-24dB:ratio=1.5:attack=30:release=400:makeup=1", "-ar", "48000", "-c:a", "pcm_f32le", `assets/audio/stem-${f}.wav`]); fs.unlinkSync(`assets/audio/stem-${f}-crudo.wav`); }
  }
  const OBJ = Number(process.env.OBJ ?? -14);
  const medirI = (f) => Number([...execSync(`ffmpeg -hide_banner -i ${f} -af ebur128 -f null - 2>&1`).toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  let gan = r2(OBJ - medirI("assets/audio/mezcla-bus.wav"));
  let usada = gan;
  for (let k = 0; k < 3; k++) {
    usada = gan;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=0.675:attack=1:release=50:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
    const I = medirI("assets/audio/mezcla.wav");
    if (Math.abs(OBJ - I) <= 0.2) break;
    gan = r2(gan + (OBJ - I));
  }
  fs.writeFileSync("assets/audio/ganancia.txt", String(usada));   // medir.py le suma los +6 del bus
  fs.unlinkSync("assets/audio/mezcla-bus.wav"); fs.unlinkSync("assets/audio/mezcla-cruda.wav");
}
// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 20 + i, 1)).join("\n"); // el cartel va siempre
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 860px";   // el iris abre sobre Walter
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
      #precarga2 { position: absolute; left: -9999px; font: 700 40px "Caveat"; }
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
      <div id="precarga">Talleres</div><div id="precarga2">Diez</div>
      <div id="fondo" class="clip" data-start="0" data-duration="${DUR}" data-track-index="0"></div>
${abajo}
      <div id="capa3d" class="clip" data-start="0" data-duration="${DUR}" data-track-index="1"><canvas id="tres" width="1080" height="1920"></canvas></div>
${arriba}
      <audio id="mezcla" src="assets/audio/mezcla.wav" data-start="0" data-duration="${DUR}" data-track-index="40" data-volume="1"></audio>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.28, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
