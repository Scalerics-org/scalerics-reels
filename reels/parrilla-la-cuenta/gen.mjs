// Genera todo parrilla-la-cuenta desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (silencio interno)
//   - compositions/*.html: la capa plana de arriba (PARRILLAS, los chips de hora, el cartel "Una cuenta que se divide sola más
//     tarde…", "Comentá CUENTA" y la línea chica); las burbujas y los rótulos son 3D pegados a la cámara (assets/tres.js)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// Esqueleto de reels/taller-la-de-diez. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no
// rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): l Leandro · f Fabián · c Carolina · w Walter · s Susana · g Graciela · r Raúl ·
// p Pérez · nar el cartel. r1: vuelve f7 ("¿Y qué comió?").
const VOCES = ["l1", "f2", "c3", "w4", "f5", "s6", "f7", "s8", "g9", "f10", "r11", "s12", "r13", "p14", "f16", "w17", "f18", "f19", "f20", "g21", "g22", "f23", "r24"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { r24: JSON.parse(fs.readFileSync("assets/voice/palabras-r24.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const MAS = r2(0.06 + palT("nar", /más/i, 1.6) - 0.1);
const T = {};
const ALIAS = { l1b: "l1", f5b: "f5", f5c: "f5", g9b: "g9" };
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
const CORTE = Object.fromEntries(["p14", "w17", "g22"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 · sábado 22:40 ----
// P1 · cuadro 0: Fabián con la calculadora y el ticket, los cinco lo miran: "¿Nos dividís la cuenta?" · P1f "¿En partes iguales?" ·
// P1m se miran (0,5 s) y "Yo comí ensalada." · P1w "Yo no tomé vino." con la copa en alto; la baja detrás del sifón
T.l1 = 0.14;
T.p1f = r2(fin("l1") + 0.02); T.f2 = r2(T.p1f + 0.08);
T.p1m = r2(fin("f2") + 0.05); T.c3 = r2(T.p1m + 0.46);
T.p1w = r2(fin("c3") + 0.06); T.w4 = r2(T.p1w + 0.14); T.baja = r2(fin("w4") + 0.04);
// P2 · Fabián lee: "¿Quién pidió la provoleta?" · P2i los cinco tenedores · P2t los cinco miran el techo · P2s "Pérez dejó doscientos.",
// la silla vacía y el billete · P2d "Entrecot."
T.p2 = r2(T.baja + 0.52); T.f5 = r2(T.p2 + 0.08);
T.p2i = r2(fin("f5") + 0.04); T.p2t = r2(T.p2i + 1.03);
T.p2s = r2(T.p2t + 0.66); T.s6 = r2(T.p2s + 0.06);
T.p2d = r2(fin("s6") + 0.04); T.f7 = r2(T.p2d + 0.08);
T.p2e = r2(fin("f7") + 0.03); T.s8 = r2(T.p2e + 0.06);
// P3 · 23:05, la puerta: "¿Falta mucho?" · P3f Fabián: "Casi dos mil." + $ 9.000 / Faltan $ 1.950 · P3s la fila se va + $ 7.500
T.p3 = r2(fin("s8") + 0.08); T.g9 = r2(T.p3 + 0.12);
T.p3f = r2(fin("g9") + 0.05); T.f10 = r2(T.p3f + 0.12); T.rot1 = r2(fin("f10") - 0.04);
T.p3s = r2(T.rot1 + 1.06); T.rot2 = r2(T.p3s + 0.02);
// P4 · Raúl: "¿Y la provoleta?" · P4s "Pensamos que invitaba la casa." · P4r la pausa, "Ahora sí."
T.p4 = r2(T.p3s + 1.39); T.r11 = r2(T.p4 + 0.08);
T.p4s = r2(fin("r11") + 0.05); T.s12 = r2(T.p4s + 0.08);
T.p4r = r2(fin("s12") + 0.06); T.r13 = r2(T.p4r + 0.82);
// P5 · Pérez en la puerta: "Perdón… ¿sobró vuelto?" · P5f Fabián a cámara
T.p5 = r2(fin("r13") + 0.18); T.p14 = r2(T.p5 + 0.08);
T.p5f = r2(fin("p14") + 0.02); T.sting = r2(T.p5f + 0.02);
const P1 = r2(T.p5f + 0.5);
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.14));
// ---- parte 2 · otro sábado, 22:40, con el cartelito en la mesa ----
// Q1 · el cuadro 0 (el mismo audio) y Fabián señala el cartelito: "Cada uno marca lo suyo." · Q1i el celular de Carolina · Q1w "El
// vino… lo probé." (el inserto del vino quedó afuera: recorte previsto; el dato va en un rótulo sobre Walter)
T.q1 = P2; T.l1b = r2(P2 + 0.1);
T.q1c = r2(fin("l1b") + 0.04); T.f16 = r2(T.q1c + 0.06); T.rotC = r2(T.q1c + 0.16); T.q1i = r2(fin("f16") + 0.03);
T.tic1 = r2(T.q1i + 0.14); T.tic2 = r2(T.q1i + 0.36); T.tic3 = r2(T.q1i + 0.58);
T.q1w = r2(T.q1i + 1.06); T.w17 = r2(T.q1w + 0.08); T.rotV = r2(T.w17 + CORTE.w17 + 0.1);
// Q2 · 22:43: Pérez, de pie, "Pagado ✓"
T.q2 = r2(fin("w17") + 0.46); T.pago = r2(T.q2 + 0.12);
// Q3 · el celular de Fabián: "Falta marcar: Provoleta $ 450" · Q3f el mismo audio · Q3t el techo, y Pérez marca · Q3p "Pérez." · Q3c
// el cenital, "¿Y esos tenedores?" · Q3v los cinco pips
T.q3 = r2(T.q2 + 0.95); T.falta = r2(T.q3 + 0.02);
T.q3f = r2(T.q3 + 1.9); T.f5b = r2(T.q3f + 0.06);
T.q3t = r2(fin("f5b") + 0.04); T.marcaP = r2(T.q3t + 0.62);
T.q3p = r2(T.marcaP + 0.66); T.f18 = r2(T.q3p + 0.05);
T.q3c = r2(fin("f18") + 0.02); T.f19 = r2(T.q3c + 0.08);
T.q3v = r2(fin("f19") + 0.06); T.pips = [0, 1, 2, 3, 4].map((i) => r2(T.q3v + 0.14 + i * 0.13)); T.cada = r2(T.q3v + 0.9);
// Q4 · 22:46: "Pagado: $ 9.000 ✓" · Q4d la puerta: "¿Falta mucho?" (el mismo audio) "Nada. Pasen."
T.q4 = r2(T.q3v + 1.62); T.cero = r2(T.q4 + 0.16);
T.q4d = r2(T.q4 + 0.78); T.g9b = r2(T.q4d + 0.06); T.f20 = r2(fin("g9b") + 0.08); T.rotQ4 = r2(T.q4d + 0.3);
// Q5 · 22:55, la mesa nueva: "Una provoleta." · "¿Quién pidió la provoleta?" por reflejo · Q5g "Yo. Recién." · Q5x "Gracias."
T.q5 = r2(fin("f20") + 0.14); T.g21 = r2(T.q5 + 0.14); T.q5f = r2(fin("g21") + 0.05); T.f5c = r2(T.q5f + 0.06);
T.q5g = r2(fin("f5c") + 0.06); T.g22 = r2(T.q5g + 0.34);
T.q5x = r2(fin("g22") + 0.04); T.f23 = r2(T.q5x + 0.22);
// C · Raúl a cámara con la provoleta humeante: "Comentá CUENTA…"
T.c = r2(fin("f23") + 0.32); T.r24 = r2(T.c + 0.04);
T.palabra = r2(T.r24 + Math.max(0.3, palT("r24", /CUENTA/i, 0.5) - 0.05));
const DUR = Math.ceil((Math.ceil((T.c + LEN.r24 + 0.1) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.8));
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


// P1 · el rubro: "PARRILLAS" enorme arriba, entero desde el cuadro 0, y el chip "Sábado, 22:40." debajo
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1f - 0.02);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 84px; padding: 16px 4px 26px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 146px/1.08 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 318px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>PARRILLAS</em></span></div></div>
      <div class="chip">Sábado, 22:40.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.p3, T.p3f, "23:05.", "rojo"],
  ["s02-chip", r2(P2 + 0.02), T.q1c, "Otro sábado, 22:40.", ""],
  ["s03-chip", T.q2, T.q3, "22:43.", "verde"],
  ["s04-chip", T.q4d, T.q5, "22:46.", "verde"],
  ["s05-chip", T.q5, T.q5f, "22:55.", ""],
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
// el cartel "Una cuenta que se divide sola más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .linea { display: block; font: 900 144px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 100px; margin-top: 16px; }
    P .linea.d { font-size: 156px; margin-top: 22px; }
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
        ${lin("a", ["Una", "cuenta"])}
        ${lin("b", ["que", "se", "divide", "sola"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Una cuenta" entra con el narrador, "que se divide sola" cuando dice "que", "más tarde…" cuando dice "más"
        const t0 = i < nA ? i * 0.028 : i < nAB ? ${r2(palT("nar", /^que$/i, 0.6) - 0.02)} + (i - nA) * 0.03 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});`,
  });
}
// C · "Comentá CUENTA" + "y te mando cómo funciona para tu parrilla", debajo de la cara de Raúl
{
  const id = "s10-palabra", ini = r2(T.r24 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 960px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 22px"><span class="sel"><b></b><em>CUENTA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu parrilla</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.r24 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.r24 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 1412px; padding: 12px 18px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cada uno marca y paga lo suyo</div><div class="a">desde la mesa</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /salon|fuego/.test(f);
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
// el ambiente: el salón y el fuego
const salon = (a, b, techo = -46) => s("sfx/salon.wav", a, 0, { loop: true, desde: 1.0, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2600 });
const fuego = (a, b, techo = -50) => s("sfx/fuego.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, sinHueco: true });
const EX = [-5, -5, -4];
const fuegoP = (a, b, extra = 0) => s("sfx/fuego-parejo.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.08, fin: 0.12, techo: -40, sinHueco: true, extra });   // las pausas: el fuego limitado (el chasquido ya no fija la ganancia)
const tecla = (t, techo = -42) => s("sfx/key-press.mp3", t, 0, { techo });
const mus = (a, b, o = {}) => s(`bgm/${o.f ?? "pizzicato-lleno"}.wav`, a, 0, { loop: true, desde: o.desde ?? 0, dur: r2(b - a), fi: o.fi ?? 0.1, fin: o.fin ?? 0.04, techo: o.techo ?? -38, ...(o.x || {}) });
// ---- parte 1 ----
salon(0, T.p2t, -48); salon(T.p2s, T.p4r, -48); salon(T.p5, P1 + 0.02, -50); fuego(0, P1, -54); fuegoP(T.p2i, T.p2s, EX[0]); fuegoP(T.p4r, T.p5, EX[1]);
mus(0, T.p2i, { fi: 0.01 });                                   // la música se corta en los cinco tenedores
tecla(0.1); s("sfx/k-page-turn.wav", 0.5, 0, { techo: -44 });
voz("l1", T.l1, 0.5);
whoosh(T.p1f - 0.04, -48); voz("f2", T.f2, 0.5);
whoosh(T.p1m - 0.04, -48); voz("c3", T.c3, 0.5);
whoosh(T.p1w - 0.04, -48); voz("w4", T.w4, 0.5); s("sfx/copas.wav", T.baja + 0.26, 0, { techo: -44, dur: 0.5, fin: 0.2 });
whoosh(T.p2 - 0.04, -48); s("sfx/k-page-turn.wav", T.p2 + 0.0, 0, { techo: -44 }); voz("f5", T.f5, 0.5);
s("sfx/whoosh.mp3", T.p2i - 0.06, 0, { techo: -44 }); s("sfx/tenedor.wav", T.p2i + 0.12, 0, { techo: -37 });
mus(T.p2s, T.p4r + 0.03, { desde: 3.0 });                      // vuelve con Susana y se corta seca en la pausa de Raúl
whoosh(T.p2s - 0.04, -48); voz("s6", T.s6, 0.5);
whoosh(T.p2d - 0.04, -50); voz("f7", T.f7, 0.5); whoosh(T.p2e - 0.04, -52); voz("s8", T.s8, 0.5);
whoosh(T.p3 - 0.04, -46); s("sfx/puerta-abre.wav", T.p3 - 0.02, 0, { techo: -46, dur: 0.6, fin: 0.2 }); voz("g9", T.g9, 0.5);
whoosh(T.p3f - 0.04, -48); tecla(T.p3f + 0.02, -44); voz("f10", T.f10, 0.5); tecla(T.rot1 - 0.02, -41); pop(T.rot1, -41);
whoosh(T.p3s - 0.04, -46); pasos(T.p3s + 0.05, T.p3s + 1.3, -43, 0.2); s("sfx/campanita.wav", T.p3s + 0.25, 0, { techo: -40, dur: 0.9, fin: 0.3 }); pop(T.rot2, -41);
whoosh(T.p4 - 0.04, -46); pasos(T.p4, T.p4 + 0.3, -44, 0.2); voz("r11", T.r11, 0.5);
whoosh(T.p4s - 0.04, -48); voz("s12", T.s12, 0.5);
voz("r13", T.r13, -0.5);
s("sfx/campanita.wav", T.p5 - 0.05, 0, { techo: -39, dur: 0.9, fin: 0.4 }); s("sfx/puerta-abre.wav", T.p5 - 0.1, 0, { techo: -44, dur: 0.5, fin: 0.2 }); voz("p14", T.p14, 0.5);
mus(T.p5, P1, { f: "pizzicato", desde: 5.0, techo: -44 });
s("sfx/stinger.wav", T.sting, 0, { techo: -37, dur: 0.6, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -47 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, r2(palT("nar", /^que$/i, 0.6) + 0.04), MAS + 0.02, MAS + 0.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
salon(P2, T.q3t, -48); salon(T.f18 - 0.3, DUR, -48); fuego(P2, DUR, -54);
mus(P2, T.q3t + 0.02, { desde: 0.8, fi: 0.4 });                // se corta con el techo
mus(T.marcaP, T.q5g + 0.02, { desde: 3.0, fi: 0.05 });         // vuelve con el pip de Pérez; se corta antes de "Yo. Recién."
mus(T.q5x + 0.1, T.c, { f: "pizzicato", desde: 2.0, techo: -42 });
mus(T.c - 0.05, DUR, { desde: 8.0, fin: 0.6 });
voz("l1", T.l1b, 0.5); whoosh(T.q1c - 0.04, -48); voz("f16", T.f16, 0.5); pop(T.rotC, -43);
whoosh(T.q1i - 0.04, -47); for (const t of [T.tic1, T.tic2, T.tic3]) toque(t, -38); ding(T.tic3 + 0.16, -42);
whoosh(T.q1w - 0.04, -48); voz("w17", T.w17, 1.5); pop(T.rotV, -42); ding(T.rotV + 0.12, -43);
whoosh(T.q2 - 0.04, -46); s("sfx/cero.mp3", T.pago, 0, { techo: -38 });
whoosh(T.q3 - 0.04, -46); s("sfx/notification.mp3", T.falta, 0, { techo: -36, dur: 0.35, fin: 0.12 }); pop(T.falta + 0.45, -43);
whoosh(T.q3f - 0.04, -48); voz("f5", T.f5b, 0.5);
fuegoP(T.q3t, T.marcaP + 0.2, EX[2]); s("sfx/bsb-pip.wav", T.marcaP, 0, { techo: -37 });
whoosh(T.q3p - 0.04, -48); voz("f18", T.f18, 0.5); whoosh(T.q3c - 0.04, -52); voz("f19", T.f19, 0.5);
whoosh(T.q3v - 0.04, -48); T.pips.forEach((t, i) => s("sfx/bsb-pip.wav", t, 0, { techo: -42 + i * 0.8, dur: 0.14, fin: 0.04 })); ding(T.cada, -38);
whoosh(T.q4 - 0.04, -46); s("sfx/cero.mp3", T.cero, 0, { techo: -37 });
whoosh(T.q4d - 0.04, -46); voz("g9", T.g9b, 0.5); voz("f20", T.f20, 0.5); pop(T.rotQ4, -44);
whoosh(T.q5 - 0.04, -46); s("sfx/silla.wav", T.q5 - 0.05, 0, { techo: -42, dur: 0.6, fin: 0.2 }); s("sfx/cubiertos.wav", T.q5 + 0.1, 0, { techo: -46, dur: 0.6, fin: 0.2 }); voz("g21", T.g21, 0.5); whoosh(T.q5f - 0.04, -52); voz("f5", T.f5c, 0.5);
whoosh(T.q5g - 0.04, -52); voz("g22", T.g22, 0.5);
whoosh(T.q5x - 0.04, -52); voz("f23", T.f23, -1.2);
// C · Raúl a cámara
whoosh(T.c - 0.08, -44); s("sfx/chisporroteo.wav", T.c, 0, { loop: true, dur: r2(DUR - T.c), fi: 0.1, fin: 0.4, techo: -45 });
voz("r24", T.r24, 0.5);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (no en "Ahora sí.", "Yo. Recién." ni "Gracias.": pausas mudas)
for (const t of [T.l1, T.f2, T.c3, T.w4, T.f5, T.s6, T.f7, T.s8, T.g9, T.f10, T.r11, T.s12, T.p14, T.l1b, T.f16, T.w17, T.f5b, T.f18, T.f19, T.g9b, T.f20, T.g21, T.f5c]) pop(t - 0.04, -43);
for (const x of S) if (x[0].startsWith("bgm/") && x[1] < T.falta && x[1] + (x[3].dur ?? 0) > T.falta) x[3].duck = [[T.falta - 0.15, T.falta + 0.45, 0.35, 0.1]];
for (const x of S) if (x[0].startsWith("bgm/") && x[1] < T.cada && x[1] + (x[3].dur ?? 0) > T.cada) x[3].duck = [...(x[3].duck || []), [T.pips[0] - 0.1, T.cada + 0.5, 0.35, 0.1]];
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.35])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.3);   // (r1) 0,42 → 0,3: los huecos no quedan en pozo
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, x[0].startsWith("bgm/") && a >= P2 - 0.3 ? 0.2 : HUECO_K, 0.12])];   // (r1) desde la solución, la música no baja en los huecos (+3 dB)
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
const ROT = r2(P1), IRIS = r2(P2 - 0.18);
const IRIS_C = "540px 760px";   // el iris abre sobre las caras de la mesa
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
      <div id="precarga">Parrillas</div><div id="precarga2">Cuenta</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.17, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
