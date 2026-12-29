// Genera todo vete-cuanto-pesa desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 (termina la parte 1) y P2 (arranca la 2), envolventes de voces
//   - compositions/*.html: la capa plana (el rubro del cuadro 0, el cartel, "Comentá BALANZA", la línea chica final);
//     las burbujas, chips y rótulos son 3D pegados a la cámara (assets/tres.js, que arma mk.sh desde partes/src/)
//   - index.html y assets/audio/mezcla.wav (música, ambiente, SFX y voces, techo por efecto)
// LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no rehace la mezcla. VER=cam:... fija la cámara.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, partes/procesar.sh). i1 suena cuatro veces; g2, g5 y g7, dos: el mismo audio en la parte 1 y en la 2.
const VOCES = ["i1", "g2", "i3", "g4", "g5", "i6", "g7", "b8", "g9", "b10", "i12", "g13", "i14", "b15", "w16", "w17", "g18", "i19"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// ---- parte 1 ----
// P1 la balanza: la pregunta, "Ochenta.", la cuenta (total, persona, resultado) · P1i Inés "¿Quince?" · P1k Coco "¿Coco?" · P1g "Es el pelo.", la pausa, "Ochenta y nueve." · P1f la cuenta corregida
T.i1 = 0.12; T.g2 = r2(T.i1 + LEN.i1 + 0.22); T.cu1 = [r2(T.g2 + 0.12), r2(T.g2 + 0.4), r2(T.g2 + LEN.g2 + 0.12)]; T.p1i = r2(T.cu1[2] + 0.42); T.i3 = r2(T.p1i + 0.1); T.p1k = r2(T.i3 + 0.8);
T.p1g = r2(T.i3 + LEN.i3 + 0.08); T.g4 = r2(T.p1g + 0.12); T.calla = r2(T.g4 + LEN.g4 + 0.02); T.g5 = r2(T.calla + 1.1); T.p1f = r2(T.g5 + LEN.g5 + 0.06); T.cu2 = r2(T.p1f + 0.08); T.i6 = r2(T.p1f + 0.22);
// P2 el mostrador · P2g "¿Yo? Ah… Quince." · P2c la mano empuja la caja
T.p2 = r2(T.i6 + LEN.i6 + 0.12); T.g7 = r2(T.p2 + 0.12); T.b8 = r2(T.g7 + LEN.g7 + 0.1); T.p2g = r2(T.b8 + LEN.b8 + 0.04); T.g9 = r2(T.p2g + 0.12); T.g9b = r2(T.g9 + 0.8); T.g9c = r2(T.g9 + 1.37); T.p2c = r2(T.g9 + LEN.g9 + 0.02);
// P3 vuelve abierta: cae en la pila; el rótulo por renglones
T.p3 = r2(T.p2c + 0.8); T.cae = r2(T.p3 + 0.36); T.ren = [0.26, 0.5, 0.76].map((d) => r2(T.p3 + d));
// P4 el mismo encuadre: ahora se pesa Bruno · P4i Inés mira a cámara
T.p4 = r2(T.ren[2] + 1.84); T.i1b = r2(T.p4 + 0.1); T.b10 = r2(T.i1b + LEN.i1 + 0.15); T.cu3 = [r2(T.b10 + 0.12), r2(T.b10 + 0.38), r2(T.b10 + LEN.b10 + 0.1)]; T.p4i = r2(T.cu3[2] + 0.62);
const P1 = r2(T.p4i + 0.56);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + LEN.nar + 0.3);
// ---- parte 2 ----
// Q1 la misma escena con la tablet, directo en "Ochenta." (r1: sin repetir la pregunta) · Q1t "¿Seguro?" · Q1m Inés le muestra la tablet · Q1g "Ochenta y nueve." · Q1u guardado
T.g2b = r2(P2 + 0.34); T.q1t = r2(T.g2b + LEN.g2 + 0.08); T.seg = r2(T.q1t + 0.4); T.q1m = r2(T.q1t + 1.58); T.i12 = r2(T.q1m + 0.12); T.q1g = r2(T.i12 + LEN.i12 + 0.06); T.g5b = r2(T.q1g + 0.36); T.q1u = r2(T.g5b + LEN.g5 + 0.06); T.guarda = r2(T.q1u + 0.24);
// Q1b en confianza
T.q1b = r2(T.q1u + 1.24); T.g13 = r2(T.q1b + 0.16); T.i14 = r2(T.g13 + LEN.g13 + 0.36);
// Q2 el mostrador · Q2f la ficha · Q2c "Esta."
T.q2 = r2(T.i14 + LEN.i14 + 0.26); T.g7b = r2(T.q2 + 0.12); T.q2f = r2(T.g7b + LEN.g7 + 0.06); T.b15 = r2(T.q2f + 1.2); T.q2c = r2(T.b15 + 1.02); T.rq2 = r2(T.q2c + 0.42); T.cero = r2(T.rq2 + 0.36);
// Q3 el celular de Walter
T.q3 = r2(T.rq2 + 1.32); T.toca = r2(T.q3 + 2.42);
// Q4 Walter y Simón · Q4g "Sumale nueve." · Q4f la cuenta se corrige
T.q4 = r2(T.q3 + 2.98); T.w16 = r2(T.q4 + 0.16); T.i1d = r2(T.w16 + LEN.w16 + 0.26); T.w17 = r2(T.i1d + LEN.i1 + 0.2); T.cu4 = [r2(T.w17 + 0.1), r2(T.w17 + 0.34), r2(T.w17 + LEN.w17 + 0.1)]; T.pau = r2(T.cu4[2] + 0.06); T.q4g = r2(T.cu4[2] + 0.58); T.g18 = r2(T.q4g + 0.4); T.q4f = r2(T.g18 + LEN.g18 + 0.12); T.cu5 = r2(T.q4f + 0.72); T.rq4 = r2(T.cu5 + 0.28);
// C Inés a cámara, la balanza vacía atrás
T.c = r2(T.rq4 + 0.94); T.i19 = r2(T.c + 0.06);
const DUR = Math.ceil((Math.ceil((T.i19 + LEN.i19 + 0.09) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 1.6);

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
// cuando Gerardo contesta
{
  const id = "s00-rubro", ini = 0, dur = r2(T.g2 - 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 46px; right: 46px; top: 285px; padding: 14px 0px 14px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 120px/1.06 "Lexend", sans-serif; letter-spacing: -0.075em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 32px 0 22px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>VETERINARIAS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      `,
  });
}

// el cartel "Un historial de peso más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics". "más tarde…" entra cuando el narrador dice "más".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 1.42);   // "más" en la voz del narrador (desde P1 - 0,05)
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 142px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 176px; margin-top: 12px; }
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
        ${lin("a", ["Un", "historial"])}
        ${lin("b", ["de", "peso"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nAB ? 0.86 + (i - nA) * 0.03 : ${MAS} + (i - nAB) * 0.03;   // "más tarde…" cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.07, ease: "power2.in" }, ${r2(dur - 0.27)});`,
  });
}

// C · "Comentá BALANZA" + "y te mando cómo funciona para tu veterinaria", debajo de la cara de Inés (en la recepción)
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
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>BALANZA</em></span></div><div class="c">y te mando cómo funciona<br>para tu veterinaria</div></div>`,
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
    P .caja { position: absolute; left: 60px; right: 60px; top: 1444px; padding: 10px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 52px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">El último peso,<br>en la ficha y en el mostrador</div><div class="b">scalerics.com</div></div>`,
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
const DUCK = 0.08;   // (r2) cuánto baja la música debajo de cada voz
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(Math.max(0, t)), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.45)]); };
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const tela = (t, techo = -42) => s("sfx/k-cloth_1.wav", t, 0, { techo, dur: 0.3, fin: 0.12 });
const ding = (t, techo = -35) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -33) => s("sfx/click-soft.mp3", t - 0.05, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t - 0.06, 0, { techo });
const vibra = (t, techo = -36, dur = 0.5) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.1 });
const noti = (t, techo = -37) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.45, fin: 0.15 });
const campanita = (t, techo = -35) => s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 });
const ambiente = (a, b, techo = -52) => s("sfx/zumbido-lazo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.05, fin: 0.08, techo, lp: 900 });
const TELF = { hp: 320, lp: 3400 };   // la voz por teléfono / altavoz
const pip = (t, techo = -35) => s("sfx/bsb-pip.wav", t, 0, { techo });   // el visor: siempre el mismo
const cuenta = (L, mal = true) => { tic(L[0], -37, 0); tic(L[1], -37, 0); if (mal) { s("sfx/k-tick-4.wav", L[2], 0, { techo: -33, hp: 500 }); pop(L[2], -38); } };
const caja = (t, techo = -33) => s("sfx/madera-golpe.wav", t, 0, { techo, dur: 0.2, fin: 0.1 });
const papel = (t, techo = -35) => s("sfx/bsb-papel.wav", t, 0, { techo, dur: 0.4, fin: 0.12 });
// ---- parte 1 ---- (la música se corta seca en la pausa de "Es el pelo." y vuelve con la cuenta corregida)
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: T.calla, fin: 0.03, techo: -30 });
s("bgm/pizzicato.wav", T.p1f, 0, { loop: true, desde: 1.0, dur: r2(T.cu3[2] - T.p1f), fi: 0.05, fin: 0.04, techo: -30 });
ambiente(0, P1);
pop(0.04, -38); pip(0.03, -35); tela(0.3, -40); tela(0.95, -40); voz("i1", T.i1); voz("g2", T.g2); cuenta(T.cu1); whoosh(T.p1i); voz("i3", T.i3); tela(T.p1k + 0.05, -39); voz("g4", T.g4); tela(T.calla + 0.32, -38); voz("g5", T.g5);
whoosh(T.p1f); ding(T.cu2 + 0.02, -33); voz("i6", T.i6);
pop(T.p2 + 0.03, -40); whoosh(T.p2); voz("g7", T.g7); voz("b8", T.b8); whoosh(T.p2g); voz("g9", T.g9); tela(T.p2c + 0.02, -38); s("sfx/papel.wav", T.p2c + 0.14, 0, { techo: -36, dur: 0.35, fin: 0.12 }); caja(T.p2c + 0.46, -34);
whoosh(T.p3); caja(T.cae, -36); papel(T.cae + 0.1, -38); T.ren.forEach((a, i) => { pop(a, i === 2 ? -38 : -41); s("sfx/k-tick-2.wav", a, 0, { techo: i === 2 ? -34 : -39, hp: 600 }); });
whoosh(T.p4); pip(T.p4 + 0.05, -35); tela(T.p4 + 0.5, -40); voz("i1", T.i1b); voz("b10", T.b10); cuenta(T.cu3); s("sfx/stinger.wav", T.p4i + 0.02, 0, { techo: -31.5, pico: -7, desde: 1.35, dur: 1.0, fin: 0.35 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -44 });
s("voice/narrador.wav", P1 + 0.05, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.05 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.3, fin: 0.3, techo: -38, sinDuck: true });
for (const d of [0.02, 0.86, 1.42]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ---- (la música: hasta la pausa de Q4 y vuelve con la cuenta corregida)
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.i12 + LEN.i12 + 0.02 - P2), fi: 0.4, fin: 0.03, techo: -30 });   // (r1) corte seco en la mirada de Q1g, como en P1
s("bgm/pizzicato.wav", T.q1u, 0, { loop: true, desde: 1.0, dur: r2(T.pau - T.q1u), fi: 0.05, fin: 0.03, techo: -30 });
s("bgm/pizzicato.wav", T.cu5, 0, { loop: true, desde: 1.0, dur: r2(DUR - T.cu5), fi: 0.05, fin: 0.35, techo: -30 });
ambiente(P2, DUR);
pip(P2 + 0.04, -35); tela(P2 + 0.2, -41); voz("g2", T.g2b); whoosh(T.q1t); tic(T.q1t + 0.08, -37, 0); s("sfx/k-tick-4.wav", T.seg, 0, { techo: -35, hp: 500 }); pop(T.seg, -39); whoosh(T.q1m); voz("i12", T.i12); tela(T.q1g + 0.1, -39); voz("g5", T.g5b); whoosh(T.q1u); toque(T.guarda - 0.04, -35); ding(T.guarda + 0.02, -35);
tela(T.q1b + 0.05, -39); s("sfx/paso-1.wav", T.q1b + 0.1, 0, { techo: -37 }); voz("g13", T.g13); voz("i14", T.i14); s("sfx/bsb-suspiro.wav", T.i14 + LEN.i14 - 0.02, 6, { techo: -33, libre: true, desde: 0.0, dur: 0.75, fin: 0.25, pico: -8 });
pop(T.q2 + 0.03, -40); whoosh(T.q2); voz("g7", T.g7b); toque(T.q2f, -35); ding(T.q2f + 0.22, -35); voz("b15", T.b15); s("sfx/papel.wav", T.q2c + 0.02, 0, { techo: -36, dur: 0.35, fin: 0.12 }); pop(T.rq2, -38); ding(T.cero, -34);
vibra(T.q3 + 0.02, -38, 0.35); noti(T.q3 + 0.08, -35); toque(T.toca - 0.04, -35); pop(T.toca + 0.12, -41); ding(T.toca + 0.14, -37);
pip(T.q4 + 0.02, -39); voz("w16", T.w16); voz("i1", T.i1d); voz("w17", T.w17); cuenta(T.cu4); tela(T.q4g + 0.05, -40); voz("g18", T.g18); whoosh(T.q4f); ding(T.cu5 + 0.02, -36.5); pop(T.rq4, -41); toque(T.rq4 + 0.02, -40);
pip(T.c + 0.04, -38); voz("i19", T.i19); pop(T.c + 0.1, -40); pop(T.cierre + 0.05, -42);
// la cama +4 dB (nunca por encima del techo)
for (const x of S) { const [f, , , o] = x; if (o.voz || o.libre) continue; if (f.startsWith("bgm/")) { o.techo = o.sinDuck ? -36 : TECHO - 1.4; o.comp = true; o.libre = true; o.pico = -8; } }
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
    const lp = (o.lp ? `lowpass=f=${o.lp},` : "") + (o.hp ? `highpass=f=${o.hp},` : "") + (o.comp ? COMP + "," : "");
    const txt = execSync(`ffmpeg -hide_banner -nostats ${o.loop ? "-stream_loop 2 " : ""}-i assets/${f} -af "aresample=48000,${filtroVel(o)}${corte}${lp}aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128=peak=true" -f null - 2>&1`).toString();
    const ms = [...txt.matchAll(/M:\s*(-?[\d.]+)/g)].map((m) => Number(m[1])).filter((v) => v > -69);
    const pk = [...txt.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].at(-1);
    lufs[k] = { M: ms.length ? Math.max(...ms) : -30, pk: pk ? Number(pk[1]) : -20 };
  }
  return lufs[k];
}
const COMP = "acompressor=threshold=-44dB:ratio=10:attack=5:release=140:makeup=10";   // (r1) el pizzicato parejo: más presente sin pasar el techo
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
    if (o.comp) c += `,${COMP}`;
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
const ROT = r2(P1), IRIS = r2(P2 - 0.26);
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.26, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 + 0.01)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
