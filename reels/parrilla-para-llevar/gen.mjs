// Genera todo parrilla-para-llevar desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (PARRILLAS del cuadro 0, los chips de día y hora, el cartel "Unos
//     pedidos online más tarde…", la tarjeta "Comentá LLEVAR" y la línea chica final); las burbujas de diálogo, los
//     rótulos y los insertos de las pantallas son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Forma de reels/parrilla-fin-de-ano. Parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo del canvas) y la parte 2 (P2 a
// DUR, la solución funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla. VER="cam:px,py,pz,mx,my,mz,fov": fija la cámara (depuración). VER=portada: la cámara
// de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): Fabián (Achird) f01a "¿A nombre de quién?" · f01b "Martínez." · f03
// "¿También Martínez?" · f06 "¿Martínez?" · f11 "Tres Martínez." · f13 "Nombre, hora y pagado." · f16 "Carlos Pérez, la
// una." · Raúl (Iapetus) r04 "Preguntale el segundo apellido." · r05 "Descolgalo." · r09 "Se lo llevó Pérez." · r12
// "¿Segundo apellido?" · r14 "Una menos cuarto: cuatro de asado." · r19 "Mirá el celular." · r20 "Comentá LLEVAR…" ·
// Pérez (Enceladus) p07 "Yo soy Pérez. Pero ya me da igual." · p15 "Pérez." · p17 "¿La mía, mía?" · Ana (Aoede, por
// teléfono) a08a "¡Por fin!" · a08b "Soy Martínez. ¿Y mi pedido?" (P4 y Q6) · nar (Rasalgethi) "Unos pedidos online más
// tarde."
const VOCES = ["f01a", "f01b", "f03", "r04", "r05", "f06", "p07", "a08a", "a08b", "r09", "f11", "r12", "f13", "r14", "p15", "f16", "p17", "r19", "r20"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PALN = JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8"));
const PAL20 = JSON.parse(fs.readFileSync("assets/voice/palabras-r20.json", "utf8"));
const T = {};
const fin = (k) => r2(T[k] + LEN[k]);
// ---- parte 1 ----
// P1 · cuadro 0, domingo 12:30: Fabián detrás del mostrador con el tubo del teléfono de pared entre la oreja y el
// hombro, la servilleta ya dice "2 ASADO 1 CHORIZO"; Raúl atrás en la parrilla a pleno. "¿A nombre de quién?" / "Martínez."
// (escribe MARTÍNEZ) · cuelga, suena al instante, atiende · "¿También Martínez?" (la birome en el aire)
T.f01a = 0.12; T.f01b = r2(fin("f01a") + 0.08); T.escribe1 = [r2(T.f01b + 0.02), r2(T.f01b + 0.58)];
T.cuelga1 = r2(fin("f01b") + 0.08); T.ring1 = r2(T.cuelga1 + 0.12); T.atiende1 = r2(T.ring1 + 0.36);   // (r1) ring de 0,4 s
T.escribe2 = [r2(T.atiende1 + 0.05), r2(T.atiende1 + 0.38)]; T.f03 = r2(T.atiende1 + 0.56);   // escucha y escribe (el pedido y "MARTÍ…")
// P1b · primer plano de Raúl en la parrilla, sin darse vuelta: "Preguntale el segundo apellido." · riiing, riiing ·
// "Descolgalo."
T.p1b = r2(fin("f03") + 0.06); T.r04 = r2(fin("f03") + 0.52);   // (r1) pausa ≥ 0,5 s antes del remate
T.ring2 = r2(fin("r04") + 0.08); T.ring3 = r2(T.ring2 + 0.38); T.r05 = r2(T.ring3 + 0.22);
// P2 · el teléfono: Fabián deja el tubo colgando del cable (se balancea solo 0,6 s) · P2i el celular de Ana en la mano:
// "ocupado" × 6 y el tono de ocupado; el rótulo "Teléfono descolgado: 12:50 a 13:30"
T.p2 = r2(fin("r05") + 0.06); T.suelta = r2(T.p2 + 0.1); T.rotDesc = r2(T.p2 + 0.2);
T.p2i = r2(T.p2 + 0.72); T.ocupado = [0.0, 0.13, 0.26, 0.39, 0.52, 0.65].map((d) => r2(T.p2i + d));
// P3 · domingo 13:30, por encima del hombro de Fabián: la fila, el rótulo "Esperando en la puerta: 40 min"; Fabián lee la
// tapa "MARTÍNEZ" con la bandeja en alto: "¿Martínez?" · levantan la mano tres (el tercero es Pérez) · "Yo soy Pérez. Pero
// ya me da igual." · Fabián duda y se la da en la mano
T.p3 = r2(T.p2i + 0.95); T.rotFila = r2(T.p3 + 0.1); T.f06 = r2(T.p3 + 0.2);
T.manos = [0.02, 0.18, 0.36].map((d) => r2(fin("f06") + d)); T.p07 = r2(T.manos[2] + 0.18);
T.entrega = r2(fin("p07") + 0.05);
// P4 · Raúl cuelga el tubo que colgaba y suena al instante; atiende: "¡Por fin!" / "Soy Martínez. ¿Y mi pedido?" · P4b
// contraplano: Pérez en la puerta saluda con la bandeja (la campanita) · P4c Raúl con el tubo en la oreja: "Se lo llevó
// Pérez." · después, el rótulo de la plata
T.p4 = r2(T.entrega + 0.3); T.cuelga2 = r2(T.p4 + 0.02); T.ring4 = r2(T.cuelga2 + 0.08); T.atiende2 = r2(T.ring4 + 0.42);
T.a08a = r2(T.atiende2 + 0.1); T.a08b = r2(fin("a08a") + 0.05);
T.p4b = r2(fin("a08b") + 0.06); T.campana = r2(T.p4b + 0.08);
T.p4c = r2(T.p4b + 0.58); T.r09 = r2(T.p4c + 0.2);
T.rotPlata = r2(fin("r09") + 0.2);
const P1 = r2(T.rotPlata + 1.08);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.22, LEN.nar + 0.02));
T.mas = r2(PALN[3].start);   // "más" en el audio del cartel
// ---- parte 2 ----
// Q1 · domingo 12:15, el encuadre del cuadro 0: el teléfono callado; donde estaba el corcho, la pantalla de pedidos;
// "Tres Martínez." · Raúl: "¿Segundo apellido?" · "Nombre, hora y pagado." (push-in a la pantalla)
T.q1 = P2; T.f11 = r2(P2 + 0.34); T.r12 = r2(fin("f11") + 0.08); T.f13 = r2(fin("r12") + 0.5); T.pushQ1 = r2(fin("r12") + 0.12);
// Q2 · domingo 11:40, el celular de Pérez: el link "Parrilla Raúl · Para llevar": menú, carrito, retiro 13:00, Pagar, confirmado
T.q2 = r2(fin("f13") + 0.12); T.q2toq = [0.45, 0.62, 1.05, 1.4].map((d) => r2(T.q2 + d)); T.q2conf = r2(T.q2 + 1.6); T.rotQ2 = r2(T.q2 + 0.15);
// Q3 · domingo 12:30, la parrilla: Raúl lee la pantalla, "Una menos cuarto: cuatro de asado." y pone 4 tiras; la pantalla
// marca "Listo ✓ · avisado"; el rótulo
T.q3 = r2(T.q2 + 2.2); T.r14 = r2(T.q3 + 0.14); T.tiras = [0.7, 0.95, 1.2, 1.45].map((d) => r2(T.r14 + d)); T.rotQ3 = r2(T.q3 + 0.25);
T.listo = r2(fin("r14") + 0.05);
// Q4 · domingo 13:00: Pérez en el mostrador: "Pérez." · "Carlos Pérez, la una." (le da la bolsa en la mano) · la etiqueta
// impresa · "¿La mía, mía?" · el rótulo "Espera en la puerta: 0 min"
T.q4 = r2(T.listo + 0.2); T.p15 = r2(T.q4 + 0.2); T.f16 = r2(fin("p15") + 0.1); T.bolsa = r2(T.f16 + 0.35); T.etiqueta = r2(T.f16 + 0.7);
T.p17 = r2(fin("f16") + 0.45); T.rotQ4 = r2(T.q4 + 0.3);
// Q6 · domingo 13:10, suena el teléfono una vez; Raúl atiende con la pinza en la otra mano: "Soy Martínez. ¿Y mi pedido?" /
// (pausa) "Mirá el celular." · Q6i el celular de Ana vibra: "Tu pedido está listo"
T.q6 = r2(fin("p17") + 0.2); T.ring5 = r2(T.q6 + 0.04); T.atiende3 = r2(T.ring5 + 0.4); T.a08b_b = r2(T.atiende3 + 0.1);
T.r19 = r2(T.a08b_b + LEN.a08b + 0.6);
T.q6i = r2(fin("r19") + 0.05); T.vibra = r2(T.q6i + 0.02);
// Q5 · domingo 16:00, la tablet de Raúl: el panel del domingo terminado (46 pedidos, 14 entre 12:50 y 13:30, cambiados 0,
// llamadas 1: la de Ana)
T.q5 = r2(T.q6i + 0.66); T.panel = [0.0, 0.12, 0.24, 0.36].map((d) => r2(T.q5 + d)); T.rotQ5 = r2(T.q5 + 0.4);
// C · Raúl a cámara: "Comentá LLEVAR…" · la tarjeta entra con la palabra
T.c = r2(T.q5 + 1.5); T.r20 = r2(T.c + 0.1); T.palabra = r2(T.r20 + PAL20[1].start - 0.02);
const DUR = Math.ceil((Math.ceil((T.r20 + LEN.r20 + 0.08) * 30) / 30) * 1e4) / 1e4;   // múltiplo de un cuadro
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

