// =====================================================================================================
// LAS TARJETAS: burbujas y rótulos
// =====================================================================================================
const ROJO = { fondo: "#a9483f", borde: C.cr };
const VERDE = { fondo: "#5ce611", borde: C.navy };
// la burbuja sobre un inserto: con una franja navy arriba que dice quién habla
function globoDe(lineas, px, quien, K = 76) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(an + px * 1.2, 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 50); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
const GL = {
  cuota: crearGlobo(["la cuota"], 100, { tinta: "#fff7f0", fondo: "#a9483f" }),
  l2: crearGlobo(["¿Diez [qué?]"], 88),
  mu1: crearGlobo(["La cuo…"], 92, { tinta: "#fff7f0", fondo: "#a9483f" }), mu2: crearGlobo(["[¡La espalda!]"], 86), mu3: crearGlobo(["La…"], 100, { tinta: "#fff7f0", fondo: "#a9483f" }),
  l4a: crearGlobo(["Mauro…"], 92), l4: crearGlobo(["¿no eran", "[diez?]"], 92),
  m5: crearGlobo(["Diez días que", "venció {la cuota.}"], 84), l6: crearGlobo(["¿Y por qué no", "[me dijiste?]"], 88),
  m7a: crearGlobo(["Te dije."], 100), m7: crearGlobo(["Entre la nueve", "[y la diez.]"], 100),
  g8: crearGlobo(["Mauro, ¿yo estoy", "[al día?]"], 82), m9a: crearGlobo(["Por las dudas…"], 86), m9: crearGlobo(["Por las dudas,", "[hacé diez.]"], 88),
  plata: crearRotulo([["11 cuotas sin marcar", "#efeee5", 62], ["$ 20.900", "#efeee5", 150], ["¿Pagaron? Ni idea", "#efeee5", 70]], 56, ROJO),
  l10a: globoDe(["Vence el diez."], 84, "Leandro"), l10: globoDe(["Listo, [pagada.]"], 84, "Leandro"),
  aviso: crearRotulo([["El aviso sale solo,", "#0b1220", 62], ["3 días antes", "#0b1220", 84]], 60, VERDE),
  g11a: globoDe(["[Qué amable.]"], 88, "Graciela"), g11: crearGlobo(["Ni parece", "[que debo.]"], 100),
  recuerda: crearRotulo([["Al que se le pasa,", "#0b1220", 62], ["se lo recuerda solo", "#0b1220", 72]], 60, VERDE),
  pago13: crearRotulo([["Graciela", "#0b1220", 58], ["Pagada ✓", "#0b1220", 96]], 60, VERDE),
  m12a: crearGlobo(["Diez."], 100), m12: crearGlobo(["[Descansá.]"], 92),
  m15a: crearGlobo(["Con la cuota, [sí.]"], 84), m15: crearGlobo(["Con las sentadillas,", "{no.}"], 84), listo: crearGlobo(["[Listo.]"], 100),
};
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// EL LUGAR DEL NÚMERO en el cuadro: siempre el mismo
const NPX = { x: 540, y: 584, alto: 252 };

