// Genera todo gym-pausa desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (GIMNASIOS del cuadro 0, los chips de día, el cartel "Un sistema de
//     socios más tarde…", "Comentá PAUSA" y la línea chica final); las burbujas y los rótulos son 3D pegados a la cámara
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/taller-el-repuesto (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh):
//   g1 Graciela "Mauro, ¿me congelás enero? Me voy a la playa." (P1 y Q1) · m2 Mauro "Hecho. Quedás congelada." ·
//   s4 Sole "Yo congelo hasta que vuelva." · g5 Graciela "Mauro, me cobraste enero." · m6 Mauro "Imposible. Estás en el
//   freezer." · m7 Mauro "…Se descongelaron." · m8 Mauro "¿Y Sole?" · g9 Graciela "Se quedó en Valizas. Vende tortas
//   fritas." · nar "Un sistema de socios más tarde." · m11 Mauro "Pausala vos. Dos toques." · g12 Graciela "Listo.
//   Congelada hasta febrero." · s13 Sole "¿Hasta cuándo? Y… febrero." · s14 Sole "Ah, cierto. Voy." · g15 Graciela
//   "Mauro, ¿me cobraste enero?" · m16 Mauro "Enero, no. Febrero, sí." · s17 Sole "¡Volví! Traje tortas fritas." ·
//   m18 Mauro "Comentá PAUSA y te mando…"
// (la línea de Nacho del montaje se sacó para entrar en 52 s: queda en burbuja muda; ver NOTAS-constructor.md)
const VOCES = ["g1", "m2", "s4", "g5", "m6", "m7", "m8", "g9", "m11", "g12", "s13", "s14", "g15", "m16", "s17", "m18"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
LEN.g1b = LEN.g1;
const PAL = { m18: JSON.parse(fs.readFileSync("assets/voice/palabras-m18.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const T = {};
const ALIAS = {};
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
const CORTE = Object.fromEntries(["g1", "m2", "g5", "m6", "g9", "m11", "g12", "s13", "s14", "m16", "s17"].map((k) => [k, corteVoz(k)]));
CORTE.s13 = corteVoz("s13", "ultimo"); CORTE.s13a = corteVoz("s13", "primero"); CORTE.g1b = CORTE.g1;
LEN.g1b = r2(CORTE.g1 - 0.18);   // (r1) en Q1 solo "Mauro, ¿me congelás enero?" (el callback se entiende con la primera mitad)
// ---- parte 1 · el problema ----
// P1 · cuadro 0 (Diciembre, 19:00): el plano a dos en el mostrador, Mauro ya escribiendo el post-it, Graciela con la toalla
// y los lentes en la cabeza; a la derecha la heladera con el FREEZER. "Mauro, ¿me congelás enero?…" / "Hecho. Quedás
// congelada." y Mauro pega el post-it en la puerta del freezer: push-in a la puerta (GRACIELA · ENERO y FREEZER)
T.g1 = 0.25; T.arranca = r2(fin("g1") - 0.35);
T.m2 = r2(fin("g1") + 0.1); T.pega = r2(T.m2 + CORTE.m2 + 0.05); T.push = r2(T.pega - 0.12);   // (r1) el viaje arranca cuando Graciela ya se corrió
// P2 · el montaje en la puerta: la mano de Mauro pega NACHO (burbuja muda), plano medio de Sole: "Yo congelo hasta que
// vuelva.", la puerta otra vez: SOLE y los otros nueve, cada vez más rápido; el contador Congelados 1 … 12
T.p2 = r2(fin("m2") + 0.1); T.pegas = [T.pega, r2(T.p2 + 0.2)];
T.p2s = r2(T.p2 + 0.7); T.s4 = r2(T.p2s + 0.08);
T.p2b = r2(T.p2s + 1.05);   // la voz de Sole sigue sobre la puerta
T.pegas.push(r2(Math.max(T.p2b + 0.12, fin("s4") - 0.25)));
for (let k = 3; k < 12; k++) T.pegas.push(r2(T.pegas[2] + 0.22 + (k - 3) * 0.1));
// enero: el general de la heladera con el ventilador; dos socios abren y cierran la puerta de vidrio; las gotas; los
// post-its se despegan de a uno y el ventilador los barre abajo de la heladera; el último, GRACIELA · ENERO
T.ene = r2(T.pegas[11] + 0.45);
T.caen = Array.from({ length: 12 }, (_, i) => (i === 0 ? r2(T.ene + 0.8) : r2(T.ene + 0.12 + (i - 1) * 0.06)));
T.p3 = r2(T.ene + 1.85);
// P3 · lunes 1 de febrero: el mismo plano a dos; Graciela bronceada con el celular: "Mauro, me cobraste enero." (inserto
// chico del débito) · "Imposible. Estás en el freezer." (se da vuelta y señala; corte a la puerta PELADA sobre "Estás en
// el freezer") · la pausa: primer plano de Mauro · la escoba abajo de la heladera saca el bollo · "…Se descongelaron."
T.g5 = r2(T.p3 + 0.15); T.ins3 = r2(T.g5 + CORTE.g5 + 0.05);
T.m6 = r2(fin("g5") + 0.08); T.p3d = r2(T.m6 + CORTE.m6 - 0.06);
T.p3m = r2(fin("m6") + 0.25); T.p3e = r2(T.p3m + 0.42); T.saca = r2(T.p3e + 0.42);
T.p3b = r2(T.p3e + 0.75); T.m7 = r2(T.p3b + 0.12);
T.rot1 = r2(T.p3e + 0.08); T.rot2 = r2(T.m7 + 0.1);   // (r1 A4) la plata entra con "…Se descongelaron." y sigue en P4i
// P4 · el inserto del bollo en la mano: se despega uno y se abre: SOLE · HASTA QUE VUELVA · "¿Y Sole?" · "Se quedó en
// Valizas. Vende tortas fritas." (inserto: Sole en Valizas con la canasta) · Mauro quieto con el post-it, "Marzo."
T.p4i = r2(fin("m7") + 0.2); T.abre = r2(T.p4i + 0.04);
T.p4m = r2(T.p4i + 1.05); T.m8 = r2(T.p4m + 0.1);
T.p4g = r2(fin("m8") + 0.08); T.g9 = r2(T.p4g + 0.25);
T.p4v = r2(T.g9 + CORTE.g9 - 0.1); T.p4x = r2(T.p4v + 0.95);
T.rot3 = r2(T.p4x + 0.05); T.rot4 = r2(T.p4x + 0.62);
const P1 = r2(Math.max(fin("g9") + 0.2, T.rot4 + 0.78));
T.sting = r2(P1 - 0.22);
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.12));
// ---- parte 2 · con el sistema de socios ----
// Q1 · el mismo diciembre, el mismo encuadre: Mauro con la tablet; el MISMO audio de Graciela · "Pausala vos. Dos
// toques." · el celular de Graciela: Pausar mi cuota → Desde vie 1/1 → Vuelvo lun 1/2 → Confirmar → En pausa ✓ ·
// "Listo. Congelada hasta febrero."
T.q1 = P2; T.g1b = r2(P2 + 0.15);
T.m11 = r2(fin("g1b") + 0.2);   // (r2 N5)
T.q1i = r2(T.m11 + CORTE.m11 - 0.12);
T.tq = [0.22, 0.55, 0.8, 1.05].map((d) => r2(T.q1i + d)); T.pausada = r2(T.tq[3] + 0.14);
T.g12 = r2(T.pausada + 0.12); T.q1x = r2(Math.max(T.g12 + CORTE.g12 + 0.05, T.pausada + 1.0));   // (r2 N3) el rótulo ≥ 1,3 s (sigue en Q1x)
// Q2 · Sole en el mostrador con su celular: "¿Hasta cuándo? Y… febrero." (tipea "hasta que vuel…" y la app le pide la
// fecha) · la tablet: "En pausa: 12", cada uno con su fecha
T.q2 = r2(fin("g12") + 0.1); T.s13 = r2(T.q2 + 0.2); T.q2i = r2(T.q2 + 0.45);
T.tipea = r2(T.q2i + 0.05); T.cal = r2(T.s13 + CORTE.s13a - 0.05); T.elige = r2(T.s13 + CORTE.s13 + 0.25);
T.q2t = r2(fin("s13") + 0.25); T.solePanel = r2(T.q2t + 0.2);
// Q3 · la tablet el 1 de enero (el cobro saltea a los pausados) y el 31 (Vuelven esta semana, los avisos)
T.q3 = r2(T.q2t + 1.0); T.cero = r2(T.q3 + 0.45); T.q3b = r2(T.q3 + 0.85); T.avisos = [0, 1, 2, 3, 4].map((k) => r2(T.q3b + 0.2 + k * 0.12));
// Q4 · Valizas, el día antes: Sole en la reposera bajo la sombrilla, con una torta frita; vibra el celular; el aviso;
// toca Voy: "Ah, cierto. Voy."
T.q4 = r2(T.q3b + 0.85); T.vibra = r2(T.q4 + 0.15); T.q4i = r2(T.q4 + 0.5);
T.s14 = r2(T.q4i + 0.3); T.voy = r2(T.s14 + CORTE.s14 + 0.05); T.listo = r2(T.voy + 0.15);
// Q5 · lunes 1 de febrero, el mismo plano de P3 (la puerta con un solo post-it: HIELO): "Mauro, ¿me cobraste enero?" /
// "Enero, no. Febrero, sí." (inserto chico: Febrero ✓, Enero en pausa) · entra Sole con la bolsa: "¡Volví! Traje tortas
// fritas." · el general: reparte; rótulo con la tablet
T.q5 = r2(fin("s14") + 0.3); T.g15 = r2(T.q5 + 0.15);
T.m16 = r2(fin("g15") + 0.2); T.ins5 = r2(T.m16 + 0.05); T.q5m = r2(T.m16 + CORTE.m16 - 0.06);   // (r2 N5, N6) contraplano de Mauro en "Febrero, sí."
T.q5s = r2(fin("m16") + 0.05); T.s17 = r2(T.q5s + 0.1);
T.q5g = r2(fin("s17") + 0.05); T.rotQ5 = r2(T.q5g + 0.1);
// C · Mauro a cámara con una torta frita: "Comentá PAUSA…"
T.c = r2(T.q5g + 1.4); T.m18 = r2(T.c - 0.14);   // (r2 N7) cierre ≤ 3 s   // (r1) Q5g 1,3 s: el rótulo se lee
T.palabra = r2(T.m18 + Math.max(0.3, palT("m18", /pausa/i, 0.45) - 0.05));
const DUR = Math.ceil((Math.ceil((T.m18 + LEN.m18 + 0.22) * 30) / 30) * 1e4) / 1e4;   // (r1 S1) la voz termina ≥ 0,2 s antes del final
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.55));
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
ENV.g1b = ENV.g1.slice(0, Math.ceil(LEN.g1b * 30));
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
// P1 · el rubro: "GIMNASIOS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Diciembre, 19:00." debajo; se van cuando arranca el push-in a la puerta
{
  const id = "s00-rubro", ini = 0, dur = r2(T.push);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 78px; padding: 18px 4px 26px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 134px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 300px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>GIMNASIOS</em></span></div></div>
      <div class="chip">Diciembre, 19:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips del día (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.ene, T.p3, "Enero.", "rojo"],
  ["s02-chip", T.p3, T.p3d, "Lunes 1 de febrero, 19:00.", "rojo"],
  ["s03-chip", T.rot3, P1, "Marzo.", "rojo"],
  ["s04-chip", r2(P2 + 0.02), T.q1i, "Diciembre, 19:00.", ""],
  ["s05-chip", T.q3, T.q3b, "1 de enero.", "verde"],
  ["s06-chip", T.q3b, T.q4i, "Domingo 31 de enero.", "verde"],
  ["s07-chip", T.q5, T.ins5, "Lunes 1 de febrero, 19:00.", "verde"],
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
// el cartel "Un sistema de socios más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  const tDe = r2(palT("nar", /^de$/i, 0.62) - 0.02), tMas = r2(palT("nar", /más/i, 1.45) - 0.04);
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 140px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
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
        ${lin("a", ["Un", "sistema"])}
        ${lin("b", ["de", "socios"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Un sistema" entra con el narrador, "de socios" cuando dice "de", "más tarde…" cuando dice "más"
        const t0 = i < nA ? i * 0.028 : i < nAB ? ${tDe} + (i - nA) * 0.03 : ${tMas} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.5)});   // (r1 B8) sale antes de que abra el iris`,
  });
}
// C · "Comentá PAUSA" + "y te mando cómo funciona para tu gimnasio", debajo de la cara de Mauro
{
  const id = "s10-palabra", ini = r2(Math.max(T.c, T.m18 + 0.05)), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1000px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -10px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 22px"><span class="sel"><b></b><em>PAUSA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu gimnasio</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(Math.max(0.2, T.palabra - Math.max(T.c, T.m18 + 0.05)))});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(Math.max(0.36, T.palabra - Math.max(T.c, T.m18 + 0.05) + 0.16))});`,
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
    html: `      <div class="caja"><div class="a">Cada socio pausa desde el celular</div><div class="a">y vuelve con aviso</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /murmullo|ventilador|olas/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.4)]); };
const vibra = (t, d = 0.5, techo = -40) => s("sfx/vibra.wav", t, 0, { techo, dur: d, fin: 0.08, hp: 150 });
const noti = (t, techo = -38) => s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 });
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -40) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo, hp: 200 }); };
const murmullo = (a, b, techo = -46, o = {}) => s("sfx/bsb-murmullo.wav", a, 0, { loop: true, desde: (a * 1.7) % 6, dur: r2(b - a), fi: 0.12, fin: 0.15, techo, ...o });
const hierro = (t, techo = -46, k = 0) => s(`sfx/${["k-metal-pesado-0", "k-metal-medio-1", "k-metal-pesado-2", "k-metal-medio-3"][k % 4]}.wav`, t, 0, { techo, lp: 2600 });
const MUS = (t0, t1, o = {}) => s("bgm/spinning.mp3", t0, 0, { desde: 8 + (t0 % 30), dur: r2(t1 - t0), fi: 0.15, fin: 0.15, techo: -44, lp: 2400, ...o });
const palmada = (t, techo = -42) => s("sfx/k-book_place_1.wav", t, 0, { techo, lp: 2600, dur: 0.25, fin: 0.06 });   // el post-it contra la puerta
const playa = (a, b, techo = -44) => { s("sfx/bsb-olas.wav", a, 0, { desde: 2.0, dur: r2(b - a), fi: 0.1, fin: 0.15, techo }); s("sfx/gaviota.wav", a + 0.15, 0, { desde: 0.4, dur: Math.min(1.2, r2(b - a - 0.15)), fi: 0.05, fin: 0.2, techo: techo - 4 }); };
// ---- parte 1 ----
// la sala: murmullo, la música de gimnasio baja (casi muda en la pausa del remate), hierros lejos
murmullo(0, T.p3d, -47); murmullo(r2(fin("m7") + 0.05), P1 - 0.2, -50);
MUS(0, T.p3d + 0.1); MUS(T.p3d, r2(fin("m7") + 0.1), { techo: -60, fi: 0.2 }); MUS(r2(fin("m7") + 0.05), P1 - 0.2, { techo: -46, fi: 0.3 });   // (r1 S2) vuelve después del remate
[1.4, 6.1, 12.6].forEach((t, k) => hierro(t, -48, k));
s("sfx/bsb-marcador.wav", 0.0, 0, { desde: 0.65, dur: 0.55, fin: 0.1, techo: -44 });   // Mauro escribe el post-it (cuadro 0)
s("sfx/bsb-marcador.wav", 1.2, 0, { desde: 4.15, dur: 0.6, fin: 0.1, techo: -46 });
voz("g1", T.g1);
s("sfx/bsb-papel.wav", T.arranca, 0, { desde: 0.2, dur: 0.25, fin: 0.08, techo: -44 });   // arranca el post-it del taco
voz("m2", T.m2);
whoosh(T.push, -44); palmada(T.pega + 0.02, -40);
// el montaje: una palmada por post-it (más rápidas y más bajas), tics del contador, pops bajos de las burbujas mudas
T.pegas.forEach((t, k) => { if (k) { palmada(t, k < 3 ? -41 : -45); tic(t + 0.03, -46); } });
whoosh(T.p2s - 0.04, -46); voz("s4", T.s4); whoosh(T.p2b - 0.04, -48);
[1, 3, 4, 5].forEach((k) => pop(T.pegas[k] + 0.04, -48));
// enero: el ventilador, la puerta de la heladera (burlete + clic), los post-its que caen (papel liviano), las gotas
whoosh(T.ene - 0.04, -46);
s("sfx/ventilador.wav", T.ene, 0, { desde: 1.0, dur: r2(T.p3 - T.ene), fi: 0.15, fin: 0.15, techo: -46 });
for (const d of [0.15, 0.75, 1.35]) { s("sfx/k-cloth_1.wav", T.ene + d, 0, { techo: -46, dur: 0.25, fin: 0.06 }); s("sfx/click-soft.mp3", T.ene + d + 0.3, 0, { techo: -46 }); }
T.caen.forEach((t, i) => { if (i % 3 === 0 || i === 0) s("sfx/bsb-papel.wav", t + 0.25, 0, { desde: 0.35, dur: 0.22, fin: 0.08, techo: -49, lp: 3000 }); });
s("sfx/gota.wav", T.ene + 0.6, 0, { techo: -48, dur: 0.5, fin: 0.1 });
// P3: el débito, "Imposible.", la puerta pelada (la gota sola, con la música casi muda), la escoba que raspa, el bollo
whoosh(T.p3 - 0.04, -46);
voz("g5", T.g5, -2.5); noti(T.ins3, -40);
voz("m6", T.m6); s("sfx/k-cloth_2.wav", T.m6 + 0.2, 0, { techo: -46, dur: 0.3, fin: 0.08 });   // se da vuelta y señala
whoosh(T.p3d - 0.04, -46);
s("sfx/gota.wav", T.p3d + 0.35, 0, { techo: -42, dur: 0.6, fin: 0.15 }); s("sfx/gota.wav", T.p3m + 0.25, 0, { techo: -45, desde: 0.6, dur: 0.5, fin: 0.15 });
s("sfx/k-cloth_2.wav", T.p3e + 0.05, 0, { techo: -44, dur: 0.35, fin: 0.1, lp: 1800 });   // la escoba raspa abajo de la heladera
s("sfx/k-tierra-0.wav", T.saca - 0.05, 0, { techo: -45, lp: 2200 });
s("sfx/papel.wav", T.saca + 0.05, 0, { desde: 0.1, dur: 0.3, fin: 0.1, techo: -45, lp: 1400 });   // el bollo mojado
voz("m7", T.m7, -1);
s("sfx/glitch-1.mp3", T.rot1 + 0.05, 0, { desde: 0.2, techo: -46, dur: 0.2, fin: 0.06 }); s("sfx/glitch-1.mp3", T.rot2 + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 });
// P4: el post-it que se despega del bollo, "¿Y Sole?", Valizas (olas y gaviota), el rótulo de marzo, el stinger
whoosh(T.p4i - 0.04, -46); s("sfx/papel.wav", T.abre, 0, { desde: 0.05, dur: 0.4, fin: 0.12, techo: -43, lp: 2200 });
whoosh(T.p4m - 0.04, -48); voz("m8", T.m8);
whoosh(T.p4g - 0.04, -48); voz("g9", T.g9);
whoosh(T.p4v - 0.05, -46); playa(T.p4v, T.p4x + 0.05, -44);
whoosh(T.p4x - 0.04, -48);
s("sfx/glitch-1.mp3", T.rot3 + 0.05, 0, { desde: 0.2, techo: -45, dur: 0.2, fin: 0.06 }); s("sfx/glitch-1.mp3", T.rot4 + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 });
s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: 0.6, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, r2(palT("nar", /^de$/i, 0.62) + 0.02), r2(palT("nar", /más/i, 1.45)), r2(palT("nar", /más/i, 1.45) + 0.2)]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
MUS(P2, T.q4, { techo: -42 }); MUS(T.q5, DUR, { techo: -42, fin: 0.5 });
murmullo(P2, T.q4, -49); murmullo(T.q5, DUR, -48);
[P2 + 1.5, T.q5 + 0.6].forEach((t, k) => hierro(t, -48, k + 1));
s("voice/g1.wav", T.g1b, -1, { voz: true, dur: r2(LEN.g1b + 0.06), fin: 0.06 }); VOZ.push([r2(T.g1b - 0.45), r2(T.g1b + LEN.g1b + 0.4)]);
voz("m11", T.m11);
whoosh(T.q1i - 0.04, -46); T.tq.forEach((t) => toque(t - 0.02, -41)); ding(T.pausada, -42); pop(T.pausada + 0.25, -46);
voz("g12", T.g12);
whoosh(T.q1x - 0.04, -50); whoosh(T.q5m - 0.04, -50);
whoosh(T.q2 - 0.04, -48); voz("s13", T.s13, 0.5);
for (let k = 0; k < 5; k++) s("sfx/key-press.mp3", T.tipea + k * 0.07, 0, { techo: -47 });
pop(T.cal, -46); toque(T.elige - 0.02, -41); ding(T.elige + 0.12, -43);
whoosh(T.q2t - 0.04, -46); for (const d of [0.1, 0.2, 0.3]) tic(T.q2t + d, -46); ding(T.solePanel, -43);
whoosh(T.q3 - 0.04, -46); for (const d of [0.1, 0.25, 0.4]) tic(T.q3 + d, -46); ding(T.cero, -40);
whoosh(T.q3b - 0.04, -48); T.avisos.forEach((t) => noti(t, -46));
whoosh(T.q4 - 0.04, -46); playa(T.q4, T.q5, -46); vibra(T.vibra, 0.5, -42); noti(T.vibra + 0.25, -42);
whoosh(T.q4i - 0.04, -48);
voz("s14", T.s14); toque(T.voy - 0.02, -40); pop(T.listo, -44);
whoosh(T.q5 - 0.04, -46);
voz("g15", T.g15); voz("m16", T.m16); ding(T.ins5 + 0.3, -44);
whoosh(T.q5s - 0.04, -48); pasos(T.q5s, T.s17 + 0.5, -47, 0.28); s("sfx/bsb-papel.wav", T.s17 + 0.15, 0, { desde: 0.2, dur: 0.5, fin: 0.12, techo: -43 });
voz("s17", T.s17);
whoosh(T.q5g - 0.04, -48); s("sfx/bsb-papel.wav", T.q5g + 0.2, 0, { desde: 0.4, dur: 0.35, fin: 0.1, techo: -45 }); pop(T.rotQ5, -44); ding(T.rotQ5 + 0.25, -45);
// C · Mauro a cámara: pop en PAUSA, la línea chica
whoosh(T.c - 0.08, -44);
voz("m18", T.m18, 0.5);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.g1, T.m2, T.s4, T.g5, T.m6, T.m8, T.g9, T.g1b, T.m11, T.g12, T.s13, T.s14, T.g15, T.m16, T.s17]) pop(t - 0.04, -44);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.6])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.5);   // (r1) con la cama más alta, los huecos sin voz bajan más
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
const CAMA = Number(process.env.CAMA ?? 12);   // (gym-pausa r1 S2) 7,5 → 12: la cama se oye y la pausa del remate se siente   // (r1) 9 → 7,5: los arranques y colas de voz quedaban < 6 LU sobre la cama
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
const IRIS_C = "540px 1750px";   // (r1 B8) desde abajo: no corta "más tarde…"   // el iris abre sobre el mostrador (no desde una cara)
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
      <div id="precarga">Gimnasios</div><div id="precarga2">Graciela</div>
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
