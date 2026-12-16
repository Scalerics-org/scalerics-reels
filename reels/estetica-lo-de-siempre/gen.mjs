// Genera todo estetica-gift-card desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (CENTROS DE ESTÉTICA y los chips de hora, el cartel "Una tienda
//     online más tarde…", la tarjeta "Comentá REGALO" y la línea chica final); las burbujas, los rótulos y los insertos
//     son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Formato completo (como estetica-te-toca): parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo del canvas) y la parte 2
// (P2 a DUR, la solución funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: cámara fija (portada).
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/voces.md y partes/procesar.sh): w1 "Lorena, ¿tenés gift card? Es para mi suegra." (P1 y
// Q1) · l2 "Vale, hacele una." · w3 "¿Te transfiero?" · l4 "Dale, dale." · g5 "Lorena, ¿esto vale?" (P3 y Q3) · l6 "Lo
// firmó Vale." · g7 "¿Y vale?" · l8 "Vale, ¿vale?" (P3 y Q3) · l9 "¿Cuántos hicimos?" · l10 "Están dando cría." · g11 "El
// mío es el original, eh." (P5 y Q4) · nar "Una tienda online más tarde." · l12 "Escaneá el código, Walter." · g13 "¡Ay,
// Walter! Con código y todo." · l14 "Vale." · l15 "Acá son todos originales." · l16 "Comentá REGALO y te mando…"
const VOCES = ["w1", "l2", "w3", "l4", "g5", "l6", "g7", "l8", "l9", "l10", "g11", "l12", "g13", "l14", "l15", "l16"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// ---- parte 1 ----
// P1 · cuadro 0: el gabinete, 23 de diciembre 19:50; el celular del carrito vibra ("¿Tenés gift card?"); Walter asoma
// por la puerta: "Lorena, ¿tenés gift card? Es para mi suegra." · Lorena, sin soltar a la clienta: "Vale, hacele una."
T.w1 = 0.15; T.avisos1 = [0, 0, 1.1]; T.l2 = r2(T.w1 + LEN.w1 + 0.06);
// P2 · inserto cenital del block: Vale escribe el papelito a birome · "¿Te transfiero?" · "Dale, dale." · lo arranca ·
// el rótulo "Sin código…" · montaje: otro, otro, otro (el block se adelgaza) · chip "Diciembre: 19 papelitos"
T.p2 = r2(T.l2 + LEN.l2 + 0.06); T.escribe = [r2(T.p2 - 0.35), r2(T.p2 + 1.15)];
T.w3 = r2(T.p2 + 0.15); T.l4 = r2(T.w3 + LEN.w3 + 0.05); T.firma = r2(T.escribe[1] - 0.25);
T.arranca = r2(Math.max(T.escribe[1] + 0.05, T.l4 + LEN.l4 + 0.02)); T.rotSin = r2(T.arranca + 0.08);
T.montaje = [0, 1, 2].map((i) => r2(T.arranca + 0.24 + i * 0.15));
// P3 · marzo, la recepción: "Lorena, ¿esto vale?" · inserto del papelito arrugado: "Lo firmó Vale." · "¿Y vale?" ·
// push-in: "Vale, ¿vale?" · Vale se encoge de hombros y da vuelta el celular (inserto: transferencias sin nombre)
T.p3 = r2(T.montaje[2] + 0.26); T.g5 = r2(T.p3 + 0.24); T.alisa = r2(T.p3 + 0.05);
T.p3i = r2(T.g5 + LEN.g5 + 0.02); T.l6 = r2(T.p3i + 0.1);
T.p3b = r2(T.l6 + LEN.l6 + 0.04); T.g7 = r2(T.p3b + 0.04); T.l8 = r2(T.g7 + LEN.g7 + 0.1);
T.encoge = r2(T.l8 + LEN.l8 - 0.15); T.p3v = r2(T.encoge + 0.3); T.rotPago = r2(T.p3v + 0.12);
// P4 · el remate: la cámara se abre por encima del hombro de Lorena (la fila hasta la puerta) · "¿Cuántos hicimos?" ·
// Vale levanta el block vacío ("Hicimos: 19") · la cámara baja a la pila: los papelitos se abren en abanico (19 → 26) ·
// pausa (la música baja) · primer plano de Lorena: "Están dando cría." · el rótulo de la plata
T.p4 = r2(T.p3v + 0.66); T.l9 = r2(T.p4 + 0.08); T.block = r2(T.l9 + LEN.l9 - 0.25);
T.p4b = r2(T.block);   // (r1) inserto del block vacío con los 19 talones
T.p4p = r2(T.p4b + 0.6); T.abanico = [r2(T.p4p + 0.05), r2(T.p4p + 0.35)];   // los 19 de Vale, rápido
T.extras = [0, 1, 2, 3, 4, 5, 6].map((i) => r2(T.p4p + 0.42 + i * 0.08));   // (r1) las 7 copias de a una: el contador 20 → 26 con un tic cada una
T.p4r = r2(T.extras[6] + 0.5);   /* (r1) el 26 sigue arriba en el plano de Lorena hasta "Están dando cría." */ T.l10 = r2(T.p4r + 0.4); T.rotPlata = r2(T.l10 + 0.05);   // (r1) el 26 sostenido 0,8 s; el rótulo de la plata sobre "Están dando cría." hasta P5
// P5 · el remate del remate: Graciela levanta su papelito a la cara de Lorena: "El mío es el original, eh." · la fila
// entera levanta el suyo, "¡El mío también!" × 5 mudos de adelante hacia la puerta · Lorena cierra los ojos
T.p5 = r2(T.l10 + LEN.l10 + 0.85); T.g11 = r2(T.p5 + 0.1); T.levanta = r2(T.p5 + 0.02);
T.fila = r2(T.g11 + LEN.g11 - 0.35); T.burbujas = [0, 1, 2].map((i) => r2(T.fila + 0.06 + i * 0.2)); T.cierra = r2(T.burbujas[2] + 0.1);   // (r2) tres "¡El mío también!", de a una
const P1 = r2(T.burbujas[2] + 0.36);    // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.2, LEN.nar + 0.0));
// ---- parte 2 ----
// Q1 · el MISMO encuadre del cuadro 0: el celular del carrito con "Gift card vendida ✓ · Pagada ✓" · la puerta con el
// cartelito del código · el MISMO "Lorena, ¿tenés gift card?…" · "Escaneá el código, Walter." (push-in al cartelito)
T.q1 = P2; T.avisos2 = [r2(P2), r2(P2 + 0.16), r2(P2 + 0.32)]; T.w1b = r2(P2 + 0.32);   /* (r2) los tres avisos antes de que hable Walter */ T.l12 = r2(T.w1b + LEN.w1 + 0.04);
// Q2 · inserto del celular de Walter: la tienda (elige el tratamiento, para quién, el mensaje, Pagar → Pago aprobado) ·
// 24 de diciembre, el living de Graciela: vibra · inserto de la gift card (código, vencimiento) · su cara: "¡Ay, Walter!…"
T.q2 = r2(T.l12 + LEN.l12 + 0.06); T.tocaTr = r2(T.q2 + 0.25); T.tipea = [r2(T.q2 + 0.45), r2(T.q2 + 1.0)];
T.tocaPagar = r2(T.q2 + 1.15); T.aprobado = r2(T.tocaPagar + 0.2); T.rotTienda = r2(T.q2 + 0.15);
T.q2l = r2(T.aprobado + 0.26); T.vibra = r2(T.q2l + 0.1);
T.q2g = r2(T.q2l + 0.5); T.llega = r2(T.q2g - 0.03); T.rotGift = r2(T.q2g + 0.2);
T.g13 = r2(T.q2g + 0.4);   // la dice sobre la gift card (globo con su avatar)
// Q3 · marzo, el MISMO encuadre de P3: Graciela con el celular · "Lorena, ¿esto vale?" · "Vale, ¿vale?" · Vale pasa la
// tablet por el celular · inserto del canje (Pagada ✓ · Sin usar ✓ · Vence → Canjear → Canjeada ✓) · Vale asiente · "Vale."
T.q3 = r2(T.g13 + LEN.g13 + 0.02); T.g5b = r2(T.q3 + 0.1); T.l8b = r2(T.g5b + LEN.g5 + 0.08);
T.pasa = r2(T.l8b + LEN.l8 + 0.05);   /* (r1) se ve a Vale pasar la tablet por el celular */ T.q3i = r2(T.pasa + 0.3); T.filasC = [0, 1, 2].map((i) => r2(T.q3i - 0.05 + i * 0.16));
T.tocaC = r2(T.q3i + 0.62); T.canjeada = r2(T.tocaC + 0.18);
T.q3b = r2(T.canjeada + 0.28); T.l14 = r2(T.q3b + 0.12); T.asiente = r2(T.q3b + 0.02);
// Q4 · la MISMA grúa de P4: dos clientas con el celular, el mostrador sin pila · "El mío es el original, eh." · Lorena gira
// la tablet · inserto del panel (8 → 9 canjeadas, $ 72.800) · "Acá son todos originales." · el rótulo
T.q4 = r2(T.l14 + LEN.l14 + 0.02); T.g11b = r2(T.q4 + 0.08); T.gira = [r2(T.g11b + LEN.g11 - 0.42), r2(T.g11b + LEN.g11 - 0.1)];
T.q4i = r2(T.gira[1] + 0.05); T.suma = [r2(T.q4i + 0.15), r2(T.q4i + 0.75)]; T.l15 = r2(Math.max(T.q4i + 0.05, T.g11b + LEN.g11 + 0.38));   /* (r2) pausa de ~0,4 s después del remate */ T.rotCada = r2(T.l15 + 0.5);
// C · Lorena a cámara en la recepción: "Comentá REGALO…" · la tarjeta desde el corte · la línea chica el último tramo
T.l16 = r2(T.l15 + LEN.l15 + 0.16); T.c = r2(T.l16 + 0.42);   /* (r1) "Comentá…" arranca sobre el panel: el cierre en ≤ 3,0 s */ T.palabra = r2(T.l16 + 0.3);
const DUR = Math.ceil((Math.ceil((T.l16 + LEN.l16 + 0.06) * 30) / 30) * 1e4) / 1e4;   // múltiplo de un cuadro
T.cierre = r2(T.c + 0.35);   // (r2) la línea chica casi con el corte: sin franja navy vacía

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
// "23 de diciembre, 19:50." debajo, enteros desde el cuadro 0; se van con el corte al block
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
      <div class="chip">23 de diciembre, 19:50.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", T.montaje[0], T.p3, "Diciembre: 19 papelitos"],
  ["s02-chip", T.p3, T.p3i, "Marzo, 10:00."],
  ["s11-chip", P2, T.q2, "23 de diciembre, 19:50."],
  ["s12-chip", T.q2l, T.q2g, "24 de diciembre."],
  ["s13-chip", T.q3, T.q3i, "Marzo, 10:00."],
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

// el cartel "Una tienda online más tarde…" (time card de dibujito, de marca, hecho de cero; el de estetica-te-toca).
// Va DEBAJO del canvas. No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraC = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraC).join('<span class="esp"></span>')}</span>`;
  const MAS = 0.95;   // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 140px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 150px; margin-top: 10px; }
    P .linea.c { font-size: 132px; margin-top: 26px; }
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
        ${lin("a", ["Una", "tienda"])}
        ${lin("b", ["online"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0.35, y: 60, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.06)});`,
  });
}

// C · la tarjeta de cierre abajo de la cara de Lorena: "Comentá" / REGALO (recuadro verde) / "y te mando cómo funciona
// para tu centro de estética"; desde el primer cuadro de C, con un pop en la palabra
{
  const id = "s05-palabra", ini = T.c, dur = r2(DUR - ini + 0.05);   // (r2) la tarjeta entra con el corte   // (r1) entra con "REGALO" (la voz arranca sobre el panel)
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 100px; right: 100px; top: 930px; padding: 14px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 100%; }
    P .a { font: 800 88px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.08 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 14px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 18px; font: 700 54px/1.18 "Lexend", sans-serif; color: ${NAVY}; letter-spacing: -0.01em; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>REGALO</em></span></div><div class="c">y te mando cómo funciona<br>para tu centro de estética</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 80 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.08, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(Math.max(0.05, T.palabra - ini + 0.05))});`,
  });
}
// la línea chica final (abajo de la tarjeta, nunca sobre la cara): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.05);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1490px; padding: 14px 22px 18px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Tu tienda online de gift cards</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(1.4)", immediateRender: true }, 0.0);   // (r3) sin asomar cortado desde abajo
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
// ---- parte 1 ----
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.extras[6] + 0.15), fin: 0.25, techo: -26.5 });   // baja hasta cortarse en la pausa antes de "Están dando cría."
s("bgm/pizzicato.wav", T.p5, 0, { loop: true, desde: 2.0, dur: r2(P1 - T.p5 + 0.02), fi: 0.05, fin: 0.06, techo: -27 });
// P1 · el celular vibra (los avisos), "Lorena, ¿tenés gift card?…", "Vale, hacele una."
vibra(0.02, -30.5); vibra(T.avisos1[2], -31); pop(T.avisos1[2] + 0.02, -38);
voz("w1", T.w1, -1);
voz("l2", T.l2, -1);
// P2 · el block (whoosh), la birome raspando, "¿Te transfiero?", "Dale, dale.", arranca la hoja (papel), el rótulo (pop),
// el montaje (papel + pop por hoja), el chip (tic)
whoosh(T.p2 - 0.04, -34);
birome(T.p2 - 0.02, r2(T.escribe[1] - T.p2 + 0.02), -37);
voz("w3", T.w3, -1);
voz("l4", T.l4, -1);
papel(T.arranca - 0.02, -33); pop(T.rotSin + 0.02, -33);
T.montaje.forEach((m, i) => { s("sfx/k-page-turn.wav", m - 0.01, 0, { techo: -33, dur: 0.2, fin: 0.06 }); });   // (r2) ataque en cada hoja tic(T.montaje[0] + 0.03, -37, 0);
// P3 · el corte a marzo (whoosh), el chip (tic), Graciela alisa el papelito (papel), "Lorena, ¿esto vale?", el inserto
// (whoosh corto), "Lo firmó Vale.", "¿Y vale?", "Vale, ¿vale?", Vale se encoge (tela), el celular (whoosh + tic), el rótulo
s("sfx/whoosh.mp3", T.p3 - 0.03, 0, { techo: -36 }); tic(T.p3 + 0.05, -38, 1);
papel(T.alisa, -37, { desde: 0.1, dur: 0.35 });
voz("g5", T.g5, -1, { eq: true });   // (r1) presencia: en la mezcla se oía "Lorena no vale"
whoosh(T.p3i - 0.04, -37); papel(T.p3i + 0.02, -38, { desde: 0.15, dur: 0.3 });
voz("l6", T.l6, -1);
voz("g7", T.g7, -1);
voz("l8", T.l8, -1);
tela(T.encoge, -37, 1); whoosh(T.p3v - 0.04, -37); pop(T.rotPago + 0.02, -36);
// P4 · la grúa (whoosh largo), "¿Cuántos hicimos?", el block en alto (tela + pop del rótulo), la cámara a la pila
// (whoosh), los papelitos en abanico (26 pops chicos que bajan), el contador (tics), silencio, "Están dando cría.", el
// rótulo de la plata
s("sfx/whoosh.mp3", T.p4 - 0.05, 0, { techo: -37, vel: 0.85 });
voz("l9", T.l9, -1);
tela(T.block - 0.05, -38, 2); pop(T.block + 0.12, -36);
whoosh(T.p4p - 0.04, -42);
for (let i = 0; i < 19; i++) { const ti = T.abanico[0] + (i / 18) * (T.abanico[1] - T.abanico[0]); if (i % 2 === 0) papel(ti, -45 - (i % 3), { desde: 0.08 + (i % 4) * 0.03, dur: 0.12 }); else pop(ti, -42 - Math.min(4, i / 8)); }
T.extras.forEach((ti, k) => { papel(ti, -44, { desde: 0.08 + (k % 4) * 0.03, dur: 0.14 }); pop(ti + 0.01, -44); tic(ti + 0.02, -38.5, k); });   // (r1) un tic por cada número del contador
tic(T.p4r - 0.02, -40, 2);
voz("l10", T.l10, -1);
pop(T.rotPlata + 0.02, -32);
// P5 · el corte (tic), Graciela levanta el papelito (papel), "El mío es el original, eh.", la fila (papel), las burbujas
// (pops), el stinger
tic(T.p5 - 0.02, -39, 0); papel(T.levanta + 0.05, -37, { desde: 0.1, dur: 0.3 });
voz("g11", T.g11, -1);
papel(T.fila, -36, { desde: 0.05, dur: 0.4 }); T.burbujas.forEach((b, i) => pop(b + 0.02, -38 - i * 0.5));
// ---- cartel ----
s("sfx/stinger.wav", P1 - 0.02, 0, { techo: -33, dur: 0.65, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.04 + LEN.nar + 0.4)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -28, sinDuck: true });
for (const d of [0.12, 0.4, 0.9, 1.4]) pop(P1 + d + 0.02, -38);
s("sfx/whoosh.mp3", P2 - 0.33, 0, { techo: -38 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.3, fin: 0.5, techo: -24.5 });
// Q1 · los avisos verdes (ding suave), "Lorena, ¿tenés gift card?…" (el mismo audio), "Escaneá el código, Walter."
T.avisos2.forEach((a, i) => s("sfx/ding.mp3", a + 0.03, 0, { techo: -33.5, dur: 0.5, fin: 0.2 }));
voz("w1", T.w1b, -1);
voz("l12", T.l12, -1);
tela(T.l12 + LEN.l12 - 0.38, -36, 2);   // (r2) Walter levanta el celular
// Q2 · la tienda (whoosh, toque, teclas, Pagar, aprobado), el living (whoosh, chip, vibra), la gift card (notificación),
// su cara (tic), "¡Ay, Walter!…"
whoosh(T.q2 - 0.04, -36); pop(T.rotTienda + 0.02, -37); toque(T.tocaTr, -34);
for (let k = 0; k < 6; k++) tecla(T.tipea[0] + k * ((T.tipea[1] - T.tipea[0]) / 6), -33);
toque(T.tocaPagar, -34); ding(T.aprobado, -33);
whoosh(T.q2l - 0.04, -33); vibra(T.vibra, -35); vibra(T.vibra + 0.4, -37);
whoosh(T.q2g - 0.04, -39); noti(T.llega + 0.03, -34); pop(T.rotGift + 0.02, -34);
for (let k = 0; k < 5; k++) tecla(T.q2g + 0.17 + k * 0.14, -40);   // (r2) "Feliz Navidad, suegra." se escribe
voz("g13", T.g13, -1);
// Q3 · el corte (whoosh, chip), el MISMO "Lorena, ¿esto vale?" y "Vale, ¿vale?", la tablet (whoosh corto), las filas
// (tics), Canjear (toque) → Canjeada (ding), la recepción (tic), "Vale."
s("sfx/whoosh.mp3", T.q3 - 0.03, 0, { techo: -36 }); tic(T.q3 + 0.05, -38, 1);
voz("g5", T.g5b, -1, { eq: true });
voz("l8", T.l8b, -1);
s("sfx/whoosh-short.mp3", T.pasa, 0, { techo: -35, vel: 0.8 });
T.filasC.forEach((f, i) => tic(f + 0.02, -35, i)); toque(T.tocaC, -33); ding(T.canjeada, -30);
tic(T.q3b - 0.02, -40, 0);
voz("l14", T.l14, -1);
// Q4 · la grúa (whoosh), "El mío es el original, eh." (el mismo audio), Lorena gira la tablet (whoosh corto), el panel
// (whoosh, tics del contador, ding en $ 72.800), "Acá son todos originales.", el rótulo
s("sfx/whoosh.mp3", T.q4 - 0.04, 0, { techo: -37, vel: 0.85 });
voz("g11", T.g11b, -1);
whoosh(T.q4i - 0.04, -34); tic(T.suma[0], -35, 0); for (let k = 1; k < 6; k++) tic(T.suma[0] + k * ((T.suma[1] - T.suma[0]) / 6), -38, k); ding(T.suma[1], -33);
voz("l15", T.l15, -1);
pop(T.rotCada + 0.02, -37);
// C · Lorena a cámara: whoosh, el pop de REGALO y de la línea chica
s("sfx/whoosh-short.mp3", T.c - 0.05, 0, { techo: -33 });
voz("l16", T.l16, -1);
pop(T.palabra + 0.02, -31);
pop(T.cierre + 0.05, -32);
for (const x of S) { const [f, , , o] = x; if (f.startsWith("bgm/")) o.musica = true; }
// la música: duck debajo de cada voz (~0,35) para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.35])]; }
// (r1) bajo "Lorena, ¿esto vale?" la cama casi desaparece (en la mezcla se oía "Lorena no vale")
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) x[3].duck.push(...[T.g5, T.g5b].filter((v) => v > x[1] - 1 && v < x[1] + x[3].dur).map((v) => [r2(v - 0.3), r2(v + LEN.g5 + 0.2), 0.8]));
// la música baja alrededor de cada toque y ding que vende (que se oigan)
const VENDE = [T.aprobado, T.llega, T.canjeada, T.suma[1], ...T.montaje, T.tipea[0], T.tipea[0] + 0.4, T.q2l];
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) x[3].duck = [...x[3].duck, ...VENDE.filter((v) => v > x[1] && v < x[1] + x[3].dur).map((v) => [r2(v - 0.35), r2(v + 0.7), 0.65])];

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
const IRIS_C = "540px 1000px";   // el iris se abre desde la camilla (Q1 = el cuadro 0)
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 + 0.01)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} · parte 2 ${r2(DUR - P2)} s (${Math.round(((DUR - P2) / DUR) * 100)} %)`);
console.log(JSON.stringify(T));
