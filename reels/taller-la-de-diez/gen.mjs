// Genera todo taller-la-de-diez desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (silencio interno)
//   - compositions/*.html: la capa plana de arriba (TALLERES MECÁNICOS, los chips de hora, el cartel "Un código en cada llave
//     más tarde…", "Comentá DIEZ" y la línea chica); las burbujas y los rótulos son 3D pegados a la cámara (assets/tres.js)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// Esqueleto de reels/taller-el-repuesto. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no
// rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): o Óscar · m Maxi · w Walter · nar el cartel. m4 ("Hay de ocho, de nueve y de
// once."), o5 ("Andá a comprar otra.") y o15 ("Cuando termines, pasámela.") quedaron afuera (recortes).
const VOCES = ["o1", "m2", "o3", "m6", "w7", "o8", "w9", "m10", "o11", "w12", "m14", "m16", "w17", "o18", "w19", "w20", "o21", "o22"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { o22: JSON.parse(fs.readFileSync("assets/voice/palabras-o22.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const MAS = r2(0.06 + palT("nar", /más/i, 1.39) - 0.08);
const T = {};
const ALIAS = { o1b: "o1" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// los silencios internos de una toma ([inicio, fin]): el más largo parte una línea en dos (la burbuja muestra la segunda
// mitad recién cuando suena)
function silencios(k, n = -38, d = 0.08) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=${n}dB:d=${d} -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k, cual = "largo", n, d) => {
  const L = silencios(k, n, d);
  if (!L.length) return r2(LEN[k] * 0.5);
  const s = cual === "ultimo" ? L[L.length - 1] : cual === "primero" ? L[0] : L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m));
  return r2(s[1] - 0.02);
};
const CORTE = Object.fromEntries(["w7", "m10", "m14", "m16", "w19"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 · miércoles 9:40 ----
// P1 · cuadro 0: el auto de Graciela arriba, Óscar abajo con la palma vacía: "¿Quién tiene la de diez?" y push-in a la silueta
// "10" vacía · P1m plano a dos: "Ayer estaba." · P1o primer plano, pausa: "Ayer la compré."
T.o1 = 0.12;
T.push = r2(fin("o1") - 0.22); T.p1m = r2(T.push + 0.92); T.m2 = r2(T.p1m + 0.08);
T.p1o = r2(fin("m2") + 0.03); T.o3 = r2(T.p1o + 0.22);
// P2b el reloj corre, Óscar mira el auto trabado · P2m 11:10: Maxi con el casco y la llave nueva · P2r el elevador y la plata, en dos tiempos
T.p2b = r2(fin("o3") + 0.06);
T.p2m = r2(T.p2b + 0.64); T.m6 = r2(T.p2m + 0.1);
T.p2r = r2(fin("m6") + 0.03); T.rot1 = r2(T.p2r + 0.04); T.rot2 = r2(T.p2r + 1.02);
// P3 · entra el auto de Walter, clinc clinc clinc · P3w Walter: "Óscar, me hace un ruidito." · P3o "¿Desde cuándo?" · P3v "Desde
// que vengo acá." · P3h desde el motor: el capó sube, las caras (pausa, música cortada) · P3i las siete llaves · P3m "Jefe… la de
// diez." · P3c "¿Cuál?" · P3n Walter entre los dos: "¿No venían con el auto?" · P3x Óscar a cámara
T.p3 = r2(T.p2r + 2.3); T.cl1 = r2(T.p3 + 0.22); T.cl2 = r2(T.p3 + 0.5); T.cl3 = r2(T.p3 + 0.82);
T.p3w = r2(T.p3 + 1.16); T.w7 = r2(T.p3w + 0.06);
T.p3o = r2(fin("w7") + 0.04); T.o8 = r2(T.p3o + 0.05);
T.p3v = r2(fin("o8") + 0.05); T.w9 = r2(T.p3v + 0.08);
T.p3h = r2(fin("w9") + 0.1); T.capo = r2(T.p3h + 0.04);
T.p3i = r2(T.p3h + 1.28);   // el capó sube en 0,35 s y quedan ~0,9 s de caras en silencio
T.cuenta = r2(T.p3i + 0.12); T.cae = r2(T.p3i + 0.78);
T.p3m = r2(T.p3i + 1.36); T.m10 = r2(T.p3m + 0.04);
T.p3c = r2(fin("m10") + 0.04); T.o11 = r2(T.p3c + 0.2);
T.p3n = r2(fin("o11") + 0.34); T.w12 = r2(T.p3n + 0.12);
T.p3x = r2(fin("w12") + 0.03); T.sting = r2(T.p3x + 0.02);
const P1 = r2(T.p3x + 0.72);
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.34));
// ---- parte 2 · el mismo miércoles, con un código en cada herramienta ----
// Q1 · 9:30, el panel con chapitas: Maxi descuelga la 10 y le pasa el lector (pip) · Q1t la ficha en la tablet
T.q1 = P2; T.saca = r2(P2 + 0.3); T.scan = r2(P2 + 0.92); T.rotQ1 = r2(P2 + 0.12);
T.q1t = r2(P2 + 1.42); T.ficha = r2(T.q1t + 0.12);
// Q2 · 9:40, el cuadro 0 otra vez (el mismo audio) · Q2m Maxi en el motor de Walter levanta la llave · Q2t la ficha en el atril
// bajo su voz · Q2r Óscar vuelve a lo suyo, rótulo verde
T.q2 = r2(T.q1t + 1.3); T.o1b = r2(T.q2 + 0.1);
T.q2m = r2(fin("o1b") + 0.04); T.m14 = r2(T.q2m + 0.06);
T.q2t = r2(T.m14 + CORTE.m14 - 0.02);
T.q2r = r2(T.q2t + 1.0); T.rotQ2 = r2(T.q2r + 0.05);
// Q3 · 9:55: la llave sobre la batería y el capó que baja · Q3t [Cerrar orden] → "Falta devolver: 1" · Q3m "¡Pará, Walter! Falta la
// de diez." · Q3w "¿Esa tampoco venía con el auto?" · Q3o "Esa es mía, Walter." · Q3d pip, "Devuelta 9:56 ✓", "Orden cerrada ✓"
T.q3 = r2(T.q2r + 1.0); T.baja = r2(T.q3 + 0.52);
T.q3t = r2(T.q3 + 1.08); T.toca = r2(T.q3t + 0.38); T.falta = r2(T.toca + 0.16);
T.q3m = r2(T.falta + 1.8); T.m16 = r2(T.q3m + 0.05);
T.q3a = r2(T.m16 + CORTE.m16 - 0.12); T.q3w = r2(Math.max(fin("m16") + 0.04, T.q3a + 1.1)); T.q3k = r2(T.q3w - 0.5); T.w17 = r2(T.q3w + 0.06);
T.q3o = r2(fin("w17") + 0.05); T.o18 = r2(T.q3o + 0.06);
T.q3d = r2(fin("o18") + 0.02); T.pip2 = r2(T.q3d + 0.1); T.cerrada = r2(T.q3d + 0.42);
// Q4 · el panel "Herramientas afuera: 3 → 2"
T.q4 = r2(T.q3d + 0.97); T.dos = r2(T.q4 + 0.45); T.rotQ4 = r2(T.q4 + 0.2);
// Q5 · el auto se va marcha atrás sin un solo clinc, frena en el portón: "Óscar… no hace ruido." · Q5p los dos se miran (pausa) ·
// Q5w "¿Será grave?" · Q5o "Andá, Walter." · Q5s el auto se va y el rótulo al panel completo
T.q5 = r2(T.q4 + 2.15); T.frena = r2(T.q5 + 0.66);
T.q5v = r2(T.q5 + 0.72); T.w19 = r2(T.q5v + 0.05);
T.q5p = r2(fin("w19") + 0.02);
T.q5w = r2(T.q5p + 0.66); T.w20 = r2(T.q5w + 0.06);
T.q5o = r2(fin("w20") + 0.05); T.o21 = r2(T.q5o + 0.06);
T.q5s = r2(fin("o21") + 0.02); T.rotQ5 = r2(T.q5s + 0.05);
// C · Óscar a cámara delante del panel completo: "Comentá DIEZ…"
T.c = r2(T.q5s + 1.19); T.o22 = r2(T.c + 0.04);
T.palabra = r2(T.o22 + Math.max(0.3, palT("o22", /DIEZ/i, 0.38) - 0.05));
const DUR = Math.ceil((Math.ceil((T.c + LEN.o22 + 0.1) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.65));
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
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const CORTE = ${JSON.stringify(CORTE)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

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


// P1 · el rubro: "TALLERES / MECÁNICOS" enorme arriba, entero desde el cuadro 0, y el chip "Miércoles, 9:40." debajo
{
  const id = "s00-rubro", ini = 0, dur = r2(T.push + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 70px; padding: 16px 4px 24px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 132px/1.08 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 14px; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 440px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>TALLERES</em></span></div><div class="tx"><span class="sel"><b></b><em>MECÁNICOS</em></span></div></div>
      <div class="chip">Miércoles, 9:40.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", r2(T.p2m), r2(T.p2r), "11:10.", "rojo"],
  ["s02-chip", r2(P2 + 0.02), r2(T.q1t), "Otro miércoles, 9:30.", ""],
  ["s03-chip", r2(T.q2), r2(T.q2m), "9:40.", "verde"],
  ["s04-chip", r2(T.q3), r2(T.q3t), "9:55.", ""],
];
for (const [id, ini0, fin0, txt, cls] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 200px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}
// el cartel "Un código en cada llave más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .linea { display: block; font: 900 140px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 126px; margin-top: 12px; }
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
        ${lin("a", ["Un", "código"])}
        ${lin("b", ["en", "cada", "llave"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Un código" entra con el narrador, "en cada llave" cuando dice "en", "más tarde…" cuando dice "más"
        const t0 = i < nA ? i * 0.028 : i < nAB ? ${r2(palT("nar", /^en$/i, 0.5) - 0.02)} + (i - nA) * 0.03 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});`,
  });
}
// C · "Comentá DIEZ" + "y te mando cómo funciona para tu taller", debajo de la cara de Óscar
{
  const id = "s10-palabra", ini = r2(T.o22 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 970px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 22px"><span class="sel"><b></b><em>DIEZ</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu taller</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.o22 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.o22 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 1420px; padding: 12px 18px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cada herramienta: quién la tiene</div><div class="a">y en qué auto</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);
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
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const tono = (t, techo = -42) => s("sfx/k-tono.wav", t, 0, { techo, lp: 3400 });   // el tono de la llamada saliente (Kenney, CC0)
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
// ---- parte 1 ----
const clinc = (t, n = 1, techo = -36) => s(`sfx/fs-clinc-${n}.wav`, t, 0, { techo, ...(n === "cae" ? {} : { hp: 800 }), ...(n === 2 ? { desde: 0.04 } : {}) });
calle(0, T.p3h, -47); calle(T.p3m + 0.6, P1 + 0.02, -49);
s("sfx/calle-tramo.wav", T.p3h, 0, { loop: true, desde: 6.0, dur: r2(T.p3m + 0.7 - T.p3h), fi: 0.1, fin: 0.1, techo: -58, lp: 1200, sinHueco: true });   // room tone de la pausa
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p1o + 0.1), fin: 0.15, techo: -38 });
s("sfx/bsb-neumatica.wav", 0.35, 0, { desde: 0.1, dur: 0.6, fi: 0.05, fin: 0.25, techo: -50, lp: 2200 });
voz("o1", T.o1, 0.5);
s("sfx/whoosh.mp3", T.push - 0.02, 0, { techo: -43 });
whoosh(T.p1m - 0.04, -48); voz("m2", T.m2, -2);
whoosh(T.p1o - 0.04, -48); voz("o3", T.o3, 0.5);
s("bgm/pizzicato.wav", T.p1o + 0.05, 0, { desde: 2.0, dur: r2(T.p2b - T.p1o), fi: 0.08, fin: 0.12, techo: -46, lp: 1400 });
// P2 · el cajón, el reloj, el casco y la llave nueva, el rótulo
s("bgm/pizzicato-lleno.wav", T.p2b - 0.02, 0, { loop: true, desde: 3.0, dur: r2(T.p3h - T.p2b + 0.04), fi: 0.1, fin: 0.03, techo: -40 });   // corta seca en la pausa del capó
whoosh(T.p2b - 0.04, -48); for (let d = 0.1; d < T.p2m - T.p2b - 0.05; d += 0.14) tic(T.p2b + d, -44);
whoosh(T.p2m - 0.04, -46); pasos(T.p2m + 0.0, T.p2m + 0.5, -45, 0.24); voz("m6", T.m6);
whoosh(T.p2r - 0.04, -46); s("sfx/glitch-1.mp3", T.rot1 + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 }); tic(T.rot1 + 0.2, -42); s("sfx/glitch-1.mp3", T.rot2 + 0.03, 0, { desde: 0.2, techo: -43, dur: 0.22, fin: 0.06 }); tic(T.rot2 + 0.2, -41);
// P3 · el auto entra con el clinc; Walter; el capó; las siete; el remate
whoosh(T.p3 - 0.04, -46); s("sfx/auto-entra.wav", T.p3 - 0.05, 0, { desde: 0.5, dur: 1.5, fi: 0.08, fin: 0.35, techo: -48, lp: 1500 });
clinc(T.cl1, 1, -36); clinc(T.cl2, 2, -36); clinc(T.cl3, 1, -36);
whoosh(T.p3w - 0.04, -48); voz("w7", T.w7, 0.5);
whoosh(T.p3o - 0.04, -48); voz("o8", T.o8, 0.5);
whoosh(T.p3v - 0.04, -48); voz("w9", T.w9, 0.5);
s("sfx/k-chapa-pesada.wav", T.capo, 0, { techo: -38 });
s("sfx/whoosh.mp3", T.p3i - 0.06, 0, { techo: -42 });
for (let i = 0; i < 6; i++) tic(T.cuenta + i * 0.09, -40);
clinc(T.cae + 0.2, "cae", -36);
voz("m10", T.m10, -6);
whoosh(T.p3c - 0.04, -52); voz("o11", T.o11, 2);
whoosh(T.p3n - 0.04, -47); voz("w12", T.w12, 0.5);
s("bgm/pizzicato.wav", T.p3n, 0, { desde: 5.0, dur: r2(P1 - T.p3n), fi: 0.12, fin: 0.1, techo: -44 });
s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: 0.6, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -43 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, r2(palT("nar", /^en$/i, 0.5) + 0.04), MAS + 0.02, MAS + 0.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 0.8, dur: r2(T.q5p - P2 + 0.02), fi: 0.4, fin: 0.04, techo: -38 });   // corta en la pausa de "¿Será grave?"
s("bgm/pizzicato-lleno.wav", T.o21 - 0.02, 0, { desde: 3.0, dur: r2(T.c - T.o21), fi: 0.1, fin: 0.1, techo: -38 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
calle(P2, DUR, -50);
clinc(T.saca, 2, -42); s("sfx/bsb-pip.wav", T.scan, 0, { techo: -38 }); pop(T.rotQ1, -46);
whoosh(T.q1t - 0.04, -46); ding(T.ficha, -42);
whoosh(T.q2 - 0.04, -46); voz("o1", T.o1b, 0.5);
whoosh(T.q2m - 0.04, -48); voz("m14", T.m14, -2.2);
whoosh(T.q2t - 0.04, -52);
whoosh(T.q2r - 0.04, -48); pop(T.rotQ2, -42); ding(T.rotQ2 + 0.12, -43); s("sfx/bsb-neumatica.wav", T.q2r + 0.55, 0, { desde: 0.1, dur: 0.6, fi: 0.05, fin: 0.25, techo: -46, lp: 2200 });
whoosh(T.q3 - 0.04, -46); s("sfx/k-chapa-pesada.wav", T.baja + 0.36, 0, { techo: -38 });
whoosh(T.q3t - 0.04, -46); toque(T.toca - 0.02, -39); s("sfx/notification.mp3", T.falta + 0.02, 0, { techo: -36, dur: 0.35, fin: 0.12 });
whoosh(T.q3m - 0.04, -46); voz("m16", T.m16, -2.6);
s("sfx/k-chapa-pesada.wav", T.q3a, 0, { techo: -41 });
whoosh(T.q3w - 0.04, -48); voz("w17", T.w17, 0.5);
whoosh(T.q3o - 0.04, -48); clinc(T.q3o + 0.02, 2, -46); voz("o18", T.o18, 0.5);
s("sfx/bsb-pip.wav", T.pip2, 0, { techo: -39 }); ding(T.cerrada, -39);
whoosh(T.q4 - 0.04, -47); ding(T.q4 + 0.1, -41); tic(T.dos, -40); tic(T.dos + 0.35, -40); pop(T.rotQ4, -46);
// Q5 · el motor parejo, ningún clinc; la pausa sin música; el auto que se va
whoosh(T.q5 - 0.04, -46); s("sfx/motor.mp3", T.q5 + 0.02, 0, { desde: 0.3, dur: 0.95, fi: 0.08, fin: 0.3, techo: -38, lp: 3500 }); s("sfx/auto-entra.wav", T.frena - 0.3, 0, { desde: 5.7, dur: 0.6, fi: 0.05, fin: 0.15, techo: -44 });
voz("w19", T.w19, 0.5);
s("sfx/calle-tramo.wav", T.q5p, 0, { loop: true, desde: 6.0, dur: r2(T.q5o - T.q5p), fi: 0.1, fin: 0.1, techo: -56, lp: 1400, sinHueco: true });
whoosh(T.q5w - 0.04, -52); voz("w20", T.w20, 1.5);
whoosh(T.q5o - 0.04, -48); voz("o21", T.o21, 0.5);
s("sfx/motor.mp3", T.q5s - 0.05, 0, { desde: 0.3, dur: 1.2, fi: 0.08, fin: 0.4, techo: -42, lp: 2200 }); pop(T.rotQ5, -44); ding(T.rotQ5 + 0.12, -43);
// C · Óscar a cámara
whoosh(T.c - 0.08, -44);
voz("o22", T.o22, 0.5);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (no en "Jefe…", "¿Cuál?" ni "¿Será grave?": pausas mudas)
for (const t of [T.o1, T.m2, T.o3, T.m6, T.w7, T.o8, T.w9, T.w12, T.o1b, T.m14, T.m16, T.w17, T.o18, T.w19, T.o21]) pop(t - 0.04, -43);
for (const x of S) if (x[0].startsWith("bgm/") && x[1] < T.cl1 && x[1] + (x[3].dur ?? 0) > T.cl1) x[3].duck = [[T.p3 - 0.1, T.p3w + 0.1, 0.5, 0.15]];   // (r1) la música deja lugar a los tres clinc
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
    if (o.lp) c += `,lowpass=f=${o.lp}`;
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
const IRIS_C = "760px 900px";   // el iris abre sobre el panel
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
