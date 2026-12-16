// Genera todo taller-quien-autorizo desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (TALLERES MECÁNICOS del cuadro 0, los chips de hora, el cartel "Una
//     aprobación con foto más tarde…", "Comentá APROBADO" y la línea chica final); las burbujas y los rótulos son 3D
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
//   m1 Maxi "Jefe, las pastillas de adelante: en el hierro." (se reusa en Q1) · o2 Óscar "No atiende." · m3 Maxi "Walter
//   siempre dice que sí." · w4 Walter "¿Y quién te autorizó?" (recuerdo) · o5 Óscar "Esperamos." · m6 Maxi "Está Walter." ·
//   w7 Walter "¡Óscar! ¿Todavía arriba?" · o8 Óscar "Te llamé cinco veces." · w9 Walter "¿Y por qué no las cambiaste?" ·
//   w10 Walter "¡Si yo siempre digo que sí!" · w11 Walter "Uh, el taller. Después llamo." · nar "Una aprobación con foto
//   más tarde." · o13 Óscar "Sacale foto, cargalo y bajalo." · m14 Maxi "Pasá, Graciela." · w15 Walter "Aprobado." ·
//   w16 Walter "¿Y las pastillas? ¿Quién te autorizó?" · o17 Óscar "Vos. A las diez y cuarenta y dos." · w18 Walter "¡Viste!
//   Yo siempre digo que sí." · o19 Óscar "Y ahora queda con hora." · o20 Óscar "Comentá APROBADO y te mando…"
const VOCES = ["m1", "o2", "m3", "w4", "o5", "m6", "w7", "o8", "w9", "w10", "w11", "o13", "m14", "w15", "w16", "o17", "w18", "o19", "o20"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { o20: JSON.parse(fs.readFileSync("assets/voice/palabras-o20.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const MAS = r2(0.06 + (PAL.nar.find((w) => /más/i.test(w.text ?? w.word ?? ""))?.start ?? 1.5) - 0.08);
const T = {};
const ALIAS = { m1b: "m1" };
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
const CORTE = Object.fromEntries(["w7", "w11", "w16", "o17", "w18"].map((k) => [k, corteVoz(k)]));
// ---- parte 1 · martes 15/12, 9:40 ----
// P1 · cuadro 0: el auto de Walter arriba del elevador, la rueda sacada, Maxi alumbra la pinza: "Jefe, las pastillas de
// adelante: en el hierro." · push-in a la pinza y la etiqueta "Pastilla: en el hierro" en "en el hierro"
T.m1 = 0.1; T.pas = r2(fin("m1") - 0.85);
// P1v · inserto: el celular de Walter boca abajo en su escritorio, vibra y se corre (el tono de la llamada de Óscar)
T.p1v = r2(fin("m1") + 0.18); T.vib = r2(T.p1v + 0.06);
// P1n · Óscar con el celular en la oreja: "No atiende." · P1m Maxi se encoge de hombros: "Walter siempre dice que sí."
T.p1n = r2(T.p1v + 1.0); T.o2 = r2(T.p1n + 0.08);
T.p1m = r2(fin("o2") + 0.06); T.m3 = r2(T.p1m + 0.07);
// FL · el recuerdo (gris azulado, "La otra vez."): Walter en el banco levanta la boleta: "¿Y quién te autorizó?"
T.fl = r2(fin("m3") + 0.1); T.w4 = r2(T.fl + 0.25); T.p1e = r2(Math.max(fin("w4") + 0.22, T.fl + 1.5));
// P1e · vuelta al color: Óscar mira el auto arriba: "Esperamos."
T.o5 = r2(T.p1e + 0.1);
// P2 · montaje (r1): el general del auto arriba con el reloj grande arriba: 9:40 → 12:30 · P2g Graciela en el portón
// ("¿Hay lugar?", muda) / Maxi: "Está Walter." · P2d la camioneta de Daniel frena en el portón ("¿Hay lugar?", muda) y
// sigue · P2r el mismo general: el reloj gira a 18:05, rótulo rojo con guía al elevador
T.p2 = r2(fin("o5") + 0.08);
T.p2g = r2(T.p2 + 0.42); T.gr = r2(T.p2g + 0.05); T.m6 = r2(T.p2g + 0.66);
T.p2d = r2(fin("m6") + 0.08); T.dan = r2(T.p2d + 0.06); T.p2r = r2(T.p2d + 0.62); T.rot1 = r2(T.p2r + 0.15);
// P3 · 18:10 (r1: un solo plano): Walter entra mirando para arriba: "¡Óscar! ¿Todavía arriba?" · P3o contraplano de
// Óscar: "Te llamé cinco veces." · P3w Walter abre las manos: "¿Y por qué no las cambiaste?" · P3p la pausa: Óscar y Maxi
// se miran (la música se corta) · P3c Walter de frente, mano en el pecho: "¡Si yo siempre digo que sí!"
T.p3 = r2(T.rot1 + 1.1); T.w7 = r2(T.p3 + 0.15);
T.p3o = r2(fin("w7") + 0.05); T.o8 = r2(T.p3o + 0.05);
T.p3w = r2(fin("o8") + 0.05); T.w9 = r2(T.p3w + 0.05);
T.p3p = r2(fin("w9") + 0.08);
T.p3c = r2(T.p3p + 0.75); T.w10 = r2(T.p3c + 0.05);
// P3l · plano a dos: Óscar marca (tono) y se lleva el celular a la oreja; enseguida vibra el de Walter · P3i inserto:
// "Mecánica Óscar · llamando"; "Uh, el taller." y el pulgar corta · P3u "Después llamo." y lo guarda
T.p3l = r2(fin("w10") + 0.12); T.tonoW = r2(T.p3l + 0.1); T.vibW = r2(T.p3l + 0.25);
T.p3i = r2(T.p3l + 0.5); T.w11 = r2(T.p3i + 0.22); T.corta = r2(T.w11 + CORTE.w11 - 0.12);
T.p3u = r2(T.corta + 0.3);
const P1 = r2(fin("w11") + 0.2);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.05));
// ---- parte 2 · el mismo martes ----
// Q1 · el mismo cuadro 0: "Jefe, las pastillas de adelante: en el hierro." · Q1o Óscar: "Sacale foto y bajá el auto." ·
// Q1f por encima del hombro de Maxi: la tablet con la pastilla en pantalla, flash · Q1t inserto de la tablet: la orden 1.640
// con la foto, [Enviar a Walter] → "Esperando aprobación" (el elevador baja fuera de cuadro)
T.q1 = P2; T.m1b = r2(P2 + 0.12); T.pasb = r2(fin("m1b") - 0.85);
T.q1o = r2(fin("m1b") + 0.1); T.o13 = r2(T.q1o + 0.06);
T.q1f = r2(fin("o13") + 0.02); T.foto = r2(T.q1f + 0.3);
T.q1t = r2(T.q1f + 0.6); T.cargaFoto = r2(T.q1t + 0.1); T.envia = r2(T.q1t + 0.8); T.enviado = r2(T.envia + 0.25); T.rotQ1 = r2(T.q1t + 0.25);
// Q2 · 10:00: Graciela en el portón ("¿Hay lugar?", muda, ≥ 0,7 s) / "Pasá, Graciela."
T.q2 = r2(T.q1t + 1.8); T.grb = r2(T.q2 + 0.05); T.m14 = r2(T.q2 + 0.82);
T.q2e = r2(fin("m14") + 0.08);
// Q3 · 10:42 (r1: sin el plano de la reunión): el chat en el celular de Walter: la foto, el precio, [Aprobar] → "Aprobado ✓" ·
// Q3w Walter en la reunión, se tapa la boca: "Aprobado." · Q3t la tablet del taller: "Aprobado por Walter · 10:42 ✓" y el
// panel "Esperando aprobación", rótulo "Elevador parado: 0 horas"
T.q3 = T.q2e; T.notiW = r2(T.q3 + 0.08);
T.q3i = T.q3; T.aprueba = r2(T.q3i + 1.05); T.aprobado = r2(T.aprueba + 0.25);
T.q3w = r2(T.q3i + 1.75); T.w15 = r2(T.q3w + 0.1);
T.q3t = r2(fin("w15") + 0.12); T.dingT = r2(T.q3t + 0.12); T.panel = r2(T.q3t + 0.85); T.rotQ3 = r2(T.panel + 0.3);
// Q4 · 18:10: "¿Y las pastillas? ¿Quién te autorizó?" · Q4o Óscar gira la tablet: "Vos." · Q4i inserto: "Aprobado por
// Walter · 10:42" en "A las diez y cuarenta y dos." · Q4w Walter, puño arriba: "¡Viste! Yo siempre digo que sí." · Q4c
// Óscar: "Y ahora queda con hora."
T.q4 = r2(T.rotQ3 + 1.55); T.w16 = r2(T.q4 + 0.1);
T.q4o = r2(fin("w16") + 0.04); T.o17 = r2(T.q4o + 0.12); T.q4i = r2(T.o17 + CORTE.o17 - 0.02);
T.q4w = r2(fin("o17") + 0.33); T.w18 = r2(T.q4w + 0.05);
T.q4c = r2(fin("w18") + 0.06); T.o19 = r2(T.q4c + 0.06);
// C · Óscar a cámara: "Comentá APROBADO…" (cierre de 3,0 s)
T.c = r2(fin("o19") + 0.2); T.o20 = r2(T.c + 0.05);
const iCom = PAL.o20.findIndex((w) => /APROBADO/i.test(w.word ?? w.w ?? w.text ?? ""));
T.palabra = r2(T.o20 + Math.max(0.3, (PAL.o20[iCom >= 0 ? iCom : 1].start ?? 0.3) - 0.05));
const DUR = Math.ceil((Math.ceil((T.c + 3.0) * 30) / 30) * 1e4) / 1e4;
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
    P .chip.verde { color: ${G}; border-color: ${G}; }
    P .chip.gris { color: #c9ccd2; border-color: #c9ccd2; background: #2a2f38; }`;

// P1 · el rubro: "TALLERES / MECÁNICOS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema),
// entero desde el cuadro 0, y el chip "Martes, 9:40." debajo; se van con el inserto del celular
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1v);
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
      <div class="chip">Martes, 9:40.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", r2(T.fl), r2(T.p1e), "La otra vez.", ""],   // (r1) crema sobre navy, fuera del filtro gris
  ["s01b-chip", r2(T.p2g), r2(T.p2d), "12:30.", "rojo"],
  ["s01c-chip", r2(T.p2d), r2(T.p2r), "15:40.", "rojo"],
  ["s02-chip", r2(T.p3), r2(T.p3 + 1.25), "18:10.", "rojo"],
  ["s03-chip", r2(P2 + 0.02), r2(T.q1o), "Martes, 9:40.", ""],
  ["s04-chip", r2(T.q2), r2(T.q2e), "10:00.", "verde"],
  ["s05-chip", r2(T.q3), r2(T.q3w), "10:42.", "verde"],
  ["s06-chip", r2(T.q4), r2(T.q4 + 1.25), "18:10.", "verde"],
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
// el recuerdo: viñeta navy alrededor (la capa 3D pasa a gris azulado desde index.html)
{
  const id = "s01-vineta", ini = r2(T.fl), dur = r2(T.p1e - T.fl);
  ESC.splice(1, 0, [id, ini, dur, "arriba"]);   // (r1) DEBAJO de los chips: la viñeta apagaba "La otra vez."
  escena(id, dur, {
    css: `
    P .v { position: absolute; inset: 0; background: radial-gradient(ellipse 62% 48% at 50% 52%, rgba(11,18,32,0) 58%, rgba(11,18,32,0.55) 82%, rgba(11,18,32,0.85) 100%); }`,
    html: `      <div class="v"></div>`,
    js: `      tl.fromTo(q(".v"), { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: true }, 0);`,
  });
}
// el flash de la foto (Q1f): blanco corto
{
  const id = "s07-flash", ini = r2(T.foto), dur = 0.24;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .f { position: absolute; inset: 0; background: #ffffff; }`,
    html: `      <div class="f"></div>`,
    js: `      tl.fromTo(q(".f"), { opacity: 0.92 }, { opacity: 0, duration: 0.22, ease: "power2.out", immediateRender: true }, 0);`,
  });
}
// el cartel "Una aprobación con foto más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .texto { position: absolute; left: 0; right: 0; top: 600px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 142px; margin-top: 10px; }
    P .linea.c { font-size: 132px; margin-top: 14px; }
    P .linea.d { font-size: 150px; margin-top: 20px; }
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
        ${lin("a", ["Una"])}
        ${lin("b", ["aprobación"])}
        ${lin("c", ["con", "foto"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nABC = qa(".linea.a .l, .linea.b .l, .linea.c .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nABC ? i * 0.028 : ${MAS} + (i - nABC) * 0.03;   // "más tarde…" entra cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});   // (r1) se va recién después de "tarde."`,
  });
}
// C · "Comentá APROBADO" + "y te mando cómo funciona para tu taller", debajo de la cara de Óscar
{
  const id = "s10-palabra", ini = r2(T.o20 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1010px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 122px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 26px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>APROBADO</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu taller</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.o20 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.o20 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 80px; right: 80px; top: 1475px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 42px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Lo que encontrás en el elevador,</div><div class="a">aprobado por WhatsApp, con foto</div><div class="b">scalerics.com</div></div>`,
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
// ---- parte 1 ----
calle(0, T.p1v, -47); calle(T.p1n, P1 + 0.02, -47);
s("sfx/bsb-neumatica.wav", 0.9, 0, { desde: 0.1, dur: 0.6, fi: 0.05, fin: 0.25, techo: -49, lp: 2200 });   // la neumática de fondo
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p1v + 0.02), fin: 0.12, techo: -38 });
s("sfx/k-metal-click.wav", 0.02, 0, { techo: -46 });   // la linterna
voz("m1", T.m1);
s("sfx/glitch-1.mp3", T.pas + 0.05, 0, { desde: 0.2, techo: -46, dur: 0.2, fin: 0.06 });   // la etiqueta de la pastilla
whoosh(T.pas - 0.2, -47);   // (final) el corte a la pinza
// P1v · el celular boca abajo: el tono de la llamada de Óscar y la vibración en la mesa (de a saltitos)
whoosh(T.p1v - 0.04, -46);
tono(T.p1v + 0.02, -36); tono(T.p1v + 0.62, -37);
vibra(T.vib, 0.42, -34); vibra(T.vib + 0.6, 0.42, -34);   // (r1) más audibles
voz("o2", T.o2); voz("m3", T.m3, -4);   // (r1) m3 era la más fuerte
// FL · el recuerdo: whoosh de entrada y de salida; la música se apaga
s("sfx/whoosh.mp3", T.fl - 0.12, 0, { techo: -42 });
s("bgm/pizzicato.wav", T.fl, 0, { desde: 2.0, dur: r2(T.p1e - T.fl), fi: 0.1, fin: 0.2, techo: -44, lp: 1200 });
s("sfx/papel.wav", T.w4 - 0.15, 0, { dur: 0.35, fin: 0.1, techo: -44 });   // la boleta
voz("w4", T.w4);
s("sfx/whoosh.mp3", T.p1e - 0.1, 0, { techo: -44 });
voz("o5", T.o5);
// P2 · el montaje: la música vuelve, el reloj tictaquea rápido, Graciela, la camioneta de Daniel que pasa, el rótulo
s("bgm/pizzicato.wav", T.p2 - 0.02, 0, { desde: 1.0, dur: r2(T.p3p - T.p2 + 0.02), fi: 0.1, fin: 0.03, techo: -40 });   // se corta seca en la pausa
whoosh(T.p2 - 0.04, -47);
for (let t = T.p2 + 0.05; t < T.p2g - 0.05; t += 0.12) tic(t, -46);
for (let t = T.p2r + 0.05; t < T.rot1 + 0.9; t += 0.12) tic(t, -46);
// P2d · la camioneta de Daniel frena en el portón y sigue
whoosh(T.p2d - 0.04, -47); s("sfx/motor.mp3", T.p2d - 0.05, 0, { desde: 1.2, dur: 0.75, fi: 0.08, fin: 0.25, techo: -46, lp: 1500 }); pop(T.dan - 0.02, -44);
whoosh(T.p2g - 0.04, -47); pop(T.gr - 0.02, -44);
s("sfx/paso-1.wav", T.p2g + 0.2, 0, { techo: -46 });
voz("m6", T.m6);
whoosh(T.p2r - 0.04, -47);
s("sfx/auto-pasa.wav", T.p2r - 0.05, 0, { dur: 0.9, fi: 0.05, fin: 0.4, techo: -47, lp: 1800 });   // la camioneta de Daniel se va
s("sfx/glitch-1.mp3", T.rot1 + 0.05, 0, { desde: 0.2, techo: -44, dur: 0.22, fin: 0.06 });
// P3 · 18:10: Walter entra (pasos), el diálogo, la pausa en seco, el remate; Óscar marca, el celular de Walter vibra, corta
pasos(T.p3 + 0.02, T.p3 + 0.9, -45, 0.3);
voz("w7", T.w7, 1.5);   // (r1/r2) +2,5 dB: es un llamado
voz("o8", T.o8); voz("w9", T.w9);   // (r2) estaban dentro del comentario de arriba: no sonaban
voz("w10", T.w10, 0.5);   // el remate: +1,5 dB
s("bgm/pizzicato.wav", T.p3l + 0.05, 0, { desde: 5.0, dur: r2(P1 - T.p3l - 0.05), fi: 0.15, fin: 0.1, techo: -42 });
s("sfx/click-soft.mp3", T.p3l + 0.02, 0, { techo: -46 });   // marca
tono(T.tonoW, -40);   // (r1) el tono de la llamada saliente
vibra(T.vibW, 0.5, -35);
whoosh(T.p3i - 0.04, -47); vibra(T.p3i + 0.05, 0.4, -35);
voz("w11", T.w11, 0.5);
toque(T.corta, -39);
s("sfx/k-cloth_1.wav", T.p3u + 0.25, 0, { techo: -46 });   // (r2) Walter guarda el celular
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.28, MAS, MAS + 0.18]) pop(P1 + d + 0.02, -44);   // (r1) los pops de "más tarde…" con las letras
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.05), fi: 0.4, fin: 0.1, techo: -38 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
calle(P2, T.q3, -50); calle(T.q3t, DUR, -50);
// Q1 · la misma línea, "Sacale foto…", el flash, la orden en la tablet, [Enviar a Walter]
s("sfx/k-metal-click.wav", P2 + 0.02, 0, { techo: -46 });
voz("m1", T.m1b);
s("sfx/glitch-1.mp3", T.pasb + 0.05, 0, { desde: 0.2, techo: -46, dur: 0.2, fin: 0.06 });
whoosh(T.pasb - 0.2, -47);
voz("o13", T.o13, -0.5);
whoosh(T.q1f - 0.04, -47); s("sfx/bsb-foto.wav", T.foto - 0.04, 0, { techo: -42 });
whoosh(T.q1t - 0.04, -46); pop(T.cargaFoto, -45); pop(T.rotQ1, -46);
s("sfx/elevador.wav", T.q1t + 0.3, 0, { desde: 1.0, dur: 1.2, fi: 0.1, fin: 0.3, techo: -45, lp: 2000 });   // (r1) "bajá el auto": el elevador baja fuera de cuadro
toque(T.envia - 0.02, -40); ding(T.enviado, -41);
// Q2 · 10:00: Graciela, "Pasá, Graciela.", su auto sube al elevador
whoosh(T.q2 - 0.04, -46); pop(T.grb - 0.02, -44);
voz("m14", T.m14);

// Q3 · 10:42: la reunión (murmullo), la notificación, [Aprobar], "Aprobado." en voz baja; la tablet del taller hace ding
s("sfx/bsb-murmullo.wav", T.q3 - 0.05, 0, { desde: 3.0, dur: r2(T.q3t - T.q3 + 0.1), fi: 0.15, fin: 0.15, techo: -46, lp: 3000 });
noti(T.notiW, -40);
whoosh(T.q3i - 0.04, -47);
toque(T.aprueba - 0.02, -40); ding(T.aprobado, -41);
voz("w15", T.w15, -2);
s("sfx/k-cloth_2.wav", T.w15 + 0.15, 0, { techo: -47 });   // (r2) el compañero que gira   // (r1) el susurro, más bajo que el diálogo
whoosh(T.q3t - 0.04, -46); ding(T.dingT, -40);
s("sfx/k-plastico.wav", T.panel - 0.03, 0, { techo: -46 });
for (const d of [0.1, 0.25, 0.4]) tic(T.panel + d, -46);
ding(T.rotQ3 + 0.05, -42);
// Q4 · 18:10: "¿Y las pastillas?…", Óscar gira la tablet, el inserto, "¡Viste!…", "Y ahora queda con hora."
whoosh(T.q4 - 0.04, -46); for (const d of [0.05, 0.17, 0.29]) tic(T.q4 + d, -46);   // (r1) el salto a las 18:10
voz("w16", T.w16);
s("sfx/k-plastico.wav", T.q4o + 0.25, 0, { techo: -45 });
voz("o17", T.o17, -0.5);
whoosh(T.q4i - 0.04, -48);
s("sfx/k-cloth_2.wav", T.w18 - 0.1, 0, { techo: -44 });   // el puño arriba
voz("w18", T.w18); voz("o19", T.o19);
s("sfx/k-cloth_1.wav", T.o19 + 0.2, 0, { techo: -46 });
// C · Óscar a cámara: pop en APROBADO, la línea chica
whoosh(T.c - 0.08, -44);
voz("o20", T.o20);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.m1, T.o2, T.m3, T.w4, T.o5, T.m6, T.w7, T.w7 + CORTE.w7, T.o8, T.w9, T.w10, T.w11, T.w11 + CORTE.w11, T.m1b, T.o13, T.m14, T.w16, T.w16 + CORTE.w16, T.o17, T.o17 + CORTE.o17, T.w18, T.w18 + CORTE.w18, T.o19]) pop(t - 0.04, -43);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, 0.5])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.3);   // (r1) 0,42 → 0,3: los huecos no quedan en pozo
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
const IRIS_C = "540px 1150px";   // el iris abre sobre la pinza del freno (no desde una cara)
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
      <div id="precarga">Talleres</div><div id="precarga2">Correa</div>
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
      // el recuerdo "La otra vez.": la capa 3D en gris azulado
      tl.set("#capa3d", { filter: "grayscale(1) sepia(0.35) hue-rotate(178deg) saturate(1.5) brightness(0.93) contrast(1.05)" }, ${r2(T.fl)});
      tl.set("#capa3d", { filter: "none" }, ${r2(T.p1e)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
