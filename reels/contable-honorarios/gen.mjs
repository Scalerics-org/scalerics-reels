// Genera todo contable-quien-presento desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las
//     voces (bocas) y CORTE (el silencio interno de las líneas en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (ESTUDIOS CONTABLES del cuadro 0, los chips de día y hora, el chip
//     rojo de la multa, el cartel "Un sistema de vencimientos más tarde…", "Comentá VENCIMIENTOS" y la línea chica final);
//     las burbujas, los rótulos y el comprobante son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/contable-consultas (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija; VER=portada: la cámara del fondo de la portada.
// CON_A5=1: con la línea de Adriana en Q1 ("Fernández: Lucas. El BPS: Belén."; sin ella por largo, decisión del coordinador)
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): f1 Fernández (teléfono) "Adriana, ¿lo mío no vencía el dieciocho?" (se
// reusa en Q4) · a1 Adriana "¿Lo de Fernández lo presentaste vos?" · l1 Lucas "Yo pensé que vos." · b1 Belén "Yo pensé
// que vos." · a2 "Acá dice yo. ¿Quién es yo?" · l2 "Depende de quién lo abra." · a3 "Fernández, el recargo lo pagamos
// nosotros." · f2 "¡Gracias, Adriana! ¿Y lo del BPS?" · a4 "El otro." · nar "Un sistema de vencimientos más tarde." ·
// a5 "Fernández: Lucas. El BPS: Belén." (CON_A5) · l3 "Mío." · a6 "Presentado el quince. Te mando el comprobante." · f3
// "¿Y lo del BPS?" · a7 "Belén. El dieciséis." · f4 "¿Y quién me lo presentó?" · l4 "Yo. Lucas." · a8 "Comentá
// VENCIMIENTOS y te mando cómo funciona para tu estudio."
const CON_A5 = !!process.env.CON_A5;
const VOCES = ["f1", "a1", "l1", "b1", "a2", "l2", "a3", "f2", "a4", "a5", "l3", "a6", "f3", "a7", "f4", "l4", "a8"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { a8: JSON.parse(fs.readFileSync("assets/voice/palabras-a8.json", "utf8")) };
const T = {};
const ALIAS = { f1b: "f1" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function corteVoz(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  let mejor = null; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05 && (!mejor || b - a > mejor[1] - mejor[0])) mejor = [a, b]; });
  return mejor ? r2(mejor[1] - 0.02) : r2(LEN[k] * 0.45);
}
const CORTE = Object.fromEntries(["a2", "a5", "a6", "a7", "l4", "f2"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 ----
// P1 · cuadro 0: ESTUDIOS CONTABLES + "Día 19, 9:05."; Adriana con el tubo en la oreja: Fernández
T.f1 = 0.15;
// P1b · tapa el micrófono y gira la silla hacia los dos: "¿Lo de Fernández lo presentaste vos?" (la cámara por encima del hombro)
T.p1b = r2(fin("f1") + 0.04); T.a1 = r2(T.p1b + 0.2);
// P2 · la pelota que rebota: "Yo pensé que vos." · "Yo pensé que vos."
T.p2 = r2(fin("a1") + 0.06); T.l1 = r2(T.p2 + 0.04); T.b1 = r2(fin("l1") + 0.22);
// P3 · Adriana gira el monitor hacia ellos · P3i la planilla: "Acá dice yo. ¿Quién es yo?" · P3m la pausa (se miran) ·
// P3l "Depende de quién lo abra." · P3r Belén asiente: "72 clientes · 3 personas · 1 planilla"
T.p3 = r2(fin("b1") + 0.06); T.p3i = r2(T.p3 + 0.45); T.a2 = r2(T.p3i + 0.08);
T.p3m = r2(fin("a2") + 0.06); T.l2 = r2(fin("a2") + 0.8); T.p3l = r2(T.l2 - 0.12);
T.p3r = r2(fin("l2") + 0.08); T.rot72 = r2(T.p3r + 0.06);
// P4 · vuelve al tubo: "Fernández, el recargo lo pagamos nosotros." · el chip rojo de la multa
T.p4 = r2(T.p3r + 0.85); T.a3 = r2(T.p4 + 0.15); T.rojo = r2(fin("a3") + 0.03);
// P5 · "¡Gracias, Adriana! ¿Y lo del BPS?" · P5i la celda "EL OTRO" · P5c la pausa · "El otro." · P5f se miran · stinger
T.p5 = r2(fin("a3") + 0.25); T.f2 = r2(T.p5 + 0.06);
T.p5i = r2(fin("f2") + 0.05); T.a4 = r2(T.p5i + 0.28 + 0.6); T.p5c = r2(T.a4 - 0.3);
T.p5f = r2(fin("a4") + 0.2);
const P1 = r2(T.p5f + 0.45);                                // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.12));
// ---- parte 2 ----
// Q1 · el mismo encuadre sin post-its · Q1i el tablero: Adriana asigna los tres que faltan (Sin responsable 3 → 0)
T.q1i = r2(P2 + 0.7);
if (CON_A5) { T.a5 = r2(T.q1i + 0.25); T.as1 = r2(T.a5 + CORTE.a5 - 0.25); T.as2 = r2(fin("a5") - 0.15); T.as3 = r2(fin("a5") + 0.3); }
else { T.a5 = -1; T.as1 = r2(T.q1i + 0.35); T.as2 = r2(T.as1 + 0.4); T.as3 = r2(T.as2 + 0.4); }
T.rotNombre = r2(T.as3 + 0.12);
// Q2 · el escritorio de Lucas, día 15: vibra el celular · Q2i el aviso "Es tuyo." · "Mío." · Empezar → En curso → Presentado ✓
T.q2 = r2(T.as3 + 0.9); T.vib = r2(T.q2 + 0.12); T.q2i = r2(T.q2 + 0.5); T.l3 = r2(T.q2i + 0.35);
T.empieza = r2(fin("l3") + 0.22); T.presentado = r2(T.empieza + 0.6); T.rotAviso = r2(T.q2i + 0.15);
// Q3 · el panel del mes en el monitor de Adriana: "Nada queda de nadie"
T.q3 = r2(T.presentado + 0.5); T.rotNada = r2(T.q3 + 0.9);
// Q4 · el mismo llamado del día 19 (callback): "Presentado el quince. Te mando el comprobante." · el comprobante sale ·
// "¿Y lo del BPS?" · "Belén. El dieciséis." · Q4b Belén levanta el pulgar
T.q4 = r2(T.q3 + 1.95); T.f1b = r2(T.q4 + 0.12); T.a6 = r2(fin("f1b") + 0.1);
T.envio = r2(T.a6 + CORTE.a6 - 0.05); T.enviado = r2(T.envio + 0.55);   // (r2) "Enviado ✓" ≥ 0,5 s antes de que salga la tarjeta
T.f3 = r2(fin("a6") + 0.22); T.a7 = r2(fin("f3") + 0.12); T.q4m = r2(T.a6 - 0.08); T.q4w = r2(T.f3 - 0.08); T.q4b = r2(fin("a7") + 0.06);   // (r1) Q4 partido: contraplano en "Presentado…", el corte a Belén después de "El dieciséis."
// Q5 · "¿Y quién me lo presentó?" sobre la fila de Fernández ("Presentado por: Lucas ✓") · Q5l "Yo. Lucas." · rótulo
T.q5 = r2(T.q4b + 0.6); T.f4 = r2(T.q5 + 0.1); T.q5l = r2(fin("f4") + 0.05); T.l4 = r2(T.q5l + 0.15); T.rotYo = r2(fin("l4") + 0.0);
// C · el cierre: Adriana a cámara, cuelga: "Comentá VENCIMIENTOS…"
T.c = r2(T.rotYo + 0.72); T.cuelga = r2(T.c + 0.1); T.a8 = r2(T.c + 0.12);
const iVen = PAL.a8.findIndex((w) => /VENCIMIENTOS/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.a8 + (iVen >= 0 ? PAL.a8[iVen].start : 0.4) - 0.04);
T.comenta = r2(T.a8 - 0.02);
const DUR = Math.ceil((Math.ceil((fin("a8") + 0.12) * 30) / 30) * 1e4) / 1e4;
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

// P1 · el rubro: "ESTUDIOS CONTABLES" enorme arriba (en el recuadro verde), entero desde el cuadro 0, y el chip "Día 19,
// 9:05." debajo; se van cuando Adriana gira (P1b)
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1b + 0.12);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 92px; padding: 22px 4px 30px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 118px/1.12 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 18px; }
    P .sel { position: relative; display: inline-block; padding: 0 18px; margin-top: 6px; }
    P .sel b { position: absolute; inset: -12px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 440px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>ESTUDIOS</em></span></div><div class="tx"><span class="sel"><b></b><em>CONTABLES</em></span></div></div>
      <div class="chip">Día 19, 9:05.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to(q(".caja"), { y: -460, duration: 0.24, ease: "power2.in" }, ${r2(dur - 0.3)});
      tl.to(q(".chip"), { opacity: 0, duration: 0.2, ease: "power1.in" }, ${r2(dur - 0.28)});`,
  });
}
// los chips de día y hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", P2 + 0.02, T.q1i, "Diciembre."],
  ["s02-chip", T.q2, T.q2i, "Día 15, 10:00."],
  ["s03-chip", T.q4, T.q4 + 1.6, "Día 19, 9:05."],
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
// P4 · el chip rojo apagado de la multa (abajo, después de "nosotros"; no tapa la cara)
{
  const id = "s04-multa", ini = T.rojo, dur = r2(T.p5i - 0.05 - T.rojo);   // (r1) ≥ 2,2 s en pantalla
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: auto; bottom: 300px; left: 50%; transform: translateX(-50%); text-align: center; padding: 18px 36px 24px; border-color: ${RED}; }
    P .chip .a { font: 800 50px/1.2 "Lexend", sans-serif; color: ${CR}; }
    P .chip .b { font: 900 104px/1.05 "Lexend", sans-serif; color: ${RED}; margin-top: 4px; }
    P .chip .c { font: 800 50px/1.2 "Lexend", sans-serif; color: ${CR}; margin-top: 4px; }`,
    html: `      <div class="chip"><div class="a">Multa y recargos de Fernández:</div><div class="b">$ 7.300</div><div class="c">los paga el estudio</div></div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.6 }, { scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: true }, 0);`,
  });
}
// el cartel "Un sistema de vencimientos más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del
// canvas. No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraC = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraC).join('<span class="esp"></span>')}</span>`;
  const MAS = 1.25;   // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 660px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 134px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 90px; margin-top: 16px; }
    P .linea.c { font-size: 138px; margin-top: 24px; }
    P .l { display: inline-block; position: relative; color: ${CR}; -webkit-text-stroke: 16px ${NAVY}; paint-order: stroke fill; text-shadow: 0 16px 0 ${NAVY}, 10px 16px 0 ${NAVY}; }
    P .linea.b .l { -webkit-text-stroke: 13px ${NAVY}; text-shadow: 0 12px 0 ${NAVY}, 8px 12px 0 ${NAVY}; }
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
        ${lin("b", ["de", "vencimientos"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.028 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.6, opacity: 0, duration: 0.12, ease: "power2.in" }, ${r2(dur - 0.44)});   // (r1) se va antes de que abra el iris`,
  });
}
// C · "Comentá VENCIMIENTOS" + "y te mando cómo funciona para tu estudio", debajo de la cara de Adriana (arranca sobre "Comentá")
{
  const id = "s10-palabra", ini = r2(Math.max(T.palabra - 0.14, DUR - 3.0)), dur = r2(DUR - ini + 0.1);   // (r2) cubre hasta el último cuadro   // (r1) ≤ 3,0 s
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 44px; right: 44px; top: 1010px; padding: 14px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 86px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 100px/1.1 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>VENCIMIENTOS</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu estudio</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.14);`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1462px; padding: 12px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 42px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cada vencimiento con responsable,</div><div class="a">aviso y comprobante</div><div class="b">scalerics.com</div></div>`,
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
const cero = (t, techo = -38) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -36) => s("sfx/click-soft.mp3", t, 0, { techo });
const tecla = (t, techo = -42) => s("sfx/key-press.mp3", t, 0, { techo, dur: 0.12, fin: 0.04 });
const teclas = (a, b, techo = -44) => { for (let k = 0, x = a; x < b; k++, x += 0.13 + (k % 3) * 0.04) tecla(x, techo - (k % 2) * 2); };
const tick = (t, techo = -42) => s("sfx/k-tick-1.wav", t, 0, { techo });
const wh = (t, techo = -46) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const silla = (t, techo = -42) => s("sfx/silla.wav", t, 0, { techo, dur: 0.55, fin: 0.15 });
const tela = (t, techo = -44) => s("sfx/k-cloth_1.wav", t, 0, { techo, dur: 0.3, fin: 0.1 });
const plastico = (t, techo = -42) => s("sfx/k-plastico.wav", t, 0, { techo });
// ---- parte 1 ----
// el ambiente del estudio (zumbido bajo, la calle lejana) y la música (cama pizzicato, baja antes de "Depende…", se corta
// seca en el stinger)
s("sfx/zumbido-largo.wav", 0, 0, { loop: true, dur: r2(P1 + 0.05), fi: 0.05, fin: 0.1, techo: -52, lp: 700 });
s("sfx/calle.wav", 0, 0, { loop: true, dur: r2(P1 + 0.05), fi: 0.05, fin: 0.1, techo: -52, lp: 900 });
s("bgm/pizzicato.wav", 0, 0, { loop: true, desde: 2.0, dur: r2(P1 - 0.02), fi: 0.3, fin: 0.03, techo: -37, duck: [[r2(T.l2 - 0.55), r2(fin("l2") + 0.2), 0.65], [r2(fin("f2") - 0.35), r2(fin("a4") + 0.1), 0.75]] });
// P1 · la cola del ring, el golpe del rubro; Fernández por el tubo; teclas de fondo
s("sfx/bsb-ring.wav", 0, 0, { desde: 0.45, dur: 0.5, fin: 0.3, techo: -35, hp: 300 });   // (r1) más audible
s("sfx/madera-golpe.wav", 0.25, 0, { techo: -48, lp: 1500 });
voz("f1", T.f1, -2);
teclas(0.3, T.p1b, -50);
// P1b · la mano tapa el tubo (tela), la silla gira (whoosh de la cámara)
tela(T.p1b + 0.05, -44); silla(T.p1b + 0.08, -42); wh(T.p1b + 0.1, -48);
voz("a1", T.a1, -1);
// P2 · las sillas giratorias, un pop por burbuja (el segundo más agudo: el rebote)
silla(T.p2 - 0.05, -44); pop(T.l1 - 0.04, -44); voz("l1", T.l1, -1);
silla(T.b1 - 0.38, -45); s("sfx/pop.mp3", T.b1 - 0.04, 0, { desde: 0.11, techo: -44, vel: 1.18 }); voz("b1", T.b1, -1);
// P3 · gira el monitor (whoosh corto + plástico), la selección de la celda (click)
wh(T.p3 + 0.15, -46); plastico(T.p3 + 0.2, -44); plastico(T.p3 + 0.55, -46);
wh(T.p3i - 0.04, -48); toque(T.p3i + 0.5, -42);
voz("a2", T.a2, -1);
// P3m · la pausa (la música baja); P3l "Depende de quién lo abra."; P3r el rótulo
silla(T.p3m + 0.02, -48);
voz("l2", T.l2, -1);
pop(T.rot72 + 0.02, -44);
// P4 · vuelve al tubo; el chip rojo (glitch suave)
wh(T.p4 - 0.04, -50); voz("a3", T.a3, -1);
s("sfx/glitch-1.mp3", T.rojo, 0, { techo: -46, dur: 0.25, fin: 0.1 });
// P5 · "¡Gracias, Adriana! ¿Y lo del BPS?" · la celda "EL OTRO" (click) · la pausa · "El otro." · stinger
voz("f2", T.f2, -2);
wh(T.p5i - 0.04, -52); toque(T.p5i + 0.2, -45);
voz("a4", T.a4, -1);
silla(T.p5f, -50);
// ---- cartel ----
s("sfx/whoosh-cinematic.mp3", P1 - 0.12, 0, { techo: -37 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", r2(P1 + 0.45), 0, { desde: 4.0, dur: r2(P2 - P1 - 0.45), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });   // (r1) el corte seco del stinger queda solo
for (const d of [0.12, 0.45, 1.25, 1.55]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -47 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.6, fin: 0.8, techo: -38, duck: [[r2(P2 + 0.3), r2(T.l3 - 0.1), 0.25], [r2(fin("l3") + 0.1), r2(T.f1b), 0.25]] });   // (r1) sin pozo: la cama baja apenas donde hay efectos
s("sfx/zumbido-largo.wav", P2, 0, { loop: true, dur: r2(DUR - P2), fi: 0.1, fin: 0.3, techo: -54, lp: 700 });
s("sfx/calle.wav", P2, 0, { loop: true, desde: 6, dur: r2(DUR - P2), fi: 0.1, fin: 0.3, techo: -54, lp: 900 });
// Q1 · el tablero: un tick por asignación (el mouse), "cero" cuando Sin responsable llega a 0
wh(T.q1i - 0.04, -48);
for (const a of [T.as1, T.as2, T.as3]) { s("sfx/click.mp3", a - 0.05, 0, { techo: -47 }); tick(a, -45); }
cero(T.as3 + 0.05, -45); pop(T.rotNombre, -47);
voz("a5", T.a5, -1);
// Q2 · el viaje al escritorio de Lucas (whoosh), vibra + notificación, "Mío.", Empezar (tecla), Presentado ✓ (ding)
wh(T.q2 - 0.05, -47); vibra(T.vib, -43); noti(T.vib + 0.08, -45);
wh(T.q2i - 0.04, -50); pop(T.rotAviso, -46);
voz("l3", T.l3, -1);
tecla(T.empieza, -43); toque(T.empieza + 0.02, -45); ding(T.presentado, -44);
// Q3 · el panel: ticks mientras suben los números; pop del rótulo
wh(T.q3 - 0.04, -48);
for (let i = 0; i < 8; i++) s("sfx/k-tick-2.wav", T.q3 + 0.32 + i * 0.16, 0, { techo: -49 + (i % 2) });
cero(T.q3 + 1.65, -46); pop(T.rotNada, -47);
// Q4 · el mismo llamado (la misma cola del ring), el comprobante sale (whoosh corto) y "Enviado ✓" (notificación)
wh(T.q4 - 0.05, -46);
s("sfx/bsb-ring.wav", T.q4, 0, { desde: 0.5, dur: 0.3, fin: 0.18, techo: -39, hp: 300 });
voz("f1", T.f1b, -2);
voz("a6", T.a6, -1);
wh(T.envio, -48); pop(T.envio + 0.02, -46); noti(T.enviado, -41);   // (r3) +3 dB (cae con voz)
voz("f3", T.f3, -2);
voz("a7", T.a7, -1);
wh(T.q4m - 0.03, -52); wh(T.q4w - 0.03, -54); wh(T.q4b - 0.03, -52); tela(T.q4b - 0.25, -48);
// Q5 · la fila de Fernández se abre (pop) · Lucas levanta la mano (tela) · "Yo. Lucas." · el rótulo
wh(T.q5 - 0.04, -48); pop(T.q5 + 0.08, -44);
voz("f4", T.f4, 0);   // (r1) +2
tela(T.q5l - 0.05, -46); voz("l4", T.l4, 1);   // (r1) +2 pop(T.rotYo, -44);
// C · el cierre: cuelga el tubo (plástico), la tarjeta (pop en VENCIMIENTOS), la línea chica
wh(T.c - 0.06, -48); plastico(T.cuelga + 0.42, -40); s("sfx/k-metal-click.wav", T.cuelga + 0.44, 0, { techo: -48 });
voz("a8", T.a8, -1);
pop(T.comenta + 0.02, -42); pop(T.palabra + 0.02, -44); pop(T.cierre + 0.05, -46);
// la música: duck debajo de cada voz (las ventanas de voz se UNEN antes del duck; duck 0: la cama queda pareja)
const VOZU = VOZ.slice().sort((a, b) => a[0] - b[0]).reduce((acc, [a, b]) => { const u = acc[acc.length - 1]; if (u && a <= u[1]) u[1] = Math.max(u[1], b); else acc.push([a, b]); return acc; }, []);
void VOZU;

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
const OFF = Number(process.env.OFF ?? 8.7);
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
const IRIS_C = "540px 1100px";   // el iris se abre desde el escritorio de Adriana (Q1)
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
      <div id="precarga">Vencimientos</div>
      <div id="precarga2">Vence 18</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde el escritorio de Adriana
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
