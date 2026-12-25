// Genera todo tienda-cambio desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (TIENDAS ONLINE + "26 de diciembre, 10:00." del cuadro 0, los chips
//     de hora, el cartel "Una tienda online más tarde…", "Comentá CAMBIO" y la línea chica final); las burbujas de diálogo
//     y los rótulos son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Línea "ANTES QUE TODO" (rubro + dolor + solución + palabra), formato completo: parte 1 (0 a P1), el cartel (P1 a P2,
// HTML debajo del canvas) y la parte 2 (P2 a DUR, la solución funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla. VER=portada: el plano de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/lineas.tsv y partes/procesar.sh): g1 Graciela "Pao, vengo a cambiar esto." · pa1 Paola
// "¿Tenés el ticket?" · g2 "¿Qué ticket? Es un regalo." · pa2 "¿Y cuánto salió?" · g3 "Es un regalo. No se pregunta." ·
// mi1 Mica "¿Y esta dónde la anoto?" (se reusa en Q3) · pa3 "Después." · w1 Walter "Vengo a cambiar esto." · pa4 "Walter.
// Esto no es de acá." · w2 "¿Segura?" · pa5 "Tiene el precio en reales." · w3 "El Chuy me queda lejos." · nar "Una tienda
// online más tarde." · g4 "¡Mirá! Tenía ticket. Y sin precio." · pa6 "¿El código, Graciela?" · g5 "¿Ya está? ¿Y mi nuera
// se entera?" · pa7 "Es un regalo. No se pregunta." · pa8 "Ya se anotó sola." · pa9 "¿El código, Walter?" · w4 "Me voy al
// Chuy." · pa10 "Comentá CAMBIO y te mando cómo funciona para tu tienda."
const VOCES = ["g1", "pa1", "g2", "pa2", "g3", "mi1", "pa3", "pa4", "w2", "pa5", "w3", "g4", "pa6", "g5", "pa7", "pa8", "pa9", "w4", "pa10"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// (r1) huecos entre parlamentos de 0,28-0,40 s, variados; sin el "Vengo a cambiar esto." de Walter; "Es un regalo." sin
// "¿Qué ticket?"; el montaje sin el chat (planilla 0,9 s + reloj); el celular de Graciela con tiempo para leer
// ---- parte 1 · 26 de diciembre, 10:00: la fila de cambios ----
// P1 · cuadro 0, el general del local con la fila: "Pao, vengo a cambiar esto." · P1b Paola "¿Tenés el ticket?" · P1c
// Graciela "Es un regalo." · P1d Paola "¿Y cuánto salió?" · P1e Graciela "Es un regalo. No se pregunta."
T.g1 = 0.15;
T.p1b = r2(T.g1 + LEN.g1 + 0.14); T.pa1 = r2(T.p1b + 0.16);        // 0,30
T.p1c = r2(T.pa1 + LEN.pa1 + 0.12); T.g2 = r2(T.p1c + 0.16);       // 0,28
T.p1d = r2(T.g2 + LEN.g2 + 0.15); T.pa2 = r2(T.p1d + 0.18);        // 0,33
T.p1e = r2(T.pa2 + LEN.pa2 + 0.18); T.g3 = r2(T.p1e + 0.22);       // 0,40
// P2 · la búsqueda (mudo): la planilla de Mica (0,9 s) · el reloj 10:00 → 10:25 con la fila debajo
T.p2 = r2(T.g3 + LEN.g3 + 0.2); T.p2b = T.p2; T.p2c = r2(T.p2 + 0.9); T.salto = r2(T.p2c + 0.08);
// P3 · Mica con la freidora que volvió: "¿Y esta dónde la anoto?" · P3d la pila con la cinta DESPUÉS (y Paola: "Después.")
T.p3 = r2(T.p2c + 0.75); T.mi1 = r2(T.p3 + 0.1); T.p3d = r2(T.mi1 + LEN.mi1 + 0.14); T.pa3 = r2(T.p3d + 0.16);   // 0,30
// P4 · 11:40: Walter apoya su caja · P4b Paola "Walter. Esto no es de acá." · P4c Walter "¿Segura?" · P4i Paola da vuelta
// la caja: la etiqueta "R$ 189,90" · P4e Paola "Tiene el precio en reales." · P4f Walter "El Chuy me queda lejos." · P4g
// Mica con la frente en la planilla y la fila asomada
T.p4 = r2(T.p3d + 1.4); T.apoya = r2(T.p4 + 0.3);
T.p4b = r2(T.p4 + 0.5); T.pa4 = r2(T.p4b + 0.1);
T.p4c = r2(T.pa4 + LEN.pa4 + 0.14); T.w2 = r2(T.p4c + 0.2);       // 0,34
T.p4i = r2(T.w2 + LEN.w2 + 0.12); T.gira = r2(T.p4i - 0.16);   // (r2) el giro termina apenas entra el inserto
T.p4e = r2(T.p4i + 1.05); T.pa5 = r2(T.p4e + 0.16);
T.p4f = r2(T.pa5 + LEN.pa5 + 0.1); T.w3 = r2(T.p4f + 0.42);
T.p4g = r2(T.w3 + LEN.w3 + 0.06);
const P1 = r2(T.p4g + 0.5);                  // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + 2.42);                      // cartel
// ---- parte 2 · el mismo 26, con el ticket de cambio ----
// Q1 · el living: "¡Mirá! Tenía ticket. Y sin precio." · Q1t la tarjeta · Q1i el celular: lector (0,9 s), "Cambiá tu regalo"
// (1,1 s), "Otro color" (1,1 s: Azul + retiro), "Cambio confirmado ✓" (1,1 s)
T.q1 = P2; T.g4 = r2(P2 + 0.38); T.q1t = r2(P2 + 0.8); T.q1i = r2(T.q1t + 1.0);
T.q1b = r2(T.q1i + 0.9); T.toca1 = r2(T.q1b + 1.1); T.toca2 = r2(T.toca1 + 0.5); T.conf = r2(T.toca1 + 1.1);
// Q2 · 10:30, el encuadre del cuadro 0 sin fila: Graciela entra · "¿El código, Graciela?" · Q2i la tablet lee el código ·
// Q2c (plano de dos) Graciela "¿Ya está? ¿Y mi nuera se entera?" · Q2d Paola "Es un regalo. No se pregunta."
T.q2 = r2(T.conf + 1.1); T.q1v = T.q2; T.pa6 = r2(T.q2 + 0.14);
T.q2i = r2(T.pa6 + LEN.pa6 + 0.1); T.lee = r2(T.q2i + 0.18); T.g5 = r2(T.q2i + 0.72);
T.q2c = r2(T.q2i + 1.2);
T.q2d = r2(T.g5 + LEN.g5 + 0.3); T.pa7 = r2(T.q2d + 0.28);        // (r2) 0,58: la pausa del callback
// Q3 · el encuadre de P3: el MISMO "¿Y esta dónde la anoto?" · Q3i el panel "Cambios" (verde 4 → 5, azul 3 → 2) con "Ya se
// anotó sola." · Q3e la verde ya en su estante
T.q3 = r2(T.pa7 + LEN.pa7 + 0.2); T.mi1b = r2(T.q3 + 0.1);
T.q3i = r2(T.mi1b + LEN.mi1 + 0.12); T.pa8 = r2(T.q3i + 0.18); T.cuenta = r2(T.q3i + 0.5); T.q3e = r2(T.q3i + 1.6);   // 0,30
// Q4 · Walter y su caja: "¿El código, Walter?" · mira la caja, mira la tablet (en el plano de dos) · Q4c "Me voy al Chuy." ·
// Q4g se va
T.q4 = r2(T.q3e + 0.6); T.pa9 = r2(T.q4 + 0.3);
T.w4 = r2(T.pa9 + LEN.pa9 + 0.6); T.q4c = r2(T.w4 - 0.14);
T.q4g = r2(T.w4 + LEN.w4 + 0.08);
// QC · el cierre: Paola a cámara: "Comentá CAMBIO y te mando cómo funciona para tu tienda." (0,5 s de cola)
T.qc = r2(T.q4g + 0.55); T.pa10 = r2(T.qc + 0.04); T.palabra = r2(T.qc + 0.01);
const DUR = Math.ceil((Math.ceil((T.pa10 + LEN.pa10 + 0.27) * 30) / 30) * 1e4) / 1e4;   // (r2) cierre ≤ 3 s
T.cierre = r2(T.pa10 + 0.5);

// ---------- envolventes de las voces a 30 cuadros por segundo (para mover la boca y el led del altavoz) ----------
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

const CHIP = `
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); }`;

// P1 · el rubro: "TIENDAS ONLINE" enorme arriba (navy sobre crema, en el recuadro verde), entero desde el cuadro 0, y el
// chip "26 de diciembre, 10:00." debajo; se van con el primer corte
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1b + 0.02);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 30px; right: 30px; top: 110px; padding: 26px 0 28px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 110px/1.06 "Lexend", sans-serif; letter-spacing: -0.045em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 14px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 356px; font-size: 54px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>TIENDAS ONLINE</em></span></div></div>
      <div class="chip">26 de diciembre, 10:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to(q(".caja"), { y: -460, duration: 0.2, ease: "power2.in" }, ${r2(dur - 0.24)});
      tl.to(q(".chip"), { opacity: 0, duration: 0.16, ease: "power1.in" }, ${r2(dur - 0.24)});`,
  });
}
// los chips de hora
for (const [id, ini, fin, txt] of [["s01-chip", r2(T.p3d + 0.02), r2(T.p4b - 0.02), "11:40."], ["s02-chip", r2(P2 + 0.02), r2(T.q1t - 0.02), "26 de diciembre, 10:00."],
  ["s03-chip", r2(T.q2 + 0.02), r2(T.q2i - 0.02), "10:30."]]) {
  const dur = r2(fin - ini), queda = id === "s04-chip";
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.6, opacity: 0, transformOrigin: "0% 50%" }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.02);${queda ? "" : `
      tl.to(q(".chip"), { scale: 0.6, opacity: 0, duration: 0.14, ease: "power2.in" }, ${r2(dur - 0.16)});`}`,
  });
}

