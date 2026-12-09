// Genera todo dist-precio-viejo desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de las líneas en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (DISTRIBUIDORAS del cuadro 0, los chips de fecha, el cartel
//     "Un sistema más tarde…", "Comentá LISTA" y la línea chica final); las
//     burbujas y los rótulos son 3D pegados a la cámara
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/dist-armado. LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz /
// resto. SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh). Parte 1: r1 Rubén "Nico, ¿a cuánto vendiste el aceite?" · n1 Nico "A lista.
// Mil doscientos." · r2 "¿Qué lista?" · n2 "La que me mandaste." · r3 "Esa es la vieja. La nueva la tengo acá." · n3 "Ah. En
// tu compu. Ahí no vendo." (remate) · r4 "Veinticuatro pesos por caja. Dos semanas laburando para el proveedor." · h1 Héctor
// "Rubén, sos el único que no aumentó. Les pasé tu número a todos." (remate del remate) · nar "Un sistema más tarde." ·
// Parte 2 (r1 y r2 son el MISMO archivo): r5 "Doce por ciento. Cargado." · n4 "Ya me llegó." · g1 Graciela "¿Subió el
// aceite? Bueno. Mandame veinte." · n5 "A lista. Mil trescientos cuarenta y cuatro." · n6 "La única que hay." · h2 "Rubén,
// subiste el aceite." · r6 "El día uno. Como el proveedor." · h3 "Mandá igual." · r7 "Comentá lista y te mando…"
const VOCES = ["r1", "n1", "r2", "n2", "r3", "n3", "r4", "h1", "r5", "n4", "n5", "n6", "h2", "r6", "r7"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
const ALIAS = { r1b: "r1", r2b: "r2" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function silencios(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * 0.45); const s = L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)); return r2(s[1] - 0.02); };
const corteUlt = (k) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * 0.6); return r2(L.at(-1)[1] - 0.02); };
const CORTE = { r3: corteVoz("r3"), n3: corteUlt("n3"), r4: corteVoz("r4"), h1: corteVoz("h1"), r5: corteVoz("r5") };
// ---- parte 1 · 15 de noviembre, 9:00 ----
// P1 · pantalla partida: arriba Rubén en la oficina, de pie detrás del escritorio con la factura del proveedor; abajo Nico en
// el muelle con el celular · "Nico, ¿a cuánto vendiste el aceite?"
T.r1 = 0.1;
// P1f · inserto de la factura (sello +12 % · desde el 01/11) mientras Nico contesta "A lista. Mil doscientos."
T.p1f = r2(fin("r1") + 0.08); T.n1 = r2(T.p1f + 0.18);
// P1b · la partida otra vez: "¿Qué lista?"
T.p1b = r2(fin("n1") + 0.1); T.r2 = r2(T.p1b + 0.12);
// P2 · inserto del celular de Nico: el chat "Rubén" con "Lista octubre.pdf" → el renglón $ 1.200 · "La que me mandaste."
T.p2 = r2(fin("r2") + 0.12); T.n2 = r2(T.p2 + 0.15); T.pdf = r2(T.p2 + 0.85);
// P2m · Rubén gira el monitor: "Esa es la vieja. La nueva la tengo acá." → push-in a la planilla "Lista noviembre"
T.p2m = r2(fin("n2") + 0.18); T.r3 = r2(T.p2m + 0.08); T.gira = r2(T.r3 + 0.15); T.push = r2(T.r3 + CORTE.r3 - 0.2);
// P2n · Nico, pausa y el remate: "Ah. En tu compu. Ahí no vendo."
T.p2n = r2(fin("r3") + 0.12); T.n3 = r2(T.p2n + 0.65);
// P3i · inserto de la calculadora: el papel imprime la cuenta · "Veinticuatro pesos por caja."
T.p3i = r2(fin("n3") + 0.4); T.imp = r2(T.p3i - 0.45); T.r4 = r2(T.p3i + 0.55);
// P3 · Rubén sentado: "Dos semanas laburando para el proveedor." · rótulo $ 318.000
T.p3 = r2(T.r4 + CORTE.r4 - 0.08); T.rotPlata = r2(T.p3 + 0.1);
// P4 · vibra: partida, arriba Héctor en la vereda; abajo Rubén con el mate · remate del remate
T.p4 = r2(fin("r4") + 0.15); T.vibra1 = r2(T.p4 - 0.22); T.h1 = r2(T.p4 + 0.1);
T.rotVienen = r2(fin("h1") + 0.25);
const P1 = r2(T.rotVienen + 0.72);
const NAR0 = -0.1;
const MAS_NAR = (() => { const txt = execSync(`ffmpeg -hide_banner -i assets/voice/narrador.wav -af silencedetect=n=-38dB:d=0.06 -f null - 2>&1`).toString(); const fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]).filter((x) => x < LEN.nar - 0.3); return fn.length ? fn.at(-1) : LEN.nar * 0.72; })();
const P2 = r2(P1 + Math.max(2.0, NAR0 + LEN.nar + 0.02));
// ---- parte 2 · el mismo noviembre, desde el día 1 ----
// Q1 · 1 de noviembre, 8:00: Rubén sentado con la tablet; en el monitor el aviso del proveedor · "Doce por ciento. Cargado."
T.q1 = P2; T.r5 = r2(P2 + 0.25);
// Q1i · inserto de la tablet: +12 % → Aplicar → las filas → "38 productos actualizados ✓"
T.q1i = r2(T.r5 + CORTE.r5 - 0.25); T.aplica = r2(T.r5 + CORTE.r5 + 0.15); T.filas = r2(T.aplica + 0.25); T.ok38 = r2(T.filas + 0.65);
// Q2 · la misma tablet: aviso de margen bajo (precio especial de Súper Héctor −2 %) → Actualizar → $ 1.290 ✓
T.q2 = r2(T.ok38 + 0.35); T.toca2 = r2(T.q2 + 0.62); T.ok2 = r2(T.toca2 + 0.25);
// Q3 · partida: arriba Nico en la vereda de un cliente (le llega la lista nueva); abajo Graciela en la rotisería
T.q3 = r2(T.ok2 + 0.4); T.notiN = r2(T.q3 + 0.15); T.n4 = r2(T.q3 + 0.35);
// Q3i · inserto del catálogo de Graciela: $ 1.344 precio de hoy → 20 → Pedido ✓
T.q3i = r2(fin("n4") + 0.3); T.veinte = r2(T.q3i + 0.45); T.pide = r2(T.q3i + 0.75); T.okPed = r2(T.pide + 0.22);
// Q4 · 15 de noviembre, 9:00: el encuadre del cuadro 0 (callback), la misma factura y los mismos audios
T.q4 = r2(T.okPed + 0.4); T.r1b = r2(T.q4 + 0.1); T.n5 = r2(fin("r1b") + 0.2); T.r2b = r2(fin("n5") + 0.15);
// Q4i · inserto del celular de Nico: la lista al día, $ 1.344 · "La única que hay." · rótulo del margen
T.q4i = r2(fin("r2b") + 0.12); T.n6 = r2(T.q4i + 0.15); T.rotMes = r2(T.q4i + 0.2);
// Q5 · partida: Héctor / Rubén con el mate: "Rubén, subiste el aceite." / "El día uno. Como el proveedor." / "Mandá igual."
T.q5 = r2(fin("n6") + 0.35); T.vibra2 = r2(T.q5 - 0.2); T.h2 = r2(T.q5 + 0.1); T.r6 = r2(fin("h2") + 0.22); T.pedH = r2(T.r6 + 0.9);   // (ronda 1) sin "Mandá igual." (recorte por duración)
// C · Rubén a cámara: "Comentá LISTA y te mando cómo funciona para tu distribuidora."
T.c = r2(fin("r6") + 0.3); T.r7 = r2(T.c + 0.12);
T.palabra = r2(T.r7 + 0.4);   // (ronda 1) la tarjeta entra sobre "Comentá" y dura ≤ 3 s
const DUR = Math.ceil((Math.ceil((T.r7 + LEN.r7 + 0.4) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.r7 + 1.2, DUR - 1.5));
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

// P1 · el rubro: "DISTRIBUIDORAS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0; se va con el corte a P2
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1f);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 16px; right: 16px; top: 60px; padding: 16px 0 22px; border-radius: 36px; background: ${NAVY}; border: 6px solid ${CR}; box-shadow: 12px 14px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 104px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 18px; }
    P .sel b { position: absolute; inset: -10px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>DISTRIBUIDORAS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de fecha (arriba a la izquierda; en las partidas, en la mitad de abajo)
const CHIPS = [
  ["s01-chip", 0, T.p1f, "15 de noviembre, 9:00.", 990],
  ["s04-chip", T.q1, T.q1i, "1 de noviembre, 8:00.", 96],
  ["s13-chip", T.q4, T.n5 - 0.05, "15 de noviembre, 9:00.", 990],
];
for (const [id, ini0, fin0, txt, top] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; }`,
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
  const MAS = r2(Math.min(NAR0 + MAS_NAR - 0.04, 0.95));
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 700px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 150px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; white-space: nowrap; }
    P .linea.c { margin-top: 18px; }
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
      const nA = qa(".linea.a .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : ${MAS} + (i - nA) * 0.035;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.07, ease: "power2.in" }, ${r2(dur - 0.17)});   // se va con el iris (ronda 1: el iris arranca a P2 − 0,16)`,
  });
}

