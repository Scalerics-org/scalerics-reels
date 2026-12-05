// Genera todo parrilla-fin-de-ano desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (PARRILLAS del cuadro 0, los chips de día y hora, el cartel "Una
//     reserva con seña más tarde…", la tarjeta "Comentá GRUPOS" y la línea chica final); las burbujas de diálogo, los
//     rótulos y los insertos de las pantallas son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Forma de reels/parrilla-comanda. Parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo del canvas) y la parte 2 (P2 a DUR,
// la solución funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla. VER="cam:px,py,pz,mx,my,mz,fov": fija la cámara (depuración).
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): v01a Leandro "Raúl, la cena de fin de año. Somos treinta." (P1 y Q1) ·
// v01b "Después te confirmo." (P1 y Q1) · v02 Raúl "¿Y la seña?" · v04 Fabián "¿Cuántos son?" (P3 y Q2) · v05 "Entre
// veintiocho y vegetarianos." · v06 "Raúl, somos muchos. ¿Hacés precio?" · v07 "Muchos eran el lunes." · v08 "¡El año que
// viene, cuarenta! Después te confirmo." (P5 y Q5) (Q5) · nar "Una reserva con seña más tarde." · v11 "Te
// mando el link." · v12 "Confirma cada uno." · v13 "Dieciocho. Tres vegetarianos." · v14 "¡Raúl! ¡Somos dieciocho!" · v15
// "Ya sé." · v16 "Ya te llegó el link." · v17 "Comentá GRUPOS y te mando cómo funciona para tu parrilla."
const VOCES = ["v01a", "v01b", "v02", "v04", "v05", "v06", "v07", "v08", "v11", "v12", "v13", "v14", "v15", "v16", "v17"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PALN = JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8"));
const PAL17 = JSON.parse(fs.readFileSync("assets/voice/palabras-v17.json", "utf8"));
const T = {};
// ---- parte 1 ----
// P1 · cuadro 0, lunes 11:00: Leandro en el mostrador; Raúl detrás con la tiza. "Raúl, la cena…" / "Después te
// confirmo." · P1b primer plano de Raúl: "¿Y la seña?" · P1d la pizarra: Raúl escribe "SÁB 19 / FIN DE AÑO / 30" (sin
// contestarle nada: el rótulo "Seña: no")
T.v01a = 0.12; T.v01b = r2(T.v01a + LEN.v01a + 0.06);
T.p1b = r2(T.v01b + LEN.v01b + 0.05); T.v02 = r2(T.p1b + 0.12);
T.p1d = r2(T.v02 + LEN.v02 + 0.1); T.escribe = [r2(T.p1d + 0.06), r2(T.p1d + 0.85)]; T.rotSena = r2(T.p1d + 0.25);
// P2 · el mostrador desde arriba: el chat del celular de Raúl (dice que no a dos grupos) y cae el cajón con el asado
T.p2 = r2(T.p1d + 1.45);
T.chat = [0.08, 0.36, 0.64, 0.9].map((d) => r2(T.p2 + d)); T.rotNo = r2(T.p2 + 0.95);
T.cae = r2(T.p2 + 1.0); T.aterriza = r2(T.cae + 0.3); T.rotKg = r2(T.aterriza + 0.05);
// P3 · jueves, la pizarra con el celular apoyado: las burbujas de Leandro; Fabián borra el 30; "¿Cuántos son?" · P3b
// Raúl: "Entre veintiocho y vegetarianos."
T.p3 = r2(T.rotKg + 0.85); T.burb = [0.1, 0.42, 0.74].map((d) => r2(T.p3 + d));
T.borra = [r2(T.p3 + 0.55), r2(T.p3 + 1.05)]; T.v04 = r2(T.p3 + 1.1);
T.p3b = r2(T.v04 + LEN.v04 + 0.08); T.v05 = r2(T.p3b + 0.12);
// P4 · sábado 21:30, la mesa larga desde la cabecera vacía: la campanita, Leandro entra y los suyos se sientan de a uno
// (el contador se frena en 18); el rótulo "30 cubiertos · 18 personas" · P4b Leandro y Raúl: "¿Hacés precio?" · P4c por
// encima del hombro de Leandro: las 12 sillas vacías (la pausa) · P4d "Muchos eran el lunes." y, después, los rótulos rojos
T.p4 = r2(T.v05 + LEN.v05 + 0.22); T.campana = r2(T.p4 + 0.05);
T.cuenta = [r2(T.p4 + 0.25), r2(T.p4 + 0.25 + 17 * 0.065)]; T.rot30 = r2(T.cuenta[1] + 0.02);   // (r3) el rótulo entra con el contador ya en 18
T.p4b = r2(T.rot30 + 0.9); T.v06 = r2(T.p4b + 0.12);
T.p4c = r2(T.v06 + LEN.v06 + 0.08); T.p4d = r2(T.p4c + 0.75); T.v07 = r2(T.p4d + 0.12);
T.rotV1 = r2(T.v07 + LEN.v07 + 0.12); T.rotV2 = r2(T.rotV1 + 0.4);
const P1 = r2(T.rotV2 + 1.0);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.25, LEN.nar + 0.04));
T.mas = r2(PALN[4].start);   // "más" en el audio del cartel
// ---- parte 2 ----
// Q1 · lunes 11:00 otra vez, el encuadre del cuadro 0: el mismo audio de Leandro; Raúl con el celular · Q1i el celular de
// Leandro: "Te mando el link.", el link, "Pagar seña", "Seña paga ✓", "Después te confirmo." · Q1c Raúl: "Confirma cada
// uno."
T.q1 = P2; T.v01a_b = r2(P2 + 0.3); T.q1i = r2(T.v01a_b + 1.2);   // (r1) al celular a mitad de "Somos treinta."
T.v11 = r2(T.v01a_b + LEN.v01a + 0.25); T.link = r2(T.v11 + 0.55); T.toque = r2(T.link + 0.75); T.pagada = r2(T.toque + 0.2); T.rotQ1 = r2(T.q1i + 0.75);   // (r2) el link llega con la voz de Raúl
T.v01b_b = r2(T.pagada + 0.12); T.q1c = r2(T.v01b_b + LEN.v01b + 0.08); T.v12 = r2(T.q1c + 0.12);
// Q2 · la tablet de Raúl: caen las confirmaciones con el plato de cada uno · Q2b jueves, la pizarra: "¿Cuántos son?" /
// "Dieciocho. Tres vegetarianos." y Fabián escribe "18 · 3 VEG."
T.q2 = r2(T.v12 + LEN.v12 + 0.15); T.confirma = [0.12, 0.28, 0.44, 0.6, 0.76].map((d) => r2(T.q2 + d)); T.rotQ2 = r2(T.q2 + 0.2);
T.q2b = r2(T.q2 + 1.45); T.v13 = r2(T.q2b + 0.15);   // (r1) sin repetir "¿Cuántos son?"
T.escribeVeg = [r2(T.q2b + 0.1), r2(T.v13 + LEN.v13 + 0.15)];
// Q3 · viernes 12:00, la tablet: "Grupos de diciembre", el aviso del número final, la cocina, los 12 lugares libres que
// se venden a dos grupos con seña
T.q3 = r2(T.escribeVeg[1] + 0.3); T.rotQ3 = r2(T.q3 + 0.1); T.aviso = r2(T.q3 + 0.08); T.cocina = r2(T.q3 + 0.5); T.libres = r2(T.q3 + 0.95); T.g8 = r2(T.q3 + 1.3); T.g4 = r2(T.q3 + 1.6); T.vendidos = r2(T.q3 + 1.95);
// Q4 · sábado 21:30, el encuadre de P4: la mesa de 18 justa, la de 8 y la de 4 llenas; "¡Raúl! ¡Somos dieciocho!" · Q4b
// Raúl con la pinza: "Ya sé." y el rótulo
T.q4 = r2(T.q3 + 2.65); T.rotQ4a = r2(T.q4 + 0.2); T.v14 = r2(T.q4 + 0.25);
T.q4b = r2(T.v14 + LEN.v14 + 0.05); T.v15 = r2(T.q4b + 0.3); T.rotQ4b = r2(T.q4b + 0.1);
// Q5 · sábado 0:40, la puerta: el mismo audio · Q5b Raúl toca el celular: "Ya te llegó el link." · Q5c a Leandro le vibra
// el celular; Fabián se ríe en la pizarra
T.q5 = r2(T.v15 + LEN.v15 + 0.55); T.v08_b = r2(T.q5 + 0.12);
T.q5b = r2(T.v08_b + LEN.v08 + 0.05); T.toqueR = r2(T.q5b + 0.1); T.v16 = r2(T.q5b + 0.3);
T.q5c = r2(T.v16 + LEN.v16 + 0.05); T.vibra = r2(T.q5c + 0.05); T.msg = r2(T.q5c + 0.2);
// C · Raúl a cámara: "Comentá GRUPOS…" · la tarjeta entra con la palabra
T.c = r2(T.q5c + 1.2); T.v17 = r2(T.c + 0.1); T.palabra = r2(T.v17 + PAL17[1].start - 0.02);
const DUR = Math.ceil((Math.ceil((T.v17 + LEN.v17 + 0.12) * 30) / 30) * 1e4) / 1e4;   // múltiplo de un cuadro
T.cierre = r2(DUR - 1.35);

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
const CHIP = `
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); white-space: nowrap; }`;

