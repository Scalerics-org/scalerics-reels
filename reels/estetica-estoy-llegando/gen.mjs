// Genera todo estetica-estoy-llegando desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (segunda mitad de una línea)
//   - compositions/*.html: la capa plana de arriba (CENTROS DE ESTÉTICA, los chips de hora, el cartel "Un aviso a tiempo más tarde…",
//     "Comentá LLEGANDO" y la línea chica); burbujas y rótulos son 3D (assets/tres.js, que se arma con ./mk.sh)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// Esqueleto de reels/estetica-que-maria. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no
// rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): c Carolina · l Lorena · n María Noel · m Mario · k María del Carmen · narrador el cartel.
// c3, l4 y c6 se oyen dos veces (P2 y Q5, P3 y Q3): el mismo audio. VOCES: [beat, archivo]
const ARCH = ["c1", "l2", "c3", "l4", "c5", "c6", "c7", "n8", "m9", "k10", "c12", "c13", "l14", "l15", "c16", "l17", "n18", "c19", "l20", "l21"];
const DOBLE = { c3b: "c3", l4b: "l4", c6b: "c6" };
const VOCES = [...ARCH, ...Object.keys(DOBLE)], arch = (k) => DOBLE[k] ?? k;
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : arch(v)}.wav`)]));
const PAL = { l21: JSON.parse(fs.readFileSync("assets/voice/palabras-l21.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const MAS = 0.84;   // cuándo dice "más tarde" el narrador (medido en la onda)
const T = {};
const fin = (k) => r2(T[k] + LEN[k]);
const CORTE = { c7: 1.16, c6: 0.38, l15: 1.3 };   // dónde arranca la segunda mitad de la línea (medido en la onda)
// ---- parte 1 ----
// P1 · martes 15:00, la pantalla partida: "Lore, estoy llegando." · "Dale, te espero." · deja el celular, agarra el secador
T.sube = 1.5; T.c1 = 0.06; T.l2 = r2(fin("c1") + 0.1); T.baja = r2(fin("l2") + 0.02); T.seca = r2(T.baja + 0.2);
// P2 · 15:12, la esquina: solo cielo · P2s Lorena se asoma · P2e el mismo plano se abre: "La de casa."
T.p2 = r2(fin("l2") + 0.82); T.c3 = r2(T.p2 + 0.2); T.p2s = r2(fin("c3") + 0.12); T.l4 = r2(T.p2s + 0.82);
T.p2e = r2(fin("l4") + 0.1); T.abre = r2(T.p2e + 0.3); T.c5 = r2(T.abre + 0.52);
// P3 · 15:25, la puerta de vidrio: "¿Viste? Estaba llegando."
T.p3 = r2(fin("c5") + 0.26); T.c6 = r2(T.p3 + 0.36);
// P4 · 16:25, el gabinete: "Qué lleno, Lore." · P4b los tres en el banco: "¿Venís atrasada?" · P4s Lorena, quieta
T.p4 = r2(fin("c6") + 0.08); T.abreG = r2(T.p4 + 0.06); T.c7 = r2(T.p4 + 0.42); T.p4b = r2(fin("c7") + 0.04); T.p4s = r2(T.p4b + 0.72);
// P5 · el banco: los tres con el celular en la oreja
T.p5 = r2(T.p4s + 0.92); T.sn = r2(T.p5 + 0.1); T.n8 = r2(T.sn + 0.3); T.sm = r2(fin("n8") + 0.06); T.m9 = r2(T.sm + 0.28); T.sk = r2(fin("m9") + 0.06); T.k10 = r2(T.sk + 0.28);
T.rot = r2(fin("k10") - 0.1);
const P1 = r2(T.rot + 2.18);
const P2 = r2(P1 + Math.max(2.1, LEN.nar + 0.06));
// ---- parte 2 ----
// Q1 · martes 14:30, la toalla: vibra el celular · Q1c la pregunta · Q1r "¿Cómo sabe?" · Q1d Llego tarde → 15:25 → la exprés → Te esperamos
T.q1 = P2; T.vib = r2(P2 + 0.1); T.q1c = r2(P2 + 0.52); T.q1r = r2(T.q1c + 1.5); T.c12 = r2(T.q1r + 0.15); T.rotq1 = r2(fin("c12") + 0.02);
T.q1d = r2(T.rotq1 + 1.2); T.toca1 = r2(T.q1d + 0.2); T.c13 = r2(T.toca1 + 0.02); T.hora = r2(T.toca1 + 0.26); T.toca2 = r2(T.hora + 0.7); T.entra = r2(T.toca2 + 0.26); T.toca3 = r2(T.entra + 1.0); T.ok = r2(T.toca3 + 0.16);
// Q2 · 14:31, Lorena con la tablet · Q2i la tarde · Q2r "Tenemos veinticinco minutos."
T.q2 = r2(T.ok + 0.74); T.q2i = r2(T.q2 + 0.52); T.cambia = r2(T.q2i + 0.2); T.rotq2 = r2(T.cambia + 0.62); T.q2r = r2(T.rotq2 + 1.0); T.l14 = r2(T.q2r + 0.1);
// Q3 · 15:25, la misma puerta
T.q3 = r2(fin("l14") + 0.1); T.c6b = r2(T.q3 + 0.36); T.l15 = r2(fin("c6b") + 0.06);
// Q4 · 15:58, el gabinete · Q4b el banco vacío: "Llegando." · Q4c 16:00, María Noel no llega a sentarse
T.q4 = r2(fin("l15") + 0.06); T.abreG2 = r2(T.q4 - 0.1); T.c16 = r2(T.q4 + 0.26); T.q4b = r2(fin("c16") + 0.08); T.l17 = r2(T.q4b + 0.12);
T.q4c = r2(fin("l17") + 0.2); T.sienta = r2(T.q4c + 0.16); T.senala = r2(T.sienta + 0.2); T.n18 = r2(T.sienta + 0.54);
// Q5 · martes 19, 8:35: la esquina otra vez · Q5s Lorena en su casa, con la toalla · Q5e "La tuya." · Q5f "Estoy llegando."
T.q5 = r2(fin("n18") + 0.16); T.c3b = r2(T.q5 + 0.12); T.q5s = r2(fin("c3b") + 0.08); T.l4b = r2(T.q5s + 0.22); T.q5e = r2(fin("l4b") + 0.1); T.abre2 = r2(T.q5e + 0.3); T.rotq5 = r2(T.abre2 + 0.4); T.c19 = r2(T.abre2 + 0.52);
T.q5f = r2(fin("c19") + 0.28); T.tocaT = r2(T.q5f + 0.15); T.l20 = r2(T.q5f + 0.76);
// C · Lorena a cámara
T.c = r2(fin("l20") + 0.16); T.l21 = r2(T.c + 0.03);
T.palabra = r2(T.l21 + palT("l21", /LLEG/i, 0.4) + 0.06);
const DUR = Math.ceil((Math.ceil((T.c + LEN.l21 + 0.13) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(T.palabra + 0.3);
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
const ENV = Object.fromEntries(VOCES.map((v) => [v, envolvente(`assets/voice/${arch(v)}.wav`)]));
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


// P1 · el rubro: "CENTROS DE / ESTÉTICA" enorme arriba, entero desde el cuadro 0 (1,5 s)
{
  const id = "s00-rubro", ini = 0, dur = T.sube;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 156px; padding: 10px 4px 16px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 130px/1.03 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 14px; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 440px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>CENTROS DE</em></span></div><div class="tx"><span class="sel"><b></b><em>ESTÉTICA</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.sube, T.p2, "Martes, 15:00.", "", 200],
  ["s02-chip", T.p2, T.p3, "15:12.", "", 200],
  ["s03-chip", T.p3, T.p4, "15:25.", "", 200],
  ["s04-chip", T.p4, P1, "16:25.", "", 200],
  ["s05-chip", r2(P2 + 0.02), T.q1c, "Martes, 14:30.", "verde", 200],
  ["s05b-chip", T.q1c, T.q1r, "Martes, 14:30.", "verde", 44, 50],
  ["s06-chip", T.q2, T.q2i, "14:31.", "verde", 200],
  ["s06b-chip", T.q2r, T.q3, "De 15:00 a 15:25: libre.", "verde", 200, 54],
  ["s07-chip", T.q3, T.q4, "15:25.", "verde", 200],
  ["s08-chip", T.q4, T.q4c, "15:58.", "verde", 200],
  ["s09-chip", T.q4c, T.q5, "16:00.", "verde", 200],
  ["s09b-chip", T.q5, T.q5s, "Martes 19, 8:35.", "verde", 200],
  ["s10a-chip", T.q5s, T.q5e, "Lorena, en su casa.", "verde", 200],
  ["s10b-chip", T.q5e, T.q5f, "Martes 19, 8:35.", "verde", 200],
  ["s10c-chip", T.q5f, T.c, "Lorena, en su casa.", "verde", 200],
];
for (const [id, ini0, fin0, txt, cls, top, px = 62] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; font-size: ${px}px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: ini0 === 0 ? "" : `      tl.fromTo(q(".chip"), { scale: 0.86, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}
// el cartel "Un aviso a tiempo más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .linea { display: block; font: 900 140px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 158px; margin-top: 40px; }
    P .linea.d { font-size: 142px; margin-top: 22px; }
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
        ${lin("a", ["Un", "aviso"])}
        ${lin("b", ["a", "tiempo"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Un aviso a tiempo" entra con el narrador, "más tarde…" cuando dice "más"
        const t0 = i < nAB ? i * 0.026 - 0.12 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});`,
  });
}
// C · "Comentá LLEGANDO" + "y te mando cómo funciona para tu centro", debajo de la cara de Lorena
{
  const id = "s10-palabra", ini = T.c, dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1062px; padding: 20px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { display: inline-block; vertical-align: middle; margin-right: 22px; font: 800 62px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { display: inline-block; vertical-align: middle; font: 900 112px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 45px/1.15 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 14px"><span class="sel"><b></b><em>LLEGANDO</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu centro</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.8, y: 30 }, { scale: 1, y: 0, duration: 0.24, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.c)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.c + 0.16)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1466px; padding: 8px 12px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 800 52px/1.25 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 900 84px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">La agenda que pregunta antes</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.85 }, { scale: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);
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
const voz = (f, t, db = -1, o = {}) => { s(`voice/${arch(f)}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.4)]); };
const vibra = (t, d = 0.5, techo = -40) => s("sfx/vibra.wav", t, 0, { techo, dur: d, fin: 0.08 });
const noti = (t, techo = -38) => { vibra(t - 0.2, 0.45, techo - 2); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo, desde: 0.055 });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const tono = (t, techo = -42) => s("sfx/k-tono.wav", t, 0, { techo, lp: 3400 });   // el tono de la llamada saliente (Kenney, CC0)
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
// la sala: la calle muy baja por la puerta de vidrio · en los silencios queda solo un aire
const aire = (a, b, techo = -54) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 1300, sinHueco: true });
const musica = (a, b, desde, techo = -40, o = {}) => s("bgm/pizzicato-lleno.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.08, fin: 0.04, techo, ...o });
const tela = (t, k = 1, techo = -40) => s(`sfx/k-cloth_${k}.wav`, t, 0, { techo });
const llaves = (t, techo = -40) => s("sfx/llaves.wav", t, 0, { techo, dur: 0.7, fin: 0.15 });
const campana = (t, techo = -37) => s("sfx/campanita.wav", t, 0, { techo, dur: 0.95, fin: 0.2 });
const puerta = (t) => s("sfx/puerta-abre.wav", t - 0.04, 0, { techo: -36, dur: 0.8, fin: 0.1 });
// ---- parte 1 ----
aire(0, T.p2, -52); musica(0, T.p2, 0, -39.5);
voz("c1", T.c1, 0.5); voz("l2", T.l2, 0.5); tela(T.baja, 1, -42); s("sfx/k-plastico.wav", T.seca + 0.12, 0, { techo: -39, dur: 0.4, fin: 0.1 }); tela(T.seca + 0.5, 2, -46);
// P2 · la esquina
calle(T.p2, T.p3, -41); musica(T.p2, T.p2e, 5.0, -40.5); whoosh(T.p2 - 0.03, -46); voz("c3", T.c3, 0.5); whoosh(T.p2s - 0.03, -49); campana(T.p2s + 0.06, -41); tela(T.p2s + 0.25, 2, -46); voz("l4", T.l4, 0.5);
s("sfx/whoosh-short.mp3", T.abre - 0.02, 0, { techo: -36 }); llaves(T.abre + 0.3, -39); voz("c5", T.c5, 0.5); s("sfx/stinger.wav", r2(T.c5 + LEN.c5 + 0.02), 0, { techo: -37, dur: 0.4, fin: 0.16 });
// P3 · la puerta de vidrio
calle(T.p3, T.p4, -47); musica(T.p3, T.p4b, 8.0, -40); whoosh(T.p3 - 0.03, -48); campana(T.p3 + 0.1, -36.5); pasos(T.p3 + 0.12, T.p3 + 0.7, -44, 0.25); voz("c6", T.c6, 0.5);
// P4 · el gabinete (la música corta seca con Lorena)
aire(T.p4, T.p4b, -52); puerta(T.abreG); voz("c7", T.c7, 0.5); whoosh(T.p4b - 0.03, -48); aire(T.p4b, T.p5, -53); s("sfx/k-tick-1.wav", T.p4s + 0.24, 0, { techo: -44 }); s("sfx/k-tick-2.wav", T.p4s + 0.68, 0, { techo: -44 });
// P5 · los tres
aire(T.p5, P1, -52); musica(T.p5 + 0.05, T.rot + 0.05, 3.0, -41); for (const [a, k, v] of [["sn", 1, "n8"], ["sm", 2, "m9"], ["sk", 1, "k10"]]) { tela(T[a], k, -37); voz(v, T[v], 0.5); }
s("sfx/glitch-1.mp3", T.rot - 0.02, 0, { techo: -38 }); pop(T.rot + 0.02, -38); s("sfx/k-dos-tonos.wav", T.rot + 0.34, 0, { techo: -41, dur: 0.6, fin: 0.1, vel: 0.8 }); s("sfx/stinger.wav", r2(P1 - 0.5), 0, { techo: -36, dur: 0.46, fin: 0.16 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -43 });
s("voice/narrador.wav", P1 + 0.03, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.03 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.45, MAS + 0.02]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
// Q1 · la pregunta
musica(P2 - 0.1, T.q4b, 0.8, -42.5); vibra(T.vib, 0.45, -37); s("sfx/notification.mp3", T.vib + 0.1, 0, { techo: -39, dur: 0.35, fin: 0.12 }); tela(T.vib + 0.3, 1, -46); whoosh(T.q1c - 0.03, -49); pop(T.q1c + 0.06, -40); pop(T.q1c + 0.5, -42);
voz("c12", T.c12, 0.5); tela(T.q1r + 0.1, 2, -46); pop(T.rotq1 + 0.02, -39); ding(T.rotq1 + 0.12, -43);
whoosh(T.q1d - 0.03, -49); toque(T.toca1, -37); voz("c13", T.c13, -1); whoosh(T.hora - 0.03, -48); toque(T.toca2, -37); whoosh(T.entra - 0.03, -48); toque(T.toca3, -37); ding(T.ok + 0.02, -37);
// Q2 · la tarde en la tablet
aire(T.q2, T.q3, -52); noti(T.q2 + 0.16, -42); whoosh(T.q2i - 0.03, -48); tic(T.cambia, -42); for (const i of [1, 2, 3, 4, 5]) tic(T.cambia + 0.1 + i * 0.08, -44); pop(T.rotq2 + 0.02, -42); voz("l14", T.l14, 0.5); tela(T.q2r + 0.3, 1, -45); pasos(T.q2r + 0.12, T.q2r + 0.7, -45, 0.22); s("sfx/k-plastico.wav", T.q2r + 0.72, 0, { techo: -44, dur: 0.4, fin: 0.1 });
// Q3 · la misma puerta
calle(T.q3, T.q4, -47); whoosh(T.q3 - 0.03, -48); campana(T.q3 + 0.1, -36.5); pasos(T.q3 + 0.12, T.q3 + 0.7, -44, 0.25); voz("c6b", T.c6b, 0.5); voz("l15", T.l15, 0.5); ding(T.l15 + CORTE.l15 + 0.5, -43);
// Q4 · el banco vacío
aire(T.q4, T.q5, -52); puerta(T.abreG2); voz("c16", T.c16, 0.5); whoosh(T.q4b - 0.03, -48); voz("l17", T.l17, 0.5); musica(fin("l17"), T.q5, 5.0, -41); campana(T.q4c - 0.3, -39); pasos(T.q4c - 0.05, T.q4c + 0.3, -44, 0.2); tela(T.sienta, 1, -39); tela(T.sienta + 0.5, 2, -39); voz("n18", T.n18, 0.5);
// Q5 · la otra esquina
calle(T.q5, T.q5s, -41); musica(T.q5, T.q5f, 5.0, -40.5); whoosh(T.q5 - 0.03, -46); voz("c3b", T.c3b, 0.5); whoosh(T.q5s - 0.03, -49); aire(T.q5s, T.q5e, -52); tela(T.q5s + 0.02, 1, -46); voz("l4b", T.l4b, 0.5); calle(T.q5e, T.q5f, -41);
s("sfx/whoosh-short.mp3", T.abre2 - 0.02, 0, { techo: -38 }); pop(T.rotq5 + 0.02, -42); voz("c19", T.c19, 0.5); aire(T.q5f, T.c, -52); s("sfx/stinger.wav", T.q5f - 0.02, 0, { techo: -37, dur: 0.4, fin: 0.16 }); tela(T.tocaT + 0.1, 2, -40); voz("l20", T.l20, 0.5);
// C · Lorena a cámara
musica(T.c - 0.02, DUR, 8.0, -40, { fin: 0.6 }); aire(T.c, DUR, -52); whoosh(T.c - 0.06, -44); voz("l21", T.l21, 0.5); pop(T.palabra + 0.02, -40); pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja
for (const k of VOCES) if (k !== "l21") pop(T[k] - 0.04, -44);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.6])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.3);   // (r1) 0,42 → 0,3: los huecos no quedan en pozo
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, x[0].startsWith("bgm/") && a >= P2 - 0.3 ? 0 : HUECO_K, 0.12])];   // (r1) desde la solución, la música no baja en los huecos (+3 dB)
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
    if (o.lp) c += `,lowpass=f=${o.lp}`; if (o.lp2) c += `,lowpass=f=${o.lp2}`;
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
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 860px";   // el iris abre sobre la toalla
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
      <div id="precarga">Centros</div><div id="precarga2">Diez</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.28, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
