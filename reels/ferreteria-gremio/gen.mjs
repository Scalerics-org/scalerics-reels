// Genera todo ferreteria-gremio desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca la segunda mitad de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (FERRETERÍAS del cuadro 0, los chips de fecha, el cartel "Una tarjeta
//     de puntos más tarde…", "Comentá GREMIO" y la línea chica final); las burbujas, los rótulos y los insertos son 3D
//     pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/corralon-cuenta (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): s1 Susana "Gustavo, ¿me hacés precio de gremio?" (cuadro 0, P5 y Q1) · g2
// Gustavo "¿Sos del gremio?" · s3 "Cambié un cuerito." · g4 "Diez por ciento." (P1, P2 y P5) · r5 Rulo "¿Y a mí, que vengo
// todas las semanas?" (P2 y Q2) · s6 "Colega." · g7 "¡Rulo! ¿Qué te hicimos?" (P4 y Q4) · r8 "Nada." · g9 "¿Y entonces?" ·
// r10 "Eso. Nada." · nar "Una tarjeta de puntos más tarde." · g12 "Mejor. Sumás puntos." · g13 "A vos se te nota." · r16
// "¡Uh, la cinta!" · r17 "Me escribieron." · g18 "Comentá GREMIO y te mando cómo funciona para tu ferretería."
// (s14 "Dos puntos." y r15 "Colega." están en assets/voice pero NO se usan: recorte de la parte 2 previsto en plan.md.)
const VOCES = ["s1", "g2", "s3", "g4", "r5", "s6", "g7", "r8", "g9", "r10", "g12", "g13", "r16", "r17", "g18"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { g18: JSON.parse(fs.readFileSync("assets/voice/palabras-g18.json", "utf8")) };
const T = {};
const ALIAS = { s1b: "s1", s1c: "s1", g4b: "g4", g4c: "g4", r5b: "r5", g7b: "g7" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca la segunda mitad de las líneas en dos tiempos (silencedetect -38 dB sobre assets/voice, ver NOTAS)
const CORTE = { s1: 0.45, r5: 0.72, g7: 0.72, r10: 1.0, g12: 0.74 };
// ---- parte 1 · sábado, 9:30, el mostrador ----
// P1 · cuadro 0: Susana con el cartoncito de cueritos en alto: "Gustavo, ¿me hacés precio de gremio?" · P1g Gustavo:
// "¿Sos del gremio?" · P1s primer plano de Susana y los cueritos: "Cambié un cuerito." · P1d Gustavo la mira, suspira y
// marca en la registradora: "Diez por ciento."
T.s1 = 0.15;
T.p1g = r2(fin("s1") + 0.04); T.g2 = r2(T.p1g + 0.1);
T.p1s = r2(fin("g2") + 0.08); T.s3 = r2(T.p1s + 0.15);
T.p1d = r2(fin("s3") + 0.12); T.g4 = r2(T.p1d + 0.2); T.marca = r2(T.g4 + 0.1);
// P2 · Rulo apoya la caja de caños: "¿Y a mí, que vengo todas las semanas?" · P2g el mismo "Diez por ciento." · P2t los dos
// tickets con el mismo −10 % · P2c Susana le ofrece el puño: "Colega."
T.p2 = r2(fin("g4") + 0.1); T.caja = r2(T.p2 + 0.14); T.r5 = r2(T.p2 + 0.3);
// (M3 r1: sin el contraplano P2g; el segundo "Diez por ciento." suena sobre los tickets, con su globo arriba)
T.p2t = r2(fin("r5") + 0.06); T.p2g = T.p2t; T.g4b = r2(T.p2t + 0.12); T.marcaB = r2(T.g4b + 0.1);
T.circ = [0.5, 0.66].map((d) => r2(T.p2t + d)); T.rotT = r2(T.p2t + 0.55);
T.p2c = r2(T.p2t + 1.4); T.puno = r2(T.p2c + 0.08); T.s6 = r2(T.p2c + 0.2);
// P3 + P4 · tres meses después (el chip y el rótulo de los $ 140.400 sobre Rulo que pasa por la vereda): "¡Rulo! ¿Qué te
// hicimos?" · P4r "Nada." · P4g "¿Y entonces?" · P4p la pausa y "Eso. Nada."
T.p4 = r2(fin("s6") + 0.2); T.rot3 = r2(T.p4 + 0.1); T.g7 = r2(T.p4 + 0.6);
T.p4r = r2(fin("g7") + 0.08); T.r8 = r2(T.p4r + 0.14);
T.p4g = r2(fin("r8") + 0.1); T.g9 = r2(T.p4g + 0.1);
T.p4p = r2(fin("g9") + 0.06); T.r10 = r2(fin("g9") + 0.68);   // la pausa antes del remate: nunca menos de 0,6
// P5 · el remate del remate, desde la vereda: Gustavo mirando la calle; al fondo Susana con su cajita de herramientas:
// el mismo audio del cuadro 0 y el tercer "Diez por ciento."
T.p5 = r2(fin("r10") + 0.35); T.s1c = r2(T.p5 + 0.12); T.p5s = r2(T.s1c + CORTE.s1 - 0.02); T.g4c = r2(fin("s1c") + 0.15); T.p5g = r2(T.g4c - 0.1);   // P5 general · P5s Susana · P5g Gustavo (push-in)
const P1 = r2(fin("g4c") + 0.1);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.12));
// ---- parte 2 · el mismo sábado ----
// Q1 · el encuadre del cuadro 0, el mismo audio: "Mejor. Sumás puntos." (señala el QR) · Q1c el celular de Susana: +2
T.q1 = P2; T.s1b = r2(P2 + 0.15);
T.q1g = r2(fin("s1b") + 0.02); T.g12 = r2(T.q1g + 0.1);
T.q1c = r2(T.g12 + CORTE.g12 - 0.06); T.escanea = r2(T.q1c + 0.08); T.suma = r2(T.q1c + 0.4); T.rotQ1 = r2(T.q1c + 0.28);
// Q2 · el encuadre de P2, el mismo audio de Rulo · Q2t la tablet "Quién vuelve y cada cuánto" con "A vos se te nota." ·
// Q2r el celular de Rulo: 960 → 1.080, le faltan 120 para la cinta
T.q2 = r2(Math.max(fin("g12") + 0.4, T.q1c + 1.8)); T.cajaB = r2(T.q2 + 0.1); T.r5b = r2(T.q2 + 0.22);
T.gira = r2(T.r5b + 1.2);
T.g13 = r2(fin("r5b") + 0.1); T.q2t = r2(T.g13 - 0.05); T.rotQ2 = r2(T.q2t + 0.38);
T.q2r = r2(T.q2t + 1.45); T.cuenta = r2(T.q2r + 0.04);
// Q3 · tres semanas sin Rulo: la tablet sola manda el aviso · Q3c el celular de Rulo en la obra · Q3u "¡Uh, la cinta!"
T.q3 = r2(T.q2r + 1.25); T.enviado = r2(T.q3 + 0.55);
T.q3c = r2(T.q3 + 1.15); T.llega = r2(T.q3c - 0.3); T.rotQ3 = r2(T.q3c + 0.2);
T.r16 = r2(T.q3c + 0.55); T.q3u = r2(T.q3c + 1.05);   // "¡Uh, la cinta!" arranca sobre el chat (el hueco sin voz ≤ ~3,3 s)
// Q4 · ese sábado: Rulo ENTRA por el portón (el mismo audio de P4) · Q4r "Me escribieron." · Q4c el premio en el celular ·
// Q4m Gustavo le alcanza la cinta métrica; "Semanas sin Rulo: 13 → 3"
T.q4 = r2(fin("r16") + 0.45); T.g7b = r2(T.q4 + 0.2);
T.q4g = r2(T.g7b + CORTE.g7);   // contraplano de Gustavo en "¿Qué te hicimos?"
T.q4r = r2(fin("g7b") + 0.3); T.r17 = r2(T.q4r + 0.12);
T.q4c = r2(fin("r17") + 0.1); T.mas120 = r2(T.q4c + 0.18); T.premio = r2(T.q4c + 0.66); T.canjear = r2(T.q4c + 1.0); T.canjeado = r2(T.q4c + 1.12);
T.q4m = r2(T.q4c + 1.65); T.cinta = r2(T.q4m + 0.08); T.rotQ4 = r2(T.q4m + 0.18); T.estira = r2(T.q4m + 0.7); T.chasquido = r2(T.q4m + 1.55);
// C · Gustavo a cámara atrás del mostrador: "Comentá GREMIO…"
T.c = r2(T.q4m + 1.95); T.g18 = r2(T.c - 0.15);   // la voz arranca 0,12 s antes del corte: cierre ≤ 3 s con 0,2 s de cola
const iCom = PAL.g18.findIndex((w) => /GREMIO/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.g18 + Math.max(0.2, (PAL.g18[iCom >= 0 ? iCom : 1].start ?? 0.2) + 0.02));
const FIN_G18 = 2.92;   // donde termina la voz en g18.wav (silencedetect -40 dB)
const DUR = Math.ceil((Math.ceil((T.g18 + FIN_G18 + 0.2) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 2.05));   // la línea final ≥ 2 s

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
    P .chip.rojo { color: ${CR}; background: ${RED}; border-color: ${NAVY}; }
    P .chip.verde { color: ${G}; border-color: ${G}; }`;

// P1 · el rubro: "FERRETERÍAS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Sábado, 9:30." debajo; se van con el corte a Gustavo
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1g);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 34px; right: 34px; top: 70px; padding: 16px 0 24px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 132px/1.1 "Lexend", sans-serif; letter-spacing: -0.045em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 284px; font-size: 70px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>FERRETERÍAS</em></span></div></div>
      <div class="chip">Sábado, 9:30.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de fecha (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.p4, T.p4r, "Tres meses después.", "rojo"],
  ["s02-chip", r2(T.q1 + 0.3), T.q1c, "Otro sábado, 9:30.", "verde"],
  ["s03-chip", T.q3, r2(T.r16 - 0.06), "Tres semanas sin Rulo.", "rojo"],   // se va cuando entra el globo de "¡Uh, la cinta!"
  ["s04-chip", T.q4, T.q4r, "Ese sábado.", "verde"],
];
for (const [id, ini0, fin0, txt, cls] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Una tarjeta de puntos más tarde…" (time card de dibujito, de marca, hecho de cero: el de parrilla-no-vuelve,
// tres renglones). Va DEBAJO del canvas. No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 + 0.38 - P1);   // r3: sigue debajo mientras abre el iris (que ahora abre en P2, con "…tarde" terminado)
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 1.1);   // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 610px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 140px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; }
    P .linea + .linea { margin-top: 14px; }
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
          <circle class="bu" cx="240" cy="1560" r="34" fill="none" stroke="${CR}" stroke-width="10"/>
          <circle class="bu" cx="1270" cy="1600" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1680" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1440" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1990" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="460" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Una", "tarjeta"])}
        ${lin("b", ["de", "puntos"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const nA = qa(".linea.a .l").length, nB = qa(".linea.b .l").length;
      qa(".l").forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nA + nB ? 0.6 + (i - nA) * 0.03 : ${MAS} + (i - nA - nB) * 0.03;
        tl.fromTo(l, { scale: 0.35, opacity: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.5)});   // se va con el barrido (sin cuadros verdes vacíos)`,
  });
}

