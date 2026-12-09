// Genera todo gym-clase-suspendida desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca cada etapa de las líneas en varios tiempos)
//   - compositions/*.html: la capa plana de arriba (GIMNASIOS del cuadro 0, los chips de hora, el cartel "Unos avisos
//     automáticos más tarde…", "Comentá PIJAMA" y la línea chica final); las burbujas, los rótulos, los contadores y los
//     celulares son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: lluvia, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/gym-prueba (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): r1 Romi (audio de WhatsApp) "Mauro… me quedé sin voz. La de las siete no la
// doy." (P1 y Q1, MISMO archivo) · m2 Mauro "Tranquila, Romi. Yo aviso." (P1 y Q1) · g3 Graciela "Mauro, ¿y la clase?" · m4
// "¡La suspendí! ¿No vieron el grupo?" · g5 "¿Cuál de los cuatro?" (P3 y Q4) · n6 Nacho "¿No estaba suspendida?" · m7 (mic)
// "La de las siete." · nar "Unos avisos automáticos más tarde." · g9 "Bueno. Vuelvo a la cama." · g10 "Mauro, ¿y el grupo?" ·
// m11 (mic) "Quedó para los memes." · m12 (mic) "Los cuatro." · m13 "Comentá PIJAMA y te mando cómo funciona para tu gimnasio."
const VOCES = ["r1", "m2", "g3", "m4", "g5", "n6", "m7", "g9", "g10", "m11", "m12", "m13"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { m13: JSON.parse(fs.readFileSync("assets/voice/palabras-m13.json", "utf8")) };
const T = {};
const ALIAS = { r1b: "r1", m2b: "m2", g5b: "g5" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca cada etapa de las líneas en varios tiempos (silencedetect -38 dB sobre assets/voice, ver NOTAS)
const CORTE = JSON.parse(fs.readFileSync("assets/voice/corte.json", "utf8"));
// en Q1 el audio de Romi se corta después de "me quedé sin voz." (la burbuja muestra el resto): plan.md, "si la parte 2 se alarga"
const R1_CORTO = process.env.R1_ENTERO ? LEN.r1 : r2(CORTE.r1[1] - 0.04);
// ---- parte 1 · martes de lluvia ----
// P1 · cuadro 0: el dormitorio a oscuras, Mauro sentado en la cama en pijama, el audio de Romi · se para de un salto: "Tranquila,
// Romi. Yo aviso."
T.r1 = 0.15;
T.para = r2(fin("r1") + 0.02); T.m2 = r2(fin("r1") + 0.24);
// P2 · el montaje de los avisos (el celular de Mauro ≥ 65 %): el grupo SOCIOS (183) que tapa el aviso · la historia con 3 vistas
// · la lista a mano (6:20 → 6:51, 5 de 14) · la foto de Nacho, "¿Abrís?"
T.p2 = r2(fin("m2") + 0.12);
T.envia = r2(T.p2 + 0.02); T.tapan = r2(T.p2 + 0.3); T.rotAviso = r2(T.p2 + 0.95);   // (r1 A11) el aviso ya está al entrar: la pantalla no arranca vacía
 T.tapan = r2(T.p2 + 0.3); T.rotAviso = r2(T.p2 + 0.85);
T.p2l = r2(T.p2 + 1.45);   // (duración) sin la historia de 3 vistas: plan.md, "si la parte 1 se alarga"
T.marcas = [0.1, 0.27, 0.44, 0.61, 0.78].map((d) => r2(T.p2l + d));
T.p2f = r2(T.p2l + 1.02); T.foto = r2(T.p2f + 0.08);
T.p3 = r2(T.p2f + 0.78);
// P3 · 7:00, la vereda bajo la lluvia: Mauro llega corriendo en pijama, el paraguas se da vuelta; los nueve bajo el alero; el
// contador rojo · P3b contraplano: "Mauro, ¿y la clase?" / "¡La suspendí! ¿No vieron el grupo?" · pausa (solo la lluvia) · P3g
// primer plano de Graciela: "¿Cuál de los cuatro?" · P3m Mauro con la llave a medio meter y los cuatro chips de grupo
T.paraguas = r2(T.p3 + 0.3); T.cont = [0.15, 0.35, 0.55].map((d) => r2(T.p3 + d));   // (r2) el paraguas se da vuelta lejos de la gente; el 9 se lee ≥ 0,4 s
T.p3b = r2(T.p3 + 0.95); T.g3 = r2(T.p3b + 0.1);
T.m4 = r2(fin("g3") + 0.06); T.p3c = r2(T.m4 - 0.08);   // (r1 S9) P3c: el contraplano de Mauro (de frente) para su línea
T.p3g = r2(fin("m4") + 0.62); T.g5 = r2(T.p3g + 0.1);
T.p3m = r2(fin("g5") + 0.06); T.chips = [0.06, 0.16, 0.26, 0.36].map((d) => r2(T.p3m + d));
T.p4 = r2(T.chips[3] + 0.45);
// P4 · 7:10, la sala con luz de mañana: los nueve pedaleando mojados; Mauro en pijama con la vincha: "¿No estaba suspendida?" /
// pausa / "La de las siete." (gira la perilla: arranca la música; stinger)
T.n6 = r2(T.p4 + 0.25);
T.p4b = r2(fin("n6") + 0.1); T.m7 = r2(fin("n6") + 0.42); T.musica = r2(T.m7 + 0.2);   // (r1 S5) la música arranca con la línea y se oye ~0,8 s antes del corte
const P1 = r2(fin("m7") + 0.42);
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.05));
// ---- parte 2 · el mismo martes, otra vez ----
// Q1 · el MISMO encuadre de P1; el mismo audio (cortado) y el mismo "Tranquila, Romi. Yo aviso." · zambullida al celular: la app
// de reservas, "Suspender clase" → "Avisar a los 14" → "Enviado a 14 ✓ · 6:11"
T.q1 = P2; T.r1b = r2(P2 + 0.2);
T.m2b = r2(T.r1b + R1_CORTO + 0.12);
T.q1i = r2(T.m2b + LEN.m2 - 0.05); T.rotQ1 = r2(T.q1i + 0.2);
T.suspende = r2(T.q1i + 0.34); T.avisar = r2(T.suspende + 0.58); T.enviado = r2(T.avisar + 0.16);
T.q2 = r2(T.enviado + 0.66);
// Q2 · 6:14, la casa de Graciela: piloto y bidón; vibra · Q2i su WhatsApp: [Pasarme a las 19] → "Listo ✓" · Q2b "Bueno. Vuelvo a la
// cama." y cuelga el piloto
T.vibraG = r2(T.q2 + 0.2); T.q2i = r2(T.q2 + 0.5); T.rotQ2 = r2(T.q2i + 0.2);
T.tocaG = r2(T.q2i + 1.12); T.listo = r2(T.tocaG + 0.14);
T.q2b = r2(T.listo + 0.5); T.g9 = r2(T.q2b + 0.1); T.cuelga = r2(T.q2b - 0.3);   // (r1 A3) el piloto se cuelga durante el inserto: el corte esconde el gesto
T.q3 = r2(fin("g9") + 0.22);
// Q3 · el panel "Clase suspendida" en el celular de Mauro · Q3p la misma puerta a las 7:00, vacía · Q3d Mauro dormido otra vez
T.filas = [0.0, 0.0, 0.98, 1.2].map((d) => r2(T.q3 + d));   // (r1 A11) la primera fila ya al entrar
T.q3p = r2(T.q3 + 1.9); T.q3d = r2(T.q3p + 0.78);
T.q4 = r2(T.q3d + 0.8);
// Q4 · 19:00, la sala llena y seca: "Mauro, ¿y el grupo?" / "Quedó para los memes." / "¿Cuál de los cuatro?" / "Los cuatro." ·
// Q4c el celular en el soporte del manubrio: el grupo con "¡Feliz cumple, Graciela!"
T.g10 = r2(T.q4 + 0.45);
T.q4b = r2(fin("g10") + 0.04); T.m11 = r2(fin("g10") + 0.15);
T.q4g = r2(fin("m11") + 0.1); T.g5b = r2(T.q4g + 0.18);
T.q4m = r2(fin("g5b") + 0.04); T.m12 = r2(fin("g5b") + 0.14);
T.q4c = r2(T.m12 - 0.06);   // el celular del manubrio entra con "Los cuatro."
T.c = r2(fin("m12") + 0.45);   // (r1 A2) la voz del cierre arranca 0,22 s antes del corte: el cierre queda en ~3,0 s
// C · Mauro a cámara en la bici de instructor: "Comentá PIJAMA y te mando cómo funciona para tu gimnasio."
T.m13 = r2(T.c - 0.22);
const iPal = PAL.m13.findIndex((w) => /PIJAMA/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(Math.max(T.c + 0.03, T.m13 + Math.max(0.1, (PAL.m13[iPal >= 0 ? iPal : 1].start ?? 0.4) - 0.12)));
const DUR = Math.ceil((Math.ceil((fin("m13") + 0.15) * 30) / 30) * 1e4) / 1e4;
T.chica = r2(DUR - 1.5);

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
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const CORTE = ${JSON.stringify(CORTE)};\nexport const R1_CORTO = ${R1_CORTO};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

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
    P .chip.chico { font-size: 50px; padding: 10px 24px 14px; border-width: 5px; }
    P .chip.der { left: auto; right: 44px; }`;
// P1 · el rubro: "GIMNASIOS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Martes, 6:10." debajo; se van con el montaje del celular
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 78px; padding: 18px 4px 26px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 138px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 300px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>GIMNASIOS</em></span></div></div>
      <div class="chip">Martes, 6:10.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to([q(".caja"), q(".chip")], { y: -60, opacity: 0, duration: 0.16, ease: "power1.in" }, ${r2(T.p2 - T.para - 0.2 > 0 ? Math.max(0.1, T.para - 0.05) : 0.1)});`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s02-chip", T.p3, T.p3g, "Martes, 7:00.", "", 96],
  ["s03-chip", T.p4, T.p4b, "7:10.", "", 96],
  ["s04-chip", r2(T.q1 - 0.05), T.m2b, "Martes, 6:10.", "", 96],
  ["s05-chip", T.q2, T.q2i, "6:14.", "", 96],
  ["s06-chip", T.q2b, T.q3, "6:14.", "", 96],
  ["s07-chip", T.q3p, T.q3d, "7:00.", "verde", 96],
  ["s08-chip", T.q3d, T.q4, "7:00 · Mauro: durmiendo", "chico", 96],
  ["s09-chip", T.q4, T.q4b, "Martes, 19:00.", "", 96],
];
for (const [id, ini0, fin0, txt, cls, top] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Unos avisos automáticos más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No dice
// "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const LB = Number(process.env.LB ?? 0.45), LC = Number(process.env.LC ?? 1.2);   // "automáticos" y "más tarde…" entran con la voz
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 560px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 136px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; white-space: nowrap; }
    P .linea + .linea { margin-top: 14px; }
    P .linea.c { font-size: 150px; }
    P .l { display: inline-block; position: relative; color: ${CR}; -webkit-text-stroke: 20px ${NAVY}; paint-order: stroke fill; text-shadow: 0 18px 0 ${NAVY}, 12px 18px 0 ${NAVY}; }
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
        ${lin("a", ["Unos", "avisos"])}
        ${lin("b", ["automáticos"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const nA = qa(".linea.a .l").length, nB = qa(".linea.b .l").length;
      qa(".l").forEach((l, i) => {
        const t0 = i < nA ? i * 0.025 : i < nA + nB ? ${LB} + (i - nA) * 0.025 : ${LC} + (i - nA - nB) * 0.03;
        tl.fromTo(l, { scale: 0.35, opacity: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 0.3, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; t0 + 0.32 + k * 0.2 < ${r2(dur - 0.25)}; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.32 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { opacity: 0, duration: 0.08, ease: "none" }, ${r2(dur - 0.45)});   // el texto se va antes de que abra el iris`,
  });
}

// C · "Comentá PIJAMA" + "y te mando cómo funciona para tu gimnasio", debajo de la cara de Mauro
{
  const id = "s20-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;   // (r1 A2) la tarjeta queda entera hasta el final
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1090px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.12 "Lexend", sans-serif; letter-spacing: -0.04em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>PIJAMA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu gimnasio</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.08, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.32);
`,
  });
}
// la línea chica final: qué es y la web (el último 1,5 s)
{
  const id = "s21-cierre", ini = T.chica, dur = Math.ceil((DUR - ini) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1600px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.02em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Avisos automáticos de clases suspendidas</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto ANTES de la ganancia final: en el final, ningún efecto ni la cama pasan -31 LUFS.
const G_FINAL = (() => { try { return Number(fs.readFileSync("assets/audio/ganancia.txt", "utf8")) || 8.5; } catch { return 8.5; } })();
const TECHO = r2(-31 - Math.max(8.5, G_FINAL) - 2.5);   // -2,5: margen para dos efectos que se pisan en la misma ventana
const esCama = (f) => f.startsWith("bgm/") || /lluvia|ventilador/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + (o.dur ?? LEN[f]) + 0.4)]); };
const noti = (t, techo = -40, full = false) => s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12, full });
const vibra = (t, techo = -42) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.5, fin: 0.1 });
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo, full: true });
const toque = (t, techo = -41) => s("sfx/click-soft.mp3", t, 0, { techo, full: true });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -40) => s("sfx/whoosh-short.mp3", t, 0, { techo: Math.max(techo, -40) });
const tecla = (t, techo = -43) => s("sfx/key-press.mp3", t, 0, { desde: 0.1, techo, dur: 0.15, fin: 0.05 });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo, hp: 200 }); };
const MUS = (t0, t1, o = {}) => s("bgm/spinning.mp3", t0, 0, { desde: 8 + (t0 % 30), dur: r2(t1 - t0), fi: 0.15, fin: 0.15, techo: -40, ...o });
const lluvia = (f, a, b, techo, o = {}) => s(`sfx/${f}.wav`, a, 0, { loop: true, desde: (a * 1.7) % 8, dur: r2(b - a), fi: 0.12, fin: 0.15, techo, ...o });
// ---- parte 1 ----
// P1 · el dormitorio: la lluvia en la ventana (cama baja), el audio de Romi con filtro de WhatsApp (ya viene procesado)
lluvia("bsb-lluvia-ventana", 0, T.p3, -45, { lp: 2600 });
vibra(0.08, -46);
voz("r1", T.r1, -1);
s("sfx/cruje.wav", T.para - 0.06, 0, { techo: -46, dur: 0.4, fin: 0.1 });          // el elástico de la cama
s("sfx/k-cloth_1.wav", T.para, 0, { techo: -44, dur: 0.3, fin: 0.1 });
voz("m2", T.m2, -1);
// P2 · el montaje: el aviso sale (whoosh), lo tapan las notificaciones, la historia, las tildes a mano, la foto que vibra
whoosh(T.p2 - 0.04, -44);
tecla(T.p2 + 0.02, -45); s("sfx/whoosh.mp3", T.envia, 0, { techo: -46, vel: 1.5, dur: 0.4, fin: 0.1 });
for (let i = 0; i < 6; i++) noti(T.tapan + i * 0.14, -45 - (i % 3), true);
s("sfx/whoosh-short.mp3", T.tapan + 0.55, 0, { techo: -45 });
pop(T.rotAviso, -44);
whoosh(T.p2l - 0.03, -46);
T.marcas.forEach((t, i) => { for (let k = 0; k < 3; k++) tecla(t - 0.15 + k * 0.05, -47); tic(t, -43); });
vibra(T.p2f - 0.05, -42); noti(T.foto, -42, true);
// P3 · la vereda: la lluvia fuerte, los pasos en el charco, el paraguas que se da vuelta, las llaves, los chips
lluvia("bsb-lluvia-vereda", T.p3, T.p4, -41, { fi: 0.05 });
pasos(T.p3 + 0.05, T.p3 + 1.1, -46, 0.22);
s("sfx/gota.wav", T.p3 + 0.5, 0, { techo: -47 });
s("sfx/whoosh.mp3", T.paraguas - 0.05, 0, { techo: -45, vel: 1.25 });
s("sfx/k-cloth_2.wav", T.paraguas + 0.05, 0, { techo: -43, dur: 0.35, fin: 0.1 });
for (const t of T.cont) pop(t, -47);
voz("g3", T.g3, -1);
voz("m4", T.m4, -1);
s("sfx/llaves.wav", T.p3m - 0.05, 0, { techo: -45, dur: 0.6, fin: 0.15 });
voz("g5", T.g5, -1);
T.chips.forEach((t) => pop(t, -45));
// P4 · la sala de mañana: la lluvia lejos por la ventana, los pedales; la perilla de la música, la música arranca y el stinger
lluvia("bsb-lluvia-ventana", T.p4, P1, -47, { lp: 1500 });
s("sfx/fs-bici-fija.mp3", T.p4, 0, { loop: true, dur: r2(P1 - T.p4), fi: 0.1, fin: 0.1, techo: -45 });
voz("n6", T.n6, -1);
s("sfx/k-switch-3.wav", T.musica - 0.12, 0, { techo: -42 });
voz("m7", T.m7, -1);
MUS(T.musica, P1, { fi: 0.05, fin: 0.02, techo: -38, full: true, sinDuck: true, duck: [[T.musica - 0.3, fin("m7") + 0.1, 0.35]] });   // (r2) después de la línea sube hasta el stinger
// ---- cartel ----
s("sfx/stinger.wav", P1 + 0.02, 0, { techo: -38, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.06 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -42, sinDuck: true, sinHueco: true });
for (const d of [0.02, Number(process.env.LB ?? 0.45), Number(process.env.LC ?? 1.2)]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.3, 0, { techo: -44 });
// ---- parte 2 ----
// Q1 · el dormitorio otra vez: la lluvia, el MISMO audio de Romi (cortado), "Tranquila, Romi. Yo aviso.", la zambullida y la app
lluvia("bsb-lluvia-ventana", P2, T.q2, -45, { lp: 2600 });
voz("r1", T.r1b, -1, { dur: R1_CORTO, fin: 0.08 });
voz("m2", T.m2b, -1);
whoosh(T.q1i - 0.25, -44); pop(T.rotQ1, -46);
toque(T.suspende - 0.04, -42); tic(T.suspende + 0.1, -45);
toque(T.avisar - 0.04, -42); s("sfx/whoosh.mp3", T.avisar + 0.03, 0, { techo: -45, vel: 1.5, dur: 0.4, fin: 0.1 }); ding(T.enviado + 0.03, -44);
// Q2 · la casa de Graciela: la lluvia en su ventana, vibra, el chat, el toque, "Listo", el piloto en el perchero
lluvia("bsb-lluvia-ventana", T.q2, T.q3, -46, { lp: 2200 });
vibra(T.vibraG, -42); noti(T.vibraG + 0.2, -42, true);
whoosh(T.q2i - 0.04, -45); pop(T.rotQ2, -46);
toque(T.tocaG - 0.04, -42); ding(T.listo + 0.03, -42);
voz("g9", T.g9, -1);
s("sfx/k-cloth_2.wav", T.cuelga, 0, { techo: -43, dur: 0.35, fin: 0.1 }); s("sfx/k-plastico.wav", T.cuelga + 0.2, 0, { techo: -44 });
// Q3 · el panel: un tic por fila (el 0 → 12 en tics); la puerta vacía con la lluvia sola; Mauro dormido, un ronquido corto
whoosh(T.q3 - 0.04, -45);
T.filas.forEach((t, i) => { tic(t, -44); if (i === 1) for (let k = 1; k < 6; k++) tic(t + k * 0.12, -47); if (i === 3) ding(t + 0.05, -44); });
lluvia("bsb-lluvia-vereda", T.q3p, T.q3d, -41, { fi: 0.05, fin: 0.05 });
lluvia("bsb-lluvia-ventana", T.q3d, T.q4, -47, { fi: 0.05, lp: 2000 });
s("sfx/bsb-ronquido.wav", T.q3d + 0.05, 0, { desde: 0.45, dur: 0.75, fi: 0.04, fin: 0.15, techo: -40, full: true });   // (r1 S2; el archivo ya venía recortado: "desde 4,2" caía en silencio) que se oiga sobre la lluvia
// Q4 · 19:00: la música de la clase (baja bajo las voces), las bicis; el celular en el soporte (notificación)
MUS(T.q4, DUR, { techo: -41, fi: 0.2 });
s("sfx/fs-bici-fija.mp3", T.q4, 0, { loop: true, dur: r2(T.c - T.q4), fi: 0.1, fin: 0.15, techo: -46 });
whoosh(T.q4 - 0.05, -44);
voz("g10", T.g10, -1);
voz("m11", T.m11, -1);
voz("g5", T.g5b, -1);
voz("m12", T.m12, -1);
noti(T.q4c - 0.1, -44, true);
pop(T.q3p + 0.12, -43); pop(T.q4 + 0.05, -44);   // (r1 S10) "En la puerta: 0" y "Vinieron 14 ✓"
// C · Mauro a cámara: pop en PIJAMA, la línea chica
voz("m13", T.m13, -1);
pop(T.palabra + 0.02, -40);
pop(T.chica + 0.05, -45);
// pop suave en la entrada de cada burbuja
for (const t of [T.r1, T.m2, T.g3, T.m4, T.g5, T.n6, T.m7, T.r1b, T.m2b, T.g9, T.g10, T.m11, T.g5b, T.m12]) pop(t - 0.04, -46);
const DUCK_K = Number(process.env.DUCK_K ?? 0.2);
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a, b, DUCK_K])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.27);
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
// CAMA: la música y la lluvia suben CAMA dB sobre su techo (se oyen bajo la voz); los huecos sin voz se verifican con
// medir-sfx.py (≤ -31)
const CAMA = Number(process.env.CAMA ?? 2.5);
SFX_DB = Number(process.env.SFX_DB ?? -4);   // todo lo que no es voz baja 4 dB: los efectos que se pisan (catarata de notificaciones, lluvia + pasos) quedaban sobre -31
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.techoPropio ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.pico ?? PICO) - L.pk) + (esCama(f) ? CAMA : 0) + (o.extra ?? 0) + (o.full ? 0 : SFX_DB)); };   // full: sin el -4 parejo (r1 S2/S3)
var SFX_DB;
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
    if (o.voz) c += ",acompressor=threshold=-22dB:ratio=3.5:attack=1.5:release=120:makeup=1";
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
  const OBJ = Number(process.env.OBJ ?? -14), LIM = Number(process.env.LIM ?? 0.75);
  const medirI = (f) => Number([...execSync(`ffmpeg -hide_banner -i ${f} -af ebur128 -f null - 2>&1`).toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  let gan = r2(OBJ - medirI("assets/audio/mezcla-bus.wav"));
  let usada = gan;
  for (let k = 0; k < 3; k++) {
    usada = gan;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=${LIM}:attack=1:release=50:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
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
const IRIS_C = process.env.IRIS_C || "780px 1240px";   // el iris abre sobre la mesita de luz (el despertador), no desde una cara
fs.writeFileSync("index.html", `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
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
      <div id="precarga">GIMNASIOS</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre sobre el despertador
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.38, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`); console.log(JSON.stringify(T));
console.log(JSON.stringify(LEN));
