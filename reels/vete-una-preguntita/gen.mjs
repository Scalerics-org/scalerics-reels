// Genera todo vete-una-preguntita desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, P1 (termina la parte 1) y P2 (arranca la 2), envolventes de voces
//   - compositions/*.html: la capa plana (el rubro del cuadro 0, el cartel, "Comentá PREGUNTITA", la línea chica final);
//     las burbujas, chips y rótulos son 3D pegados a la cámara (assets/tres.js, que arma mk.sh desde partes/src/)
//   - index.html y assets/audio/mezcla.wav (música, ambiente, SFX y voces, techo por efecto)
// LIMPIO=1: sin capa plana ni burbujas (portada). MEDIR=1: stems. SINAUDIO=1: no rehace la mezcla. VER=cam:... fija la cámara.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, partes/procesar.sh). g1, i2 y w4 suenan dos veces: el mismo audio.
const VOCES = ["g1", "i2", "g3", "w4", "i5", "w6", "i7", "w8", "gr9", "b11", "gr12", "g13", "i14", "gr15", "w16", "i17", "b18", "i19"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// ---- parte 1 ----
// P1 Coco a un palmo de la cara de Inés; ella asoma; "¿Una?" · pausa · "Por ahora." · la hora corre
T.g1 = 0.1; T.asoma = r2(T.g1 + LEN.g1 - 0.12); T.i2 = r2(T.g1 + LEN.g1 + 0.16); T.g3 = r2(T.i2 + LEN.i2 + 0.4); T.hora = r2(T.g3 + LEN.g3 + 0.06);
// P2 el mismo encuadre: Walter y Simón
T.p2 = r2(T.hora + 0.6); T.w4 = r2(T.p2 + 0.14); T.sube = r2(T.w4 + LEN.w4 - 0.04); T.i5 = r2(T.sube + 0.42); T.w6 = r2(T.i5 + LEN.i5 + 0.14);
// P3 tres mensajes iguales
T.p3 = r2(T.w6 + LEN.w6 + 0.12); T.men = [0.1, 0.62, 1.14].map((d) => r2(T.p3 + d));
// P4 Walter solo; entra la cabeza de la vaca; pausa sin música; MUUU · P4i Inés · P4w Walter se da vuelta y aclara
T.p4 = r2(T.p3 + 1.98); T.w4b = r2(T.p4 + 0.16); T.ent = r2(T.w4b + LEN.w4 + 0.02); T.mu = r2(T.ent + 1.16); T.p4i = r2(T.mu + 0.95); T.i7 = r2(T.p4i + 0.4); T.p4w = r2(T.i7 + LEN.i7 + 0.06); T.w8 = r2(T.p4w + 0.46);
// P5 Graciela y el hocico; la plata
T.p5 = r2(T.w8 + LEN.w8 + 0.12); T.gr9 = r2(T.p5 + 0.14); T.ren = [0.04, 0.34, 0.68].map((d) => r2(T.gr9 + LEN.gr9 + d));
const P1 = r2(T.ren[0] + 2.28);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + LEN.nar + 0.3);
// ---- parte 2 ----
// Q1 el cuadro 0 otra vez, con Bruno y el celular · Q1g Graciela "¿Ya?"
T.g1b = r2(P2 + 0.22); T.b11 = r2(T.g1b + LEN.g1 + 0.06); T.pasa = r2(T.b11 + LEN.b11 - 0.1); T.q1g = r2(T.b11 + LEN.b11 + 0.42); T.gr12 = r2(T.q1g + 0.46);
// Q2 el celular de Gerardo: reserva y pago
T.q2 = r2(T.gr12 + LEN.gr12 + 0.18); T.toca = r2(T.q2 + 2.42); T.ok = r2(T.toca + 0.14);
// Q3 la videollamada, partida · Q3t la tablet con las tres · Q3b "Esa la quiero ver."
T.q3 = r2(T.toca + 1.3); T.i2b = r2(T.q3 + 0.4); T.g13 = r2(T.i2b + LEN.i2 + 0.32); T.q3t = r2(T.g13 + LEN.g13 + 0.06); T.q3b = r2(T.q3t + 1.6); T.i14 = r2(T.q3b + 0.14); T.pre = r2(T.i14 + 1.3);
// Q4 la tablet: cobrado
T.q4 = r2(T.i14 + LEN.i14 + 0.4); T.cob = r2(T.q4 + 0.16); T.ult = r2(T.q4 + 0.72);
// Q5 el jueves: el mismo encuadre de P4 · la vaca avanza, TOC, pausa · Q5b Bruno
T.q5 = r2(T.q4 + 2.04); T.gr15 = r2(T.q5 + 0.2); T.w16 = r2(T.gr15 + LEN.gr15 + 0.4); T.i17 = r2(T.w16 + LEN.w16 + 0.14); T.av = r2(T.i17 + LEN.i17 - 0.1); T.toc = r2(T.av + 0.42); T.q5b = r2(T.toc + 0.82); T.b18 = r2(T.q5b + 0.42); T.mu2 = r2(T.b18 + LEN.b18 - 0.02);
// C Inés a cámara, la vaca atrás
T.c = r2(T.mu2 + 0.62); T.i19 = r2(T.c + 0.08);
const DUR = Math.ceil((Math.ceil((T.i19 + LEN.i19 + 0.09) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 1.85);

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
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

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

// P1 · el rubro: "VETERINARIAS" enorme abajo, sobre el mostrador, donde después va la hora (navy sobre crema, en el recuadro verde), entero desde el cuadro 0; se va
// cuando Inés asoma
{
  const id = "s00-rubro", ini = 0, dur = 1.42;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 46px; right: 46px; top: 1400px; padding: 14px 0px 14px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 120px/1.06 "Lexend", sans-serif; letter-spacing: -0.075em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 32px 0 22px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>VETERINARIAS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      `,
  });
}

// el cartel "Un turno de diez minutos más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics". "más tarde…" entra cuando el narrador dice "más".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 1.88);   // "más" en la voz del narrador (desde P1 - 0,05)
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 190px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 110px; margin-top: 16px; }
    P .linea.c { font-size: 158px; margin-top: 20px; }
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
          <circle class="bu" cx="1270" cy="1560" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1620" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1400" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1960" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="560" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Un", "turno"])}
        ${lin("b", ["de", "diez", "minutos"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nAB ? 0.8 + (i - nA) * 0.03 : ${MAS} + (i - nAB) * 0.03;   // "más tarde…" cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.07, ease: "power2.in" }, ${r2(dur - 0.27)});`,
  });
}

