// Genera todo vete-se-la-comio desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 (termina la parte 1) y P2 (arranca la 2), envolventes de voces
//   - compositions/*.html: la capa plana (el rubro del cuadro 0, el cartel, "Comentá SELLO", la línea chica final);
//     las burbujas, chips y rótulos son 3D pegados a la cámara (assets/tres.js, que arma mk.sh desde partes/src/)
//   - index.html y assets/audio/mezcla.wav (música, ambiente, SFX y voces, techo por efecto)
// LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no rehace la mezcla. VER=cam:... fija la cámara.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, partes/procesar.sh). g1, b2, b4 e i9 suenan dos veces (el mismo audio en la parte 1 y en la 2).
const VOCES = ["g1", "b2", "g3", "b4", "b5", "g6", "i7", "i8", "i9", "b10", "b11", "g12", "g14", "b16", "gr17", "g18", "i19", "i20", "i21"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
const GIRO = 1.0;   // lo que dura el giro de cabeza de Coco: el mismo plano y el mismo gesto en P1k y en Q2k
// ---- parte 1 ---- (martes, 10:15, la recepción)
// P1 cuadro 0: Gerardo, Coco sentado en el mostrador con la miga, Bruno · P1q Bruno "¿Quién?" · P1k Coco mira para otro lado
T.g1 = 0.22; T.b2 = r2(T.g1 + LEN.g1 + 0.12); T.g3 = r2(T.b2 + LEN.b2 + 0.2);
T.p1q = r2(T.g3 + LEN.g3 + 0.06); T.b4 = r2(T.p1q + 0.08); T.p1k = r2(T.b4 + LEN.b4 + 0.1);
// P2n el pedacito (un sello) · P2g "Tenía nueve." · P2i Inés frente a Coco · P2r Gerardo tarda en entender, Bruno mira a cámara
T.p2n = r2(T.p1k + GIRO); T.b5 = r2(T.p2n + 0.04); T.p2g = r2(T.p2n + 1.4); T.g6 = r2(T.p2g + 0.05);
T.p2i = r2(T.g6 + LEN.g6 + 0.06); T.i7 = r2(T.p2i + 0.14); T.i8 = r2(T.i7 + LEN.i7 + 0.5); T.p2r = r2(T.i8 + LEN.i8 + 0.41);
// P3 "¿Y Mora?" y el paneo al banco vacío · P3b el pedacito dado vuelta · P3c el banco con la plata
T.p3 = r2(T.p2r + 0.52); T.i9 = r2(T.p3 + 0.06); T.pan = r2(T.i9 + 0.72); T.p3b = r2(T.i9 + LEN.i9 + 0.12); T.b10 = r2(T.p3b + 0.12);
T.p3c = r2(T.b10 + LEN.b10 + 0.1); T.rot = r2(T.p3c + 0.05);
// P4 "Te hago otra." · P4s nueve sellos · P4t los tres mirando, silencio y ÑAM · P4c Coco con la tarjeta · "¿Vieron?"
T.ren = [0.02, 0.3, 0.62].map((d) => r2(T.rot + d)); T.p4 = r2(T.ren[2] + 1.32); T.b11 = r2(T.p4 + 0.06); T.p4s = r2(T.b11 + LEN.b11 + 0.06);
T.tac = [0.2, 0.46, 0.68, 0.86, 1.0, 1.11, 1.21, 1.3, 1.39].map((d) => r2(T.p4s + d));
T.p4t = r2(T.p4s + 1.56); T.nam = r2(T.p4t + 0.31); T.p4c = r2(T.nam + 0.5); T.g12 = r2(T.p4c + 0.42);
const P1 = r2(T.g12 + LEN.g12 + 0.36);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + LEN.nar + 0.36);   // el texto del cartel se queda hasta que termina la voz
// ---- parte 2 ----
// Q1 el mismo encuadre · Q1i el celular con los puntos
T.g1b = r2(P2 + 0.08); T.b2b = r2(T.g1b + LEN.g1 + 0.1); T.g14 = r2(T.b2b + LEN.b2 + 0.12);
T.q1i = r2(T.g14 + LEN.g14 - 0.14); T.rq1 = r2(T.q1i + 0.12);
// Q2 la nariz · Q2p "Canjeado" · Q2b "¿Quién?" · Q2k el mismo giro
T.q2 = r2(T.q1i + 1.6); T.nariz = r2(T.q2 + 0.98); T.q2p = r2(T.nariz + 0.22); T.canje = r2(T.q2p + 0.06);
T.q2b = r2(T.q2p + 0.88); T.b4b = r2(T.q2b + 0.08); T.q2k = r2(T.b4b + LEN.b4 + 0.1);
// Q3 el mismo paneo · Q3t la tablet, con la voz de Bruno
T.q3 = r2(T.q2k + GIRO); T.i9b = r2(T.q3 + 0.06); T.panb = r2(T.i9b + 0.72); T.q3t = r2(T.i9b + LEN.i9 + 0.04); T.b16 = r2(T.q3t + 0.08);
T.avi = r2(T.b16 + 0.75); T.tot = r2(T.b16 + 1.15);
// Q4 el mensaje · Q4g Graciela y Mora · Q4m las dos manos
T.q4 = r2(T.q3t + 2.1); T.q4g = r2(T.q4 + 1.9); T.gr17 = r2(T.q4g + 0.16); T.q4m = r2(T.gr17 + LEN.gr17 + 0.04); T.rq4 = r2(T.q4m + 0.08); T.siete = r2(T.rq4 + 0.42);
// Q5 Coco y el celular · Q5i Inés, el encuadre de P2i · Q5k Coco se aleja y mira a cámara
T.q5 = r2(T.siete + 1.62); T.g18 = r2(T.q5 + 0.1); T.q5i = r2(T.g18 + LEN.g18 + 0.12); T.i19 = r2(T.q5i + 0.12); T.i20 = r2(T.i19 + LEN.i19 + 0.42);
T.q5k = r2(T.i20 + LEN.i20 + 0.04);
// C Inés a cámara, Coco al lado
T.c = r2(T.q5k + 0.6); T.i21 = r2(T.c + 0.04);
const DUR = Math.ceil((Math.ceil((T.i21 + LEN.i21 + 0.16) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 2.7);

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
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

// ================= CAPA PLANA (HTML) =================
const NAVY = "#0b1220", CR = "#efeee5", G = "#5ce611";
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

// P1 · el rubro: "VETERINARIAS" enorme arriba (navy sobre crema, en el recuadro verde), entero desde el cuadro 0; se va
// cuando Bruno pregunta por la tarjeta
{
  const id = "s00-rubro", ini = 0, dur = r2(T.b2 - 0.04);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 22px; right: 22px; top: 150px; padding: 30px 0px 30px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 128px/1.06 "Lexend", sans-serif; letter-spacing: -0.075em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 32px 0 22px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>VETERINARIAS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      `,
  });
}

// el cartel "Una tarjeta de puntos más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics". "más tarde…" entra cuando el narrador dice "más".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 1.1);   // "más" en la voz del narrador (desde P1 - 0,05)
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 150px; margin-top: 12px; }
    P .linea.c { font-size: 146px; margin-top: 18px; }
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
          <circle class="bu" cx="240" cy="1500" r="34" fill="none" stroke="${CR}" stroke-width="10"/>
          <circle class="bu" cx="1270" cy="1560" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1620" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1400" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1960" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="560" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Una", "tarjeta"])}
        ${lin("b", ["de", "puntos"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nAB ? 0.55 + (i - nA) * 0.025 : ${MAS} + (i - nAB) * 0.03;   // "de puntos" con la voz; "más tarde…" cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.07, ease: "power2.in" }, ${r2(dur - 0.375)});`,
  });
}

