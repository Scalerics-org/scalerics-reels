// Genera todo dist-cuanto-vendimos desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (DISTRIBUIDORAS del cuadro 0, los chips de mes, el cartel "Un sistema
//     más tarde…", "Comentá VENTAS" y la línea chica final); las burbujas y los rótulos son 3D pegados a la cámara
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/dist-camion (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): pa1 Patricia "Rubén, ¿cuánto vendieron en noviembre?" (P1 y Q2) · r2 Rubén
// "Cuatro millones. Redondo." · pa3 "¿Me mostrás?" · r4 "Tres ocho… cuatro dos… tres seis." · pa5 "¿Cuál pongo?" (P3 y Q2)
// · r6 "Poné aproximadamente." · pa7 "Perfecto. Ahora octubre." (P4 y Q4) · r8 "Nico. Calentá más agua." · nar "Un panel de
// ventas más tarde." · r10 "Hay uno solo." · r11 "Te mandé el año. Nico: apagá la pava." · r12 "Comentá VENTAS y te mando
// cómo funciona para tu distribuidora."
const VOCES = ["pa1", "r2", "pa3", "r4", "pa5", "r6", "pa7", "r8", "r10", "r11", "r12"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
const ALIAS = { pa1b: "pa1", pa5b: "pa5", pa7b: "pa7" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function silencios(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * 0.45); const s = L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)); return r2(s[1] - 0.02); };
const primerCorte = (k) => { const L = silencios(k); return L.length ? r2(L[0][1] - 0.02) : r2(LEN[k] * 0.4); };
const R4S = silencios("r4");   // "tres ocho… · cuatro dos… · tres seis."
const CORTE = { r2: corteVoz("r2"), pa7: primerCorte("pa7"), r8: corteVoz("r8"), r11: corteVoz("r11") };
const K = (k, def) => Number(process.env[k] ?? def);
// ---- parte 1 · 1 de diciembre, 9:00, la oficina de Rubén ----
// P1 · por encima del hombro de Patricia: la pregunta; Rubén toma un sorbo y contesta de memoria
T.pa1 = 0.12;
T.r2 = r2(fin("pa1") + 0.12); T.sorbo = r2(T.r2 + 1.02);   // (r2) el sorbo va en la pausa de "Cuatro millones. … Redondo."
// P1b · contraplano de Patricia: "¿Me mostrás?"
T.p1b = r2(fin("r2") + 0.04); T.pa3 = r2(T.p1b + 0.08);
// P2 · Rubén gira el monitor, la cámara se zambulle: tres planillas, tres totales; el cuaderno de Nico, el celular de Javi
T.p2 = r2(fin("pa3") + 0.06); T.gira = r2(T.p2 + 0.02); T.r4 = r2(T.p2 + 0.32);
T.w1 = T.r4; T.w2 = r2(T.r4 + (R4S[0]?.[0] ?? 1.0) + 0.04); T.w3 = r2(T.r4 + (R4S[1]?.[0] ?? 2.2) + 0.04);   // (r2) cada total cambia en el hueco de la voz (ahí suena el tic)
T.rot570 = r2(fin("r4") + 0.05);
T.cuad = r2(T.rot570 + 0.1); T.javiV = r2(T.rot570 + 0.4);   // (r2) el cuaderno y el celular de Javi, en el plano de las tres
// P3 · "¿Cuál pongo?" (contraplano de Patricia) · la pausa · P3r primer plano de Rubén: "Poné aproximadamente." · P3f el
// formulario: la birome escribe "aproximadamente"
T.p3 = r2(T.rot570 + K("ROT570", 0.75)); T.pa5 = r2(T.p3 + 0.1); T.p3r = r2(fin("pa5") + 0.2); T.r6 = r2(fin("pa5") + K("PAUSA", 0.6));
T.p3f = r2(fin("r6") + 0.08); T.esc0 = r2(T.p3f + 0.06);
// P4 · "Perfecto. Ahora octubre." (plano general) · P4r Rubén, sin sacarle los ojos: "Nico. Calentá más agua." (Nico detrás
// del vidrio levanta la pava) · N las 21:40
T.p4 = r2(T.esc0 + 0.45 + 0.5); /* (r1) "aproximadamente" queda entero 0,5 s */ T.pa7 = r2(T.p4 + 0.12); T.p4r = r2(fin("pa7") + 0.08); T.r8 = r2(T.p4r + 0.12);
T.noche = r2(fin("r8") + 0.1);
const P1 = r2(T.noche + K("NOCHE", 1.02));
const NAR0 = 0.15;   // (r2) el stinger suena antes del narrador
const P2 = r2(P1 + Math.max(2.0, NAR0 + LEN.nar + 0.15));
// ---- parte 2 ----
// Q1 · noviembre: cada pedido cae en un solo lugar (Javi en la vereda, Graciela desde el catálogo, Nico en el mostrador);
// el contador de noviembre sube con cada ✓
T.q1a = P2; T.cargar = r2(P2 + 0.7); T.ok1 = r2(T.cargar + 0.1);
T.q1b = r2(P2 + 1.35); T.repetir = r2(T.q1b + 0.5); T.ok2 = r2(T.repetir + 0.1);
T.q1c = r2(T.q1b + 1.2); T.cargarT = r2(T.q1c + 0.45); T.ok3 = r2(T.cargarT + 0.1);
// Q2 · 1 de diciembre, 9:00: el mismo plano del cuadro 0 y el mismo audio; Rubén le desliza el celular · Q2i el panel ·
// "¿Cuál pongo?" (el mismo audio) · Q2r "Hay uno solo." · Q2f la birome escribe el número
T.q2 = r2(T.q1c + 1.3); T.pa1b = r2(T.q2 + 0.12);
T.desliza = r2(fin("pa1b") + 0.05); T.q2i = r2(T.desliza + 0.7); T.pa5b = r2(T.q2i + 0.5); T.q2r = r2(fin("pa5b") + 0.15); T.r10 = r2(T.q2r + 0.1);
T.q2f = r2(fin("r10") + 0.1); T.esc1 = r2(T.q2f + 0.06);
// Q3 · las pestañas: por vendedor, por cliente, por producto, hoy
T.q3 = r2(T.esc1 + 0.55 + 0.38); T.tab1 = r2(T.q3 + 0.3); T.tab2 = r2(T.tab1 + 0.88); T.tab3 = r2(T.tab2 + 0.88); T.tab4 = r2(T.tab3 + 0.88); T.hoyOk = r2(T.tab4 + 0.45);
// Q4 · "Perfecto. Ahora octubre." (el mismo audio) · Q4i Últimos 12 meses · Enviar · Q4w le llega a Patricia; "Te mandé el
// año. Nico: apagá la pava."
T.q4 = r2(T.tab4 + 0.95); T.pa7b = r2(T.q4 + 0.1); T.q4i = r2(fin("pa7b") + 0.08); T.enviar = r2(T.q4i + 0.5); T.enviado = r2(T.enviar + 0.1);
T.q4w = r2(T.enviado + 0.45); T.dingP = r2(T.q4w + 0.15); T.r11 = r2(T.q4w + 0.65); /* (r2) la notificación de Patricia antes de la voz */ T.q4n = r2(T.r11 + CORTE.r11 - 0.12); T.q4p = r2(T.r11 + LEN.r11 - 0.05);
// C · Rubén a cámara
T.r12 = r2(T.q4p + 0.55); T.c = r2(T.r12 + 0.4);   // (r2) "Comentá" arranca sobre Nico (corte J): el cierre queda en < 3 s
const PAL12 = JSON.parse(fs.readFileSync("assets/voice/palabras-r12.json", "utf8"));
const SIL12 = silencios("r12");
T.palabra = r2(T.r12 + (SIL12[0]?.[0] ?? 0.95) + 0.01);   // (r2) la tarjeta VENTAS entra (con su pop) en la pausa después de "VENTAS"
const DUR = Math.ceil((Math.ceil((T.r12 + LEN.r12 + 0.2) * 30) / 30) * 1e4) / 1e4;   // (r1) tarjeta de cierre ≤ 3 s
T.cierre = r2(T.r12 + (SIL12[1]?.[0] ?? 1.46) + 0.01);   // (r2) scalerics.com (y su pop) en la segunda pausa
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
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const CORTE = ${JSON.stringify(CORTE)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const PORTADA = ${!!process.env.PORTADA}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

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

// P1 · el rubro: "DISTRIBUIDORAS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Noviembre." debajo; se van con el corte al primer plano de Rubén
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1b);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 40px; right: 40px; top: 70px; padding: 20px 4px 26px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 100px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 18px; }
    P .sel b { position: absolute; inset: -10px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 296px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>DISTRIBUIDORAS</em></span></div></div>
      <div class="chip">1 de diciembre, 9:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de mes (arriba a la izquierda)
const CHIPS = [
  ["s04-chip", T.noche, P1, "21:40.", 330],   // (r4) debajo del reloj
  ["s05-chip", r2(P2 - 0.05), r2(T.q1b), "Noviembre."],
  ["s06-chip", T.q2, r2(T.q2 + 1.6), "1 de diciembre, 9:00."],
];
for (const [id, ini0, fin0, txt, top = 96] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Un panel de ventas más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No
// dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const MAS = 0.95;   // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 600px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 150px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.c { margin-top: 18px; font-size: 128px; }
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
          <circle class="bu" cx="1230" cy="1700" r="22" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1620" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1215" cy="1820" r="30" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1960" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="560" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Un", "panel"])}
        ${lin("a", ["de", "ventas"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.012 : ${MAS} + (i - nA) * 0.03;
        tl.fromTo(l, { scale: i < nA ? 0.55 : 0, y: i < nA ? 30 : 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.43)});   // se va con el iris (ronda 3: sin cuadros de verde liso antes)`,
  });
}

