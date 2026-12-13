// Genera todo taller-te-transfiero desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (TALLERES MECÁNICOS del cuadro 0, los chips de hora, el cartel "Un
//     sistema más tarde…", "Comentá REPUESTO" y la línea chica final); las burbujas y los rótulos son 3D
//     pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/taller-service (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh):
//   w1 Walter "¿Cuánto es, Óscar?" (se reusa en Q1) · o2 Óscar "Dieciocho mil cuatrocientos." · w3 Walter "Te transfiero." ·
//   o4 Óscar "Nada. Andá con cuidado." (o4b: solo "Andá con cuidado.", Q1) · g5 Graciela "Te transfiero a la noche." ·
//   d6 Daniel "Te transfiero mañana." · m7 Maxi "Jefe, ¿transfirieron?" (se reusa en Q3) · o8 Óscar "Está cargando." ·
//   h9 Hugo "Óscar, son sesenta y cuatro mil." (se reusa en Q4) · o10 Óscar "Te transfiero." (se reusa en Q4) · h11 Hugo
//   "Sos el quinto hoy." · nar "Un cobro automático más tarde." · o13 Óscar "Te llegó al celular." · d14 Daniel "Uh, cierto.
//   Ahí va." · o15 Óscar "Ya cargó. Todos." · h16 Hugo "¿Ya? Sos el primero." · o17 Óscar "Comentá COBRO y te mando…"
const VOCES = ["w1", "o2", "w3", "o4", "o4b", "g5", "d6", "m7", "o8", "h9", "o10", "h11", "o13", "d14", "o15", "h16", "o17"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { o17: JSON.parse(fs.readFileSync("assets/voice/palabras-o17.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const MAS = r2(0.06 + (PAL.nar.find((w) => /más/i.test(w.text ?? w.word ?? ""))?.start ?? 1.0) - 0.08);
const T = {};
const ALIAS = { w1b: "w1", m7b: "m7", h9b: "h9", o10b: "o10" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// los silencios internos de una toma ([inicio, fin]): el más largo parte una línea en dos (la burbuja muestra la segunda
// mitad recién cuando suena)
function silencios(k, n = -38, d = 0.08) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=${n}dB:d=${d} -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k, cual = "largo", n, d) => {
  const L = silencios(k, n, d);
  if (!L.length) return r2(LEN[k] * 0.5);
  const s = cual === "ultimo" ? L[L.length - 1] : cual === "primero" ? L[0] : L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m));
  return r2(s[1] - 0.02);
};
const CORTE = Object.fromEntries(["o4", "d14", "o15", "h16"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 · viernes 27/11, 18:30 ----
// P1 · cuadro 0: Óscar con la orden y la llave, Walter estira la mano: "¿Cuánto es, Óscar?" · P1o contraplano de Óscar:
// "Dieciocho mil cuatrocientos." · P1b "Te transfiero." · P1k inserto: Walter agarra el cartón, Óscar no suelta la llave
// (el piolín tenso) · P1r "Nada. Andá con cuidado." y Walter se va
T.w1 = 0.1; T.o2 = r2(fin("w1") + 0.12); T.p1o = r2(T.o2 - 0.06); T.p1b = r2(fin("o2") + 0.04); T.w3 = r2(fin("o2") + 0.08);
T.p1k = r2(fin("w3") - 0.05); T.agarra = r2(T.p1k + 0.2); T.suelta = r2(T.agarra + 0.72); T.p1r = r2(T.suelta + 0.12); T.o4 = r2(T.p1r + 0.08);
// P2 · el auto se va (bocinazo) · la pizarra "ME TRANSFIEREN" que crece (la mano de Maxi con el marcador, la cámara sigue el
// renglón): Walter · Graciela ("Te transfiero a la noche.") · Daniel ("Te transfiero mañana.") · Sergio · TOTAL $ 71.800 ·
// la cámara se abre: rótulo "De esto, $ 38.600 son repuestos que le debés al proveedor"
T.p2a = r2(fin("o4") + 0.08); T.bocina = r2(T.p2a + 0.1);
T.p2b = T.p2a;   // (r1) sin el plano del auto que se va: el bocinazo suena sobre la pizarra
T.wr0 = r2(T.p2b + 0.08);
T.p2c = r2(T.wr0 + 0.46); T.g5 = r2(T.p2c + 0.06);
T.p2d = r2(fin("g5") + 0.02); T.wr1 = r2(T.p2d + 0.05);
T.p2e = r2(T.wr1 + 0.46); T.d6 = r2(T.p2e + 0.06);
T.p2f = r2(fin("d6") + 0.02); T.wr2 = r2(T.p2f + 0.05); T.wr3 = r2(T.wr2 + 0.48); T.tot = r2(T.wr3 + 0.48);
T.ancho = r2(T.tot + 0.4); T.rotRep = r2(T.ancho + 0.2);
// P3 · sábado 10:00: "Jefe, ¿transfirieron?" · P3i el dedo tira para abajo la app del banco, tres veces · P3o "Está cargando."
T.p3 = r2(T.rotRep + 1.45); T.m7 = r2(T.p3 + 0.1);   // (r2) el rótulo de $ 38.600 se lee ≥ 1,45 s
T.p3i = r2(fin("m7") + 0.08); T.p3o = r2(T.p3i + 0.9); T.o8 = r2(T.p3o + 0.1);
// P4 · lunes 30, 9:00: Hugo ya adentro · P4h "Óscar, son sesenta y cuatro mil." y la factura · rótulo de la cuenta · Óscar
// mira la pizarra (la cámara va a la pizarra y corta ahí) · P4o "Te transfiero." · P4l Hugo saca la libreta · P4i el mismo
// título, escribe "Óscar" (≥ 1,3 s) · P4u "Sos el quinto hoy."
T.p4 = r2(fin("o8") + 0.2); T.p4h = T.p4;   // (r1) Hugo ya adentro (sin el plano de la entrada)
T.h9 = r2(T.p4h + 0.08); T.rotCta = r2(T.h9 + 0.8);
T.mira = r2(fin("h9") + 0.15); T.p4o = r2(T.mira + 0.6); T.o10 = r2(T.p4o + 0.2);
T.p4l = r2(fin("o10") + 0.15); T.p4i = r2(T.p4l + 0.34); T.escribe = r2(T.p4i + 0.15); T.p4u = r2(T.p4i + 1.32); T.h11 = r2(T.p4u + 0.1);
const P1 = r2(fin("h11") + 0.25);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.1));
// ---- parte 2 · el mismo viernes ----
// Q1 · el cuadro 0 · Q1t Óscar toca "Cerrar orden y enviar" · Q1b "¿Cuánto es, Óscar?" / "Te llegó al celular." · Q1w el
// detalle con "Pagar" en el celular de Walter → "Pago recibido" (≥ 0,8 s) · Q1p la tablet: "Pagado ✓" · Q1k la llave pasa de
// una · "Andá con cuidado."
T.q1 = P2; T.q1t = r2(P2 + 0.35); T.tap = r2(T.q1t + 0.42); T.q1b = r2(T.q1t + 0.78); T.w1b = r2(T.q1b + 0.1); T.o13 = r2(fin("w1b") + 0.08);
T.q1w = r2(fin("o13") + 0.05); T.rotQ1 = r2(T.q1w + 0.2); T.paga = r2(T.q1w + 0.55); T.recibido = r2(T.paga + 0.3);
T.q1p = r2(T.recibido + 0.8); T.q1k = r2(T.q1p + 0.45); T.da = r2(T.q1k + 0.4); T.o4b = r2(T.da + 0.05); T.q1r = T.q1k;   // (r2) la llave pasa en el plano a dos
// Q2d · sábado 10:00, al lado de su camioneta: el recordatorio a Daniel: "Uh, cierto. Ahí va." y paga (sin el plano de
// Graciela en la silla: ella pasa a "Pagado" en el panel)
T.q2d = r2(fin("o4b") + 0.15); T.d14 = r2(T.q2d + 0.3); T.dpaga = r2(T.d14 + CORTE.d14 - 0.28); T.rotQ2 = r2(T.q2d + 0.2);   // (r3) toca "Pagar" antes de "Ahí va.": "Pago recibido ✓" se lee ≥ 0,7 s
// Q3 · "Jefe, ¿transfirieron?" · Q3t el panel "Por cobrar" baja con cada tilde: "Ya cargó. Todos." · Q3b Maxi borra el título
T.q3 = r2(Math.max(fin("d14") + 0.2, T.rotQ2 + 1.3)); T.m7b = r2(T.q3 + 0.04);
// (r3) un tilde cada 0,3 s desde 0,2 (TILDES, también en tres.js vía T.tildes): el "$ 0" verde queda ≥ 1 s; "Todos." cae con el $ 0
const TILDES = [0.2, 0.5, 0.8, 1.1]; T.tildes = TILDES;
T.q3t = r2(fin("m7b") + 0.05); T.cero = r2(T.q3t + TILDES[3]); T.o15 = r2(T.cero - CORTE.o15);
T.q3b = r2(Math.max(fin("o15") + 0.1, T.cero + 1.0)); T.q4 = r2(T.q3b + 0.6);
// Q4 · lunes 30, 9:00: "Óscar, son sesenta y cuatro mil." / "Te transfiero." con el celular · Q4t toca "Confirmar" · Q4n le
// llega a Hugo (≥ 1,2 s quieta) · Q4h "¿Ya? Sos el primero." · Q4l tacha "Óscar" en la libreta
T.h9b = r2(T.q4 + 0.15); T.o10b = r2(fin("h9b") + 0.08); T.q4t = r2(T.o10b + 0.28); T.transf = r2(T.q4t + 0.4);
T.q4n = r2(T.transf + 0.4); T.noti = r2(T.q4n + 0.2); T.q4h = r2(T.noti + 1.2); T.h16 = r2(T.q4h + 0.05);
T.q4l = r2(fin("h16") + 0.1);
// C · Óscar a cámara: "Comentá COBRO…"
T.c = r2(T.q4l + 0.69); T.o17 = r2(T.c + 0.0);   // (r2) el tachado completo ≥ 0,4 s
const iCom = PAL.o17.findIndex((w) => /COBRO/i.test(w.word ?? w.w ?? w.text ?? ""));
T.palabra = r2(T.o17 + Math.max(0.3, (PAL.o17[iCom >= 0 ? iCom : 1].start ?? PAL.o17[iCom >= 0 ? iCom : 1].a) - 0.05));
const DUR = Math.ceil((Math.ceil((T.o17 + LEN.o17 + 0.24) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.6));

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
    P .chip.verde { color: ${G}; border-color: ${G}; }`;

// P1 · el rubro: "TALLERES / MECÁNICOS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema),
// entero desde el cuadro 0, y el chip "Viernes, 18:30." debajo; se van con el inserto de la llave
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1k);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 78px; padding: 18px 4px 26px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 118px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 14px; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 420px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>TALLERES</em></span></div><div class="tx"><span class="sel"><b></b><em>MECÁNICOS</em></span></div></div>
      <div class="chip">Viernes, 18:30.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", r2(T.p3), r2(T.p3i), "Sábado, 10:00.", ""],
  ["s02-chip", r2(T.p4), r2(T.p4 + 1.2), "Lunes 30, 9:00.", "rojo"],
  ["s03-chip", r2(T.q1 + 0.02), r2(T.q1t), "Viernes, 18:30.", ""],
  ["s05-chip", r2(T.q2d), r2(T.q2d + 1.2), "Sábado, 10:00.", "verde"],
  ["s06-chip", r2(T.q4), r2(T.q4t), "Lunes 30, 9:00.", "verde"],
];
for (const [id, ini0, fin0, txt, cls] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}
// (r1) el cartel "Un link de pago más tarde…" con audio nuevo del narrador (Rasalgethi) (time card de dibujito, de marca, hecho de cero; como el de contable-honorarios, con
// la misma toma del narrador). Va DEBAJO del canvas. No dice "Scalerics".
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
        ${lin("a", ["Un", "link"])}
        ${lin("b", ["de", "pago"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : ${MAS} + (i - nAB) * 0.03;   // "más tarde…" entra cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.42)});   // se va antes de que abra el iris`,
  });
}
// C · "Comentá COBRO" + "y te mando cómo funciona para tu taller", debajo de la cara de Óscar
{
  const id = "s10-palabra", ini = r2(T.o17 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 100px; right: 100px; top: 1010px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 130px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 26px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>COBRO</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu taller</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.o17 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.o17 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1475px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">El cobro de tu taller, automático:</div><div class="a">detalle, link de pago y recordatorio</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /calle/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.4)]); };
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
const marcador = (t, d = 0.45, techo = -40) => s("sfx/bsb-marcador.wav", t, 0, { desde: 0.65, dur: d, fi: 0.03, fin: 0.08, techo });
// ---- parte 1 ----
calle(0, P1 + 0.02, -47);
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p3 + 0.02), fin: 0.1, techo: -38 });
voz("w1", T.w1); voz("o2", T.o2); voz("w3", T.w3);
s("sfx/papel.wav", T.o2 - 0.15, 0, { dur: 0.3, fin: 0.1, techo: -45 });                      // la orden de papel
// P1k · el tironcito: la llave tintinea, el piolín se tensa; la suelta
whoosh(T.p1k - 0.04, -46);
s("sfx/llaves.wav", T.agarra, 0, { dur: 0.35, fin: 0.1, techo: -40 });
s("sfx/k-cloth_1.wav", T.agarra + 0.18, 0, { techo: -42, vel: 1.2 });
s("sfx/llaves.wav", T.suelta - 0.02, 0, { desde: 0.2, dur: 0.4, fin: 0.12, techo: -40 });
voz("o4", T.o4, 0.5);   // (r1) +1,5 dB
// P2 · el auto se va: puerta, motor, bocinazo de saludo
s("sfx/puerta-auto.wav", T.p2a + 0.05, 0, { techo: -47, dur: 0.4, fin: 0.1 });   // (r1) fuera de cuadro
s("sfx/auto-pasa.wav", T.p2a + 0.25, 0, { dur: 0.45, fi: 0.05, fin: 0.2, techo: -47, lp: 1800 });
s("sfx/bocina.wav", T.bocina, 0, { techo: -45, lp: 3000, dur: 0.3, fin: 0.08 }); s("sfx/bocina.wav", T.bocina + 0.24, 0, { techo: -46, lp: 3000, dur: 0.3, fin: 0.1 });   // (r1) fuera de cuadro, más baja   // (r0) -2 dB: daba -30,7 sin voz
// la pizarra: el marcador en cada renglón y en el total
for (const t of [T.wr0, T.wr1, T.wr2, T.wr3]) marcador(t, 0.42, t === T.wr0 ? -44 : -40);
marcador(T.tot, 0.5, -39);
whoosh(T.p2b - 0.04, -47); whoosh(T.p2d - 0.04, -47); whoosh(T.p2f - 0.04, -47);
voz("g5", T.g5); voz("d6", T.d6, 0.5);   // (r1) d6 +1,5 dB
s("sfx/motor.mp3", T.p2e - 0.05, 0, { desde: 1.2, dur: r2(LEN.d6 + 0.3), fi: 0.08, fin: 0.2, techo: -47, lp: 1500 });   // (r1) la camioneta de Daniel en marcha
s("sfx/glitch-1.mp3", T.rotRep + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 });
// P3 · sábado: el mate, la app del banco (un tic por tirón del pulgar)
s("bgm/pizzicato.wav", T.p3 - 0.02, 0, { desde: 1.0, dur: r2(T.p4 - T.p3 + 0.1), fi: 0.1, fin: 0.2, techo: -41 });
s("sfx/whoosh.mp3", T.p3 - 0.14, 0, { techo: -42 });   // (r1) el salto al sábado (antes era un hueco)
voz("m7", T.m7);
whoosh(T.p3i - 0.04, -46);
for (const d of [0.08, 0.48]) { tic(T.p3i + d, -42); tic(T.p3i + d + 0.3, -46); }
voz("o8", T.o8);
// P4 · el lunes: el furgón, los pasos de Hugo, la factura, el rótulo; la música se corta antes de "Te transfiero."
s("sfx/bsb-camion.wav", T.p4 - 0.4, 0, { desde: 2.0, dur: 1.2, fi: 0.1, fin: 0.4, techo: -42, lp: 2500 });
s("bgm/pizzicato-lleno.wav", T.p4 - 0.02, 0, { desde: 6.0, dur: r2(T.mira + 0.05 - T.p4), fi: 0.1, fin: 0.12, techo: -40 });
voz("h9", T.h9);
s("sfx/papel.wav", T.h9 + 0.3, 0, { dur: 0.35, fin: 0.1, techo: -42 });
s("sfx/glitch-1.mp3", T.rotCta + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 });
s("sfx/whoosh.mp3", T.mira, 0, { techo: -45 }); s("sfx/whoosh.mp3", T.mira + 0.62, 0, { techo: -46 });
voz("o10", T.o10, 1);   // EL remate: +2 dB
s("sfx/papel.wav", T.p4l + 0.1, 0, { desde: 0.3, dur: 0.3, fin: 0.1, techo: -44 });
s("sfx/birome.wav", T.escribe, 0, { desde: 0.2, dur: 0.7, fi: 0.03, fin: 0.1, techo: -36 });   // (r1) +4 dB: se oía apenas
voz("h11", T.h11, -2);
s("bgm/pizzicato.wav", T.h11 + LEN.h11 + 0.05, 0, { desde: 3.0, dur: r2(P1 - T.h11 - LEN.h11 + 0.05), fi: 0.05, fin: 0.05, techo: -42 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.28, 1.12, 1.3]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.05), fi: 0.4, fin: 0.1, techo: -38 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
calle(P2, DUR, -50);
// Q1 · el toque en "Cerrar orden", el celular de Walter vibra, "Pagar", "Pago recibido", "Pagado ✓", la llave de una
whoosh(T.q1t - 0.04, -46); toque(T.tap - 0.02, -40);
noti(T.tap + 0.35, -41);
voz("w1", T.w1b); voz("o13", T.o13);
whoosh(T.q1w - 0.04, -46); toque(T.paga - 0.02, -40); ding(T.recibido, -39); pop(T.rotQ1, -45);
whoosh(T.q1p - 0.04, -47); ding(T.q1p + 0.12, -39.5);   // (r0) -2,5 dB
s("sfx/llaves.wav", T.da - 0.05, 0, { dur: 0.45, fin: 0.12, techo: -42 });
voz("o4b", T.o4b, 0.5);
// Q2 · Graciela paga (ding de la tablet) · el recordatorio a Daniel, "Pagar", el ding
whoosh(T.q2d - 0.04, -46); noti(T.q2d + 0.12, -41); pop(T.rotQ2, -45);
voz("d14", T.d14, -1);   // (r3) 14-daniel-b es ~4,5 LU más fuerte que la toma vieja
toque(T.dpaga - 0.02, -40); ding(T.dpaga + 0.25, -39);
// Q3 · "Jefe, ¿transfirieron?" · el panel: un tic por renglón pagado, el ding del $ 0 · el borrado de la pizarra
voz("m7", T.m7b);
whoosh(T.q3t - 0.04, -46);
for (const d of TILDES) tic(T.q3t + d, -45);
ding(T.cero, -42);   // (r2) más bajos: caen sobre "Ya cargó. Todos."
voz("o15", T.o15);
whoosh(T.q3b - 0.04, -47); s("sfx/k-cloth_1.wav", T.q3b + 0.08, 0, { techo: -40, vel: 0.85 }); s("sfx/k-cloth_2.wav", T.q3b + 0.3, 0, { techo: -41, vel: 0.8 });   // (r1) el roce de la manga, no el marcador
// Q4 · el lunes: "Óscar, son sesenta y cuatro mil." / "Te transfiero." (toca Confirmar) · le suena a Hugo · tacha
voz("h9", T.h9b); voz("o10", T.o10b);
whoosh(T.q4t - 0.04, -49); toque(T.transf - 0.02, -46);   // (r1) sin ding: pisaba la cola de "Te transfiero."
s("sfx/notification.mp3", T.noti, 0, { techo: -40, dur: 0.35, fin: 0.12 });   // (r1) sin vibración ni whoosh: pisaban la cola de la voz
voz("h16", T.h16);
whoosh(T.q4l - 0.04, -47); s("sfx/birome.wav", T.q4l + 0.08, 0, { desde: 1.2, dur: 0.4, fi: 0.03, fin: 0.1, techo: -36 });   // (r1) sin el ding: es papel
// C · Óscar a cámara: pop en COBRO, la línea chica
whoosh(T.c - 0.08, -44);
voz("o17", T.o17);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.w1, T.o2, T.w3, T.o4, T.o4 + CORTE.o4, T.g5, T.d6, T.m7, T.o8, T.h9, T.o10, T.h11, T.w1b, T.o13, T.o4b, T.d14, T.d14 + CORTE.d14, T.m7b, T.o15, T.o15 + CORTE.o15, T.h9b, T.o10b, T.h16, T.h16 + CORTE.h16]) pop(t - 0.04, -42);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.5])]; }   // (r1) 0,2 → 0,5: la cama baja más bajo la voz   // (r3) la cama arranca ya baja en 0 (sin rampa bajo el gancho)
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.42);   // (r2) los huecos sin voz no quedan muertos
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, HUECO_K, 0.12])];
}
if (process.env.DBG) { const [a, b] = process.env.DBG.split(",").map(Number); for (const x of S) { const e = x[1] + (x[3].dur ?? 1); if (x[1] < b && e > a) console.error(x[0], x[1], x[3].techo ?? "", x[3].dur ?? ""); } }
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
const CAMA = Number(process.env.CAMA ?? 7.5);   // (r1) 9 → 7,5: los arranques y colas de voz quedaban < 6 LU sobre la cama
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
    if (o.lp) c += `,lowpass=f=${o.lp}`;
    if (o.hp) c += `,highpass=f=${o.hp}`;
    if (o.fin && o.dur) c += `,afade=t=out:st=${r2(o.dur - o.fin)}:d=${o.fin}`;
    if (o.fi) c += `,afade=t=in:st=0:d=${o.fi}`;
    if (o.voz) c += ",acompressor=threshold=-24dB:ratio=2:attack=8:release=150:makeup=2.5";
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
const ROT = r2(P1), IRIS = r2(P2 - 0.4);
const IRIS_C = "540px 1250px";   // el iris abre sobre la llave y las manos (no desde una cara)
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
      <div id="precarga">Talleres</div><div id="precarga2">Transfieren</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.38, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
