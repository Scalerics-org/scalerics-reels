// Genera todo dist-el-sobrino desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), DUR, P1 (fin de la parte 1), P2, las envolventes de las voces (bocas), CORTE
//   - compositions/*.html: la capa plana (DISTRIBUIDORAS del cuadro 0, los chips de hora, el cartel "Un sistema más
//     tarde…", "Comentá RAFA" y la línea final); burbujas, rótulos y guías son 3D pegados a la cámara (assets/tres.js, que
//     se arma con ./mk.sh desde partes/tmp/t-*.js)
//   - index.html · assets/audio/mezcla.wav (ambiente, música, SFX y voces, techo por efecto)
// LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): n = Nico · r = Rubén · f = Rafa (por teléfono)
const VOCES = ["n1", "r2", "n3", "f4", "r5", "f6", "r7", "f8", "f9", "n10", "r11", "n13", "r14", "n15", "r16", "n17", "r18", "n19", "r20", "f21", "r22", "f23", "r24"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v}.wav`)]));
const T = {};
const ALIAS = {};
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function silencios(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.08 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
// el final del silencio interno n.º i (donde arranca la frase siguiente)
const corte = (k, i = 0) => { const L = silencios(k); return L.length > i ? r2(L[i][1] - 0.02) : r2(LEN[k] * 0.45); };
const CORTE = { n1: corte("n1", 1), f4: corte("f4"), r5: corte("r5"), n10: corte("n10"), n13: corte("n13"), f21: corte("f21"), r20: corte("r20"), r22: corte("r22") };
// ---- parte 1 · lunes, 9:00 ----
// P1 · cuadro 0: pantalla partida (el monitor con "ERROR 7" / Rubén y Nico) 01 · 02 · 03
T.n1 = 0.0; T.rubro = 1.35; T.r2 = r2(fin("n1") + 0.12); T.n3 = r2(fin("r2") + 0.14);
// P2 · suena el tono; arriba entra Rafa · 04 · pausa 0,4 · 05 (P2b) · 06 · P2i la celda amarilla · P2c 07 · P2r la pausa (≥ 0,8, sin música), 08 · 09
T.p2 = r2(fin("n3") + 0.18); T.tono = r2(T.p2 - 0.12); T.f4 = r2(T.p2 + 0.5); T.rotRafa = r2(fin("f4") + 0.04); T.r5 = r2(fin("f4") + 0.4); T.f6 = r2(fin("r5") + 0.16);
T.p2i = r2(T.f6 + 0.62); T.p2c = r2(T.p2i + 0.95); T.r7 = r2(T.p2c + 0.3); T.p2r = r2(fin("r7") + 0.1); T.f8 = r2(fin("r7") + 0.86); T.f9 = r2(fin("f8") + 0.36);
// P3 · 16:20: el depósito · P3s partida: se reinicia, "ERROR 8" · P3r "Avanzamos."
T.p3 = r2(fin("f9") + 0.16); T.rot1 = r2(T.p3 + 0.08); T.rot2 = r2(T.p3 + 1.12); T.p3s = r2(T.p3 + 2.45); T.n10 = r2(T.p3s + 0.12); T.abre = r2(T.p3s + 0.42); T.vuelve = r2(T.n10 + CORTE.n10 - 0.24);
T.p3r = r2(Math.max(fin("n10") + 0.12, T.vuelve + 0.82)); T.r11 = r2(T.p3r + 1.12); T.stinger = r2(fin("r11") + 0.02);
const P1 = r2(fin("r11") + 0.5);
const NAR0 = 0.04;
const MAS_NAR = 0.98;   // arranque de "más tarde" en nar.wav (medido en la envolvente)
const P2 = r2(P1 + NAR0 + LEN.nar + 0.12);
// ---- parte 2 · el mismo lunes, 9:00, con el sistema ----
// Q1 · el encuadre del cuadro 0: 13 · 14 · 15 · Q1i la factura: el cursor duda y toca · Q1r "No explotó."
T.q1 = P2; T.n13 = r2(P2 + 0.14); T.r14 = r2(fin("n13") + 0.2); T.n15 = r2(fin("r14") + 0.12); T.q1i = r2(fin("n15") + 0.08); T.clic = r2(T.q1i + 1.42); T.q1r = r2(T.q1i + 2.25); T.r16 = r2(T.q1r + 0.72);
// Q2 · el panel: tres personas a la vez, el contador 0 → 26
T.q2 = r2(fin("r16") + 0.16); T.reng = [-0.12, 0.42, 0.9].map((d) => r2(T.q2 + d)); T.n26 = r2(T.q2 + 1.5); T.rotTodos = r2(T.q2 + 0.5);
// Q3 · 17 · Q3i la regla del flete con 18 encima · Q3b 19 · pausa 0,4 (Rubén mira el calendario) · Q3c el calendario · Q3r "Uh. Rafa."
T.q3 = r2(T.q2 + 2.75); T.n17 = r2(T.q3 + 0.1); T.q3i = r2(fin("n17") + 0.06); T.r18 = r2(T.q3i + 0.42); T.rotRegla = r2(T.q3i + 0.3); T.tilde = r2(T.q3i + 1.2); T.q3b = r2(T.q3i + 2.62); T.n19 = r2(T.q3b + 0.04); T.q3c = r2(fin("n19") + 0.42); T.q3r = r2(T.q3c + 0.8); T.r20 = r2(T.q3r + 0.05);
// Q4 · la partida de P2: 21 · 22 · Q4p la pausa (≥ 0,9, sin música), 23 · Q4c se miran
T.q4 = r2(fin("r20") + 0.1); T.tono2 = r2(T.q4 - 0.05); T.f21 = r2(T.q4 + 0.42); T.r22 = r2(fin("f21") + 0.2); T.q4p = r2(fin("r22") + 0.08); T.f23 = r2(fin("r22") + 1.02); T.q4c = r2(fin("f23") + 0.2);
// C · Rubén a cámara
T.c = r2(T.q4c + 0.62); T.r24 = r2(T.c + 0.02); T.palabra = r2(T.r24 + 0.05);
const DUR = Math.ceil((Math.ceil((T.r24 + LEN.r24 + 0.06) * 30) / 30) * 1e4) / 1e4;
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
for (const [a, b] of Object.entries(ALIAS)) ENV[a] = ENV[b];
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify({ ...LEN, ...Object.fromEntries(Object.entries(ALIAS).map(([a, b]) => [a, LEN[b]])) })};\nexport const CORTE = ${JSON.stringify(CORTE)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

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

const CHIP = `
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); white-space: nowrap; }`;


// P1 · el rubro: "DISTRIBUIDORAS" enorme sobre la costura de la pantalla partida, entero desde el cuadro 0
{
  const id = "s00-rubro", ini = 0, dur = T.rubro;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: -10px; right: -10px; top: 868px; height: 184px; background: ${G}; border-top: 9px solid ${NAVY}; border-bottom: 9px solid ${NAVY}; box-shadow: 0 14px 0 rgba(3,6,12,0.45); text-align: center; }
    P .tx { font: 900 134px/166px "Lexend", sans-serif; letter-spacing: -0.07em; margin: 0 -200px; color: ${NAVY}; white-space: nowrap; }`,
    html: `      <div class="caja" data-layout-allow-overflow><div class="tx" data-layout-allow-overflow><span style="display:inline-block;transform:translateX(-6px) scaleX(0.82)">DISTRIBUIDORAS</span></div></div>`,
    js: `      tl.fromTo(q(".tx"), { scale: 1 }, { scale: 1.02, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.3);
      tl.to(q(".caja"), { scaleY: 0, duration: 0.12, ease: "power2.in" }, ${r2(dur - 0.13)});`,
  });
}
// los chips de la hora
const CHIPS = [
  ["s01-chip", 0, T.p2, "Lunes, 9:00.", null, 290, 46],
  ["s02-chip", T.p2, T.p2i, "Berlín, 13:00.", null, 290, 46],
  ["s03-chip", T.p3, T.p3s, "16:20.", null, 290],
  ["s14-chip", T.q2, T.q3, "11:30.", null, 288],
  ["s13-chip", T.q1, T.q1i, "Lunes, 9:00.", null, 290, 46],
];
for (const [id, ini0, fin0, txt, dia, top, px = 62] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; font-size: ${px}px; ${px < 60 ? "left: 18px; padding: 10px 16px 13px; border-width: 5px;" : ""} }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}
// el cartel "Un sistema más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No dice
// "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const MAS = r2(Math.min(NAR0 + MAS_NAR - 0.16, 1.4));
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 700px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 146px/1.12 "Lexend", sans-serif; letter-spacing: -0.01em; white-space: nowrap; }
    P .linea.b { margin-top: 10px; } P .linea.c { margin-top: 26px; }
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
        ${lin("a", ["Un", "sistema"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.025 : ${MAS} + (i - nA) * 0.018;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.26, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.07, ease: "power2.in" }, ${r2(dur - 0.17)});   // se va con el iris (ronda 1: el iris arranca a P2 − 0,16)`,
  });
}
// C · "Comentá RAFA" + "y te mando cómo funciona para tu distribuidora", debajo de la cara de Rubén
{
  const id = "s10-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 978px; padding: 8px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 84px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 200px/1.08 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 40px; margin-top: 2px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>RAFA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu distribuidora</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.5);`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1512px; padding: 12px 18px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 54px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 8px; font: 800 74px/1.05 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Un sistema que entienden todos</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /calle|pajaro|omnibus|cafeteria|chisporroteo|motor-bajo|olas|viento|murmullo|zumbido|bsb-camion/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const tel = { tel: true };   // la voz del otro lado del teléfono (cuando no se lo ve)
const vibra = (t, techo = -40, dur = 0.6) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.12 });
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -40) => s("sfx/click-soft.mp3", t, 0, { techo });
let nWh = 0; const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo, vel: [1.0, 0.86, 1.18, 0.93, 1.1][nWh++ % 5] });
const pasos = (a, b, techo = -46, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 2200 });
const oficina = (a, b, techo = -48) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 900 });
const deposito = (a, b, techo = -47) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 3.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 700 });
const viento = (a, b, techo = -46) => s("sfx/bsb-viento.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.3, fin: 0.25, techo, lp: 1500 });
const rueda = (a, b, techo = -50) => s("sfx/bsb-rueditas.wav", a, 0, { desde: 0.5, dur: r2(b - a), fi: 0.15, fin: 0.12, techo, lp: 800, vel: 0.8 });
const golpecito = (t, techo = -45, extra = 0) => s("sfx/k-book_place_1.wav", t, 0, { techo, vel: 1.3, extra });   // extra: dB sobre el techo general (-38)
const tic = (t, techo = -45) => s("sfx/k-tick-1.wav", t, 0, { techo });
const deposito2 = (a, b, techo = -50) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 9.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 500 });   // la nave de noche
const lapicera = (t, d = 0.32, techo = -44) => s("sfx/bsb-fibron.wav", t, 0, { desde: 0.9, dur: d, fi: 0.02, fin: 0.06, techo, hp: 900, vel: 1.25 });
const papel = (t, techo = -45, d = 0.35) => s("sfx/papel.wav", t, 0, { techo, dur: d, fin: 0.08 });
const murmullo = (a, b, techo = -47) => s("sfx/bsb-murmullo.wav", a, 0, { loop: true, desde: 1.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 2500 });
const spiedo = (a, b, techo = -49) => s("sfx/chisporroteo.wav", a, 0, { loop: true, desde: 0.5, dur: r2(b - a), fi: 0.06, fin: 0.08, techo });
const cajaG = (t, techo = -40, vel = 1) => s("sfx/bsb-caja.wav", t, 0, { techo, vel });
const tela = (t, techo = -47, vel = 1.1) => s("sfx/k-cloth_1.wav", t, 0, { techo, vel });
const caida = (t, vel, techo = -41) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo, vel });
const ambR = (a, b, techo = -46) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 4.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 1800 });   // la casa de Rafa: la calle por la ventana
const zumb = (a, b, techo = -50) => s("sfx/zumbido-largo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.06, fin: 0.08, techo });
const tono = (t, dur = 0.55) => s("sfx/k-tono.wav", t, 0, { techo: -37, dur, fin: 0.1, extra: 2 });
// ---- parte 1 ----
// la música se corta SECA en la pausa antes de "No me acuerdo."; vuelve con el depósito
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(fin("r7") + 0.05), fin: 0.02, techo: -40 });
s("bgm/pizzicato-lleno.wav", T.p3, 0, { desde: 6.0, dur: r2(fin("n10") - T.p3 + 0.1), fi: 0.05, fin: 0.12, techo: -40 });
zumb(0, T.p2r); oficina(0, T.p2r, -48);
s("sfx/glitch-1.mp3", 0.0, 0, { techo: -39, dur: 0.4, fin: 0.1 }); voz("n1", T.n1, 0); voz("r2", T.r2, 0); voz("n3", T.n3, -0.5);
tono(T.tono, 0.6); whoosh(T.p2 - 0.04, -44); pop(T.p2 + 0.1, -44);
voz("f4", T.f4, -0.5, tel); pop(T.rotRafa, -43); voz("r5", T.r5, 0); voz("f6", T.f6, 1.5, tel);
whoosh(T.p2i - 0.03, -46); s("sfx/ping.mp3", T.p2i + 0.1, 0, { techo: -41, vel: 0.8 }); whoosh(T.p2c - 0.03, -48); tela(T.p2c + 0.04, -45); voz("r7", T.r7, 0);
ambR(T.p2r, T.p3, -46); voz("f8", T.f8, 1.5, tel); whoosh(T.f9 - 0.1, -50); voz("f9", T.f9, 1.5, tel);
// P3
s("sfx/whoosh.mp3", T.p3 - 0.05, 0, { techo: -40 }); deposito(T.p3, T.p3s, -45); s("sfx/k-tick-1.wav", T.p3 + 0.03, 0, { techo: -44, vel: 0.9 }); caida(T.rot1, 0.85, -40); caida(T.rot2, 0.72, -39);
whoosh(T.p3s - 0.03, -47); zumb(T.p3s, P1); oficina(T.p3s, P1, -48); toque(T.abre, -40); voz("n10", T.n10, 0.5); s("sfx/glitch-1.mp3", T.vuelve - 0.03, 0, { techo: -38, dur: 0.45, fin: 0.1 });
whoosh(T.p3r - 0.03, -50); s("sfx/sorbo.wav", T.p3r + 0.3, 0, { techo: -40, dur: 0.5, fin: 0.1 }); voz("r11", T.r11, 1); s("sfx/stinger.wav", T.stinger, 0, { techo: -33, dur: 0.75, fin: 0.25, extra: 3 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39, vel: 0.8 });
s("voice/nar.wav", P1 + NAR0, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + NAR0 - 0.3), r2(P1 + NAR0 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.4, MAS_NAR + NAR0, MAS_NAR + NAR0 + 0.25]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.28, 0, { techo: -38, vel: 1.15 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(fin("n19") - P2 + 0.1), fi: 0.4, fin: 0.05, techo: -38.5 });
s("bgm/pizzicato-lleno.wav", T.q3c + 0.05, 0, { loop: true, desde: 12.0, dur: r2(fin("r22") - T.q3c), fi: 0.2, fin: 0.02, techo: -38.5 });
s("bgm/pizzicato-lleno.wav", fin("f23") + 0.12, 0, { desde: 8.0, dur: r2(DUR - fin("f23") - 0.12), fi: 0.05, fin: 0.6, techo: -38 });
oficina(P2, T.q4, -48); voz("n13", T.n13, 0); s("sfx/bsb-rueditas.wav", T.r14 - 0.12, 0, { desde: 0.5, dur: 0.5, fi: 0.06, fin: 0.15, techo: -42, vel: 0.9 }); voz("r14", T.r14, 1); voz("n15", T.n15, 2);
whoosh(T.q1i - 0.03, -46); toque(T.clic, -37); ding(T.clic + 0.12, -38); whoosh(T.q1r - 0.03, -49); voz("r16", T.r16, 0.5);
whoosh(T.q2 - 0.03, -45); for (const t of T.reng) pop(t + 0.02, -41); for (let k = 0; k < 9; k++) tic(T.q2 + 0.16 + k * 0.15, -44); s("sfx/notification.mp3", T.n26, 0, { techo: -38, dur: 0.4, fin: 0.12 }); ding(T.n26 + 0.12, -40);
whoosh(T.q3 - 0.03, -48); voz("n17", T.n17, 2.2); whoosh(T.q3i - 0.03, -47); pop(T.q3i + 0.16, -41); voz("r18", T.r18, 0.5); pop(T.rotRegla + 0.02, -43); ding(T.tilde, -40);
whoosh(T.q3b - 0.03, -49); voz("n19", T.n19, 0); s("sfx/k-page-turn.wav", T.q3c - 0.04, 0, { techo: -39 }); whoosh(T.q3r - 0.03, -49); voz("r20", T.r20, 0);
tono(T.tono2, 0.45); whoosh(T.q4 - 0.03, -45); ambR(T.q4, T.q4c, -45); voz("f21", T.f21, 0, tel); voz("r22", T.r22, 0.5); whoosh(T.q4p - 0.03, -52); voz("f23", T.f23, 2, tel);
whoosh(T.q4c - 0.03, -48); oficina(T.q4c, DUR, -48); s("sfx/ding.mp3", T.q4c + 0.12, 0, { techo: -42, vel: 0.8 });
// C
whoosh(T.c - 0.03, -47); voz("r24", T.r24, 0); pop(T.palabra + 0.02, -42); pop(T.cierre + 0.05, -44);
for (const t of [0, T.q1, T.q2]) s("sfx/k-tick-1.wav", t + 0.02, 0, { techo: -46, vel: 0.9 });   // los chips
// pop suave en la entrada de cada burbuja
for (const t of [T.r2, T.n3, T.f4, T.r5, T.f6, T.r7, T.f8, T.f9, T.n10, T.r11, T.n13, T.r14, T.n15, T.r16, T.n17, T.r18, T.n19, T.r20, T.f21, T.r22, T.f23]) pop(t - 0.04, -47);
// la cama se agacha bajo la voz
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + (x[3].dur ?? 99) + 0.5).map(([a, b]) => [a, b, 0.12])]; }   // (r1) la cama ~+2,5 dB bajo la voz (antes 0,35)
// los tramos SIN voz: la cama más abajo (k = HUECO_K) para que los efectos manden y los huecos queden ≤ -31 LUFS
const HUECO_K = Number(process.env.HUECO_K ?? 0.6);
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.45, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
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
// (r1) CAMA: la música, el patio y el ventilador suben CAMA dB sobre su techo (se oyen bajo la voz); los huecos sin voz se
// verifican con medir-sfx.py (≤ -31)
const CAMA = Number(process.env.CAMA ?? 11);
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
    if (o.aud) c += ",highpass=f=220,lowpass=f=5200,equalizer=f=1800:t=q:w=1:g=2";
    if (o.tel) c += ",highpass=f=350,highpass=f=350,lowpass=f=3200,lowpass=f=3200,equalizer=f=1700:t=q:w=1:g=3,volume=1dB";
    if (o.lp) c += `,lowpass=f=${o.lp}`;
    if (o.hp) c += `,highpass=f=${o.hp}`;
    if (o.fin && o.dur) c += `,afade=t=out:st=${r2(o.dur - o.fin)}:d=${o.fin}`;
    if (o.fi) c += `,afade=t=in:st=0:d=${o.fi}`;
    if (o.voz) c += (o.suave ?? true) ? ",acompressor=threshold=-24dB:ratio=2:attack=8:release=150:makeup=2.5" : ",acompressor=threshold=-28dB:ratio=5:attack=3:release=100:makeup=4,alimiter=limit=0.34:attack=1.5:release=40:level=false";
    c += `,volume=${ganancia(x)}dB`;
    for (const [a0, b0, k, rr = 0.4] of o.duck || []) { if (!k) continue; const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1-${k}*clip((t-${a})/${rr},0,1)*clip((${b}-t)/${rr},0,1)':eval=frame`; }
    c += `,adelay=${Math.round(ini * 1000)}|${Math.round(ini * 1000)},apad=whole_dur=${dur}[a${i}]`;
    filtros.push(c);
  });
  filtros.push(`anullsrc=r=48000:cl=stereo,atrim=duration=${dur}[z]`);   // (r1) ancla: amix sin entrada en t = 0 daba silencio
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
    if (process.env.STEMS) { mezcla(S.filter((x) => !x[3].voz && esCama(x[0])), "assets/audio/stem-cama.wav", DUR); mezcla(S.filter((x) => !x[3].voz && !esCama(x[0])), "assets/audio/stem-sfx.wav", DUR); }
  }
  if (process.env.LISTA) { for (const x of S) if (x[1] > +process.env.LISTA - 1.5 && x[1] < +process.env.LISTA + 0.5) console.log(x[1], x[0], JSON.stringify(x[3]).slice(0, 90)); }
  const OBJ = Number(process.env.OBJ ?? -14);
  const medirI = (f) => Number([...execSync(`ffmpeg -hide_banner -i ${f} -af ebur128 -f null - 2>&1`).toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  let gan = r2(OBJ - medirI("assets/audio/mezcla-bus.wav"));
  let usada = gan;
  for (let k = 0; k < 3; k++) {
    usada = gan;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=0.6:attack=1:release=50:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
    const I = medirI("assets/audio/mezcla.wav");
    if (Math.abs(OBJ - I) <= 0.1) break;   // (r3) 0,1 LU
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
const ROT = r2(P1), IRIS = r2(P2 - 0.1);   // arranca cuando el texto del cartel ya se fue (P2 − 0,10)
const IRIS_C = "540px 480px";   // el iris abre sobre el monitor
fs.writeFileSync("index.html", `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
      @font-face { font-family: "Caveat"; font-weight: 400 700; font-display: block; src: url("assets/fonts/Caveat-var.woff2") format("woff2"); }
      @font-face { font-family: "Plex Mono"; font-weight: 600; font-display: block; src: url("assets/fonts/IBMPlexMono-600.woff2") format("woff2"); }
      #precarga3 { position: absolute; left: -9999px; font: 600 40px "Plex Mono"; }
      #precarga { position: absolute; left: -9999px; font: 800 40px "Lexend"; }
      #precarga2 { position: absolute; left: -9999px; font: 700 40px "Caveat"; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #16243d; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #16243d; }
      #fondo { position: absolute; inset: 0; background: #16243d; z-index: 0; }
      #capa3d { position: absolute; inset: 0; width: 1080px; height: 1920px; z-index: 2; transform-origin: 540px 960px; }
      #tres { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; display: block; }
      .scene { position: absolute; inset: 0; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
      <div id="precarga">Distribuidoras</div>
      <div id="precarga2">Rafa</div>
      <div id="precarga3">780.000</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(560px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.09, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(JSON.stringify(T)); console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · cartel ${r2(P2 - P1)} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 + cierre ${r2(DUR - P2)} s (${((100 * (DUR - P2)) / DUR).toFixed(1)} %)`);
console.log(JSON.stringify(LEN));