// C · "Comentá SELLO" + "y te mando cómo funciona para tu veterinaria", debajo de la cara de Inés (en la recepción)
{
  const id = "s05-palabra", ini = r2(T.c + 0.04), dur = r2(DUR - ini + 0.1);   // (r3) arranca después del corte a Inés
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1060px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 74px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 104px/1.12 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 44px/1.18 "Lexend", sans-serif; color: ${NAVY}; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>SELLO</em></span></div><div class="c">y te mando cómo funciona<br>para tu veterinaria</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(0.3)});`,
  });
}
// la línea chica final (abajo de la tarjeta): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1448px; padding: 12px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 42px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Puntos en el celular y aviso</div><div class="a">al que deja de venir</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 420, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}
// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico, libre (el techo es la meta medida) }]
// Techo por efecto: cada SFX (y la música) queda como mucho en TECHO LUFS (momentánea máxima del tramo que suena); las
// voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -31;
const DUCK = 0.2;   // (r2) cuánto baja la música debajo de cada voz
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(Math.max(0, t)), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.45)]); };
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const tela = (t, techo = -42) => s("sfx/k-cloth_1.wav", t, 0, { techo, dur: 0.3, fin: 0.12 });
const ding = (t, techo = -35) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -33) => s("sfx/click-soft.mp3", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t - 0.06, 0, { techo });
const vibra = (t, techo = -36, dur = 0.5) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.1 });
const noti = (t, techo = -37) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.45, fin: 0.15 });
const campanita = (t, techo = -35) => s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 });
const ambiente = (a, b, techo = -52) => s("sfx/zumbido-lazo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.05, fin: 0.08, techo, lp: 900 });
// ---- parte 1 ---- (la música se corta seca antes del ÑAM)
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.p4t - 0.02), fin: 0.03, techo: -30, duck: [[r2(T.p1k - 0.1), r2(T.p2n - 0.1), 0.8], [r2(T.i7 + LEN.i7), r2(T.i8 + 0.2), 0.6], [r2(T.p3c - 0.2), r2(T.p4), 0.35]] });
ambiente(0, P1);
pop(0.04, -38); pop(T.g1 + 0.02, -42);
voz("g1", T.g1); voz("b2", T.b2); voz("g3", T.g3); voz("b4", T.b4);
s("sfx/papel.wav", T.p2n, 0, { techo: -36, dur: 0.4, fin: 0.1 }); voz("b5", T.b5); pop(T.p2n + 0.38, -40);
voz("g6", T.g6); s("sfx/k-cloth_1.wav", T.p2i + 0.02, 0, { techo: -40, dur: 0.35, fin: 0.1 }); voz("i7", T.i7, 1.5); voz("i8", T.i8); tela(T.p2r + 0.36);
voz("i9", T.i9); whoosh(T.pan + 0.1, -40); s("sfx/papel.wav", T.p3b + 0.02, 0, { techo: -37, dur: 0.4, fin: 0.1 }); voz("b10", T.b10);
T.ren.forEach((a, i) => pop(a, i === 2 ? -35 : -37)); s("sfx/madera-golpe.wav", T.ren[2], 0, { techo: -34, dur: 0.3, fin: 0.12, pico: -8 });
s("sfx/papel.wav", T.p4, 0, { techo: -38, dur: 0.35, fin: 0.1 }); voz("b11", T.b11);
T.tac.forEach((a, i) => s("sfx/madera-golpe.wav", a - 0.01, 0, { techo: i < 4 ? -36.5 : -40, dur: 0.16, fin: 0.08, pico: -8 }));
s("sfx/bsb-rasga.wav", T.nam - 0.03, 8, { techo: -32, libre: true, desde: 0.28, dur: 0.42, fi: 0.01, fin: 0.1, pico: -3 }); s("sfx/bsb-masticar.wav", T.nam + 0.05, 8, { techo: -33, libre: true, desde: 1.35, dur: 0.42, fi: 0.01, fin: 0.1, pico: -3 });
pop(T.p4c + 0.02, -42); voz("g12", T.g12);
s("sfx/stinger.wav", T.g12 + LEN.g12 + 0.01, 0, { techo: -32, pico: -8, desde: 1.35, dur: 0.55, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -44 });
s("voice/narrador.wav", P1 + 0.05, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.05 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.3, fin: 0.3, techo: -38, sinDuck: true });
for (const d of [0.12, 0.62, 1.1]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.5, fin: 0.35, techo: -30, duck: [[r2(T.q2k - 0.1), r2(T.q3 - 0.1), 0.8], [r2(T.i19 + LEN.i19), r2(T.i20 + 0.2), 0.6]] });
ambiente(P2, DUR);
voz("g1", T.g1b); voz("b2", T.b2b); voz("g14", T.g14);
whoosh(T.q1i, -44); pop(T.rq1, -40); ding(T.q1i + 0.45, -38);
s("sfx/bsb-olfateo.wav", T.q2 + 0.15, 0, { techo: -32.5, dur: 0.85, fin: 0.1, pico: -8 }); toque(T.nariz, -33); ding(T.canje + 0.02, -32); pop(T.canje + 0.3, -40);
voz("b4", T.b4b);
voz("i9", T.i9b); whoosh(T.panb + 0.1, -40); whoosh(T.q3t, -46); voz("b16", T.b16); noti(T.avi, -36); ding(T.tot, -34);
vibra(T.q4 + 0.05, -39, 0.35); noti(T.q4 + 0.12, -36);
campanita(T.q4g - 0.02, -33); voz("gr17", T.gr17); s("sfx/k-cloth_1.wav", T.q4m + 0.06, 0, { techo: -36, dur: 0.35, fin: 0.1 }); pop(T.rq4, -38); ding(T.siete, -33);
s("sfx/bsb-olfateo.wav", T.q5 + 0.02, 0, { techo: -36, dur: 0.8, fin: 0.1, pico: -8 });
voz("g18", T.g18); voz("i19", T.i19); voz("i20", T.i20); pop(T.q5k + 0.12, -40);
voz("i21", T.i21); pop(T.c + 0.08, -40); pop(T.cierre + 0.05, -42);
// la cama +4 dB (nunca por encima del techo)
for (const x of S) { const [f, , , o] = x; if (o.voz || o.libre) continue; if (f.startsWith("bgm/")) o.techo = Math.min(TECHO - 1.2, (o.techo ?? TECHO) + 4); }
// la música: duck debajo de cada voz para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0] === "bgm/pizzicato.wav" && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, DUCK])]; }   // (r1) la música se agacha menos (antes 0,5): se oye más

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
// el bus suma +6 dB antes del limitador: el techo se cumple DESPUÉS del bus (por eso -6)
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.libre ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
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
    if (o.voz) c += ",acompressor=threshold=-28dB:ratio=5:attack=3:release=100:makeup=4,alimiter=limit=0.34:attack=1.5:release=40:level=false";
    c += `,volume=${ganancia(x)}dB`;
    for (const [a0, b0, k] of o.duck || []) { if (!k) continue; const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1-${k}*clip((t-${a})/0.4,0,1)*clip((${b}-t)/0.4,0,1)':eval=frame`; }
    c += `,adelay=${Math.round(ini * 1000)}|${Math.round(ini * 1000)},apad=whole_dur=${dur}[a${i}]`;
    filtros.push(c);
  });
  filtros.push(`${lista.map((_, i) => `[a${i}]`).join("")}amix=inputs=${lista.length}:normalize=0:dropout_transition=0,atrim=duration=${dur}[m]`);
  args.push("-filter_complex", filtros.join(";"), "-map", "[m]", "-ar", "48000", "-c:a", "pcm_s16le", salida);
  execFileSync("ffmpeg", args, { maxBuffer: 1e8 });
}
if (!process.env.SINAUDIO) {
  fs.mkdirSync("assets/audio", { recursive: true });
  mezcla(S, "assets/audio/mezcla-cruda.wav", DUR);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,alimiter=limit=0.8:attack=2:release=60:level=false", "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla-lim.wav"]);
  fs.renameSync("assets/audio/mezcla-lim.wav", "assets/audio/mezcla-cruda.wav");
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  const OBJ = Number(process.env.OBJ ?? -14);
  const txt = execSync(`ffmpeg -hide_banner -i assets/audio/mezcla-cruda.wav -af ebur128 -f null - 2>&1`).toString();
  const I = Number([...txt.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", `volume=${r2(OBJ - I)}dB,atrim=duration=${DUR}`, "-ar", "48000", "assets/audio/mezcla.wav"]);
  if (process.env.MEDIR) fs.writeFileSync("assets/audio/ganancia.txt", String(r2(OBJ - I)));
}

// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 10 + i, 1)).join("\n"); // el cartel va siempre
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 1000px";   // el iris se abre en el centro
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
      <div id="precarga">Inés</div>
      <div id="fondo" class="clip" data-start="0" data-duration="${DUR}" data-track-index="0"></div>
${abajo}
      <div id="capa3d" class="clip" data-start="0" data-duration="${DUR}" data-track-index="1"><canvas id="tres" width="1080" height="1920"></canvas></div>
${arriba}
      <audio id="mezcla" src="assets/audio/mezcla.wav" data-start="0" data-duration="${DUR}" data-track-index="30" data-volume="1"></audio>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 + 0.01)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.cierre}`);
console.log(JSON.stringify(LEN));
