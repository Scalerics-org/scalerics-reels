// Genera todo taller-filtro desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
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
//   w1 Walter "Son veinte minutos, ¿no?" (se reusa en Q1) · o2 Óscar "Veinte. Maxi, alcanzame un filtro." (se reusa en Q1) ·
//   m3 Maxi "Jefe… está vacía." · o4 Óscar "Imposible. De esos siempre hay." · w6 Walter "Óscar, ¿ya van los veinte?" ·
//   w7 Walter "¡Qué surtido tenés, Óscar!" (se reusa en Q4) · o8 Óscar "De cajas." · o9 Óscar "Dejala. Que se vea que hay." ·
//   nar "Un sistema más tarde." · m10 Maxi "Jefe… está llena." · o11 Óscar "De esos siempre hay." · m12 Maxi "Jefe, quedan
//   tres." · o13 Óscar "Ya está pedido." · w14 Walter "¿Ya? ¡Veinte minutos!" · o15 Óscar "Veinte." · o16 Óscar "Y con algo
//   adentro." · o17 Óscar "Ahora se ve lo que hay." · o18 Óscar "Comentá REPUESTO y te mando cómo funciona para tu taller."
const VOCES = ["w1", "o2", "m3", "o4", "w6", "w7", "o8", "o9", "m10", "o11", "m12", "o13", "w14", "o15", "o16", "o17", "o18"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { o18: JSON.parse(fs.readFileSync("assets/voice/palabras-o18.json", "utf8")) };
const T = {};
const ALIAS = { w1b: "w1", o2b: "o2", w7b: "w7" };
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
const CORTE = Object.fromEntries(["o2", "m3", "w6", "o9", "m10", "w14"].map((k) => [k, corteVoz(k, k === "o2" ? "primero" : "largo")]));
CORTE.o4 = corteVoz("o4", "largo", -32, 0.06);   // "Imposible." / "De esos siempre hay." (la pausa es corta)
// ---- parte 1 ----
const silLargo = (k, n, d) => { const L = silencios(k, n, d); return L.length ? L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)) : [LEN[k] * 0.5, LEN[k] * 0.5]; };
// P1 · cuadro 0, martes 8:00: el auto de Walter arriba del elevador, el aceite al balde, Óscar debajo con el filtro viejo;
// Walter en la silla: "Son veinte minutos, ¿no?" / Óscar: "Veinte. Maxi, alcanzame un filtro." (push-in corto a Óscar)
T.w1 = 0.08; T.o2 = r2(fin("w1") + 0.1);
// P2 · Maxi en la estantería: la caja sube de golpe (no pesa); "Jefe…" / (r1) en la pausa la sacude y la abre / "está
// vacía."; la da vuelta
T.p2 = r2(fin("o2") - 0.45); T.sube = r2(fin("o2") - 0.05); T.m3 = r2(fin("o2") + 0.03);   // (r2) la mano llega al estante en "…un filtro." y la trae
{ const [a, b] = silLargo("m3"); T.sacude = r2(T.m3 + a + 0.02); T.abre = r2(T.m3 + b - 0.14); }
T.vuelca = r2(T.abre + 0.62);
// P2o · contraplano: Óscar debajo del auto: "Imposible." · (r1) P2k en el hueco antes de "De esos siempre hay." Maxi golpea
// las de al lado: toc, toc, toc
T.p2o = r2(Math.max(fin("m3") + 0.08, T.vuelca + 0.35)); T.o4 = r2(T.p2o + 0.05);
{ const [a] = silLargo("o4", -32, 0.06); T.p2k = r2(T.o4 + a - 0.02); }
T.toc = [0.06, 0.2, 0.34].map((d) => r2(T.p2k + d)); T.rotNadie = r2(T.p2k + 0.04);
// P3 · inserto del balde: "El aceite ya está afuera. El auto no baja." (el rótulo sigue sobre la moto hasta 1,2 s)
T.p3 = r2(Math.max(fin("o4") + 0.08, T.rotNadie + 1.22)); T.rotAceite = r2(T.p3 + 0.06);
// P4a · la moto sale por el portón (8:20) · P4b el auto quieto arriba del elevador y el reloj de pared que corre · P4c
// Walter: "Óscar, ¿ya van los veinte?" · P4d la bocina del turno de las 9:30 en el portón (y se corre todo el día)
T.p4a = r2(T.p3 + 0.9); T.p3m = T.p4a;
T.p4b = r2(T.p4a + 0.55); T.p4c = r2(T.p4b + 0.58); T.w6 = r2(T.p4c + 0.06);
T.p4d = r2(fin("w6") + 0.12); T.bocina = r2(T.p4d + 0.12); T.rotTurno = r2(T.bocina + 0.05);
// P5 · 9:50, Maxi vuelve con la bolsita: "Filtro de apuro: $ 690 · al proveedor: $ 420" (sigue 0,3 s sobre P5w) · P5w
// 9:55, Walter con la llave, mira la pared de cajas: "¡Qué surtido tenés, Óscar!" / pausa / P5o primer plano: "De cajas."
T.p5 = r2(T.rotTurno + 1.22); T.rotPlata = r2(T.p5 + 0.1);
T.p5w = r2(T.p5 + 1.0); T.w7 = r2(T.p5w + 0.1);
T.p5o = r2(fin("w7") + 0.2); T.o8 = r2(fin("w7") + 0.6);
// P6 · (r1) plano lateral: Óscar le saca la caja vacía a Maxi y la vuelve a poner en el hueco: "Dejala. Que se vea que hay."
T.p6 = r2(fin("o8") + 0.22); T.o9 = r2(T.p6 + 0.08); T.saca = r2(T.p6 + 0.3); T.pone = r2(T.o9 + CORTE.o9 - 0.06);
T.p6m = r2(T.pone + 0.22);   // el inserto de la caja en su lugar, con la etiqueta a la vista, mientras dice "Que se vea que hay."
const P1 = r2(Math.max(fin("o9") + 0.14, T.p6m + 0.9));
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.1));
// ---- parte 2 ----
// Q1 · el mismo cuadro 0: "Son veinte minutos, ¿no?" / "Veinte." · (r1) Q1m entra en "Maxi, alcanzame un filtro.": la caja
// pesa, "Reservado · SBC 4127 · Walter": "Jefe… está llena." · Q1i la orden del turno: "De esos siempre hay."
T.q1 = P2; T.w1b = r2(P2 + 0.1); T.o2b = r2(fin("w1b") + 0.14);
T.q1m = r2(fin("o2b") - 0.42); T.sube2 = r2(fin("o2b") + 0.02); T.pesa = r2(T.sube2 + 0.22); T.m10 = r2(T.pesa + 0.3);   // (r2) Maxi levanta después del pedido; el golpe sordo queda solo
T.q1i = r2(fin("m10") + 0.08); T.o11 = r2(T.q1i + 0.1); T.rotQ1 = r2(T.q1i + 0.42);
// Q2 · la tablet de mano (un solo plano): el dedo de Maxi en "Usado en la orden 1.530", 4 → 3, "Llegó al mínimo", el pedido
// armado: "Jefe, quedan tres." · entra el dedo de Óscar: "Enviar" → "Enviado ✓": "Ya está pedido."
T.q2 = r2(Math.max(fin("o11") + 0.08, T.rotQ1 + 1.22)); T.usa = r2(T.q2 + 0.35); T.m12 = r2(T.usa + 0.08); T.minimo = r2(T.usa + 0.32); T.pedido = r2(T.minimo + 0.28);
T.envia = r2(Math.max(fin("m12") + 0.4, T.pedido + 0.6)); T.q2o = r2(T.envia - 0.42); T.o13 = r2(T.envia + 0.3); T.rotQ2 = r2(T.pedido + 0.1);
// Q3 · la tablet del banco: los turnos de mañana (la correa: pedida, llega 7:30) y "Comprado de apuro este mes: $ 0"
T.q3 = r2(Math.max(fin("o13") + 0.1, T.rotQ2 + 1.22)); T.rotQ3 = r2(T.q3 + 0.25); T.cero0 = r2(T.q3 + 0.45); T.cero = r2(T.q3 + 1.0);
T.q4 = r2(Math.max(T.rotQ3 + 1.22, T.cero + 0.35) + 0.12); T.q3c = T.q4;
// Q4 · 8:20: (r1) el auto ya abajo, Walter recibe la llave: "¿Ya? ¡Veinte minutos!" / "Veinte." · Q4w contraplano, Walter
// señala la estantería: "¡Qué surtido tenés, Óscar!" · Q4o "Y con algo adentro."
T.w14 = r2(T.q4 + 0.25); T.o15 = r2(fin("w14") + 0.04); T.q4w = r2(fin("o15") + 0.02); T.w7b = r2(T.q4w + 0.08);
T.q4o = r2(fin("w7b") + 0.2); T.o16 = r2(fin("w7b") + 0.6);
// Q5 · Maxi aplasta la última caja vacía (que queda plana) y la tira al tacho · Q5t Óscar gira la tablet: "Ahora se ve lo que hay."
T.q5 = r2(fin("o16") + 0.3); T.aplasta = r2(T.q5 + 0.25); T.tira = r2(T.aplasta + 0.55); T.q5t = r2(T.tira + 0.42); T.o17 = r2(T.q5t + 0.1);
// C · Óscar a cámara delante de la estantería: "Comentá REPUESTO…"
T.c = r2(fin("o17") + 0.2); T.o18 = r2(T.c + 0.06);
const iCom = PAL.o18.findIndex((w) => /REPUESTO/i.test(w.word ?? w.w ?? w.text ?? ""));
T.palabra = r2(T.o18 + Math.max(0.3, (PAL.o18[iCom >= 0 ? iCom : 1].start ?? PAL.o18[iCom >= 0 ? iCom : 1].a) - 0.05));
const DUR = Math.ceil((Math.ceil((T.o18 + LEN.o18 + 0.14) * 30) / 30) * 1e4) / 1e4;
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
// entero desde el cuadro 0, y el chip "Martes, 8:00." debajo; se van con el corte a Maxi
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2);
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
      <div class="chip">Martes, 8:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", r2(T.p4a), r2(T.p4b), "8:20.", ""],
  // (r1) el reloj corre de 9:30 (P4c) a 9:50 (vuelve Maxi), parejo con el contador "Elevador parado"
  ...[0, 5, 10, 15].map((m, i) => [`s02${"abcd"[i]}-chip`, r2(T.p4c + (m / 20) * (T.p5 - T.p4c)), r2(T.p4c + ((m + 5) / 20) * (T.p5 - T.p4c)), `9:${30 + m}.`, "rojo"]),
  ["s03-chip", r2(T.p5), r2(T.p5w), "9:50.", "rojo"],
  ["s04-chip", r2(T.p5w), r2(T.p5o), "9:55.", "rojo"],
  ["s05-chip", r2(T.q1 + 0.02), r2(T.q1i), "Martes, 8:00.", ""],
  ["s06-chip", r2(T.q4), r2(T.q4o), "8:20.", "verde"],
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
// el cartel "Un sistema más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No
// dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 0.72), POR = Number(process.env.POR ?? 0.22);
  const CARTEL = [["Un"], ["sistema"], ["más", "tarde…"]];   // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 600px; text-align: center; transform: rotate(-3deg); }
    P .linea { display: block; font: 900 156px/1.08 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea + .linea { margin-top: 14px; }
    P .linea.c { font-size: 126px; margin-top: 22px; }   /* (r2) "más tarde…" dentro del 80 % seguro */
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
          <circle class="bu" cx="1150" cy="1760" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1990" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="460" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", CARTEL[0])}
        ${lin("b", CARTEL[1])}
        ${lin("c", CARTEL[2])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const nA = qa(".linea.a .l").length, nB = qa(".linea.b .l").length;
      qa(".l").forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nA + nB ? ${POR} + (i - nA) * 0.025 : ${MAS} + (i - nA - nB) * 0.03;
        tl.fromTo(l, { scale: 0.35, opacity: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);   // (r2) sin la mota del arranque
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.56)});   // se va con el iris (sin cuadros verdes vacíos)`,
  });
}
// C · "Comentá REPUESTO" + "y te mando cómo funciona para tu taller", debajo de la cara de Óscar
{
  const id = "s10-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;   // hasta el último cuadro
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 100px; right: 100px; top: 1010px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 118px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>REPUESTO</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu taller</div></div>`,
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
    P .caja { position: absolute; left: 100px; right: 100px; top: 1475px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">El stock de repuestos de tu taller,</div><div class="a">al día y con el pedido armado</div><div class="b">scalerics.com</div></div>`,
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
// ---- parte 1 ----
calle(0, P1 + 0.02, -48);
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p4a + 0.02), fin: 0.08, techo: -38 });
const goteo = (a, b, techo = -46) => { for (let t = a; t < b - 0.2; t += 0.62) s("sfx/gota.wav", t, 0, { techo, dur: 0.5, fin: 0.1 }); };
goteo(0.05, T.p2, -47);   // el aceite al balde
voz("w1", T.w1, -1);
voz("o2", T.o2, -1);
// P2 · la caja que sube de golpe, (r1) la sacude y la abre en la pausa de "Jefe…", la da vuelta
whoosh(T.p2 - 0.05, -46);
s("sfx/k-cloth_1.wav", T.sube, 0, { techo: -41 });
s("sfx/bsb-caja.wav", T.sacude, 0, { desde: 0.4, dur: 0.28, fin: 0.08, techo: -34 });   // (r2) +3 dB     // la sacude: nada adentro
s("sfx/bsb-caja.wav", T.abre - 0.02, 0, { desde: 0.9, dur: 0.3, fin: 0.1, techo: -39 });  // la tapa de cartón
voz("m3", T.m3, -2);
s("sfx/k-book_place_1.wav", T.vuelca + 0.2, 0, { techo: -44 });
// P2o · Óscar · (r1) P2k toc, toc, toc (cartón hueco) en el hueco entre "Imposible." y "De esos siempre hay."; el rótulo rojo
whoosh(T.p2o - 0.05, -46);
voz("o4", T.o4, -1);
T.toc.forEach((t, i) => s("sfx/k-bolsa-m.wav", t, 0, { techo: -34 - i * 0.5, vel: 1.25 + i * 0.05 }));
s("sfx/glitch-1.mp3", T.rotNadie + 0.4, 0, { desde: 0.2, techo: -45, dur: 0.22, fin: 0.06 });
// P3 · el balde: la última gota · el rótulo rojo
whoosh(T.p3 - 0.05, -46);
s("sfx/gota.wav", T.p3 + 0.15, 0, { techo: -39, dur: 0.6, fin: 0.12 }); s("sfx/gota.wav", T.p3 + 0.7, 0, { techo: -41, dur: 0.6, fin: 0.12 });
s("sfx/glitch-1.mp3", T.rotAceite + 0.05, 0, { desde: 0.2, techo: -43, dur: 0.22, fin: 0.06 });
// P4 · la moto que arranca y se va, el auto quieto y el reloj que corre, Walter, la bocina en el portón · (r1) la cama baja
s("sfx/bsb-moto-arranca.wav", T.p4a - 0.35, 0, { desde: 0.6, dur: r2(0.95), fi: 0.05, fin: 0.25, techo: -35.5, sinHueco: true });
s("sfx/bsb-moto-acel.wav", T.p4a + 0.2, 0, { dur: r2(T.p4b - T.p4a + 0.45), fin: 0.35, techo: -35, sinHueco: true });
s("bgm/pizzicato-lleno.wav", T.p4a - 0.02, 0, { desde: 4.0, vel: 1.12, dur: r2(T.p5 - T.p4a + 0.04), fi: 0.05, fin: 0.1, techo: -49, sinHueco: true });
whoosh(T.p4b - 0.06, -45);
for (let t = T.p4b + 0.05, i = 0; t < T.p4c - 0.05; t += 0.17, i++) s("sfx/k-tick-1.wav", t, 0, { techo: -42 - (i % 2) * 2 });   // el reloj que corre
pop(T.p4a + 0.14, -45);
whoosh(T.p4c - 0.05, -47);
voz("w6", T.w6, -1);
whoosh(T.p4d - 0.05, -47);
s("sfx/bocina.wav", T.bocina, 0, { techo: -36.5, vel: 0.92, lp: 3500 });
s("sfx/bocina.wav", T.bocina + 0.32, 0, { techo: -38, vel: 0.92, lp: 3500 });
s("sfx/glitch-1.mp3", T.rotTurno + 0.3, 0, { desde: 0.2, techo: -46, dur: 0.22, fin: 0.06 });
// P5 · vuelve Maxi: pasos, la bolsita · P5w Walter, las llaves; la música se va antes del remate
pasos(T.p5, T.p5w - 0.1, -45, 0.27);
s("sfx/k-cloth_2.wav", T.p5 + 0.35, 0, { techo: -43, vel: 1.3 });   // la bolsita de nylon
s("sfx/glitch-1.mp3", T.rotPlata + 0.08, 0, { desde: 0.2, techo: -45, dur: 0.22, fin: 0.06 });
s("bgm/pizzicato.wav", T.p5w - 0.05, 0, { desde: 0.5, dur: r2(fin("w7") + 0.15 - T.p5w), fi: 0.1, fin: 0.3, techo: -42 });
s("sfx/llaves.wav", T.w7 - 0.1, 0, { techo: -47, dur: 0.6, fin: 0.15 });
voz("w7", T.w7, -1);
s("sfx/calle-tramo.wav", T.p5o, 0, { desde: 3.0, dur: r2(T.p6 - T.p5o + 0.05), fi: 0.1, fin: 0.2, techo: -48, lp: 2400, sinHueco: true, sinDuck: true });   // el lugar se oye en la pausa
voz("o8", T.o8, 1);   // (r1) +2 dB: es EL remate
// P6 · la caja pasa de manos y vuelve al estante: cartón contra el estante; stinger
s("bgm/pizzicato.wav", T.p6, 0, { desde: 2.0, dur: r2(P1 - T.p6 + 0.02), fi: 0.1, fin: 0.05, techo: -43 });
s("sfx/k-cloth_2.wav", T.saca, 0, { techo: -42 });
s("sfx/k-book_place_2.wav", T.pone, 0, { techo: -39 });
voz("o9", T.o9, -1);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.28, 0.82, 1.0]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.05), fi: 0.4, fin: 0.1, techo: -38, duck: [[T.q3 - 0.3, T.q4 + 0.4, 0.55], [T.q4o - 0.25, T.o16 + 0.3, 0.7], [T.q2 - 0.15, T.usa + 0.25, 0.4], [T.q5 - 0.1, T.q5t + 0.1, 0.5]] });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
calle(P2, DUR, -48);
goteo(P2 + 0.05, T.q1m, -48);
voz("w1", T.w1b, -1);
voz("o2", T.o2b, -1);
// Q1m · la caja pesa (golpe sordo), la etiqueta "Reservado" · Q1i la tablet del banco: el ding en "Reservado ✓"
whoosh(T.q1m - 0.05, -46);
s("sfx/k-bolsa-0.wav", T.pesa, 0, { techo: -36 });   // (r1) el golpe sordo de la caja llena, antes de "Jefe…"
voz("m10", T.m10, -2);
whoosh(T.q1i - 0.05, -45);
ding(T.q1i + 0.37, -40); pop(T.rotQ1, -45);
voz("o11", T.o11, -1);
// Q2 · el toque en "Usado", el tic del 4 → 3, la notificación del mínimo, el pedido · Q2o el clic en "Enviar", el ding
whoosh(T.q2 - 0.05, -48);
tic(T.usa + 0.04, -47);
voz("m12", T.m12, -1);
s("sfx/notification.mp3", T.minimo, 0, { techo: -41, dur: 0.35, fin: 0.12 });
pop(T.pedido, -44);
whoosh(T.q2o - 0.05, -47);
toque(T.usa - 0.03, -45); toque(T.envia - 0.03, -39); ding(T.envia + 0.1, -38);
voz("o13", T.o13, -1);
pop(T.rotQ2, -46);
// Q3 · el panel de mañana: tics de las filas, el contador a $ 0 · Q3c el casco y la moto
whoosh(T.q3 - 0.05, -45);
for (const f of [0.15, 0.3, 0.45]) tic(r2(T.q3 + f), -41);   // (r1) +4 dB
for (const f of [0.25, 0.55, 0.8]) tic(r2(T.cero0 + (T.cero - T.cero0) * f), -45);
ding(T.cero, -36); pop(T.rotQ3, -46);
// Q4 · 8:20: las llaves; Q4o "Y con algo adentro." (la música baja)
whoosh(T.q4 - 0.05, -48);
s("sfx/llaves.wav", T.q4 + 0.1, 0, { techo: -51, dur: 0.6, fin: 0.15 });
voz("w14", T.w14, -1);
voz("o15", T.o15, 1);   // (r1) +2 dB
voz("w7", T.w7b, -1);
voz("o16", T.o16, -1);
// Q5 · la caja que se aplasta, al tacho · Q5t la tablet
whoosh(T.q5 - 0.05, -50);
s("sfx/bsb-caja.wav", T.aplasta, 0, { desde: 0.0, dur: 0.45, fin: 0.1, techo: -35, vel: 0.8 });   // (r2) +3 dB   // (r1) la caja que se aplasta, más fuerte (la cama baja en Q5)
s("sfx/k-book_place_1.wav", T.tira + 0.28, 0, { techo: -42, vel: 0.85 });
whoosh(T.q5t - 0.05, -45); toque(T.q5t + 0.05, -43);
voz("o17", T.o17, -1);
// C · Óscar a cámara: pop en REPUESTO, la línea chica
whoosh(T.c - 0.08, -44);
voz("o18", T.o18, -1);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.w1, T.o2, T.o2 + CORTE.o2, T.m3, T.m3 + CORTE.m3, T.o4, T.o4 + CORTE.o4, T.w6, T.w7, T.o8, T.o9, T.o9 + CORTE.o9, T.w1b, T.o2b, T.o2b + CORTE.o2, T.m10, T.m10 + CORTE.m10, T.o11, T.m12, T.o13, T.w14, T.w14 + CORTE.w14, T.o15, T.w7b, T.o16, T.o17]) pop(t - 0.04, -42);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.2])]; }   // (r3) la cama arranca ya baja en 0 (sin rampa bajo el gancho)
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
const IRIS_C = "520px 640px";   // el iris abre sobre el auto de Walter arriba del elevador (no desde una cara)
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
      <div id="precarga">Talleres</div><div id="precarga2">Filtro</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre sobre el auto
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
