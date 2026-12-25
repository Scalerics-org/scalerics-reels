// Genera todo tienda-reyes desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (silencio interno)
//   - compositions/*.html: la capa plana (TIENDAS ONLINE, los chips de hora, el contador, el cartel "Una tienda online más tarde…",
//     "Comentá REYES" y la línea chica); burbujas y rótulos son 3D (partes/src/06-escena.js)
//   - index.html y assets/audio/mezcla.wav
// Esqueleto de reels/gym-el-lunes-arranco. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no
// rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): me Melchor · ba Baltasar · pa Paola · mi Mica · nar el cartel
const VOCES = ["me1", "pa2", "me3", "pa4", "mi5", "pa6", "me7", "pa8", "ba9", "me10", "me11", "ba12", "mi13", "pa14", "me15", "pa16", "me17", "pa18", "me19", "pa20"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { pa20: JSON.parse(fs.readFileSync("assets/voice/palabras-pa20.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const MAS = 1.02;   // "más tarde…" entra cuando el narrador dice "más"
const T = {};
const ALIAS = { me1b: "me1", pa4b: "pa4" };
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
const CORTE = Object.fromEntries(["me1", "pa6", "me10", "me19"].map((k) => [k, corteVoz(k, k === "me10" ? "ultimo" : "largo", -36, 0.06)]));
// ---- parte 1 ----
// P1 · la duna (cuadro 0) · P1b el mostrador · P1c "A los diecinueve." · P1d levanta la vista, "Te averiguo."
T.sube = 1.7; T.me1 = 0.12; T.p1b = r2(fin("me1") + 0.12); T.pa2 = r2(T.p1b + 0.08); T.p1c = r2(fin("pa2") + 0.1); T.me3 = r2(T.p1c + 0.78);
T.p1d = r2(fin("me3") + 0.12); T.pa4 = r2(T.p1d + 0.5);
// P2 · Mica · P2b el MISMO audio y gesto · P2c el cuaderno, los chats y el contador · P2e la duna, el camello se durmió
T.p2 = r2(fin("pa4") + 0.18); T.mi5 = r2(T.p2 + 0.12); T.p2b = r2(fin("mi5") + 0.04); T.pa4b = r2(T.p2b + 0.1); T.p2c = r2(fin("pa4b") + 0.16);
T.plata = r2(T.p2c + 1.02); T.p2e = r2(T.plata + 1.62);
// P3 · jueves 31 · P3i el cuaderno · P3v "Reyes es el seis."
T.p3 = r2(T.p2e + 0.74); T.siete = 0; T.pa6 = r2(T.p3 + 0.14); T.p3i = r2(T.pa6 + CORTE.pa6 + 0.55); T.siete = r2(T.pa6 + 2.05); T.p3v = r2(Math.max(T.siete + 0.6, fin("pa6") + 0.12)); T.me7 = r2(T.p3v + 0.12);
// P4 · el almanaque · P4b la pregunta · P4c lo piensan · P4e el camello
T.p4 = r2(fin("me7") + 0.12); T.marca = r2(T.p4 + 0.12); T.p4b = r2(T.marca + 0.5 + 0.48); T.pa8 = r2(T.p4b + 0.1); T.p4c = r2(fin("pa8") + 0.12); T.ba9 = r2(T.p4c + 0.82); T.p4e = r2(fin("ba9") + 0.14); T.sting = r2(T.p4e + 0.28);
const P1 = r2(T.p4e + 1.06);
const P2 = r2(P1 + LEN.nar + 0.12);
// ---- parte 2 · el mismo miércoles, con la tienda online ----
T.q1 = P2; T.me1b = r2(P2 + 0.1); T.q1i = r2(fin("me1b") + 0.08);
T.elegir = r2(T.q1i + 0.34); T.rivera = r2(T.elegir + 0.4); T.web2 = r2(T.rivera + 0.12); T.me10 = r2(T.rivera - 0.32); T.q1v = r2(T.me10 + CORTE.me10 - 0.04);
T.q1p = r2(fin("me10") + 0.06); T.pago = r2(T.q1p + 0.18); T.lista = r2(T.pago + 0.42); T.artigas = r2(T.lista + 0.9); T.web5 = r2(T.artigas + 0.14); T.me11 = r2(T.artigas - 0.12); T.rotA = r2(T.web5 + 0.16);
T.q1b = r2(fin("me11") + 0.04); T.ba12 = r2(T.q1b + 0.08); T.q1r = r2(fin("ba12") + 0.06); T.retira = r2(T.q1r + 0.24);
// Q2 · miércoles 12:10, el encuadre de P2 · Q2i la tablet
T.q2 = r2(T.q1r + 0.88); T.mi13 = r2(T.q2 + 0.12); T.q2i = r2(fin("mi13") + 0.06); T.pa14 = r2(T.q2i + 0.1);
// Q3 · martes 5: entran · Q3b la tablet · Q3m "Melchor." · Q3p levanta la vista · Q3e los dos monopatines · Q3t "Ese es mío." · Q3r el paseo
T.q3 = r2(fin("pa14") + 0.12); T.me15 = r2(T.q3 + 0.42); T.q3b = r2(fin("me15") + 0.06); T.pa16 = r2(T.q3b + 0.08); T.q3m = r2(fin("pa16") + 0.08); T.me17 = r2(T.q3m + 0.6);
T.q3p = r2(fin("me17") + 0.22); T.q3e = r2(T.q3p + 0.8); T.pa18 = r2(T.q3e + 0.05); T.q3t = r2(fin("pa18") + 0.08); T.me19 = r2(T.q3t + 0.72); T.q3r = r2(fin("me19") + 0.1);
// C · Paola a cámara
T.c = r2(T.q3r + 1.15); T.pa20 = r2(T.c + 0.02);
T.palabra = r2(T.pa20 + Math.max(0.3, palT("pa20", /REYES/i, 0.4) - 0.03));
const DUR = Math.ceil((Math.ceil((T.pa20 + LEN.pa20 + 0.16) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 1.55);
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


// P1 · el rubro: "TIENDAS ONLINE" enorme arriba, entero desde el cuadro 0
{
  const id = "s00-rubro", ini = 0, dur = T.sube;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 112px; padding: 0 4px 16px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 160px/1.0 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${CR}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 26px; color: ${NAVY}; }
    P .sel b { position: absolute; inset: 2px 0 -10px; background: ${G}; border-radius: 18px; }
    P .sel em { position: relative; font-style: normal; }`,
    html: `      <div class="caja"><div class="tx">TIENDAS</div><div class="tx"><span class="sel"><b></b><em>ONLINE</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de lugar y hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", 0, T.sube, "Oriente, 18:00.", "", 1484], ["s02-chip", T.p1b, T.p1c, "Miércoles 30, 12:00.", "", 190],
  ["s03-chip", T.p3, T.p3i, "Jueves 31, 12:00.", "", 190],
  ["s04-chip", r2(P2 + 0.02), T.q1i, "Otra vez miércoles 30.", "verde", 1484], ["s05-chip", T.q2, T.q2i, "Miércoles 30, 12:10.", "verde", 190],
  ["s06-chip", T.q3, T.q3b, "Martes 5, 18:00.", "verde", 190],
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
// EL CONTADOR: "Sin contestar" 1 → 41 (P2c)
{
  const id = "s2-contador", ini = r2(T.p2c), dur = r2(T.p2e - T.p2c), sube = r2(T.plata - T.p2c - 0.15);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .pos { position: absolute; left: 0; right: 0; top: 150px; text-align: center; }
    P .caja { display: inline-block; min-width: 760px; padding: 14px 40px 20px; border-radius: 34px; background: ${NAVY}; border: 7px solid ${RED}; box-shadow: 12px 14px 0 rgba(3,6,12,0.55); white-space: nowrap; transform-origin: 50% 0%; }
    P .lin { font: 900 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${CR}; }
    P .num { font: 900 200px/1.0 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${RED}; font-variant-numeric: tabular-nums; }`,
    html: `      <div class="pos"><div class="caja"><div class="lin">Sin contestar</div><div class="num">1</div></div></div>`,
    js: `      const o = { n: 1 }, el = q(".num"); el.textContent = "1";
      tl.to(o, { n: 41, duration: ${sube}, ease: "power1.in", onUpdate: () => { el.textContent = String(Math.round(o.n)); } }, 0.04);
      tl.fromTo(el, { scale: 1 }, { scale: 1.12, duration: 0.09, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, ${r2(sube + 0.02)});`,
  });
}
// el cartel "Una tienda online más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .texto { position: absolute; left: 0; right: 0; top: 690px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 158px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 158px; margin-top: 12px; }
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
        ${lin("a", ["Una", "tienda"])}
        ${lin("b", ["online"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Una tienda online" entra con el narrador, "más tarde…" cuando dice "más"
        const t0 = i < nA ? i * 0.028 : i < nAB ? 0.34 + (i - nA) * 0.03 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.3)});`,
  });
}
// C · "Comentá REYES" + "y te mando cómo funciona para tu tienda", debajo de la cara de Paola
{
  const id = "s10-palabra", ini = r2(Math.max(T.c, T.pa20 + 0.05)), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1050px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 168px/1.08 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 14px"><span class="sel"><b></b><em>REYES</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu tienda</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(Math.max(0.05, T.palabra - Math.max(T.c, T.pa20 + 0.05)))});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(Math.max(0.05, T.palabra - Math.max(T.c, T.pa20 + 0.05)) + 0.16)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 1532px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Tu tienda online,</div><div class="a">con el día que llega</div><div class="b">scalerics.com</div></div>`,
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
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo: techo - 5 });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const tono = (t, techo = -42) => s("sfx/k-tono.wav", t, 0, { techo, lp: 3400 });   // el tono de la llamada saliente (Kenney, CC0)
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
// ---- parte 1 ----
const viento = (a, b, techo = -47) => s("sfx/bsb-viento.wav", a, 0, { loop: true, desde: 3.0, dur: r2(b - a), fi: 0.08, fin: 0.12, techo, lp: 1500 });
const local = (a, b, techo = -56) => s("sfx/calle.wav", a, 0, { loop: true, desde: 3.0, dur: r2(b - a), fi: 0.08, fin: 0.1, techo, lp: 1800 });
const lapiz = (t, techo = -42) => s("sfx/bsb-marcador.wav", t, 0, { techo, dur: 0.5, fin: 0.1 });
s("sfx/calle.wav", 0, 0, { loop: true, desde: 3.0, dur: DUR, fi: 0.05, fin: 0.3, techo: Number(process.env.AIRE ?? -55), lp: 1000, sinHueco: true });   // el aire: continuo, muy bajo
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.p4c), fin: 0.03, techo: -39.5 });   // se corta seca cuando los tres lo piensan
viento(0, T.p1b); voz("me1", T.me1, 0.5); whoosh(T.p1b - 0.04, -46); s("sfx/notification.mp3", T.p1b - 0.02, 0, { techo: -41, dur: 0.35, fin: 0.12 });
local(T.p1b, T.p1c); voz("pa2", T.pa2, 0.5); viento(T.p1c, T.p1d); whoosh(T.p1c - 0.04, -47); voz("me3", T.me3, 0.5); s("sfx/k-cloth_2.wav", T.p1c + 0.2, 0, { techo: -45 });
local(T.p1d, T.p2e); whoosh(T.p1d - 0.04, -49); voz("pa4", T.pa4, 0.5);
whoosh(T.p2 - 0.04, -47); noti(T.p2 + 0.06, -43); voz("mi5", T.mi5, 0.5); voz("pa4", T.pa4b, 0.5);
s("sfx/k-page-turn.wav", T.p2c, 0, { techo: -40 }); for (let i = 0; i < 9; i++) tic(T.p2c + 0.1 + 0.77 * Math.sqrt(i / 8), -41 + i * 0.3); s("sfx/notification.mp3", T.p2c + 0.25, 0, { techo: -43, dur: 0.35, fin: 0.12 });
s("sfx/glitch-1.mp3", T.plata, 0, { desde: 0.2, techo: -38, dur: 0.24, fin: 0.06 }); pop(T.plata + 0.02, -38);
viento(T.p2e, T.p3); whoosh(T.p2e - 0.04, -46); for (const d of [0.12, 0.34, 0.56]) s("sfx/key-press.mp3", T.p2e + d, 0, { techo: -46 });
// P3
local(T.p3, T.p3v); whoosh(T.p3 - 0.04, -45); s("sfx/k-page-turn.wav", T.p3 + 0.02, 0, { techo: -41 }); voz("pa6", T.pa6, 0.5); s("sfx/k-page-turn.wav", T.p3i - 0.03, 0, { techo: -43 }); s("sfx/bsb-marcador.wav", T.siete - 0.04, 0, { techo: -41, dur: 0.24, fin: 0.06 });
viento(T.p3v, T.p4); whoosh(T.p3v - 0.04, -48); voz("me7", T.me7, 0.5);
// P4
local(T.p4, T.p4c); whoosh(T.p4 - 0.04, -47); s("sfx/bsb-marcador.wav", T.marca - 0.02, 0, { techo: -37, dur: 0.52, fin: 0.06 }); pop(T.marca + 0.5, -42); whoosh(T.p4b - 0.04, -49); voz("pa8", T.pa8, 0.5);
viento(T.p4c, P1 + 0.02, -49); voz("ba9", T.ba9, 0.5);
s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: 0.75, fin: 0.25 }); for (const d of [0.34, 0.58]) whoosh(T.p4e + d, -46);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -46 });
s("voice/narrador.wav", P1 + 0.02, 1.5, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.02 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.08, 0.34, MAS + 0.02, MAS + 0.22]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -45 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 0.8, dur: r2(T.q3m - P2), fi: 0.4, fin: 0.04, techo: -41.5 });   // se corta en la pausa de "Melchor."
viento(P2, T.q1i, -48); voz("me1", T.me1b, 0.5); whoosh(T.q1i - 0.04, -47);
toque(T.elegir, -38.5); whoosh(T.elegir + 0.04, -50); toque(T.rivera, -38.5); ding(T.web2 + 0.02, -43); voz("me10", T.me10, 0.5);
viento(T.q1v, T.q1p, -48); whoosh(T.q1v - 0.04, -49); toque(T.pago, -38); ding(T.pago + 0.08, -37.5); for (let i = 0; i < 9; i++) s("sfx/k-tick-2.wav", T.lista + 0.04 + i * 0.075, 0, { techo: -43.5 });
toque(T.artigas, -38.5); s("sfx/k-tono.wav", T.web5, 0, { techo: -43, lp: 3400 }); voz("me11", T.me11, 0.5); pop(T.rotA, -42);
viento(T.q1b, T.q1r, -48); whoosh(T.q1b - 0.04, -48); voz("ba12", T.ba12, 0.5); toque(T.retira, -38); ding(T.retira + 0.08, -38);
// Q2
local(T.q2, T.q3r + 1.15); whoosh(T.q2 - 0.04, -46); s("sfx/k-book_place_1.wav", T.q2 + 0.06, 0, { techo: -41 }); voz("mi13", T.mi13, 0.5); whoosh(T.q2i - 0.04, -48); voz("pa14", T.pa14, 0.5);
// Q3
s("sfx/campanita.wav", T.q3 - 0.02, 0, { techo: -37.5, dur: 1.2, fin: 0.4 }); s("sfx/puerta-abre.wav", T.q3 - 0.12, 0, { techo: -41, dur: 0.6, fin: 0.2 }); pasos(T.q3 + 0.02, T.q3 + 0.62, -41, 0.15); voz("me15", T.me15, 0.5);
voz("pa16", T.pa16, 0.5); whoosh(T.q3b - 0.04, -49); voz("me17", T.me17, 0.5);
s("bgm/pizzicato-lleno.wav", T.q3p, 0, { loop: true, desde: 6.0, dur: r2(T.q3t - T.q3p), fi: 0.2, fin: 0.04, techo: -41.5 });   // otra vez seca antes de "Ese es mío."
pop(T.q3p + 0.05, -44); whoosh(T.q3e - 0.04, -48); voz("pa18", T.pa18, 0.5); whoosh(T.q3t - 0.04, -49); voz("me19", T.me19, 1);
s("bgm/pizzicato-lleno.wav", T.q3r - 0.02, 0, { loop: true, desde: 0.8, dur: r2(DUR - T.q3r + 0.02), fi: 0.03, fin: 0.5, techo: -41 });
s("sfx/bsb-rueditas.wav", T.q3r, 0, { techo: -40, dur: 1.15, fin: 0.25 }); s("sfx/k-cloth_1.wav", T.q3r + 0.15, 0, { techo: -40 }); s("sfx/k-cloth_2.wav", T.q3r + 0.5, 0, { techo: -43 });
// C
voz("pa20", T.pa20, 0.5); pop(T.palabra + 0.02, -40); pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (no en las pausas mudas)
for (const t of [T.me1, T.pa2, T.me3, T.pa4, T.mi5, T.pa4b, T.pa6, T.me7, T.pa8, T.me1b, T.q1v + 0.04, T.pa14, T.ba12, T.mi13, T.me15, T.pa16, T.pa18]) pop(t - 0.04, -45);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.32])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.5);   // (r1) 0,42 → 0,3: los huecos no quedan en pozo
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, x[0].startsWith("bgm/") && a >= P2 - 0.3 ? 0.32 : HUECO_K, 0.12])];   // (r1) desde la solución, la música no baja en los huecos (+3 dB)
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
const CAMA = Number(process.env.CAMA ?? 11);   // (r1) 9 → 7,5: los arranques y colas de voz quedaban < 6 LU sobre la cama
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
const IRIS_C = "540px 900px";   // el iris abre sobre Melchor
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
      <div id="precarga">Tiendas</div><div id="precarga2">Diez</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.19, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
