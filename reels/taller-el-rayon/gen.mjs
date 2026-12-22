// Genera todo taller-el-rayon desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (TALLERES MECÁNICOS del cuadro 0, los chips de día, el cartel "Un
//     recepción con fotos más tarde…", "Comentá RAYÓN" y la línea chica final); las burbujas y los rótulos son 3D
//     pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/taller-quien-autorizo (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh):
//   w1 Walter "Óscar. Este rayón no estaba." (P1 y Q4) · o2 Óscar "Ese rayón ya estaba, Walter." · w3 Walter "¿Y quién lo
//   dice?" (P1 y P2) · w4 "¡Y lo dejé con medio tanque!" · o5 "Entró en reserva." · w6 "Y en la guantera dejé unos lentes." ·
//   o7 "Está bien, Walter. Lo pago yo." · w8 "¿Y los lentes?" · m9 Maxi "Walter… los tenés puestos." · w10 "Ah." · m11 Maxi
//   "Jefe… ese no estaba." · nar "Una recepción con fotos más tarde." · o13 "Antes de entrarlo, le damos la vuelta." · o14
//   "Rayón atrás. Foto." · m15 "Reserva. Foto." · w16 "Confirmo." · o17 "Estaba. Lo confirmaste vos." · w18 "…Qué buena
//   foto." · m19 "Walter. Foto de salida." · w20 "Con el botón, mejor." · o21 "Comentá RAYÓN y te mando…"
const VOCES = ["w1", "o2", "w3", "w4", "o5", "w6", "o7", "w8", "m9", "w10", "m11", "o13", "o14", "m15", "w16", "o17", "w18", "m19", "w20", "o21"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { o21: JSON.parse(fs.readFileSync("assets/voice/palabras-o21.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const MAS = r2(0.06 + palT("nar", /más/i, 1.7) - 0.08);
const T = {};
const ALIAS = { w1b: "w1", w3b: "w3" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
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
const CORTE = Object.fromEntries(["w1", "o7", "m9", "m11", "o14", "m15", "o17", "m19"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 · viernes 18:10, la entrega ----
// P1 · cuadro 0: Walter agachado junto a la puerta trasera con el dedo en el rayón (los lentes en la cabeza), Óscar de pie
// con la llave, Maxi al fondo · P1o contraplano de Óscar · P1w plano a dos: Walter se para · P1p la pausa (Óscar mira a
// Maxi, Maxi se encoge) · P1h inserto: la hoja de ingreso vacía
T.w1 = 0.15;
T.p1r = r2(T.w1 + 0.7);   // (r1) inserto del dedo sobre el rayón, desde "rayón"
T.p1o = r2(fin("w1") + 0.06); T.o2 = r2(T.p1o + 0.05);
T.p1w = r2(fin("o2") + 0.05); T.w3 = r2(T.p1w + 0.08);
T.p1p = r2(fin("w3") + 0.05); T.encoge = r2(T.p1p + 0.2);
T.p1h = r2(T.p1p + 0.6);
// P2 · al volante (el interior): "¡Y lo dejé con medio tanque!" · P2t inserto del tablero (la aguja en la E, la luz de
// reserva) con "Entró en reserva." en off · P2q "¿Y quién lo dice?" (el mismo audio) · P2g abre la guantera · P2i inserto
// de la guantera (cargador y papeles) · P2r revuelve, los lentes en la cabeza
T.p2 = r2(T.p1h + 0.7); T.w4 = r2(T.p2 + 0.12);   // (r1) hoja de ingreso 0,7 s
T.p2t = r2(fin("w4") + 0.03); T.reserva = r2(T.p2t + 0.15); T.o5 = r2(T.p2t + 0.22);
// (r1) sin el segundo "¿Y quién lo dice?": de "Entró en reserva." directo a la guantera
T.p2g = r2(fin("o5") + 0.1); T.w6 = r2(T.p2g + 0.1); T.abre = r2(T.p2g + 0.3);
T.p2i = r2(T.abre + 0.42); T.p2r = r2(T.p2i + 0.9);
// P3 · el portón: "Está bien, Walter. Lo pago yo." (rótulo rojo) · "¿Y los lentes?" · P3p la pausa: Maxi sube la vista
// (música cortada) · P3v la cabeza de Walter desde Maxi: "Walter… los tenés puestos." · P3a "Ah." (se toca la cabeza) ·
// P3k va a la puerta con la llave · P3l inserto: la llave raya la puerta · P3m Maxi: "Jefe… ese no estaba." · P3x Óscar a
// cámara
T.p3 = r2(Math.max(fin("w6") + 0.12, T.p2r + 0.55)); T.o7 = r2(T.p3 + 0.15);
T.rot1 = r2(T.o7 + CORTE.o7 + 0.1);
T.w8 = r2(fin("o7") + 0.12);
T.p3p = r2(fin("w8") + 0.08); T.p3v = r2(T.p3p + 0.45); T.m9 = r2(Math.max(fin("w8") + 0.9, T.p3v + 0.3));
T.p3a = r2(fin("m9") + 0.05); T.w10 = r2(T.p3a + 0.2); T.toca = r2(T.p3a + 0.05);
T.p3k = r2(fin("w10") + 0.12); T.p3l = r2(T.p3k + 0.5); T.raya = r2(T.p3l + 0.12);
T.p3m = r2(T.p3l + 1.2); T.m11 = r2(T.p3m + 0.1);
T.p3x = r2(fin("m11") + 0.08); T.sting = r2(T.p3x + 0.04);
const P1 = r2(T.p3x + 0.45);
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.1));
// ---- parte 2 · lunes 8:30, la recepción ----
// Q1 · el portón con luz de mañana: Walter le da la llave a Óscar: "Antes de entrarlo, le damos la vuelta." · Q1f Óscar en
// la puerta trasera con la tablet: "Rayón atrás. Foto." (flash) · Q1m Maxi al volante: "Reserva. Foto." (flash) · Q1t
// inserto de la tablet: la orden de recepción 1.671, [Enviar a Walter] → "Enviado ✓"
T.q1 = P2; T.o13 = r2(P2 + 0.2); T.daLlave = r2(P2 + 0.5);
T.q1f = r2(fin("o13") + 0.08); T.o14 = r2(T.q1f + 0.1); T.flash1 = r2(T.o14 + CORTE.o14 + 0.05);
T.q1m = r2(fin("o14") + 0.1); T.m15 = r2(T.q1m + 0.1); T.flash2 = r2(T.m15 + CORTE.m15 + 0.05);
T.q1t = r2(fin("m15") + 0.1); T.marca = r2(T.q1t + 0.35); T.rotQ1 = r2(T.q1t + 0.45); T.envia = r2(T.q1t + 1.35); T.enviado = r2(T.envia + 0.18);
// Q2 · 8:41, Walter en su escritorio: vibra el celular · Q2c inserto del chat: toca [Confirmo] ("Confirmo.") · Q2t la tablet
// del taller: "Confirmado por Walter · lun 8:41 ✓"
T.q2 = r2(T.q1t + 1.9); T.vibra = r2(T.q2 + 0.2);
T.q2c = r2(T.q2 + 0.8); T.w16 = r2(T.q2c + 0.7); T.toca2 = r2(T.w16 - 0.05); T.confirmado = r2(T.toca2 + 0.18);
T.q2t = r2(Math.max(T.q2c + 1.55, fin("w16") + 0.3)); T.ding2 = r2(T.q2t + 0.2);
// Q3 · el panel "Recepciones de hoy" en la tablet del atril: el renglón de Daniel pasa a ✓
T.q3 = r2(T.q2t + 0.8); T.rotQ3 = r2(T.q3 + 0.35); T.daniel = r2(T.q3 + 1.1);
// Q4 · viernes 18:10, el mismo plano del cuadro 0: "Óscar. Este rayón no estaba." · Q4t la tablet gira: entrada / salida:
// "Estaba. Lo confirmaste vos." · Q4w pausa, Walter mira de cerca: "…Qué buena foto." · Q4k Walter con la llave en la
// puerta, Maxi levanta la tablet: "Walter. Foto de salida." · Q4b "Con el botón, mejor." pip pip, las luces de giro, los
// lentes a los ojos · Q4s el auto sale por el portón, rótulo verde
T.q4 = r2(T.q3 + 1.8); T.w1b = r2(T.q4 + 0.15);
T.q4r = r2(T.w1b + 0.7);   // (r1) el mismo inserto en el callback
T.q4t = r2(fin("w1b") + 0.05); T.o17 = r2(T.q4t + 0.15);
T.q4w = r2(fin("o17") + 0.06); T.w18 = r2(fin("o17") + 0.72);
T.q4k = r2(fin("w18") + 0.08); T.m19 = r2(T.q4k + 0.22);
T.q4b = r2(fin("m19") + 0.03); T.w20 = r2(T.q4b + 0.08); T.aleja = r2(T.q4b + 0.05);
T.pip = r2(fin("w20") + 0.08); T.q4g = r2(T.pip - 0.06); T.q4l = r2(T.pip + 0.5); T.lentes = r2(T.q4l + 0.1);   // (r1) Q4g: la óptica que parpadea
T.q4s = r2(T.lentes + 0.6); T.rotQ4 = r2(T.q4s + 0.15);
// C · Óscar a cámara en el portón vacío, la tablet bajo el brazo: "Comentá RAYÓN…"
T.c = r2(T.q4s + 1.25); T.o21 = r2(T.c);
T.palabra = r2(T.o21 + Math.max(0.3, palT("o21", /RAY/i, 0.37) - 0.05));
const DUR = Math.ceil((Math.ceil((T.c + Math.min(2.97, LEN.o21 + 0.09)) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.5));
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
    P .chip.gris { color: #c9ccd2; border-color: #c9ccd2; background: #2a2f38; }`;


// P1 · el rubro: "TALLERES / MECÁNICOS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema),
// entero desde el cuadro 0, y el chip "Lunes, 8:30." debajo; se van con el contraplano de Óscar
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1o);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 78px; padding: 18px 4px 26px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 132px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 14px; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 440px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>TALLERES</em></span></div><div class="tx"><span class="sel"><b></b><em>MECÁNICOS</em></span></div></div>
      <div class="chip">Viernes, 18:10.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips del día (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", r2(P2 + 0.02), r2(T.q1f), "Lunes, 8:30.", "verde"],
  ["s02-chip", r2(T.q2), r2(T.q2c), "Lunes, 8:41.", "verde"],
  ["s03-chip", r2(T.q4), r2(T.q4t), "Viernes, 18:10.", ""],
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
// el cartel "Un pedido con aviso más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 146px; margin-top: 12px; }
    P .linea.d { font-size: 150px; margin-top: 22px; }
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
        ${lin("a", ["Una", "recepción"])}
        ${lin("b", ["con", "fotos"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Una recepción" entra con el narrador, "con fotos" cuando dice "con", "más tarde…" cuando dice "más"
        const t0 = i < nA ? i * 0.028 : i < nAB ? ${r2(palT("nar", /^con$/i, 0.9) - 0.02)} + (i - nA) * 0.03 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});`,
  });
}
// C · "Comentá RAYÓN" + "y te mando cómo funciona para tu taller", debajo de la cara de Óscar
{
  const id = "s10-palabra", ini = r2(T.o21 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1010px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }   /* (r1) la tilde de RAYÓN adentro */
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 22px"><span class="sel"><b></b><em>RAYÓN</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu taller</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.o21 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.o21 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 1500px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 42px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cada auto recibido con fotos</div><div class="a">y confirmado por WhatsApp</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /calle|murmullo/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.4)]); };
const vibra = (t, d = 0.5, techo = -40) => s("sfx/vibra.wav", t, 0, { techo, dur: d, fin: 0.08 });
const noti = (t, techo = -38) => { vibra(t - 0.2, 0.45, techo - 2); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const tono = (t, techo = -42) => s("sfx/k-tono.wav", t, 0, { techo, lp: 3400 });   // el tono de la llamada saliente (Kenney, CC0)
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
// ---- parte 1 · viernes 18:10 ----
const pip = (t, techo = -40) => s("sfx/fs-pip-pip.wav", t, 0, { techo });
const flash = (t, techo = -40) => s("sfx/bsb-foto.wav", t - 0.03, 0, { techo, dur: 0.6, fin: 0.2 });
calle(0, T.p3p, -47);
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p1p + 0.02), fin: 0.15, techo: -38 });
s("sfx/bsb-neumatica.wav", 1.0, 0, { desde: 0.1, dur: 0.6, fi: 0.05, fin: 0.25, techo: -50, lp: 2200 });
voz("w1", T.w1, 2);
whoosh(T.p1r - 0.04, -50); whoosh(T.p1o - 0.04, -48); voz("o2", T.o2);   // (r2) whoosh también al inserto del dedo
whoosh(T.p1w - 0.04, -48); s("sfx/k-cloth_2.wav", T.w3 - 0.05, 0, { techo: -46 });   // Walter se para
voz("w3", T.w3, 0.5);
// la pausa: la música baja; Maxi se encoge de hombros; la hoja de ingreso
s("bgm/pizzicato.wav", T.p1p, 0, { desde: 2.0, dur: r2(T.p2 - T.p1p + 0.1), fi: 0.08, fin: 0.12, techo: -46, lp: 1400 });
s("sfx/k-cloth_1.wav", T.encoge, 0, { techo: -46 });
whoosh(T.p1h - 0.04, -46); s("sfx/papel.wav", T.p1h + 0.05, 0, { techo: -44, dur: 0.6, fin: 0.2 });
// P2 · al volante: la puerta, el tablero (tic de la luz de reserva), la guantera
s("bgm/pizzicato-lleno.wav", T.p2 - 0.02, 0, { loop: true, desde: 3.0, dur: r2(T.p3p - T.p2 + 0.02), fi: 0.1, fin: 0.02, techo: -40, sinDuckDesde: r2(T.w8 - 0.5) });   // (r1) llena hasta el corte seco   // corta seco en la pausa de P3
whoosh(T.p2 - 0.04, -48); s("sfx/puerta-auto.wav", T.p2 - 0.1, 0, { techo: -44, dur: 0.6, fin: 0.2 });
voz("w4", T.w4, 0.5);
whoosh(T.p2t - 0.04, -46); tic(T.reserva, -42); s("sfx/glitch-1.mp3", T.reserva + 0.02, 0, { desde: 0.2, techo: -47, dur: 0.18, fin: 0.06 });
voz("o5", T.o5);
whoosh(T.p2g - 0.04, -48); s("sfx/k-plastico.wav", T.abre, 0, { techo: -42 }); s("sfx/bsb-cajon-cierra.wav", T.abre + 0.05, 0, { techo: -46, dur: 0.35, fin: 0.12 });
voz("w6", T.w6);
whoosh(T.p2i - 0.04, -48); s("sfx/papel.wav", T.p2i + 0.15, 0, { techo: -47, dur: 0.5, fin: 0.2 });
whoosh(T.p2r - 0.04, -50); s("sfx/k-cloth_1.wav", T.p2r + 0.1, 0, { techo: -47 });
// P3 · el portón: Óscar paga (la billetera), el rótulo, la pausa en seco, "Ah.", la llave que raya
whoosh(T.p3 - 0.04, -46); s("sfx/k-cloth_1.wav", T.o7 + 0.2, 0, { techo: -46 });
voz("o7", T.o7);
s("sfx/glitch-1.mp3", T.rot1 + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 });
voz("w8", T.w8, 2);
s("sfx/calle-tramo.wav", T.p3p, 0, { loop: true, desde: 6.0, dur: r2(fin("m9") - T.p3p + 0.1), fi: 0.15, fin: 0.1, techo: -58, lp: 1200, sinHueco: true });   // room tone bajo la pausa
voz("m9", T.m9, 0.5);
calle(fin("m9"), P1 + 0.02, -49);
s("sfx/k-plastico.wav", T.toca + 0.35, 0, { techo: -46 });   // se toca los lentes
voz("w10", T.w10, 7);   // (r2) +3 dB más
pasos(T.p3k + 0.05, T.p3l - 0.05, -46, 0.27);
s("sfx/fs-llave-raya.wav", T.raya - 0.02, 0, { desde: 2.0, dur: 0.95, fi: 0.03, fin: 0.12, techo: -33 });   // el chirrido de la llave
s("bgm/pizzicato.wav", T.p3m, 0, { desde: 5.0, dur: r2(P1 - T.p3m), fi: 0.12, fin: 0.1, techo: -44 });
voz("m11", T.m11, 0.5);
s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: 0.6, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, r2(palT("nar", /^con$/i, 0.9) + 0.04), MAS + 0.02, MAS + 0.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 0.8, dur: r2(T.c - P2 + 0.05), fi: 0.4, fin: 0.1, techo: -38 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
calle(P2, T.q2, -50); calle(T.q4, DUR, -50);
// Q1 · la llave, la vuelta al auto (pasos), los dos flashes, la tablet (marca, rótulo, Enviar, Enviado ✓)
s("sfx/llaves.wav", T.daLlave, 0, { desde: 0.1, dur: 0.6, fin: 0.2, techo: -42 });
voz("o13", T.o13, 0.5);
whoosh(T.q1f - 0.04, -48); pasos(T.q1f + 0.02, T.flash1 - 0.15, -47, 0.28);
voz("o14", T.o14, 2); flash(T.flash1);
whoosh(T.q1m - 0.04, -48); voz("m15", T.m15, -0.5); flash(T.flash2);
whoosh(T.q1t - 0.04, -46); tic(T.marca, -44); pop(T.rotQ1, -46); toque(T.envia - 0.02, -40); ding(T.enviado, -44);
// Q2 · el celular de Walter: vibra, la notificación, [Confirmo], "Confirmado ✓"; la tablet: ding
whoosh(T.q2 - 0.04, -46); noti(T.vibra + 0.2, -38);
whoosh(T.q2c - 0.04, -48); toque(T.toca2, -40); voz("w16", T.w16, 2.5); ding(T.confirmado + 0.05, -45);
whoosh(T.q2t - 0.04, -48); ding(T.ding2, -42);
// Q3 · el panel: los tics de los renglones, Daniel pasa a ✓
whoosh(T.q3 - 0.04, -46); s("sfx/k-plastico.wav", T.q3 + 0.1, 0, { techo: -47 });
for (const d of [0.15, 0.3, 0.45]) tic(T.q3 + d, -46);
pop(T.rotQ3, -46); ding(T.daniel, -42);
// Q4 · viernes: el mismo audio, la tablet que gira, la pausa, la llave, pip pip, los lentes, el auto que sale
whoosh(T.q4 - 0.04, -46); s("sfx/k-cloth_1.wav", T.q4 + 0.05, 0, { techo: -47 });
whoosh(T.q4r - 0.04, -50); voz("w1", T.w1b, 2);
s("sfx/whoosh.mp3", T.q4t - 0.08, 0, { techo: -44 }); s("sfx/k-plastico.wav", T.q4t + 0.05, 0, { techo: -46 });
voz("o17", T.o17, 2);
whoosh(T.q4w - 0.04, -50); voz("w18", T.w18, 0.5);
whoosh(T.q4k - 0.04, -48); s("sfx/llaves.wav", T.q4k + 0.05, 0, { desde: 0.1, dur: 0.4, fin: 0.15, techo: -46 });
voz("m19", T.m19, -0.5);
whoosh(T.q4b - 0.04, -50); s("sfx/k-cloth_2.wav", T.aleja, 0, { techo: -44 }); voz("w20", T.w20, 0.5);
pip(T.pip, -36); s("sfx/k-plastico.wav", T.lentes + 0.15, 0, { techo: -44 });
whoosh(T.q4s - 0.04, -47); s("sfx/puerta-auto.wav", T.q4s - 0.15, 0, { techo: -46, dur: 0.5, fin: 0.2 });
s("sfx/motor.mp3", T.q4s + 0.1, 0, { desde: 0.3, dur: 1.2, fi: 0.06, fin: 0.4, techo: -42, lp: 2500 });
pop(T.rotQ4, -44);
// C · Óscar a cámara: pop en RAYÓN, la línea chica
whoosh(T.c - 0.08, -44);
voz("o21", T.o21, 0.5);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.w1, T.o2, T.w3, T.w4, T.w6, T.o7, T.w8, T.w10, T.o13, T.w1b, T.w18, T.w20, T.m19 + CORTE.m19]) pop(t - 0.04, -43);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99) && !(x[3].sinDuckDesde !== undefined && b > x[3].sinDuckDesde)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.6])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.3);   // (r1) 0,42 → 0,3: los huecos no quedan en pozo
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99) && !(x[3].sinDuckDesde !== undefined && b > x[3].sinDuckDesde)).map(([a, b]) => [a - 0.05, b + 0.05, HUECO_K, 0.12])];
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
    // (r1) los stems pasan por el MISMO bus que la mezcla (volumen +6 y compresor): medir.py mide lo que suena
    for (const [f, filt] of [["voz", (x) => x[3].voz], ["resto", (x) => !x[3].voz]]) { mezcla(S.filter(filt), `assets/audio/stem-${f}-crudo.wav`, DUR); execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", `assets/audio/stem-${f}-crudo.wav`, "-af", "volume=6dB,acompressor=threshold=-24dB:ratio=1.5:attack=30:release=400:makeup=1", "-ar", "48000", "-c:a", "pcm_f32le", `assets/audio/stem-${f}.wav`]); fs.unlinkSync(`assets/audio/stem-${f}-crudo.wav`); }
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
const IRIS_C = "540px 1250px";   // el iris abre sobre el auto (no desde una cara)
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
      <div id="precarga">Talleres</div><div id="precarga2">Rayón</div>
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