// =====================================================================================================
// PLANOS: [nombre, inicio, claves [t, px, py, pz, mx, my, mz, fov]] · Q4 usa EXACTAMENTE la cámara de P1, y Q5 la de P4
// =====================================================================================================
const PLANOS = [];
const CAM_A = [0.01, 1.42, 4.5, 0.01, 1.44, 0, 44];         // el plano a dos (P1, P2, Q4)
const CAM_AM = [0.0, 1.42, 4.3, 0.0, 1.44, 0, 43.5];     // push-in corto a Mauro en la pausa
const CAM_B = [-3.03, 1.3, 4.2, -3.07, 1.26, 0, 43.5];       // el banco
const CAM_BM = [-2.9, 1.5, 2.35, -2.55, 1.46, 0, 39];     // medio de Mauro
const CAM_BL = [-3.1, 1.25, 2.75, -3.38, 1.24, 0.1, 40];       // medio de Leandro
const CAM_C = [3.26, 1.42, 4.3, 3.26, 1.42, 0, 44];         // Graciela en primer término, Mauro detrás (P4, Q5)
const CAM_CM = [2.98, 1.46, 1.9, 2.74, 1.42, -0.95, 38];   // medio de Mauro
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  P("P1", 0, [[0, ...CAM_A], [fin("l2") - 0.05, ...CAM_A], [T.abre + 0.12, ...CAM_AM], [T.m3 - 0.04, ...CAM_AM], [T.n11 + 0.28, ...CAM_A], [T.p2, ...CAM_A]]);
  P("P2", T.p2, [[T.p2, ...CAM_A]]); P("P2b", T.p2b, [[T.p2b, ...L2(CAM_A, CAM_AM, 0.22)]]); P("P2c", T.p2c, [[T.p2c, ...L2(CAM_A, [0.0, 1.42, 4.1, 0.0, 1.44, 0, 43], 0.3)], [T.p3, ...L2(CAM_A, [0.0, 1.42, 4.1, 0.0, 1.44, 0, 43], 0.55)]]);
  P("P3", T.p3, [[T.p3, ...CAM_B], [T.p3m, CAM_B[0], CAM_B[1], CAM_B[2] - 0.15, ...CAM_B.slice(3)]]);
  P("P3m", T.p3m, [[T.p3m, ...CAM_BM], [T.p3l, CAM_BM[0], CAM_BM[1], CAM_BM[2] - 0.12, ...CAM_BM.slice(3)]]);
  P("P3l", T.p3l, [[T.p3l, ...CAM_BL], [T.p3d, CAM_BL[0], CAM_BL[1], CAM_BL[2] - 0.08, ...CAM_BL.slice(3)]]);
  P("P3d", T.p3d, [[T.p3d, ...CAM_B], [T.p3e, CAM_B[0], CAM_B[1], CAM_B[2] - 0.12, ...CAM_B.slice(3)]]);
  P("P3e", T.p3e, [[T.p3e, CAM_BM[0], CAM_BM[1], CAM_BM[2] + 0.12, ...CAM_BM.slice(3)], [T.p4, CAM_BM[0] - 0.05, CAM_BM[1], CAM_BM[2] - 0.08, CAM_BM[3] - 0.05, ...CAM_BM.slice(4)]]);   // (r1) corte seco en "Entre"
  P("P4", T.p4, [[T.p4, ...CAM_C]]); P("P4i", T.p4i, [[T.p4i, ...CAM_C]]);
  P("P4m", T.p4m, [[T.p4m, ...CAM_CM], [T.p4g, CAM_CM[0], CAM_CM[1], CAM_CM[2] - 0.15, ...CAM_CM.slice(3)]]);
  P("P4g", T.p4g, [[T.p4g, ...CAM_C]]);
  P("Q1", P2, [[P2, -3.02, 1.35, 4.08, -3.07, 1.24, 0, 42], [T.q1i, -3.02, 1.35, 3.93, -3.07, 1.22, 0, 42]]);
  P("Q1i", T.q1i, [[T.q1i, ...CAM_B]]); P("Q2i", T.q2i, [[T.q2i, ...CAM_C]]);
  P("Q2g", T.q2g, [[T.q2g, 3.28, 1.4, 2.7, 3.28, 1.32, 0, 41], [T.q3, 3.28, 1.4, 2.5, 3.28, 1.32, 0, 41]]);
  P("Q3", T.q3, [[T.q3, TAB.x - 0.1, 1.46, -0.3, TAB.x, 1.24, TAB.z, 42], [T.q3 + 0.42, TAB.x, 1.42, -0.96, TAB.x, 1.285, TAB.z, 42], [T.q4, TAB.x, 1.42, -1.0, TAB.x, 1.285, TAB.z, 42]]);
  P("Q4", T.q4, [[T.q4, ...CAM_A]]);
  P("Q5", T.q5, [[T.q5, ...CAM_C]]);
  P("Q5m", T.q5m, [[T.q5m, 3.0, 1.46, 1.95, 2.88, 1.42, -0.95, 39], [T.q5g, 3.0, 1.46, 1.82, 2.87, 1.42, -0.95, 39]]);
  P("Q5g", T.q5g, [[T.q5g, ...CAM_C]]);
  P("C", T.c, [[T.c, 0.0, 1.45, 4.9, 0.0, 1.0, 0, 44], [DUR, 0.0, 1.45, 4.8, 0.0, 1.0, 0, 44]]);
}
const fin = (k) => T[k] + LEN[k];
armarPlanos();
const ZONA = (pa) => (/^(P3|Q1)/.test(pa) ? "B" : /^(P4|Q2|Q3|Q5)/.test(pa) ? "C" : "A");
const INSERTO = { P4i: "P4i", Q1i: "Q1i", Q2i: "Q2i" };
// =====================================================================================================
// LUCES: la misma sala clara siempre; la sombra sigue a la zona
// =====================================================================================================
let zonaPuesta = "";
function luces(z) {
  if (z === zonaPuesta) return; zonaPuesta = z; const cx = { A: 0, B: -3, C: 3.2 }[z];
  scene.background.set(0xefeee5); scene.environmentIntensity = 0.42; cielo.color.set(0xfbf8f0); cielo.groundColor.set(0x8b8f96); cielo.intensity = 1.35; techoL.color.set(0xfff6e8); techoL.intensity = 1.55; relleno.intensity = 0.75; rim.intensity = 0.5; caraL.intensity = 0;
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
function ponerObjetos(t, pa) {
  const z = ZONA(pa);
  // la pesa rusa: en las dos manos de Leandro (derecha, no sigue la inclinación) o en el piso al lado del banco
  KETTLE.visible = z === "A" && t < T.c || pa.startsWith("P3") || pa === "Q1";
  if (z === "A" && t < T.c) { const a = puno(leandro, "I"), b = puno(leandro, "D"), m = a.clone().add(b).multiplyScalar(0.5); KETTLE.quaternion.setFromEuler(new THREE.Euler(leandro.cuerpo.rotation.x * 0.7, LA.giro, 0, "YXZ")); KETTLE.position.copy(m).sub(V3(0, 0.215, 0).applyQuaternion(KETTLE.quaternion)); }
  else if (KETTLE.visible) { KETTLE.position.set(-2.98, 0, 0.2); KETTLE.rotation.set(0, 0.5, 0); }
  // la mancuerna de Graciela
  MANC_G.visible = z === "C" && pa !== "P4i" && pa !== "Q2i" && pa !== "Q3";
  if (MANC_G.visible) { if (pa === "Q5g" && t > T.deja) { const u = eio(sg(t, T.deja, T.deja + 0.14)); MANC_G.position.copy(puno(graciela, "D")).lerp(_a.set(3.24, 0.52, -0.24), u); MANC_G.rotation.set(0, lerp(graciela.raiz.rotation.y + 1.15, 1.0, u), 0); } else { MANC_G.position.copy(puno(graciela, "D")); MANC_G.rotation.set(0, graciela.raiz.rotation.y + 1.15, 0); } }
  CAJON.visible = z === "C" && pa !== "Q3" && pa !== "Q2g";
  const cu = RELLENO[0].raiz.visible; MANCS.forEach((m, i) => { m.visible = cu; if (cu) { m.position.copy(puno(RELLENO[0], i ? "D" : "I")); m.rotation.set(0, RELLENO[0].raiz.rotation.y, 0); } });
  // el cuaderno: en las manos de Mauro (P4), cerrándose en la vuelta; en la parte 2, abajo de la tablet
  CUAD.visible = z === "C" && t < P1 && pa !== "P4i"; if (CUAD.visible) { const a = puno(mauro, "I"), b = puno(mauro, "D"), m = a.add(b).multiplyScalar(0.5).add(V3(0.0, 0.1, 0.02)); const ap = pa === "P4" ? 0.9 * eio(sg(t, T.g8 + 1.0, T.p4i - 0.05)) : pa === "P4m" ? 0.95 * (1 - eio(sg(t, T.cierra, T.cierra + 0.32))) : 0;
    abrirCuad(ap); CUAD.rotation.set(0, mauro.raiz.rotation.y + Math.PI, 0, "YXZ"); CUAD.rotation.order = "YXZ"; CUAD.rotation.x = 0.5; const w = V3(0.125 * (1 - ap), 0, 0).applyQuaternion(CUAD.quaternion); CUAD.position.copy(m).add(w); }
  TABLET.visible = CUAD2.visible = z === "C" && t >= P2; { const x = pa === "Q5m" ? 3.33 : pa === "Q3" ? TAB.x : 3.205; TABLET.position.x = CUAD2.position.x = x; }   // (r1) nunca detrás de una cabeza
  CEL_L.visible = pa === "Q1"; if (CEL_L.visible) celEnMano(CEL_L, leandro, "D", caraW(leandro).add(V3(0.05, 0.05, 0.25)));
  CEL_G.visible = pa === "Q2g"; if (CEL_G.visible) { const m = t >= T.pago13 ? celPago : celCuota, pm = CEL_G.userData.pantalla.material; if (pm.map !== m) { pm.map = m; pm.needsUpdate = true; } } if (CEL_G.visible) celEnMano(CEL_G, graciela, "I", caraW(graciela).add(V3(0.0, 0.05, 0.25)));
  BOTELLA.visible = pa === "C"; if (BOTELLA.visible) BOTELLA.position.copy(puno(leandro, "D")).add(V3(0, 0.03, 0.03));
  const c = cansancio(t); SUDOR.visible = c >= 0.5; for (const m of RUBOR) { m.color.set(0xe8968a).lerp(_col, c); m.opacity = lerp(0.55, 0.85, c); }
  PIEL_L.color.copy(PIEL_0).lerp(_colP, c * 0.42);
}
const _col = new THREE.Color(0xdc4a3a), _colP = new THREE.Color(0xe0705a);
const PIEL_L = leandro.cabeza.children.map((o) => o.material).find((m) => m && m.color && m.color.getHex() === ELENCO.leandro.piel) ?? new THREE.MeshStandardMaterial(), PIEL_0 = PIEL_L.color.clone();
