// Genera todo contable-certificado desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las
//     voces (bocas) y CORTE (los silencios internos de las líneas en dos o tres tiempos)
//   - compositions/*.html: la capa plana de arriba (ESTUDIOS CONTABLES del cuadro 0, los chips de día y hora, el cartel
//     "Un sistema más tarde…", "Comentá CERTIFICADO" y la línea chica final); las burbujas, los audios de Gustavo, los
//     rótulos y el aviso son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/contable-honorarios. LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además
// stems voz / resto. SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): g1 Gustavo (audio) "Adri, hoy cobro lo de la licitación. ¿Me mandás el
// certificado del BPS?" (se reusa en Q3) · a1 Adriana "¡Ya te lo mando!" · a2 "Lucas, ¿el certificado de Gustavo?" · l1
// Lucas "En el mail. O en la carpeta. O en el celular." · a3 "Lo encontré." · a4 "Venció el dos." · g2 (audio) "¡Dale,
// Adri! Ya estoy en la ventanilla." · nar "Un sistema más tarde." · l2 "Lo de Gustavo vence en diez días." · a5
// "Renovalo. Está todo listo." · a6 "Ya te lo mandé." · g3 (audio) "¡Cobré, Adri! ¿Cómo hiciste?" · a7 "Lo encontré." ·
// l3 "Y no venció." · a8 "Comentá CERTIFICADO y te mando cómo funciona para tu estudio."
const VOCES = ["g1", "g1c", "a1", "a2", "l1", "a3", "a4", "g2", "l2", "a5", "a6", "g3", "a7", "l3", "a8"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { a8: JSON.parse(fs.readFileSync("assets/voice/palabras-a8.json", "utf8")) };
const T = {};
const ALIAS = { g1b: "g1c" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function silencios(k, umbral = -38, d = 0.08) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=${umbral}dB:d=${d} -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  return ini.map((a, i) => [a, fn[i]]).filter(([a, b]) => b !== undefined && a > 0.05 && b < LEN[k] - 0.05);
}
const corteVoz = (k) => { const s = silencios(k); if (!s.length) return r2(LEN[k] * 0.45); const m = s.reduce((p, q) => (q[1] - q[0] > p[1] - p[0] ? q : p)); return r2(m[1] - 0.02); };
const CORTE = Object.fromEntries(["a5"].map((k) => [k, corteVoz(k)]));
{ // Lucas enumera en tres tiempos: los dos silencios más largos, en orden
  const s = silencios("l1", -36, 0.06).sort((p, q) => (q[1] - q[0]) - (p[1] - p[0])).slice(0, 2).sort((p, q) => p[0] - q[0]);
  CORTE.l1b = s[0] ? r2(s[0][1] - 0.02) : r2(LEN.l1 * 0.3); CORTE.l1c = s[1] ? r2(s[1][1] - 0.02) : r2(LEN.l1 * 0.62);
}
// ---- parte 1 ----
// P1 · cuadro 0: ESTUDIOS CONTABLES + "Jueves, 11:40."; Adriana con el celular; el audio de Gustavo ya asomando
T.vib = 0.0; T.g1 = 0.15;
// P1b · push-in: "¡Ya te lo mando!"
T.p1i = r2(T.g1 + 2.33);   // (r1) inserto del celular en sus manos en "¿Me mandás…" (el plano del cuadro 0 ya no dura 4,6 s)
T.p1b = r2(fin("g1") + 0.04); T.a1 = r2(T.p1b + 0.1);
// P2 · el buscador del correo: "certificado" → 214 resultados · rótulo
T.p2 = r2(fin("a1") + 0.12); T.tip0 = r2(T.p2 + 0.12); T.tip1 = r2(T.p2 + 0.62); T.res = r2(T.p2 + 0.72); T.r214 = r2(T.p2 + 0.9);
// P2b · se da vuelta hacia Lucas: "Lucas, ¿el certificado de Gustavo?"
T.p2b = r2(T.p2 + 1.38); T.a2 = r2(T.p2b + 0.12);
// P2l · Lucas enumera: "En el mail." · P2c la carpeta · P2t el celular
T.p2l = r2(fin("a2") + 0.06); T.l1 = r2(T.p2l + 0.1);
T.p2c = r2(T.l1 + CORTE.l1b - 0.06); T.p2t = r2(T.l1 + CORTE.l1c - 0.06);
// P3 · Adriana en el monitor: "Lo encontré." · P3i el PDF: la cámara baja a la fecha, cae el sello · "Venció el dos."
T.p3 = r2(fin("l1") + 0.22); T.a3 = r2(T.p3 + 0.14);
T.p3i = r2(fin("a3") + 0.05); T.sello = r2(fin("a3") + 0.62); T.a4 = r2(fin("a3") + 0.85);
// P3v · la ventanilla: Gustavo, contento, grabando el audio · P3e Adriana cierra los ojos; la plata
T.p3v = r2(fin("a4") + 0.5); T.g2 = r2(T.p3v + 0.28);
T.p3e = r2(fin("g2") + 0.1);
const P1 = r2(T.p3e + 1.42);   // (r2) el rótulo de la plata se lee 1,4 s                                  // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.12));
// ---- parte 2 ----
// Q1 · Día 22, 9:00: el aviso salta del monitor de Lucas: "Lo de Gustavo vence en diez días." · Q1a "Renovalo. Está todo
// listo." (el aviso se da vuelta: el trámite listo, tres tildes, Renovado ✓)
T.aviso = r2(P2 + 0.3); T.l2 = r2(P2 + 0.62);
T.q1a = r2(fin("l2") + 0.08); T.a5 = r2(T.q1a + 0.1);
T.flip = r2(T.a5 + CORTE.a5 - 0.05); T.tk1 = r2(T.flip + 0.42); T.tk2 = r2(T.tk1 + 0.2); T.tk3 = r2(T.tk2 + 0.2); T.q1l = r2(fin("a5") + 0.08);   // (r1) Lucas teclea la renovación (lo hace él, no el sistema)
T.renov = r2(T.q1l + 0.55);
// Q2 · el legajo de Gustavo (los documentos con su fecha) · Q2b "Vencen este mes": por renovar 9 → 0
T.q2 = r2(T.renov + 0.55); T.q2b = r2(T.q2 + 1.6);
// Q3 · Otro jueves, 11:40 (el encuadre del cuadro 0): el mismo audio · Q3b "Ya te lo mandé." · Q3i el PDF sale por el chat
T.f0 = r2(T.q2b + 0.3); T.fpaso = 0.36;   // (r1) el panel baja de a uno, con quién lo renovó
T.q3 = r2(T.q2b + 1.95); T.g1b = r2(T.q3 + 0.1);   // (r1) el callback solo con "¿Me mandás el certificado del BPS?"
T.q3m = r2(T.g1b + 0.62);   // corte al monitor: el cursor va a "Enviar al cliente"
T.envia = r2(fin("g1b") - 0.08);
T.q3b = r2(fin("g1b") + 0.12); T.a6 = r2(T.q3b + 0.1);
T.q3i = r2(fin("a6") + 0.05); T.docA = r2(T.q3i + 0.18);
// Q4 · la ventanilla: le llega el certificado, cobra · "¡Cobré, Adri! ¿Cómo hiciste?"
T.q4 = r2(T.q3i + 1.2); T.rOk = r2(T.q4 + 0.3); T.g3 = r2(T.q4 + 0.6);
// Q4b · el estudio: "Lo encontré." · "Y no venció."
T.q4b = r2(fin("g3") + 0.1); T.a7 = r2(T.q4b + 0.12);   // (r1) el remate en dos planos: Adriana · Lucas
T.q4l = r2(fin("a7") + 0.15); T.l3 = r2(T.q4l + 0.1);
// C · Adriana a cámara: "Comentá CERTIFICADO…" (J-cut: arranca 0,3 s antes del corte)
T.a8 = r2(fin("l3") + 0.1);
const iPal = PAL.a8.findIndex((w) => /certificado/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.a8 + (iPal >= 0 ? PAL.a8[iPal].start : 0.3) - 0.04);
const DUR = Math.ceil((Math.ceil((fin("a8") + 0.12) * 30) / 30) * 1e4) / 1e4;
T.c = r2(DUR - 2.95);   // (r2) cierre de 2,95 s: "Comentá" arranca sobre el plano de Lucas (J-cut) y la tarjeta entra recién con el corte a Adriana
T.cierre = r2(Math.max(T.palabra + 0.9, DUR - 1.6));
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
  const id = "s00-rubro", ini = 0, dur = r2(T.p1i);   // r1: corta seco con el plano (antes quedaba un cuadro fantasma sobre P1c)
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
      <div class="chip">Jueves, 11:40.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
`,
  });
}
// los chips de día y hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", P2 + 0.02, T.q1a, "Día 22, 9:00."],
  ["s02-chip", T.q3, T.q3b, "Otro jueves, 11:40."],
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
    P .texto { position: absolute; left: 0; right: 0; top: 760px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 132px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 136px; margin-top: 16px; }
    P .linea.c { font-size: 132px; margin-top: 20px; }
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
        ${lin("b", ["Un", "sistema"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.04 : 0.95 + (i - nAB) * 0.04;   // "más tarde…" entra cuando el narrador dice "más"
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
  const id = "s10-palabra", ini = r2(T.a8 - 0.02), dur = r2(DUR - ini + 0.1);   // (r3 de la revisión final) entra con "Comentá" sobre el plano de Lucas (le tapa solo el pecho)
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 44px; right: 44px; top: 1150px; padding: 14px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 86px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 108px/1.1 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>CERTIFICADO</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu estudio</div></div>`,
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
    P .caja { position: absolute; left: 44px; right: 44px; top: 1525px; padding: 10px 10px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 50px/1.18 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Legajo de clientes con aviso</div><div class="a">de vencimientos</div><div class="b">scalerics.com</div></div>`,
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
const papel = (t, techo = -44) => s("sfx/k-page-turn.wav", t, 0, { techo });
// ---- parte 1 ----
// el estudio de mañana (zumbido bajo, la calle lejana) y la música de la serie (pizzicato), que baja en la pausa de "Lo
// encontré." → "Venció el dos." y se corta seca en el stinger
s("sfx/zumbido-largo.wav", 0, 0, { loop: true, dur: r2(T.p3v + 0.05), fi: 0.05, fin: 0.1, techo: -52, lp: 700 });
s("sfx/calle.wav", 0, 0, { loop: true, dur: r2(T.p3v + 0.05), fi: 0.05, fin: 0.15, techo: -52, lp: 900 });
s("bgm/pizzicato.wav", 0, 0, { loop: true, desde: 2.0, dur: r2(P1 + 0.02), fi: 0.3, fin: 0.03, techo: -38.6, duck: [[r2(fin("a3") - 0.1), r2(T.p3v + 0.1), 0.85], [r2(T.p3e - 0.1), r2(P1), 0.4]] });
// la ventanilla: murmullo de sala de espera
s("sfx/salon.wav", T.p3v, 0, { loop: true, desde: 5, dur: r2(T.p3e - T.p3v + 0.05), fi: 0.05, fin: 0.05, techo: -50, lp: 1500 });
s("sfx/zumbido-largo.wav", T.p3e, 0, { loop: true, dur: r2(P1 - T.p3e), fi: 0.05, fin: 0.05, techo: -54, lp: 700 });
// P1 · vibra el celular + notificación; el audio de Gustavo · P1b "¡Ya te lo mando!"
vibra(T.vib + 0.02, -40); noti(T.vib + 0.06, -44);
voz("g1", T.g1, 0);
wh(T.p1i - 0.04, -48); wh(T.p1b - 0.04, -50);
voz("a1", T.a1, -1);
// P2 · el corte al monitor; una tecla por letra de "certificado"; los resultados (un tick por fila); el rótulo (glitch)
wh(T.p2 - 0.04, -46);
for (let i = 0; i < 11; i++) tecla(T.tip0 + (i * (T.tip1 - T.tip0)) / 11, -55 - (i % 2) * 2);
tecla(T.res - 0.08, -50);
for (let i = 0; i < 5; i++) tick(T.res + i * 0.07, -51 + (i % 2));
s("sfx/glitch-1.mp3", T.r214, 0, { techo: -51, dur: 0.25, fin: 0.1 });
// P2b · la silla gira hacia Lucas · "Lucas, ¿el certificado de Gustavo?"
wh(T.p2b - 0.04, -48); silla(T.p2b + 0.02, -46);
voz("a2", T.a2, -1);
// P2l · Lucas · P2c la carpeta se abre y los papeles saltan · P2t el celular: el chat que pasa rápido
wh(T.p2l - 0.04, -48);
voz("l1", T.l1, -1);
wh(T.p2c - 0.03, -48); s("sfx/cruje.wav", T.p2c + 0.42, 0, { techo: -46 }); papel(T.p2c + 0.6, -44); papel(T.p2c + 0.78, -46);
wh(T.p2t - 0.03, -48); for (let i = 0; i < 9; i++) tick2(T.p2t + 0.08 + i * 0.08, -50 + (i % 2));
// P3 · el clic que abre el PDF · "Lo encontré." · la cámara baja (whoosh suave) · el sello: golpe seco · "Venció el dos."
wh(T.p3 - 0.04, -48); s("sfx/click-soft.mp3", T.p3 + 0.05, 0, { techo: -44 });
voz("a3", T.a3, -1);
wh(T.p3i - 0.03, -50);
s("sfx/madera-golpe.wav", T.sello + 0.1, 0, { techo: -36 }); s("sfx/impact-bass-1.mp3", T.sello + 0.1, 0, { techo: -42, dur: 0.6, fin: 0.3 });
voz("a4", T.a4, -1);
// P3v · el turnero (ding) · el audio de Gustavo · P3e el rótulo de la plata
wh(T.p3v - 0.04, -46); s("sfx/campanita.wav", T.p3v + 0.08, 0, { techo: -44 });
voz("g2", T.g2, 0);
wh(T.p3e - 0.03, -48); s("sfx/glitch-1.mp3", T.p3e + 0.08, 0, { techo: -46, dur: 0.25, fin: 0.1 });
// ---- cartel ----
s("sfx/whoosh-cinematic.mp3", P1 - 0.12, 0, { techo: -37, dur: 1.6, fin: 0.5 });
s("sfx/stinger.wav", P1 - 0.17, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", r2(P1 + 0.45), 0, { desde: 4.0, dur: r2(P2 - P1 - 0.85), fi: 0.15, fin: 0.45, techo: -40 });
for (const d of [0.1, 0.3, 0.95, 1.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -53 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.6, fin: 0.8, techo: -38, duck: [[r2(P2 - 0.4), r2(T.l2 + 0.6), 0.6], [r2(T.l2 + 0.2), r2(T.q2 - 0.1), 0.2], [r2(T.q3 - 0.4), r2(T.g1b + LEN.g1c), 0.55], [r2(T.g1b + LEN.g1c), r2(DUR), 0.2]], sube: [[r2(T.renov + 0.2), r2(T.q3 - 0.5), Number(process.env.SUBE ?? 0)]] });
s("sfx/zumbido-largo.wav", P2, 0, { loop: true, dur: r2(T.q4 - P2), fi: 0.15, fin: 0.1, techo: -54, lp: 700 });
s("sfx/calle.wav", P2, 0, { loop: true, desde: 6, dur: r2(T.q4 - P2), fi: 0.15, fin: 0.1, techo: -54, lp: 900 });
s("sfx/salon.wav", T.q4, 0, { loop: true, desde: 15, dur: r2(T.q4b - T.q4 + 0.05), fi: 0.05, fin: 0.05, techo: -50, lp: 1500 });
s("sfx/zumbido-largo.wav", T.q4b, 0, { loop: true, dur: r2(DUR - T.q4b), fi: 0.05, fin: 0.3, techo: -54, lp: 700 });
// Q1 · el aviso salta del monitor (notificación + pop) · "Lo de Gustavo…" · Q1a "Renovalo…" · el aviso se da vuelta, tres tildes, Renovado ✓
noti(T.aviso - 0.02, -53);
voz("l2", T.l2, -1);
wh(T.q1a - 0.04, -48);
voz("a5", T.a5, -1);
s("sfx/whoosh-short.mp3", T.flip, 0, { techo: -46, vel: 1.2 });
for (const k of [T.tk1, T.tk2, T.tk3]) tick(k, -44);
wh(T.q1l - 0.04, -48); for (let x = T.q1l + 0.08; x < T.renov - 0.05; x += 0.07) tecla(x, -53);
ding(T.renov, -45);
// Q2 · el legajo (whoosh, un tick por fila) · el panel (tick por fila renovada + ticks del contador) · el rótulo
wh(T.q2 - 0.05, -50);
for (let i = 0; i < 4; i++) tick(T.q2 + 0.35 + (i * 0.6) / 4, -51);
pop(T.q2 + 0.42, -51);
wh(T.q2b - 0.05, -51);
for (let i = 0; i < 3; i++) { tick(T.f0 + i * T.fpaso, -54); s("sfx/ping.mp3", T.f0 + i * T.fpaso + 0.02, 0, { techo: -55 }); }
// Q3 · el mismo encuadre del cuadro 0 y el mismo audio · "Ya te lo mandé." · el PDF sale (click + whoosh agudo + pop)
wh(T.q3 - 0.05, -46); vibra(T.q3 + 0.02, -42); noti(T.q3 + 0.06, -45);
voz("g1c", T.g1b, 1.5);
wh(T.q3m - 0.04, -48); toque(T.envia, -40); ding(T.envia + 0.12, -42);
wh(T.q3b - 0.04, -50);
voz("a6", T.a6, -1);
wh(T.q3i - 0.03, -48); s("sfx/whoosh-short.mp3", T.docA - 0.05, 0, { techo: -44, vel: 1.25 }); pop(T.docA + 0.02, -44);
// Q4 · la ventanilla: vibra el celular de Gustavo, el turnero, "cobrada ✓" (ding) · "¡Cobré, Adri!"
wh(T.q4 - 0.04, -46); vibra(T.q4 + 0.05, -44); s("sfx/campanita.wav", T.q4 + 0.2, 0, { techo: -44 }); ding(T.rOk + 0.02, -40);
voz("g3", T.g3, 0);
// Q4b · "Lo encontré." · "Y no venció."
wh(T.q4b - 0.04, -48);
voz("a7", T.a7, -1);
wh(T.q4l - 0.04, -48);
voz("l3", T.l3, -1);
// C · el cierre: la tarjeta (pop en CERTIFICADO), la línea chica
wh(T.c - 0.06, -48);
voz("a8", T.a8, -1);
pop(T.a8 + 0.0, -44); pop(T.cierre + 0.05, -46);   // (r1) el pop cae cuando aparece CERTIFICADO (con la tarjeta)

// (r1) un pop chico por burbuja de diálogo
for (const k of ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "l3"]) pop(T[k] - 0.04, -49);
pop(T.l1 - 0.04, -49); pop(T.p2c, -50); pop(T.p2t, -50);
// (r1) la música baja sola debajo de cada voz (la cama y los efectos subieron SUBIR dB)
for (const x of S) if (x[0].startsWith("bgm/")) { x[3].duck = [...(x[3].duck || []), ...VOZ.map(([a, b]) => [r2(a + 0.6), r2(b - 0.55), Number(process.env.DUCK ?? 0)])]; }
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
const SUBIR = Number(process.env.SUBIR ?? 1.5);   // (r1) cama y efectos +6 dB (estaban 20-25 LU debajo de la voz); nunca por encima de -31,5
const ganancia = ([f, , db, o]) => {
  if (o.voz) return db;
  const L = lufsTramo(f, o);
  // (r1) la cama (música y ambientes en loop) sube SUBIR dB; los efectos sueltos más bajos (techo ≤ -46) suben 3 dB; los acentos quedan
  const sube = f.startsWith("bgm/") ? SUBIR : o.loop ? Number(process.env.SUBIR_AMB ?? 4) : (o.techo ?? TECHO) <= -50 ? 2 : 0;
  const tope = Math.min(-31.5, (f.startsWith("bgm/") ? TECHO + 1.5 : TECHO) + sube);
  return r2(Math.min(db, Math.min((o.techo ?? tope) + sube, tope) + OFF - 6 - L.M, (o.pico ?? PICO) + sube + OFF - L.pk)); };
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
const IRIS_C = "540px 1480px";   // (r1) el iris se abre desde la camisa celeste de Lucas (antes, sobre su pelo)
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
      <div id="precarga">Certificado</div>
      <div id="precarga2">Certificado</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(T));
