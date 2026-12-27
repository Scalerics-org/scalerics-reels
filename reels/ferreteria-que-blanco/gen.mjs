// Genera todo ferreteria-que-blanco desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (silencio interno)
//   - compositions/*.html: la capa plana de arriba (FERRETERÍAS, los chips, el cartel "Un archivo de colores más tarde…",
//     "Comentá COLOR" y la línea chica); las burbujas y los rótulos son 3D pegados a la cámara (assets/tres.js)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// Esqueleto de reels/ferreteria-cosito. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no
// rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): s Susana · g Gustavo · c Graciela · nar el cartel. El MISMO archivo suena dos veces en s1, g2,
// s3, s5, g7 y c9 (sufijo "b" = la segunda vez).
const VOCES = ["s1", "s1c", "g2", "s3", "g4", "s5", "s6", "g7", "s8", "c9", "s10", "g11", "c12", "g13", "g15", "s16", "g17", "s18", "g19", "s20", "c21", "g22", "c23", "g24", "g25"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { g25: JSON.parse(fs.readFileSync("assets/voice/palabras-g25.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const MAS = r2(0.06 + palT("nar", /más/i, 1.39) - 0.08);
const T = {};
const ALIAS = { s1b: "s1c", g2b: "g2", s3b: "s3", s5b: "s5", g7b: "g7", c9b: "c9" };
for (const k in ALIAS) LEN[k] = LEN[ALIAS[k]];
const fin = (k) => r2(T[k] + LEN[k]);
const CORTE = {};
// ---- parte 1 ----
// P1 · cuadro 0: Susana con el tarro vacío en alto · P1t Gustavo gira a los 14 blancos · P1s "El del living." · P1v el living · P1f el abanico · P1c "Blanco pared."
T.s1 = 0.1;
T.p1t = r2(fin("s1") + 0.05); T.g2 = r2(T.p1t + 0.1); T.r14 = r2(T.p1t + 0.3);
T.p1s = r2(Math.max(fin("g2") + 0.12, T.r14 + 0.85)); T.s3 = r2(T.p1s + 0.06);
T.p1v = r2(fin("s3") + 0.02);
T.p1f = r2(T.p1v + 0.55); T.g4 = r2(T.p1f + 0.06);
T.p1c = r2(fin("g4") + 0.04); T.s5 = r2(T.p1c + 0.38);
// P2 · la pared, cámara fija: litro 1 rosado, 2 celeste, 3 y 4 sin voz, 5 pistacho · P2b de espaldas, la plata
T.p2 = r2(fin("s5") + 0.16); T.s6 = r2(T.p2 + 0.36); T.g7 = r2(fin("s6") + 0.08);
T.l2 = r2(fin("g7") + 0.12); T.s8 = r2(T.l2 + 0.12); T.g7b = r2(fin("s8") + 0.08);
T.l3 = r2(fin("g7b") + 0.1); T.l4 = r2(T.l3 + 0.37);
T.l5 = r2(T.l4 + 0.37); T.s10 = r2(T.l5 + 0.12); T.g11 = r2(fin("s10") + 0.5);
T.p2b = r2(fin("g11") + 0.18); T.rot1 = r2(T.p2b + 0.1); T.rot2 = r2(T.rot1 + 1.3);
// P3 · Graciela con el celular · P3f la foto · P3g Gustavo: la pausa y "Blanco pared." · P3c a cámara, "Colores anotados: 0"
T.p3 = r2(T.rot2 + 1.6); T.c9 = r2(T.p3 + 0.08);
T.p3f = r2(fin("c9") - 0.5); T.c12 = r2(fin("c9") + 0.1);
T.p3g = r2(Math.max(T.p3f + 1.15, fin("c12") - 0.25)); T.g13 = r2(Math.max(fin("c12"), T.p3g) + 0.8);
T.p3c = r2(fin("g13") + 0.06); T.rot0 = r2(T.p3c + 0.12); T.sting = r2(T.p3c + 0.14);
const P1 = r2(T.p3c + 0.98);
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.2));
// ---- parte 2 ----
// Q1 · setiembre: el tarro nuevo · Q1t la ficha se llena · Q1e la etiqueta se pega
T.q1 = P2; T.g15 = r2(P2 + 0.12);
T.q1t = r2(fin("g15") + 0.1); T.s16 = r2(T.q1t + 0.1); T.guarda = r2(T.q1t + 1.75);
T.q1e = r2(T.q1t + 2.15); T.pega = r2(T.q1e + 0.22);
// Q2 · el mismo encuadre y los mismos audios · Q2b la búsqueda por nombre · Q2d "Blanco pared."
T.q2 = r2(T.q1e + 0.74); T.s1b = r2(T.q2 + 0.1);
T.q2t = r2(fin("s1b") + 0.03); T.g2b = r2(T.q2t + 0.06);
T.q2s = r2(fin("g2b") + 0.08); T.s3b = r2(T.q2s + 0.05);
T.q2b = r2(fin("s3b") + 0.03); T.busca = r2(T.q2b + 0.04); T.salen = r2(T.q2b + 0.46); T.toca = r2(T.q2b + 0.98); T.abre = r2(T.q2b + 1.16); T.g17 = r2(T.abre + 0.35); T.rotQ2 = r2(T.q2b + 0.12);
T.q2d = r2(T.q2b + 2.42); T.s5b = r2(Math.max(fin("g17") + 0.12, T.q2d + 0.15));
// Q3 · repetir la fórmula · Q3l la pared pareja: "¿Dónde era?" "Ahí." "¿Dónde?"
T.q3 = r2(fin("s5b") + 0.12); T.listo = r2(T.q3 + 0.5);
T.q3l = r2(T.q3 + 1.1); T.s18 = r2(T.q3l + 0.2); T.rotQ3 = r2(T.q3l + 0.35); T.g19 = r2(fin("s18") + 0.12); T.s20 = r2(fin("g19") + 0.45); T.rotQ3b = r2(T.g19 + 0.1);
// Q4 · Graciela otra vez · Q4f la foto lisa · Q4g "El del living." · Q4d plano a dos, la pausa, "Le cambio el nombre." · Q4i la ficha cambia de nombre
T.q4 = r2(Math.max(fin("s20") + 0.45, T.rotQ3 + 1.9)); T.c9b = r2(T.q4 + 0.08);
T.q4f = r2(fin("c9b") - 0.35); T.q4g = r2(T.q4f + 0.7); T.c21 = r2(T.q4f + 0.45); T.g22 = r2(fin("c21") + 0.12);
T.q4d = r2(fin("g22") + 0.08); T.c23 = r2(T.q4d + 0.06); T.g24 = r2(fin("c23") + 0.65);
T.q4i = r2(fin("g24") + 0.06); T.escribe = r2(T.q4i + 0.36); T.guarda2 = r2(T.q4i + 0.88);
// C · Gustavo a cámara
T.c = r2(T.q4i + 1.27); T.g25 = r2(T.c + 0.04);
T.palabra = r2(T.g25 + Math.max(0.3, palT("g25", /COLOR/i, 0.6) - 0.05));
const DUR = Math.ceil((Math.ceil((T.c + LEN.g25 + 0.15) * 30) / 30) * 1e4) / 1e4;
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


// P1 · el rubro: "FERRETERÍAS" enorme arriba, entero desde el cuadro 0, y el chip "Diciembre." debajo
{
  const id = "s00-rubro", ini = 0, dur = 1.5;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 285px; padding: 16px 4px 20px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 122px/1.16 "Lexend", sans-serif; letter-spacing: -0.045em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 14px; }
    P .sel { position: relative; display: inline-block; padding: 0 14px; }
    P .sel b { position: absolute; inset: -8px -8px -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 482px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>FERRETERÍAS</em></span></div></div>
      <div class="chip">Diciembre.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s02-chip", r2(T.p3), r2(T.p3f), "A la semana siguiente.", ""],
  ["s03-chip", r2(P2 + 0.02), r2(T.q1t), "Setiembre.", "verde"],
  ["s04-chip", r2(T.q2), r2(T.q2t), "Diciembre.", "verde"],
  ["s05-chip", r2(T.q4), r2(T.q4f), "A la semana siguiente.", "verde"],
];
for (const [id, ini0, fin0, txt, cls] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 285px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}
// el cartel "Un archivo de colores más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .linea.b { font-size: 150px; margin-top: 12px; }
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
        ${lin("a", ["Un", "archivo"])}
        ${lin("b", ["de", "colores"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Un archivo" entra con el narrador, "de colores" cuando dice "de", "más tarde…" cuando dice "más"
        const t0 = i < nA ? i * 0.028 : i < nAB ? ${r2(palT("nar", /^de$/i, 0.55) - 0.02)} + (i - nA) * 0.03 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});`,
  });
}
// C · "Comentá COLOR" + "y te mando cómo funciona para tu ferretería", debajo de la cara de Gustavo
{
  const id = "s10-palabra", ini = r2(T.g25 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 945px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 22px"><span class="sel"><b></b><em>COLOR</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu ferretería</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.g25 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.g25 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 1398px; padding: 10px 18px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 800 58px/1.16 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 66px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cada color, guardado</div><div class="a">con su fórmula</div><div class="b">scalerics.com</div></div>`,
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
const DUCK_VOZ = Number(process.env.DUCK_VOZ ?? 0.3);   // la música se oye bajo la voz (mas-o-menos r1)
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
// el consultorio: el torno de dentista lejano (real, CC0, fuentes.md), muy bajo
const torno = (a, b, techo = -50, lp = 3200) => s("sfx/fs-torno.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.15, fin: 0.2, techo, lp });
const TEL = { hp: 420, lp: 3000 };   // la voz por teléfono
const gota = (t, techo = -40) => s("sfx/gota.wav", t, 0, { techo });
const rodillo = (t, i = 0, techo = -36) => s(`sfx/fs-rodillo-${1 + (i % 2)}.wav`, t, 0, { techo });   // pasada de rodillo real (CC0, fuentes.md)
const aire = (a, b, techo = -56) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 1200, sinHueco: true });
// ---- parte 1 ----
const CALLA1 = r2(fin("c12") + 0.02);   // la pausa de P3: la música se corta seca
calle(0, T.p1v, -48); calle(T.p1f, T.p2, -48); aire(T.p1v, T.p1f); aire(T.p2, T.p3, -57);
s("bgm/pizzicato-lleno.wav", 0, 0, { loop: true, dur: r2(fin("s10") + 0.05), fin: 0.04, techo: -38 });   // corta en la pausa de "Pistacho."
voz("s1", T.s1, -1); s("sfx/k-metal-liviano-2.wav", 0.02, 0, { techo: -42 });
whoosh(T.p1t - 0.04, -47); voz("g2", T.g2, 0); pop(T.r14 + 0.02, -42);
whoosh(T.p1s - 0.04, -48); voz("s3", T.s3, 0);
whoosh(T.p1v - 0.04, -48); tic(T.p1v + 0.2, -42);
s("sfx/k-metal-liviano-2.wav", T.p1f - 0.02, 0, { techo: -39 }); voz("g4", T.g4, 0);
whoosh(T.p1c - 0.04, -50); voz("s5", T.s5, 0);
// P2 · cada litro, una pasada de rodillo y un pop
[T.p2, T.l2, T.l3, T.l4, T.l5].forEach((t, i) => { const m = i === 2 || i === 3 ? 1.5 : 0; rodillo(t - 0.06, i, -37 - m); pop(t + 0.02, -42 - m); });
voz("s6", T.s6, 0); voz("g7", T.g7, 0); voz("s8", T.s8, 0); voz("g7", T.g7b, 0); voz("s10", T.s10, 0);
tic(T.g11 - 0.24, -40); voz("g11", T.g11, 0);
s("bgm/pizzicato.wav", T.p2b, 0, { desde: 2.0, dur: r2(T.p3 - T.p2b), fi: 0.1, fin: 0.1, techo: -40 });
whoosh(T.p2b - 0.04, -50); pop(T.rot1 + 0.02, -41); tic(T.rot1 + 0.16, -41); pop(T.rot2 + 0.02, -40); tic(T.rot2 + 0.16, -40);
// P3 · Graciela
calle(T.p3, P1, -49); s("bgm/pizzicato-lleno.wav", T.p3, 0, { loop: true, desde: 3.0, dur: r2(CALLA1 - T.p3), fi: 0.1, fin: 0.03, techo: -38 });
whoosh(T.p3 - 0.04, -46); voz("c9", T.c9, 0); s("sfx/bsb-foto.wav", T.p3f - 0.02, 0, { techo: -38 }); voz("c12", T.c12, 0);
aire(CALLA1, T.p3c, -57); voz("g13", T.g13, 0);
whoosh(T.p3c - 0.04, -50); pop(T.rot0 + 0.02, -42); s("sfx/stinger.wav", T.sting, 0, { techo: -35, dur: 0.9, fin: 0.3 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -43 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, r2(palT("nar", /^de$/i, 0.55) + 0.04), MAS + 0.02, MAS + 0.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
const CALLA2 = r2(fin("c23") + 0.02);   // la pausa de Q4
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 0.8, dur: r2(CALLA2 - P2), fi: 0.4, fin: 0.04, techo: -38 });
s("bgm/pizzicato-lleno.wav", T.q4i - 0.02, 0, { desde: 3.0, dur: r2(T.c - T.q4i + 0.02), fi: 0.05, fin: 0.1, techo: -39 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
calle(P2, T.q3l, -50); calle(T.q4, CALLA2, -50); calle(T.c, DUR, -50); aire(T.q3l, T.q4); aire(CALLA2, T.q4i, -57);
s("sfx/k-metal-medio-1.wav", P2 + 0.06, 0, { techo: -39 }); voz("g15", T.g15, 0);
whoosh(T.q1t - 0.04, -48); voz("s16", T.s16, 0); s("sfx/bsb-teclas.wav", T.q1t + 0.36, 0, { techo: -41, dur: 0.5, fin: 0.05 }); for (let i = 0; i < 4; i++) pop(T.q1t + 0.95 + i * 0.17, -45); toque(T.guarda - 0.03, -42); ding(T.guarda + 0.02, -43);
whoosh(T.q1e - 0.04, -49); s("sfx/bsb-impresora.wav", T.q1e - 0.3, 0, { techo: -47, dur: 0.5, fin: 0.1 }); s("sfx/k-book_place_1.wav", T.pega - 0.02, 0, { techo: -40 }); pop(T.pega, -42);
whoosh(T.q2 - 0.04, -47); voz("s1c", T.s1b, -1); s("sfx/k-metal-liviano-2.wav", T.q2 + 0.02, 0, { techo: -43 });
whoosh(T.q2t - 0.04, -48); voz("g2", T.g2b, 0); whoosh(T.q2s - 0.04, -49); voz("s3", T.s3b, 0);
whoosh(T.q2b - 0.04, -48); s("sfx/bsb-teclas.wav", T.busca, 0, { techo: -45, dur: 0.42, fin: 0.05 }); pop(T.salen, -44); pop(T.salen + 0.1, -44); toque(T.toca, -41); ding(T.abre + 0.02, -41.5); voz("g17", T.g17, 0);
whoosh(T.q2d - 0.04, -50); s("sfx/k-metal-liviano-2.wav", T.q2d, 0, { techo: -44 }); voz("s5", T.s5b, 0);
whoosh(T.q3 - 0.04, -48); toque(T.listo - 0.03, -43); ding(T.listo + 0.02, -44);
whoosh(T.q3l - 0.04, -50); s("sfx/k-cloth_1.wav", fin("g19") + 0.02, 0, { techo: -44 }); s("sfx/paso-1.wav", fin("g19") + 0.14, 0, { techo: -45 }); s("sfx/paso-3.wav", fin("g19") + 0.36, 0, { techo: -45 }); voz("s18", T.s18, 0); pop(T.rotQ3 + 0.02, -43); voz("g19", T.g19, 0); s("sfx/fs-rodillo-1.wav", T.g19 - 0.02, 0, { techo: -44, dur: 0.16, fin: 0.06 }); pop(T.rotQ3b + 0.02, -44); voz("s20", T.s20, 0);
whoosh(T.q4 - 0.04, -46); voz("c9", T.c9b, 0); s("sfx/bsb-foto.wav", T.q4f - 0.02, 0, { techo: -38 }); voz("c21", T.c21, 0); whoosh(T.q4g - 0.04, -49); voz("g22", T.g22, 0);
whoosh(T.q4d - 0.04, -50); voz("c23", T.c23, 0); voz("g24", T.g24, 0);
whoosh(T.q4i - 0.04, -48); s("sfx/bsb-teclas.wav", T.escribe, 0, { techo: -44, dur: 0.44, fin: 0.05 }); toque(T.guarda2 - 0.03, -39); ding(T.guarda2 + 0.02, -42);
// C · Gustavo a cámara
whoosh(T.c - 0.08, -44);
voz("g25", T.g25, 0);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (no en las pausas)
for (const t of [T.s1, T.g2, T.s3, T.g4, T.s6, T.g7, T.s8, T.g7b, T.s10, T.c9, T.c12, T.g15, T.s16, T.s1b, T.g2b, T.s3b, T.g17, T.s5b, T.s18, T.g19, T.c9b, T.c21, T.g22, T.c23]) pop(t - 0.04, -44);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, DUCK_VOZ])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.3);   // (r1) 0,42 → 0,3: los huecos no quedan en pozo
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, x[0].startsWith("bgm/") && a >= P2 - 0.3 ? 0.24 : HUECO_K, 0.12])];   // (r1) desde la solución, la música no baja en los huecos (+3 dB)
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
    if (o.eq) c += `,equalizer=f=2200:width_type=o:width=1:g=3.5`;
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
const IRIS_C = "540px 900px";   // el iris abre entre los dos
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
      <div id="precarga">Ferreterías</div><div id="precarga2">Color</div>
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
