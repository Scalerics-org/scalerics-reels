// Genera todo estetica-lo-de-siempre desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (CENTROS DE ESTÉTICA y los chips de hora, el cartel "Un sistema más
//     tarde…", la tarjeta "Comentá FICHA" y la línea chica final); las burbujas, los rótulos y los insertos son 3D pegados
//     a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Formato completo (como estetica-gift-card): parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo del canvas) y la parte 2
// (P2 a DUR, la solución funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: cámara fija (portada).
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/voces.md y partes/procesar.sh): c1 "Lore, haceme lo de siempre." (P1 y Q1) · l2 "¿Qué es
// lo de siempre?" · c3 "Lo que me hace Vale." · l4 "Lo de siempre, entonces." · c5 "Lore, ¿esto era lo de siempre?" · l6
// "Gracias, Vale." (seco) · g7 "Lorena, lo de siempre." (P5 y Q4) · l8 "¿Vale cuándo vuelve?" · nar "Un sistema más tarde."
// · l10 "El de veinte. Cuatro minutos." · l11 "Gracias, Vale." (sincero) · c12 "Divina. Reservame para el mes que viene." ·
// l13 "Sin vapor. ¿Y los nietos?" · g14 "¡Ay! Te cuento." · l15 "Comentá FICHA y te mando…"
const VOCES = ["c1", "l2", "c3", "l4", "c5", "l6", "g7", "l8", "l10", "l11", "c12", "l13", "g14", "l15"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// ---- parte 1 ----
// P1 · cuadro 0: el gabinete, jueves 18:00. Carolina en la camilla: "Lore, haceme lo de siempre." · "¿Qué es lo de
// siempre?" · "Lo que me hace Vale."
T.c1 = 0.15; T.l2 = r2(T.c1 + LEN.c1 + 0.06); T.c3 = r2(T.l2 + LEN.l2 + 0.06);
// P2 · la playa: Vale en la reposera con el celular (chip "Vale: de licencia.") · P2c inserto del celular de Lorena: escribe
// "Vale, ¿qué le ponés a Caro?" → enviar → Vale: "Lo de siempre." → el rótulo rojo
T.p2 = r2(T.c3 + LEN.c3 + 0.1); T.p2c = r2(T.p2 + 0.55); /* (r2) menos aire en la playa */
T.tipea = [r2(T.p2c + 0.05), r2(T.p2c + 0.62)]; T.envia = r2(T.p2c + 0.68); T.resp = r2(T.p2c + 1.12); T.rotQue = r2(T.p2c + 1.5);
// P3 · el gabinete, plano de dos con el carrito: Lorena mira los tres goteros, toma el de 30 % · "Lo de siempre, entonces."
T.p3 = r2(T.p2c + 2.2); T.l4 = r2(T.p3 + 0.2); T.mira = T.p3; T.toma = r2(T.p3 + 0.75); T.rot30 = r2(T.l4 + LEN.l4 - 0.3);   // (r1) primero mira la cara de Carolina, después toma su gotero
// P4 · sábado 11:00, la recepción: Lorena detrás del mostrador con el celular (vibra) · P4i inserto: la foto de Carolina
// colorada + la nota de voz "Lore, ¿esto era lo de siempre?" · el aviso tardío de Vale · P4r primer plano de Lorena: pausa,
// "Gracias, Vale." · el rótulo de la plata (de a una línea)
T.p4 = r2(T.rot30 + 0.6); T.vibraF = r2(T.p4 + 0.08);
T.p4i = r2(T.p4); /* (r3) sin el plano de 0,3 s: directo al chat */ T.foto = r2(T.p4i); T.c5 = r2(T.p4i + 0.2);
T.chatV = r2(T.c5 + LEN.c5 + 0.15);
T.p4r = r2(T.chatV + 0.95); T.l6 = r2(T.p4r + 0.45);
T.rp1 = r2(T.l6 + LEN.l6 + 0.1); T.rp2 = r2(T.rp1 + 0.5);
// P5 · el remate del remate: Graciela en el mostrador: "Lorena, lo de siempre." · Lorena congelada · pausa · "¿Vale
// cuándo vuelve?"
T.p5 = r2(T.rp2 + 0.65); T.g7 = r2(T.p5 + 0.12); T.l8 = r2(T.g7 + LEN.g7 + 0.72);   // (r1) pausa más larga antes del remate
const P1 = r2(T.l8 + LEN.l8 + 0.5);   // (r1) aire antes del cartel    // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.02));
// ---- parte 2 ----
// Q1 · el MISMO encuadre del cuadro 0, ahora con la tablet en el carrito: el MISMO "Lore, haceme lo de siempre." · Lorena
// toca la tablet · Q1b inserto de la ficha (la alerta roja primero, las sesiones) · "El de veinte. Cuatro minutos." · Q1c
// el gabinete: toma el de 20 % · "Gracias, Vale." (sincero)
T.q1 = P2; T.c1b = r2(P2 + 0.2); T.toca = r2(T.c1b + LEN.c1 - 0.2);
T.q1b = r2(T.c1b + LEN.c1 + 0.08); T.alerta = r2(T.q1b + 0.0); T.sesiones = [0, 1, 2].map((i) => r2(T.q1b + i * 0.1)); T.l10 = r2(T.q1b + 0.5);
T.q1c = r2(T.l10 + LEN.l10 + 0.18); T.toma20 = r2(T.q1c + 0.12); T.l11 = r2(T.q1c + 0.3);
// Q2 · la MISMA playa: Vale dormida, el celular boca abajo en la arena · el rótulo
T.q2 = r2(T.l11 + LEN.l11 + 0.25); T.rotCual = r2(T.q2 + 0.25);
// Q3 · inserto de la tablet: la sesión de hoy se escribe sola → "Guardar" → ✓ · Q3c el celular del sábado: la selfie
// pareja + "Divina. Reservame para el mes que viene." → "Reservado ✓"
T.q3 = r2(T.q2 + 1.95); T.escribe = [r2(T.q3 + 0.08), r2(T.q3 + 0.6)]; T.guarda = r2(T.q3 + 0.72); T.guardado = r2(T.guarda + 0.15);
T.q3c = r2(T.guardado + 0.32); T.foto2 = r2(T.q3c); T.c12 = r2(T.q3c + 0.15); T.zoomSelfie = r2(T.q3c + 1.1); T.reserva = r2(T.c12 + LEN.c12 + 0.55);   // (r1) push-in a la selfie a mitad de la nota
// Q4 · jueves siguiente 9:00, el MISMO plano de P5: "Lorena, lo de siempre." (el mismo audio) · Q4i inserto: el panel del
// día con la ficha de Graciela · "Sin vapor. ¿Y los nietos?" · Q4b el plano de dos: "¡Ay! Te cuento."
T.q4 = r2(T.reserva + 0.65); T.g7b = r2(T.q4 + 0.1);
T.q4i = r2(T.g7b + LEN.g7 + 0.02); T.filas = [0, 1, 2, 3].map((i) => r2(T.q4i + i * 0.08)); T.l13 = r2(T.q4i + 0.25); T.rotTurno = r2(T.q4i + 0.4);
T.q4b = r2(T.l13 + LEN.l13 + 0.1); T.g14 = r2(T.q4b + 0.08);
// C · Lorena a cámara en la recepción: "Comentá FICHA…" · la tarjeta desde el corte · la línea chica el último tramo
T.l15 = r2(T.g14 + LEN.g14 + 0.22); T.c = r2(T.l15 - 0.02); T.palabra = r2(T.l15 + 0.45);   // (r2) "Comentá" arranca con el corte al cierre (no sobre el plano de Graciela); la tarjeta ~3,2 s
const DUR = Math.ceil((Math.ceil((T.l15 + LEN.l15 + 0.45) * 30) / 30) * 1e4) / 1e4;   // múltiplo de un cuadro
T.cierre = r2(T.c + 0.12);   // (r3) la línea chica entra con la tarjeta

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
const CHIP = `
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); white-space: nowrap; }`;

// P1 · el rubro: "CENTROS DE ESTÉTICA" enorme arriba (navy sobre crema, ESTÉTICA en el recuadro verde) y el chip
// "Jueves, 18:00." debajo, enteros desde el cuadro 0; se van con el corte a la playa
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 40px; right: 40px; top: 70px; padding: 20px 10px 30px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 118px/1.06 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 418px; }`,
    html: `      <div class="caja"><div class="tx">CENTROS DE</div><div class="tx"><span class="sel"><b></b><em>ESTÉTICA</em></span></div></div>
      <div class="chip">Jueves, 18:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.p2, T.rotQue, "Vale: de licencia."],
  ["s02-chip", T.p4, T.p4r, "Sábado, 11:00."],
  ["s11-chip", P2, T.q1b, "Jueves, 18:00."],
  ["s12-chip", T.q2, T.q3, "Vale: de licencia."],
  ["s13-chip", T.q3c, T.reserva, "Sábado, 11:00."],
  ["s14-chip", T.q4, T.q4i, "Jueves siguiente, 9:00."],
];
for (const [id, ini0, fin, txt] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 70px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.92, transformOrigin: "0% 0%" }, { scale: 1, duration: 0.1, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Un sistema más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No dice
// "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 700px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 148px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 136px; margin-top: 18px; }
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
          <circle class="bu" cx="330" cy="1500" r="34" fill="none" stroke="${CR}" stroke-width="10"/>
          <circle class="bu" cx="1160" cy="1560" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="420" cy="1620" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1150" cy="1640" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1960" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="560" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Un", "sistema"])}
        ${lin("b", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      letras.forEach((l, i) => {
        const t0 = 0.0 + i * 0.018;   // (r1) las letras entran casi juntas (no queda una "U" sola)
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.4)});   // (r2) sale antes de que arranque el iris`,
  });
}

