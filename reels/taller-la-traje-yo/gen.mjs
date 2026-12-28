// Genera todo taller-la-traje-yo desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (silencio interno)
//   - compositions/*.html: la capa plana de arriba (TALLERES MECÁNICOS, los chips de hora, el cartel "Una foto de la caja más tarde…", "Comentá
//     PIEZA" y la línea chica); burbujas y rótulos son 3D (assets/tres.js, que se arma con ./mk.sh)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// Esqueleto de reels/taller-mas-o-menos. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no
// rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): w Walter · o Óscar · m Maxi · nar el cartel. o2, m5, o6 y w8 suenan más de una vez (el MISMO audio);
// w1c y w4c son el pedazo de w1 y w4 que vuelve en la parte 2
const VOCES = ["w1", "o2", "w3", "w4", "m5", "o6", "w7", "w8", "w9", "o10", "w11", "w13", "o14", "w4c", "w1c", "w15", "w16", "o17"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { o17: JSON.parse(fs.readFileSync("assets/voice/palabras-o17.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const DLC = r2(0.06 + 0.66), MAS = r2(0.06 + 1.34);   // "de la caja" y "más", leídos en el espectro (el STT los adelanta 0,25 s)
const T = {};
const ALIAS = { o2b: "o2", m5b: "m5", o6b: "o6", w8b: "w8", w8c: "w8" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// los silencios internos de una toma ([inicio, fin]): el más largo parte una línea en dos (la burbuja muestra la segunda mitad cuando suena)
function silencios(k, n = -38, d = 0.08) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=${n}dB:d=${d} -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k, def = 0.5) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * def); const s = L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)); return r2(s[1] - 0.02); };
const CORTE = { w1: corteVoz("w1"), w4: corteVoz("w4", 0.45), m5: corteVoz("m5", 0.33), w7: corteVoz("w7", 0.5), w9: corteVoz("w9", 0.5), w11: corteVoz("w11", 0.53) };
// ---- parte 1 ----
// P1 · lunes 9:00, los tres: "La pieza la traje yo. La mitad, en internet." · P1o a dos: "¿Y le sirve?" · P1w el celular: "Dice que sí." · P1c la mano va a la cinta: "No la abras. Cerrada se devuelve."
T.w1 = 0.06; T.sube = 1.5; T.p1o = r2(fin("w1") + 0.02); T.o2 = r2(T.p1o + 0.06);
T.p1w = r2(fin("o2") + 0.02); T.w3 = r2(T.p1w + 0.14); T.p1c = r2(fin("w3") + 0.08); T.mano = r2(T.p1c + 0.02); T.w4 = r2(T.p1c + 0.26);
// P2 · 10:30: dos golpes y el disco viejo cae partido · P2i el disco nuevo contra la maza: cinco agujeros, cuatro espárragos · P2m Maxi: "Jefe… le sobra un agujero."
T.p2 = r2(fin("w4") + 0.06); T.g1 = r2(T.p2 + 0.2); T.g2 = r2(T.p2 + 0.54); T.cae = r2(T.g2 + 0.06);
T.p2i = r2(T.p2 + 1.3); T.c1 = r2(T.p2i + 0.24); T.c2 = r2(T.p2i + 0.44); T.p2m = r2(T.p2i + 1.56); T.m5 = r2(T.p2m - CORTE.m5 + 0.04);
// P3 · los tres abajo del auto: "¿Esto de qué auto es?" / "Del mío." · P3i el celular ("Acá dice."): compatible → Sedán rojo 2009 · P3w la pausa y "Del anterior."
T.p3 = r2(fin("m5") + 0.05); T.o6 = r2(T.p3 + 0.1); T.w7 = r2(fin("o6") + 0.02);
T.p3i = r2(T.w7 + CORTE.w7 - 0.06); T.baja = r2(T.p3i + 0.62); T.sed = r2(T.baja + 0.26);
T.p3w = r2(T.sed + 0.86); T.mira = r2(T.p3w + 0.16); T.vuelve = r2(T.p3w + 0.46); T.w8 = r2(T.p3w + 0.68);
// P4 · "Pido otra. Llega el jueves." / "¿Y el auto?" (la cámara sube) / pausa / "Dejalo arriba. A mí no me molesta." / a cámara
T.p4 = r2(fin("w8") + 0.36); T.w9 = r2(T.p4 + 0.06); T.o10 = r2(fin("w9") + 0.1); T.alza = r2(T.o10 - 0.04); T.w11 = r2(fin("o10") + 0.42); T.rot = r2(T.w11 - 0.04); T.sting = r2(fin("w11") + 0.06);
const P1 = r2(T.sting + 0.5);
const P2 = r2(P1 + Math.max(2.15, LEN.nar + 0.1));
// ---- parte 2 ----
// Q1 · viernes, la cocina · Q1i el presupuesto: "Los consigo yo" → "Mandanos foto de la caja" · Q1f la foto: "¿Le sirve?"
T.q1 = P2; T.q1i = r2(P2 + 0.72); T.toca = r2(T.q1i + 1.2); T.pide = r2(T.toca + 0.24); T.q1f = r2(T.q1i + 2.0); T.flash = r2(T.q1f + 0.4); T.q1g = r2(T.flash + 0.18); T.w13 = r2(T.q1g + 0.06);
// Q2 · la tablet: los dos códigos ("Jefe… le sobra un agujero.") · Q2o "Avisale antes de que venga."
T.q2 = r2(fin("w13") + 0.12); T.m5b = r2(T.q2 + 0.14); T.f1 = r2(T.q2 - 0.14); T.f2 = r2(T.q2 - 0.02); T.q2o = r2(fin("m5b") + 0.02); T.o14 = r2(T.q2o + 0.06); T.q2t = r2(fin("o14") + 0.04); T.no = r2(T.q2t + 0.26);
// Q3 · el aviso: "No le sirve." · Q3w "Del anterior." / palmada: "Cerrada se devuelve." · Q3f otra foto: "Le sirve ✓" → "Jueves 9:00 ✓"
T.q3 = r2(T.no + 0.2); T.nol = r2(T.q3 - 0.1); T.q3w = r2(T.q3 + 1.25); T.w8b = r2(T.q3w + 0.42); T.palm = r2(fin("w8b") + 0.1); T.w4c = r2(T.palm + 0.06);
T.q3f = r2(fin("w4c") + 0.08); T.sil = r2(T.q3f - 0.1); T.tur = r2(T.q3f + 0.7);
// Q4 · jueves 9:00, el cuadro 0: "La pieza la traje yo." / "¿Y le sirve?" · Q4w "Me lo dijiste vos." · Q4i entra
T.q4 = r2(T.q3f + 1.2); T.w1c = r2(T.q4 + 0.06); T.o2b = r2(fin("w1c") + 0.06); T.q4w = r2(fin("o2b") + 0.02); T.w15 = r2(T.q4w + 0.08); T.q4i = r2(fin("w15") + 0.06); T.entra = r2(T.q4i + 0.34);
// Q5 · el panel · Q6 el auto abajo: clic, clic, "No abre." · Q6o "¿Esto de qué auto es?" · Q6k la llave · Q6w la pausa y "Del anterior."
T.q5 = r2(T.q4i + 0.9); T.cero = r2(T.q5 + 0.16); T.cob = r2(T.q5 + 0.6);
T.q6 = r2(T.q5 + 1.2); T.cl1 = r2(T.q6 + 0.26); T.cl2 = r2(T.q6 + 0.52); T.w16 = r2(T.q6 + 0.8); T.q6o = r2(fin("w16") + 0.06); T.o6b = r2(T.q6o + 0.06); T.q6k = r2(T.q6o + 0.72); T.tin = r2(fin("o6b") + 0.0); T.q6w = r2(T.tin + 0.2); T.w8c = r2(T.q6w + 0.6);
// C · Óscar a cámara: "Comentá PIEZA…"
T.dos = r2(fin("w8c") + 0.02); T.c = r2(T.dos + 0.5); T.o17 = r2(T.c + 0.0);
T.palabra = r2(T.o17 + 0.46);
const DUR = Math.ceil((Math.ceil((T.c + LEN.o17 + 0.25) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.9));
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
const NAVY = "#0b1220", CR = "#efeee5", G = "#5ce611", RED = "#e8897d";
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
    P .chip.etq { color: ${NAVY}; background: ${CR}; border-color: ${NAVY}; font-weight: 800; }
    P .chip.gris { color: #c9ccd2; border-color: #c9ccd2; background: #2a2f38; }`;


// P1 · el rubro: "TALLERES / MECÁNICOS" enorme arriba, entero desde el cuadro 0 (1,5 s)
{
  const id = "s00-rubro", ini = 0, dur = T.sube;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 285px; padding: 8px 4px 12px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 118px/1.03 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 8px; line-height: 1.2; } P .tx + .tx em { top: 5px; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: 0 0 0; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 440px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>TALLERES</em></span></div><div class="tx"><span class="sel"><b></b><em>MECÁNICOS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.sube, T.p1w, "Lunes, 9:00.", "", 285],
  ["s02-chip", T.p2, T.p2i, "Lunes, 10:30.", "", 285],
  ["s02b-etiqueta", T.g1, T.p2i, "El viejo: se partió al salir", "etq", 1500, 58],
  ["s05-chip", r2(P2 + 0.02), T.q1i, "El viernes antes, 18:00.", "verde", 285],
  ["s07-chip", T.q4, T.q4w, "Jueves, 9:00.", "verde", 285],
  ["s08-chip", T.q6, T.q6o, "Jueves, 10:30.", "verde", 285],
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
// el cartel "Un presupuestador más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .texto { position: absolute; left: 0; right: 0; top: 650px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 158px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.a { font-size: 206px; } P .linea.b { font-size: 176px; margin-top: 10px; } P .linea.fuerte { font-size: 124px; margin: 18px 0 20px; letter-spacing: -0.03em; } P .linea.fuerte .l { color: ${NAVY}; -webkit-text-stroke: 18px ${CR}; text-shadow: none; }
    P .linea.d { font-size: 146px; margin-top: 14px; }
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
          <circle class="bu" cx="1240" cy="1900" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1400" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1960" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="560" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Una", "foto"])}
        ${lin("b", ["de", "la", "caja"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // cada renglón entra con el narrador
        const t0 = i < nA ? i * 0.028 : i < nAB ? ${DLC} + (i - nA) * 0.024 : ${r2(MAS - 0.06)} + (i - nAB) * 0.008;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.1)});`,
  });
}
// C · "Comentá PIEZA" + "y te mando cómo funciona para tu taller", debajo de la cara de Óscar
{
  const id = "s10-palabra", ini = r2(T.o17 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1022px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 14px"><span class="sel"><b></b><em>PIEZA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu taller</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.o17 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.o17 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 44px; right: 44px; top: 1480px; padding: 10px 12px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">El repuesto, confirmado antes del turno</div><div class="b">scalerics.com</div></div>`,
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
const tic = (t) => s("sfx/k-tick-1.wav", t, 0, { techo: -43 });   // (r2) era lo más alto del reel
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
// en los silencios queda solo un aire muy bajo
const aire = (a, b, techo = -56) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 1300, sinHueco: true });
const lleno = (a, b, desde, techo = -40, o = {}) => s("bgm/pizzicato-lleno.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.06, fin: 0.04, techo, ...o });
const golpe = (t, techo = -36) => s("sfx/k-metal-medio-1.wav", t, 0, { techo, pico: -10 });
const tela = (t, d = 0.3, techo = -42) => s("sfx/k-cloth_1.wav", t - 0.08, 6, { techo, dur: d, fin: 0.1 });
const carton = (t, techo = -40) => s("sfx/k-book_place_1.wav", t - 0.05, 12, { techo, pico: -10 });
const metal = (t, techo = -38, desde = 0.09) => s("sfx/k-metal-click.wav", t, 0, { techo, desde, dur: 0.16, fin: 0.06 });
// ---- parte 1 ----
calle(0, T.p3w, -50); lleno(0, T.p3w, 0, -40);
voz("w1", T.w1, 0.5); whoosh(T.p1o - 0.04, -46); voz("o2", T.o2, 0.5); whoosh(T.p1w - 0.04, -46); tela(T.p1w + 0.06); ding(T.w3 + 0.05, -42); voz("w3", T.w3, 0.5);
whoosh(T.p1c - 0.04, -46); tela(T.mano + 0.1); voz("w4", T.w4, 0.5); tela(T.w4 + 0.12, 0.35, -40);
whoosh(T.p2 - 0.04, -46); golpe(T.g1); golpe(T.g2, -35); s("sfx/k-chapa-pesada.wav", T.cae + 0.52, 0, { techo: -36, pico: -10, fin: 0.12 });
whoosh(T.p2i - 0.04, -46); metal(T.c1); metal(T.c2); voz("m5", T.m5, 0.5); whoosh(T.p2m - 0.04, -47);
whoosh(T.p3 - 0.04, -46); voz("o6", T.o6, 0.5); voz("w7", T.w7, 0.5); toque(T.p3i + 0.04, -40); s("sfx/k-cloth_1.wav", T.baja, 0, { techo: -44, dur: 0.25, fin: 0.1, hp: 1500 }); s("sfx/cero.mp3", T.sed - 0.06, 0, { techo: -36, vel: 0.62, dur: 0.6, fin: 0.25 });
// la pausa: la música se corta seca
aire(T.p3w, T.p4, -62); voz("w8", T.w8, 0.5);
whoosh(T.p4 - 0.04, -46); calle(T.p4, P1, -51); lleno(T.p4, T.sting, 1.6, -41); voz("w9", T.w9, 0.5); voz("o10", T.o10, 0.5); whoosh(T.alza + 0.02, -42); s("sfx/glitch-1.mp3", T.rot - 0.02, 0, { techo: -37, desde: 0.18, dur: 0.35, fin: 0.12 }); voz("w11", T.w11, 0.5); s("sfx/stinger.wav", T.sting, 0, { techo: -34, dur: 0.5, fin: 0.15 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -43 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.08, DLC, MAS]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
lleno(P2 + 0.1, T.q6w, 0.8, -43, { fi: 0.3 }); calle(T.q2, T.q3, -51); calle(T.q4, T.q5, -51); calle(T.q6, T.q6w, -51);
carton(P2 + 0.2, -42); whoosh(T.q1i - 0.04, -46); pop(T.q1i + 0.06, -41); toque(T.toca, -37); whoosh(T.pide - 0.02, -42);
whoosh(T.q1f - 0.04, -47); whoosh(T.q1g - 0.02, -48); s("sfx/bsb-foto.wav", T.flash - 0.06, 0, { techo: -36, pico: -12 }); voz("w13", T.w13, 0.5);
whoosh(T.q2 - 0.04, -46); pop(T.f2 + 0.02, -41); voz("m5", T.m5b, 0.5); whoosh(T.q2o - 0.04, -47); voz("o14", T.o14, 0.5); whoosh(T.q2t - 0.04, -47); toque(T.no, -36);
s("sfx/notification.mp3", T.q3 - 0.11, 0, { techo: -37, dur: 0.5, fin: 0.15 }); carton(T.nol + 0.05, -39); whoosh(T.q3w - 0.04, -47); voz("w8", T.w8b, 0.5); carton(T.palm, -37); carton(T.palm + 0.24, -38); voz("w4c", T.w4c, 0.5);
whoosh(T.q3f - 0.04, -46); ding(T.sil, -37); toque(T.tur - 0.06, -38); ding(T.tur + 0.06, -40);
whoosh(T.q4 - 0.04, -46); voz("w1c", T.w1c, 0.5); voz("o2", T.o2b, 0.5); whoosh(T.q4w - 0.04, -47); voz("w15", T.w15, 0.5); whoosh(T.q4i - 0.04, -46); golpe(T.entra, -36); ding(T.entra + 0.12, -38);
whoosh(T.q5 - 0.04, -46); pop(T.cero, -39); ding(T.cob, -39);
whoosh(T.q6 - 0.04, -46); s("sfx/k-tick-1.wav", T.cl1, 0, { techo: -37, pico: -12 }); s("sfx/k-tick-1.wav", T.cl2, 0, { techo: -37, pico: -12 }); voz("w16", T.w16, 0.5); whoosh(T.q6o - 0.04, -47); voz("o6", T.o6b, 0.5); s("sfx/llaves.wav", T.tin, 0, { techo: -36, desde: 0.04, dur: 0.24, fin: 0.08 });
// Q6w: la pausa, sin música; la otra llave sale del bolsillo
aire(T.q6w, T.c, -62); voz("w8", T.w8c, 0.5); s("sfx/llaves.wav", T.dos, 0, { techo: -35, desde: 0.04, dur: 0.42, fin: 0.12 });
// C · Óscar a cámara
lleno(T.c - 0.02, DUR, 8.0, -40, { fi: 0.1, fin: 0.6 });
whoosh(T.c - 0.08, -44); voz("o17", T.o17, 0.5); pop(T.palabra + 0.02, -40); pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (no en las pausas mudas)
for (const k of ["o2", "w3", "w4", "m5", "o6", "w7", "w9", "o10", "w11", "w13", "m5b", "o14", "w4c", "w1c", "o2b", "w15", "w16", "o6b"]) pop(T[k] - 0.04, -45);
// duck de la cama mientras habla alguien (r1: 0,6 → 0,1: la música se oye bajo la voz y el corte de las pausas se nota)
const DUCK_VOZ = Number(process.env.DUCK_VOZ ?? 0.1);
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, DUCK_VOZ])]; }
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
const ROT = r2(P1), IRIS = r2(P2 - 0.2);
const IRIS_C = "540px 900px";   // el iris abre sobre los dos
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
      <div id="precarga">Talleres</div><div id="precarga2">Caja</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.18, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
