// Genera todo estetica-que-maria desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (silencio interno)
//   - compositions/*.html: la capa plana de arriba (CENTROS DE ESTÉTICA, los chips de hora, el cartel "Una agenda online más tarde…",
//     "Comentá MARÍA" y la línea chica); burbujas y rótulos son 3D (assets/tres.js, que se arma con ./mk.sh)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// Esqueleto de reels/taller-el-ruido. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no
// rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): l Lorena · j María José · n María Noel · c María del Carmen · m Mario · nar el cartel
const VOCES = ["l1", "j2", "n3", "c4", "l5", "j6", "n7", "c8", "l9", "n10", "j11", "l12", "c13", "m15", "l16", "n18", "l19", "m20", "l21", "l22", "l23", "l24", "c25", "l26"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { l26: JSON.parse(fs.readFileSync("assets/voice/palabras-l26.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const MAS = 1.12;   // cuándo dice "más tarde" el narrador (medido en la onda)
const T = {};
const fin = (k) => r2(T[k] + LEN[k]);
// los silencios internos de una toma: el más largo parte una línea en dos (la burbuja muestra la segunda mitad recién cuando suena)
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
const CORTE = { ...Object.fromEntries(["n10", "l12", "c13", "n18", "l21", "c25"].map((k) => [k, corteVoz(k)])), m15: corteVoz("m15", "ultimo"), m15a: corteVoz("m15", "primero"), n10b: corteVoz("n10", "ultimo") };
// ---- parte 1 ----
// P1 · miércoles 15:00, cuadro 0: "¿María?" · se paran tres: "¡Yo!" x 3 · "¿Qué María?" · P1j / P1n / P1c las tres, de a una · P1i el cuaderno
T.sube = 1.5; T.l1 = 0.1;
T.para = r2(fin("l1") - 0.1); T.j2 = r2(fin("l1") + 0.02); T.n3 = r2(T.j2 + 0.12); T.c4 = r2(T.j2 + 0.24);
T.l5 = r2(fin("c4") + 0.1);
T.p1j = r2(fin("l5") + 0.02); T.j6 = r2(T.p1j + 0.05);
T.p1n = r2(fin("j6") - 0.03); T.n7 = r2(T.p1n + 0.05);
T.p1c = r2(fin("n7") - 0.01); T.c8 = r2(T.p1c + 0.05);
T.p1i = r2(fin("c8") - 0.01); T.l9 = r2(T.p1i + 0.08);
// P2 · "Llamé el lunes. Me dijiste: ya te tengo." · "A mí también." · P2l "Claro. María ya estaba." (atrás, Mario levanta un dedo)
T.p2 = r2(fin("l9") + 0.06); T.n10 = r2(T.p2 + 0.05); T.j11 = r2(fin("n10") + 0.16);
T.p2l = r2(fin("j11") - 0.02); T.l12 = r2(T.p2l + 0.1);
// P3 · 15:20, la puerta del gabinete: la mascarilla
T.p3 = r2(fin("l12") + 0.1); T.abre = r2(T.p3 + 0.12); T.c13 = r2(T.p3 + 0.62);
// P4 · 15:40, se van dos (sin voz)
T.p4 = r2(fin("c13") + 0.1); T.rot = r2(T.p4 + 0.14); T.rot2 = r2(T.rot + 0.28);
// P5 · la sala vacía: "Perdón. Yo tenía a las tres. Mario." · la pausa · P5i la letra · P5r ella y él
T.p5 = r2(T.p4 + 1.74); T.m15 = r2(T.p5 + 0.28); T.baja = r2(T.m15 + CORTE.m15a - 0.12);
T.mira = r2(fin("m15") + 0.06);
T.p5i = r2(fin("m15") + 0.58); T.l16 = r2(T.p5i + 0.5);
T.p5r = r2(fin("l16") + 0.5);
const P1 = r2(T.p5r + 0.6);
const P2 = r2(P1 + Math.max(2.1, LEN.nar + 0.04));
// ---- parte 2 ----
// Q1 · lunes 21:10: María Noel en el sillón · Q1c el celular: 15:00 ocupado → 16:00 → "Falta el apellido" → nombre y apellido → la confirmación
T.q1 = P2; T.n18 = r2(P2 + 0.08);
T.q1c = r2(T.n18 + CORTE.n18 - 0.3); T.toca = r2(T.q1c + 0.72);
T.nombre = r2(T.toca + 0.36); T.reservaA = r2(T.nombre + 0.5); T.falta = r2(T.reservaA + 0.08); T.apellido = r2(T.falta + 1.1); T.reserva = r2(T.apellido + 0.8);
T.conf = r2(T.reserva + 0.24);
// Q2 · miércoles 15:00, el cuadro 0: "¿Mario?" y se para uno solo · Q2m "Con o." · Q2i la agenda en la tablet
T.q2 = r2(T.conf + 1.78); T.l19 = r2(T.q2 + 0.12); T.mlados = r2(fin("l19") + 0.05); T.mpara = r2(T.mlados + 0.68);
T.q2m = r2(T.mpara + 0.36); T.m20 = r2(T.q2m + 0.05); T.l21 = r2(fin("m20") + 0.1);
T.q2i = r2(T.l21 + CORTE.l21 - 0.1);
// Q3 · 16:00 y 17:00: una María por vez
T.q3 = r2(T.q2i + 3.1); T.l22 = r2(T.q3 + 0.08); T.q3b = r2(fin("l22") + 0.56); T.l23 = r2(T.q3b + 0.08);
// Q4 · 19:10, la misma puerta · Q4l Lorena congelada · Q4b "También. La mascarilla la agregué yo." · Q4i el celular · Q4r el alivio
T.q4 = r2(fin("l23") + 0.56); T.abre2 = r2(T.q4 + 0.12); T.q4l = r2(T.q4 + 0.86); T.l24 = r2(T.q4l + 0.4);
T.q4b = r2(fin("l24") + 0.04); T.c25 = r2(T.q4b + 0.06); T.q4i = r2(T.c25 + CORTE.c25 + 0.55); T.q4r = r2(Math.max(fin("c25") + 0.1, T.q4i + 1.45));
// C · Lorena a cámara: "Comentá MARÍA…", y atrás se paran tres
T.c = r2(T.q4r + 1.12); T.l26 = r2(T.c + 0.02);
T.palabra = r2(T.l26 + Math.max(0.3, palT("l26", /MAR/i, 0.37) + 0.08));
const DUR = Math.ceil((Math.ceil((T.c + LEN.l26 + 0.14) * 30) / 30) * 1e4) / 1e4;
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


// P1 · el rubro: "CENTROS DE / ESTÉTICA" enorme arriba, entero desde el cuadro 0 (1,5 s)
{
  const id = "s00-rubro", ini = 0, dur = T.sube;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 156px; padding: 10px 4px 16px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 130px/1.03 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 14px; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 440px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>CENTROS DE</em></span></div><div class="tx"><span class="sel"><b></b><em>ESTÉTICA</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", 0, T.sube, "Miércoles, 15:00.", "", 498, 48],
  ["s01b-chip", T.sube, T.p1j, "Miércoles, 15:00.", "", 200],
  ["s02-chip", T.p3, T.p4, "15:20.", "", 200],
  ["s03-chip", T.p4, T.p5, "15:40.", "", 200],
  ["s04-chip", r2(P2 + 0.02), T.q1c, "Lunes, 21:10.", "verde", 200],
  ["s05-chip", T.q2, T.q2i, "Miércoles, 15:00.", "verde", 200],
  ["s06-chip", T.q3, T.q3b, "16:00.", "verde", 200],
  ["s07-chip", T.q3b, T.q4, "17:00.", "verde", 200],
  ["s08-chip", T.q4, T.q4l, "19:10.", "verde", 200],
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
// el cartel "Una agenda online más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
        ${lin("a", ["Una", "agenda"])}
        ${lin("b", ["online"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Una agenda online" entra con el narrador, "más tarde…" cuando dice "más"
        const t0 = i < nAB ? i * 0.026 - 0.12 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});`,
  });
}
// C · "Comentá MARÍA" + "y te mando cómo funciona para tu taller", debajo de la cara de Lorena
{
  const id = "s10-palabra", ini = r2(T.l26 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1150px; padding: 6px 10px 12px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { display: inline-block; vertical-align: middle; margin-right: 22px; font: 800 76px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { display: inline-block; vertical-align: middle; font: 900 118px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 16px"><span class="sel"><b></b><em>MARÍA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu centro</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.8, y: 30 }, { scale: 1, y: 0, duration: 0.24, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.l26 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.l26 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1478px; padding: 8px 12px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 900 84px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cada turno, con nombre completo</div><div class="b">scalerics.com</div></div>`,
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
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const tono = (t, techo = -42) => s("sfx/k-tono.wav", t, 0, { techo, lp: 3400 });   // el tono de la llamada saliente (Kenney, CC0)
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
// la sala: la calle muy baja por la puerta de vidrio · en los silencios queda solo un aire
const aire = (a, b, techo = -54) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 1300, sinHueco: true });
const musica = (a, b, desde, techo = -40, o = {}) => s("bgm/pizzicato-lleno.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.08, fin: 0.04, techo, ...o });
const tela = (t, k = 1, techo = -40) => s(`sfx/k-cloth_${k}.wav`, t, 0, { techo });
// ---- parte 1 ----
calle(0, T.p3, -48); musica(0, T.p2l + 0.12, 0, -39.5);   // corta seca cuando Lorena cae: "Claro."
voz("l1", T.l1, 0.5); tela(T.para, 1, -36); s("sfx/cruje.wav", T.para + 0.06, 0, { techo: -38, dur: 0.4, fin: 0.1 }); whoosh(T.para - 0.02, -44);
voz("j2", T.j2, -1); voz("n3", T.n3, -1); voz("c4", T.c4, -1); tela(T.c4 + 0.66, 2, -45); voz("l5", T.l5, 0.5);
for (const [k, b] of [["j6", "p1j"], ["n7", "p1n"], ["c8", "p1c"]]) { whoosh(T[b] - 0.03, -47); voz(k, T[k], 0.5); }
whoosh(T.p1i - 0.03, -50); s("sfx/k-page-turn.wav", T.p1i - 0.02, 0, { techo: -38, dur: 0.6, fin: 0.1 }); voz("l9", T.l9, 0.5);
whoosh(T.p2 - 0.03, -47); voz("n10", T.n10, 0.5); pasos(T.p2 + 0.2, T.p2 + 1.35, -46, 0.24); voz("j11", T.j11, 0.5);
aire(T.p2l, T.p3, -53); voz("l12", T.l12, 0.5); tela(T.l12 + CORTE.l12, 2, -47);
// P3 · la puerta del gabinete
calle(T.p3, T.p4, -50); whoosh(T.p3 - 0.03, -47); s("sfx/puerta-abre.wav", T.abre - 0.04, 0, { techo: -36, dur: 0.8, fin: 0.1 }); musica(T.abre + 0.2, T.c13 + CORTE.c13 - 0.42, 3.0, -38);   // corta antes de "Pero yo venía…"
voz("c13", T.c13, 0.5); s("sfx/stinger.wav", r2(T.c13 + LEN.c13 + 0.02), 0, { techo: -38, dur: 0.42, fin: 0.16 });
// P4 · se van dos
calle(T.p4, T.p5, -44); whoosh(T.p4 - 0.03, -48); s("sfx/campanita.wav", T.p4 + 0.5, 0, { techo: -36, dur: 0.95, fin: 0.2 }); pasos(T.p4 + 0.66, T.p4 + 1.6, -42, 0.25);
pop(T.rot, -36.5); pop(T.rot2, -36); s("sfx/k-dos-tonos.wav", T.rot2 + 0.04, 0, { techo: -40, dur: 0.6, fin: 0.1, vel: 0.8 });
// P5 · la sala vacía
aire(T.p5, P1, -52); musica(T.p5, fin("m15"), 8.0, -40); tela(T.p5 + 0.12, 1, -37); s("sfx/cruje.wav", T.p5 + 0.22, 0, { techo: -40, dur: 0.4, fin: 0.1 }); s("sfx/papel.wav", T.m15 - 0.12, 0, { techo: -42, dur: 0.7, fin: 0.15 });   // la música corta seca con "Mario."
voz("m15", T.m15, 0.5); s("sfx/k-page-turn.wav", T.p5i - 0.02, 0, { techo: -40, dur: 0.5, fin: 0.1 }); s("sfx/birome.wav", T.l16 + 0.04, 0, { techo: -36.5, dur: 1.1, fin: 0.15 }); voz("l16", T.l16, 0.5);
s("sfx/stinger.wav", r2(T.p5r - 0.02), 0, { techo: -35, dur: 0.46, fin: 0.16 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -43 });
s("voice/narrador.wav", P1 + 0.03, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.03 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.5, MAS + 0.02]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
// Q1 · reserva sola
musica(P2, T.q4l + 0.05, 0.8, -42.5); voz("n18", T.n18, 0.5); whoosh(T.q1c - 0.03, -48); toque(T.toca, -36); whoosh(T.nombre - 0.03, -50);
for (let i = 0; i < 4; i++) s("sfx/key-press.mp3", T.nombre + 0.02 + i * 0.09, 0, { techo: -42 }); s("sfx/k-dos-tonos.wav", T.falta, 0, { techo: -37, dur: 0.6, fin: 0.1 });
for (let i = 0; i < 6; i++) s("sfx/key-press.mp3", T.apellido + 0.02 + i * 0.065, 0, { techo: -42 }); pop(T.apellido + 0.44, -40); toque(T.apellido + 0.44, -41); toque(T.reserva, -39); noti(T.conf + 0.04, -38.5); ding(T.conf + 0.24, -40);
// Q2 · uno solo
calle(T.q2, T.q2i, -48); whoosh(T.q2 - 0.03, -46); voz("l19", T.l19, 0.5); s("sfx/papel.wav", T.l19 + 0.34, 0, { techo: -43, dur: 0.5, fin: 0.15 }); tic(T.mlados + 0.06, -43); tic(T.mlados + 0.4, -43); tela(T.mpara, 2, -36);
voz("m20", T.m20, 0.5); voz("l21", T.l21, 0.5); whoosh(T.q2i - 0.03, -48); for (const i of [1, 2, 3]) tic(T.q2i + 0.36 + i * 0.14, -40); pop(r2(fin("l21") - 0.3), -41);
// Q3 · una por vez
calle(T.q3, T.q4l, -49); for (const [b, k] of [["q3", "l22"], ["q3b", "l23"]]) { whoosh(T[b] - 0.03, -42); voz(k, T[k], 0.5); tela(r2(fin(k) - 0.05), 2, -36); } pop(r2(fin("l22") + 0.2), -40);
// Q4 · la misma puerta
whoosh(T.q4 - 0.03, -47); s("sfx/puerta-abre.wav", T.abre2 - 0.04, 0, { techo: -36, dur: 0.8, fin: 0.1 }); aire(T.q4l, T.q4b, -53); voz("l24", T.l24, 0.5);   // la pausa, sin música
voz("c25", T.c25, 0.5); musica(T.c25 + CORTE.c25, T.c, 3.0, -41.5); calle(T.q4b, DUR, -50); whoosh(T.q4i - 0.03, -48); toque(T.q4i + 0.38, -40); ding(T.q4i + 0.46, -38); whoosh(T.q4r - 0.03, -48); s("sfx/k-cloth_2.wav", T.q4r + 0.5, 0, { techo: -42 }); pop(T.q4r + 0.52, -37); ding(T.q4r + 0.6, -40);
// C · Lorena a cámara
musica(T.c - 0.02, DUR, 8.0, -40, { fin: 0.6 }); whoosh(T.c - 0.08, -44); voz("l26", T.l26, 0.5); pop(T.palabra + 0.02, -40); tela(T.palabra + 0.05, 1, -39); s("sfx/cruje.wav", T.palabra + 0.12, 0, { techo: -41, dur: 0.4, fin: 0.1 }); pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja
for (const k of ["l1", "j2", "n3", "c4", "l5", "j6", "n7", "c8", "l9", "n10", "j11", "l12", "c13", "m15", "n18", "l19", "m20", "l21", "l22", "l23", "l24", "c25"]) pop(T[k] - 0.04, -44);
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
const IRIS_C = "540px 760px";   // el iris abre sobre los dos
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
      <div id="precarga">Centros</div><div id="precarga2">Diez</div>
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