// C · "Comentá VENTAS" + "y te mando cómo funciona para tu distribuidora", debajo de la cara de Rubén
{
  const id = "s10-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1150px;   /* (retoque) sobre la panza: la boca de Rubén queda libre */ padding: 14px 10px 22px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 84px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>VENTAS</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu distribuidora</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.32);`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1585px; padding: 12px 18px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 8px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Tus ventas al día, en el celular</div><div class="b">scalerics.com</div></div>`,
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
// (ronda 1) niveles parejos entre líneas (medidos en el stem de voz, ±1 LU): ganancia por línea
const GV = { pa1: 1, pa3: 1, pa5: 1, pa7: -1, r8: -2, r10: -3.5, r11: -2 };   // (r1) el limitador recortaba 6-7 dB en pa7, r8, r10 y r11; Patricia +1
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db + (GV[f] ?? 0), { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const vibra = (t, techo = -40, dur = 0.6) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.12 });
const ring = (t, dur, techo = -38) => s("sfx/bsb-ring.wav", t, 0, { desde: 0.2, dur, fin: 0.04, techo });
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const cajaS = (t, techo = -40, k = 1) => s(`sfx/k-book_place_${k}.wav`, t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 2200 });
const rotiseria = (a, b, techo = -47) => s("sfx/chisporroteo.wav", a, 0, { loop: true, desde: 1.0, dur: r2(b - a), fi: 0.05, fin: 0.06, techo, lp: 3000 });
const cafeteria = (a, b, techo = -46) => s("sfx/bsb-cafeteria.wav", a, 0, { desde: 2.0, dur: r2(b - a), fi: 0.05, fin: 0.06, techo });
const oficina = (a, b, techo = -48) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 900 });
const motorIdle = (a, b, techo = -44) => s("sfx/k-motor-bajo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.15, techo, lp: 1500 });
const deposito = (a, b, techo = -47) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 1100 });
const tic = (t, techo = -42, k = 1) => s(`sfx/k-tick-${k}.wav`, t, 0, { techo });
const teclas = (t, dur = 0.4, techo = -42) => s("sfx/bsb-teclas.wav", t, 0, { desde: 0.1, dur, fin: 0.06, techo });
// ---- parte 1 · la oficina, 9:00 ----
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.r6 - 0.45), fin: 0.3, techo: -40 });   // se corta en la pausa antes de "aproximadamente"
oficina(0, T.noche, -46); oficina(T.noche, P1 + 0.02, -49);   // (r1) hasta el cartel: la noche no queda muda
s("sfx/sorbo.wav", T.sorbo + 0.05, 0, { techo: -33 });
voz("pa1", T.pa1, -1); voz("r2", T.r2, -1);
voz("pa3", T.pa3, -1);
// P2: el monitor que gira, la zambullida, un clic por total, el cuaderno, el celular de Javi, la diferencia
whoosh(T.gira, -42); s("sfx/k-plastico.wav", T.gira + 0.05, 0, { techo: -42 });
voz("r4", T.r4, -1);
for (const w of [r2(T.r4 - 0.08), T.w2, T.w3]) tic(w, -33, 2);
cajaS(T.cuad + 0.15, -34, 2); vibra(T.javiV, -34, 0.6);
pop(T.rot570, -41); s("sfx/glitch-1.mp3", T.rot570 + 0.05, 0, { techo: -40, dur: 0.22, fin: 0.06 });
// P3: "¿Cuál pongo?", la pausa (la música ya se cortó), el remate en seco, la birome
voz("pa5", T.pa5, -1);
s("sfx/k-tono.wav", T.p3r - 0.02, 0, { techo: -46, vel: 0.5, dur: 0.5, fin: 0.3 });
voz("r6", T.r6, -1);
s("sfx/birome.wav", T.esc0, 0, { techo: -38, dur: 0.75, fin: 0.1 });
// P4: la hoja, "Ahora octubre", Nico y el agua; las 21:40 (tic-tac y la calculadora)
s("sfx/papel.wav", T.p4 - 0.3, 0, { techo: -36, dur: 0.4, fin: 0.1 });   // (r2) antes de "Perfecto"
voz("pa7", T.pa7, -1);
voz("r8", T.r8, -1);
s("bgm/pizzicato.wav", T.p4, 0, { desde: 2.0, dur: r2(T.noche - T.p4), fi: 0.3, fin: 0.2, techo: -42 });
for (let k = 0; k < 4; k++) tic(T.noche + 0.05 + k * 0.3, -39, k % 2 ? 1 : 4);
teclas(T.noche + 0.25, 0.8, -41);
s("sfx/key-press.mp3", T.noche + 0.4, 0, { techo: -39 });
pop(T.noche + 0.1, -36);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 - 0.1, 0, { techo: -31, dur: 0.55, fin: 0.25 });
s("voice/narrador.wav", P1 + NAR0, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + NAR0 - 0.3), r2(P1 + NAR0 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.0, 0.08]) pop(P1 + d + 0.02, -38);
s("sfx/whoosh.mp3", P2 - 0.42, 0, { techo: -42 });
// ---- parte 2 ----
// (r2) la cama de la parte 2: UNA sola, en loop, sin hueco ni duck en los tramos sin voz (ahí suena a ~-25 LUFS); la vuelta
// del loop cae sobre "Hay uno solo." (con voz), no en las pestañas
const LARGO_BGM = durWav("assets/bgm/pizzicato-lleno.wav");
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: r2(Math.max(0, LARGO_BGM - (T.r10 + 0.3 - P2))), dur: r2(DUR - P2), fi: 0.4, fin: 0.6, techo: -38, extra: 5, sinHueco: true });
S.at(-1)[3].duck = [T.ok1, T.ok2, T.ok3, T.q2i + 0.1, T.esc1 + 0.52, T.hoyOk, T.enviado + 0.12, T.dingP].map((d) => [d - 0.05, d + 0.35, 0.3, 0.1]);   // (r3) la cama se corre un poco en cada ✓ y ding   // (r2) +5 dB sobre el techo de efecto: en los huecos de la solución la música va a ~-25 LUFS
// Q1: la vereda (calle), la rotisería (spiedo), el depósito; cada pedido: toque + ding + tic del contador
calle(P2, T.q1b, -50); rotiseria(T.q1b, T.q1c, -50); deposito(T.q1c, T.q2, -51);
pop(P2 + 0.1, -42);
for (const [a, b] of [[T.cargar, T.ok1], [T.repetir, T.ok2], [T.cargarT, T.ok3]]) { toque(a, -36); ding(b + 0.08, -35); }
whoosh(T.q1b - 0.03, -35); whoosh(T.q1c - 0.03, -35);
pop(T.q1c + 0.2, -44);
// Q2: el mismo plano, el celular que se desliza, el panel, "¿Cuál pongo?", "Hay uno solo.", la birome
oficina(T.q2, DUR, -47);
voz("pa1", T.pa1b, -1);
s("sfx/k-plastico.wav", T.desliza, 0, { techo: -33 }); whoosh(T.desliza + 0.05, -34);
ding(T.q2i + 0.1, -34); pop(T.q2i + 0.3, -36);
voz("pa5", T.pa5b, -1);
voz("r10", T.r10, -1);
s("sfx/birome.wav", T.esc1, 0, { techo: -42, dur: 0.6, fin: 0.1 }); ding(T.esc1 + 0.52, -34);
// Q3: un toque por pestaña, tics de las barras, el ✓ de hoy
for (const tt of [T.tab1, T.tab2, T.tab3, T.tab4]) { toque(tt - 0.02, -35); }
pop(T.tab1 + 0.3, -36); pop(T.tab4 + 0.3, -36); ding(T.hoyOk, -33.5);
// Q4: "Ahora octubre." (el mismo audio), Enviar, el celular de Patricia, "Te mandé el año."
voz("pa7", T.pa7b, -1);
pop(T.q4i + 0.2, -36); toque(T.enviar, -34); whoosh(T.enviado, -35); ding(T.enviado + 0.12, -33.5);
noti(T.dingP + 0.05, -33);
voz("r11", T.r11, -1);
pasos(T.q4p + 0.35, T.c - 0.05, -35, 0.32);
// C: Rubén a cámara
whoosh(T.q4p - 0.05, -35);
voz("r12", T.r12, -1);
pop(T.palabra, -31);
pop(T.cierre, -32);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.pa1, T.r2, T.r2 + CORTE.r2, T.pa3, T.r4, T.w2, T.w3, T.pa5, T.r6, T.pa7, T.pa7 + CORTE.pa7, T.r8, T.r8 + CORTE.r8, T.pa1b, T.pa5b, T.r10, T.pa7b, T.pa7b + CORTE.pa7, T.r11, T.r11 + CORTE.r11]) pop(t - 0.04, -42);
// la cama se agacha bajo la voz
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + (x[3].dur ?? 99) + 0.5).map(([a, b]) => [a, b, 0.2])]; }
// (ronda 1) cama más estable: CAMA 11 → 8 y HUECO_K 0,6 → 0,42 con rampas de 0,35 s (antes subía ~6 dB al entrar la voz en 0,12 s; ahora ~3 dB)
// los tramos SIN voz: la cama más abajo (k = HUECO_K) para que los efectos manden y los huecos queden ≤ -31 LUFS
const HUECO_K = Number(process.env.HUECO_K ?? 0.3);   // (ronda 3) 0,42 → 0,3: los huecos sin voz quedaban casi mudos (-33/-36)
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.12, b + 0.12, HUECO_K, 0.35])];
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
const CAMA = Number(process.env.CAMA ?? 6);   // (r1) 8 → 6: la cama sola llegaba a -29,7
const TECHO_MAX = -35;   // (r3) el techo pedido por efecto se respeta hasta -35 (≈ -32 LUFS en el final, con la ganancia de ~+2,7 dB); dos efectos juntos no pasan -31
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, Math.min(o.techo ?? TECHO, TECHO_MAX) - 6 - L.M, (o.pico ?? PICO) - L.pk) + (esCama(f) ? CAMA : 0) + (o.extra ?? 0)); };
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
const IRIS_C = "540px 960px";   // el iris abre sobre el celular de Javi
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
      <div id="precarga">Distribuidoras</div><div id="precarga2">Pollo</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.38, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
