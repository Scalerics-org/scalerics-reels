// Genera todo corralon-falta-una desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca la segunda mitad de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (CORRALONES del cuadro 0, los chips, el cartel "Una tienda online más
//     tarde…", "Comentá CAJAS" y la línea chica final); las burbujas y los rótulos son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): guion.txt
const VOCES = ["m1", "g2", "m3", "g4", "m5", "g6", "p7", "t8", "m9", "p11", "m12", "p13", "g14", "m15", "g16", "m17", "g18", "p19", "m20", "g21"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { g21: JSON.parse(fs.readFileSync("assets/voice/palabras-g21.json", "utf8")) };
const MAS = 1.15;   // "más tarde…" del cartel entra cuando el narrador dice "más"
const T = {};
const ALIAS = { t8b: "t8" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca la segunda mitad de las líneas en dos tiempos (los huecos de partes/procesar.sh)
const CORTE = { t8: 1.78, m12: 1.32, g14: 0.88 };
// ---- parte 1 · viernes 16:00, el living nuevo de Mónica ----
// P1 · cuadro 0: el piso con UN hueco, Pepe en el balde, Mónica en altavoz: "Gustavo, me falta una." · P1g "¿Una caja?" ·
// P1m "Una baldosa." · P1z cenital del hueco con el rótulo de la cuenta · P1c el cartón: "12 CAJAS · JUSTO"
T.m1 = 0.12; T.p1g = r2(fin("m1") + 0.05); T.g2 = r2(T.p1g + 0.06); T.p1m = r2(fin("g2") + 0.05); T.m3 = r2(T.p1m + 0.08);
T.p1z = r2(fin("m3") + 0.06); T.rot1 = r2(T.p1z + 0.06); T.p1c = r2(T.p1z + 1.08); T.raya1 = r2(T.p1c + 0.42); T.raya2 = r2(T.p1c + 0.62);
// P2 · al otro día: Pepe apoya la baldosa (clac) · P2z cenital: es de otro tono · P2g "Es la misma." · P2r la pausa a ras del
// piso · P2m "Es prima." · P2e las dos etiquetas (voz de Gustavo) · P2q su cara en "no queda"
T.p2 = r2(T.p1c + 1.05); T.clac = r2(T.p2 + 0.6); T.p2z = r2(T.clac + 0.18); T.p2g = r2(T.p2z + 0.85); T.g4 = r2(T.p2g + 0.06);
T.p2r = r2(fin("g4") + 0.03); T.p2m = r2(T.p2r + 0.62); T.m5 = r2(T.p2m + 0.08); T.p2e = r2(fin("m5") + 0.38); T.g6 = r2(T.p2e + 0.04); T.p2q = r2(T.g6 + 0.88);
// P3 · remate: "¿Y si me paro acá?" · P3b las botas tapan la baldosa · P3k los tres
T.p3 = r2(fin("g6") + 0.06); T.p7 = r2(T.p3 + 0.26); T.p3b = r2(fin("p7") + 0.05); T.pisa2 = r2(T.p3b + 0.4); T.p3k = r2(T.p3b + 0.74);
// P4 · tres meses después: Tito "Quedó divino el piso. ¿Y Pepe?" · P4p la pausa: Pepe saluda · P4m "No lo muevas." · P4b el
// pie que se levanta · P4q Pepe entero
T.p4 = r2(T.p3k + 0.62); T.t8 = r2(T.p4 + 0.16); T.p4p = r2(fin("t8") + 0.02); T.m9 = r2(T.p4p + 0.6); T.p4m = r2(T.m9 - 0.08);
T.p4b = r2(fin("m9") + 0.05); T.rot4 = r2(T.p4b + 0.08); T.sube = r2(T.p4b + 0.1); T.baja = r2(T.p4b + 0.8); T.p4q = r2(T.p4b + 1.05);
const P1 = r2(T.rot4 + 2.02);
T.sting = r2(P1 - 0.12);
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.1));
// ---- parte 2 · la solución ----
// Q1 · sábado 9:00, el living en contrapiso: "Cuatro por cuatro." · Q1i la calculadora: 16 m², +10 %, 11 → 12 → 13 cajas · Q1m
// "¿Trece cajas? A mí me daban doce." · Q1p "Te faltan los cortes." (la cinta se enrolla) · Q1j la partida y la compra
T.q1 = P2; T.p11 = r2(P2 + 0.16); T.q1i = r2(fin("p11") + 0.06); T.tec1 = r2(T.q1i + 0.1); T.tec2 = r2(T.q1i + 0.22); T.cortes = r2(T.q1i + 0.42); T.caj11 = r2(T.q1i + 0.62); T.caj12 = r2(T.q1i + 0.76); T.caj13 = r2(T.q1i + 0.9);
T.m12 = r2(T.caj13 + 0.12); T.q1m = r2(T.m12 + CORTE.m12 - 0.12); T.q1p = r2(fin("m12") + 0.04); T.p13 = r2(T.q1p + 0.08); T.enrolla = r2(T.q1p + 0.15);
T.q1j = r2(fin("p13") + 0.06); T.rotQ1 = r2(T.q1j + 0.15); T.compra = r2(T.q1j + 1.15); T.reserva = r2(T.compra + 0.15);
// Q2 · el mostrador: la pila de 13: "Trece. Todas hermanas." · Q2t la tablet: quedan 21 → 8
T.q2 = r2(T.q1j + 2.0); T.pedido = r2(T.q2 + 0.05); T.g14 = r2(T.q2 + 0.12); T.palmea = r2(T.g14 + 0.02); T.q2t = r2(fin("g14") - 0.02); T.baja8 = r2(T.q2t + 0.36);
// Q3 · viernes 16:00, el plano del cuadro 0: la última baldosa (clac): "Gustavo, me sobraron tres." · "¿Tres cajas?" · "Tres
// baldosas." · "Guardalas de repuesto."
T.q3 = r2(T.q2t + 0.8); T.clac2 = r2(T.q3 + 0.66); T.maza = r2(T.clac2 + 0.54); T.m15 = r2(T.clac2 + 0.12); T.q3g = r2(fin("m15") + 0.04); T.g16 = r2(T.q3g + 0.06);
T.q3m = r2(fin("g16") + 0.05); T.m17 = r2(T.q3m + 0.06); T.q3h = r2(fin("m17") + 0.03); T.g18 = r2(T.q3h + 0.06);
// Q4 · tres meses después, el encuadre de P4 sin nadie en el centro (el mismo audio de Tito) · Q4p "Sentado." · Q4m "Ahora voy
// por la cocina." · Q4i el piso de la cocina
T.q4 = r2(fin("g18") + 0.03); T.t8b = r2(T.q4 + 0.18); T.q4p = r2(fin("t8b") + 0.24); T.p19 = r2(T.q4p + 0.08); T.q4m = r2(fin("p19") + 0.05); T.m20 = r2(T.q4m + 0.06);
T.q4i = r2(fin("m20") + 0.04); T.rotQ4 = r2(T.q4i + 0.1); T.compra2 = r2(T.q4i + 0.62); T.reserva2 = r2(T.compra2 + 0.13);
// C · Gustavo a cámara: "Comentá CAJAS…"
T.c = r2(T.q4i + 1.45); T.g21 = r2(T.c + 0.04);
T.palabra = r2(T.g21 + PAL.g21.find((w) => /cajas/i.test(w.text)).start);
const DUR = Math.ceil((Math.ceil((T.g21 + LEN.g21 + 0.1) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 2.1);   // la línea final ≥ 2 s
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

// P1 · el rubro: "CORRALONES" enorme arriba, entero desde el cuadro 0, y el chip "Viernes, 16:00." debajo; se van con el
// corte al mostrador
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1g);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 34px; right: 34px; top: 70px; padding: 16px 0 24px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 130px/1.15 "Lexend", sans-serif; letter-spacing: -0.045em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 284px; font-size: 62px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>CORRALONES</em></span></div></div>
      <div class="chip">Viernes, 16:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de fecha (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.p2, T.p2z, "Al otro día.", ""],
  ["s02-chip", T.p4, T.p4p, "Tres meses después.", ""],
  ["s03-chip", r2(T.q1 + 0.02), T.q1i, "Antes de comprar.", "verde"],
  ["s04-chip", T.q3, T.q3g, "Viernes, 16:00.", "verde"],
  ["s05-chip", T.q4, T.q4p, "Tres meses después.", "verde"],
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
// el cartel "Una tienda online más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No dice
// "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
     // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 620px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; }
    P .linea + .linea { margin-top: 14px; }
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
          <circle class="bu" cx="240" cy="1560" r="34" fill="none" stroke="${CR}" stroke-width="10"/>
          <circle class="bu" cx="1270" cy="1600" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1680" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1440" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1990" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="460" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Una", "tienda"])}
        ${lin("b", ["online"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const nA = qa(".linea.a .l").length, nB = qa(".linea.b .l").length;
      qa(".l").forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nA + nB ? 0.5 + (i - nA) * 0.03 : ${MAS} + (i - nA - nB) * 0.03;
        tl.fromTo(l, { scale: i < nA ? 0.75 : 0.35, opacity: i < nA ? 1 : 0, y: i < nA ? 30 : 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.12)});   // (r2) se va recién cuando termina el narrador, con el iris (sin cuadros verdes vacíos)`,
  });
}


