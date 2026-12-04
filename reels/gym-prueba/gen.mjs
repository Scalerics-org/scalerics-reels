// Genera todo gym-prueba desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca cada etapa de las líneas en varios tiempos)
//   - compositions/*.html: la capa plana de arriba (GIMNASIOS del cuadro 0, los chips de fecha, los chips de la pantalla
//     partida, el cartel "Dos semanas antes, enfrente…", "Comentá PRUEBA" y la línea chica final); las burbujas y los
//     rótulos son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/gym-baja (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): m1 Mauro "Flor… ¿o Flavia?" · g2 gomero "Gomería, buenas." · m3 "Perdón." ·
// f4 Flor "¡Me mató! Me encantó." (P2 y Q1) · m5 "¿Esa no es Flor?" · g6 Graciela "Se anotó enfrente. Le escribieron al
// otro día." · m7 "Pero la clase se la di yo." · g8 "Y la botella." · nar "Dos semanas antes, enfrente." · f10 "Ah, mirá. Se
// acordaron." · v11 Vera "¿Pilar? Soy Vera, del estudio." · v12 "Linda botella." · f13 "Me la regaló el de enfrente." ·
// v14 "Comentá PRUEBA y te mando cómo funciona para tu gimnasio." · m15 "Prueba."
const VOCES = ["m1", "g2", "m3", "f4", "m5", "g6", "m7", "g8", "f10", "v11", "v12", "f13", "v14", "m15"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { v14: JSON.parse(fs.readFileSync("assets/voice/palabras-v14.json", "utf8")) };
const T = {};
const ALIAS = { f4b: "f4" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca cada etapa de las líneas en varios tiempos (silencedetect -38 dB sobre assets/voice, ver NOTAS)
const CORTE = { m1: [0.89], f4: [1.09], g6: [1.36], f10: [0.92], v11: [0.71] };
// ---- parte 1 · Estudio Mauro, viernes 30 de enero ----
// P1 · cuadro 0: Mauro detrás del mostrador, la planilla en la mano y el celular en la oreja: "Flor… ¿o Flavia?" · P1i el
// renglón de la planilla (la aureola) · P1b "Gomería, buenas." (burbuja desde el celular) · "Perdón." y cuelga
T.m1 = 0.25;
T.p1i = r2(T.m1 + CORTE.m1[0] - 0.12);
T.p1b = r2(fin("m1") + 0.18); T.g2 = r2(T.p1b + 0.12);
T.m3 = r2(fin("g2") + 0.3); T.cuelga = r2(fin("m3") + 0.05);
// P2 · flashback, martes 13: Flor firma con la birome del piolín, Mauro le da la botella: "¡Me mató! Me encantó." · P2i la
// botella mojada sobre el renglón (la aureola)
T.p2 = r2(fin("m3") + 0.22); T.da = r2(T.p2 + 0.55); T.f4 = r2(T.p2 + 0.3);
T.p2i = r2(T.f4 + CORTE.f4[0] + 0.15); T.apoya = r2(T.p2i + 0.22); T.levanta = r2(T.p2i + 0.6);   // (r1 M2) la aureola queda ~0,4 s a la vista
// P3 · viernes 30: la planilla entera, sin voz; los dos SOCIO ✓ en un círculo y los tres rótulos rojos
T.p3 = r2(Math.max(fin("f4") + 0.05, T.p2i + 1.05));
T.rot3a = r2(T.p3 + 0.15); T.circ = r2(T.p3 + 0.45); T.rot3b = r2(T.p3 + 0.85); T.rot3c = r2(T.p3 + 1.55);
// P4 · la vereda: Mauro y Graciela en la puerta, de espaldas; enfrente la vidriera de Vera: "¿Esa no es Flor?" / "Se anotó
// enfrente. Le escribieron al otro día." · P4b el contraplano: "Pero la clase se la di yo." / pausa / "Y la botella." · P4c la
// vidriera: Flor toma de la botella ESTUDIO MAURO
T.p4 = r2(T.p3 + 2.5); T.m5 = r2(T.p4 + 0.4);
T.g6 = r2(fin("m5") + 0.15);
T.p4b = r2(fin("g6") + 0.08); T.m7 = r2(T.p4b + 0.12);
T.g8 = r2(fin("m7") + 0.65);
T.p4c = r2(fin("g8") + 0.1); T.toma = r2(T.p4c + 0.12);
const P1 = r2(T.p4c + 0.95);
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.3));
// ---- parte 2 · Estudio Vera, del 14 al 30 de enero ----
// Q1 · miércoles 14: Flor en el mostrador de Vera, con la botella; el mismo audio · Q1i la tablet: la ficha de la prueba
T.q1 = P2; T.f4b = r2(P2 + 0.3);
T.q1i = r2(T.f4b + CORTE.f4[0] + 0.25); T.rotQ1 = r2(T.q1i + 0.12); T.guarda = r2(T.q1i + 0.95);
// Q2 · jueves 15: pantalla partida (lo de Mauro, nada / Flor en la oficina, vibra) · Q2f Flor entera con la notificación:
// "Ah, mirá. Se acordaron." · Q2c el chat: toca "Sí, guardame" → "Reservado ✓"
T.q2 = r2(T.q1i + 1.5); T.vibra = r2(T.q2 + 0.45); T.rotQ2n = r2(T.q2 + 0.2);
T.q2f = r2(T.q2 + 1.2); T.noti = r2(T.q2f + 0.05); T.f10 = r2(T.q2f + 0.25);
T.q2c = r2(fin("f10") + 0.08); T.rotQ2 = r2(T.q2c + 0.1); T.toca = r2(T.q2c + 0.75); T.reserva = r2(T.toca + 0.15);
// Q3 · viernes 16: el celular de Vera, "Pruebas de esta semana" (toca Llamar) · Q3v Vera con el celular en la oreja: "¿Pilar?
// Soy Vera, del estudio." · la burbuja muda de Pilar · la fila pasa a "Se anotó ✓"
T.q3 = r2(T.reserva + 0.85); T.rotQ3 = r2(T.q3 + 0.12); T.llamar = r2(T.q3 + 1.0);
T.q3v = r2(T.q3 + 1.22); T.v11 = r2(T.q3v + 0.15);
T.pilar = r2(fin("v11") + 0.08); T.anoto = r2(T.pilar + 0.4);
// Q4 · fin de enero: pantalla partida, la planilla (12 → 2) / el panel de Vera (12 → 8 ✓)
T.q4 = r2(T.anoto + 0.75); T.cuenta = r2(T.q4 + 0.25); T.filas = [-0.02, 0.25, 0.5, 0.75, 1.0].map((d) => r2(T.q4 + d));   // (r1) el panel no arranca en 0 T.rotQ4 = r2(T.q4 + 1.35);
// Q5 · el contraplano de P4: Flor junto a la vidriera con la botella; Vera pasa: "Linda botella." / "Me la regaló el de
// enfrente." · Vera saluda a Mauro, del otro lado; Mauro devuelve el saludo a medias
T.q5 = r2(T.q4 + 2.5); T.v12 = r2(T.q5 + 0.3);
T.f13 = r2(fin("v12") + 0.15); T.saluda = r2(fin("f13") + 0.12); T.q5m = r2(T.saluda + 0.55);
// C · Vera a cámara: "Comentá PRUEBA…" · C2 Mauro escribe "PRUEBA" en la caja de comentario: "Prueba."
T.c = r2(T.q5m + 0.72); T.v14 = r2(T.c + 0.12);
const iPal = PAL.v14.findIndex((w) => /PRUEBA/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.v14 + Math.max(0.15, (PAL.v14[iPal >= 0 ? iPal : 1].start ?? 0.4) - 0.08));
T.c2 = r2(fin("v14") - 0.15); T.tipea = r2(T.c2 + 0.05); T.envia = r2(T.c2 + 0.45); T.m15 = r2(T.c2 + 0.45);   // (r1) C2 entra sobre el final de "gimnasio": la tarjeta PRUEBA ≤ 3 s
const DUR = Math.ceil((Math.ceil((fin("m15") + 0.4) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(T.c2 + 0.05);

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
    P .chip.chico { font-size: 50px; padding: 10px 24px 14px; border-width: 5px; }
    P .chip.gris { color: #aab4c4; border-color: #aab4c4; }
    P .chip.der { left: auto; right: 44px; }`;
// P1 · el rubro: "GIMNASIOS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Viernes 30, 20:10." debajo; se van con el inserto del renglón
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1i);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 78px; padding: 18px 4px 26px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 138px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 300px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>GIMNASIOS</em></span></div></div>
      <div class="chip">Viernes 30, 20:10.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de fecha (arriba a la izquierda) y los de la pantalla partida (uno por mitad)
const CHIPS = [
  ["s01-chip", T.p2, T.p2i, "Martes 13, 19:50.", "", 96],
  ["s02-chip", T.p3, T.p4, "Viernes 30.", "rojo", 96],
  ["s03-chip", r2(T.q1 - 0.1), T.q1i, "Miércoles 14, 20:00.", "", 96],
  ["s04-chip", T.q2, T.q2f, "Jueves 15, 10:00.", "", 96],
  ["s05-chip", T.q2, r2(T.q2f - 0.3), "Estudio Mauro: nada", "chico gris", 820],   // (r1 M6) se van cuando la mitad de abajo empieza a crecer
  ["s06-chip", T.q2, r2(T.q2f - 0.3), "Flor, en el trabajo", "chico", 1000],
  ["s07-chip", T.q3, T.q3v, "Viernes 16, 9:00.", "verde", 96],
  ["s08-chip", T.q4, T.q5, "Fin de enero.", "chico der", 820],   // (r1 B6) a la derecha, sobre la costura: ya no tapa renglones
  ["s09-chip", T.q4, T.q5, "Estudio Mauro", "chico rojo", 820],
  ["s10-chip", T.q4, T.q5, "Estudio Vera", "chico verde", 1000],
];
for (const [id, ini0, fin0, txt, cls, top] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; }${top > 900 ? "" : ""}`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Dos semanas antes, enfrente…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No dice
// "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 1.45), LB = 0.6;   // "antes," y "enfrente…" entran con la voz (narrador: "enfrente" a ~1,4 s)   // (ronda 1, B3) los tres renglones entran seguidos (0 / 0,35 / 0,75 s): la frase entera se lee ≥ 0,8 s
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 590px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 150px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; white-space: nowrap; }
    P .linea + .linea { margin-top: 14px; }
    P .linea.a { font-size: 124px; }
    P .l { display: inline-block; position: relative; color: ${CR}; -webkit-text-stroke: 20px ${NAVY}; paint-order: stroke fill; text-shadow: 0 18px 0 ${NAVY}, 12px 18px 0 ${NAVY}; }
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
          <circle class="bu" cx="240" cy="1560" r="34" fill="none" stroke="${CR}" stroke-width="10"/>
          <circle class="bu" cx="1270" cy="1600" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1680" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1440" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1990" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="460" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Dos", "semanas"])}
        ${lin("b", ["antes,"])}
        ${lin("c", ["enfrente…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const nA = qa(".linea.a .l").length, nB = qa(".linea.b .l").length;
      qa(".l").forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nA + nB ? ${LB} + (i - nA) * 0.03 : ${MAS} + (i - nA - nB) * 0.03;
        tl.fromTo(l, { scale: 0.35, opacity: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; t0 + 0.34 + k * 0.2 < ${r2(dur - 0.25)}; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { opacity: 0, duration: 0.08, ease: "none" }, ${r2(dur - 0.5)});   // (r1 B1) el texto se va antes de que abra el iris   // (ronda 1) el iris lo tapa; se apaga recién cuando ya está tapado`,
  });
}


// C · "Comentá PRUEBA" + "y te mando cómo funciona para tu gimnasio", debajo de la cara de Vera; se va con el corte a Mauro
{
  const id = "s20-palabra", ini = T.palabra, dur = r2(T.c2 - T.palabra);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1110px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.12 "Lexend", sans-serif; letter-spacing: -0.04em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>PRUEBA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu gimnasio</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.32);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.1, duration: 0.16, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(Math.max(0.8, T.v14 + 2.65 - T.palabra))});   // (r1) late con "gimnasio"`,
  });
}
// la línea chica final: qué es y la web (C2)
{
  const id = "s21-cierre", ini = r2(T.c2 - 0.15), dur = Math.ceil((DUR - ini) * 100) / 100;   // (r2 G1) ≥ 1,5 s en pantalla
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1665px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.02em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Pruebas con seguimiento automático</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto ANTES de la ganancia final: en el final, ningún efecto ni la cama pasan -31 LUFS.
const G_FINAL = (() => { try { return Number(fs.readFileSync("assets/audio/ganancia.txt", "utf8")) || 8.5; } catch { return 8.5; } })();
const TECHO = r2(-31 - Math.max(8.5, G_FINAL) - 2.5);   // -2,5: margen para dos efectos que se pisan en la misma ventana (puerta + chirrido + notificación)
const esCama = (f) => f.startsWith("bgm/") || /ventilador/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -40) => s("sfx/whoosh-short.mp3", t, 0, { techo: Math.max(techo, -40) });   // (ronda 1, C8) solo en las transiciones grandes y audibles; los cortes plano/contraplano van secos
const tecla = (t, techo = -43) => s("sfx/key-press.mp3", t, 0, { desde: 0.1, techo, dur: 0.15, fin: 0.05 });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const papel = (t, techo = -40, dur = 0.6) => s("sfx/papel.wav", t, 0, { desde: 0.38, techo, dur, fin: 0.12 });   // (r2) el archivo tiene 0,4 s mudos al principio
const ladrillo = (t, techo = -44, k = 0) => s(k % 2 ? "sfx/bsb-ladrillo2.wav" : "sfx/bsb-ladrillo.wav", t, 0, { techo, fin: 0.08 });   // ladrillo sobre la pila (BigSoundBank #1022, CC0)
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
const metal = (t, techo = -42, k = 0) => s(["sfx/k-metal-liviano-2.wav", "sfx/k-metal-medio-1.wav", "sfx/k-metal-medio-3.wav"][k % 3], t, 0, { techo });   // puerta de locker
const candado = (t, techo = -40) => s("sfx/k-metal-click.wav", t, 0, { techo });
const MUS = (t0, t1, o = {}) => s("bgm/spinning.mp3", t0, 0, { desde: 8 + (t0 % 30), dur: r2(t1 - t0), fi: 0.15, fin: 0.15, techo: -40, ...o });
const grillos = (a, b, techo = -46) => s("sfx/grillos.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.15, fin: 0.15, techo, lp: 3500 });
const ring = (t, dur, techo = -44) => s("sfx/bsb-ring.wav", t, 0, { desde: 0.2, dur, fin: 0.08, techo, lp: 1800, hp: 400 });
// ---- parte 1 ----
// P1 · la recepción de noche: el ventilador y la música de spinning apagada detrás de la puerta (la última clase)
s("sfx/ventilador.wav", 0, 0, { loop: true, dur: r2(T.p4 + 0.05), fi: 0.05, fin: 0.1, techo: -47, lp: 900 });
MUS(0, T.p4, { lp: 650, fi: 0.05, techo: -44 });
ring(0.05, r2(T.g2 - 0.3), -47);   // (r1) el tono de llamada (está llamando) hasta que atienden
voz("m1", T.m1, -1);
// el teléfono del otro lado: atiende, el taller detrás (la pistola neumática, lejos), "Gomería, buenas."; el bip de cortar
s("sfx/k-metal-click.wav", T.g2 - 0.18, 0, { techo: -46, lp: 2500 });
s("sfx/bsb-neumatica.wav", T.g2 - 0.1, 0, { desde: 0.25, dur: 1.4, fi: 0.05, fin: 0.3, techo: -45, lp: 2200, hp: 300 });
voz("g2", T.g2, -1, { lp: 3400, hp: 300 });
voz("m3", T.m3, -1);
s("sfx/k-tono.wav", T.cuelga, 0, { dur: 0.35, fin: 0.1, techo: -44 });
// P2 · el flashback: la birome sobre el papel, la botella que pasa de mano (pop), "¡Me mató!", el "toc" sobre la planilla
whoosh(T.p2 - 0.04, -46);
s("sfx/birome.wav", T.p2 + 0.02, 0, { techo: -42, dur: 0.5, fin: 0.12, hp: 300 });
s("sfx/k-cloth_1.wav", T.da, 0, { techo: -46, dur: 0.3, fin: 0.1 });
voz("f4", T.f4, -1);
s("sfx/k-plastico.wav", T.apoya, 0, { techo: -41 });
s("sfx/gota.wav", T.levanta - 0.05, 0, { techo: -49 });
// P3 · la planilla: papel, los círculos (birome), los rótulos
papel(T.p3 + 0.12, -45, 0.45);
s("sfx/birome.wav", T.circ, 0, { techo: -47, dur: 0.45, fin: 0.1, hp: 300 });
pop(T.rot3a, -46); pop(T.rot3b, -46); pop(T.rot3c, -46);
// P4 · la vereda de noche: la puerta de vidrio, la calle, los grillos, la música de la clase de enfrente apagada por el vidrio
s("sfx/puerta-abre.wav", T.p4 - 0.02, 0, { techo: -44, dur: 0.6, fin: 0.15 });
calle(T.p4, P1, -46); grillos(T.p4, P1, -47);
s("bgm/spinning.mp3", T.p4, 0, { desde: 30, dur: r2(P1 - T.p4), fi: 0.2, fin: 0.2, techo: -44, lp: 500 });
voz("m5", T.m5, -1);
voz("g6", T.g6, -1);
voz("m7", T.m7, -1);
voz("g8", T.g8, -1);
s("sfx/sorbo.wav", T.toma + 0.1, 0, { techo: -45, dur: 0.6, fin: 0.15 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -42 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -38, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.04 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -42, sinDuck: true, sinHueco: true });
for (const d of [0.02, 0.6, Number(process.env.MAS ?? 1.45)]) pop(P1 + d + 0.02, -44);   // un pop por renglón del cartel
s("sfx/whoosh.mp3", P2 - 0.3, 0, { techo: -44 });
// ---- parte 2 ----
// Q1 · lo de Vera: la música de la clase abierta, el murmullo; el mismo audio de Flor; la tablet: teclas y el ding de Guardado
MUS(P2, T.q2, { lp: 2600, techo: -43, fi: 0.3 });
s("sfx/bsb-murmullo.wav", P2, 0, { desde: 12, dur: r2(T.q2 - P2), fi: 0.2, fin: 0.2, techo: -48, lp: 2500 });
voz("f4", T.f4b, -1);
whoosh(T.q1i - 0.04, -48); pop(T.rotQ1, -46);
for (let t = T.q1i + 0.1, i = 0; t < T.guarda - 0.12; t += 0.08, i++) tecla(t, -46);
toque(T.guarda - 0.04, -45); ding(T.guarda + 0.05, -45);
// Q2 · jueves: arriba la recepción vacía (el ventilador), abajo la oficina; vibra; "Ah, mirá. Se acordaron."; el chat
s("sfx/ventilador.wav", T.q2, 0, { loop: true, dur: r2(T.q2f - T.q2), fi: 0.05, fin: 0.1, techo: -47, lp: 900 });
s("sfx/bsb-cafeteria.wav", T.q2, 0, { desde: 22, dur: r2(T.q3 - T.q2), fi: 0.15, fin: 0.15, techo: -50, lp: 2000 });
whoosh(T.q2 - 0.05, -50); pop(T.rotQ2n, -46);
noti(T.vibra + 0.2, -41);
s("sfx/whoosh-short.mp3", T.q2f - 0.05, 0, { techo: -47 });
voz("f10", T.f10, -1);
whoosh(T.q2c - 0.04, -48); pop(T.rotQ2, -46);
toque(T.toca, -43); s("sfx/whoosh.mp3", T.toca + 0.03, 0, { techo: -48, vel: 1.5, dur: 0.4, fin: 0.1 }); ding(T.reserva + 0.05, -44);
// Q3 · viernes: la lista, el toque en Llamar, el tono de llamada, "¿Pilar?…", la respuesta (muda) y el tilde
MUS(T.q3, T.q4, { lp: 2400, techo: -43, fi: 0.2 });
whoosh(T.q3 - 0.05, -48); pop(T.rotQ3, -47);
toque(T.llamar, -43);
s("sfx/k-dos-tonos.wav", T.llamar + 0.12, 0, { techo: -45, dur: 0.5, fin: 0.12, lp: 2500 });
voz("v11", T.v11, -1);
pop(T.pilar - 0.02, -43); ding(T.anoto, -41);
// Q4 · la pantalla partida: arriba la birome roja, abajo un tic por fila del panel
whoosh(T.q4 - 0.04, -46);
s("sfx/birome.wav", T.cuenta, 0, { techo: -47, dur: 0.6, fin: 0.12, hp: 300 });
T.filas.forEach((t, i) => { tic(t, -46); if (i === 4) s("sfx/cero.mp3", t + 0.05, 0, { techo: -47 }); });
// Q5 · adentro de lo de Vera: la clase (música abierta, un kettlebell que se apoya), "Linda botella." / "Me la regaló…"
MUS(T.q5, T.c2, { lp: 2600, techo: -42, fi: 0.2 });
s("sfx/bsb-murmullo.wav", T.q5, 0, { desde: 20, dur: r2(T.c - T.q5), fi: 0.2, fin: 0.2, techo: -49, lp: 2500 });
whoosh(T.q5 - 0.05, -47);
s("sfx/k-metal-pesado-0.wav", T.q5 + 0.15, 0, { techo: -46 });
voz("v12", T.v12, -1);
voz("f13", T.f13, -1);
s("sfx/k-cloth_2.wav", T.saluda, 0, { techo: -47, dur: 0.35, fin: 0.1 });
// C · Vera a cámara: pop en PRUEBA · C2 Mauro: las teclas del celular, el "fiu" del comentario, "Prueba.", la línea chica
whoosh(T.c - 0.05, -47);
voz("v14", T.v14, -1);
pop(T.palabra + 0.02, -40);
s("sfx/ventilador.wav", T.c2, 0, { loop: true, dur: r2(DUR - T.c2), fi: 0.05, fin: 0.2, techo: -47, lp: 900 });
whoosh(T.c2 - 0.05, -47);
for (let t = T.tipea, i = 0; t < T.envia - 0.06; t += 0.08, i++) tecla(t, -43);
s("sfx/whoosh.mp3", T.envia, 0, { techo: -45, vel: 1.5, dur: 0.4, fin: 0.1 });
voz("m15", T.m15, -1);
pop(T.cierre + 0.05, -45);
// pop suave en la entrada de cada burbuja (y de cada etapa de las líneas en varios tiempos)
for (const t of [T.m1, T.m1 + CORTE.m1[0], T.g2, T.m3, T.f4, T.m5, T.g6, T.g6 + CORTE.g6[0], T.m7, T.g8, T.f4b, T.f10, T.v11, T.v12, T.f13]) pop(t - 0.04, -45);
const DUCK_K = Number(process.env.DUCK_K ?? 0.2);
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a, b, DUCK_K])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.27);   // (ronda 2, sonido 1) -2,7 dB en los montajes sin voz: no suena a "subió la música"
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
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
// CAMA: la música y la calle suben CAMA dB sobre su techo (se oyen bajo la voz); los huecos sin voz se verifican con
// medir-sfx.py (≤ -31)
const CAMA = Number(process.env.CAMA ?? 2.5);
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.techoPropio ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.pico ?? PICO) - L.pk) + (esCama(f) ? CAMA : 0) + (o.extra ?? 0)); };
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
    if (o.voz) c += ",acompressor=threshold=-22dB:ratio=3.5:attack=1.5:release=120:makeup=1";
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
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  const OBJ = Number(process.env.OBJ ?? -14), LIM = Number(process.env.LIM ?? 0.75);   // (ronda 1, C6) techo del limitador -2,5 dBFS (antes -3,4)
  const medirI = (f) => Number([...execSync(`ffmpeg -hide_banner -i ${f} -af ebur128 -f null - 2>&1`).toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  let gan = r2(OBJ - medirI("assets/audio/mezcla-bus.wav"));
  let usada = gan;
  for (let k = 0; k < 3; k++) {
    usada = gan;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=${LIM}:attack=1:release=50:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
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
const ROT = r2(P1), IRIS = r2(P2 - 0.4);
const IRIS_C = "540px 1180px";   // el iris abre sobre el mostrador de Vera (frente crema), no desde una cara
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
      <div id="precarga">GIMNASIOS</div><div id="precarga2">Flor 099</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre sobre el mostrador
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.38, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`); console.log(JSON.stringify(T));
console.log(JSON.stringify(LEN));
