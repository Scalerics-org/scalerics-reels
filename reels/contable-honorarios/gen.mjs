// Genera todo contable-honorarios desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las
//     voces (bocas) y CORTE (el silencio interno de las líneas en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (ESTUDIOS CONTABLES del cuadro 0, los chips de día y hora, el cartel
//     "Un cobro automático más tarde…", "Comentá HONORARIOS" y la línea chica final); las burbujas, los rótulos, el audio
//     de Marcelo y el recordatorio son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/contable-quien-presento. LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además
// stems voz / resto. SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija; VER=portada: la
// cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): m1 Marcelo "Adri, ¿cómo vengo este mes?" · a1 Adriana "IVA, catorce mil
// trescientos. Vence el veintitrés." · m2 "¡Qué crack!" (NO se usa: recorte del plan por largo; CON_M2=1 la pone) · m3
// "¿Y a vos cuánto te debo?" (se reusa en Q4) · a2 "¿Me pagaste noviembre?" · m4 "No sé. Vos sos la contadora." · l1 Lucas
// "¿Le cobraste?" (se reusa en Q3) · a3 "Le deseé buen fin de semana." · m5 (audio de WhatsApp) "¡Igualmente, Adri! Che,
// una consultita…" · nar "Un cobro automático más tarde." · m6 "Ahí va, Adri." · a4 "Sí. Y le deseé buen fin de semana." ·
// a5 "Nada. Pagaste el día uno." · m7 "Claro. Vos sos la contadora." · a6 "Comentá HONORARIOS y te mando cómo funciona para
// tu estudio."
const CON_M2 = !!process.env.CON_M2;
const VOCES = ["m1", "a1", "m2", "m3", "a2", "m4", "l1", "a3", "m5", "m6", "a4", "a5", "m7", "a6"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { a6: JSON.parse(fs.readFileSync("assets/voice/palabras-a6.json", "utf8")) };
const T = {};
const ALIAS = { m3b: "m3", l1b: "l1" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function corteVoz(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.08 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  let mejor = null; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05 && (!mejor || b - a > mejor[1] - mejor[0])) mejor = [a, b]; });
  return mejor ? r2(mejor[1] - 0.02) : r2(LEN[k] * 0.45);
}
const CORTE = Object.fromEntries(["a1", "m4", "m5", "a4", "a5", "m7"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 ----
// P1 · cuadro 0: ESTUDIOS CONTABLES + "Día 10, 9:00."; plano de los dos con la bandeja de bizcochos: "Adri, ¿cómo vengo este mes?"
T.m1 = 0.1;
// P1c · contraplano de Adriana, de memoria: "IVA, catorce mil trescientos. Vence el veintitrés." · rótulo "Sabe los números de 60 empresas"
T.p1c = r2(fin("m1") + 0.05); T.a1 = r2(T.p1c + 0.08); T.rot60 = r2(T.a1 + 0.45);
// P1d · el plano de los dos: (¡Qué crack!) "¿Y a vos cuánto te debo?"
T.p1d = r2(fin("a1") + 0.03);
if (CON_M2) { T.m2 = r2(T.p1d + 0.08); T.m3 = r2(fin("m2") + 0.15); } else { T.m2 = -1; T.m3 = r2(T.p1d + 0.1); }
// P2 · Adriana se congela; la cámara viaja a su monitor, que gira hacia cámara: el extracto · "¿Me pagaste noviembre?" ·
// los siete importes en rojo · rótulo "7 pagos de $ 4.500 · ninguno dice de quién"
T.p2 = r2(fin("m3") + 0.04); T.mgira = r2(T.p2 + 0.55); T.p2i = r2(T.p2 + 1.3);
T.a2 = r2(fin("m3") + 0.6);
T.rojo = r2(T.a2 + 0.5); T.rot7 = r2(T.a2 + 0.6);   // r2: las filas se ponen rojas MIENTRAS pregunta (0,06 s cada una) y el rótulo dura 1,34 s
// P2m · Marcelo, de buena fe: "No sé. Vos sos la contadora." · P2w el aire, Lucas levanta la vista · "Los suyos: ni idea"
T.p2m = r2(fin("a2") + 0.5); T.m4 = r2(T.p2m + 0.08);
T.p2w = r2(fin("m4") + 0.1); T.rotIdea = r2(T.p2w + 0.0);   // r1: el general dura 1,3 s para que el rótulo se lea (1,24 s)
// P3 · Día 10, 21:40: Adriana sola con el celular bajo la lámpara · P3i el chat: escribe, borra, escribe, borra, manda ·
// P3w Lucas por encima del hombro: "¿Le cobraste?" · P3a "Le deseé buen fin de semana." (deja el celular) · P3c el
// celular vibra: el audio de Marcelo · P3e cierra los ojos; Lucas se va de puntillas · stinger
T.p3 = r2(T.p2w + 1.2); T.p3i = r2(T.p3 + 0.45);
T.esc = { t1: 0.05, f1: 0.4, b1: 1.12, e1: 1.25, t2: 1.28, f2: 1.6, b2: 2.32, e2: 2.45, t3: 2.48, f3: 2.76, env: 2.94 };   // r2: tipea (t→f), queda completo 0,72 s (f→b), borra (b→e)   // dentro del inserto (s desde p3i)
T.envia = r2(T.p3i + T.esc.env);
T.p3w = r2(T.envia + 0.2); T.l1 = r2(T.p3w + 0.1);
T.p3a = r2(fin("l1") + 0.04); T.a3 = r2(T.p3a + 0.08); T.deja = r2(T.a3 + 0.25);
T.p3c = r2(fin("a3") + 0.18); T.vib = r2(fin("a3") + 0.12); T.m5 = r2(T.vib + 0.32);   // r1 (sonido): el celular vibra antes y la voz entra 0,32 s después
T.p3e = r2(T.m5 + CORTE.m5 + 0.0);
const P1 = r2(fin("m5") + 0.1);                                // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.12));
// ---- parte 2 ----
// Q1 · Día 1, 7:00: la panadería; vibra el celular sobre el mostrador · Q1i el honorario con "Pagar" → "Pagado ✓" ·
// "Recibo enviado ✓" · rótulo · Q1m Marcelo: "Ahí va, Adri."
T.vibQ = r2(P2 + 0.3); T.q1i = r2(P2 + 0.75); T.rotDia1 = r2(T.q1i + 0.2);
T.toque = r2(T.q1i + 1.25); T.pagado = r2(T.toque + 0.22); T.recibo = r2(T.pagado + 0.4);
T.q1m = r2(T.q1i + 2.45); T.m6 = r2(T.q1m + 0.12);
// Q2 · el panel "Honorarios de diciembre" en el monitor de Adriana: las filas se marcan solas, 0 → 41 de 60
T.q2 = r2(fin("m6") + 0.38); T.f1 = r2(T.q2 + 0.5); T.f2 = r2(T.q2 + 0.85); T.f3 = r2(T.q2 + 1.2); T.rotMarca = r2(T.q2 + 1.15);
// Q3 · Día 7: "Faltan 19 · Recordatorio amable enviado ✓"; el mensaje a Héctor sale volando; Héctor paga
T.q3 = r2(T.q2 + 3.0); T.recRow = r2(T.q3 + 0.2); T.envio = r2(T.q3 + 0.45); T.rotRec = r2(T.q3 + 0.55); T.hector = r2(T.q3 + 2.2);
// Q3b · Día 10, 18:00: el encuadre de P3 de día: "Cobrados 58 de 60 · $ 261.000" · "¿Le cobraste?" · "Sí. Y le deseé buen
// fin de semana." · apaga la lámpara con la cadenita
T.q3b = r2(T.q3 + 2.97); T.r58 = r2(T.q3b + 0.1); T.l1b = r2(T.q3b + 0.45);
T.a4 = r2(fin("l1b") + 0.14); T.q3a = r2(T.a4 - 0.1);   // Q3a (r1): corte a Adriana de 3/4 cuando dice "Sí."
T.cadena = r2(T.a4 + CORTE.a4 + 0.55);
// Q4 · Día 10, 9:00 (el encuadre del cuadro 0): "¿Y a vos cuánto te debo?" · Q4c "Nada. Pagaste el día uno." · Q4m "Claro.
// Vos sos la contadora."
T.q4 = r2(fin("a4") + 0.32); T.m3b = r2(T.q4 + 0.15);   // r1: +0,2 de aire para que se vea apagar la lámpara
T.q4c = r2(fin("m3b") + 0.08); T.a5 = r2(T.q4c + 0.1);
T.q4i = r2(T.a5 + CORTE.a5 - 0.02);   // Q4i (r2): inserto del panel sobre "Pagaste el día uno."
T.q4m = r2(fin("a5") + 0.12); T.m7 = r2(T.q4m + 0.32); T.toma = r2(T.m7 + CORTE.m7 - 0.1);   // r3: 0,44 s de aire antes de "Claro." (era 0,22)
// C · Adriana a cámara: "Comentá HONORARIOS…"
// r1 (sonido): J-cut: "Comentá" arranca sobre el plano de Marcelo y el corte al cierre cae 3,2 s antes del final
T.a6 = r2(fin("m7") + 0.14);
const iHon = PAL.a6.findIndex((w) => /honorarios/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.a6 + (iHon >= 0 ? PAL.a6[iHon].start : 0.3) - 0.04);
T.comenta = r2(T.a6 - 0.02);
const DUR = Math.ceil((Math.ceil((fin("a6") + 0.14) * 30) / 30) * 1e4) / 1e4;
T.c = r2(DUR - 3.2);
T.cierre = r2(Math.max(T.palabra + 0.9, DUR - 1.5));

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
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); white-space: nowrap; }`;

// P1 · el rubro: "ESTUDIOS CONTABLES" enorme arriba (en el recuadro verde), entero desde el cuadro 0, y el chip "Día 10,
// 9:00." debajo; se van cuando entra el contraplano de Adriana (P1c)
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1c);   // r1: corta seco con el plano (antes quedaba un cuadro fantasma sobre P1c)
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 92px; padding: 22px 4px 30px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 18px; }
    P .sel { position: relative; display: inline-block; padding: 0 18px; margin-top: 6px; }
    P .sel b { position: absolute; inset: -12px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 470px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>ESTUDIOS</em></span></div><div class="tx"><span class="sel"><b></b><em>CONTABLES</em></span></div></div>
      <div class="chip">Día 10, 9:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
`,
  });
}
// los chips de día y hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.p3, T.p3 + 1.4, "Día 10, 21:40."],   // r2: 1,4 s (sigue sobre el inserto del chat)
  ["s02-chip", P2 + 0.02, T.q1i, "Día 1, 7:00."],
  ["s03-chip", T.q3, T.q3 + 1.5, "Día 7."],
  ["s04-chip", T.q3b, T.l1b + 0.1, "Día 9, 18:00."],   // r1: el día 9 (antes "Día 10, 18:00." iba antes de "Día 10, 9:00." de Q4)
  ["s05-chip", T.q4, T.q4c - 0.05, "Día 10, 9:00."],
];
for (const [id, ini0, fin0, txt] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}
// el cartel "Un cobro automático más tarde…" (time card de dibujito, de marca, hecho de cero; tres renglones como el de
// pilates-cuota, con la misma toma del narrador). Va DEBAJO del canvas. No dice "Scalerics".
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
    P .linea { display: block; font: 900 132px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 146px; margin-top: 16px; }
    P .linea.c { font-size: 150px; margin-top: 20px; }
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
        ${lin("a", ["Un", "cobro"])}
        ${lin("b", ["automático"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : 1.12 + (i - nAB) * 0.03;   // "más tarde…" entra cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.42)});   // se va antes de que abra el iris`,
  });
}
// C · "Comentá HONORARIOS" + "y te mando cómo funciona para tu estudio", debajo de la cara de Adriana
{
  const id = "s10-palabra", ini = r2(T.a6 + 0.06), dur = r2(DUR - ini + 0.1);   // r3: entra sobre "Comentá" (antes 0,5 s tarde, en DUR - 3,0)
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 44px; right: 44px; top: 1040px; padding: 14px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 86px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 108px/1.1 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>HONORARIOS</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu estudio</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(Math.max(0.32, T.palabra - ini + 0.02))});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 44px; right: 44px; top: 1470px; padding: 10px 10px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 50px/1.18 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cobro de honorarios automático,</div><div class="a">con recibo y recordatorio</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]], techo, pico }]
// Techo por efecto: cada SFX (y la música y el ambiente) queda como mucho en TECHO LUFS (sonoridad momentánea máxima del
// tramo que suena); las voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -38.5;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, pan = 0) => { if (t < 0) return; s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, pan }); VOZ.push([r2(t - 1.0), r2(t + LEN[f] + 0.95)]); };
const vibra = (t, techo = -36) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.5, fin: 0.1 });
const noti = (t, techo = -36) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.35, fin: 0.12 });
const ding = (t, techo = -38) => s("sfx/ding.mp3", t, 0, { techo });
const toque = (t, techo = -36) => s("sfx/click-soft.mp3", t, 0, { techo });
const tecla = (t, techo = -42) => s("sfx/key-press.mp3", t, 0, { techo, dur: 0.12, fin: 0.04 });
const teclas = (a, b, techo = -44, paso = 0.07) => { for (let k = 0, x = a; x < b; k++, x += paso + (k % 3) * 0.02) tecla(x, techo - (k % 2) * 2); };
const tick = (t, techo = -42) => s("sfx/k-tick-1.wav", t, 0, { techo });
const tick2 = (t, techo = -44) => s("sfx/k-tick-2.wav", t, 0, { techo });
const wh = (t, techo = -46) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const silla = (t, techo = -42) => s("sfx/silla.wav", t, 0, { techo, dur: 0.55, fin: 0.15 });
const tela = (t, techo = -44) => s("sfx/k-cloth_1.wav", t, 0, { techo, dur: 0.3, fin: 0.1 });
const plastico = (t, techo = -42) => s("sfx/k-plastico.wav", t, 0, { techo });
const E = T.esc;
// ---- parte 1 ----
// el ambiente del estudio de mañana (zumbido bajo, la calle lejana, teclas de Lucas) y la música (cama pizzicato, baja en
// la pausa de "¿Y a vos cuánto te debo?" y antes de "Vos sos la contadora."; de noche sigue más baja; se corta seca en el stinger)
s("sfx/zumbido-largo.wav", 0, 0, { loop: true, dur: r2(T.p3 + 0.05), fi: 0.05, fin: 0.1, techo: -52, lp: 700 });
s("sfx/calle.wav", 0, 0, { loop: true, dur: r2(T.p3 + 0.05), fi: 0.05, fin: 0.15, techo: -52, lp: 900 });
s("bgm/pizzicato.wav", 0, 0, { loop: true, desde: 2.0, dur: r2(T.p3 + 0.1), fi: 0.3, fin: 0.12, techo: -37, duck: [[r2(fin("m3") - 0.1), r2(T.a2 + 0.2), 0.8], [r2(T.p2m - 0.2), r2(fin("m4") + 0.3), 0.7]] });
// de noche: el reloj de pared y la calle lejos, la cama más baja y con pasabajos
s("sfx/tic-real.mp3", T.p3, 0, { loop: true, dur: r2(P1 - T.p3), fi: 0.1, fin: 0.05, techo: -50 });
s("sfx/calle.wav", T.p3, 0, { loop: true, desde: 9, dur: r2(P1 - T.p3), fi: 0.2, fin: 0.05, techo: -56, lp: 600 });
s("bgm/pizzicato.wav", T.p3, 0, { loop: true, desde: 9.0, dur: r2(P1 - T.p3 - 0.02), fi: 0.25, fin: 0.03, techo: -42, lp: 2500, duck: [[r2(fin("a3") - 0.1), r2(fin("m5") + 0.1), 0.5]] });
// P1 · la bandeja ya apoyada (cola del golpe en cartón), el rótulo
s("sfx/madera-golpe.wav", 0.02, 0, { techo: -50, lp: 1500 });
voz("m1", T.m1, -1);
teclas(0.4, T.p1c, -48, 0.12);
wh(T.p1c - 0.04, -50);
voz("a1", T.a1, -1);
pop(T.rot60 + 0.02, -46);
wh(T.p1d - 0.04, -46);
voz("m2", T.m2, -1);
voz("m3", T.m3, -1);
// P2 · se congela (la música baja); el monitor gira sobre el pie (plástico + creak); la cámara entra al monitor (whoosh);
// los siete importes en rojo (un tick cada uno); el rótulo (glitch suave)
plastico(T.mgira + 0.05, -46); s("sfx/k-creak.wav", T.mgira + 0.1, 0, { techo: -50, dur: 0.5, fin: 0.2 });
wh(T.p2 + 0.8, -46);   // el corte al monitor
voz("a2", T.a2, -1);
for (let i = 0; i < 7; i++) tick(T.rojo + i * 0.06, -47 + (i % 2));
s("sfx/glitch-1.mp3", T.rot7, 0, { techo: -48, dur: 0.25, fin: 0.1 });
// P2m · "No sé. Vos sos la contadora." (nada encima) · P2w el aire, el rótulo
wh(T.p2m - 0.04, -46);
voz("m4", T.m4, -1);
pop(T.rotIdea + 0.02, -46);
// P3 · el salto a la noche (whoosh), el chat: una tecla por letra, el borrado rápido (tick 2), enviado (whoosh corto + pop)
wh(T.p3 - 0.05, -46); s("sfx/interruptor.wav", T.p3 + 0.02, 0, { techo: -50 });
wh(T.p3i - 0.04, -50);
teclas(T.p3i + E.t1, T.p3i + E.f1, -46, 0.04);
for (let x = T.p3i + E.b1; x < T.p3i + E.e1; x += 0.04) tick2(x, -50);
teclas(T.p3i + E.t2, T.p3i + E.f2, -46, 0.04);
for (let x = T.p3i + E.b2; x < T.p3i + E.e2; x += 0.04) tick2(x, -50);
teclas(T.p3i + E.t3, T.p3i + E.f3, -46, 0.04);
s("sfx/whoosh-short.mp3", T.envia, 0, { techo: -44, vel: 1.2 }); pop(T.envia + 0.04, -44);
// P3w · Lucas se asoma (tela de la campera) · "¿Le cobraste?" · P3a "Le deseé…" · deja el celular (plástico)
tela(T.p3w - 0.1, -46);
voz("l1", T.l1, -1);
voz("a3", T.a3, -1);
s("sfx/madera-golpe.wav", T.deja + 0.35, 0, { techo: -48, lp: 2500 });
// P3c · vibra + notificación; el audio de Marcelo · P3e Lucas se va (pasitos) · stinger
vibra(T.vib, -34); noti(T.vib + 0.06, -40);
voz("m5", T.m5, 0);
for (let i = 0; i < 4; i++) s(`sfx/paso-${i}.wav`, T.p3e + 0.35 + i * 0.32, 0, { techo: -47, dur: 0.25, fin: 0.08 });
// ---- cartel ----
s("sfx/whoosh-cinematic.mp3", P1 - 0.12, 0, { techo: -37 });
s("sfx/stinger.wav", P1 - 0.17, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", r2(P1 + 0.45), 0, { desde: 4.0, dur: r2(P2 - P1 - 0.45), fi: 0.15, fin: 0.3, techo: -40 });
for (const d of [0.12, 0.45, 1.15, 1.45]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -47 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.6, fin: 0.8, techo: -38, duck: [[r2(P2 + 0.3), r2(T.q2 - 0.1), 0.25], [r2(T.q3b), r2(DUR), 0.2]], sube: [[r2(T.q2 - 0.2), r2(T.q3b + 0.2), Number(process.env.SUBE ?? 0.04)]] });   // r1 (sonido): Q2+Q3 van sin voz: la música sube ahí
// la panadería: el ventilador del horno, bajo · el estudio de día: zumbido y calle (desde Q2)
s("sfx/ventilador.wav", P2, 0, { loop: true, dur: r2(T.q2 - P2 + 0.05), fi: 0.2, fin: 0.15, techo: -52, lp: 1200 });
s("sfx/zumbido-largo.wav", T.q2, 0, { loop: true, dur: r2(DUR - T.q2), fi: 0.15, fin: 0.3, techo: -54, lp: 700 });
s("sfx/calle.wav", T.q2, 0, { loop: true, desde: 6, dur: r2(DUR - T.q2), fi: 0.15, fin: 0.3, techo: -54, lp: 900 });
// Q1 · vibra + notificación, Pagar (click), Pagado ✓ (ding), Recibo (pop), el rótulo
vibra(T.vibQ, -42); noti(T.vibQ + 0.06, -45);
wh(T.q1i - 0.04, -50); pop(T.rotDia1 + 0.02, -47);
toque(T.toque, -40); ding(T.pagado, -39); pop(T.recibo, -46);
wh(T.q1m - 0.04, -46);
voz("m6", T.m6, -1);
// Q2 · el viaje al monitor (whoosh), un tick por fila marcada, ticks del contador, el rótulo
wh(T.q2 - 0.05, -46);
for (const f of [T.f1, T.f2, T.f3]) { tick(f, -45); s("sfx/ping.mp3", f + 0.02, 0, { techo: -50 }); }
for (let i = 0; i < 10; i++) tick2(T.q2 + 0.42 + i * 0.14, -51 + (i % 2));
pop(T.rotMarca + 0.02, -47);
// Q3 · el renglón del recordatorio, el mensaje que sale volando (whoosh corto agudo), Héctor paga (ding), el rótulo
wh(T.q3 - 0.05, -48); pop(T.recRow, -47);
s("sfx/whoosh-short.mp3", T.envio, 0, { techo: -44, vel: 1.25 }); pop(T.rotRec + 0.02, -47);
ding(T.hector, -40); tick(T.hector + 0.05, -46);
// Q3b · Día 10, 18:00: el contador 58 (pop), Lucas se asoma (tela), "¿Le cobraste?", "Sí. Y le deseé…", la cadenita (click metálico + interruptor)
wh(T.q3b - 0.05, -46); pop(T.r58 + 0.02, -46);
tela(T.q3b + 0.2, -47);
voz("l1", T.l1b, -1);
wh(T.q3a - 0.03, -48);
voz("a4", T.a4, -1);
// r2 (sonido): sin interruptor: la lámpara no se ve en Q3a y el sonido quedaba tapado por "deseé"
//   // r1 (sonido): la cadenita apaga la lámpara (asoma a la izquierda y cambia la luz)
// Q4 · el mismo encuadre del cuadro 0 (la misma voz), contraplano, Marcelo se lleva un bizcocho
wh(T.q4 - 0.05, -46);
voz("m3", T.m3b, -1);
wh(T.q4c - 0.03, -48);
voz("a5", T.a5, -1);
wh(T.q4i - 0.03, -48); pop(T.q4i + 0.1, -47);
wh(T.q4m - 0.03, -48);
voz("m7", T.m7, -1);
tela(T.toma - 0.1, -50);
// C · el cierre: la tarjeta (pop en HONORARIOS), la línea chica
wh(T.c - 0.06, -48);
voz("a6", T.a6, -1);
pop(T.palabra + 0.02, -44); pop(T.cierre + 0.05, -46);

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
// el bus suma +6 dB antes del limitador: el techo se cumple DESPUÉS del bus (por eso -6); OFF corre los techos para que
// los niveles finales queden donde estaban en contable-consultas (sin compresor en el bus)
const OFF = Number(process.env.OFF ?? 6.9);
const ganancia = ([f, , db, o]) => {
  if (o.voz) return db;
  const L = lufsTramo(f, o);
  const tope = f.startsWith("bgm/") ? TECHO + 1.5 : TECHO;
  return r2(Math.min(db, Math.min(o.techo ?? tope, tope) + OFF - 6 - L.M, (o.pico ?? PICO) + OFF - L.pk)); };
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
    if (o.pan) c += `,pan=stereo|c0=${r2(Math.min(1, 1 - o.pan))}*c0|c1=${r2(Math.min(1, 1 + o.pan))}*c1`;
    if (o.voz) c += ",acompressor=threshold=-28dB:ratio=5:attack=3:release=100:makeup=4,alimiter=limit=0.34:attack=1.5:release=40:level=false";
    c += `,volume=${ganancia(x)}dB`;
    for (const [a0, b0, k] of o.duck || []) { if (!k) continue; const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1-${k}*clip((t-${a})/0.4,0,1)*clip((${b}-t)/0.4,0,1)':eval=frame`; }
    for (const [a0, b0, k] of o.sube || []) { const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1+${k}*clip((t-${a})/0.4,0,1)*clip((${b}-t)/0.4,0,1)':eval=frame`; }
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
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB", "-ar", "48000", "-c:a", "pcm_f32le", "assets/audio/mezcla-bus.wav"]);
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  const OBJ = Number(process.env.OBJ ?? -14);
  const medirI = (f) => Number([...execSync(`ffmpeg -hide_banner -i ${f} -af ebur128 -f null - 2>&1`).toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  let gan = r2(OBJ - medirI("assets/audio/mezcla-bus.wav"));
  let usada = gan;
  for (let k = 0; k < 2; k++) {
    usada = gan;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=0.63:attack=1:release=50:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
    gan = r2(gan + (OBJ - medirI("assets/audio/mezcla.wav")));
  }
  fs.writeFileSync("assets/audio/ganancia.txt", String(usada));   // medir.py le suma los +6 del bus
  fs.unlinkSync("assets/audio/mezcla-bus.wav"); fs.unlinkSync("assets/audio/mezcla-cruda.wav");
}

// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 20 + i, 1)).join("\n");
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 1100px";   // el iris se abre desde el mostrador de la panadería (Q1)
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
      <div id="precarga">Honorarios</div>
      <div id="precarga2">Honorarios</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde la panadería
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(T));
