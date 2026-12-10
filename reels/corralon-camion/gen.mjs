// Genera todo corralon-camion desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca la segunda mitad de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (CORRALONES del cuadro 0, los chips de hora, el cartel "Un sistema de
//     reparto más tarde…", "Comentá REPARTO" y la línea chica final); las burbujas y los rótulos son 3D pegados a la cámara
//     (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/corralon-cuenta (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): m1 Mónica "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala." · g2
// Gustavo "Salió a las ocho." · c3 Cacho "Gustavo. Acá dice: después del eucalipto." · g4 Gustavo (altavoz) "Sí. Después del
// eucalipto." · c5 "Son todos eucaliptos." · m6 "Gustavo, llegó la arena." · g7 "¿Viste?" · m8 "Al de al lado." · t9 Tito
// "¡Gracias, Gustavo!" · nar "Un sistema de reparto más tarde." · g11 "¿Dirección?" · m12 "Después del eucalipto." · g13
// "Mandame la ubicación." · m14 "Pepe: diez y cuarenta." · p15 Pepe "Suelto la pala." · c16 "Era este eucalipto." · t17
// "Gustavo, ¿no se te pierde otra arena?" · g18 "Ya no. Mandame la ubicación." · g19 "Comentá REPARTO y te mando…"
const VOCES = ["m1", "g2", "c3", "g4", "c5", "m6", "g7", "m8", "t9", "g11", "m12", "g13", "m14", "p15", "c16", "t17", "g18", "g19"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { g19: JSON.parse(fs.readFileSync("assets/voice/palabras-g19.json", "utf8")) };
const T = {};
const ALIAS = {};
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca la segunda mitad de las líneas en dos tiempos (los huecos de partes/procesar.sh)
const CORTE = { m1: 1.71, c3: 0.87, g4: 0.39, t17: 0.91, g18: 0.86 };
// ---- parte 1 · martes de mañana ----
// P1 · cuadro 0: la obra de Mónica parada, Pepe abrazado a la pala: "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala."
T.m1 = 0.12;
// P2 · el mostrador: Gustavo con el tubo: "Salió a las ocho." · le vibra el celular ("Cacho") y la cámara entra
T.p2 = r2(fin("m1") + 0.03); T.g2 = r2(T.p2 + 0.08); T.vibra = r2(fin("g2") + 0.05);   // (r2) menos aire
// P3 · la cabina: Cacho con la hoja en el parasol: "Gustavo. Acá dice: después del eucalipto." · P3h el inserto de la hoja
T.p3 = r2(T.vibra + 0.32); T.c3 = r2(T.p3 + 0.06); T.p3h = r2(T.c3 + CORTE.c3 + 0.75); T.rotP3 = r2(T.p3h + 0.35);
// P3g · "Sí. Después del eucalipto." por el altavoz y la grúa: la cámara sale por el parabrisas y sube: la fila de eucaliptos
T.g4 = r2(fin("c3") + 0.07); T.grua = r2(T.g4 - 0.05);
// P3c · primer plano de Cacho: "Son todos eucaliptos." · la pausa
T.p3c = r2(fin("g4") + 0.75); T.c5 = r2(T.p3c + 0.3);
// P4 · 10:30, la obra: "Gustavo, llegó la arena." / "¿Viste?" / sube en puntas de pie: "Al de al lado."
T.p4 = r2(fin("c5") + 0.55); T.m6 = r2(T.p4 + 0.08); T.g7 = r2(fin("m6") + 0.08); T.puntas = r2(fin("g7") + 0.12); T.m8 = r2(fin("g7") + 0.7);   // (r1) pausa antes del remate
// P5 · la cámara cruza la medianera: la arena en la obra de Tito: "¡Gracias, Gustavo!" · el rótulo de la plata · el camión se va
T.p5 = r2(fin("m8") + 0.03); T.t9 = r2(T.p5 + 0.45); T.rotP5 = r2(T.t9 + 0.15);   // (r1) el rótulo de la plata entra con "¡Gracias,"
const P1 = r2(fin("t9") + 0.8);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.22));   // (r2) "más tarde…" hasta que termina el narrador
// ---- parte 2 ----
// Q1 · lunes 18:00, el mostrador: "¿Dirección?" / "Después del eucalipto." / "Mandame la ubicación." · Q1t la tablet: el pin cae
T.q1 = P2; T.g11 = r2(P2 + 0.25); T.m12 = r2(fin("g11") + 0.12); T.ceja = r2(fin("m12") + 0.02); T.g13 = r2(fin("m12") + 0.3);
T.q1t = r2(fin("g13") + 0.04); T.pin = r2(T.q1t + 0.3); T.rotQ1 = r2(T.q1t + 0.55); T.agendada = r2(T.q1t + 1.05);
// Q2c · martes 8:00: el aviso en el celular de Mónica ("Tu pedido salió · Llega 10:40") · Q2m la obra: "Pepe: diez y cuarenta."
// / "Suelto la pala."
T.q2c = r2(T.q1t + 1.2); T.llega = r2(T.q2c + 0.1); T.rotQ2 = r2(T.q2c + 0.35);
T.q2m = r2(T.q2c + 1.1); T.m14 = r2(T.q2m + 0.12); T.p15 = r2(fin("m14") + 0.1); T.levanta = r2(T.p15 - 0.1);
// Q3 · 10:38, el camino: el pin sobre UN eucalipto · Q3c Cacho: "Era este eucalipto."
T.q3 = r2(fin("p15") + 0.35); T.rotQ3 = r2(T.q3 + 0.45); T.q3c = r2(T.q3 + 1.35); T.c16 = r2(T.q3c + 0.12);
// Q4 · 10:41, la obra: la batea descarga en lo de Mónica, Pepe firma, la foto · Q4i el celular de Mónica: "Entregado"
T.q4 = r2(fin("c16") + 0.25); T.descarga = r2(T.q4 + 0.05); T.firma = r2(T.q4 + 0.85); T.foto = r2(T.q4 + 1.25); T.tito4 = r2(T.q4 + 0.4);
T.q4i = r2(T.q4 + 1.5); T.entregado = r2(T.q4i + 0.2); T.rotQ4 = r2(T.q4i + 0.3);
// Q5 · el mostrador: Tito "Gustavo, ¿no se te pierde otra arena?" / "Ya no. Mandame la ubicación." · Q5i el panel del día
T.q5 = r2(T.q4i + 1.0); T.t17 = r2(T.q5 + 0.12); T.g18 = r2(fin("t17") + 0.1);
T.q5i = r2(fin("g18") + 0.03); T.rotQ5 = r2(T.q5i + 0.3);
// C · Gustavo a cámara: "Comentá REPARTO…"
T.c = r2(T.q5i + 1.1); T.g19 = r2(T.c + 0.04);
const iCom = PAL.g19.findIndex((w) => /REPARTO/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.g19 + Math.max(0.2, (PAL.g19[iCom >= 0 ? iCom : 1].start ?? 0.2) + 0.02));
const DUR = Math.ceil((Math.ceil((T.g19 + LEN.g19) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.min(T.palabra + 0.6, DUR - 2.06));   // la línea final ≥ 2 s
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

// P1 · el rubro: "CORRALONES" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Martes, 10:05." debajo; se van con el corte al mostrador
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 34px; right: 34px; top: 70px; padding: 16px 0 24px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 138px/1.1 "Lexend", sans-serif; letter-spacing: -0.045em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 284px; font-size: 70px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>CORRALONES</em></span></div></div>
      <div class="chip">Martes, 10:05.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de fecha (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.p4, T.p5, "10:30.", ""],
  ["s02-chip", r2(T.q1 + 0.02), T.q1t, "Lunes, 18:00.", "verde"],
  ["s03-chip", T.q2c, T.q2m, "Martes, 8:00.", "verde"],
  ["s04-chip", T.q3, T.q3c, "10:38.", "verde"],
  ["s05-chip", T.q4, T.q4i, "10:41.", "verde"],
  ["s06-chip", T.q5, T.q5i, "Martes, 18:00.", "verde"],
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

// el cartel "Un sistema de reparto más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No dice
// "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 1.5);   // "más tarde…" entra cuando el narrador dice "más"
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
        ${lin("a", ["Un", "sistema"])}
        ${lin("b", ["de", "reparto"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const nA = qa(".linea.a .l").length, nB = qa(".linea.b .l").length;
      qa(".l").forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nA + nB ? 0.62 + (i - nA) * 0.03 : ${MAS} + (i - nA - nB) * 0.03;
        tl.fromTo(l, { scale: 0.35, opacity: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.12)});   // (r2) se va recién cuando termina el narrador, con el iris (sin cuadros verdes vacíos)`,
  });
}

// C · "Comentá REPARTO" + "y te mando cómo funciona para tu corralón", debajo de la cara de Gustavo
{
  const id = "s10-palabra", ini = r2(T.g19 - 0.02), dur = Math.ceil((DUR - ini) * 100) / 100;   // (r1) la tarjeta entra con "Comentá"   // hasta el último cuadro
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1010px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 108px/1.12 "Lexend", sans-serif; letter-spacing: -0.04em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>REPARTO</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu corralón</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(T.palabra - T.g19 + 0.04)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 100px; right: 100px; top: 1450px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Reparto a obra con ubicación,</div><div class="a">aviso y foto de cada entrega</div><div class="b">scalerics.com</div></div>`,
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
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const tecla = (t, techo = -43) => s("sfx/key-press.mp3", t, 0, { desde: 0.1, techo, dur: 0.15, fin: 0.05 });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const papel = (t, techo = -40, dur = 0.6) => s("sfx/papel.wav", t, 0, { desde: 0.38, techo, dur, fin: 0.12 });   // (r2) el archivo tiene 0,4 s mudos al principio
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
const birome = (t, dur = 0.5, techo = -42) => s("sfx/birome.wav", t, 0, { techo, dur, fin: 0.08 });
const carretilla = (a, b, techo = -44) => s("sfx/bsb-carretilla.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.08, fin: 0.15, techo, lp: 3200 });   // rueda de carretilla (BigSoundBank #2516, CC0)
const bolsa = (t, k = 0, techo = -42) => s(["sfx/k-bolsa-0.wav", "sfx/k-bolsa-2.wav", "sfx/k-bolsa-m.wav"][k % 3], t, 0, { techo });
const viento = (a, b, techo = -44) => s("sfx/bsb-viento.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.15, fin: 0.2, techo, lp: 2600 });   // viento en las hojas (BigSoundBank #0595, CC0)
const motor = (a, b, techo = -44, lp = 900) => s("sfx/k-motor-bajo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.15, fin: 0.25, techo, lp });
// ---- parte 1 ----
// P1 · la obra parada de mañana: pájaros, la calle lejos, viento suave; la música arranca seca
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p3c + 0.02), fin: 0.05, techo: -38, duck: [[T.g4 - 0.15, T.g4 + LEN.g4 + 0.1, 0.3]] });   // (r2) la cama baja ~3 dB bajo el altavoz
viento(0, T.p2 + 0.05, -48); s("sfx/pajaro.wav", 0.3, 0, { techo: -46, dur: 2.4, fin: 0.5 });
voz("m1", T.m1, -1);
// P2 · el mostrador: el galpón, el tubo; el celular que vibra; whoosh hacia la cabina
s("sfx/zumbido.wav", T.p2, 0, { loop: true, dur: r2(T.p3 - T.p2 + 0.02), fi: 0.05, fin: 0.08, techo: -48, lp: 700 });
whoosh(T.p2 - 0.05, -47);
voz("g2", T.g2, -1);
s("sfx/vibra.wav", T.vibra - 0.05, 0, { techo: -40, dur: 0.55, fin: 0.1 });
s("sfx/whoosh.mp3", T.p3 - 0.22, 0, { techo: -43 });
// P3 · la cabina: el motor en ralentí, viento afuera; la hoja; "Sí. Después del eucalipto." por el altavoz (filtro de línea)
motor(T.p3, T.p4 - 0.1, -45); S.at(-1)[3].duck = [[T.g4 - 0.15, T.g4 + LEN.g4 + 0.1, 0.3]];
viento(T.p3, T.p4, -46); S.at(-1)[3].duck = [[T.g4 - 0.15, T.g4 + LEN.g4 + 0.1, 0.3]];
voz("c3", T.c3, -1);
papel(T.p3h - 0.02, -44, 0.45); pop(T.rotP3, -43);
voz("g4", T.g4, -1, { hp: 320, lp: 3400 });
s("sfx/whoosh.mp3", T.grua + 0.2, 0, { techo: -44, vel: 0.8 });   // la grúa sube
s("sfx/pajaro.wav", T.grua + 1.0, 0, { techo: -45, dur: 1.8, fin: 0.4 });
whoosh(T.p3c - 0.05, -47);
voz("c5", T.c5, -1);
// la pausa: solo el viento y el motor (la música ya se cortó en T.p3c)
// P4 · 10:30, la obra: Mónica al celular; la hormigonera del vecino a lo lejos
whoosh(T.p4 - 0.05, -46); pop(T.p4 + 0.02, -45);
s("bgm/pizzicato.wav", T.p4, 0, { desde: 2.0, dur: r2(P1 - T.p4 + 0.02), fi: 0.15, fin: 0.12, techo: -40 });
viento(T.p4, P1 + 0.02, -48);
s("sfx/bsb-hormigonera.wav", T.p4, 0, { dur: r2(P1 - T.p4 + 0.02), fi: 0.3, fin: 0.15, techo: -48, lp: 1600 });
voz("m6", T.m6, -1);
voz("g7", T.g7, -1, { hp: 320, lp: 3400 });
pasos(T.g7 - 0.05, T.puntas - 0.05, -47, 0.3); s("sfx/k-tierra-2.wav", T.puntas, 0, { techo: -46 });
voz("m8", T.m8, -1);
// P5 · la cámara cruza la medianera: la pala en la arena, el camión que se va, el rótulo; stinger al cartel
s("sfx/whoosh.mp3", T.p5 - 0.12, 0, { techo: -44 });
s("sfx/bsb-camion.wav", T.p5 + 0.2, 0, { techo: -44, dur: 1.6, fi: 0.2, fin: 0.6, lp: 1200 });   // (r1) el camión que se va (se ve al fondo)
voz("t9", T.t9, -1);
pop(T.rotP5, -40); for (let k = 1; k < 3; k++) tic(T.rotP5 + k * 0.18, -44);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -42 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -38, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.04 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -42, sinDuck: true, sinHueco: true });
for (const d of [0.02, 0.62, Number(process.env.MAS ?? 1.5)]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.3, 0, { techo: -44 });
// ---- parte 2 ----
{ const LL = r2(durWav("assets/bgm/pizzicato-lleno.wav") - 1.0), t2 = r2(P2 + LL - 0.35), t3 = r2(t2 + LL - 0.35);
  s("bgm/pizzicato-lleno.wav", P2, 0, { desde: 1.0, dur: LL, fi: 0.4, fin: 0.35, techo: -38 });
  s("bgm/pizzicato-lleno.wav", t2, 0, { desde: 1.0, dur: r2(Math.min(LL, DUR - t2)), fi: 0.35, fin: 0.35, techo: -38 });
  if (t3 < DUR - 0.5) s("bgm/pizzicato-lleno.wav", t3, 0, { desde: 1.0, dur: r2(DUR - t3), fi: 0.35, fin: 0.5, techo: -38 }); }
// Q1 · el mostrador de tarde: "¿Dirección?" / "Después del eucalipto." / "Mandame la ubicación."; la tablet: el pin cae
s("sfx/zumbido.wav", P2, 0, { loop: true, dur: r2(T.q2c - P2), fi: 0.1, fin: 0.2, techo: -48, lp: 700 });
calle(P2, T.q2c, -48);
voz("g11", T.g11, -1);
voz("m12", T.m12, -1);
voz("g13", T.g13, -1);
s("sfx/vibra.wav", T.g13 + LEN.g13 - 0.1, 0, { techo: -44, dur: 0.35, fin: 0.1 });   // Mónica manda la ubicación
whoosh(T.q1t - 0.04, -48); toque(T.q1t + 0.1, -42);
s("sfx/whoosh-short.mp3", T.pin - 0.15, 0, { techo: -45, vel: 1.3 }); ding(T.pin + 0.12, -40); pop(T.rotQ1, -43);
toque(T.agendada - 0.08, -42); ding(T.agendada + 0.02, -41);
// Q2c · martes 8:00: la notificación ("Tu pedido salió · Llega 10:40"), el camioncito que avanza en el mapa
whoosh(T.q2c - 0.05, -46); noti(T.llega, -40); pop(T.rotQ2, -43);
// Q2m · la obra: Mónica avisa; Pepe se levanta y suelta la pala
viento(T.q2m, T.q3, -48); s("sfx/pajaro.wav", T.q2m + 0.2, 0, { techo: -47, dur: 1.5, fin: 0.4 });
whoosh(T.q2m - 0.05, -48);
voz("m14", T.m14, -1);
voz("p15", T.p15, -1);
s("sfx/k-metal-medio-1.wav", T.levanta - 0.05, 0, { techo: -44 });   // (r1) la pala que cae al piso, con el gesto
// Q3 · el camino: el camión llega, viento en los eucaliptos, el pin; "Era este eucalipto."
s("sfx/whoosh.mp3", T.q3 - 0.1, 0, { techo: -48, vel: 0.85 });
viento(T.q3, T.q4, -45);
s("sfx/bsb-camion.wav", T.q3, 0, { techo: -44, dur: r2(T.q4 - T.q3), fi: 0.45, fin: 0.3, lp: 1100 });
ding(T.q3 + 0.35, -42); pop(T.rotQ3, -43);
whoosh(T.q3c - 0.05, -48);
voz("c16", T.c16, -1);
// Q4 · la obra: la batea hidráulica y la arena que cae, la firma, el obturador; el celular de Mónica: "Entregado"
whoosh(T.q4 - 0.05, -46);
s("sfx/bsb-descarga.wav", T.descarga, 0, { techo: -40, dur: r2(T.firma - T.descarga - 0.05), fi: 0.05, fin: 0.3 });
s("sfx/k-tierra-4.wav", T.descarga + 0.6, 0, { techo: -44 });
toque(T.firma, -43);
s("sfx/bsb-foto.wav", T.foto - 0.02, 0, { techo: -40 });
whoosh(T.q4i - 0.04, -46); noti(T.entregado, -40); pop(T.rotQ4, -43);
// Q5 · el mostrador: Tito, los codos; "Ya no. Mandame la ubicación."; el panel
s("sfx/zumbido.wav", T.q5, 0, { loop: true, dur: r2(DUR - T.q5), fi: 0.1, fin: 0.2, techo: -48, lp: 700 });
calle(T.q5, DUR, -48);
whoosh(T.q5 - 0.05, -49); s("sfx/madera-golpe.wav", T.q5 + 0.0, 0, { techo: -48, dur: 0.3, fin: 0.08 });
voz("t17", T.t17, -1);
voz("g18", T.g18, -1);
whoosh(T.q5i - 0.04, -47); for (let k = 0; k < 5; k++) tic(T.q5i + 0.12 + k * 0.09, -46); ding(T.q5i + 0.6, -41); pop(T.rotQ5, -43);
// C · Gustavo a cámara: pop en REPARTO, la línea chica
whoosh(T.c - 0.06, -47);
voz("g19", T.g19, -1, { fin: 0.1 });
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.m1, T.m1 + CORTE.m1, T.g2, T.c3, T.c3 + CORTE.c3, T.g4, T.c5, T.m6, T.g7, T.m8, T.t9, T.g11, T.m12, T.g13, T.m14, T.p15, T.c16, T.t17, T.t17 + CORTE.t17, T.g18, T.g18 + CORTE.g18]) pop(t - 0.04, -45);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a, b, 0.2])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.58);   // (r1) los huecos sin voz un pelo más abajo del techo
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
const CAMA = Number(process.env.CAMA ?? 9);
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
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=0.76:attack=3:release=60:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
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
const ROT = r2(P1), IRIS = r2(P2 - 0.22);
const IRIS_C = "540px 1000px";   // el iris abre sobre el portón (Pepe entra por ahí)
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
      <div id="precarga">CORRALONES</div><div id="precarga2">Pepe 20.800</div>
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
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
