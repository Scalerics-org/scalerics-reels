const CHIP = `
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); white-space: nowrap; }
    P .chip.rojo { color: ${RED}; border-color: ${RED}; }
    P .chip.verde { color: ${G}; border-color: ${G}; }
    P .chip.chico { font-size: 50px; padding: 10px 24px 14px; border-width: 5px; }`;
// P1 · el rubro: "GIMNASIOS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Viernes 30, 20:10." debajo; se van con el inserto del renglón
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1i);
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
      <div class="chip">Viernes 30, 20:10.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de fecha (arriba a la izquierda) y los de la pantalla partida (uno por mitad)
const CHIPS = [
  ["s01-chip", T.p2, T.p2i, "Martes 13, 19:50.", "", 96],
  ["s02-chip", T.p3, T.p4, "Viernes 30.", "rojo", 96],
  ["s03-chip", r2(T.q1 - 0.1), T.q1i, "Miércoles 14, 20:00.", "", 96],
  ["s04-chip", T.q2, T.q2f, "Jueves 15, 10:00.", "", 96],
  ["s05-chip", T.q2, T.q2f, "Estudio Mauro", "chico rojo", 820],
  ["s06-chip", T.q2, T.q2f, "Flor, en el trabajo", "chico", 1000],
  ["s07-chip", T.q3, T.q3v, "Viernes 16, 9:00.", "verde", 96],
  ["s08-chip", T.q4, T.q5, "Fin de enero.", "", 96],
  ["s09-chip", T.q4, T.q5, "Estudio Mauro", "chico rojo", 820],
  ["s10-chip", T.q4, T.q5, "Estudio Vera", "chico verde", 1000],
];
for (const [id, ini0, fin0, txt, cls, top] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; }${top > 900 ? "" : ""}`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

