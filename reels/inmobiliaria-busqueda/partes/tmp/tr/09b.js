function ponerLuces(lugar) {
  const of = lugar === "of", pa = lugar === "pa";
  for (const l of [solOf, cieloOf, rellenoOf]) l.visible = of;
  for (const l of [solPa, cieloPa]) l.visible = pa;
}
// el celular en la mano de un personaje: entre las dos manos, mirando a `mira`
