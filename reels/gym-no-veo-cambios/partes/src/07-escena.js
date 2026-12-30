// =====================================================================================================
// LAS TARJETAS: burbujas y rótulos
// =====================================================================================================
const ROJO = { fondo: "#a9483f", borde: C.cr };
const VERDE = { fondo: "#5ce611", borde: C.navy };
const GL = {
  n1a: crearGlobo(["No veo", "[cambios.]"], 118), n1: crearGlobo(["Mauro, vengo hace", "[cuatro meses.]"], 84),
  m2: crearGlobo(["¿Cuántas [veces]", "viniste?"], 86), n3: crearGlobo(["Cuatro [meses.]"], 86), m4: crearGlobo(["[¿Veces?]"], 104),
  n5: crearGlobo(["¿No las", "anotás", "[vos?]"], 82), m6: crearGlobo(["¿No las", "anotás", "[vos?]"], 82),
  m7: crearGlobo(["¿Y con cuánto", "[empezaste?]"], 86), n8: crearGlobo(["¿Con cuánto", "[empecé?]"], 86), m9: crearGlobo(["Con [menos.]"], 100),
  n10: crearGlobo(["¿No hay una", "[más liviana?]"], 90), n11: crearGlobo(["Capaz que no", "es [para mí.]"], 84), m12: crearGlobo(["¿Vos levantás", "[esto?]"], 96),
  plata: crearRotulo([["3 se fueron: «no veo cambios»", "#efeee5", 58], ["$ 68.400", "#efeee5", 158], ["menos por año", "#efeee5", 72]], 54, ROJO),
  n13a: crearGlobo(["¿Veinte?"], 100), n13: crearGlobo(["¿Eso se", "[anota?]"], 94), m14a: crearGlobo(["Eso,"], 100), m14: crearGlobo(["Eso,", "[sobre todo.]"], 94),
  celu: crearRotulo([["Cada entrenamiento,", "#0b1220", 72], ["en su celular", "#0b1220", 72]], 60, VERDE),
  panel: crearRotulo([["A quién felicitar", "#0b1220", 72], ["y a quién hablarle", "#0b1220", 72]], 60, VERDE),
  n15: crearGlobo(["Con [veinte.]"], 98), m16: crearGlobo(["¿Y [esa?]"], 104), n17: crearGlobo(["… [Cuarenta.]"], 102),
  histo: crearRotulo([["El espejo no lo muestra.", "#0b1220", 66], ["El historial, sí.", "#0b1220", 84]], 60, VERDE),
  n18: crearGlobo(["¿Y [vos] cuántas", "veces viniste?"], 84), m19: crearGlobo(["Todos los días."], 92), n20: crearGlobo(["¿A [entrenar?]"], 100), m21: crearGlobo(["¿Levantar la", "persiana [cuenta?]"], 88),
};
// las tildes de los meses (Q2)
const TIL = [0, 1, 2].map(() => crearTarjeta(150, 150, (x, w, h) => tilde(x, w / 2 - 2, h / 2 - 2, 84, "#0b1220", 24), { fondo: "#5ce611", borde: C.navy }));
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// =====================================================================================================
// PLANOS: [nombre, inicio, claves [t, px, py, pz, mx, my, mz, fov]]. CAM_E, "el espejo", es LA MISMA en P1, P3f, P4, Q1, Q2 y Q4
// =====================================================================================================
const PLANOS = [];
const CAM_E = [-0.1, 0.72, 4.32, -0.1, 1.27, 0, 44];                // baja y con la barra de lado a lado
const CAM_P1 = [-0.62, 0.85, 3.25, 0.2, 1.2, 0, 44];           // P1b: desde la izquierda, Nacho cerca y Mauro atrás
const CAM_J = [0.09, 1.05, 3.2, 0.09, 1.2, 0, 44];                 // P2 y Q4b: plano medio de los dos, el "40" entre medio
const CAM_P3 = [0.95, 0.7, 3.5, 0.25, 1.2, 0, 44];                 // P3: desde la derecha, más baja
const CAM_MA = [0.55, 1.5, 0.95, 0.68, 1.5, -0.95, 44];            // P3m: primer plano de Mauro
const CAM_P4 = [-0.75, 0.42, 3.3, 0.16, 1.16, 0, 46];               // P4: a ras del piso, la barra en primer término
const CAM_P4R = [0.3, 1.16, 3.6, 0.3, 1.16, 0, 44];
const CAM_P4T = [0.55, 0.36, 3.3, 0.12, 0.98, 0, 46];             // P4t: a ras del piso, del otro lado
const CAM_M12 = [-0.2, 1.4, 2.0, -0.2, 1.5, 0, 44];                // "¿Vos levantás esto?": él solo en el espejo
const CAM_40 = [0.09, 0.98, 2.95, 0.09, 1.08, 0, 44];                // la pausa de Q4: la cara de Nacho y el "40"
const CAM_D = [0.07, 1.27, 2.78, 0.07, 1.27, 0, 46];                 // Q5 y Q1b: los dos, de cerca
const CAM_Q1B = [0.3, 1.2, 2.9, 0.18, 1.22, 0, 46];               // Q1b: el pase del celular, con el "20" todavía en los apoyos
const GENERAL = (pa) => /^(P1|P3f|Q1|Q2|Q2b|Q2c|Q4)$/.test(pa);
const acerca = (c, d) => [c[0], c[1], c[2] - d, ...c.slice(3)];
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  P("P1", 0, [[0, ...CAM_E]]); P("P1b", T.p1b, [[T.p1b, ...CAM_P1], [T.p2, ...acerca(CAM_P1, 0.12)]]);
  P("P2", T.p2, [[T.p2, ...CAM_J], [T.p3, ...acerca(CAM_J, 0.12)]]);
  P("P3", T.p3, [[T.p3, ...CAM_P3], [T.p3m, ...acerca(CAM_P3, 0.1)]]); P("P3m", T.p3m, [[T.p3m, ...CAM_MA], [T.p3f, ...acerca(CAM_MA, 0.12)]]);
  P("P3f", T.p3f, [[T.p3f, ...CAM_E]]);
  P("P4", T.p4, [[T.p4, ...CAM_P4]]); P("P4r", T.p4r, [[T.p4r, ...CAM_P4R], [T.p4t, ...acerca(CAM_P4R, 0.2)]]);
  P("P4t", T.p4t, [[T.p4t, ...CAM_P4T], [T.p4u, ...acerca(CAM_P4T, 0.1)]]); P("P4u", T.p4u, [[T.p4u, ...CAM_M12], [P1, ...acerca(CAM_M12, 0.15)]]);
  P("Q1", P2, [[P2, ...CAM_E]]); P("Q1b", T.q1b, [[T.q1b, ...CAM_Q1B], [T.q1i, ...acerca(CAM_Q1B, 0.08)]]); P("Q1i", T.q1i, [[T.q1i, ...CAM_E]]);
  P("Q2", T.q2, [[T.q2, ...CAM_E]]); P("Q2b", T.q2b, [[T.q2b, ...CAM_E]]); P("Q2c", T.q2c, [[T.q2c, ...CAM_E]]);
  P("Q3", T.q3, [[T.q3, ...CAM_E]]);
  P("Q4", T.q4, [[T.q4, ...CAM_E]]); P("Q4b", T.q4b, [[T.q4b, ...CAM_J]]);
  P("Q4c", T.baja, [[T.baja, ...CAM_J]]);
  P("Q4d", T.q4d, [[T.q4d, 0.14, 1.25, 1.95, 0.21, 0.5, 0.4, 42], [T.q4e, 0.15, 1.22, 1.83, 0.215, 0.5, 0.4, 42]]);   // lo que ve: el "40" en su mano
  P("Q4e", T.q4e, [[T.q4e, ...CAM_40], [T.q4i, ...acerca(CAM_40, 0.12)]]);
  P("Q4i", T.q4i, [[T.q4i, ...CAM_E]]);
  P("Q5", T.q5, [[T.q5, ...CAM_D], [T.p5, ...CAM_D], [T.m21, ...acerca(CAM_D, 0.1)], [T.c, ...acerca(CAM_D, 0.16)]]);
  P("C", T.c, [[T.c, 0, 0.74, 4.45, 0, 0.74, 0, 44], [DUR, 0, 0.74, 4.38, 0, 0.74, 0, 44]]);
}
armarPlanos();
// =====================================================================================================
// LUCES: la misma sala clara siempre; la sombra sigue a la zona
// =====================================================================================================
{ const cx = 0;
  scene.background.set(PARED); scene.environmentIntensity = 0.42; cielo.color.set(0xfbf8f0); cielo.groundColor.set(0x8b8f96); cielo.intensity = 1.35; techoL.color.set(0xfff6e8); techoL.intensity = 1.55; relleno.intensity = 0.75; rim.intensity = 0.5; caraL.intensity = 0;
  techoL.position.set(cx + 1.8, 6.2, 4.4); techoL.target.position.set(cx, 0.6, -0.4); techoL.target.updateMatrixWorld();
  relleno.position.set(cx - 1.6, 2.2, 6); relleno.target.position.set(cx, 1.1, 0); relleno.target.updateMatrixWorld(); rim.position.set(cx - 2.5, 4, -2); rim.target.position.set(cx, 1, 0); scene.add(rim.target); rim.target.updateMatrixWorld();
}
// =====================================================================================================
// LOS OBJETOS, POR TIEMPO
// =====================================================================================================
const _a = new THREE.Vector3(), _q = new THREE.Quaternion(), _o3 = new THREE.Object3D();
const puno = (per, lado) => { per.raiz.updateMatrixWorld(true); return per.mano(lado).localToWorld(V3(0, -0.075, 0.0)); };
function celEnMano(cel, per, lado, mira, alto = 0.1) { cel.position.copy(puno(per, lado)).add(V3(0, alto, 0.03)); _o3.position.copy(cel.position); _o3.lookAt(mira); cel.quaternion.copy(_o3.quaternion); }
const caraW = (per) => { per.cabeza.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.25, 0.3)); };
function ponerObjetos(t, pa, B) {
  BARRAS[40].userData.parches[0].visible = pa !== "P1b" && pa !== "P4";   // ahí el cilindro izquierdo sale cortado: sin medio número
  TAPA_R.visible = pa === "P4r"; if (TAPA_R.visible) TAPA_R.position.set(mauro.raiz.position.x, 0.42, mauro.raiz.position.z - 0.06);
  for (const k in BARRAS) { const b = BARRAS[k], on = Number(k) === B.kg; b.visible = on; b.userData.apoyos.visible = on && Number(k) === 20 && pa !== "C"; if (on) { b.position.set(B.x, B.y, B.z); b.rotation.set(0, B.ry, B.rz, "YXZ"); b.userData.apoyos.position.set(BX, 0, BZ); } }
  for (const p of TODOS) { p.brazos.forEach((br, i) => { const l = i ? "D" : "I", a = p.raiz.visible && p.agarre && p.agarre[l], g = p.garras[i]; g.visible = !!a; br.mano.visible = !a; if (a) { g.position.copy(a.g); g.rotation.set(0, a.ry, a.rz, "YXZ"); } }); }
  // el ¡PUM!: saltan las mancuernas del fondo
  SALTAN.forEach((g, i) => { let y = 0; for (const [a, k] of [[T.pum, 1.2], [T.cae, 0.6]]) { const d = 0.26 + i * 0.07, u = sg(t, a + 0.02 + i * 0.03, a + 0.02 + i * 0.03 + d); if (u > 0 && u < 1) y = Math.max(y, 4 * u * (1 - u) * 0.1 * k); } g.position.y = y; });
  CEL.visible = pa === "Q1" || pa === "Q1b" || pa === "C"; if (pa === "Q1b") { CEL.position.copy(CELP); CEL.rotation.set(-0.1, -0.1, 0.05); } if (pa === "Q1") { CEL.position.copy(puno(mauro, "D")).add(V3(0, 0.1, 0.03)); CEL.rotation.set(-0.1, -0.25, 0.06); } if (pa === "C") { const m = puno(nacho, "I").add(puno(nacho, "D")).multiplyScalar(0.5); celEnMano(CEL, nacho, "I", caraW(nacho)); CEL.position.copy(m).add(V3(0, 0.08, 0.02)); }
  { const o = V3(...CAM_E.slice(0, 3)), d = V3(...CAM_E.slice(3, 6)).sub(o).normalize(); MARCO.visible = !(VER && LIMPIO) && GENERAL(pa); MARCO.position.copy(o).addScaledVector(d, MD); _o3.position.copy(MARCO.position); _o3.lookAt(o); MARCO.quaternion.copy(_o3.quaternion); }
  { let u = -1; for (const a of [0, P2, T.q4]) if (t >= a - (a ? 0 : 1) && t < a + 0.6) u = a ? sg(t, a, a + 0.6) : 0.3 + 0.7 * sg(t, 0, 0.5); BRILLO.visible = u >= 0 && u < 1 && MARCO.visible; BRILLO.position.copy(MARCO.position).add(V3(lerp(-0.75, 0.75, u), 0, -0.01)); }
  const c = cansancio(t, pa); SUDOR.visible = c >= 0.5; for (const m of RUBOR) { m.color.set(0xe8968a).lerp(_col, c); m.opacity = lerp(0.55, 0.85, c); }
  PIEL_N.color.copy(PIEL_0).lerp(_colP, c * 0.42);
}
const _col = new THREE.Color(0xdc4a3a), _colP = new THREE.Color(0xe0705a);
const PIEL_N = nacho.cabeza.children.map((o) => o.material).find((m) => m && m.color && m.color.getHex() === ELENCO.nachoGym.piel) ?? new THREE.MeshStandardMaterial(), PIEL_0 = PIEL_N.color.clone();
