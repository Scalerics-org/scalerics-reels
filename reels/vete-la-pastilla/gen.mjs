// Genera todo vete-la-pastilla desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 (termina la parte 1) y P2 (arranca la 2), envolventes de voces
//   - compositions/*.html: la capa plana (el rubro del cuadro 0, el cartel, "Comentá PASTILLA", la línea chica final);
//     las burbujas, chips y rótulos son 3D pegados a la cámara (assets/tres.js, que arma mk.sh desde partes/src/)
//   - index.html y assets/audio/mezcla.wav (música, ambiente, SFX y voces, techo por efecto)
// LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no rehace la mezcla. VER=cam:... fija la cámara.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, partes/procesar.sh). g2, i7 y g8 suenan dos veces y g4 tres: el mismo audio en la parte 1 y en la 2.
const VOCES = ["i1", "g2", "g4", "b5", "i6a", "i6b", "i7", "g8", "i9", "g10", "g12", "i13", "i15a", "i15b", "i16", "b17", "i18", "i19"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// EL GESTO: Coco baja la cabeza, apoya la pastilla (tac) y mira a cámara. Es la misma función y el mismo encuadre en P1 y en Q2c
const BAJA = 0.55, MIRA = 0.68;   // de que empieza a bajar al tac; del tac a que alguien habla
// ---- parte 1 ---- (lunes 19:00, el living de Gerardo)
T.i1 = 0.2; T.baja = r2(T.i1 + LEN.i1 + 0.06); T.tac1 = r2(T.baja + BAJA); T.p1g = r2(T.tac1 + MIRA); T.g2 = r2(T.p1g + 0.04);
// P2 el queso · P2s atrás del sillón: una · P2j el jueves, el pollo · P2t la séptima
T.p2 = r2(T.g2 + LEN.g2 + 0.1); T.trag1 = r2(T.p2 + 0.66); T.g4 = r2(T.p2 + 0.74); T.p2s = r2(T.g4 + LEN.g4 + 0.04); T.tac2 = r2(T.p2s + 0.3);
T.p2j = r2(T.p2s + 0.92); T.trag2 = r2(T.p2j + 0.28); T.g4b = r2(T.p2j + 0.3); T.p2t = r2(T.g4b + LEN.g4 + 0.02); T.tac3 = r2(T.p2t + 0.34);
// P3 Bruno y las llamadas
T.p3 = r2(T.p2t + 1.08); T.m1 = r2(T.p3 + 0.06); T.b5 = r2(T.p3 + 0.34); T.m2 = r2(T.p3 + 0.42); T.m3 = r2(T.p3 + 0.58); T.rp3 = r2(T.p3 + 0.65);
// P4 la mesa: la pata · P4b la balanza · P4q "¿Las tomó todas?" · P4g "¡Todas!" · P4c la pausa y la pastilla · P4i los tres · P4h el queso · P4s la fila
T.p4 = r2(T.p3 + 1.92); T.i6a = r2(T.p4 + 0.14); T.p4b = r2(T.i6a + LEN.i6a + 0.06); T.i6b = r2(T.p4b + 0.08); T.bal = r2(T.p4b + 0.34); T.p4q = r2(T.i6b + LEN.i6b - 0.05); T.i7 = r2(T.p4q + 0.1);
T.p4g = r2(T.i7 + LEN.i7 + 0.04); T.g8 = r2(T.p4g + 0.08); T.p4c = r2(T.g8 + LEN.g8 + 0.08); T.cae = r2(T.p4c + 0.5); T.tic = r2(T.cae + 0.27); T.p4i = r2(T.p4c + 1.08);
T.i9 = r2(T.p4i + 0.12); T.p4h = r2(T.i9 + LEN.i9 + 0.08); T.g10 = r2(T.p4h + 0.12); T.p4s = r2(T.g10 + LEN.g10 + 0.06);
T.ren = [0.12, 0.5, 0.9].map((d) => r2(T.p4s + d));
const P1 = r2(T.ren[2] + 1.31);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + LEN.nar + 0.32);
// ---- parte 2 ---- (el mismo lunes, desde la consulta)
// Q1 la consulta · Q1t la tablet: se cierra la consulta y sale la indicación · Q1m "¿Y si la escupe?" · Q1i "Me entero."
T.q1t = r2(P2 + 0.7); T.cierra = r2(T.q1t + 0.72); T.env = r2(T.cierra + 0.16); T.q1m = r2(T.q1t + 1.58); T.g12 = r2(T.q1m + 0.08); T.q1i = r2(T.g12 + LEN.g12 + 0.06); T.i13 = r2(T.q1i + 0.06);
// Q2 el recordatorio en el celular · Q2c el mismo gesto · Q2p "La escupió"
T.q2 = r2(T.i13 + LEN.i13 + 0.12); T.q2c = r2(T.q2 + 1.36); T.bajab = r2(T.q2c + 0.02); T.tac4 = r2(T.bajab + BAJA); T.q2p = r2(T.tac4 + MIRA); T.toca = r2(T.q2p + 0.3); T.avisa = r2(T.toca + 0.14);
// Q3 el panel · Q3i Inés llama · Q3m la pastilla entra en la del medio y se cierra · Q3b las tres, seguidas · Q3s atrás del sillón no hay nada; el contador
T.q3 = r2(T.q2p + 2.14); T.q3i = r2(T.q3 + 1.5); T.i15a = r2(T.q3i + 0.12); T.q3m = r2(T.i15a + LEN.i15a + 0.04); T.i15b = r2(T.q3m + 0.04); T.mete = r2(T.q3m + 0.5); T.q3b = r2(T.q3m + 1.14);
T.bo = [0.32, 0.64, 0.96].map((d) => r2(T.q3b + d)); T.q3s = r2(T.q3b + 1.22); T.g4c = r2(T.q3s + 0.26); T.cont = r2(T.q3s + 0.34);
// Q4 la mesa otra vez · la pausa: no cae nada · la pata
T.q4 = r2(T.g4c + LEN.g4 + 0.12); T.i7b = r2(T.q4 + 0.14); T.g8b = r2(T.i7b + LEN.i7 + 0.1); T.nada = r2(T.g8b + LEN.g8 + 0.04); T.pata = r2(T.nada + 0.76); T.i16 = r2(T.pata + 0.12); T.rq4 = r2(T.pata + 0.3);
// Q5 el pan · Q5i Inés mira a Coco · Q5k Coco se relame
T.q5 = r2(T.i16 + LEN.i16 + 0.12); T.b17 = r2(T.q5 + 0.12); T.q5i = r2(T.b17 + LEN.b17 + 0.12); T.i18 = r2(T.q5i + 0.08); T.q5k = r2(T.i18 + LEN.i18 + 0.06); T.g2b = r2(T.q5k + 0.5);
// C Inés a cámara, Coco al lado
T.c = r2(T.g2b + LEN.g2 + 0.04); T.i19 = r2(T.c + 0.05);
const DUR = Math.ceil((Math.ceil((T.i19 + LEN.i19 + 0.16) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 1.75);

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
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const BAJA = ${BAJA};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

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
// cuando Coco termina de tragar
{
  const id = "s00-rubro", ini = 0, dur = r2(T.tac1 - 0.12);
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

// el cartel "Catorce recordatorios más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .linea { display: block; font: 900 168px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 122px; margin-top: 12px; }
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
        ${lin("a", ["Catorce"])}
        ${lin("b", ["recordatorios"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nAB ? 0.55 + (i - nA) * 0.025 : ${MAS} + (i - nAB) * 0.03;   // "más tarde…" cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.07, ease: "power2.in" }, ${r2(dur - 0.27)});`,
  });
}

// C · "Comentá PASTILLA" + "y te mando cómo funciona para tu veterinaria", debajo de la cara de Inés (en la recepción)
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
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>PASTILLA</em></span></div><div class="c">y te mando cómo funciona<br>para tu veterinaria</div></div>`,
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
    P .a { font: 700 52px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cada toma, con su recordatorio</div><div class="b">scalerics.com</div></div>`,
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
const masca = (t, dur, techo = -36) => s("sfx/bsb-masticar.wav", t, 8, { techo, libre: true, desde: 1.35, dur, fi: 0.03, fin: 0.1, pico: -6 });
const tac = (t) => { s("sfx/k-tick-1.wav", t - 0.005, 12, { techo: -36.2, libre: true, pico: -8 }); s("sfx/madera-golpe.wav", t, 6, { techo: -34, libre: true, dur: 0.14, fin: 0.07, pico: -6 }); };   // siempre el mismo
const metal = (t, techo, f = "fs-clinc-1") => s(`sfx/${f}.wav`, t - 0.005, 16, { techo, libre: true, hp: 700, dur: 0.3, fin: 0.2, pico: -5 });
// ---- parte 1 ---- (la música se corta seca en la pausa de P4 y no vuelve hasta el cartel)
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.p4c - 0.02), fin: 0.03, techo: -30, duck: [[r2(T.tac1 - 0.3), r2(T.g2), 0.7]] });
ambiente(0, P1);
pop(0.04, -38); masca(0.0, 1.05, -35); voz("i1", T.i1, -1, TELF); tela(T.baja, -42); tac(T.tac1); pop(T.tac1 + 0.02, -44); voz("g2", T.g2);
masca(T.trag1 - 0.05, 0.75, -36); voz("g4", T.g4); whoosh(T.p2s, -44); tac(T.tac2); pop(T.p2j + 0.02, -42); masca(T.trag2 - 0.05, 0.7, -36); voz("g4", T.g4b); whoosh(T.p2t, -44); tac(T.tac3); tela(T.tac3 + 0.3, -42);
vibra(T.m1, -37, 0.3); vibra(T.m2, -38, 0.3); vibra(T.m3, -38, 0.3); voz("b5", T.b5); pop(T.rp3, -37);
pop(T.p4 + 0.03, -42); tela(T.p4 + 0.1, -42); voz("i6a", T.i6a); s("sfx/interruptor.wav", T.p4b + 0.02, 0, { techo: -40, dur: 0.2, fin: 0.1 }); voz("i6b", T.i6b); s("sfx/cero.mp3", T.bal + 0.12, 0, { techo: -37, vel: 0.7 }); voz("i7", T.i7); voz("g8", T.g8);
metal(T.tic, -32.7); metal(T.tic + 0.16, -33.2, "fs-clinc-2"); metal(T.tic + 0.27, -38, "fs-clinc-2");
voz("i9", T.i9); voz("g10", T.g10);
whoosh(T.p4s, -44); T.ren.forEach((a, i) => { pop(a, i === 2 ? -35 : -38); s("sfx/k-tick-2.wav", a, 0, { techo: -36, hp: 600 }); }); s("sfx/stinger.wav", T.ren[2], 0, { techo: -31.5, pico: -7, desde: 1.35, dur: 1.2, fin: 0.35 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -44 });
s("voice/narrador.wav", P1 + 0.05, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.05 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.3, fin: 0.3, techo: -38, sinDuck: true });
for (const d of [0.02, 0.6, 1.5]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ---- (la música: hasta la pausa de Q4, donde no cae nada, y vuelve con la pata)
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.nada - P2), fi: 0.5, fin: 0.03, techo: -30, duck: [[r2(T.tac4 - 0.3), r2(T.q2p), 0.7]] });
s("bgm/pizzicato.wav", r2(T.pata + 0.02), 0, { loop: true, desde: 1.0, dur: r2(DUR - T.pata - 0.02), fi: 0.05, fin: 0.35, techo: -30, duck: [[r2(T.i18 + LEN.i18), r2(T.g2b + 0.1), 0.7]] });
ambiente(P2, DUR);
pop(P2 + 0.06, -42); whoosh(T.q1t, -44); toque(T.cierra, -33); ding(T.env + 0.02, -33); s("sfx/whoosh-short.mp3", T.env + 0.1, 0, { techo: -40 }); voz("g12", T.g12); voz("i13", T.i13);
vibra(T.q2 + 0.02, -38, 0.35); noti(T.q2 + 0.08, -34); tela(T.bajab, -42); tac(T.tac4); pop(T.tac4 + 0.02, -44); toque(T.toca - 0.04, -34); pop(T.avisa, -41);
whoosh(T.q3, -44); noti(T.q3 + 0.12, -35); voz("i15a", T.i15a); voz("i15b", T.i15b, -1, TELF); whoosh(T.q3m, -44); s("sfx/k-cloth_1.wav", T.mete - 0.08, 6, { techo: -35, dur: 0.3, fin: 0.12 }); pop(T.mete + 0.12, -36); T.bo.forEach((a) => s("sfx/bsb-masticar.wav", a, 8, { techo: -37, libre: true, desde: 1.35, dur: 0.22, fi: 0.01, fin: 0.08, pico: -6 }));
whoosh(T.q3s, -44); voz("g4", T.g4c); for (let i = 0; i < 6; i++) tic(r2(T.cont + 0.12 + i * 0.1), -40, i); ding(r2(T.cont + 0.76), -32);
pop(T.q4 + 0.03, -42); voz("i7", T.i7b); voz("g8", T.g8b); tela(T.pata, -38); voz("i16", T.i16); pop(T.rq4, -38); ding(T.rq4 + 0.45, -33);
s("sfx/puerta-abre.wav", T.q5 - 0.05, 0, { techo: -34, dur: 0.6, fin: 0.2 }); voz("b17", T.b17); s("sfx/papel.wav", T.q5 + 0.3, 0, { techo: -38, dur: 0.3, fin: 0.1 }); voz("i18", T.i18);
masca(T.q5k + 0.36, 1.05, -33); voz("g2", T.g2b);
voz("i19", T.i19); pop(T.c + 0.08, -40); pop(T.cierre + 0.05, -42);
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
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.cierre}`);
console.log(JSON.stringify(LEN));