// P1 · el rubro: "PARRILLAS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Lunes 7, 11:00." debajo; se van con el corte al celular
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1b);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 70px; padding: 22px 4px 28px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -8px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 312px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>PARRILLAS</em></span></div></div>
      <div class="chip">Lunes 7, 11:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de día y hora (arriba a la izquierda): la noche avanza
const CHIPS = [
  ["s01-chip", T.p1b, T.p2, "Lunes 7, 11:00."],
  ["s02-chip", T.p3, T.p4, "Jueves 17."],
  ["s03-chip", T.p4, P1, "Sábado 19, 21:30."],
  ["s11-chip", r2(T.q1 - 0.3), T.q2, "Lunes 7, 11:00."],
  ["s16-chip", T.q2, T.q2b, "Miércoles 16."],
  ["s12-chip", T.q2b, T.q3, "Jueves 17."],
  ["s13-chip", T.q3, T.q4, "Viernes 18, 12:00."],
  ["s14-chip", T.q4, T.q5, "Sábado 19, 21:30."],
  ["s15-chip", T.q5, T.c, "Sábado, 23:50."],
];
for (const [id, ini0, fin, txt] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 70px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.set(q(".chip"), { opacity: 1 }, 0);`,
  });
}

// el cartel "Una reserva con seña más tarde…" (time card de dibujito, de marca, hecho de cero; el de corralon-portland). Va
// DEBAJO del canvas. No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 700px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 128px; }
    P .linea.c { font-size: 134px; margin-top: 26px; }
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
        ${lin("a", ["Una", "reserva"])}
        ${lin("b", ["con", "seña"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : ${r2(T.mas + 0.02)} + (i - nAB) * 0.03;   // "más tarde…" entra cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.36)});   // se va antes del iris`,
  });
}

