// Genera todo dist-quien-firmo desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 / P2, las envolventes de las voces (bocas) y CORTE (silencio interno)
//   - compositions/*.html: la capa plana de arriba (TALLERES MECÁNICOS, los chips de hora, el cartel "Un presupuestador más tarde…", "Comentá
//     PRECIO" y la línea chica); burbujas y rótulos son 3D (assets/tres.js, que se arma con ./mk.sh)
//   - index.html y assets/audio/mezcla.wav (ambiente, música, SFX y voces; techo por efecto)
// Esqueleto de reels/taller-hoy-paso. LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no
// rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): h Héctor · r Rubén · n Nico · u el Ruso · nar el cartel. h1, r6, n7, r8 y u10 vuelven: es el MISMO audio
const VOCES = ["h1", "r2", "h3", "n4", "u5", "r6", "n7", "r8", "n9", "u10", "r11", "u12", "h13", "r14", "r16", "u17", "n18", "r19", "h20", "r21", "n22", "r23"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { r23: JSON.parse(fs.readFileSync("assets/voice/palabras-r23.json", "utf8")), nar: JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8")) };
const palT = (k, re, def) => PAL[k].find((w) => re.test(w.text ?? w.word ?? ""))?.start ?? def;
const CON = r2(0.06 + palT("nar", /^con/i, 0.6) - 0.02), MAS = r2(0.06 + palT("nar", /más/i, 1.04) - 0.02);
const T = {};
const ALIAS = { h1b: "h1", r6b: "r6", n7b: "n7", r8p: "r8", r8b: "r8", u10b: "u10" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// los silencios internos de una toma: el más largo parte una línea en dos (la burbuja muestra la segunda mitad cuando suena)
function silencios(k, n = -38, d = 0.08) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=${n}dB:d=${d} -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k, def = 0.5) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * def); const s = L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)); return r2(s[1] - 0.02); };
const CORTE = { n18: corteVoz("n18", 0.55) };
// ---- parte 1 ----
// P1 · jueves 9:10, los tres alrededor de las cajas, Héctor en altavoz: "Rubén, eso no me llegó." / "Está firmado, Héctor." / "¿Por quién?"
T.h1 = 0.06; T.sube = 1.5; T.r2 = r2(fin("h1") + 0.14); T.h3 = r2(fin("r2") + 0.08);
// P2 · el remito de arriba, el garabato enorme: "Es un pescado." / la hoja gira / "Un pulpo." · P2r "¿Quién firma así?"
T.p2 = r2(fin("h3") + 0.12); T.n4 = r2(T.p2 + 0.32); T.gira = r2(fin("n4") + 0.14); T.u5 = r2(T.gira + 0.32);
T.p2r = r2(fin("u5") + 0.12); T.r6 = r2(T.p2r + 0.05);
// P3 · "Jefe, ¿me firmás las vacaciones?" / "Dame." · P3i la birome hace el MISMO pescado, entra el remito, quietos · P3n "El pescado sos vos, jefe."
T.p3 = r2(fin("r6") + 0.12); T.n7 = r2(T.p3 + 0.08); T.r8 = r2(fin("n7") + 0.06);
T.p3i = r2(fin("r8") + 0.04); T.firma = r2(T.p3i + 0.16); T.firmado = r2(T.firma + 0.78); T.junta = r2(T.firmado + 0.08); T.juntos = r2(T.junta + 0.26);
T.p3n = r2(T.juntos + 0.86); T.n9 = r2(T.p3n + 0.12);
// P4 · recuerdo, martes 7:00: "Firmame, jefe." / "Dame." · P4b firma uno, y otro, y otro; la carpeta ENTREGADOS · P4c el Ruso se la lleva y las cajas quedan
T.p4 = r2(fin("n9") + 0.2); T.u10 = r2(T.p4 + 0.14); T.r8p = r2(fin("u10") + 0.06);
T.p4b = r2(T.r8p + 0.14); T.f1 = r2(T.p4b + 0.04); T.f2 = r2(T.f1 + 0.4); T.f3 = r2(T.f2 + 0.32); T.carp = r2(T.f3 + 0.3); T.cierra = r2(T.carp + 0.2);
T.p4c = r2(T.cierra + 0.66);
// P5 · jueves: "¿Y la mercadería?" / pausa 0,5 / "Donde la firmaste." · la cámara baja, el cartón cae de frente
T.p5 = r2(T.p4c + 0.5); T.r11 = r2(T.p5 + 0.14); T.u12 = r2(fin("r11") + 0.5); T.cae = r2(fin("u12") + 0.12);
// P6 · Héctor sigue en línea: "¿Y? ¿Quién firmó?" · la plata en dos renglones · P6r pausa 0,4 "Un pescado."
T.p6 = r2(T.cae + 0.92); T.rot = r2(T.p6 + 0.02); T.h13 = r2(T.p6 + 0.1); T.rot2 = r2(T.rot + 0.8); T.p6r = r2(fin("h13") + 0.3); T.r14 = r2(fin("h13") + 0.46);
const P1 = r2(Math.max(fin("r14") + 0.14, T.rot2 + 1.35));
const P2 = r2(P1 + Math.max(2.1, LEN.nar + 0.04));
// ---- parte 2 ----
// Q1 · martes 7:00, a todo color: "Firmame, jefe." / "Firma el que recibe." · Q1i el celular del Ruso: Sin entregar · Q1z el pallet va al camión
T.q1 = P2; T.u10b = r2(P2 + 0.1); T.r16 = r2(fin("u10b") + 0.22);
T.q1i = r2(fin("r16") + 0.06); T.q1z = r2(T.q1i + 1.3);
// Q2 · martes 10:52, la vereda · Q2c el celular: quién recibe, la firma · Q2f "Una foto.", el flash · Q2e Entregado
T.q2 = r2(T.q1z + 0.62); T.q2c = r2(T.q2 + 0.75); T.nom = r2(T.q2c + 0.12); T.nomF = r2(T.nom + 0.5); T.fir = r2(T.nomF + 0.18); T.firF = r2(T.fir + 0.6);
T.q2f = r2(T.firF + 0.14); T.u17 = r2(T.q2f - 0.26); T.flash = r2(fin("u17") + 0.02); T.q2e = r2(T.flash + 0.22); T.ok = r2(T.q2e + 0.16);
// Q3 · jueves 9:10, sin pallet: "Rubén, eso no me llegó." · Q3i busca, la ficha, la entrega · Q3r "¿Quién firma así?" / "Lucía. Dice abajo." · Q3f "Y el de atrás sos vos." · Q3h Héctor recibe la foto: "Salí bien."
T.q3 = r2(T.q2e + 1.15); T.h1b = r2(T.q3 + 0.06);
T.q3i = r2(fin("h1b") - 0.16); T.bus = r2(T.q3i + 0.05); T.busF = r2(T.bus + 0.28); T.ficha = r2(T.busF + 0.2); T.entr = r2(T.ficha + 0.45);
T.q3r = r2(T.entr + 1.25); T.r6b = r2(T.q3r - 0.42); T.n18 = r2(fin("r6b") + 0.08);
T.q3f = r2(fin("n18") + 0.06); T.r19 = r2(T.q3f + 0.1); T.zoom = r2(T.q3f + 0.3);
T.q3h = r2(fin("r19") + 0.1); T.llega = r2(T.q3h + 0.08); T.h20 = r2(T.q3h + 0.62);
// Q4 · el monitor: 6 → 0, Pagó
T.q4 = r2(fin("h20") + 0.32); T.cero = r2(T.q4 + 0.25); T.pago = r2(T.q4 + 0.8);
// Q5 · "Jefe, ¿me firmás las vacaciones?" / "Dame." · Q5i la birome baja y frena · Q5r "¿Treinta días?" · Q5n pausa 0,5 "¿Ahora leés?"
T.q5 = r2(T.q4 + 1.42); T.n7b = r2(T.q5 + 0.08); T.r8b = r2(fin("n7b") + 0.06); T.q5i = r2(T.r8b + 0.2); T.frena = r2(T.q5i + 0.3);
T.q5r = r2(T.q5i + 0.72); T.r21 = r2(T.q5r + 0.14); T.q5n = r2(fin("r21") + 0.1); T.n22 = r2(fin("r21") + 0.5);
// C · Rubén a cámara
T.c = r2(fin("n22") + 0.38); T.r23 = r2(T.c - 0.02);
T.palabra = r2(T.r23 + Math.max(0.3, palT("r23", /FIRMA/i, 0.36) - 0.02));
const DUR = Math.ceil((Math.ceil((T.r23 + LEN.r23 + 0.12) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 2.0));
console.log(`DUR ${DUR} · P1 ${P1} · P2 ${P2} · C ${T.c} · parte 2 + cierre ${r2(DUR - P2)} = ${Math.round((100 * (DUR - P2)) / DUR)} %`);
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
const NAVY = "#0b1220", CR = "#efeee5", G = "#5ce611", RED = "#e8897d";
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
    P .chip.etq { color: ${NAVY}; background: ${CR}; border-color: ${NAVY}; font-weight: 800; }
    P .chip.gris { color: #c9ccd2; border-color: #c9ccd2; background: #2a2f38; }`;


// P1 · el rubro: "TALLERES / MECÁNICOS" enorme arriba, entero desde el cuadro 0 (1,5 s)
{
  const id = "s00-rubro", ini = 0, dur = T.sube;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 285px; padding: 8px 4px 12px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 118px/1.03 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .tx + .tx { margin-top: 8px; line-height: 1.2; } P .tx + .tx em { top: 5px; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: 0 0 0; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 440px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>TALLERES</em></span></div><div class="tx"><span class="sel"><b></b><em>MECÁNICOS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.sube, T.p1w, "Lunes, 9:00.", "", 285],
  ["s01b-etiqueta", T.sube, T.p1w, "Correa de distribución", "etq", 412, 56],
  ["s02-chip", T.p2, T.p3, "Lunes, 14:00.", "", 285],
  ["s03-chip", T.p3, T.p4, "Lunes, 17:30.", "", 285],
  ["s05-chip", r2(P2 + 0.02), T.q1t, "Lunes, 9:00.", "verde", 285],
  ["s07-chip", T.q3, T.q4, "14:00.", "verde", 285, 84],
  ["s08-chip", T.q4, T.q4w, "17:30.", "verde", 285, 84],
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
// el cartel "Un presupuestador más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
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
    P .texto { position: absolute; left: 0; right: 0; top: 650px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 158px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.a { font-size: 200px; } P .linea.fuerte { font-size: 124px; margin: 18px 0 20px; letter-spacing: -0.03em; } P .linea.fuerte .l { color: ${NAVY}; -webkit-text-stroke: 18px ${CR}; text-shadow: none; }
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
          <circle class="bu" cx="1240" cy="1900" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1400" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1960" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="560" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Un"])}
        ${lin("a fuerte", ["presupuestador"])}
        ${lin("d", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        // "Un presupuestador" entra con el narrador, "más tarde…" cuando dice "más"
        const t0 = i < nA ? i * 0.028 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 7; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.14)});`,
  });
}
// C · "Comentá PRECIO" + "y te mando cómo funciona para tu taller", debajo de la cara de Óscar
{
  const id = "s10-palabra", ini = r2(T.o24 + 0.05), dur = Math.ceil((DUR - ini) * 100) / 100;   // entra sobre "Comentá"
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1022px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 4px; }
    P .sel b { position: absolute; inset: -14px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx" style="margin-top: 14px"><span class="sel"><b></b><em>PRECIO</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu taller</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 0.85 }, { scale: 1.08, duration: 0.16, ease: "back.out(2)", immediateRender: true }, ${r2(T.palabra - T.o24 - 0.05)});
      tl.to(q(".sel"), { scale: 1, duration: 0.14, ease: "sine.out" }, ${r2(T.palabra - T.o24 + 0.11)});`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 44px; right: 44px; top: 1462px; padding: 10px 12px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">El presupuesto detallado, en el momento</div><div class="b">scalerics.com</div></div>`,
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
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.4)]); };
const vibra = (t, d = 0.5, techo = -40) => s("sfx/vibra.wav", t, 0, { techo, dur: d, fin: 0.08 });
const noti = (t, techo = -38) => { vibra(t - 0.2, 0.45, techo - 2); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo, desde: 0.055 });
const tic = (t) => s("sfx/k-tick-1.wav", t, 0, { techo: -43 });   // (r2) era lo más alto del reel
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
// el ambiente del taller: la calle por el portón
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
// en los silencios queda solo un aire muy bajo
const aire = (a, b, techo = -56) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.1, fin: 0.1, techo, lp: 1300, sinHueco: true });
const lleno = (a, b, desde, techo = -40, o = {}) => s("bgm/pizzicato-lleno.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.06, fin: 0.04, techo, ...o });
// ---- parte 1 ----
// P1: música; el techo vacío casi en silencio
const trapo = (a, b) => { for (let t = a; t < b; t += 0.42) s("sfx/k-cloth_1.wav", t, 0, { techo: -45, dur: 0.3, fin: 0.1 }); };
calle(0, T.p1t, -50); calle(T.p1c, T.p3w, -50); lleno(0, T.p1t, 0, -40); trapo(0.1, 1.3);
voz("w1", T.w1, 0.5); tic(T.alza + 0.12, -38); voz("o2", T.o2, 0.5); whoosh(T.p1w - 0.04, -46); tic(T.alzaW + 0.1, -38); voz("w3", T.w3, 0.5);
aire(T.p1t, T.p1c, -62); whoosh(T.p1c - 0.05, -45); lleno(T.p1c, T.p3w, 1.6, -40); voz("o4", T.o4, 0.5); whoosh(T.p1m - 0.04, -46); voz("m5", T.m5, 0.5); whoosh(T.p1x - 0.04, -46); voz("w6", T.w6, 0.5);
// P2: la hoja, la boleta que cae, la bomba
whoosh(T.p2 - 0.04, -45); s("sfx/papel.wav", T.p2 + 0.02, 0, { techo: -39, dur: 0.4, fin: 0.15 }); s("sfx/k-book_place_1.wav", T.bol + 0.12, 12, { techo: -38, pico: -8, extra: 2 });
whoosh(T.p2m - 0.04, -46); s("sfx/k-metal-click.wav", T.p2m + 0.04, 0, { techo: -38 }); voz("m7", T.m7, 0.5); whoosh(T.p2o - 0.04, -47); tic(T.alza2 + 0.1, -38); voz("o8", T.o8, 0.5);
// P3: la música se corta en la pausa
whoosh(T.p3 - 0.04, -45); voz("o9", T.o9, 0.5); voz("w10", T.w10, 0.5); voz("o11", T.o11, 0.5); aire(T.p3w, T.p4, -62); voz("w12", T.w12, 0.5);
// P4: el billete, sin música; dos golpes de plata y el stinger al mirar a cámara
whoosh(T.p4 - 0.04, -46); aire(T.p4, P1, -51); s("sfx/k-book_place_1.wav", T.rot + 0.02, 12, { techo: -38, pico: -8, extra: 1 }); s("sfx/glitch-1.mp3", T.rot2, 0, { techo: -37, dur: 0.45, fin: 0.15 }); voz("o13", T.o13, 0.5); voz("m14", T.m14, 0.5); s("sfx/stinger.wav", T.sting, 0, { techo: -36, dur: 0.6, fin: 0.25 }); voz("o15", T.o15, 0.5);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -43 });
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.06 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, MAS + 0.02, MAS + 0.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
lleno(P2 + 0.1, T.o2b + 0.9, 0.8, -43, { fi: 0.3 }); calle(P2, T.q2, -51); calle(T.q3, T.alzaW5, -51);
voz("w1", T.w1b, 0.5); whoosh(T.q1t - 0.04, -46); toque(T.toca, -37); for (const k of ["f1", "f2", "f3", "f4"]) pop(T[k] + 0.02, -39); ding(T.tot + 0.04, -37);
whoosh(T.q1o - 0.04, -46); voz("o18", T.o18, 0.5); whoosh(T.q1w - 0.04, -46); tic(T.alzaB + 0.1, -38); voz("w3", T.w3b, 0.5); voz("o19", T.o19, 0.5); whoosh(T.gira, -41);
whoosh(T.q2 - 0.04, -46); noti(T.q2 + 0.06, -38); whoosh(T.abre - 0.06, -42); toque(T.apr, -37); ding(T.apr + 0.1, -38);
whoosh(T.q3 - 0.04, -46); s("sfx/k-metal-click.wav", T.q3 + 0.04, 0, { techo: -38 }); voz("m7", T.m7b, 0.5); whoosh(T.q3o - 0.04, -46); ding(T.fila + 0.02, -38); voz("o20", T.o20, 0.5);
whoosh(T.q4 - 0.04, -46); voz("o9", T.o9b, 0.5); voz("w21", T.w21, 0.5); voz("o15", T.o15b, 0.5); whoosh(T.q4w - 0.04, -46); s("sfx/k-cloth_1.wav", T.q4w - 0.02, 12, { techo: -38, dur: 0.35, fin: 0.12 }); pop(T.rot3 + 0.03, -39); ding(T.rot3 + 0.2, -38); voz("w17", T.w17, 0.5);
// Q5: los tres; la música se corta en la pausa
whoosh(T.q5 - 0.04, -46); voz("m22", T.m22, 0.5); tic(T.alza5 + 0.12, -38); voz("o2", T.o2b, 0.5); aire(T.alzaW5, T.c, -62); tic(T.alzaW5 + 0.12, -38); tic(T.alzaM5 + 0.12, -38); voz("m23", T.m23, 0.5);
// C · Óscar a cámara
lleno(T.c - 0.02, DUR, 8.0, -40, { fi: 0.1, fin: 0.6 });
whoosh(T.c - 0.08, -44); voz("o24", T.o24, 0.5); pop(T.palabra + 0.02, -40); pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (no en las pausas mudas)
for (const k of ["w1", "o2", "w3", "m5", "w6", "m7", "o8", "o9", "w10", "o11", "o13", "m14", "w1b", "o18", "w3b", "o19", "m7b", "o20", "o9b", "w21", "o15b", "w17", "m22", "o2b"]) pop(T[k] - 0.04, -45);
// duck de la cama mientras habla alguien (r1: 0,6 → 0,1: la música se oye bajo la voz y el corte de las pausas se nota)
const DUCK_VOZ = Number(process.env.DUCK_VOZ ?? 0.1);
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a < 0.4 ? -1 : a, b, DUCK_VOZ])]; }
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
const IRIS_C = "540px 900px";   // el iris abre sobre los dos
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
      <div id="precarga">Talleres</div><div id="precarga2">Lista</div>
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