// P1 · el rubro: "PARRILLAS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Domingo, 12:30." debajo; se van con el corte al primer plano de Raúl
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1b);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 70px; padding: 22px 4px 28px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -8px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 312px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>PARRILLAS</em></span></div></div>
      <div class="chip">Domingo, 12:30.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de día y hora (arriba a la izquierda): el domingo avanza
const CHIPS = [
  ["s01-chip", T.p1b, T.p2, "Domingo, 12:30."],
  ["s06-chip", T.p2, T.p3, "Domingo, 12:50."],
  ["s02-chip", T.p3, P1, "Domingo, 13:30."],
  ["s11-chip", T.q1, T.q2, "Domingo, 12:15."],
  ["s10-chip", T.q2, T.q3, "Domingo, 11:40."],
  ["s12-chip", T.q3, T.q4, "Domingo, 12:30."],
  ["s13-chip", T.q4, T.q6, "Domingo, 13:00."],
  ["s14-chip", T.q6, T.q5, "Domingo, 13:10."],
  ["s15-chip", T.q5, T.c, "Domingo, 16:00."],
];
for (const [id, ini0, fin, txt] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 70px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.set(q(".chip"), { opacity: 1 }, 0);`,
  });
}

// el cartel "Unos pedidos online más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No
// dice "Scalerics".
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
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 140px; }
    P .linea.c { font-size: 134px; margin-top: 26px; }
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
        ${lin("a", ["Unos", "pedidos"])}
        ${lin("b", ["online"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : ${r2(T.mas + 0.02)} + (i - nAB) * 0.03;   // "más tarde…" entra cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.36)});   // se va antes del iris`,
  });
}