// C · la tarjeta de cierre abajo de la cara de Lorena: "Comentá" / FICHA (recuadro verde) / "y te mando cómo funciona
// para tu centro"; desde el primer cuadro de C, con un pop en la palabra
{
  const id = "s05-palabra", ini = T.c, dur = r2(DUR - ini + 0.05);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 100px; right: 100px; top: 1050px; padding: 14px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 100%; }
    P .a { font: 800 88px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.08 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 26px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 14px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 18px; font: 700 54px/1.18 "Lexend", sans-serif; color: ${NAVY}; letter-spacing: -0.01em; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>FICHA</em></span></div><div class="c">y te mando cómo funciona<br>para tu centro</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 80 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.08, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(Math.max(0.05, T.palabra - ini))});`,
  });
}
// la línea chica final (abajo de la tarjeta, nunca sobre la cara): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.05);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 1660px; padding: 14px 22px 18px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 40px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; white-space: nowrap; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">La ficha de cada clienta, sesión por sesión</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(1.4)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: true }, 0.25);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto: cada SFX (y la música) queda como mucho en TECHO LUFS (sonoridad momentánea máxima del tramo que
// suena); las voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -33;   // con la ganancia final (~+1,7) cada efecto queda en ~-31/-32 LUFS momentánea
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.6), r2(t + LEN[f] + 0.95)]); };
const vibra = (t, techo = -38, o = {}) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.4, fin: 0.1, ...o });
const noti = (t, techo = -38) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.35, fin: 0.12 });
const ding = (t, techo = -38) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -36) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const tela = (t, techo = -40, k = 1) => s(`sfx/k-cloth_${k}.wav`, t, 0, { techo, dur: 0.35, fin: 0.1 });
const tecla = (t, techo = -44) => s("sfx/key-press.mp3", t, 0, { techo, dur: 0.12, fin: 0.04 });
const papel = (t, techo = -36, o = {}) => s("sfx/papel.wav", t, 0, { techo, dur: 0.4, fin: 0.12, ...o });
const birome = (t, d, techo = -40) => s("sfx/birome.wav", t, 0, { techo, dur: d, fin: 0.08 });
const copa = (t, techo = -36) => s("sfx/copas.wav", t, 0, { techo, dur: 0.45, fin: 0.15 });   // el vidrio del gotero
const olas = (t, d, techo = -33) => s("sfx/bsb-olas.wav", t, 0, { techo, desde: 1.0, dur: d, fi: 0.08, fin: 0.12 });
// ---- parte 1 ----
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.chatV + 0.3), fin: 0.3, techo: -26.5 });   // se corta en el aviso de Vale: la pausa antes de "Gracias, Vale." en silencio
s("bgm/pizzicato.wav", T.p5, 0, { loop: true, desde: 2.0, dur: r2(P1 - T.p5 + 0.02), fi: 0.05, fin: 0.06, techo: -27 });
// (r1) tono de sala muy bajo: el gabinete (P1) y la pausa antes de "Gracias, Vale." (sin silencio digital)
s("sfx/zumbido-largo.wav", 0, 0, { techo: -47, dur: r2(T.p2 + 0.1), fi: 0.05, fin: 0.3 });
s("sfx/zumbido-largo.wav", r2(T.chatV + 0.1), 0, { techo: -50, desde: 5, dur: r2(T.p5 - T.chatV), fi: 0.3, fin: 0.2 });
// P1 · "Lore, haceme lo de siempre."  · "¿Qué es lo de siempre?" · "Lo que me hace Vale."
voz("c1", T.c1, -1);
voz("l2", T.l2, -1);
voz("c3", T.c3, -1);
// P2 · la playa (whoosh, olas, gaviota) · el inserto del chat (whoosh, teclas, enviar, la respuesta, el rótulo)
whoosh(T.p2 - 0.04, -34); tic(T.p2 + 0.03, -38, 1);
olas(T.p2, r2(T.p2c - T.p2 + 0.1), -32); s("sfx/gaviota.wav", T.p2 + 0.15, 0, { techo: -36, dur: 0.6, fin: 0.15 });
whoosh(T.p2c - 0.04, -36);
for (let k = 0; k < 6; k++) tecla(T.tipea[0] + k * ((T.tipea[1] - T.tipea[0]) / 6), -34);
s("sfx/whoosh-short.mp3", T.envia, 0, { techo: -37, vel: 1.3 });
noti(T.resp, -33); pop(T.rotQue + 0.02, -33);
// P3 · el gabinete (whoosh), Lorena toma el gotero (tela + vidrio), "Lo de siempre, entonces.", el rótulo
whoosh(T.p3 - 0.04, -37); tela(T.toma - 0.05, -39, 1); copa(T.toma + 0.22, -35);
voz("l4", T.l4, -1);
pop(T.rot30 + 0.02, -34);
// P4 · sábado (whoosh, chip), vibra; el inserto (whoosh, la foto llega), la nota de voz, el aviso de Vale (vibra + pop);
// silencio; primer plano (tic); "Gracias, Vale."; el rótulo de la plata (pop por línea)
s("sfx/whoosh.mp3", T.p4 - 0.04, 0, { techo: -36 }); tic(T.p4 + 0.04, -38, 0);
vibra(T.vibraF, -33);
noti(T.foto + 0.06, -35);   // (r3) sin whoosh: el corte al chat es directo
voz("c5", T.c5, -1, { tel: true });
vibra(T.chatV - 0.02, -32); pop(T.chatV + 0.02, -33);
tic(T.p4r - 0.02, -40, 2);
voz("l6", T.l6, -1);
pop(T.rp1 + 0.02, -32); pop(T.rp2 + 0.02, -32.5);
// P5 · la campanita de la puerta, "Lorena, lo de siempre.", "¿Vale cuándo vuelve?"
s("sfx/campanita.wav", T.p5 - 0.02, 0, { techo: -35, dur: 0.9, fin: 0.3 });
voz("g7", T.g7, -1);
voz("l8", T.l8, -1);
// ---- cartel ----
s("sfx/stinger.wav", P1 - 0.02, 0, { techo: -33, dur: 0.65, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.04 + LEN.nar + 0.4)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -28, sinDuck: true });
for (const d of [0.12, 0.4, 0.9, 1.4]) pop(P1 + d + 0.02, -38);
s("sfx/whoosh.mp3", P2 - 0.33, 0, { techo: -38 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.3, fin: 0.5, techo: -25.5 });
// Q1 · el MISMO "Lore, haceme lo de siempre.", el toque en la tablet, el inserto (whoosh, la alerta con pop, las sesiones
// con tics), "El de veinte. Cuatro minutos.", el gabinete (whoosh, vidrio), "Gracias, Vale."
voz("c1", T.c1b, -1);
toque(T.toca, -34);
whoosh(T.q1b - 0.04, -35); pop(T.alerta + 0.02, -36); T.sesiones.forEach((f, i) => tic(f + 0.02, -40, i));
voz("l10", T.l10, -1);
whoosh(T.q1c - 0.04, -38); copa(T.toma20 + 0.15, -35);
voz("l11", T.l11, -1);
// Q2 · la playa: olas, gaviota, un ronquido suave, el rótulo
whoosh(T.q2 - 0.04, -36); tic(T.q2 + 0.03, -38, 1);
olas(T.q2, r2(T.q3 - T.q2 + 0.05), -34.5); s("sfx/gaviota.wav", T.q2 + 0.8, 0, { techo: -39, dur: 0.6, fin: 0.15 });
s("sfx/bsb-ronquido.wav", T.q2 + 0.1, 0, { techo: -39, dur: 1.0, fin: 0.2, vel: 1.22, lp: 2500 });   // (r2) más agudo, filtrado y bajo: respiración de dormida pop(T.rotCual + 0.02, -35);
// Q3 · la tablet: la sesión se escribe (teclas), "Guardar" (toque) → ✓ (ding); el celular (whoosh, vibra, la foto), "Divina…",
// "Reservado ✓" (ding)
whoosh(T.q3 - 0.04, -35);
pop(T.escribe[0] + 0.02, -35);   // (r1) la sesión de hoy entra entera
toque(T.guarda, -33); ding(T.guardado, -31);
whoosh(T.q3c - 0.04, -36); tic(T.q3c + 0.03, -39, 0); noti(T.foto2 + 0.02, -35);
voz("c12", T.c12, -1, { tel: true });
s("sfx/whoosh-short.mp3", T.zoomSelfie - 0.05, 0, { techo: -42, vel: 0.8 });
ding(T.reserva, -31);
// Q4 · la campanita, el MISMO "Lorena, lo de siempre.", el panel (whoosh, tics por fila), "Sin vapor. ¿Y los nietos?",
// el plano de dos (whoosh), "¡Ay! Te cuento."
s("sfx/campanita.wav", T.q4 - 0.02, 0, { techo: -35, dur: 0.9, fin: 0.3 });
voz("g7", T.g7b, -1);
whoosh(T.q4i - 0.04, -35); T.filas.forEach((f, i) => tic(f + 0.02, -40, i)); pop(T.rotTurno + 0.02, -36.5);
voz("l13", T.l13, -1);
whoosh(T.q4b - 0.04, -39);
voz("g14", T.g14, -1);
// C · Lorena a cámara: whoosh, el pop de FICHA y de la línea chica
s("sfx/whoosh-short.mp3", T.c - 0.05, 0, { techo: -34 });
voz("l15", T.l15, -1);
pop(T.palabra + 0.02, -31);
pop(T.cierre + 0.05, -32);
for (const x of S) { const [f, , , o] = x; if (f.startsWith("bgm/")) o.musica = true; }
// la música: duck debajo de cada voz (~0,35) para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.35])]; }
// (r3) la cama casi muda en la cola de "Divina. Reservame…" (la ventana de 400 ms agarraba la cola de la voz con la música)
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck && T.c12 > x[1] && T.c12 < x[1] + x[3].dur) x[3].duck.push([r2(T.c12 + LEN.c12 - 0.5), r2(T.c12 + LEN.c12 + 1.0), 0.75]);
// la música baja alrededor de cada toque y ding que vende (que se oigan)
const VENDE = [T.resp, T.alerta, T.guardado, T.reserva, T.tipea[0], T.tipea[0] + 0.4];
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) x[3].duck = [...x[3].duck, ...VENDE.filter((v) => v > x[1] && v < x[1] + x[3].dur).map((v) => [r2(v - 0.35), r2(v + 0.7), 0.65])];

for (const x of S) if (JSON.stringify(x).includes("null") || Number.isNaN(x[1])) console.error("NaN:", JSON.stringify(x));
// SFX: el archivo que no existe en assets falla acá, no en el render
for (const x of S) if (!fs.existsSync(`assets/${x[0]}`)) throw new Error(`falta assets/${x[0]}`);
for (const x of S) { if (x[1] < 0) throw new Error(`tiempo negativo: ${x[0]} ${x[1]}`); if (Object.is(x[1], -0)) x[1] = 0; }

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
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.musica ? o.techo : Math.min(o.techo ?? TECHO, TECHO) - 2.5) - 6 - L.M, (o.musica ? -6 : (o.pico ?? PICO)) - L.pk)); };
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
    if (o.tel) c += ",highpass=f=220,lowpass=f=6500";   // la nota de voz: un poco de teléfono, que se entienda
    if (o.eq) c += ",equalizer=f=3200:t=q:w=1.2:g=5,equalizer=f=250:t=q:w=1:g=-3";
    if (o.voz) c += ",acompressor=threshold=-28dB:ratio=5:attack=3:release=100:makeup=4,alimiter=limit=0.34:attack=1.5:release=40:level=false";
    c += `,volume=${ganancia(x)}dB`;
    // los ducks que se pisan: manda el mayor
    const dk = (o.duck || []).filter((d) => d[2]).map(([a0, b0, k]) => `${k}*clip((t-${r2(a0 - ini)})/0.4,0,1)*clip((${r2(b0 - ini)}-t)/0.4,0,1)`);
    if (dk.length) c += `,volume='1-${dk.reduce((acc, e) => `max(${acc},${e})`)}':eval=frame`;
    c += `,adelay=${Math.round(ini * 1000)}|${Math.round(ini * 1000)},apad=whole_dur=${dur}[a${i}]`;
    filtros.push(c);
  });
  filtros.push(`${lista.map((_, i) => `[a${i}]`).join("")}amix=inputs=${lista.length}:normalize=0:dropout_transition=0,atrim=duration=${dur}[m]`);
  args.push("-filter_complex", filtros.join(";"), "-map", "[m]", "-ar", "48000", "-c:a", "pcm_f32le", salida);
  execFileSync("ffmpeg", args, { maxBuffer: 1e8 });
}
if (!process.env.SINAUDIO) {
  fs.mkdirSync("assets/audio", { recursive: true });
  mezcla(S, "assets/audio/mezcla-cruda.wav", DUR);
  // el bus: +6 dB y compresor suave; después la ganancia a -14 LUFS y RECIÉN AHÍ el limitador (techo ≈ -3,4 dBFS)
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,acompressor=threshold=-18dB:ratio=1.5:attack=30:release=400:makeup=1", "-ar", "48000", "-c:a", "pcm_f32le", "assets/audio/mezcla-bus.wav"]);
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
    mezcla(S.filter((x) => x[3].musica), "assets/audio/stem-musica.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz && !x[3].musica), "assets/audio/stem-sfx.wav", DUR);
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
const IRIS_C = "520px 700px";   // (r1) desde la cara de Lorena (antes: su chaqueta navy)   // el iris se abre desde la camilla (Q1 = el cuadro 0)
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
      <div id="precarga">Lorena</div><div id="precarga2">Vale</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde la camilla
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.22, ease: "power2.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 + 0.01)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} · parte 2 ${r2(DUR - P2)} s (${Math.round(((DUR - P2) / DUR) * 100)} %)`);
console.log(JSON.stringify(T));