// C · la tarjeta de cierre abajo de la cara de Raúl: "Comentá" / GRUPOS (recuadro verde) / "y te mando cómo funciona para
// tu parrilla"; entra en la palabra "GRUPOS" y queda hasta el final
{
  const id = "s05-palabra", ini = T.palabra, dur = r2(DUR - T.palabra);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1060px; padding: 22px 10px 30px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 100%; }
    P .a { font: 800 88px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.08 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 14px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 18px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; letter-spacing: -0.01em; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>GRUPOS</em></span></div><div class="c">y te mando cómo funciona<br>para tu parrilla</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 80 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.08, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.4);`,
  });
}
// la línea chica final (abajo de la tarjeta, nunca sobre la cara): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1596px; padding: 20px 26px 26px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 10px; font: 800 70px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Reservas de grupo con seña y</div><div class="a">confirmación de cada invitado</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 420 }, { y: 0, duration: 0.28, ease: "back.out(1.4)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: true }, 0.25);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto: cada SFX (y la música y el ambiente) queda como mucho en TECHO LUFS (sonoridad momentánea máxima del
// tramo que suena); las voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -43.5;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.6), r2(t + LEN[f] + 0.4)]); };
const noti = (t, techo = -36) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const vibra = (t, techo = -38) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.45, fin: 0.1 });
const ding = (t, techo = -38) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -36) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const campana = (t, techo = -35) => { s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 }); s("sfx/puerta-abre.wav", t - 0.05, 0, { techo: -49, dur: 0.6, fin: 0.2 }); };
const pinza = (t, techo = -38) => s("sfx/k-metal-click.wav", t, 0, { techo });
const tela = (t, techo = -40, k = 1) => s(`sfx/k-cloth_${k}.wav`, t, 0, { techo, dur: 0.35, fin: 0.1 });
const birome = (a, b, techo = -36) => s("sfx/birome.wav", a, 0, { techo, dur: r2(b - a), fin: 0.08 });
const cubiertos = (t, d = 0.6, techo = -36) => s("sfx/cubiertos.wav", t, 0, { techo, dur: d, fin: 0.12 });
const tenedor = (t, techo = -36) => s("sfx/tenedor.wav", t, 0, { techo, dur: 0.45, fin: 0.1 });
const amb = (f, a, b, techo, o = {}) => s(f, a, 0, { loop: true, dur: r2(b - a), fi: o.fi ?? 0.15, fin: o.fin ?? 0.3, techo, ...o });
const tiza = (a, b, techo = -40) => s("sfx/tiza.wav", a, 0, { techo, forzar: true, dur: r2(b - a), fin: 0.06 });
const madera = (t, techo = -38) => s("sfx/madera-golpe.wav", t, 0, { techo, dur: 0.5, fin: 0.15 });
const tecla = (t, techo = -42) => s("sfx/key-press.mp3", t, 0, { techo });
const chis = (t, techo = -38, d = 1.2) => s("sfx/chisporroteo.wav", t, 0, { techo, desde: 1, dur: d, fi: 0.03, fin: 0.4 });
const paso = (t, k = 0, techo = -46) => s(`sfx/paso-${k % 5}.wav`, t, 0, { techo, dur: 0.3, fin: 0.08 });
// ---- parte 1 ----
// lunes de día: el local vacío con el ventilador de techo; la cama: el pizzicato, que se va antes de cada remate y se corta
// seco en el stinger. El sábado: el salón, el fuego, la leña.
const NOCHE1 = T.p4;
amb("sfx/ventilador.wav", 0, NOCHE1 + 0.05, -46, { fi: 0.05, fin: 0.2, lp: 4000 });
amb("sfx/salon.wav", NOCHE1, P1 + 0.05, -38, { fi: 0.2, fin: 0.25, lp: 5000 });
amb("sfx/chisporroteo.wav", NOCHE1, P1 + 0.05, -42, { fi: 0.1, fin: 0.2 });
amb("sfx/fuego.wav", NOCHE1, P1 + 0.05, -46, { fi: 0.1 });
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.v07 - 0.45), fin: 0.3, techo: -36 });
s("bgm/pizzicato.wav", T.rotV1 - 0.1, 0, { desde: 9, dur: r2(P1 - T.rotV1 + 0.1), fi: 0.2, fin: 0.1, techo: -38 });
// P1 · el pedido; "¿Y la seña?"; la tiza en la pizarra; el rótulo
voz("v01a", T.v01a, -1);
voz("v01b", T.v01b, -1);
whoosh(T.p1b - 0.04, -48);
voz("v02", T.v02, -1);
tiza(T.escribe[0], T.escribe[1], -41);
pop(T.rotSena, -40);
// P2 · el celular: los mensajes (tic / envío); el cajón que cae (golpe de madera); el rótulo
whoosh(T.p2 - 0.04, -46);
T.chat.forEach((t, i) => (i % 2 ? toque(t, -45) : tic(t, -44, i)));
pop(T.rotNo, -44);
whoosh(T.cae - 0.12, -46);
madera(T.aterriza, -34);
pop(T.rotKg, -40);
// P3 · el chip; las burbujas de Leandro (pop cada una); el trapo; "¿Cuántos son?"; "Entre veintiocho…"
tic(T.p3 + 0.02, -40);
T.burb.forEach((t, i) => pop(t, -41 - (i % 2)));
tela(T.borra[0] + 0.05, -40, 1); tela(T.borra[0] + 0.3, -42, 2);
voz("v04", T.v04, -1);
whoosh(T.p3b - 0.04, -48);
voz("v05", T.v05, -1);
// P4 · el chip; la campanita; los pasos; un tic por número del contador (se corta en 18); "¿Hacés precio?"; la pausa (sin
// música); "Muchos eran el lunes."; los rótulos rojos (pop)
tic(T.p4 + 0.02, -40);
campana(T.campana, -42);
for (let i = 0; i < 18; i++) { tic(T.cuenta[0] + i * 0.065, -51, i); if (i % 3 === 0) paso(T.cuenta[0] + i * 0.065 + 0.03, i, -52); }
s("sfx/silla.wav", T.cuenta[0] + 0.3, 0, { techo: -50, dur: 0.5, fin: 0.12 }); s("sfx/silla.wav", T.cuenta[0] + 0.8, 0, { techo: -50, dur: 0.5, fin: 0.12 });
pop(T.rot30, -39);
whoosh(T.p4b - 0.04, -48);
voz("v06", T.v06, -1);
whoosh(T.p4c - 0.04, -50);
whoosh(T.p4d - 0.04, -50);
voz("v07", T.v07, -1);
pop(T.rotV1, -39); pop(T.rotV2, -40);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -41, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.02, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.02 + LEN.nar + 0.4)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.4, T.mas + 0.04, T.mas + 0.3]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
const NOCHE2 = T.q4;
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.6, fin: 0.6, techo: -36 });
amb("sfx/ventilador.wav", P2, NOCHE2, -47, { desde: 3, fi: 0.15, fin: 0.2, lp: 4000 });
amb("sfx/salon.wav", NOCHE2, T.q5, -38, { desde: 12, fi: 0.15, fin: 0.3, lp: 5000 });
amb("sfx/salon.wav", T.q5, DUR, -54, { desde: 3, fi: 0.1, fin: 0.3, lp: 4000 });
amb("sfx/chisporroteo.wav", NOCHE2, DUR, -43, { desde: 2 });
amb("sfx/fuego.wav", NOCHE2, DUR, -47, { desde: 10 });
// Q1 · el mismo audio; el celular: "Te mando el link.", el link (tic), el toque, "Seña paga ✓"; "Después te confirmo."; "Confirma cada uno."
voz("v01a", T.v01a_b, -1);
whoosh(T.q1i - 0.04, -45);
voz("v11", T.v11, -1);
noti(T.link, -35);
pop(T.rotQ1, -41);
s("sfx/click-soft.mp3", T.toque, 0, { techo: -38, forzar: true }); s("sfx/cero.mp3", T.pagada + 0.02, 0, { techo: -38, forzar: true });
voz("v01b", T.v01b_b, -1);
whoosh(T.q1c - 0.04, -48);
voz("v12", T.v12, -1);
// Q2 · la tablet: una vibración / tic por confirmación; "¿Cuántos son?"; "Dieciocho…"; la tiza (18 · 3 VEG.)
whoosh(T.q2 - 0.04, -45);
T.confirma.forEach((t, i) => { vibra(t - 0.05, -53); tic(t, -50, i); });
pop(T.rotQ2, -41);
voz("v13", T.v13, -1);
tic(T.q2b + 0.02, -47); whoosh(T.q2b - 0.04, -50);
tiza(T.escribeVeg[0], T.escribeVeg[1], -37);
// Q3 · el chip; el aviso automático (notificación); la cocina (ding); los lugares libres; los dos grupos con seña; vendidos
tic(T.q3 + 0.02, -46); whoosh(T.q3 - 0.04, -48);
pop(T.rotQ3, -48);
noti(T.aviso, -45);
ding(T.cocina + 0.05, -40);
pop(T.libres, -40);
noti(T.g8, -42); noti(T.g4, -42);
s("sfx/cero.mp3", T.vendidos + 0.02, 0, { techo: -37, forzar: true }); pop(T.vendidos + 0.05, -41);
// Q4 · el chip; el salón lleno; la campanita; "¡Somos dieciocho!"; la pinza; "Ya sé."; el rótulo
tic(T.q4 + 0.02, -40);
campana(T.q4 + 0.05, -40);
pop(T.rotQ4a, -40);
voz("v14", T.v14, -1);
whoosh(T.q4b - 0.04, -48); pinza(T.q4b + 0.05, -40);
voz("v15", T.v15, -1);
pop(T.rotQ4b + 0.02, -40);
// Q5 · el chip; el mismo audio; el toque de Raúl; "Ya te llegó el link."; la vibración en la mano de Leandro
tic(T.q5 + 0.02, -40);
voz("v08", T.v08_b, -1);
whoosh(T.q5b - 0.04, -48);
toque(T.toqueR, -38);
voz("v16", T.v16, -1);
s("sfx/vibra.wav", T.vibra, 0, { techo: -41, dur: 0.6, fin: 0.1 }); s("sfx/notification.mp3", T.vibra + 0.1, 0, { techo: -42, dur: 0.35, fin: 0.12 });
pop(T.msg, -46);
// C · whoosh al primer plano, pop en GRUPOS, la línea chica
whoosh(T.c - 0.06, -44);
voz("v17", T.v17, -1);
pop(T.palabra + 0.02, -39);
pop(T.cierre + 0.05, -44);
// en los tramos sin voz (la escalada muda, la demo de la interfaz) los SFX +4 dB (nunca por encima del techo)
for (const x of S) { const [f, t0, , o] = x; if (o.voz || o.loop || f.startsWith("bgm/")) continue;
  if (en(t0, T.p2, T.p3) || en(t0, T.q3, T.q4)) o.techo = Math.min(TECHO, o.techo ?? TECHO); }
// (r2) la cama arriba en la demo sin voz de Q2 (un tramo propio, sin duck)
// la cama +6 dB (con su duck)
for (const x of S) { const [f, , , o] = x; if (o.voz) continue; if (f.startsWith("bgm/")) o.techo = Math.min(-45.5, o.techo ?? -45.5); if (/salon|fuego|chisporroteo|grillos/.test(f) && o.loop) o.techo = Math.min(-48, o.techo ?? -48); }
// la música: duck debajo de cada voz (~0,6) para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.6])]; }
function en(t, a, b) { return t >= a && t < b; }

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
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.forzar ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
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
  args.push("-filter_complex", filtros.join(";"), "-map", "[m]", "-ar", "48000", "-c:a", "pcm_f32le", salida);
  execFileSync("ffmpeg", args, { maxBuffer: 1e8 });
}
if (!process.env.SINAUDIO) {
  fs.mkdirSync("assets/audio", { recursive: true });
  mezcla(S, "assets/audio/mezcla-cruda.wav", DUR);
  // el bus: +6 dB y compresor suave; después la ganancia a -14 LUFS y RECIÉN AHÍ el limitador (techo ≈ -3,4 dBFS)
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,acompressor=threshold=-24dB:ratio=2.5:attack=30:release=400:makeup=1", "-ar", "48000", "-c:a", "pcm_f32le", "assets/audio/mezcla-bus.wav"]);
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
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
const IRIS_C = "540px 1000px";   // el iris se abre desde el mostrador (Q1)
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
      <div id="precarga">Raúl</div><div id="precarga2">SÁB 19</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde el celular del local
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 + 0.01)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} · parte 2 ${r2(DUR - P2)} s (${Math.round(((DUR - P2) / DUR) * 100)} %)`);
console.log(JSON.stringify(LEN));