// el cartel "Una tienda online más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  const MAS = 1.0;    // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 120px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 132px; margin-top: 12px; }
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
        ${lin("a", ["Una", "tienda"])}
        ${lin("b", ["online"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.06, ease: "power2.in" }, ${r2(dur - 0.38)});   // se va antes del iris`,
  });
}

// QC · "Comentá CAMBIO" + "y te mando cómo funciona para tu tienda", debajo de la cara de Paola
const T_CAMBIO = 0.42;   // cuándo dice "CAMBIO" dentro de pa10
{
  const id = "s05-palabra", ini = T.palabra, dur = r2(DUR - T.palabra + 0.1);   // hasta el último cuadro
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1160px; padding: 14px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 86px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 140px/1.1 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 14px; font: 700 46px/1.2 "Lexend", sans-serif; color: ${NAVY}; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>CAMBIO</em></span></div><div class="c">y te mando cómo funciona<br>para tu tienda</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(T.pa10 - T.palabra + T_CAMBIO)});`,
  });
}
// la línea chica final (debajo de la tarjeta): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1566px; padding: 12px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 40px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 6px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Tu tienda online, con el ticket<br>de cambio en cada regalo</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 420, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto: cada SFX (y la música y el ambiente) queda como mucho en TECHO LUFS (sonoridad momentánea máxima del
// tramo que suena); las voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -31;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(Math.max(0, t)), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, pan = 0) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, pan }); VOZ.push([r2(t - 0.75), r2(t + LEN[f] + 0.95)]); };
const pasos = (a, b, n, techo = -46) => { for (let i = 0; i < n; i++) s(`sfx/paso-${i % 5}.wav`, a + ((b - a) * i) / n, 0, { techo, lp: 2500 }); };
const noti = (t, techo = -36) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const ding = (t, techo = -38) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -36) => s("sfx/click-soft.mp3", t, 0, { techo });
const audioEntra = (t) => { s("sfx/whoosh-short.mp3", t - 0.12, 0, { techo: -46 }); s("sfx/k-tick-2.wav", t - 0.04, 0, { techo: -42 }); };   // (r1) sin blip.mp3 (sin origen)
const wh = (t, techo = -46) => s("sfx/whoosh-short.mp3", t - 0.06, 0, { techo });
// ---- parte 1 ----
// ambiente: el local (zumbido de los tubos, la calle por la puerta abierta) y el living (la calle más baja). (r1) En la
// parte 1, con la fila, el murmullo de gente (bsb-murmullo, CC0): sube en el montaje y cuando la fila se asoma; la parte
// 2 (el local sin fila) no lo lleva
const amb = (a, b2) => { s("sfx/zumbido.wav", a, 0, { loop: true, dur: r2(b2 - a), fi: 0.05, fin: 0.15, techo: -52, lp: 900 }); s("sfx/calle.wav", a, 0, { loop: true, desde: 2, dur: r2(b2 - a), fi: 0.05, fin: 0.15, techo: -48, lp: 1400 }); };
const ambL = (a, b2) => s("sfx/calle.wav", a, 0, { loop: true, desde: 5, dur: r2(b2 - a), fi: 0.1, fin: 0.15, techo: -50, lp: 900 });
amb(0, P1 + 0.05);
s("sfx/bsb-murmullo.wav", 0, 0, { desde: 2, dur: r2(P1 + 0.05), fi: 0.05, fin: 0.12, techo: -35, murmullo: true, pico: -12, comp: true });
s("sfx/bsb-murmullo.wav", T.p2 - 0.1, 0, { desde: 12, dur: r2(T.p3 - T.p2 + 0.2), fi: 0.2, fin: 0.25, techo: -44, murmullo: true, pico: -12, comp: true });
s("sfx/bsb-murmullo.wav", T.p4g, 0, { desde: 20, dur: r2(P1 - T.p4g + 0.05), fi: 0.12, fin: 0.1, techo: -37, murmullo: true, pico: -12, comp: true });
// la música baja recién 0,3 s antes de "Tiene el precio en reales." (a la mitad) y se corta seca en el stinger
s("bgm/pizzicato.wav", 0.3, 0, { loop: true, dur: r2(T.p4g + 0.05 - 0.3), fi: 0.2, fin: 0.04, techo: -41, remate: true, pico: -12 });
// P1 · el título, la campanita de la puerta, la caja en el mostrador
pop(0.04, -42);   // (r2) sin campanita: en el cuadro 0 nadie entra por la puerta
s("sfx/k-book_place_1.wav", 0.02, 0, { techo: -42 });
voz("g1", T.g1);
wh(T.p1b); voz("pa1", T.pa1);
wh(T.p1c); voz("g2", T.g2);
wh(T.p1d); voz("pa2", T.pa2);
wh(T.p1e); voz("g3", T.g3);
// P2 · la planilla (la hoja, el dedo que baja), el reloj que salta, el rótulo rojo
wh(T.p2, -44); s("sfx/k-page-turn.wav", T.p2 + 0.03, 0, { techo: -40, dur: 0.45, fin: 0.1 }); for (let k = 0; k < 3; k++) tic(r2(T.p2 + 0.3 + k * 0.17), -46, k);
pop(T.p2 + 0.14, -42); s("sfx/glitch-1.mp3", T.p2 + 0.16, 0, { techo: -46, dur: 0.22, fin: 0.08 });
wh(T.p2c, -46); for (let k = 0; k < 5; k++) s("sfx/tic-real.mp3", r2(T.salto + k * 0.11), 0, { techo: -45, dur: 0.1, fin: 0.03 });
// P3 · la caja en los brazos de Mica; la pila, la cinta
wh(T.p3, -44); s("sfx/k-bolsa-0.wav", T.p3 + 0.03, 0, { techo: -42, dur: 0.4, fin: 0.1 });
voz("mi1", T.mi1);
wh(T.p3d, -46); s("sfx/madera-golpe.wav", T.p3d + 0.1, 0, { techo: -44 });
pop(T.p3d + 0.07, -44); s("sfx/glitch-1.mp3", T.p3d + 0.09, 0, { techo: -48, dur: 0.22, fin: 0.08 });
voz("pa3", T.pa3);
s("sfx/papel.wav", T.pa3 + LEN.pa3 + 0.08, 0, { techo: -42, dur: 0.4, fin: 0.1 });
// P4 · Walter: los pasos, la caja en el mostrador; Paola la da vuelta: la etiqueta; el silencio de los dos remates
wh(T.p4, -44); s("sfx/paso-1.wav", T.p4 + 0.04, 0, { techo: -42, lp: 2500 }); s("sfx/paso-2.wav", T.p4 + 0.2, 0, { techo: -42, lp: 2500 });
s("sfx/k-book_place_2.wav", T.apoya, 0, { techo: -38 });
wh(T.p4b); voz("pa4", T.pa4);
wh(T.p4c); voz("w2", T.w2);
s("sfx/whoosh-short.mp3", T.gira - 0.02, 0, { techo: -40 }); s("sfx/k-tick-1.wav", T.gira + 0.3, 0, { techo: -36 });
voz("pa5", T.pa5);
voz("w3", T.w3);
s("sfx/stinger.wav", T.p4g + 0.03, 0, { techo: -37, dur: 0.6, fin: 0.25 });
s("sfx/k-book_place_1.wav", T.p4g + 0.3, 0, { techo: -37 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("voice/narrador.wav", P1 - 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.04 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.25, 0.55, 1.0, 1.25]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 5.85, dur: r2(DUR - P2), fi: 0.6, fin: 0.25, techo: -37, pico: -12 });
ambL(P2, T.q2); amb(T.q2, DUR);
// Q1 · la tarjeta que sale de la caja; el lector agarra el QR; los toques; Cambio confirmado ✓
s("sfx/papel.wav", P2 + 0.06, 0, { techo: -44, dur: 0.4, fin: 0.1 });
voz("g4", T.g4);
wh(T.q1t, -48); pop(T.q1t + 0.05, -44);
wh(T.q1i, -48); s("sfx/k-tick-2.wav", T.q1i + 0.45, 0, { techo: -40 });
pop(T.q1b + 0.02, -46); toque(T.toca1 - 0.14, -44); toque(T.toca2 - 0.03, -44); toque(T.conf - 0.14, -44); s("sfx/ding.mp3", T.conf + 0.03, 0, { techo: -43 });
pop(T.toca2 + 0.1, -44);
// Q2 · 10:30: la puerta, los pasos de Graciela; la tablet lee el código
s("sfx/whoosh-short.mp3", T.q2 - 0.06, 0, { techo: -46 }); s("sfx/puerta-abre.wav", T.q2 - 0.02, 0, { techo: -40, dur: 0.7, fin: 0.2 }); s("sfx/campanita.wav", T.q2 + 0.05, 0, { techo: -46, dur: 0.9, fin: 0.4 });
for (let k = 0; k < 3; k++) s(`sfx/paso-${k % 2 ? 0 : 3}.wav`, r2(T.q2 + 0.1 + k * 0.24), 0, { techo: -42, lp: 2500 });
s("sfx/k-book_place_1.wav", T.q2 + 0.95, 0, { techo: -44 });
voz("pa6", T.pa6);
wh(T.q2i, -48); s("sfx/k-pep.wav", T.lee, 0, { techo: -38, vel: 1.15 }); s("sfx/ding.mp3", T.lee + 0.32, 0, { techo: -40 });
voz("g5", T.g5);
wh(T.q2c, -50); pop(T.q2c + 0.17, -46);
wh(T.q2d, -50); voz("pa7", T.pa7);
// Q3 · el mismo "¿Y esta dónde la anoto?"; los contadores del panel; la verde al estante
wh(T.q3, -46); s("sfx/k-bolsa-0.wav", T.q3 + 0.03, 0, { techo: -44, dur: 0.4, fin: 0.1 });
voz("mi1", T.mi1b);
wh(T.q3i, -48); voz("pa8", T.pa8);
tic(T.cuenta, -42, 0); tic(T.cuenta + 0.3, -42, 1); s("sfx/cero.mp3", T.cuenta + 0.6, 0, { techo: -42 });
wh(T.q3e, -48); s("sfx/k-book_place_2.wav", T.q3e + 0.26, 0, { techo: -39 });
// Q4 · Walter: los pasos, la caja; el lector sin código; se va
wh(T.q4, -46); s("sfx/paso-3.wav", T.q4 + 0.03, 0, { techo: -42, lp: 2500 }); s("sfx/paso-1.wav", T.q4 + 0.17, 0, { techo: -42, lp: 2500 });
s("sfx/k-book_place_2.wav", T.q4 + 0.26, 0, { techo: -40 });
voz("pa9", T.pa9);
wh(T.q4c, -50);
voz("w4", T.w4);
wh(T.q4g, -46); for (let k = 0; k < 3; k++) s(`sfx/paso-${k % 2 ? 2 : 4}.wav`, r2(T.q4g + 0.06 + k * 0.17), 0, { techo: -40, lp: 2500 });
s("sfx/puerta-abre.wav", T.q4g + 0.3, 0, { techo: -40, dur: 0.45, fin: 0.2 });
// QC · el cierre
wh(T.qc, -46);
voz("pa10", T.pa10);
pop(T.palabra + 0.02, -38); pop(T.pa10 + T_CAMBIO, -40);
pop(T.cierre + 0.05, -44);
// la cama +7 dB; los SFX de acción +3 dB y, en los tramos sin voz (el montaje, la pila, la etiqueta, el celular), +2 dB más
// (nunca sobre el techo)
for (const x of S) { const [f, t0, , o] = x; if (o.voz) continue; if (f.startsWith("bgm/")) { o.techo = Math.min(TECHO, (o.techo ?? TECHO) + 7); continue; }
  o.techo = Math.min(-31, (o.techo ?? TECHO) + 3);
  if (o.murmullo) continue;
  if (en(t0, T.gira - 0.1, T.p4e) || en(t0, T.q1i - 0.1, T.q2)) o.techo = Math.min(-31, (o.techo ?? TECHO) + 2); }
// la música: duck debajo de cada voz (~0,7) para que la voz quede ≥ 6 LU arriba
const REM = r2(T.pa5 - 0.3);
for (const x of S) if (x[0].startsWith("bgm/pizzicato") && !x[3].sinDuck) {
  const v = VOZ.filter(([a, b]) => b > x[1] && a < x[1] + x[3].dur).map(([a, b]) => [a, b, 0.5]);
  x[3].duck = x[3].remate ? [...v.filter(([a]) => a < REM - 0.5).map(([a, b, k]) => [a, Math.min(b, REM), k]), [REM, T.p4g + 0.3, 0.62]] : v;
}
function en(t, a, b) { return t >= a && t < b; }

// SFX: el archivo que no existe en assets falla acá, no en el render
for (const x of S) if (!fs.existsSync(`assets/${x[0]}`)) throw new Error(`falta assets/${x[0]}`);

for (const x of S) { const o = x[3]; if (o.fin && !o.dur) o.dur = r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 assets/${x[0]}`).toString()) / (o.vel ?? 1) - (o.desde ?? 0)); }
const filtroVel = (o) => (o.vel && o.vel !== 1 ? `asetrate=${Math.round(48000 * o.vel)},aresample=48000,` : "");
// (r2) la cama de murmullo comprimida (pareja): sube su sonoridad media sin pasar el techo momentáneo por efecto
const COMP = "acompressor=threshold=-34dB:ratio=8:attack=30:release=400:makeup=1";
const lufs = {};
function lufsTramo(f, o) {
  const k = `${f}@${o.desde ?? 0}@${o.dur ?? "todo"}@${o.lp ?? 0}@${o.hp ?? 0}@${o.vel ?? 1}`;
  if (lufs[k] === undefined) {
    const corte = o.desde || o.dur ? `atrim=start=${o.desde ?? 0}${o.dur ? `:duration=${o.dur}` : ""},` : "";
    const lp = (o.lp ? `lowpass=f=${o.lp},` : "") + (o.hp ? `highpass=f=${o.hp},` : "") + (o.comp ? `${COMP},` : "");
    const txt = execSync(`ffmpeg -hide_banner -nostats ${o.loop ? "-stream_loop 2 " : ""}-i assets/${f} -af "aresample=48000,${filtroVel(o)}${corte}${lp}aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128=peak=true" -f null - 2>&1`).toString();
    const ms = [...txt.matchAll(/M:\s*(-?[\d.]+)/g)].map((m) => Number(m[1])).filter((v) => v > -69);
    const pk = [...txt.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].at(-1);
    lufs[k] = { M: ms.length ? Math.max(...ms) : -30, pk: pk ? Number(pk[1]) : -20 };
  }
  return lufs[k];
}
const PICO = Number(process.env.PICO ?? -19);
// el bus suma +6 dB antes del limitador: el techo se cumple DESPUÉS del bus (por eso -6)
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, Math.min(o.techo ?? TECHO, TECHO) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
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
    if (o.pan) c += `,pan=stereo|c0=${r2(Math.min(1, 1 - o.pan))}*c0|c1=${r2(Math.min(1, 1 + o.pan))}*c1`;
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
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  // (r1) la ganancia a -14 LUFS va ANTES del limitador (techo -3,4 dBFS); después no se suma nada: sin clipping
  const OBJ = Number(process.env.OBJ ?? -14);
  const medirI = (f) => { const txt = execSync(`ffmpeg -hide_banner -i ${f} -af ebur128=peak=true -f null - 2>&1`).toString(); return { I: Number([...txt.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]), TP: Number([...txt.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].at(-1)[1]) }; };
  let G = r2(OBJ - medirI("assets/audio/mezcla-cruda.wav").I), fin = null;
  for (let k = 0; k < 3; k++) {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", `volume=${G}dB,alimiter=limit=0.675:attack=2:release=60:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
    fin = medirI("assets/audio/mezcla.wav"); if (Math.abs(fin.I - OBJ) < 0.2) break; G = r2(G + OBJ - fin.I);
  }
  fs.writeFileSync("assets/audio/ganancia.txt", String(G));
  console.log(`mezcla: ${fin.I} LUFS, pico ${fin.TP} dBTP, ganancia ${G} dB antes del limitador`);
  fs.unlinkSync("assets/audio/mezcla-cruda.wav");
}
// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 10 + i, 1)).join("\n"); // el cartel va siempre
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 1000px";   // el iris se abre desde el centro (el celular de Graciela)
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
      <div id="precarga">Tiendas online</div><div id="precarga2">CAMBIOS DESPUÉS</div><div id="precarga3" style="position:absolute;left:-9999px;font:800 40px \"JetBrains Mono\", monospace">R$ 189,90</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde la caja verde del mostrador
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.qc} (${r2(DUR - T.qc)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
if (process.env.DBG) { const tt = Number(process.env.DBG); for (const x of S) { const [f, t0, , o] = x; const d = o.dur ?? 3; if (t0 <= tt + 0.5 && t0 + d >= tt) console.log("DBG", f, t0, d, o.techo, o.voz ? "voz" : ""); } }