// C · "Comentá GREMIO" + "y te mando cómo funciona para tu ferretería", debajo de la cara de Gustavo
{
  const id = "s10-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;   // hasta el último cuadro
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1070px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 108px/1.12 "Lexend", sans-serif; letter-spacing: -0.04em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>GREMIO</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu ferretería</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.32);`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 100px; right: 100px; top: 1500px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Tarjeta de puntos con aviso</div><div class="a">al que deja de venir</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /calle/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, hp: 75, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const tic2 = (t, techo = -43) => s("sfx/k-tick-2.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const calle = (a, b, techo = -44, f = "sfx/calle-tramo.wav") => s(f, a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400, hp: 75 });
const pip = (t, techo = -40) => s("sfx/bsb-pip.wav", t, 0, { techo });
// la registradora en cada "Diez por ciento.": la tecla y el pip (el MISMO sonido las dos veces que marca)
const marca = (t) => { s("sfx/key-press.mp3", t, 0, { desde: 0.1, techo: -41, dur: 0.15, fin: 0.05 }); pip(t + 0.1, -40); };
const cajaGolpe = (t) => { s("sfx/madera-golpe.wav", t, 0, { techo: -39, dur: 0.3, fin: 0.08 }); s("sfx/k-metal-medio-1.wav", t + 0.03, 0, { techo: -42 }); };
// ---- parte 1 ----
// P1-P2 · la ferretería un sábado de mañana: los tubos, la calle por el portón, la música
s("sfx/zumbido.wav", 0, 0, { loop: true, dur: r2(T.p4 + 0.02), fi: 0.05, fin: 0.1, techo: -48, lp: 700 });
calle(0, r2(T.p4 + 0.03), -47);
s("bgm/pizzicato.wav", 0, 0, { dur: r2(P1 + 0.05), fin: 0.06, techo: -39, duck: [[T.p4p - 0.45, T.p5 - 0.1, 0.85]] });   // baja 0,5 s antes de "Eso. Nada." y vuelve en P5; corta seca en el stinger
pop(0.04, -42); s("sfx/tiza.wav", 0.02, 0, { techo: -45, dur: 0.4, fin: 0.1, lp: 3000 });
s("sfx/k-plastico.wav", 0.1, 0, { techo: -42 });   // el cartoncito en alto
voz("s1", T.s1, -1);
whoosh(T.p1g - 0.05, -48);
voz("g2", T.g2, -1);
whoosh(T.p1s - 0.05, -48); s("sfx/k-plastico.wav", T.s3 - 0.08, 0, { techo: -42 });
voz("s3", T.s3, -1);
whoosh(T.p1d - 0.05, -48);
voz("g4", T.g4, -1); marca(T.marca);
// P2 · la caja de caños al mostrador (golpe); el mismo "Diez por ciento." con la misma tecla y el mismo pip; los tickets
whoosh(T.p2 - 0.05, -47); cajaGolpe(T.caja);
voz("r5", T.r5, -1);
voz("g4", T.g4b, -1);   // r3: sin la tecla de la registradora sobre los tickets
whoosh(T.p2t - 0.04, -47); s("sfx/bsb-imprime.wav", T.p2t + 0.02, 0, { techo: -40, dur: 0.36, fin: 0.08 });
for (const t of T.circ) tic(t, -40);
s("sfx/glitch-1.mp3", T.rotT, 0, { techo: -43, dur: 0.3, fin: 0.1 }); pop(T.rotT + 0.02, -42);
whoosh(T.p2c - 0.05, -48); s("sfx/k-cloth_2.wav", r2(T.p2c - 0.06), 0, { techo: -45, dur: 0.24, fin: 0.08 });   // termina antes de "Colega."
voz("s6", T.s6, -1);
// P3 + P4 · tres meses después: la calle más presente, los pasos de Rulo que frenan en "¡Rulo!", el contador de la plata
calle(T.p4, r2(P1 + 0.03), -44, "sfx/calle.wav");
whoosh(T.p4 - 0.06, -43); pop(T.p4 + 0.03, -43);
for (let k = 0; k < 6; k++) tic2(T.rot3 + 0.12 + k * 0.06, -44);
pop(T.rot3, -42);
pasos(T.p4 + 0.08, T.g7 + 0.1, -43, 0.3);
voz("g7", T.g7, -1);
whoosh(T.p4r - 0.05, -48);
voz("r8", T.r8, 1.5);   // r3: +2,5 dB ("Nada." sonaba ~3 dB más bajo)
whoosh(T.p4g - 0.05, -48);
voz("g9", T.g9, -1);
s("sfx/auto-pasa.wav", T.p4p - 0.2, 0, { techo: -42, dur: r2(T.p5 - T.p4p + 0.5), fi: 0.3, fin: 0.5, lp: 1200 });   // lejos, en la pausa
voz("r10", T.r10, -1);
// P5 · desde la vereda: los pasos de Rulo que se va; la stilson en el mostrador; el tercer "Diez por ciento." SIN registradora
whoosh(T.p5 - 0.05, -47);
pasos(T.p5 + 0.02, T.p5 + 1.0, -46, 0.32);
s("sfx/k-metal-click.wav", T.s1c - 0.06, 0, { techo: -42 });
voz("s1", T.s1c, -1);
voz("g4", T.g4c, -1);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -42 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -38, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.04 + LEN.nar + 0.3)]);
for (const d of [0.02, 0.6, Number(process.env.MAS ?? 1.1)]) pop(P1 + d + 0.02, -44);   // un pop por renglón que entra
s("sfx/whoosh.mp3", P2 - 0.05, 0, { techo: -44 });   // el iris
// ---- parte 2 ----
// (pizzicato-lleno dura 12,68 s: vueltas con fundido cruzado para que la parte 2 no quede sin música)
{ const LL = r2(durWav("assets/bgm/pizzicato-lleno.wav") - 1.0);
  for (let t0 = P2, k = 0; t0 < DUR - 0.5; t0 = r2(t0 + LL - 0.35), k++) s("bgm/pizzicato-lleno.wav", t0, 0, { desde: 1.0, dur: r2(Math.min(LL, DUR - t0)), fi: k ? 0.35 : 0.4, fin: t0 + LL >= DUR ? 0.5 : 0.35, techo: -38 }); }
// Q1 · el mismo sábado: la calle, los tubos; "Mejor. Sumás puntos."; Susana escanea (pip), +2 (ding)
calle(P2, T.q3c, -48);
s("sfx/zumbido.wav", P2, 0, { loop: true, dur: r2(T.q3c - P2), fi: 0.1, fin: 0.2, techo: -48, lp: 700 });
pop(P2 + 0.04, -43); s("sfx/k-plastico.wav", P2 + 0.1, 0, { techo: -43 });
voz("s1", T.s1b, -1);
whoosh(T.q1g - 0.04, -48);
voz("g12", T.g12, -1);
whoosh(T.q1c - 0.04, -47); pip(T.escanea, -40);
for (let k = 0; k < 2; k++) tic(T.suma + k * 0.12, -42);
ding(T.suma + 0.26, -40); pop(T.rotQ1, -43);
// Q2 · la caja de caños otra vez; la tablet que gira; las filas del panel; el contador del celular de Rulo
whoosh(T.q2 - 0.05, -47); cajaGolpe(T.cajaB);
voz("r5", T.r5b, -1);
s("sfx/k-creak.wav", r2(T.q2t - 0.02), 0, { techo: -44, dur: 0.45, fin: 0.12 });
whoosh(T.q2t - 0.04, -48);
voz("g13", T.g13, -1);
for (let k = 0; k < 3; k++) tic(T.q2t + 0.02 + k * 0.07, -43);
pop(T.rotQ2, -43);
whoosh(T.q2r - 0.04, -50);
pop(T.cuenta, -46); for (let k = 0; k < 6; k++) tic2(T.cuenta + 0.12 + k * 0.07, -45);   // r4: cuenta 960 → 1.080
ding(T.cuenta + 0.5, -40);
// Q3 · tres semanas sin Rulo: el renglón rojo, "Aviso enviado ✓"; en la obra, el celular de Rulo vibra; "¡Uh, la cinta!"
whoosh(T.q3 - 0.05, -45); pop(T.q3 + 0.03, -43);
s("sfx/k-tono.wav", T.q3 + 0.15, 0, { techo: -45, dur: 0.45, fin: 0.2, lp: 700 });
s("sfx/whoosh.mp3", T.enviado - 0.1, 0, { techo: -45, vel: 1.5, dur: 0.4, fin: 0.1 }); ding(T.enviado + 0.02, -40);
calle(T.q3c, T.q4, -46);
s("sfx/pajaro.wav", T.q3c - 0.05, 0, { techo: -45, dur: r2(T.q4 - T.q3c), fin: 0.4 });
whoosh(T.q3c - 0.04, -47); noti(T.llega + 0.05, -39); pop(T.rotQ3, -43);
whoosh(T.q3u - 0.05, -48);
voz("r16", T.r16, -1);
// Q4 · ese sábado: Rulo entra (pasos, la caja al mostrador); el mismo "¡Rulo! ¿Qué te hicimos?"; el premio; la cinta
calle(T.q4, DUR, -48);
s("sfx/zumbido.wav", T.q4, 0, { loop: true, dur: r2(DUR - T.q4), fi: 0.1, fin: 0.2, techo: -48, lp: 700 });
whoosh(T.q4 - 0.05, -46); pop(T.q4 + 0.02, -44);
pasos(T.q4 + 0.05, T.q4r - 0.15, -43, 0.3);
voz("g7", T.g7b, -1);
whoosh(T.q4r - 0.04, -48); cajaGolpe(T.q4r + 0.2);
voz("r17", T.r17, -1);
whoosh(T.q4c - 0.04, -47); pip(T.q4c + 0.06, -41);
for (let k = 0; k < 6; k++) tic2(T.mas120 + k * 0.07, -43);
ding(T.premio, -39);
toque(T.canjear, -40); s("sfx/ding.mp3", T.canjeado + 0.02, 0, { techo: -41, hp: 500, dur: 0.5, fin: 0.2 });
whoosh(T.q4m - 0.05, -47); pop(T.rotQ4, -43);
s("sfx/k-metal-liviano-2.wav", T.estira, 0, { techo: -41 }); s("sfx/k-tick-4.wav", T.estira + 0.15, 0, { techo: -44 });
s("sfx/k-metal-click.wav", T.chasquido, 0, { techo: -39 });
// C · Gustavo a cámara: pop en GREMIO, la línea chica
whoosh(T.c - 0.06, -47);
voz("g18", T.g18, -1, { fin: 0.1 });
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos). La pausa del remate va
// limpia: ni pop antes de "Eso." ni antes de "Nada."
for (const t of [T.s1 + CORTE.s1, T.g2, T.s3, T.g4, T.r5, T.r5 + CORTE.r5, T.g4b, T.s6, T.g7, T.g7 + CORTE.g7, T.r8, T.g9, T.s1c, T.g4c, T.s1b, T.g12, T.r5b, T.r5b + CORTE.r5, T.g13, T.r16, T.g7b, T.g7b + CORTE.g7, T.r17]) pop(t - 0.04, -45);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a, b, 0.2])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.58);
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, HUECO_K, 0.12])];
}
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
const CAMA = Number(process.env.CAMA ?? 9);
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
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  const OBJ = Number(process.env.OBJ ?? -14);
  const medirI = (f) => Number([...execSync(`ffmpeg -hide_banner -i ${f} -af ebur128 -f null - 2>&1`).toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  let gan = r2(OBJ - medirI("assets/audio/mezcla-bus.wav"));
  let usada = gan;
  for (let k = 0; k < 3; k++) {
    usada = gan;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=0.72:attack=3:release=60:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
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
const ROT = r2(P1), IRIS = r2(P2 - 0.02);
const IRIS_C = "540px 900px";   // el iris abre sobre el mostrador
fs.writeFileSync("index.html", `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
      @font-face { font-family: "Caveat"; font-weight: 400 700; font-display: block; src: url("assets/fonts/Caveat-var.woff2") format("woff2"); }
      @font-face { font-family: "IBM Plex Mono"; font-weight: 500; font-display: block; src: url("assets/fonts/IBMPlexMono-500.woff2") format("woff2"); }
      @font-face { font-family: "IBM Plex Mono"; font-weight: 600; font-display: block; src: url("assets/fonts/IBMPlexMono-600.woff2") format("woff2"); }
      #precarga3 { position: absolute; left: -9999px; font: 600 40px "IBM Plex Mono"; }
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
      <div id="precarga">FERRETERÍAS</div><div id="precarga2">PRECIO DE GREMIO 10 %</div><div id="precarga3">$ 10.800</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre sobre el mostrador
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.38, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(IRIS + 0.4)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
