// Genera todo taller-quien-te-hizo-esto desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE
//   - compositions/*.html: la capa plana de arriba (TALLERES MECÁNICOS, los chips, el velo del recuerdo, el cartel, "Comentá PENDIENTES" y la
//     línea final); burbujas y rótulos son 3D (assets/tres.js, que se arma con ./mk.sh)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): o Óscar · w Walter · m Maxi · g Graciela · nar el cartel · o5c = "El lunes venís…" (o5 desde el silencio)
execSync(`ffmpeg -loglevel error -y -i assets/voice/o5.wav -af "atrim=start=1.06,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.02" -ar 48000 -ac 1 assets/voice/o5c.wav`);
const VOCES = ["o1", "w2", "o3", "o5", "o5c", "w6", "m7", "o8", "g9", "w11", "g12", "o13", "o14", "w15", "o16"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const MAS = 1.36;      // "más tarde" en la toma del cartel, por la onda
const T = {};
const ALIAS = { w2b: "w2", o5b: "o5", w6b: "w6", w6c: "w6", m7b: "m7", o8b: "o8" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca la segunda mitad de cada línea partida (por la onda): la burbuja la muestra recién cuando suena
const CORTE = { o1: 1.16, o5: 1.06, o13: 1.26 };
// ---- parte 1 ----
// P1 · diciembre, el encuadre madre: "Qué desastre. ¿Quién te hizo esto?" / "Vos." · P1b la pausa (0,9 s, sin música) y "Aguantó, ¿eh?"
T.o1 = 0.05; T.sube = 1.2; T.toca2 = 1.3; T.w2 = r2(fin("o1") + 0.2);
T.p1b = r2(fin("w2") + 0.02); T.o3 = r2(fin("w2") + 0.9);
// P2 · marzo, en gris: las manos cierran el moñito · P2o el mismo encuadre
T.p2 = r2(fin("o3") + 0.12); T.o5 = r2(T.p2 + 0.24); T.aprieta = r2(T.p2 + 0.75);
T.p2o = r2(T.o5 + CORTE.o5); T.w6 = r2(fin("o5") + 0.05);
// P3 · Maxi con la orden: "¿Y eso dónde está anotado?" · P3o el índice en la frente: "Acá."
T.p3 = r2(fin("w6") + 0.05); T.m7 = r2(T.p3 + 0.06);
T.p3o = r2(fin("m7") + 0.02); T.o8 = r2(T.p3o + 0.32);
// P4 · el beige entra con el paragolpes a la rastra: "Óscar, se me soltó el moñito." · P4b el mismo moñito y la plata
T.p4 = r2(fin("o8") + 0.22); T.frena = r2(T.p4 + 0.85); T.g9 = r2(T.p4 + 0.9);
T.p4b = r2(T.g9 + 1.75); T.rot = r2(fin("g9") - 0.16);
// P5 · el encuadre madre, con el rollito: los mismos audios · P5m dos moñitos
T.p5 = r2(T.rot + 2.05); T.o5b = r2(T.p5 + 0.32); T.w6b = r2(fin("o5b") + 0.03);
T.p5m = r2(fin("w6b") + 0.05); T.sting = r2(T.p5m + 0.04);
const P1 = r2(T.p5m + 0.75);
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.1));
// ---- parte 2 ----
// Q1 · el mismo viernes, a color; entra en "El lunes venís…" · Q1m Maxi · Q1o el dedo va a la frente y baja a la tablet: "Acá." · Q1t la ficha
T.q1 = P2; T.o5c = r2(P2 + 0.08); T.w6c = r2(fin("o5c") + 0.03);
T.q1m = r2(fin("w6c") + 0.03); T.m7b = r2(T.q1m + 0.04);
T.q1o = r2(fin("m7b") + 0.01); T.baja = r2(T.q1o + 0.48); T.toc = r2(T.q1o + 0.78); T.o8b = r2(T.toc - 0.08);
T.q1t = r2(fin("o8b") + 0.02); T.guarda = r2(T.q1t + 1.1);
// Q2 · sábado: el mensaje en el celular · Q2w "Uh. El moñito." · Q2r reserva
T.q2 = r2(T.q1t + 1.8); T.q2w = r2(T.q2 + 2.4); T.w11 = r2(T.q2w + 0.06);
T.q2r = r2(fin("w11") + 0.02); T.toque = r2(T.q2r + 0.16);
// Q3 · lunes: el alicate corta · Q3s el soporte verde
T.q3 = r2(T.q2r + 0.95); T.corta = r2(T.q3 + 0.44); T.q3s = r2(T.q3 + 0.96);
// Q4 · Graciela: "Óscar, me escribió el paragolpes." · Q4t el panel
T.q4 = r2(T.q3s + 0.95); T.g12 = r2(T.q4 + 0.05); T.q4t = r2(fin("g12") + 0.02); T.sinf = r2(T.q4t + 0.85);
// Q5 · diciembre, el encuadre madre: "Qué prolijo. ¿Quién te hizo esto?" / "Vos." · Q5o la pausa y "Se nota." · Q5w "¿Y el moñito?" · Q5l el llavero
T.q5 = r2(T.q4t + 2.1); T.o13 = r2(T.q5 + 0.08); T.w2b = r2(fin("o13") + 0.18);
T.q5o = r2(fin("w2b") + 0.02); T.o14 = r2(fin("w2b") + 0.7);
T.q5w = r2(fin("o14") + 0.03); T.w15 = r2(T.q5w + 0.08);
T.q5l = r2(fin("w15") + 0.03);
// C · Óscar a cámara: "Comentá PENDIENTES…"
T.c = r2(T.q5l + 0.98); T.o16 = r2(T.c + 0.0);
T.palabra = r2(T.o16 + 0.56);
const DUR = Math.ceil((Math.ceil((T.c + LEN.o16 + 0.1) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 1.85);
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


// P1 · el rubro: "TALLERES / MECÁNICOS" enorme arriba, entero desde el cuadro 0 (1,5 s)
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
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>TALLERES</em></span></div><div class="tx"><span class="sel"><b></b><em>MECÁNICOS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.sube, T.p2, "Diciembre, 9:00.", "", 132],
  ["s01b-chip", T.p3, T.p4, "Diciembre, 9:00.", "", 132],
  ["s01c-chip", T.p5, T.p5m, "Diciembre, 9:00.", "", 132],
  ["s02-chip", T.p2, T.p3, "Marzo. Viernes, 18:30.", "gris", 132],
  ["s03-chip", r2(P2 + 0.02), T.q1m, "Marzo. Viernes, 18:30.", "verde", 132],
  ["s04-chip", T.q2, T.q3, "Sábado, 10:00.", "verde", 132],
  ["s05-chip", T.q3, T.q3s, "Lunes, 8:30.", "verde", 132],
  ["s05b-chip", T.q3s, T.q4, "Lunes, 9:30.", "verde", 132],
  ["s06-chip", T.q4, T.q5, "Diciembre.", "verde", 132],
  ["s07-chip", T.q5, T.q5o, "Diciembre, 9:00.", "verde", 132],
];
// el recuerdo de marzo: velo azulado con viñeta sobre la capa 3D (que va en gris, ver index)
{
  const id = "s00b-velo", ini = T.p2, dur = r2(T.p3 - T.p2); ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, { css: `
    P .velo { position: absolute; inset: 0; background: radial-gradient(ellipse 75% 62% at 50% 48%, rgba(70,105,165,0.14) 55%, rgba(11,18,32,0.45) 100%); }`, html: `      <div class="velo"></div>`, js: "" });
}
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
// el cartel "Una lista de pendientes más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .linea { display: block; font: 900 158px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 126px; margin-top: 14px; }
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
        ${lin("a", ["Una", "lista"])}
        ${lin("b", ["de", "pendientes"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Una lista de pendientes" entra con el narrador, "más tarde…" cuando dice "más"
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
// C · "Comentá PENDIENTES" + "y te mando cómo funciona para tu taller", debajo de la cara de Óscar
{
  const id = "s10-palabra", ini = r2(T.o16 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1062px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 118px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 14px"><span class="sel"><b></b><em>PENDIENTES</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu taller</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.035, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.o16 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.o16 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1494px; padding: 8px 14px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Lo que quedó para después,</div><div class="a">con fecha y aviso</div><div class="b">scalerics.com</div></div>`,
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
const motorSfx = (a, b, techo = -50) => s("sfx/motor.mp3", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 900 });
const aire = (a, b, techo = -54) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 1300, sinHueco: true });
const nic = (t, techo = -40) => s("sfx/k-metal-click.wav", t, 0, { techo, vel: 0.8 });                      // el silenciador que se balancea
const clan = (t, techo = -37) => { s("sfx/fs-clinc-2.wav", t, 0, { techo, dur: 0.3, fin: 0.12 }); s("sfx/k-chapa-pesada.wav", t, 0, { techo: techo - 3, dur: 0.35, fin: 0.15 }); };
const musica = (a, b, desde, o = {}) => s("bgm/pizzicato-lleno.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.12, fin: 0.05, techo: -40, ...o });
// ---- parte 1 ----
calle(0, T.p1b, -48); musica(0, T.p1b, 0, { fi: 0, fin: 0.04, techo: -39 });                               // corta seca en la pausa
s("sfx/k-metal-medio-1.wav", 0.02, 0, { techo: -40, dur: 0.4, fin: 0.15 }); nic(0.5, -43); nic(0.95, -45); s("sfx/k-metal-medio-1.wav", T.toca2, 0, { techo: -41, dur: 0.4, fin: 0.15 });
voz("o1", T.o1, 0.5); voz("w2", T.w2, 0.5);
aire(T.p1b, T.p2, -52); nic(T.p1b + 0.24, -39); nic(T.p1b + 0.68, -42); voz("o3", T.o3, 0.5);
// P2 · el recuerdo
s("sfx/whoosh.mp3", T.p2 - 0.12, 0, { techo: -41 }); musica(T.p2, T.p3, 6.0, { lp: 1500, techo: -41 }); voz("o5", T.o5, 0.5); s("sfx/fs-clinc-1.wav", T.aprieta, 0, { techo: -39, dur: 0.35, fin: 0.15 }); s("sfx/k-cloth_1.wav", T.p2 + 0.2, 0, { techo: -45 });
whoosh(T.p2o - 0.04, -50); voz("w6", T.w6, 0.5);
// P3
whoosh(T.p3 - 0.06, -44); calle(T.p3, T.p4, -48); musica(T.p3, T.p3o, 3.0, { techo: -41 }); s("sfx/papel.wav", T.p3 + 0.02, 0, { techo: -42, dur: 0.4, fin: 0.12 }); voz("m7", T.m7, 0.5); aire(T.p3o, T.p4, -52); whoosh(T.p3o - 0.04, -50); s("sfx/k-tick-1.wav", T.o8 - 0.02, 0, { techo: -42, lp: 5000 }); s("sfx/k-tick-1.wav", T.q1o + 0.28, 0, { techo: -45, lp: 5000 }); voz("o8", T.o8, 0.5);
// P4 · clan, clan, clan
s("sfx/auto-entra.wav", T.p4 - 0.15, 0, { techo: -38, dur: 1.2, fin: 0.3 }); for (const d of [0.12, 0.42, 0.72, 0.92]) clan(T.p4 + d, d > 0.9 ? -36 : -38); calle(T.p4, T.p5, -48); motorSfx(T.frena, T.p4b, -52);
voz("g9", T.g9, 0.5); whoosh(T.p4b - 0.04, -48); nic(T.p4b + 0.3, -44); musica(T.p4b, T.p5m, 9.0, { techo: -40 });
s("sfx/glitch-1.mp3", T.rot, 0, { desde: 0.2, techo: -40, dur: 0.22, fin: 0.06 }); s("sfx/k-chapa-pesada.wav", T.rot + 0.06, 0, { techo: -40, dur: 0.4, fin: 0.2 });
// P5
whoosh(T.p5 - 0.04, -46); s("sfx/k-cloth_2.wav", T.p5 + 0.06, 0, { techo: -43 }); s("sfx/fs-clinc-1.wav", T.p5 + 0.24, 0, { techo: -42, dur: 0.3, fin: 0.12 }); voz("o5", T.o5b, 0.5); voz("w6", T.w6b, 0.5);
aire(T.p5m, P1, -52); nic(T.p5m + 0.06, -38); nic(T.p5m + 0.5, -42); s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: 0.7, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -43 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.36, MAS + 0.02, MAS + 0.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
calle(P2, T.q2, -49); musica(P2, T.w2b + LEN.w2, 0.8, { fi: 0.25, fin: 0.04, techo: -41.5 });              // corta seca después del "Vos." de Q5
voz("o5c", T.o5c, 0.5); voz("w6", T.w6c, 0.5); whoosh(T.q1m - 0.04, -48); voz("m7", T.m7b, 0.5);
whoosh(T.q1o - 0.02, -47); s("sfx/k-cloth_1.wav", T.baja - 0.02, 0, { techo: -42 }); toque(T.toc, -36); voz("o8", T.o8b, 0.5);
whoosh(T.q1t - 0.04, -46); pop(T.q1t + 0.34, -42); toque(T.guarda, -37); ding(T.guarda + 0.2, -38);
// Q2 · el celular
noti(T.q2 + 0.06, -38); pop(T.q2 + 0.3, -43); pop(T.q2 + 0.55, -44); whoosh(T.q2w - 0.04, -50); voz("w11", T.w11, 0.5, { fin: 0.1 }); toque(T.toque, -37); s("sfx/pop.mp3", T.toque + 0.2, 0, { desde: 0.11, techo: -38 }); ding(T.toque + 0.28, -40);
// Q3 · corta y queda el nuevo
whoosh(T.q3 - 0.04, -47); calle(T.q3, T.q5o, -49); calle(T.q5w, DUR, -49); s("sfx/k-metal-click.wav", T.corta - 0.095, 0, { techo: -38 }); s("sfx/fs-clinc-cae.wav", T.corta + 0.14, 0, { techo: -45, dur: 0.4, fin: 0.2 }); s("sfx/k-metal-medio-1.wav", T.q3s + 0.02, 0, { techo: -40, dur: 0.35, fin: 0.12 }); ding(T.q3s + 0.09, -42);
// Q4
whoosh(T.q4 - 0.04, -46); voz("g12", T.g12, 0.5); whoosh(T.q4t - 0.04, -46); toque(T.q4t + 0.06, -42); s("sfx/k-tick-1.wav", T.q4t + 0.36, 0, { techo: -42, lp: 5000 }); s("sfx/k-chapa-pesada.wav", T.sinf, 0, { techo: -42, dur: 0.35, fin: 0.15 }); ding(T.sinf + 0.04, -36);
// Q5
whoosh(T.q5 - 0.04, -46); voz("o13", T.o13, 0.5); voz("w2", T.w2b, 0.5); aire(T.q5o, T.q5l, -52); voz("o14", T.o14, 0.5); whoosh(T.q5w - 0.04, -50); voz("w15", T.w15, 0.5);
s("sfx/llaves.wav", T.q5l + 0.02, 0, { techo: -36, dur: 0.6, fin: 0.2 }); pop(T.q5l + 0.36, -42); musica(T.q5l - 0.02, DUR, 8.0, { fi: 0.15, fin: 0.6 });
// C
whoosh(T.c - 0.08, -44); voz("o16", T.o16, 0.5); pop(T.palabra + 0.02, -40); pop(T.cierre + 0.05, -42);
// pop suave en la entrada de cada burbuja (no en las pausas mudas)
for (const t of [T.w2, T.o3, T.o5, T.w6, T.m7, T.g9, T.o5b, T.w6b, T.o5c, T.w6c, T.m7b, T.w11, T.g12, T.o13, T.w2b, T.w15]) pop(t - 0.04, -45);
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
      // el recuerdo de marzo, en gris
      tl.set("#capa3d", { filter: "grayscale(0.86) brightness(0.94)" }, ${T.p2});
      tl.set("#capa3d", { filter: "none" }, ${T.p3});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
