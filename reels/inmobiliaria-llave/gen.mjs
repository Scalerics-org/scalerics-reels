// Genera todo inmobiliaria-llave desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las
//     voces (bocas) y los tiempos de palabra que usa la escena
//   - compositions/*.html: la capa plana de arriba (INMOBILIARIAS + "Sábado, 10:00." del cuadro 0, los chips de día y
//     hora, el cartel "Un sistema más tarde…", "Comentá LLAVES" y la línea chica final); las burbujas, los rótulos y las
//     tarjetas son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Base: reels/inmobiliaria-busqueda. Línea "ANTES QUE TODO": parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo del
// canvas) y la parte 2 (P2 a DUR, la solución funcionando, con el cierre adentro).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace la
// mezcla. VER=portada: el plano de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): a1 Ana "¿Y la llave?" (P1 y Q3) · d1 Diego "La tiene Romina. Ya viene." ·
// r1 Romina "Tengo una que dice «P. C.»." · d2 Diego por el altavoz "¡Esa!" · r2 "¿Punta Carretas o Paso Carrasco?" ·
// a2 "Tenemos otra a las once." · r3c "¿Y ellos?" · d3 "Se fueron." · r4 "¿Les mostraste algo?" (P4 y Q4) ·
// d4 "La puerta." · ra Ramón "¿Para el 4A? Yo tengo copia." · nar "Un sistema más tarde." (reusado) · d1c "La tiene
// Romina." (Q1, línea propia: 18-diego) · r5 "Dice «Punta Carretas». Entero." · d5 "Acá." · d6 "Todo. El lunes firman." ·
// s1 Silvana "Comentá LLAVES y te mando cómo funciona para tu inmobiliaria."
const VOCES = ["a1", "d1", "r1", "d2", "r2", "a2", "r3c", "d3", "r4", "d4", "ra", "d1c", "r5", "d5", "d6", "s1"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = {};
// dónde arranca la segunda frase de una toma de dos tiempos: el fin de la primera pausa interna (silencedetect)
const pausas = (v, dmin = 0.12) => {
  const txt = execSync(`ffmpeg -hide_banner -nostats -i assets/voice/${v}.wav -af silencedetect=noise=-34dB:d=0.08 -f null - 2>&1`).toString();
  return [...txt.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]).filter(([e, d]) => e < LEN[v] - 0.2 && e > 0.25 && d >= dmin).map(([e]) => r2(e));
};
const pausa = (v, dmin = 0.12, i = 0) => { const p = pausas(v, dmin); if (!p.length) throw new Error(`sin pausa interna en ${v}`); return p[Math.min(i, p.length - 1)]; };
const T = {};
// ---- parte 1 · sábado 10:00, el portal del edificio de Punta Carretas ----
// P1 · cuadro 0: el portal, Diego en el escalón, Ana (carpeta) y Martín (reloj); "¿Y la llave?" / "La tiene Romina. Ya viene."
T.a1 = 0.1;
T.d1 = r2(T.a1 + LEN.a1 + 0.15);
T.yaViene = r2(T.d1 + 0.97);                     // d1 no tiene pausa: el valle de energía entre las dos frases (partes/env.py)
T.rotR = r2(T.d1 + 0.5);                         // "Romina: en Carrasco" con la guía hacia afuera del cuadro
// P2 · Carrasco: Romina con el llavero de 25 y el celular en altavoz; el inserto de la etiqueta "P. C."
T.p2 = r2(Math.max(T.d1 + LEN.d1 + 0.14, T.rotR + 1.2));
T.r1 = r2(T.p2 + 0.12); T.pc = r2(T.r1 + 1.02);  // (ronda 3) "pe" empieza en r1 + 1,04 (partes/env.py): el resaltado entra con la voz
T.p2i = r2(T.r1 + 0.82);                         // inserto: la etiqueta "P. C." (≥ 55 %)
T.p2b = r2(T.r1 + LEN.r1 + 0.06);                // vuelve a Romina: "¡Esa!" por el altavoz / "¿Punta Carretas o Paso Carrasco?"
T.d2 = r2(T.p2b + 0.04);
T.r2 = r2(T.d2 + LEN.d2 + 0.15);
// P3 · 10:40: el portal; Diego baja el celular; "Tenemos otra a las once."; se van por la izquierda saludando
T.p3 = r2(T.r2 + LEN.r2 + 0.12);
T.a2 = r2(T.p3 + 0.32); T.rotMA = r2(T.a2 + 0.4); T.seVan = r2(T.a2 + LEN.a2 - 0.25);
// P4 · 10:55: Diego sentado en el escalón; Romina llega corriendo con el llavero en alto
T.p4 = r2(Math.max(T.a2 + LEN.a2 + 0.3, T.rotMA + 1.25));
T.r3 = r2(T.p4 + 0.48); T.yEllos = T.r3;   // r3c: "¿Y ellos?" (línea propia: 17-romina)
T.d3 = r2(T.r3 + LEN.r3c + 0.15);
T.p4r = r2(T.d3 + LEN.d3 + 0.05); T.r4 = r2(T.p4r + 0.1);   // plano medio de Romina: "¿Les mostraste algo?"
T.p4d = r2(T.r4 + LEN.r4 + 0.3); T.d4 = r2(T.r4 + LEN.r4 + 0.68);   // primer plano de Diego: la pausa y "La puerta."
T.p4g = r2(T.d4 + LEN.d4 + 0.32); T.rotP = r2(T.p4g + 0.06);   // los dos quietos; UN rótulo (11:40 + la comisión), arriba
// P5 · desde la vereda (Diego sigue sentado en el cantero, Romina al lado): el portal se abre desde adentro y sale Ramón,
// el portero: "¿Para el 4A? Yo tengo copia."
T.p5 = r2(T.rotP + 1.42); T.abre = r2(T.p5 - 0.3);   // (ronda 2) la hoja se abre en el fondo del plano anterior: al corte ya está abierta y no cruza a Ramón
T.ra = r2(T.p5 + 0.36); T.yoTengo = r2(T.ra + pausa("ra"));
T.p5b = r2(T.yoTengo - 0.08);                    // Ramón de frente, el llavero del cinturón
T.rotC = r2(T.yoTengo + 0.3);
T.p5c = r2(T.ra + LEN.ra - 0.2);                 // (ronda 1) vuelve a los tres sobre "copia.": los dos se miran; Romina baja el llavero
const P1 = r2(Math.max(T.p5c + 0.8, T.rotC + 1.25));
const P2 = r2(P1 + Math.max(2.2, LEN.nar - 0.1));   // la cola de "tarde" se pisa con el iris
// ---- parte 2 ----
// Q1 · viernes 17:00, la oficina: Diego agenda la visita en el celular; al guardar, "Llave PTC-07: afuera · la tiene Romina"
T.q1 = P2; T.q1i = P2;   // (ronda 1) el iris abre directo sobre el celular (sin el plano corto de Diego mirándolo)
T.campo = [0, 1, 2].map((i) => r2(T.q1i + 0.2 + i * 0.14)); T.guarda = r2(T.q1i + 0.75); T.aviso = r2(T.guarda + 0.16);
T.d1c = r2(T.aviso + 0.18); T.pide = r2(T.d1c + LEN.d1c - 0.3); T.enviado = r2(T.pide + 0.18); T.rotQ1 = r2(T.aviso + 0.3);   // (ronda 2) toca el botón mientras termina de leerlo: "Aviso enviado" queda ≥ 0,9 s
// Q1b · Carrasco: le vibra el celular a Romina; el aviso; la etiqueta nueva; "Dice «Punta Carretas». Entero."
T.q1b = r2(Math.max(T.enviado + 0.95, T.rotQ1 + 1.25)); T.vibra = r2(T.q1b + 0.04);
T.q1bi = r2(T.q1b + 0.8);
T.q1be = r2(T.q1bi + 1.8); T.r5 = r2(T.q1be + 0.12); T.entero = r2(T.r5 + pausa("r5", 0.2));
T.q1bf = r2(T.entero - 0.06);                    // vuelve a Romina en "Entero." (sonríe con el llavero en alto)
// Q2 · viernes 18:30, el tablero: Romina escanea la PTC-07 en la tablet y la cuelga; el registro de la tablet (devuelta y
//      reservada para la visita del sábado). (ronda 1) Sin el retiro del sábado: ese tiempo va a los insertos.
T.q2 = r2(T.r5 + LEN.r5 + 0.18); T.escanea = r2(T.q2 + 0.4); T.cuelga = r2(T.q2 + 0.72);
T.q2i = r2(T.q2 + 0.9); T.devuelta = r2(T.escanea + 0.04); T.reservada = r2(T.q2i + 0.3); T.rotQ2 = r2(T.q2i + 0.45);
// Q3 · sábado 10:00: el MISMO encuadre del cuadro 0; el mismo "¿Y la llave?"; "Acá." (la llave en alto) y corte limpio al
//      inserto de la llave con su etiqueta impresa; Q3b: abre el portal, entran, Ramón saluda al fondo
T.q3 = r2(T.q2i + 1.8); T.a1b = r2(T.q3 + 0.15);
T.d5 = r2(T.a1b + LEN.a1 + 0.15); T.levanta = r2(T.d5 - 0.22);
T.q3i = r2(T.d5 + 0.06); T.q3b = r2(T.q3i + 0.9);
T.abre2 = r2(T.q3b + 0.1); T.entran = r2(T.abre2 + 0.3);
// Q4 · sábado 11:10, la oficina: Diego entra; el mismo "¿Les mostraste algo?"; "Todo. El lunes firman."; cuelga y escanea;
//      el monitor de Silvana: "Dónde está cada llave", ALQUILADO ✓, la comisión en verde (completo ≥ 1,5 s)
T.q4 = r2(T.entran + 0.75); T.r4b = r2(T.q4 + 0.36);
T.q4d = r2(T.r4b + LEN.r4 + 0.05); T.d6 = r2(T.q4d + 0.1); T.lunes = r2(T.d6 + pausa("d6", 0.2));
T.q4i = r2(T.d6 + LEN.d6 + 0.12); T.pip = r2(T.q4i - 0.05);
T.num = [0, 1, 2].map(() => r2(T.q4i + 0.12)); T.fila = r2(T.q4i + 0.36); T.reserv = r2(T.q4i + 0.48); T.comV = r2(T.q4i + 0.6);
// Z · el cierre: Silvana a cámara; la tarjeta "Comentá LLAVES" desde "Comentá"
T.s1 = r2(T.q4i + 1.92); T.z = r2(T.s1 + 0.38); T.palabra = T.z;   // J-cut: "Comentá" sobre el monitor; el corte y la tarjeta en "LLAVES"
const DUR = Math.ceil((Math.ceil((T.s1 + LEN.s1 + 0.2) * 30) / 30) * 1e4) / 1e4;   // (ronda 3) un poco más de aire en la cola (el cierre queda ≤ 3,2 s)
T.cierre = r2(DUR - 1.5);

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
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const PAL = ${JSON.stringify(PAL)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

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
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); }`;

// P1 · el rubro: "INMOBILIARIAS" enorme arriba, entero desde el cuadro 0, y el chip "Sábado, 10:00." debajo; el rubro se
// va cuando Diego dice "La tiene Romina." y el chip sube a su lugar hasta el corte a Carrasco
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2), sale = r2(T.d1 + 0.45);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 30px; right: 30px; top: 96px; padding: 26px 6px 28px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 108px/1.06 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 324px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>INMOBILIARIAS</em></span></div></div>
      <div class="chip">Sábado, 10:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to(q(".caja"), { y: -460, duration: 0.22, ease: "power2.in" }, ${r2(sale - 0.22)});
      tl.to(q(".chip"), { y: -228, duration: 0.22, ease: "power2.inOut" }, ${r2(sale - 0.1)});
      // (ronda 3) el chip dura hasta el corte a Carrasco (sin salida: desaparecía un cuadro antes)`,
  });
}
// los chips de día y hora (arriba a la izquierda)
const CHIPS = [
  ["s02-chip", T.p3, T.p4, "10:40."],
  ["s03-chip", T.p4, T.p4r, "10:55."],
  ["s04-chip", P2, T.q1b, "Viernes, 17:00."],
  ["s05-chip", T.q2, T.q3, "Viernes, 18:30."],
  ["s07-chip", T.q3, T.q4, "Sábado, 10:00."],
  ["s08-chip", T.q4, T.q4d, "Sábado, 11:10."],
];
for (const [id, a, b, txt] of CHIPS) {
  const ini = r2(a), dur = r2(b - a);
  ESC.push([id, ini, dur, "arriba"]);
  const entra = `tl.fromTo(q(".chip"), { scale: 0.6, opacity: 0, transformOrigin: "0% 50%" }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);`;
  const sale = `tl.to(q(".chip"), { scale: 0.6, opacity: 0, duration: 0.14, ease: "power2.in" }, ${r2(dur - 0.16)});`;
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      ${entra}
      ${sale}`,
  });
}

// el cartel "Un sistema más tarde…" (time card de dibujito, de marca, hecho de cero; el de resto-reservas). Va
// DEBAJO del canvas. No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraC = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraC).join('<span class="esp"></span>')}</span>`;
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: -300px; right: -300px; top: 730px; text-align: center; white-space: nowrap; transform: rotate(-4deg); }   /* (ronda 3) centrado de verdad: la línea más ancha que el cuadro se corría a la derecha */
    P .linea { display: block; font: 900 138px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 122px; }
    P .linea.c { font-size: 126px; margin-top: 26px; }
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
          <circle class="bu" cx="1150" cy="1700" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1620" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1120" cy="1640" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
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
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : 0.92 + (i - nAB) * 0.035;   // "más tarde…" entra cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.42)});   // se va antes del iris, achicándose (sin fundido: no queda un cuadro semitransparente)
      tl.set(q(".texto"), { opacity: 0 }, ${r2(dur - 0.32)});`,
  });
}

// F · "Comentá LLAVES" + "y te mando cómo funciona para tu inmobiliaria", debajo de la cara de Silvana
{
  const id = "s05-palabra", ini = T.palabra, dur = r2(DUR - T.palabra + 0.1);   // hasta el último cuadro
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 40px; right: 40px; top: 1150px; padding: 14px 10px 22px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 84px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 116px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 14px; font: 700 46px/1.2 "Lexend", sans-serif; color: ${NAVY}; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>LLAVES</em></span></div><div class="c">y te mando cómo funciona<br>para tu inmobiliaria</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.7, y: 60 }, { scale: 1, y: 0, duration: 0.26, ease: "back.out(1.1)", immediateRender: true }, 0);   // (r1) el rebote ya no toca los bordes
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.45);
      tl.to(q(".caja"), { y: -200, duration: 0.3, ease: "power2.inOut" }, ${r2(T.cierre - T.palabra - 0.12)});   // (ronda 2) sube para dejarle lugar a la barra: todo queda arriba de y 1560`,
  });
}
// la línea chica final (abajo): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1362px; padding: 10px 22px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 40px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 6px; font: 800 58px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cada llave: quién la tiene</div><div class="a">y para qué visita</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 700 }, { y: 0, duration: 0.32, ease: "back.out(1.2)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto: cada SFX (y la música y el ambiente) queda como mucho en TECHO LUFS (sonoridad momentánea máxima del
// tramo que suena); las voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -31;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, pan = 0) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, pan }); VOZ.push([r2(t - 0.75), r2(t + LEN[f] + 0.95)]); };
const pasos = (a, b, n, techo = -46) => { for (let i = 0; i < n; i++) s(`sfx/paso-${i % 5}.wav`, a + ((b - a) * i) / n, 0, { techo, lp: 2500 }); };
const vibra = (t, techo = -38, dur = 0.5) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.1 });
const noti = (t, techo = -38) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.35, fin: 0.12 });
const tic = (t, techo = -42) => s("sfx/tic-real.mp3", t, 0, { techo, dur: 0.12, fin: 0.04 });
const ding = (t, techo = -38) => s("sfx/ding.mp3", t, 0, { techo, hp: 500 });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tecla = (t, techo = -42) => s("sfx/key-press.mp3", t, 0, { techo, dur: 0.12, fin: 0.04 });
const campana = (t, techo = -36) => s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 });
// ---- parte 1 ----
// ambiente: la calle (portal) y la calle con pájaros (Carrasco); en la oficina, el zumbido bajo
const calle = (a, b, desde = 0, techo = -50) => s("sfx/calle.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.05, fin: 0.12, techo, hp: 75 });
const amb = (a, b, desde = 0, techo = -54) => s("sfx/zumbido.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.05, fin: 0.2, techo, lp: 600 });
const llaves = (t, techo = -40, o = {}) => s("sfx/llaves.wav", t, 0, { techo, ...o });
const pip = (t, techo = -40) => s("sfx/bsb-pip.wav", t, 0, { techo });
const tick = (t, techo = -40) => s("sfx/k-tick-1.wav", t, 0, { techo });
calle(0, T.p2, 0); calle(T.p3, P1, 6);
calle(T.p2, T.p3, 3, -53); s("sfx/pajaro.wav", T.p2 + 0.2, 0, { techo: -46, fin: 0.4 });
s("sfx/auto-pasa.wav", T.p3 + 0.3, 0, { techo: -50, fin: 0.6 }); s("sfx/auto-pasa.wav", T.p4g - 0.6, 0, { techo: -52, fin: 0.6, vel: 0.92 });
// la música: baja 0,5 s antes de "La puerta." (no se corta), queda baja en el remate y corta seca en el stinger
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(P1 + 0.02), fin: 0.03, techo: -33, duck: [[r2(T.d4 - 0.85), r2(T.d4 + LEN.d4 + 0.3), 0.75]] });
// P1 · el celular al bolsillo; "¿Y la llave?" / "La tiene Romina. Ya viene."; el rótulo
s("sfx/k-cloth_1.wav", 0.02, 0, { techo: -46 });
voz("a1", T.a1);
voz("d1", T.d1);
tick(T.rotR, -42);
// P2 · el corte a Carrasco; el llavero; el inserto de la etiqueta; "¡Esa!" por el altavoz; "¿Punta Carretas o Paso Carrasco?"
s("sfx/whoosh-short.mp3", T.p2 - 0.05, 0, { techo: -44 });
llaves(T.p2 + 0.02, -38);
voz("r1", T.r1);
s("sfx/whoosh-short.mp3", T.p2i - 0.05, 0, { techo: -46 }); tick(T.p2i + 0.05, -40); llaves(T.p2i + 0.02, -44, { dur: 0.6, fin: 0.2 });
s("sfx/whoosh-short.mp3", T.p2b - 0.04, 0, { techo: -48 });
voz("d2", T.d2, 1);   // (ronda 3) toma nueva "¡Sí, esa!" (20-diego-c) y +3 dB: era la línea más baja
voz("r2", T.r2);
llaves(T.r2 + 0.25, -44, { dur: 0.7, fin: 0.25 });
// P3 · 10:40: "Tenemos otra a las once."; se van (pasos)
s("sfx/whoosh-short.mp3", T.p3 - 0.05, 0, { techo: -46 });
s("sfx/k-cloth_1.wav", T.p3 + 0.1, 0, { techo: -46 });
voz("a2", T.a2);
tick(T.rotMA, -42);
pasos(T.seVan, T.p4 - 0.05, 6, -46);
// P4 · 10:55: Romina llega corriendo (pasos rápidos, el llavero sacudido); "¡Llegué! ¿Y ellos?" / "Se fueron." / "¿Les mostraste algo?"
s("sfx/whoosh-short.mp3", T.p4 - 0.05, 0, { techo: -46 });
pasos(T.p4 + 0.05, T.r3 - 0.18, 5, -44);   // (ronda 3) la corrida termina cuando frena (~10,6): no pisa "¿Y ellos?"
llaves(T.p4 + 0.1, -40, { dur: 0.6, fin: 0.25 });
voz("r3c", T.r3);
voz("d3", T.d3);
s("sfx/whoosh-short.mp3", T.p4r - 0.04, 0, { techo: -50 });
voz("r4", T.r4);
s("sfx/whoosh-short.mp3", T.p4d - 0.04, 0, { techo: -52 });
voz("d4", T.d4);
// los rótulos (nada encima del remate)
tick(T.rotP, -40);
// P5 · el portal se abre desde adentro; Ramón y su llavero del cinturón (más grave); el stinger
s("sfx/whoosh-short.mp3", T.p5 - 0.04, 0, { techo: -48 });
s("sfx/puerta-abre.wav", T.abre, 0, { techo: -35 });
llaves(T.abre + 0.25, -44, { vel: 0.8, lp: 3000 });
voz("ra", T.ra);
s("sfx/whoosh-short.mp3", T.p5b - 0.04, 0, { techo: -50 });
tick(T.rotC, -42);
s("sfx/whoosh-short.mp3", T.p5c - 0.04, 0, { techo: -50 });
llaves(T.p5c + 0.15, -46, { dur: 0.5, fin: 0.2 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 - 0.22, 0, { techo: -31, dur: 0.6, fin: 0.25 });   // (ronda 2) 0,25 s antes: no queda pegado al narrador
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.04 + LEN.nar + 0.45)]);
for (const d of [0.12, 0.45, 0.95, 1.4]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.6, fin: 0.8, techo: -40 });
amb(P2, T.q1b); calle(T.q1b, T.q2, 9, -53); amb(T.q2, T.q3); calle(T.q3, T.q4, 2); amb(T.q4, DUR);
// Q1 · el celular de Diego: los campos, Guardar, el aviso, "La tiene Romina.", pedirle que la devuelva
T.campo.forEach((t) => pop(t, -39));   // (ronda 3) los SFX de interfaz de la parte 2, cerca del techo (-31)
toque(T.guarda, -34); s("sfx/k-tono.wav", T.aviso, 0, { techo: -35 });
voz("d1c", T.d1c);
pop(T.rotQ1, -38);
toque(T.pide, -34); ding(T.enviado, -33);
// Q1b · Carrasco: vibra el celular de Romina; el aviso; el llavero; la etiqueta nueva; "Dice «Punta Carretas». Entero."
s("sfx/whoosh-short.mp3", T.q1b - 0.05, 0, { techo: -46 });
vibra(T.vibra, -34, 0.35); noti(T.vibra + 0.06, -35);
s("sfx/whoosh-short.mp3", T.q1bi - 0.05, 0, { techo: -46 });
s("sfx/whoosh-short.mp3", T.q1be - 0.05, 0, { techo: -46 }); llaves(T.q1be - 0.02, -35, { dur: 0.7, fin: 0.25 }); pop(T.q1be + 0.08, -36);
voz("r5", T.r5);
s("sfx/whoosh-short.mp3", T.q1bf - 0.04, 0, { techo: -50 });
// Q2 · el tablero: el escaneo (pip + ding) y la llave al gancho; el registro en la tablet
s("sfx/whoosh-short.mp3", T.q2 - 0.05, 0, { techo: -46 });
pip(T.escanea, -35); ding(T.devuelta, -36); s("sfx/k-metal-click.wav", T.cuelga, 0, { techo: -35 });
s("sfx/whoosh-short.mp3", T.q2i - 0.05, 0, { techo: -48 }); pop(T.reservada, -37); pop(T.rotQ2, -37);
// Q3 · el mismo portal: "¿Y la llave?" / "Acá." (tintinea); abre el portal; entran; el ascensor lejos
s("sfx/whoosh-short.mp3", T.q3 - 0.05, 0, { techo: -46 });
voz("a1", T.a1b);
llaves(T.d5 - 0.42, -34, { dur: 0.8, fin: 0.3 });
voz("d5", T.d5, 2);   // (ronda 3) "Acá." +3 dB
s("sfx/whoosh-short.mp3", T.q3i - 0.04, 0, { techo: -48 }); pop(T.q3i + 0.06, -42);
llaves(T.q3i + 0.44, -34, { dur: 0.5, fin: 0.2 });   // (ronda 2) el segundo tintineo, en el inserto, después de "Acá."
s("sfx/whoosh-short.mp3", T.q3b - 0.04, 0, { techo: -48 });
s("sfx/puerta-abre.wav", T.q3b - 0.14, 0, { techo: -34 });   // (ronda 3) con la hoja, que ya se está abriendo al corte
pasos(T.entran, T.q4 - 0.1, 4, -46);
s("sfx/elevador.wav", T.entran + 0.1, 0, { techo: -52, dur: 1.2, fin: 0.4, lp: 2500 });
// Q4 · la oficina: pasos de Diego; "¿Les mostraste algo?" / "Todo. El lunes firman."; cuelga (click + pip); el panel
s("sfx/whoosh-short.mp3", T.q4 - 0.05, 0, { techo: -46 });
pasos(T.q4 + 0.05, T.r4b + 0.3, 3, -46);
voz("r4", T.r4b);
s("sfx/whoosh-short.mp3", T.q4d - 0.04, 0, { techo: -50 });
voz("d6", T.d6);
s("sfx/k-metal-click.wav", T.pip - 0.12, 0, { techo: -42 }); pip(T.pip, -40);
s("sfx/whoosh.mp3", T.q4i - 0.08, 0, { techo: -42 });
tick(T.num[0], -37); pop(T.fila, -38);
s("sfx/cero.mp3", T.reserv, 0, { techo: -34 }); ding(T.comV, -35);
// Z · el cierre: Silvana a cámara; pop en la tarjeta; la línea chica
s("sfx/whoosh-short.mp3", T.z - 0.06, 0, { techo: -46 });
voz("s1", T.s1);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// (ronda 3) en la parte 2 los SFX pueden subir hasta su techo (antes la ganancia máxima era 0 dB y quedaban en -32 a -36)
for (const x of S) if (x[1] >= P2 && !x[3].voz && !x[3].loop && x[0].startsWith("sfx/")) x[2] = 12;
// (r1) los whooshes de corte +3 dB (en el celular no se oían)
for (const x of S) if (x[0].startsWith("sfx/whoosh")) x[3].techo = Math.min(-34, (x[3].techo ?? -40) + 3);
// la cama +7 dB; en los tramos sin voz (el ding de P6, Q3) los SFX +4 dB (nunca por encima del techo)
for (const x of S) { const [f, t0, , o] = x; if (o.voz) continue; if (f.startsWith("bgm/")) { o.techo = Math.min(TECHO, (o.techo ?? TECHO) + 7); continue; }
}
// la música: duck debajo de cada voz (~0,3) para que la voz quede ≥ 6 LU arriba; en la pausa P3b se corta seca
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.3])]; }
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
// el bus suma +6 dB antes del limitador: el techo se cumple DESPUÉS del bus (por eso -6)
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, Math.min(o.techo ?? TECHO, TECHO) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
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
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,alimiter=limit=0.5:attack=2:release=60:level=false", "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla-lim.wav"]);
  fs.renameSync("assets/audio/mezcla-lim.wav", "assets/audio/mezcla-cruda.wav");
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  const OBJ = Number(process.env.OBJ ?? -14);
  const txt = execSync(`ffmpeg -hide_banner -i assets/audio/mezcla-cruda.wav -af ebur128 -f null - 2>&1`).toString();
  const I = Number([...txt.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", `volume=${r2(OBJ - I)}dB,atrim=duration=${DUR}`, "-ar", "48000", "assets/audio/mezcla.wav"]);
  fs.writeFileSync("assets/audio/ganancia.txt", String(r2(OBJ - I)));
  fs.unlinkSync("assets/audio/mezcla-cruda.wav");
}

// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 10 + i, 1)).join("\n"); // el cartel va siempre
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 1000px";   // el iris se abre desde el centro (Q1: el mismo encuadre del cuadro 0)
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
      <div id="precarga">Llaves<span style="font-family: 'Caveat'">¿?</span></div>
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
      // corte seco al cartel; la parte 2 entra por un iris
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(0px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.z} (${r2(DUR - T.z)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