// C · "Comentá CAJAS" + "y te mando cómo funciona para tu corralón", debajo de la cara de Gustavo
{
  const id = "s10-palabra", ini = r2(T.g21 - 0.02), dur = Math.ceil((DUR - ini) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1050px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>CAJAS</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu corralón</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(T.palabra - T.g21 + 0.04)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 100px; right: 100px; top: 1540px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 48px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Tienda online con</div><div class="a">calculadora de materiales</div><div class="b">scalerics.com</div></div>`,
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
const birome = (t, dur = 0.5, techo = -40) => s("sfx/birome.wav", t, 0, { techo, dur, fin: 0.05 });
// ganancia de cada línea para que todas suenen parejas (partes/ganancias.json: lo escribe partes/nivelar.py)
const GAN = fs.existsSync("partes/ganancias.json") ? JSON.parse(fs.readFileSync("partes/ganancias.json", "utf8")) : {};
const NIV = (k) => GAN[k] ?? -1;
const tecla = (t, techo = -43) => s("sfx/key-press.mp3", t, 0, { desde: 0.1, techo, dur: 0.15, fin: 0.05 });
const papel = (t, techo = -40, dur = 0.6) => s("sfx/papel.wav", t, 0, { desde: 0.38, techo, dur, fin: 0.12 });   // el archivo tiene 0,4 s mudos al principio
const paj = (a, b, techo = -47) => s("sfx/pajaro.wav", a, 0, { techo, dur: r2(Math.min(b - a, 2.4)), fin: 0.4 });
const galpon = (a, b) => { s("sfx/zumbido.wav", a, 0, { loop: true, dur: r2(b - a + 0.02), fi: 0.05, fin: 0.08, techo: -49, lp: 700 }); calle(a, b, -49); };
// la baldosa que se apoya: el deslizamiento (cerámica sobre cerámica) y el apoyo seco (Freesound, CC0: fuentes.md)
const baldosa = (t, techo = -33) => { t -= 0.01; s("sfx/fs-baldosa-raspa.wav", t - 0.22, 0, { techo: techo - 7, dur: 0.3, fin: 0.08 }); s("sfx/fs-ceramica-apoya.wav", t - 0.12, 0, { techo, pico: -9 }); s("sfx/bsb-ladrillo.wav", t - 0.02, 0, { techo: techo - 7, dur: 0.35, fin: 0.12 }); };
// el ambiente del living: la calle lejos por la ventana, continuo aunque la música se corte
const living = (a, b) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a + 0.04), fi: 0.05, fin: 0.05, techo: -55, lp: 1000, sinDuck: true, sinHueco: true });
living(0, T.p1g); living(T.p1m, T.p1c); living(T.p2, P1); living(P2, T.q2); living(T.q3, T.q3g); living(T.q3m, T.q3h); living(T.q4, T.c);
// ---- parte 1 ----
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p2r + 0.04), fin: 0.12, techo: -38 });   // baja en la pausa de "Es prima."
paj(0.3, 2.4); galpon(T.p1g, T.p1m); paj(T.p1m + 0.2, T.p1c);
voz("m1", T.m1, NIV("m1")); whoosh(T.p1g - 0.04, -47); voz("g2", T.g2, NIV("g2")); whoosh(T.p1m - 0.04, -47); voz("m3", T.m3, NIV("m3"));
whoosh(T.p1z - 0.06, -44); pop(T.rot1 + 0.02, -40); for (let k = 1; k < 4; k++) tic(T.rot1 + k * 0.16, -44);
papel(T.p1c - 0.02, -41, 0.35); birome(T.raya1, 0.14); birome(T.raya2, 0.14);
// P2 · al otro día
whoosh(T.p2 - 0.05, -46); paj(T.p2 + 0.1, T.p2z); s("sfx/k-cloth_1.wav", T.p2 + 0.15, 0, { techo: -46 });
baldosa(T.clac, -34);
whoosh(T.p2z - 0.04, -46); s("sfx/k-dos-tonos.wav", T.p2z + 0.3, 0, { techo: -42 });
voz("g4", T.g4, NIV("g4"));
paj(T.p2r - 0.05, T.p2e, -44);   // la pausa: solo el pájaro
voz("m5", T.m5, NIV("m5"));
s("bgm/pizzicato.wav", T.p2e, 0, { desde: 2.0, dur: r2(T.p4m - T.p2e), fi: 0.12, fin: 0.03, techo: -39 });   // corta seca antes de "No lo muevas."
whoosh(T.p2e - 0.04, -46); s("sfx/bsb-cajon-madera.wav", T.p2e + 0.02, 0, { techo: -46, dur: 0.35, fin: 0.12 });
voz("g6", T.g6, NIV("g6"));
// P3 · las botas
whoosh(T.p3 - 0.04, -48); voz("p7", T.p7, NIV("p7"));
whoosh(T.p3b - 0.04, -47); s("sfx/paso-2.wav", T.pisa2, 0, { techo: -35 });
s("sfx/k-cloth_2.wav", T.p3k + 0.05, 0, { techo: -46 });
// P4 · tres meses después
s("sfx/whoosh.mp3", T.p4 - 0.12, 0, { techo: -40 });
voz("t8", T.t8, NIV("t8"));
paj(T.p4p - 0.1, T.p4b, -45);
voz("m9", T.m9, NIV("m9"));
s("sfx/k-cloth_1.wav", T.sube - 0.04, 0, { techo: -42 }); s("sfx/k-creak.wav", T.sube + 0.05, 0, { techo: -46, dur: 0.4, fin: 0.1 }); s("sfx/paso-1.wav", T.baja + 0.12, 0, { techo: -35 });
pop(T.rot4 + 0.02, -39); for (let k = 1; k < 3; k++) tic(T.rot4 + k * 0.18, -44);
s("bgm/pizzicato.wav", T.p4q, 0, { desde: 5.0, dur: r2(P1 - T.p4q), fi: 0.1, fin: 0.1, techo: -42 });
s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: 0.6, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -40 });
s("voice/narrador.wav", P1 + 0.04, 0.5, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.04 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.02, 0.5, MAS]) pop(P1 + d + 0.02, -43);
s("sfx/whoosh.mp3", P2 - 0.25, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 0.8, dur: r2(T.c - P2 + 0.05), fi: 0.4, fin: 0.1, techo: -38 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
// Q1 · la cinta, la calculadora, la partida, la compra
paj(P2 + 0.2, T.q1i); s("sfx/bsb-cinta.wav", P2 - 0.05, 0, { techo: -42, dur: 0.5, fin: 0.15 });
voz("p11", T.p11, NIV("p11"));
whoosh(T.q1i - 0.04, -46); tecla(T.tec1); tecla(T.tec2); pop(T.cortes, -43); tic(T.caj11, -40); tic(T.caj12, -40); tic(T.caj13, -39); ding(T.caj13 + 0.04, -39);
voz("m12", T.m12, NIV("m12")); whoosh(T.q1p - 0.04, -48); voz("p13", T.p13, NIV("p13"));
s("sfx/bsb-cinta.wav", T.enrolla, 0, { techo: -41, dur: 0.6, fin: 0.15, vel: 1.3 });
whoosh(T.q1j - 0.04, -46); pop(T.rotQ1, -42); toque(T.compra, -37); ding(T.reserva + 0.03, -38);
// Q2 · el mostrador: el pedido, la pila, 21 → 8
galpon(T.q2, T.q3); whoosh(T.q2 - 0.04, -47); s("sfx/ding.mp3", T.pedido, 0, { techo: -39, dur: 0.8, fin: 0.3 });
s("sfx/bsb-cajon-madera.wav", T.palmea, 0, { techo: -40, dur: 0.35, fin: 0.12 }); voz("g14", T.g14, NIV("g14"));
whoosh(T.q2t - 0.04, -47); for (let k = 0; k < 5; k++) tic(T.baja8 - 0.24 + k * 0.06, -43); ding(T.baja8 + 0.05, -40);
// Q3 · la última baldosa: clac, la maza
whoosh(T.q3 - 0.05, -46); baldosa(T.clac2, -34); s("sfx/madera-golpe.wav", T.maza - 0.02, 0, { techo: -39, dur: 0.3, fin: 0.1 });
paj(T.q3 + 0.9, T.q3g); voz("m15", T.m15, NIV("m15")); galpon(T.q3g, T.q3m); whoosh(T.q3g - 0.04, -48); voz("g16", T.g16, NIV("g16"));
whoosh(T.q3m - 0.04, -48); voz("m17", T.m17, NIV("m17")); galpon(T.q3h, T.q4); voz("g18", T.g18, NIV("g18"));
// Q4 · tres meses después
s("sfx/whoosh.mp3", T.q4 - 0.12, 0, { techo: -41 }); voz("t8", T.t8b, NIV("t8"));
s("sfx/k-cloth_2.wav", T.q4p + 0.02, 0, { techo: -43 }); s("sfx/sorbo.wav", T.q4p - 0.28, 0, { techo: -40, dur: 0.6, fin: 0.12 });
voz("p19", T.p19, NIV("p19")); whoosh(T.q4m - 0.04, -48); voz("m20", T.m20, NIV("m20"));
whoosh(T.q4i - 0.04, -46); pop(T.rotQ4, -42); toque(T.compra2, -37); ding(T.reserva2 + 0.03, -38);
// C
galpon(T.c, DUR); whoosh(T.c - 0.06, -46); voz("g21", T.g21, NIV("g21")); pop(T.palabra + 0.02, -40); pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja
for (const t of [T.g2, T.m3, T.g4, T.m5, T.g6, T.p7, T.t8, T.t8 + CORTE.t8, T.m9, T.p11, T.m12, T.m12 + CORTE.m12, T.p13, T.g14, T.g14 + CORTE.g14, T.m15, T.g16, T.m17, T.g18, T.t8b, T.t8b + CORTE.t8, T.p19, T.m20]) pop(t - 0.04, -44);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99) && !(x[3].sinDuckDesde !== undefined && b > x[3].sinDuckDesde)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.6])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.4);   // (r1) 0,42 → 0,3: los huecos no quedan en pozo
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
const IRIS_C = "540px 1520px";   // el iris abre sobre el piso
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
      <div id="precarga">CORRALONES</div><div id="precarga2">12 CAJAS JUSTO</div>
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