// C · "Comentá PREGUNTITA" + "y te mando cómo funciona para tu veterinaria", debajo de la cara de Inés (en la recepción)
{
  const id = "s05-palabra", ini = r2(T.c + 0.04), dur = r2(DUR - ini + 0.1);   // (r3) arranca después del corte a Inés
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1060px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 74px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 104px/1.12 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 44px/1.18 "Lexend", sans-serif; color: ${NAVY}; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>PREGUNTITA</em></span></div><div class="c">y te mando cómo funciona<br>para tu veterinaria</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(0.3)});`,
  });
}
// la línea chica final (abajo de la tarjeta): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1444px; padding: 10px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 52px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Consultas cortas online,<br>con turno y pago</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 420, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}
// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico, libre (el techo es la meta medida) }]
// Techo por efecto: cada SFX (y la música) queda como mucho en TECHO LUFS (momentánea máxima del tramo que suena); las
// voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -31;
const DUCK = 0.08;   // (r2) cuánto baja la música debajo de cada voz
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(Math.max(0, t)), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.45), r2(t + LEN[f] + 0.45)]); };
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const tela = (t, techo = -42) => s("sfx/k-cloth_1.wav", t, 0, { techo, dur: 0.3, fin: 0.12 });
const ding = (t, techo = -35) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -33) => s("sfx/click-soft.mp3", t - 0.05, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t - 0.06, 0, { techo });
const vibra = (t, techo = -36, dur = 0.5) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.1 });
const noti = (t, techo = -37) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.45, fin: 0.15 });
const campanita = (t, techo = -35) => s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 });
const ambiente = (a, b, techo = -52) => s("sfx/zumbido-lazo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.05, fin: 0.08, techo, lp: 900 });
const TELF = { hp: 320, lp: 3400 };   // la voz por teléfono / altavoz
const golpe = (t, techo = -33) => s("sfx/madera-golpe.wav", t, 0, { techo, dur: 0.25, fin: 0.1 });
const paso = (t, k = 0, techo = -40, vel = 1) => s(`sfx/paso-${k % 4}.wav`, t, 0, { techo, vel });
const piz = (a, b, desde = 1.0, o = {}) => s("bgm/pizzicato.wav", a, 0, { loop: true, desde, dur: r2(b - a), fi: 0.05, fin: 0.03, techo: -30, ...o });
// ---- parte 1 ---- (la música se corta seca cuando entra la vaca y vuelve con Graciela)
piz(0, T.ent, 0, { fi: 0 });
piz(T.p5, P1, 1.0);
ambiente(0, P1);
pop(0.04, -38); tela(0.08, -39); voz("g1", T.g1); tela(T.asoma, -38); voz("i2", T.i2); voz("g3", T.g3); [0, 0.15, 0.3].forEach((d, i) => tic(T.hora + d, -36, 0));
whoosh(T.p2); golpe(T.p2 + 0.06, -36); voz("w4", T.w4); s("sfx/bsb-olfateo.wav", T.sube + 0.02, 0, { techo: -37, dur: 0.38, fin: 0.1 }); voz("i5", T.i5); voz("w6", T.w6);
whoosh(T.p3); T.men.forEach((a) => { vibra(a, -35.5, 0.34); pop(a + 0.02, -40); });
whoosh(T.p4); voz("w4", T.w4b); [0.0, 0.3, 0.62].forEach((d, i) => paso(T.ent - 0.16 + d, i, -35, 0.7)); s("sfx/fs-mugido.wav", T.mu, 6, { techo: -17.5, libre: true, pico: -2, dur: 1.22, fin: 0.22 }); voz("i7", T.i7); tela(T.p4w + 0.08, -38); voz("w8", T.w8);
s("sfx/bsb-olfateo.wav", T.p5 + 0.02, 0, { techo: -36, dur: 0.4, fin: 0.1 }); voz("gr9", T.gr9); T.ren.forEach((a, i) => { pop(a, i === 2 ? -38 : -41); s("sfx/k-tick-2.wav", a, 0, { techo: i === 2 ? -33 : -39, hp: 600 }); }); s("sfx/stinger.wav", P1 - 0.86, 0, { techo: -32.5, pico: -7, desde: 1.35, dur: 0.95, fin: 0.3 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -44 });
s("voice/narrador.wav", P1 + 0.05, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.05 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.3, fin: 0.3, techo: -38, sinDuck: true });
for (const d of [0.02, 0.8, 1.88]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ---- (la música: hasta el TOC y vuelve con el cierre)
piz(P2, T.toc, 1.0, { fi: 0.4 });
piz(T.c, DUR, 1.0, { fin: 0.35 });
ambiente(P2, DUR);
tela(P2 + 0.2, -40); voz("g1", T.g1b); voz("b11", T.b11); tela(T.pasa, -38); whoosh(T.q1g); s("sfx/papel.wav", T.q1g + 0.06, 0, { techo: -36, dur: 0.35, fin: 0.12 }); voz("gr12", T.gr12);
whoosh(T.q2); pop(T.q2 + 0.05, -41); toque(T.toca, -34); ding(T.ok + 0.02, -36); pop(T.ok, -40);
s("sfx/notification.mp3", T.q3 + 0.02, 0, { techo: -35, dur: 0.45, fin: 0.15 }); voz("i2", T.i2b); voz("g13", T.g13); whoosh(T.q3t); [0.22, 0.5].forEach((d) => ding(T.q3t + d, -37)); s("sfx/k-tick-4.wav", T.q3t + 0.82, 0, { techo: -36, hp: 500 }); whoosh(T.q3b); voz("i14", T.i14); pop(T.pre, -40); ding(T.i14 + LEN.i14 + 0.04, -36);
whoosh(T.q4); ding(T.cob, -33); pop(T.cob, -39); tic(T.ult, -36, 1);
whoosh(T.q5); voz("gr15", T.gr15); tela(T.w16 - 0.2, -38); voz("w16", T.w16); s("voice/i17.wav", T.i17, -3, { voz: true, fin: 0.04, lp: 2600 }); VOZ.push([r2(T.i17 - 0.45), r2(T.i17 + LEN.i17 + 0.45)]);
paso(T.av + 0.06, 0, -34, 0.7); paso(T.av + 0.28, 1, -34, 0.7); s("sfx/madera-golpe.wav", T.toc, 12, { techo: -28, libre: true, pico: -6, vel: 0.8, dur: 0.4, fin: 0.12 }); s("sfx/campanita.wav", T.toc + 0.03, 0, { techo: -33, dur: 1.1, fin: 0.5 });
voz("b18", T.b18); s("sfx/fs-mugido-corto.wav", T.mu2, 6, { techo: -18.5, libre: true, pico: -3, dur: 0.6, fin: 0.16 });
voz("i19", T.i19); pop(T.c + 0.1, -40); pop(T.cierre + 0.05, -42);
// la cama +4 dB (nunca por encima del techo)
for (const x of S) { const [f, , , o] = x; if (o.voz || o.libre) continue; if (f.startsWith("bgm/")) { o.techo = o.sinDuck ? -36 : TECHO - 1.4; o.comp = true; o.libre = true; o.pico = -8; } }
// la música: duck debajo de cada voz para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0] === "bgm/pizzicato.wav" && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, DUCK])]; }   // (r1) la música se agacha menos (antes 0,5): se oye más

// SFX: el archivo que no existe en assets falla acá, no en el render
for (const x of S) if (!fs.existsSync(`assets/${x[0]}`)) throw new Error(`falta assets/${x[0]}`);

for (const x of S) { const o = x[3]; if (o.fin && !o.dur) o.dur = r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 assets/${x[0]}`).toString()) / (o.vel ?? 1) - (o.desde ?? 0)); }
const filtroVel = (o) => (o.vel && o.vel !== 1 ? `asetrate=${Math.round(48000 * o.vel)},aresample=48000,` : "");
const lufs = {};
function lufsTramo(f, o) {
  const k = `${f}@${o.desde ?? 0}@${o.dur ?? "todo"}@${o.lp ?? 0}@${o.hp ?? 0}@${o.vel ?? 1}`;
  if (lufs[k] === undefined) {
    const corte = o.desde || o.dur ? `atrim=start=${o.desde ?? 0}${o.dur ? `:duration=${o.dur}` : ""},` : "";
    const lp = (o.lp ? `lowpass=f=${o.lp},` : "") + (o.hp ? `highpass=f=${o.hp},` : "") + (o.comp ? COMP + "," : "");
    const txt = execSync(`ffmpeg -hide_banner -nostats ${o.loop ? "-stream_loop 2 " : ""}-i assets/${f} -af "aresample=48000,${filtroVel(o)}${corte}${lp}aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128=peak=true" -f null - 2>&1`).toString();
    const ms = [...txt.matchAll(/M:\s*(-?[\d.]+)/g)].map((m) => Number(m[1])).filter((v) => v > -69);
    const pk = [...txt.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].at(-1);
    lufs[k] = { M: ms.length ? Math.max(...ms) : -30, pk: pk ? Number(pk[1]) : -20 };
  }
  return lufs[k];
}
const COMP = "acompressor=threshold=-44dB:ratio=10:attack=5:release=140:makeup=10";   // (r1) el pizzicato parejo: más presente sin pasar el techo
const PICO = Number(process.env.PICO ?? -19);
// el bus suma +6 dB antes del limitador: el techo se cumple DESPUÉS del bus (por eso -6)
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.libre ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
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
    if (o.comp) c += `,${COMP}`;
    if (o.fin && o.dur) c += `,afade=t=out:st=${r2(o.dur - o.fin)}:d=${o.fin}`;
    if (o.fi) c += `,afade=t=in:st=0:d=${o.fi}`;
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
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,alimiter=limit=0.8:attack=2:release=60:level=false", "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla-lim.wav"]);
  fs.renameSync("assets/audio/mezcla-lim.wav", "assets/audio/mezcla-cruda.wav");
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  const OBJ = Number(process.env.OBJ ?? -14);
  const txt = execSync(`ffmpeg -hide_banner -i assets/audio/mezcla-cruda.wav -af ebur128 -f null - 2>&1`).toString();
  const I = Number([...txt.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", `volume=${r2(OBJ - I)}dB,atrim=duration=${DUR}`, "-ar", "48000", "assets/audio/mezcla.wav"]);
  if (process.env.MEDIR) fs.writeFileSync("assets/audio/ganancia.txt", String(r2(OBJ - I)));
}

// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 10 + i, 1)).join("\n"); // el cartel va siempre
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.26);
const IRIS_C = "540px 1000px";   // el iris se abre en el centro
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
      <div id="precarga">Inés</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.26, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 + 0.01)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