// C · "Comentá LISTA" + "y te mando cómo funciona para tu distribuidora", debajo de la cara de Rubén
{
  const id = "s10-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 1130px; padding: 14px 10px 22px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 84px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 116px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>LISTA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu distribuidora</div></div>`,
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
    P .caja { position: absolute; left: 70px; right: 70px; top: 1610px; padding: 12px 18px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 50px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 8px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Una sola lista, al día,</div><div class="a">en cada celular</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /calle|pajaro|omnibus|cafeteria|chisporroteo|motor-bajo/.test(f);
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
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 2200 });
const rotiseria = (a, b, techo = -47) => s("sfx/chisporroteo.wav", a, 0, { loop: true, desde: 1.0, dur: r2(b - a), fi: 0.05, fin: 0.06, techo, lp: 3000 });
const oficina = (a, b, techo = -48) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 900 });
const deposito = (a, b, techo = -47) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 3.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 700 });
const _fibra = (a, b, techo = -42) => s("sfx/bsb-fibron.wav", a, 0, { desde: 0.8, dur: r2(Math.min(1.85, b - a)), fi: 0.03, fin: 0.08, techo });
const cinta = (t, techo = -42) => { s("sfx/bsb-cinta.wav", t - 0.25, 0, { techo, dur: 0.4, fin: 0.1 }); pop(t + 0.02, -42); };
const imprime = (t, techo = -44) => s("sfx/k-tick-1.wav", t, 0, { techo });
const sticker = (t, techo = -42) => { s("sfx/bsb-cinta.wav", t - 0.12, 0, { techo: techo - 2, dur: 0.22, fin: 0.08 }); pop(t + 0.01, techo); };
const caeCaja = (t, techo = -45) => s("sfx/k-book_place_1.wav", t, 0, { techo });
// ---- parte 1 ----
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p2n + 0.02), fin: 0.12, techo: -40 });   // la cama se corta en la pausa del remate
oficina(0, T.p1f, -50); deposito(0, T.p1f, -49);
voz("r1", T.r1, -1);
// P1f: la factura
s("sfx/papel.wav", T.p1f - 0.05, 0, { techo: -38.5, dur: 0.6, fin: 0.15 }); oficina(T.p1f, T.p1b, -50);
voz("n1", T.n1, 0);
// P1b
whoosh(T.p1b - 0.03, -47); oficina(T.p1b, T.p2, -50); deposito(T.p1b, T.p2, -49);
voz("r2", T.r2, -1);
// P2: el celular de Nico (abre el PDF)
whoosh(T.p2 - 0.03, -46); deposito(T.p2, T.p2m, -48);
voz("n2", T.n2, 0); toque(T.pdf - 0.08); s("sfx/k-page-turn.wav", T.pdf, 0, { techo: -44 }); pop(T.pdf + 0.35, -45);
// P2m: el monitor que gira y el push-in
whoosh(T.p2m - 0.03, -47); oficina(T.p2m, T.p2n, -50);
s("sfx/k-book_place_1.wav", T.gira + 0.45, 0, { techo: -46, vel: 1.2 }); s("sfx/whoosh-short.mp3", T.push, 0, { techo: -46, vel: 0.9 }); pop(T.push + 0.3, -45);
voz("r3", T.r3, -1);
// P2n: silencio (solo el depósito) y el remate
deposito(T.p2n, T.p3i, -47);
voz("n3", T.n3, 0);
// P3i: la calculadora imprime; P3: Rubén
s("sfx/bsb-calculadora.wav", T.p3i - 0.04, 0, { desde: 0.2, dur: 1.2, fi: 0.03, fin: 0.2, techo: -37.5 });
s("sfx/bsb-calc-impresora.wav", T.p3i + 0.1, 0, { dur: 1.5, fin: 0.25, techo: -37 });
oficina(T.p3i, T.p4, -50);
voz("r4", T.r4, -1);
whoosh(T.p3 - 0.03, -48); s("sfx/glitch-1.mp3", T.rotPlata, 0, { techo: -44, dur: 0.22, fin: 0.06 }); pop(T.rotPlata + 0.02, -44);
// P4: vibra, Héctor en la vereda, Rubén con el mate; stinger y "Y vienen más"
vibra(T.vibra1, -38.5, 0.45);
calle(T.p4, P1 + 0.02, -51); oficina(T.p4, P1, -53);
voz("h1", T.h1, -1);
s("sfx/stinger.wav", T.rotVienen - 0.05, 0, { techo: -33, dur: 0.7, fin: 0.25 });
pop(T.rotVienen + 0.05, -44);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39, vel: 0.8 });
s("voice/narrador.wav", P1 + NAR0, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + NAR0 - 0.3), r2(P1 + NAR0 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.4, MAS_NAR + NAR0, MAS_NAR + NAR0 + 0.25]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.28, 0, { techo: -38, vel: 1.15 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.1), fi: 0.4, fin: 0.1, techo: -38.5 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
// Q1: Rubén con la tablet; Q1i: Aplicar, las filas, 38 ✓
oficina(P2, T.q3, -50); noti(P2 + 0.2, -44);
voz("r5", T.r5, -1);
whoosh(T.q1i - 0.03, -47); toque(T.aplica);
for (let i = 0; i < 3; i++) s("sfx/k-tick-1.wav", T.filas + i * 0.22, 0, { techo: -45, vel: 1.1 });
ding(T.ok38, -42); pop(T.q1i + 0.3, -45);
// Q2: el aviso de margen bajo (ámbar), Actualizar, ✓
s("sfx/glitch-1.mp3", T.q2 + 0.1, 0, { techo: -46, dur: 0.16, fin: 0.05 }); pop(T.q2 + 0.12, -45); toque(T.toca2); ding(T.ok2, -42); pop(T.q2 + 0.5, -45);
// Q3: la partida: a Nico le llega la lista, Graciela manda el audio
whoosh(T.q3 - 0.03, -46); calle(T.q3, T.q3i, -48); rotiseria(T.q3, T.q4);
noti(T.notiN, -43); voz("n4", T.n4, 0);
pop(T.q3 + 0.4, -45);
// Q3i: el catálogo de Graciela: 20 → Pedir → Pedido ✓
whoosh(T.q3i - 0.03, -47); toque(T.veinte, -43); toque(T.pide, -42); ding(T.okPed, -45);
// Q4: el callback (mismos audios)
whoosh(T.q4 - 0.03, -50); oficina(T.q4, T.q4i, -50); deposito(T.q4, T.q5, -49);
s("sfx/k-tick-1.wav", T.q4 + 0.02, 0, { techo: -50, vel: 0.9 });
voz("r1", T.r1b, -1); voz("n5", T.n5, 0); voz("r2", T.r2b, -1);
whoosh(T.q4i - 0.03, -47); voz("n6", T.n6, 0); ding(T.rotMes + 0.05, -43);
// Q5: vibra; Héctor; Rubén con el mate
vibra(T.vibra2, -38.5, 0.4); calle(T.q5, T.c, -47.5); oficina(T.q5, T.c, -52);
voz("h2", T.h2, -1); voz("r6", T.r6, 0);
noti(T.pedH + 0.05, -44);
// C: Rubén a cámara
whoosh(T.c - 0.03, -48); oficina(T.c, DUR, -50);
voz("r7", T.r7, -1);
pop(T.palabra + 0.02, -42);
pop(T.cierre + 0.05, -44);
for (const t of [T.q1]) s("sfx/k-tick-1.wav", t + 0.02, 0, { techo: -45, vel: 0.9 });   // los chips
// pop suave en la entrada de cada burbuja
for (const t of [T.r1, T.n1, T.r2, T.n2, T.r3, T.n3, T.r4, T.h1, T.r5, T.n4, T.r1b, T.n5, T.r2b, T.n6, T.h2, T.r6]) pop(t - 0.04, -46);
// la cama se agacha bajo la voz
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + (x[3].dur ?? 99) + 0.5).map(([a, b]) => [a, b, 0.35])]; }
// los tramos SIN voz: la cama más abajo (k = HUECO_K) para que los efectos manden y los huecos queden ≤ -31 LUFS
const HUECO_K = Number(process.env.HUECO_K ?? 0.6);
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
const ROT = r2(P1), IRIS = r2(P2 - 0.09);   // (ronda 2) arranca cuando el texto del cartel ya se fue (P2 − 0,10)
const IRIS_C = "540px 960px";   // el iris abre sobre la tablet de Rubén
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
      <div id="precarga">Distribuidoras</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde el piso del depósito
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(0px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.09, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
