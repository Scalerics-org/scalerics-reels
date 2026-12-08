// el lugar de cada plano
const LUGAR = (pa) => (["P2", "P2i", "P2b", "Q1b", "Q1bi", "Q1be", "Q1bf"].includes(pa) ? "ca" : ["P1", "P3", "P4", "P4r", "P4d", "P4g", "P5", "P5b", "P5c", "Q3"].includes(pa) ? "pt" : "of");
const MANO_I0 = [0.29, -0.06, 0.06], MANO_D0 = [-0.29, -0.06, 0.06];
const pie = (x, y, z, giro, extra = {}) => ({ x, y, z, giro, sentado: 0, inclina: 0.02, ...aC(0, 0.04), ...NADA, manoI: MANO_I0.slice(), codoI: [1, -0.6, -0.2], manoD: MANO_D0.slice(), codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, ...extra });
const cara = (o) => ({ ojos: { abiertos: 1, x: 0, y: 0, feliz: 0, ...(o.ojos || {}) }, cejas: { alto: 0.1, ang: 0, ...(o.cejas || {}) }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1, ...(o.boca || {}) } });
const sonr = (s = 0.5, f = 0.25) => cara({ ojos: { feliz: f }, cejas: { alto: 0.25 }, boca: { sonrisa: s, ancho: 1.05 } });
// la altura del piso en el portal según z (vereda 0, escalón 0,2, plataforma 0,4)
const pisoPT = (z) => (z < 0.56 ? PLAT : z < 0.87 ? PLAT / 2 : 0);
// ---------- Diego ----------
function poseDiego(t, pa) {
  const lug = LUGAR(pa); let pr;
  if (lug === "pt" && t < P1) {
    if (t < T.p4) {
      // P1 y P3: de pie en la plataforma, mirando a la pareja (de 3/4 a la cámara)
      pr = pie(PD.x, PLAT, PD.z, -0.45, sonr(0.55, 0.3)); pr.cabeza = { giro: -0.25, asiente: 0.04, ladea: 0.03 }; pr.ojos.x = -0.35;
      if (t < 0.5) { pr.manoD = lerpV([-0.18, 0.02, 0.16], MANO_D0, sube(t, 0.15, 0.3)); }   // el celular al bolsillo
      if (t >= T.yaViene - 0.1 && t < T.p2) { const w = Math.sin((t - T.yaViene) * 9) * 0.03; pr.manoI = [0.3, 0.3 + w, 0.32]; pr.codoI = [1, -0.5, -0.1]; }   // "tranqui"
      if (pa === "P3") {
        const baja = sube(t, T.p3 + 0.15, 0.4);
        pr.manoD = lerpV([-0.2, 0.66, 0.08], MANO_D0, baja); pr.codoD = [-1, -0.2, -0.1];
        if (t >= T.seVan) Object.assign(pr, saludo(t, "I", 0.8));
        pr.cabeza = { giro: -0.35, asiente: 0.04, ladea: 0.04 };
      }
    } else if (t < T.p5) {
      // P4: sentado en el borde de la plataforma, los codos en las rodillas; mira a Romina cuando llega
      pr = pie(PTX + 0.0, PLAT - 0.55, 0.45, 0.12, cara({ ojos: { abiertos: 0.9 }, boca: { sonrisa: 0.05 } }));
      pr.sentado = 1; pr.inclina = 0.22; pr.manoI = [0.14, 0.02, 0.4]; pr.manoD = [-0.14, 0.02, 0.4]; pr.codoI = [1, -0.6, 0.2]; pr.codoD = [-1, -0.6, 0.2];
      const mira = sube(t, T.r3 - 0.3, 0.35);
      pr.cabeza = { giro: lerp(0.0, 0.62, mira), asiente: lerp(0.18, 0.04, mira), ladea: 0.02 }; pr.ojos.x = 0.5 * mira;
      if (pa === "P4d" || pa === "P4g") { pr.cabeza = { giro: 0.55, asiente: 0.02, ladea: 0 }; pr.ojos = { abiertos: 0.82, x: 0.45, y: 0, tension: 0, feliz: 0 }; pr.cejas = { alto: 0.05, ang: 0, asim: t >= T.d4 - 0.1 ? 0.35 : 0 }; pr.boca = { sonrisa: 0.02, abierta: 0, ancho: 0.96 }; }
    } else {
      // P5: de pie frente al portal (de espaldas a la calle); P5c: se da vuelta hacia Romina
      pr = pie(PTX - 0.28, PLAT, 0.32, Math.PI + 0.15, cara({ ojos: { abiertos: 1 }, cejas: { alto: 0.4 }, boca: { sonrisa: 0.05 } }));
      pr.cabeza = { giro: 0, asiente: -0.05, ladea: 0 };
      if (pa === "P5c") { const u = sube(t, T.p5c, 0.25); pr.giro = lerp(Math.PI + 0.15, -1.15, u) ; pr.cabeza = { giro: 0.3 * u, asiente: 0.02, ladea: 0.02 }; pr.ojos = { abiertos: 1, x: 0.5, y: 0 }; pr.cejas = { alto: 0.55, ang: 0.1 }; }
    }
  } else if (lug === "pt") {
    // Q3: el mismo lugar del cuadro 0; levanta la llave en "Acá."; abre el portal
    pr = pie(PD.x, PLAT, PD.z, -0.45, sonr(0.7, 0.4)); pr.cabeza = { giro: -0.25, asiente: 0.03, ladea: 0.04 }; pr.ojos.x = -0.35;
    const up = sube(t, T.levanta, 0.25) * (1 - sube(t, T.abre2 - 0.25, 0.25));
    pr.manoD = lerpV(MANO_D0, [-0.3, 0.6, 0.3], up); pr.codoD = [-1, -0.4, -0.1];
    if (t >= T.abre2 - 0.25) { const u = sube(t, T.abre2 - 0.25, 0.3); pr.giro = lerp(-0.45, 2.6, u); pr.x = lerp(PD.x, PTX + 0.5, u); pr.manoI = lerpV(MANO_I0, [0.3, 0.32, 0.35], u); }
  } else if (lug === "of") {
    if (pa === "Q1" || pa === "Q1i") {
      pr = { ...pie(DG.x, -0.08, DG.z, 0, sonr(0.45, 0.25)), sentado: 1, inclina: 0.06, ...BRAZOS.celular };
      pr.cabeza = { giro: 0.05, asiente: 0.32, ladea: 0.03 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.7, feliz: 0.2 };
    } else if (pa === "Q2s" || pa === "Q2si") {
      pr = pie(TAB.x + 0.62, 0, -1.92, Math.PI + 0.35, sonr(0.4, 0.2)); pr.cabeza = { giro: 0.1, asiente: -0.15, ladea: 0 };
      diego.poner({ ...pr, t });
      const g = mundo(tablero, ganchoTab[I_PTC]), tb = mundo(tablet, V3(0, 0, 0.03));
      const u1 = sube2(t, T.q2s, T.saca), u2 = sube2(t, T.saca + 0.05, T.escanea2);
      pr.manoD = lerpV(lerpV(MANO_D0, aCuerpo(diego, g.add(V3(0, -0.03, 0.05))), u1), aCuerpo(diego, tb.add(V3(0, -0.02, 0.1))), u2); pr.codoD = [-1, -0.3, -0.2];
    } else if (pa === "Q4" || pa === "Q4d") {
      const u = sube2(t, T.q4, T.q4 + 0.85);
      pr = pie(lerp(-0.55, 1.22, u), 0, lerp(2.3, 1.4, u), lerp(1.9, 1.3, sube(t, T.q4 + 0.6, 0.3)), sonr(0.6, 0.35));
      pr.paso = 1 - sube(t, T.q4 + 0.65, 0.2); pr.pasoVel = 10;
      pr.cabeza = { giro: 0.1, asiente: 0.02, ladea: 0.03 }; pr.manoD = [-0.27, 0.12, 0.2]; pr.codoD = [-1, -0.6, -0.1];
      if (t >= T.d6 - 0.1) { Object.assign(pr, sonr(0.75, 0.45)); pr.cejas = { alto: 0.45, ang: 0, asim: 0.3 }; }
    } else return null;
  } else return null;
  bocaVoz(pr, t, T.d1, ENV.d1, 0.5); bocaVoz(pr, t, T.d3, ENV.d3, 0.5); bocaVoz(pr, t, T.d4, ENV.d4, 0.45);
  bocaVoz(pr, t, T.d5, ENV.d5, 0.5); bocaVoz(pr, t, T.d6, ENV.d6, 0.5);
  return pr;
}
// ---------- Romina ----------
function poseRomina(t, pa) {
  const lug = LUGAR(pa); let pr;
  if (lug === "ca") {
    pr = pie(PRO.x, 0, PRO.z, 0.2, cara({ ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.2 }, boca: { sonrisa: 0.25 } }));
    pr.manoI = [0.1, 0.3, 0.3]; pr.codoI = [0.7, -0.8, -0.3];                      // el celular en altavoz, a la altura del pecho
    pr.manoD = [-0.3, 0.6, 0.3]; pr.codoD = [-1, -0.4, -0.2];                     // el llavero en alto, al costado de la cara
    pr.cabeza = { giro: -0.35, asiente: 0.05, ladea: 0.04 }; pr.ojos.x = -0.5;
    if (t < P1) {
      Object.assign(pr, cara({ ojos: { abiertos: 0.95, x: -0.55, y: 0.05 }, cejas: { alto: 0.15, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.9 } }));
      if (t >= T.d2 && t < T.r2) { pr.cejas = { alto: 0.6, ang: 0 }; pr.boca = { sonrisa: 0.45, ancho: 1.02 }; }
      if (t >= T.r2) {
        // la etiqueta en alto, la cabeza ladeada; mira la etiqueta, la calle, la etiqueta
        const calle = sube(t, T.r2 + 0.55, 0.25) * (1 - sube(t, T.r2 + 1.25, 0.25));
        pr.manoD = [-0.27, 0.68, 0.33]; pr.cabeza = { giro: lerp(-0.32, 0.6, calle), asiente: 0.03, ladea: 0.16 }; pr.ojos.x = lerp(-0.5, 0.55, calle);
        pr.cejas = { alto: 0.35, ang: 0.45 };
      }
    } else {
      Object.assign(pr, sonr(0.55, 0.3));
      if (t < T.q1be) { pr.cabeza = { giro: 0.1, asiente: 0.3, ladea: 0.04 }; pr.ojos = { abiertos: 0.9, x: 0.2, y: -0.6, feliz: 0.2 }; pr.manoD = [-0.25, 0.1, 0.22]; }
      else { pr.cabeza = { giro: -0.3, asiente: 0.02, ladea: 0.08 }; pr.ojos = { abiertos: 1, x: -0.45, y: 0.05, feliz: 0.45 }; pr.boca = { sonrisa: 0.8, ancho: 1.1 }; pr.cejas = { alto: 0.45, ang: 0 }; }
    }
  } else if (lug === "pt" && t < P1) {
    if (t < T.p4) return null;
    if (t < T.p5) {
      // P4: llega corriendo por la derecha con el llavero en alto; se frena al lado del escalón, mirando a Diego
      const u = sube2(t, T.p4, T.r3 + 0.15);
      pr = pie(lerp(PRP.x + 2.4, PRP.x, u), 0, lerp(PRP.z + 0.2, PRP.z, u), lerp(-1.5, -0.95, sube(t, T.r3, 0.3)), cara({ ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.35, ancho: 1 } }));
      pr.paso = 1 - sube(t, T.r3 - 0.05, 0.2); pr.pasoVel = 15; pr.inclina = 0.08 * pr.paso;
      pr.manoD = [-0.22, 0.82, 0.22]; pr.codoD = [-1, -0.2, -0.1]; pr.manoI = [0.22, 0.18, 0.12];
      pr.cabeza = { giro: t >= T.yEllos ? lerp(-0.1, 0.55, sube(t, T.yEllos, 0.3)) : -0.1, asiente: 0.0, ladea: 0.03 };
      if (t >= T.d3) { pr.manoD = lerpV([-0.22, 0.82, 0.22], [-0.27, 0.5, 0.25], sube(t, T.d3, 0.3)); pr.cabeza = { giro: -0.12, asiente: 0.05, ladea: 0.03 }; pr.cejas = { alto: 0.35, ang: 0.4 }; pr.boca = { sonrisa: 0.0, ancho: 0.95 }; }
      if (t >= T.r4 - 0.1) { Object.assign(pr, cara(CARA.esperanza)); pr.cejas = { alto: 0.75, ang: 0.45 }; pr.cabeza = { giro: -0.2, asiente: 0.0, ladea: 0.08 }; }
      if (pa === "P4g") { pr.cejas = { alto: 0.4, ang: 0.6 }; pr.boca = { sonrisa: -0.1, ancho: 0.9 }; pr.ojos = { abiertos: 0.85, x: -0.3, y: 0 }; }
    } else {
      // P5: en la plataforma, de cara al portal; P5c: se da vuelta hacia Diego y baja el llavero despacio
      pr = pie(PTX + 0.38, PLAT, 0.42, Math.PI - 0.2, cara({ ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.05 } }));
      pr.manoD = [-0.27, 0.5, 0.25]; pr.codoD = [-1, -0.4, -0.2];
      if (pa === "P5c") { const u = sube(t, T.p5c, 0.25), b = sube(t, T.p5c + 0.15, 0.45); pr.giro = lerp(Math.PI - 0.2, 1.15, u); pr.cabeza = { giro: -0.3 * u, asiente: 0.03, ladea: -0.05 }; pr.ojos = { abiertos: 1, x: -0.5, y: 0 }; pr.manoD = lerpV([-0.27, 0.5, 0.25], [-0.28, -0.04, 0.1], b); pr.cejas = { alto: 0.6, ang: 0.3 }; }
    }
  } else if (lug === "of") {
    if (pa === "Q2" || pa === "Q2i") {
      pr = pie(TAB.x + 0.62, 0, -1.92, Math.PI + 0.35, sonr(0.45, 0.25)); pr.cabeza = { giro: 0.1, asiente: -0.15, ladea: 0 };
      romina.poner({ ...pr, t });
      const g = mundo(tablero, ganchoTab[I_PTC]), tb = mundo(tablet, V3(0, 0, 0.03));
      const u1 = sube2(t, T.q2, T.escanea), u2 = sube2(t, T.escanea + 0.06, T.cuelga);
      pr.manoD = lerpV(lerpV([-0.22, 0.25, 0.25], aCuerpo(romina, tb.add(V3(0, -0.02, 0.1))), u1), aCuerpo(romina, g.add(V3(0, -0.03, 0.05))), u2); pr.codoD = [-1, -0.3, -0.2];
      if (t >= T.cuelga + 0.1) pr.manoD = lerpV(pr.manoD, MANO_D0, sube(t, T.cuelga + 0.1, 0.3));
    } else if (pa === "Q4" || pa === "Q4d") {
      pr = { ...pie(RO.x, -0.08, RO.z, -Math.PI / 2, cara(CARA.esperanza)), sentado: 1, inclina: 0.04 };
      pr.manoI = [0.2, 0.32, 0.36]; pr.manoD = [-0.2, 0.32, 0.36];
      const u = sube(t, T.q4 + 0.3, 0.35); pr.cabeza = { giro: lerp(0.0, 0.85, u), asiente: lerp(0.15, 0.0, u), ladea: 0.05 }; pr.ojos.x = 0.5 * u;
      if (t >= T.d6 + 0.3) { Object.assign(pr, sonr(0.8, 0.5)); pr.cabeza = { giro: 0.85, asiente: 0, ladea: 0.06 }; pr.cejas = { alto: 0.6, ang: 0 }; }
    } else return null;
  } else return null;
  bocaVoz(pr, t, T.r1, ENV.r1, 0.5); bocaVoz(pr, t, T.r2, ENV.r2, 0.5); bocaVoz(pr, t, T.r3, ENV.r3, 0.5); bocaVoz(pr, t, T.r4, ENV.r4, 0.5);
  bocaVoz(pr, t, T.r5, ENV.r5, 0.5); bocaVoz(pr, t, T.r4b, ENV.r4, 0.5);
  return pr;
}
// ---------- Ana y Martín ----------
function poseAna(t, pa) {
  if (LUGAR(pa) !== "pt" || (t >= T.p4 && t < P1)) return null;
  const pr = pie(PANA.x, 0, PANA.z, 0.55, sonr(0.35, 0.15)); pr.cabeza = { giro: 0.55, asiente: 0.02, ladea: 0.04 }; pr.ojos.x = 0.6;
  pr.manoI = [0.09, 0.3, 0.26]; pr.manoD = [-0.11, 0.24, 0.26]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];   // la carpeta contra el pecho
  if (t < P1) {
    pr.cejas = { alto: 0.35, ang: 0.15 };
    if (pa === "P3") {
      if (t < T.seVan) { pr.manoD = lerpV([-0.11, 0.24, 0.26], [-0.25, 0.42, 0.38], sube(t, T.a2 + 0.1, 0.25)); Object.assign(pr, { boca: { sonrisa: 0.25, abierta: 0, ancho: 1 }, cejas: { alto: 0.45, ang: 0.5 } }); }
      else { const u = sube2(t, T.seVan, T.seVan + 1.6); pr.giro = lerp(0.55, -1.45, sube(t, T.seVan, 0.3)); pr.x = lerp(PANA.x, PANA.x - 2.6, u); pr.z = lerp(PANA.z, PANA.z + 0.4, u); pr.paso = 1; pr.cabeza = { giro: 0.7, asiente: 0, ladea: 0.03 }; Object.assign(pr, saludo(t, "D", 0.6)); }
    }
  } else if (t >= T.entran - 0.1) {
    const u = sube2(t, T.entran - 0.1, T.entran + 0.9);
    pr.giro = lerp(0.55, 2.4, sube(t, T.entran - 0.1, 0.25)); pr.x = lerp(PANA.x, PTX - 0.2, u); pr.z = lerp(PANA.z, 0.25, u); pr.y = pisoPT(pr.z) * 0.95; pr.paso = 1 - sube(t, T.entran + 0.8, 0.2);
  }
  bocaVoz(pr, t, T.a1, ENV.a1, 0.55); bocaVoz(pr, t, T.a2, ENV.a2, 0.5); bocaVoz(pr, t, T.a1b, ENV.a1, 0.55);
  return pr;
}
function poseMartin(t, pa) {
  if (LUGAR(pa) !== "pt" || (t >= T.p4 && t < P1)) return null;
  const pr = pie(PMAR.x, 0, PMAR.z, 0.65, sonr(0.2, 0.1)); pr.cabeza = { giro: 0.4, asiente: 0.04, ladea: 0.02 };
  const reloj = (a, b) => sube(t, a, 0.25) * (1 - sube(t, b, 0.25));
  const r = t < P1 ? Math.max(reloj(0.0, 1.6), pa === "P3" ? reloj(T.p3, T.seVan) : 0) : 0;
  if (r > 0) { pr.manoI = lerpV(MANO_I0, [0.06, 0.42, 0.34], r); pr.codoI = [1, -0.4, -0.2]; pr.manoD = lerpV(MANO_D0, [-0.02, 0.4, 0.4], r); pr.cabeza = { giro: lerp(0.4, 0.1, r), asiente: lerp(0.04, 0.42, r), ladea: 0 }; pr.ojos = { abiertos: 0.85, x: 0, y: -0.6 * r }; pr.cejas = { alto: 0.1, ang: 0.3 * r }; }
  if (t < P1 && pa === "P3" && t >= T.seVan) { const u = sube2(t, T.seVan - 0.1, T.seVan + 1.5); pr.giro = lerp(0.65, -1.45, sube(t, T.seVan - 0.1, 0.3)); pr.x = lerp(PMAR.x, PMAR.x - 2.6, u); pr.z = lerp(PMAR.z, PMAR.z + 0.3, u); pr.paso = 1; }
  if (t >= P1 && t >= T.entran - 0.1) { const u = sube2(t, T.entran, T.entran + 1.0); pr.giro = lerp(0.65, 2.3, sube(t, T.entran - 0.1, 0.25)); pr.x = lerp(PMAR.x, PTX - 0.75, u); pr.z = lerp(PMAR.z, 0.55, u); pr.y = pisoPT(pr.z) * 0.95; pr.paso = 1 - sube(t, T.entran + 0.9, 0.2); Object.assign(pr, sonr(0.5, 0.3)); }
  return pr;
}
// ---------- Ramón ----------
function poseRamon(t, pa) {
  if (LUGAR(pa) !== "pt") return null;
  if (t < P1 && t < T.p5) return null;
  if (t >= P1 && t < T.abre2 - 0.2) return null;
  let pr;
  if (t < P1) {
    pr = pie(PRA.x, PLAT, PRA.z, 0.15, cara({ ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.7, ang: 0.15 }, boca: { sonrisa: 0.6, ancho: 1.08 } }));
    const ab = sube2(t, T.abre - 0.05, T.abre + 0.45);
    pr.manoI = lerpV([0.24, 0.3, 0.38], [0.3, 0.2, 0.25], ab); pr.codoI = [1, -0.5, -0.1];
    pr.manoD = [-0.27, 0.22, 0.12]; pr.codoD = [-1, -0.6, -0.2];   // la escoba
    pr.z = lerp(PRA.z - 0.25, PRA.z, ab);
    pr.cabeza = { giro: t >= T.ra ? -0.1 : 0.15, asiente: 0.02, ladea: 0.05 }; pr.ojos.x = t >= T.ra ? -0.1 : 0.2;
    if (t >= T.yoTengo) { pr.cabeza = { giro: 0.05, asiente: -0.02, ladea: -0.06 }; pr.boca = { sonrisa: 0.75, ancho: 1.12 }; pr.cejas = { alto: 0.85, ang: 0.1 }; }
    if (pa === "P5c") { pr.cabeza = { giro: 0.0, asiente: 0, ladea: 0.04 }; pr.boca = { sonrisa: 0.7, ancho: 1.1 }; }
  } else {
    // Q3: al fondo del hall, saluda con la escoba
    pr = pie(PTX + 0.35, PLAT, -3.0, -0.15, sonr(0.7, 0.4)); pr.cabeza = { giro: -0.1, asiente: 0, ladea: 0.05 };
    pr.manoD = [-0.27, 0.22, 0.12]; Object.assign(pr, saludo(t, "I", 0.9));
  }
  bocaVoz(pr, t, T.ra, ENV.ra, 0.5);
  return pr;
}
// ---------- Silvana (Q4 al fondo; el cierre a cámara) ----------
function poseSilvana(t, pa) {
  if (!(pa === "Q4" || pa === "Q4d" || pa === "Z" || pa === "Q1" || pa === "Q2" || pa === "Q2s")) return null;
  const pr = { ...pie(SIL.x, -0.08, SIL.z, 0, sonr(0.55, 0.3)), sentado: 1, inclina: 0.03, manoI: [0.2, 0.32, 0.36], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.32, 0.36], codoD: [-1, -0.6, -0.2] };
  pr.cabeza = { giro: -0.45, asiente: 0.1, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.4, y: -0.1, feliz: 0.2 };
  if (pa === "Z") { pr.cabeza = { giro: -0.04, asiente: 0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.25, ang: 0 }; pr.inclina = 0.06; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; pr.manoI = [0.16, 0.34, 0.4]; pr.manoD = [-0.16, 0.34, 0.4]; }
  bocaVoz(pr, t, T.s1, ENV.s1, 0.45);
  return pr;
}
