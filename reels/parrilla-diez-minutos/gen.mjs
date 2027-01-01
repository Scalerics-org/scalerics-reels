// Genera todo parrilla-diez-minutos desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (silencio interno)
//   - compositions/*.html: la capa plana (PARRILLAS, los chips, el cartel "Una foto del punto más tarde…", "Comentá JUGOSO" y la línea chica);
//     burbujas, rótulos y pantallas son 3D (assets/tres.js, que se arma con ./mk.sh)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// Esqueleto de reels/parrilla-quien-trabaja. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no rehace la mezcla.
// VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): w Walter · s Susana · f Fabián · r Raúl · coro · nar el cartel
const VOCES = ["w1", "s2", "f3", "f4", "r5", "f6", "r7", "w8", "s9", "coro", "r11", "f12", "w14", "s15", "f16", "r17", "w18", "s19", "w20", "s21", "f22", "f23", "r24", "f25", "r26", "r27"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { r27: JSON.parse(fs.readFileSync("assets/voice/palabras-r27.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const MAS = 1.42;   // "más" (en la onda de la toma 13-b)
const T = {};
const fin = (k) => r2(T[k] + LEN[k]);
const fin1 = (k, voz) => r2(T[k] + LEN[voz]);   // el mismo audio en otro momento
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
const CORTE = Object.fromEntries(["f4", "f6", "r11"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 ----
// P1 · cuadro 0: los dos cortes en alto, iguales · "Está crudo." "Está seco." · Fabián compara · "Son iguales."
T.p1 = 0; T.sube = 1.35; T.w1 = 0.06; T.s2 = r2(fin("w1") + 0.02); T.f3 = r2(fin("s2") + 0.44);
// P2 · la parrilla: los dos platos · Raúl con el corte colgando
T.p2 = r2(fin("f3") + 0.1); T.f4 = r2(T.p2 + 0.02); T.r5 = r2(fin("f4") + 0.1); T.f6 = r2(fin("r5") + 0.32); T.menos = r2(T.f6 + CORTE.f6);
T.p2g = r2(fin("f6") + 0.04); T.r7 = r2(T.p2g + 0.64);
// P3 · 21:58: los dos cambiados · el cruce de platos · prueban, se frenan, se miran · a coro
T.p3 = r2(fin("r7") + 0.2); T.w8 = r2(T.p3 + 0.16); T.s9 = r2(fin("w8") + 0.08);
T.p3x = r2(fin("s9") + 0.08); T.cruza = r2(T.p3x + 0.16); T.p3c = r2(T.p3x + 1.06); T.coro = r2(T.p3c + 0.78);
// P4 · "¿Y? ¿A punto?" · la pausa · "De irse." · la plata
T.p4 = r2(fin("coro") + 0.26); T.r11 = r2(T.p4 + 0.08); T.f12 = r2(fin("r11") + 0.58);
T.p4p = r2(fin("f12") + 0.2); T.rot = r2(T.p4p + 0.1); T.sting = r2(T.p4p + 1.75);
const P1 = r2(T.p4p + 2.26);
const P2 = r2(P1 + LEN.nar + 0.14);
// ---- parte 2 ----
// Q1 · los celulares · la pantalla de Walter · barrido · la de Susana
T.q1 = P2; T.q1w = r2(P2 + 0.66); T.toc1 = r2(T.q1w + 1.15); T.w14 = r2(T.toc1 + 0.28); T.barr = r2(fin("w14") + 0.18); T.toc2 = r2(T.barr + 0.72); T.s15 = r2(T.toc2 + 0.28);
// Q2 · "Raúl, dos a punto." · la pantalla de la parrilla · "Son distintos."
T.q2 = r2(fin("s15") + 0.18); T.f16 = r2(T.q2 + 0.05); T.q2i = r2(fin("f16") + 0.06); T.q2r = r2(T.q2i + 1.76); T.r17 = r2(T.q2r + 0.2);
// Q3 · 21:58: cada plato a su silla · desde arriba · "A punto." "A punto." · la mirada cruzada · "Buen provecho."
T.q3 = r2(fin("r17") + 0.18); T.q3i = r2(T.q3 + 0.9); T.q3b = r2(T.q3i + 1.2); T.w18 = r2(T.q3b + 0.2); T.s19 = r2(fin("w18") + 0.1);
T.mir = r2(fin("s19") + 0.06); T.w20 = r2(T.mir + 0.4); T.mis = r2(fin("w20") + 0.12); T.s21 = r2(T.mis + 0.2); T.q3f = r2(fin("s21") + 0.12); T.f22 = r2(T.q3f + 0.16);   // mir: Walter mira el plato de Susana · mis: Susana mira el de Walter · q3f: los tres, cada uno contento con el suyo (el resumen del sábado quedó afuera por duración)
// Q5 · "¿Cómo venís, Raúl?" · la pausa · "De irme."
T.q5 = r2(fin("f22") + 0.12); T.f23 = r2(T.q5 + 0.12); T.r24 = r2(fin("f23") + 0.1); T.f25 = r2(fin("r24") + 0.18); T.q5r = r2(fin("f25") + 0.32); T.r26 = r2(fin("f25") + 0.68);
// C · Raúl a cámara
T.c = r2(fin("r26") + 0.38); T.r27 = r2(T.c + 0.02);
T.palabra = r2(T.r27 + 0.56);
const DUR = Math.ceil((Math.ceil((T.c + LEN.r27 + 0.24) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 1.9);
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
    P .chip.rojo { color: #f29a8c; border-color: #f29a8c; }
    P .chip.verde { color: ${G}; border-color: ${G}; }
    P .chip.gris { color: #c9ccd2; border-color: #c9ccd2; background: #2a2f38; }`;


// P1 · el rubro: "PARRILLAS" enorme arriba, entero desde el cuadro 0 (1,5 s)
{
  const id = "s00-rubro", ini = 0, dur = T.sube;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 36px; right: 36px; top: 128px; padding: 16px 0 20px; border-radius: 34px; background: ${G}; border: 9px solid ${NAVY}; box-shadow: 12px 14px 0 ${NAVY}; text-align: center; font: 900 158px/1.12 "Lexend", sans-serif; letter-spacing: -0.04em; color: ${NAVY}; white-space: nowrap; }`,
    html: `      <div class="caja">PARRILLAS</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.02, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.sube, T.p2, "Sábado, 21:40.", "", 110, 70],
  ["s02-chip", T.p3, T.p3x, "Sábado, 21:58.", "", 110, 70],
  ["s04-chip", r2(P2 - 0.16), T.q1w, "Otro sábado, 21:40.", "verde", 110, 70],
  ["s05-chip", T.q2, T.q2i, "Sábado, 21:42.", "verde", 110, 70],
  ["s06-chip", T.q3, T.q3i, "Sábado, 21:58.", "verde", 110, 70],
  ["s08-chip", T.q5, T.q5r, "Sábado, 23:50.", "verde", 110, 70],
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
// el cartel "Una foto del punto más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .texto { position: absolute; left: 0; right: 0; top: 660px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 158px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.a2 { font-size: 158px; margin-top: 10px; }
    P .linea.d { font-size: 142px; margin-top: 22px; }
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
        ${lin("a", ["Una", "foto"])}
        ${lin("a2", ["del", "punto"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l, .linea.a2 .l").length, nAB = nA;
      letras.forEach((l, i) => {
        // "Una foto del punto" entra con el narrador, "más tarde…" cuando dice "más"
        const t0 = i < nA ? i * 0.024 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});`,
  });
}
// C · "Comentá JUGOSO" + "y te mando cómo funciona para tu parrilla", debajo de la cara de Raúl
{
  const id = "s10-palabra", ini = r2(T.c), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .banda { position: absolute; left: 0; right: 0; top: 1010px; height: 910px; background: #16243d; border-top: 12px solid ${G}; }
    P .carne { position: absolute; left: 330px; top: 1630px; width: 420px; height: 210px; }
    P .caja { position: absolute; left: 90px; right: 90px; top: 975px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="banda"></div><img class="carne" src="assets/jugoso.png" alt="" /><div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 14px"><span class="sel"><b></b><em>JUGOSO</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu parrilla</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.c)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.c + 0.16)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 1420px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">El punto de la carne,</div><div class="a">elegido por foto</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /salon|fuego-parejo|chisporroteo/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.4)]); };
const vibra = (t, d = 0.5, techo = -40) => s("sfx/vibra.wav", t, 0, { techo, dur: d, fin: 0.08 });
const noti = (t, techo = -38) => { vibra(t - 0.2, 0.45, techo - 2); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39, extra = 0) => s("sfx/cero.mp3", t, 0, { techo, extra });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo, desde: 0.055 });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const tono = (t, techo = -42) => s("sfx/k-tono.wav", t, 0, { techo, lp: 3400 });   // el tono de la llamada saliente (Kenney, CC0)
const papel = (t, techo = -37.5) => s("sfx/papel.wav", t - 0.02, 12, { techo, desde: 0.28, dur: 0.36, fin: 0.08, extra: 4.5, pico: 0 });
const papelF = (t, techo = -35) => s("sfx/papel-fuerte.mp3", t, 0, { techo });
const calle = (a, b, techo = -46) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2600 });
const musica = (a, b, desde, techo = -40, fi = 0.1, fin = 0.03, o = {}) => s("bgm/pizzicato-lleno.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi, fin, techo, ...o });
const aire = (a, b, techo = -54) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 1300, sinHueco: true });
const corte = (t, techo = -48) => whoosh(t - 0.04, techo);
const salon = (a, b, techo = -47, o = {}) => s("sfx/salon.wav", a, 0, { loop: true, desde: 1.5, dur: r2(b - a), fi: 0.08, fin: 0.1, techo, ...o });
const fuego = (a, b, techo = -49) => s("sfx/fuego-parejo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.08, fin: 0.1, techo, sinHueco: true });
const brasas = (a, b, techo = -46) => s("sfx/chisporroteo.wav", a, 0, { techo, dur: r2(b - a), fi: 0.06, fin: 0.1 });
const tictac = (a, b, techo = -43) => { for (let t = a, i = 0; t < b; t += 0.3, i++) s(`sfx/k-tick-${i % 2 ? 2 : 1}.wav`, t, 0, { techo }); };
const birome = (t, d = 0.34, techo = -36) => s("sfx/birome.wav", t, 0, { techo, dur: d, fin: 0.05 });
const pinza = (t, techo = -39) => s("sfx/k-metal-click.wav", t, 0, { techo });
const copas = (t, techo = -42) => s("sfx/copas.wav", t, 0, { techo, dur: 0.7, fin: 0.15 });
const plato = (t, k = 0, techo = -37) => s(`sfx/k-plato-00${k}.wav`, t, 0, { techo });
const tenedor = (t, techo = -39) => s("sfx/tenedor.wav", t, 0, { techo, dur: 0.4, fin: 0.1 });
const cubiertos = (t, techo = -41, d = 0.6) => s("sfx/cubiertos.wav", t, 0, { techo, dur: d, fin: 0.15 });
// ---- parte 1 ----
salon(0, T.p2g); fuego(0, P1);
musica(0, r2(T.p3c + 0.1), 0, -39.5);                 // corta seca cuando dejan de masticar
tenedor(0.02, -40); voz("w1", T.w1, 0.5); voz("s2", T.s2, 0.5); voz("f3", T.f3, 0.5);
corte(T.p2, -50); brasas(T.p2, T.p3, -45); plato(T.p2 + 0.06, 0, -41); voz("f4", T.f4, 0.5); voz("r5", T.r5, 0.5); plato(T.f6 + 0.02, 1, -41); voz("f6", T.f6, 0.5); plato(T.menos - 0.06, 0, -41);
corte(T.p2g, -52); pinza(T.p2g + 0.1, -36); s("sfx/k-cloth_1.wav", T.p2g + 0.42, 0, { techo: -42 }); voz("r7", T.r7, 0.5);
corte(T.p3, -46); salon(T.p3, T.p3c); cubiertos(T.p3 + 0.04, -40); voz("w8", T.w8, 0.5); voz("s9", T.s9, 0.5);
corte(T.p3x, -50); plato(T.cruza, 0, -38.5); s("sfx/whoosh-short.mp3", T.cruza + 0.18, 0, { techo: -40 }); plato(T.cruza + 0.62, 1, -39);
cubiertos(T.p3c + 0.02, -41, 0.3); salon(T.p3c, T.p4, -52, { sinHueco: true }); tenedor(T.p3c + 0.34, -39); voz("coro", T.coro, 0.5);
corte(T.p4, -52); musica(T.p4, r2(fin("r11") + 0.08), 9.0, -41, 0.08); brasas(T.p4, T.p4p, -46); salon(T.p4, T.p4p, -52); voz("r11", T.r11, 0.5); voz("f12", T.f12, 0.5);
corte(T.p4p, -50); salon(T.p4p, P1, -43, { sinHueco: true, desde: 12 }); s("sfx/k-tono.wav", T.rot + 0.02, 0, { techo: -38, lp: 3400 }); pop(T.rot, -42); s("sfx/silla.wav", T.p4p + 1.0, 0, { techo: -41, dur: 0.5, fin: 0.12 }); s("sfx/stinger.wav", T.sting, 0, { techo: -37, dur: r2(P1 - T.sting), fin: 0.15 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -46 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.42, MAS + 0.02]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
musica(P2, r2(fin("f25") + 0.03), 0.8, -41.8, 0.25, 0.03);     // corta seca antes de "De irme."
salon(P2, T.q2, -50); corte(T.q1w, -50);
toque(T.toc1, -34); ding(T.toc1 + 0.12, -36); voz("w14", T.w14, 0.5); s("sfx/whoosh-short.mp3", T.barr, 0, { techo: -39 }); toque(T.toc2, -34); ding(T.toc2 + 0.12, -36); voz("s15", T.s15, 0.5);
corte(T.q2, -48); fuego(T.q2, T.q3, -50); brasas(T.q2, T.q3, -46); voz("f16", T.f16, 0.5); s("sfx/ding.mp3", T.q2i + 0.02, 0, { techo: -41, dur: 0.9, fin: 0.2, pico: -12 }); pop(T.q2i + 0.5, -41); pop(T.q2i + 0.75, -41);
corte(T.q2r, -50); pinza(T.q2r + 0.12, -39); voz("r17", T.r17, 0.5);
corte(T.q3, -46); salon(T.q3, T.c, -49); plato(T.q3 + 0.26, 0, -39.5); plato(T.q3 + 0.52, 1, -39.5); pop(T.q3 + 0.62, -42);
corte(T.q3i, -50); pop(T.q3i + 0.1, -42); ding(T.q3i + 0.45, -40); corte(T.q3b, -52); cubiertos(T.q3b + 0.02, -41, 0.5); tenedor(T.q3b + 0.3, -42); voz("w18", T.w18, 0.5); voz("s19", T.s19, 0.5);
voz("w20", T.w20, 0.5); voz("s21", T.s21, 0.5); corte(T.mir, -54); corte(T.mis, -54); corte(T.q3f, -54); voz("f22", T.f22, 0.5); fuego(T.q3, DUR, -50);
corte(T.q5, -50); brasas(T.q5, T.c, -47); pasos(T.q5 + 0.05, fin("f23"), -44, 0.3); voz("f23", T.f23, 0.5); voz("r24", T.r24, 0.5); voz("f25", T.f25, 0.5);
corte(T.q5r, -50); pinza(T.q5r + 0.08, -36); voz("r26", T.r26, 0.5);
// C · Raúl a cámara
musica(T.c - 0.1, DUR, 8.0, -40, 0.08, 0.6); corte(T.c, -44); brasas(T.c, DUR, -47); voz("r27", T.r27, 0.5); pop(T.palabra + 0.02, -40); pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja
for (const k of ["s2", "f3", "f4", "r5", "f6", "r7", "w8", "s9", "coro", "r11", "f12", "f16", "r17", "w18", "s19", "w20", "s21", "f22", "f23", "r24", "f25", "r26"]) pop(T[k] - 0.04, -45);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.33])]; }
// (r1) las tres pausas de remate: sin música, y el salón, el fuego y las brasas 7 dB más abajo, para que el silencio se note
for (const x of S) if (esCama(x[0]) && !x[0].startsWith("bgm/")) x[3].duck = [...(x[3].duck || []), ...[[T.p3c + 0.1, T.coro], [fin("r11") + 0.06, T.f12], [fin("f25") + 0.02, T.r26]].filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, 0.6, 0.06])];
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.3);   // (r1) 0,42 → 0,3: los huecos no quedan en pozo
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, x[0].startsWith("bgm/") && a >= P2 - 0.3 ? 0.12 : HUECO_K, 0.12])];   // (r1) desde la solución, la música no baja en los huecos (+3 dB)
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
const ROT = r2(P1), IRIS = r2(P2 - 0.2);
const IRIS_C = "540px 1000px";   // el iris abre sobre los dos
fs.writeFileSync("index.html", `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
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
      <div id="precarga">Carta</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.2, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
