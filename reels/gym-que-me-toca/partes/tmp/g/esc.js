// P1 · el rubro: "GIMNASIOS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Lunes, 19:00." debajo; se van con el montaje de la caja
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
      <div class="chip">Lunes, 19:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to([q(".caja"), q(".chip")], { y: -60, opacity: 0, duration: 0.16, ease: "power1.in" }, ${r2(T.p2 - 0.2)});`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s02-chip", T.p3, T.p3f, "19:35.", "rojo", 96],
  ["s03-chip", r2(T.q1 - 0.05), T.q1i, "Lunes, 19:00.", "", 96],
  ["s04-chip", T.q2, T.q2i, "19:02.", "", 96],
  ["s05-chip", T.q3, T.q3s, "19:35.", "verde", 96],
  ["s06-chip", T.q3s, T.q4, "19:35 · Mauro: enseñando", "verde chico", 96],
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