// C · la tarjeta de cierre abajo de la cara de Raúl: "Comentá" / LLEVAR (recuadro verde) / "y te mando cómo funciona para
// tu parrilla"; entra en la palabra "LLEVAR" y queda hasta el final
{
  const id = "s05-palabra", ini = T.palabra, dur = r2(DUR - T.palabra);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1010px; padding: 22px 10px 30px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 100%; }
    P .a { font: 800 88px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.08 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 14px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 18px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; letter-spacing: -0.01em; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>LLEVAR</em></span></div><div class="c">y te mando cómo funciona<br>para tu parrilla</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 80 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.08, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.4);`,
  });
}
// la línea chica final (abajo de la tarjeta, nunca sobre la cara): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1560px; padding: 20px 22px 26px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 10px; font: 800 70px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Pedidos para llevar desde el celular,</div><div class="a">con hora de retiro y pago</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 420 }, { y: 0, duration: 0.28, ease: "back.out(1.4)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: true }, 0.25);`,
  });
}
// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto: cada SFX (y la música y el ambiente) queda como mucho en TECHO LUFS (sonoridad momentánea máxima del
// tramo que suena); las voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -43.5;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.6), r2(t + LEN[f] + 0.4)]); };
const noti = (t, techo = -36) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const vibra = (t, techo = -38) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.45, fin: 0.1 });
const ding = (t, techo = -38) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -36) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const campana = (t, techo = -35) => { s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 }); s("sfx/puerta-abre.wav", t - 0.05, 0, { techo: -49, dur: 0.6, fin: 0.2 }); };
const pinza = (t, techo = -38) => s("sfx/k-metal-click.wav", t, 0, { techo });
const tela = (t, techo = -40, k = 1) => s(`sfx/k-cloth_${k}.wav`, t, 0, { techo, dur: 0.35, fin: 0.1 });
const birome = (a, b, techo = -36) => s("sfx/birome.wav", a, 0, { techo, dur: r2(b - a), fin: 0.08 });
const cubiertos = (t, d = 0.6, techo = -36) => s("sfx/cubiertos.wav", t, 0, { techo, dur: d, fin: 0.12 });
const tenedor = (t, techo = -36) => s("sfx/tenedor.wav", t, 0, { techo, dur: 0.45, fin: 0.1 });
const amb = (f, a, b, techo, o = {}) => s(f, a, 0, { loop: true, dur: r2(b - a), fi: o.fi ?? 0.15, fin: o.fin ?? 0.3, techo, ...o });
const tiza = (a, b, techo = -40) => s("sfx/tiza.wav", a, 0, { techo, forzar: true, dur: r2(b - a), fin: 0.06 });
const madera = (t, techo = -38) => s("sfx/madera-golpe.wav", t, 0, { techo, dur: 0.5, fin: 0.15 });
const tecla = (t, techo = -42) => s("sfx/key-press.mp3", t, 0, { techo });
const chis = (t, techo = -38, d = 1.2) => s("sfx/chisporroteo.wav", t, 0, { techo, desde: 1, dur: d, fi: 0.03, fin: 0.4 });
const paso = (t, k = 0, techo = -46) => s(`sfx/paso-${k % 5}.wav`, t, 0, { techo, dur: 0.3, fin: 0.08 });
const ring = (t, d = 0.4, techo = -38) => s("sfx/bsb-ring.wav", t, 0, { techo, desde: 0.05, dur: d, fi: 0.01, fin: 0.08 });
const tubo = (t, techo = -40) => s("sfx/k-plastico.wav", t, 0, { techo });
const cuelgaS = (t, techo = -38) => { s("sfx/k-metal-click.wav", t, 0, { techo, dur: 0.3, fin: 0.1 }); tubo(t - 0.02, techo - 3); };
const bandeja = (t, techo = -40) => s("sfx/k-metal-liviano-2.wav", t, 0, { techo });
const papel = (t, techo = -42) => s("sfx/k-page-turn.wav", t, 0, { techo, dur: 0.4, fin: 0.12 });
// ---- parte 1 ----
// domingo al mediodía: el salón, el fuego y el chisporroteo de la parrilla a pleno; la cama: el pizzicato, que se va antes
// de cada remate y se corta seco en el stinger
amb("sfx/salon.wav", 0, P1 + 0.05, -40, { fi: 0.05, fin: 0.25, lp: 5000 });
amb("sfx/chisporroteo.wav", 0, P1 + 0.05, -42, { fi: 0.05, fin: 0.2 });
amb("sfx/fuego.wav", 0, P1 + 0.05, -46, { fi: 0.05 });
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.p07 + LEN.p07 * 0.45), fin: 0.3, techo: -36 });
s("bgm/pizzicato.wav", T.p4, 0, { desde: 6, dur: r2(T.r09 - 0.5 - T.p4), fi: 0.3, fin: 0.3, techo: -48 });
s("bgm/pizzicato.wav", T.rotPlata - 0.1, 0, { desde: 9, dur: r2(P1 - T.rotPlata + 0.05), fi: 0.2, fin: 0.06, techo: -43, hueco: true, sinDuck: true });
// P1 · "¿A nombre de quién?" / "Martínez." (la birome) · cuelga, riiing, atiende · "¿También Martínez?"
voz("f01a", T.f01a, -1);
voz("f01b", T.f01b, -1);
birome(T.escribe1[0], T.escribe1[1], -39);
cuelgaS(T.cuelga1, -40); ring(T.ring1, 0.4, -38); tubo(T.atiende1, -42);
birome(T.escribe2[0], T.f03, -40);
voz("f03", T.f03, -1);
// P1b · el primer plano de Raúl: "Preguntale…" · riiing, riiing · "Descolgalo."
whoosh(T.p1b - 0.04, -48); pinza(T.p1b + 0.3, -42);
voz("r04", T.r04, -1);
ring(T.ring2, 0.34, -38); ring(T.ring3, 0.34, -38);
voz("r05", T.r05, -1);
// P2 · el tubo cae y queda colgando: el golpe de plástico, la madera, dos golpecitos contra la pared en el vaivén; el
// celular de Ana: el tono de ocupado real (bsb-ocupado, BigSoundBank #1610, CC0) y un tic por fila
tubo(T.suelta + 0.16, -42); s("sfx/madera-golpe.wav", T.suelta + 0.18, 0, { techo: -46, dur: 0.3, fin: 0.1 });
tubo(T.suelta + 0.62, -45); tubo(T.suelta + 1.02, -47);
pop(T.rotDesc, -45);
whoosh(T.p2i - 0.04, -47);
s("sfx/bsb-ocupado-corto.wav", T.p2i + 0.04, 0, { techo: -45.5, fi: 0.005, fin: 0.03, forzar: true });   // (r2) tres pitidos cortos del tono real
T.ocupado.forEach((t, i) => tic(t, -51, i));
// P3 · el chip; la fila (el salón); el rótulo; la bandeja de aluminio; "¿Martínez?"; tres manos (pop); "Yo soy Pérez…"
whoosh(T.p3 - 0.04, -46); tic(T.p3 + 0.02, -42);
pop(T.rotFila, -42);
bandeja(T.p3 + 0.12, -40);
voz("f06", T.f06, -1);
T.manos.forEach((t, i) => { tela(t, -42, 1 + (i % 2)); pop(t + 0.02, -42 - i); });
voz("p07", T.p07, -1);
bandeja(T.entrega + 0.1, -45); tela(T.entrega + 0.05, -46, 2);
// P4 · Raúl cuelga, suena al instante, atiende; Ana por teléfono; la campanita (Pérez se va); "Se lo llevó Pérez."; el rótulo
whoosh(T.p4 - 0.04, -48);
cuelgaS(T.cuelga2, -42); ring(T.ring4, 0.5, -37); tubo(T.atiende2, -42);
voz("a08a", T.a08a, -1);
voz("a08b", T.a08b, -1);
campana(T.campana, -40); paso(T.p4b + 0.1, 1, -46); paso(T.p4b + 0.45, 2, -46);
voz("r09", T.r09, -1);
pop(T.rotPlata, -39); pop(T.rotPlata + 0.35, -41);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -41, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.02, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.02 + LEN.nar + 0.4)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.35, 0.6, T.mas + 0.04, T.mas + 0.3]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.6, fin: 0.6, techo: -36 });
amb("sfx/salon.wav", P2, DUR, -40, { desde: 12, fi: 0.15, fin: 0.3, lp: 5000 });
amb("sfx/chisporroteo.wav", P2, DUR, -43, { desde: 2 });
amb("sfx/fuego.wav", P2, DUR, -47, { desde: 10 });
// Q1 · el chip; "Tres Martínez." · "¿Segundo apellido?" · "Nombre, hora y pagado."; tic por pedido en la pantalla
tic(T.q1 + 0.02, -44);
[0.1, 0.25, 0.4, 0.55].forEach((d, i) => tic(T.q1 + d, -47, i));
voz("f11", T.f11, -1);
voz("r12", T.r12, -1);
voz("f13", T.f13, -1);
whoosh(T.pushQ1, -50);
// Q2 · el celular de Pérez: los toques, "Pedido confirmado ✓"
whoosh(T.q2 - 0.04, -45);
pop(T.rotQ2, -42);
T.q2toq.forEach((t, i) => toque(t, -42));
s("sfx/cero.mp3", T.q2conf + 0.02, 0, { techo: -41, forzar: true });
// Q3 · la parrilla: "Una menos cuarto…"; las tiras (chisporroteo); "Listo ✓" y el aviso
whoosh(T.q3 - 0.04, -48); tic(T.q3 + 0.02, -44);
pop(T.rotQ3, -43);
voz("r14", T.r14, -1);
T.tiras.forEach((t, i) => { chis(t, -42 - (i % 2), 0.8); pinza(t - 0.05, -46); });
ding(T.listo, -40); s("sfx/notification.mp3", T.listo + 0.15, 0, { techo: -42, dur: 0.35, fin: 0.12 });
// Q4 · el chip; la campanita (Pérez entra); "Pérez." · "Carlos Pérez, la una." (la bolsa) · "¿La mía, mía?" · el rótulo
whoosh(T.q4 - 0.04, -48); tic(T.q4 + 0.02, -44);
campana(T.q4 + 0.02, -44);
pop(T.rotQ4, -42);
voz("p15", T.p15, -1);
voz("f16", T.f16, -1);
papel(T.bolsa, -40); pop(T.etiqueta, -44);
voz("p17", T.p17, -1);
// Q5 · la tablet: un tic por número del panel
whoosh(T.q5 - 0.04, -45);
T.panel.forEach((t, i) => tic(t, -48, i));
pop(T.rotQ5, -42);
// Q6 · riiing una vez; atiende; Ana; "Mirá el celular."; la vibración y el aviso en el celular de Ana
ring(T.ring5, 0.42, -37); tubo(T.atiende3, -42);
voz("a08b", T.a08b_b, -1);
voz("r19", T.r19, -1);
whoosh(T.q6i - 0.04, -48);
s("sfx/vibra.wav", T.vibra, 0, { techo: -40, dur: 0.6, fin: 0.1 }); s("sfx/notification.mp3", T.vibra + 0.1, 0, { techo: -41, dur: 0.35, fin: 0.12 });
// C · whoosh al plano, pop en LLEVAR, la línea chica
whoosh(T.c - 0.06, -46);
voz("r20", T.r20, -1);
pop(T.palabra + 0.02, -39);
pop(T.cierre + 0.05, -44);
// la cama +6 dB (con su duck)
// (r1) los huecos sin voz no quedan mudos: la cama sube ahí (P2, los rótulos de la plata, el link de Q2, el aviso y el panel)
for (const [a, b] of [[T.p2i, T.p3], [T.q2 + 0.05, T.q3], [T.q6i, T.c]]) s("bgm/pizzicato.wav", a, 0, { desde: 2 + a % 7, dur: r2(b - a), fi: 0.25, fin: 0.25, techo: -44, hueco: true, sinDuck: true });
for (const x of S) { const [f, , , o] = x; if (o.voz || o.hueco) continue; if (f.startsWith("bgm/")) o.techo = Math.min(-45.5, o.techo ?? -45.5); if (/salon|fuego|chisporroteo/.test(f) && o.loop) o.techo = Math.min(-48, o.techo ?? -48); }
// la música: duck debajo de cada voz (~0,6) para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.6])]; }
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
// el bus suma +6 dB antes de la ganancia: el techo se cumple DESPUÉS del bus (por eso -6)
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.forzar ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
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
    if (o.voz) c += ",acompressor=threshold=-28dB:ratio=5:attack=3:release=100:makeup=4,alimiter=limit=0.34:attack=1.5:release=40:level=false";
    c += `,volume=${ganancia(x)}dB`;
    for (const [a0, b0, k] of o.duck || []) { if (!k) continue; const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1-${k}*clip((t-${a})/0.4,0,1)*clip((${b}-t)/0.4,0,1)':eval=frame`; }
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
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,acompressor=threshold=-24dB:ratio=2.5:attack=30:release=400:makeup=1", "-ar", "48000", "-c:a", "pcm_f32le", "assets/audio/mezcla-bus.wav"]);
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
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 1000px";   // el iris se abre desde el mostrador (Q1)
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
      <div id="precarga">Raúl</div><div id="precarga2">MARTÍNEZ</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde el mostrador
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 + 0.01)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} · parte 2 ${r2(DUR - P2)} s (${Math.round(((DUR - P2) / DUR) * 100)} %)`);
console.log(JSON.stringify(LEN));
