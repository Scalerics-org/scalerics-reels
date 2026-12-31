// Perros 3D de Scalerics (veterinaria-vacunas, 17-11): el mismo lenguaje de juguete de personajes.js (formas
// redondeadas, color plano, ojos grandes con brillo). Todo es función pura de los parámetros: nada de azar ni relojes.
//
//   import { crearPerro, PERROS } from "./perro.js";
//   const toto = crearPerro(PERROS.toto); scene.add(toto.raiz);
//   toto.poner({ x: 0, z: 0, giro: 0, sentado: 1, cola: 0.8, orejas: 0.2, cabeza: { giro: 0.3 }, t });
//
// Coordenadas del perro: patas en y = 0, mira hacia +z, su izquierda es +x (como los personajes). Parado, la cruz
// queda a ~0,45 u; sentado, la cabeza llega a ~0,9 u (la cintura de un personaje).
// Pose (todo opcional):
//   x, y, z, giro                     posición y giro del perro entero
//   sentado, erguido, echado          0..1 (se mezclan en ese orden): sentado sobre las ancas; parado en dos patas;
//                                     echado (acostado con la cabeza levantada)
//   paso, pasoVel                     0..1 camina en el lugar (la fase es t); mover x/z aparte
//   cola                              0..1 cuánto (amplitud y frecuencia) bate la cola; colaAlta 0 metida..1 arriba
//   orejas                            0 gachas..1 alertas (la caída sigue caída, pero se mueve)
//   cabeza: { giro, asiente, ladea }  yaw, pitch (+ baja), roll (el ladeo de perro)
//   baja                              0..1 la cabeza baja hasta el piso (comer, empujar el plato); vete-racion
//   cejas                             -1 tristes (la punta de adentro arriba)..+1 sorprendidas
//   ojos: { x, y, abiertos }          mirada -1..1, párpado 0..1
//   pata                              0..1 levanta la pata delantera DERECHA hacia adelante (dar la pata)
//   pataA: [x, y, z]                  (opcional) dónde va la pata derecha cuando pata = 1, en el espacio del perro
//   apoyo: [x, y, z]                  (opcional) dónde apoya la pata izquierda cuando está erguido
//   bostezo                           0..1 bosteza (vete-cohetes)
//   cabOff                            [x, y, z] corre la cabeza (estirar el cuello, llegar con la nariz a un punto); vete-se-la-comio
//   muerde                            0..1 sostiene algo entre los dientes; vete-se-la-comio
//   masca                             0..1 mastica con la boca cerrada (la mandíbula y los cachetes, función de t); vete-la-pastilla
//   lame                              -1..1 la lengua pasa por el hocico de un lado al otro (null: no se ve); lameK 0..1 cuánto sale
//   labio                             0..1 abre apenas la boca para dejar caer algo (vete-la-pastilla)
//   panza                             0..1 más redondo; venda: true/false la venda de la pata delantera derecha
//   jadeo                             0..1 boca abierta con la lengua afuera (contento)
//   t                                 tiempo (cola, respiración, paso)
import * as THREE from "./vendor/three/three.module.js";

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const mat = (color, rough = 0.7, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });

export const PERROS = {
  // Toto: mestizo mediano caramelo, hocico, pecho, medias y punta de la cola crema; oreja derecha parada, izquierda caída
  toto: { color: 0xc8894a, claro: 0xefe6d6, oscuro: 0x9a6232, orejaD: "parada", orejaI: "caida", escala: 1, collar: 0x0b1220, chapita: 0xefeee5, mancha: true },
  // Coco: perro chico blanco, las dos orejas paradas
  coco: { color: 0xf4f1e8, claro: 0xffffff, oscuro: 0xd9d2c2, orejaD: "parada", orejaI: "parada", escala: 0.62, collar: 0x5ce611, chapita: 0xefeee5, mancha: false },
  // (vete-se-la-comio) Coco en primer plano: el mismo perrito blanco de orejas paradas, con el pelo en mechones, ojos con blanco
  // (se le ve para dónde mira), cejas tostadas y la cola de plumero
  cocoPro: { color: 0xf4efe3, claro: 0xfffdf6, oscuro: 0xd8cbb2, orejaD: "parada", orejaI: "parada", escala: 0.9, collar: 0x5ce611, chapita: 0x16243d, mancha: false, peludo: true },
  // Mora: cachorra negra (en brazos), las dos orejas caídas
  // (vete-guarderia) Simón: el perro grande de Walter, negro con pecho y medias crema, las dos orejas caídas
  simon: { color: 0x2b2726, claro: 0xe9dcc4, oscuro: 0x1a1716, orejaD: "caida", orejaI: "caida", escala: 1.3, collar: 0x365f28, chapita: 0xefeee5, mancha: false },
  // (vete-guarderia) los huéspedes de la guardería: Lola (gris claro), Negro (negro grande) y Pancho (crema)
  lola: { color: 0xa9adb3, claro: 0xf2f0ea, oscuro: 0x7c8087, orejaD: "parada", orejaI: "parada", escala: 0.8, collar: 0xc7655b, chapita: 0xefeee5, mancha: true },
  negro: { color: 0x3a3330, claro: 0x5a504a, oscuro: 0x241f1d, orejaD: "parada", orejaI: "caida", escala: 1.05, collar: 0x5ce611, chapita: 0xefeee5, mancha: false },
  pancho: { color: 0xe3c79a, claro: 0xf6ead3, oscuro: 0xc4a274, orejaD: "caida", orejaI: "caida", escala: 0.9, collar: 0x16243d, chapita: 0xefeee5, mancha: false },
  mora: { color: 0x2a2624, claro: 0x4a4440, oscuro: 0x1a1716, orejaD: "caida", orejaI: "caida", escala: 0.5, collar: 0xc7655b, chapita: 0xefeee5, mancha: false, cachorro: true, ojosClaros: true },
};

const G = {
  esf: new THREE.SphereGeometry(1, 28, 20),
  esfL: new THREE.SphereGeometry(1, 16, 12),
  cil: (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 14, 1); g.translate(0, 0.5, 0); return g; })(),   // de 0 a 1 en y
};
const _up = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3();
// pone un cilindro (G.cil) entre dos puntos, con radio r
function entre(m, a, b, r) {
  _d.copy(b).sub(a); const L = Math.max(1e-4, _d.length());
  m.position.copy(a); m.quaternion.setFromUnitVectors(_up, _d.normalize()); m.scale.set(r, L, r);
}
// (vete-se-la-comio) los mechones de pelo: gotas con punta, todas en una sola malla. lista: [px, py, pz, dx, dy, dz, ancho, largo, chato]
function mechones(lista, m) {
  const base = new THREE.LatheGeometry([[0, -0.12], [0.6, 0.0], [0.98, 0.24], [0.96, 0.5], [0.7, 0.76], [0.34, 0.93], [0, 1]].map(([r, y]) => new THREE.Vector2(r, y)), 9).toNonIndexed();
  const n = base.attributes.position.count, P = new Float32Array(n * 3 * lista.length), N = new Float32Array(n * 3 * lista.length);
  const g = new THREE.BufferGeometry(), mx = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), c = base.clone();
  lista.forEach(([px, py, pz, dx, dy, dz, w, l, k = 0.7], i) => {
    q.setFromUnitVectors(_up, v.set(dx, dy, dz).normalize()); mx.compose(new THREE.Vector3(px, py, pz), q, new THREE.Vector3(w, l, w * k));
    c.attributes.position.array.set(base.attributes.position.array); c.attributes.normal.array.set(base.attributes.normal.array); c.applyMatrix4(mx);
    P.set(c.attributes.position.array, i * n * 3); N.set(c.attributes.normal.array, i * n * 3);
  });
  g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N, 3));
  const o = new THREE.Mesh(g, m); o.castShadow = true; return o;
}
// rota (y, z) en x por el ángulo a (positivo levanta la punta delantera)
const rotX = (y, z, a) => [y * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - y * Math.sin(a)];

export function crearPerro(cfg) {
  const c = { ...PERROS.toto, ...cfg };
  const raiz = new THREE.Group();
  const esc = new THREE.Group(); esc.scale.setScalar(c.escala); raiz.add(esc);
  const M = {
    pelo: mat(c.color, 0.78), claro: mat(c.claro, 0.8), oscuro: mat(c.oscuro, 0.78),
    nariz: mat(0x141010, 0.22), ojo: mat(0x2a160c, 0.15), brillo: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    boca: mat(0x3a1b20, 0.6), lengua: mat(0xe0737e, 0.45), collar: mat(c.collar, 0.5), chapita: mat(c.chapita, 0.35, { metalness: 0.15 }),
    borde: mat(0x2a1c16, 0.5), blanco: mat(0xffffff, 0.25), iris: mat(0x4a2812, 0.2), ceja: mat(0xc09a63, 0.85), panuelo: mat(0xc7655b, 0.75), oreja: mat(0xd99a86, 0.75), curita: mat(0xefeee5, 0.8),
  };
  const mesh = (g, m, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; return o; };
  const K = c.cachorro ? { cab: 1.18, cuerpo: 0.85 } : c.peludo ? { cab: 1.22, cuerpo: 1 } : { cab: 1, cuerpo: 1 };

  // ---- el torso (pivote en la cadera) ----
  const torso = new THREE.Group(); esc.add(torso);
  const tc = K.cuerpo;
  torso.add(mesh(G.esf, M.pelo, 0, 0.03, 0.21, 0.165 * tc, 0.155 * tc, 0.3 * tc));          // el cuerpo
  torso.add(mesh(G.esf, M.claro, 0, -0.01, 0.37 * tc, 0.12 * tc, 0.13 * tc, 0.09 * tc));    // el pecho crema
  torso.add(mesh(G.esf, M.claro, 0, -0.07, 0.2, 0.11 * tc, 0.07 * tc, 0.22 * tc));          // la panza crema
  if (c.mancha) torso.add(mesh(G.esf, M.oscuro, 0.06, 0.13, 0.12, 0.09, 0.05, 0.12));       // una mancha más oscura en el lomo
  // la curita en el lomo (recién vacunado): un rectángulo crema con las dos puntas
  const curita = new THREE.Group(); curita.position.set(-0.05, 0.175 * tc, 0.24); curita.rotation.set(-0.08, 0, 0.32); torso.add(curita);
  curita.add(mesh(new THREE.BoxGeometry(0.12, 0.012, 0.045), M.curita)); curita.add(mesh(new THREE.BoxGeometry(0.035, 0.016, 0.04), mat(0xd9cdb8, 0.8)));
  // la cola: 5 tramos encadenados desde la base (arriba y atrás de la cadera), la punta crema
  const colaBase = new THREE.Group(); colaBase.position.set(0, 0.11, -0.06); torso.add(colaBase);
  const cola = []; let padre = colaBase;
  for (let i = 0; i < 5; i++) {
    const g = new THREE.Group(); g.position.set(0, i === 0 ? 0 : 0.055, 0); padre.add(g);
    const r = 0.032 - i * 0.003;
    g.add(mesh(new THREE.CapsuleGeometry(1, 1.3, 4, 12), i >= 4 ? M.claro : M.pelo, 0, 0.03, 0, r, 0.032, r));
    if (c.peludo && i > 0) { const w = [0, 0.036, 0.046, 0.05, 0.046][i], L = []; for (let k = 0; k < 7; k++) { const h = (k / 7) * 6.283 + i; L.push([Math.sin(h) * r * 0.6, 0.0, Math.cos(h) * r * 0.6, Math.sin(h) * 0.75, 1, Math.cos(h) * 0.75, w * 0.62, 0.085 + 0.012 * i, 0.8]); } g.add(mechones(L, i % 2 ? M.pelo : M.claro)); }
    cola.push(g); padre = g;
  }

  // ---- las patas: delanteras (hombro → pata, un cilindro y la pata crema); traseras (muslo + caña + pata) ----
  const patasD = [-1, 1].map((s) => {
    const caña = mesh(G.cil, M.pelo); esc.add(caña);
    const media = mesh(G.cil, c.peludo ? M.pelo : M.claro); esc.add(media);
    const pie = mesh(G.esf, M.claro, 0, 0, 0, 0.05, 0.035, 0.068); esc.add(pie);
    const deditos = [-1, 0, 1].map((k) => { const d = mesh(G.esfL, M.claro, 0, 0, 0, 0.02, 0.02, 0.022); esc.add(d); return [d, k]; });
    return { s, caña, media, pie, deditos };
  });
  const patasT = [-1, 1].map((s) => {
    const muslo = mesh(G.esf, M.pelo); esc.add(muslo);
    const caña = mesh(G.cil, M.pelo); esc.add(caña);
    const pie = mesh(G.esf, M.claro, 0, 0, 0, 0.05, 0.035, 0.075); esc.add(pie);
    return { s, muslo, caña, pie };
  });
  // (vete-la-pastilla) la venda azul de la pata delantera derecha: tres vueltas
  const VEN = [0, 1, 2, 3].map((i) => { const v = mesh(G.cil, mat(i % 2 ? 0x3f659c : 0x4f7ab6, 0.85)); v.visible = false; esc.add(v); return v; });
  // el cuello
  const cuello = mesh(G.cil, M.pelo); esc.add(cuello);
  const cuelloCr = mesh(G.cil, M.claro); esc.add(cuelloCr);

  // ---- la cabeza (centro del cráneo en el origen del grupo; mira a +z) ----
  const cabeza = new THREE.Group(); esc.add(cabeza);
  const hk = new THREE.Group(); hk.scale.setScalar(K.cab); cabeza.add(hk);
  hk.add(mesh(G.esf, M.pelo, 0, 0, 0, 0.16, 0.148, 0.152));                       // el cráneo
  hk.add(mesh(G.esf, M.pelo, 0, -0.035, 0.03, 0.15, 0.12, 0.14));                 // los cachetes (la cara más ancha abajo)
  { const fr = mesh(G.esf, M.claro, 0, 0.075, 0.118, 0.024, 0.07, 0.03); fr.rotation.x = -0.6; hk.add(fr); }   // la franja crema de la frente
  // el hocico: arriba caramelo (el puente), abajo crema, la nariz negra brillante en la punta
  const hoc = new THREE.Group(); hoc.position.set(0, -0.04, 0.115); hk.add(hoc);
  hoc.add(mesh(G.esf, M.claro, 0, -0.005, 0.03, 0.092, 0.07, 0.092));
  hoc.add(mesh(G.esf, M.claro, 0, 0.028, 0.055, 0.055, 0.045, 0.07));
  const nariz = mesh(G.esf, M.nariz, 0, 0.035, 0.122, 0.036, 0.026, 0.024); hoc.add(nariz);
  hoc.add(mesh(G.esfL, M.brillo, -0.012, 0.05, 0.138, 0.008, 0.005, 0.004));
  // la boca: la línea del medio y las dos curvas (una "w" chiquita)
  const bocaM = new THREE.MeshStandardMaterial({ color: 0x2a1414, roughness: 0.6 });
  const lineaB = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.035, 6), bocaM, 0, 0.003, 0.118); hoc.add(lineaB); const curvasB = [];
  for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.022, 0.0045, 6, 14, Math.PI * 0.75), bocaM, s * 0.021, -0.016, 0.106); a.rotation.set(-0.35, 0, s > 0 ? Math.PI * 1.08 : Math.PI * 1.17); hoc.add(a); curvasB.push(a); }
  // la mandíbula (se abre con el jadeo) y la lengua rosa
  const mandi = new THREE.Group(); mandi.position.set(0, -0.03, 0.02); hoc.add(mandi);
  mandi.add(mesh(G.esf, M.claro, 0, -0.012, 0.035, 0.07, 0.03, 0.07));
  const bocaIn = mesh(G.esf, M.boca, 0, 0.012, 0.05, 0.05, 0.016, 0.05); hoc.add(bocaIn);
  const lengua = mesh(G.esf, M.lengua, 0, -0.005, 0.085, 0.032, 0.012, 0.055); mandi.add(lengua);
  // (vete-la-pastilla) la lengua que se relame: un pivote en la boca que barre el hocico, por delante de la nariz
  const lamePiv = new THREE.Group(); lamePiv.position.set(0, -0.012, 0.1); hoc.add(lamePiv);
  { const l1 = mesh(G.esf, M.lengua, 0, 0.026, 0.024, 0.027, 0.042, 0.013); l1.rotation.x = -0.12; lamePiv.add(l1); const l2 = mesh(G.esfL, mat(0xc85a68, 0.5), 0, 0.022, 0.0358, 0.0035, 0.026, 0.003); l2.rotation.x = -0.12; lamePiv.add(l2); }
  lamePiv.visible = false;
  // los cachetes que se inflan al masticar
  const bochas = [-1, 1].map((s) => { const b = mesh(G.esf, M.claro, s * 0.06, -0.012, 0.03, 0.045, 0.042, 0.055); b.visible = false; hoc.add(b); return b; });
  // los ojos: marrón oscuro, grandes, con brillo; los párpados achican la escala en y
  const ojos = [-1, 1].map((s) => {
    const g = new THREE.Group(); g.position.set(s * 0.064, 0.03, 0.122); hk.add(g);
    if (c.peludo || c.ojosClaros) {   // con blanco: el contorno oscuro, la esclerótica, y el iris con la pupila y los brillos, que se mueven
      g.position.set(s * 0.069, 0.026, 0.118); g.rotation.y = s * 0.2;
      g.add(mesh(G.esf, c.ojosClaros ? M.oscuro : M.borde, 0, 0, -0.003, 0.0485, 0.0515, 0.03)); g.add(mesh(G.esf, M.blanco, 0, 0, 0.004, 0.0425, 0.0455, 0.03));
      const iris = new THREE.Group(); g.add(iris);
      iris.add(mesh(G.esf, M.iris, 0, 0, 0.0145, 0.034, 0.0365, 0.0235)); iris.add(mesh(G.esf, M.nariz, 0, 0, 0.0215, 0.0225, 0.025, 0.0195));
      iris.add(mesh(G.esfL, M.brillo, -0.011, 0.0135, 0.0375, 0.0095, 0.0095, 0.005)); iris.add(mesh(G.esfL, M.brillo, 0.011, -0.012, 0.0365, 0.0045, 0.0045, 0.003));
      return { g, s, iris };
    }
    const o = mesh(G.esf, M.ojo, 0, 0, 0, 0.036, 0.038, 0.032); g.add(o);
    const b1 = mesh(G.esfL, M.brillo, -0.011, 0.014, 0.027, 0.011, 0.011, 0.006); g.add(b1);
    const b2 = mesh(G.esfL, M.brillo, 0.012, -0.012, 0.028, 0.005, 0.005, 0.003); g.add(b2);
    return { g, s };
  });
  // las cejas de perro: manchitas crema arriba de los ojos (suben, bajan y se inclinan)
  const cejas = [-1, 1].map((s) => { const piv = new THREE.Group(); piv.position.set(s * 0.06, 0.088, 0.128); hk.add(piv); if (c.peludo) { piv.add(mechones([[s * -0.014, 0, 0, s * 0.9, 0.25, 0.1, 0.0135, 0.048, 0.9], [s * -0.004, -0.004, 0.002, s * 1, -0.02, 0.1, 0.0125, 0.042, 0.9]], M.ceja)); } else piv.add(mesh(G.esf, M.claro, 0, 0, 0, 0.026, 0.013, 0.012)); return { piv, s }; });
  // las orejas: "parada" (triángulo redondeado con el interior rosado) o "caida" (gota aplanada que cuelga)
  const orejas = [["D", -1, c.orejaD], ["I", 1, c.orejaI]].map(([lado, s, tipo]) => {
    const piv = new THREE.Group(); hk.add(piv);
    if (tipo === "parada") {
      piv.position.set(s * (c.peludo ? 0.1 : 0.085), c.peludo ? 0.088 : 0.095, -0.005); if (c.peludo) piv.scale.setScalar(1.08);
      // (r1) con volumen: un cono redondeado de base ancha, hundido en el cráneo, aplanado adelante-atrás, con el interior
      // rosado de frente y la punta más oscura (de costado ya no se lee como una tabla)
      const lat = new THREE.LatheGeometry([[0, -0.03], [0.058, -0.03], [0.06, 0.02], [0.05, 0.08], [0.03, 0.13], [0.012, 0.165], [0, 0.172]].map(([r, y]) => new THREE.Vector2(r, y)), 20);
      const o = mesh(lat, M.pelo, 0, 0, 0, 1, 1, 0.72); piv.add(o);   // (r3) más volumen: de atrás ya no es un disco plano
      const lomo = mesh(G.esfL, M.oscuro, 0, 0.06, -0.022, 0.034, 0.07, 0.02); piv.add(lomo);
      const inn = mesh(new THREE.LatheGeometry([[0, -0.01], [0.04, -0.01], [0.038, 0.05], [0.022, 0.11], [0, 0.135]].map(([r, y]) => new THREE.Vector2(r, y)), 16), M.oreja, 0, 0.0, c.peludo ? 0.033 : 0.018, 1, 1, 0.3); piv.add(inn);
      if (c.oscuro && !c.peludo && lado === "D") { const punta = mesh(G.esfL, M.oscuro, 0, 0.152, 0, 0.016, 0.022, 0.011); piv.add(punta); }
    } else {
      piv.position.set(s * 0.13, 0.085, 0.0);
      const o = mesh(G.esf, M.oscuro, s * 0.012, -0.085, 0.01, 0.034, 0.098, 0.058); piv.add(o);
      o.rotation.z = s * 0.08;
    }
    return { piv, s, tipo };
  });
  if (c.peludo) {   // el pelo: mechones cortos acostados sobre la cabeza (puntos en espiral), la cara queda despejada; más largos en los cachetes
    const A = [], B = [], N = 170, R = [0.158, 0.146, 0.15];
    for (let i = 0; i < N; i++) {
      const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), h = i * 2.39996, nx = Math.cos(h) * r, nz = Math.sin(h) * r;
      const px = nx * R[0], py = y * R[1] - 0.012, pz = nz * R[2] + 0.008;
      if (pz > 0.055 && Math.abs(px) < 0.118 && py > -0.12) continue;   // la cara
      const cach = Math.max(0, 1 - Math.abs(py + 0.045) / 0.09) * Math.max(0, 1 - Math.abs(pz - 0.03) / 0.12), arr = Math.max(0, y);
      // acostado: hacia abajo y un poco hacia afuera; arriba, hacia adelante
      (i % 2 ? A : B).push([px * 0.95, py * 0.95, pz * 0.95, nx * (0.75 + 0.35 * cach), -0.95 + 1.0 * arr + 0.25 * y, nz * 0.5 + 0.55 * arr, 0.03 + 0.007 * cach, 0.05 + 0.03 * cach + 0.008 * (i % 3), 0.7]);
    }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) A.push([s * (0.026 + i * 0.024), -0.083 + 0.01 * i, 0.165 - i * 0.03, s * (0.25 + i * 0.35), -1, 0.25, 0.021, 0.036, 0.8]);   // la barbita
    for (const [x, z, dx, dz, l] of [[0, 0.085, 0.15, 0.9, 0.06], [-0.026, 0.068, -0.5, 0.8, 0.055], [0.028, 0.068, 0.55, 0.8, 0.055], [0.0, 0.05, -0.15, 0.4, 0.065]]) B.push([x, 0.122, z, dx, 0.75, dz, 0.023, l, 0.75]);   // el jopo
    hk.add(mechones(A, M.claro), mechones(B, M.pelo));
  }
  // el collar (torus en el cuello) con la chapita; el pañuelo triangular (P4-P7)
  const collar = new THREE.Group(); esc.add(collar);
  const aro = mesh(new THREE.TorusGeometry(0.098, 0.017, 8, 28), M.collar); aro.rotation.x = Math.PI / 2; collar.add(aro);
  const argolla = mesh(new THREE.TorusGeometry(0.011, 0.003, 6, 12), mat(0xb4b2a3, 0.3, { metalness: 0.5 }), 0, -0.012, 0.112); collar.add(argolla);
  const chapita = mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.006, 20), M.chapita, 0, -0.04, 0.115); chapita.rotation.x = Math.PI / 2 - 0.15; collar.add(chapita);
  if (c.peludo) {   // la pechera: mechones cortos acostados sobre el pecho y los hombros
    argolla.position.z = 0.118; chapita.position.set(0, -0.036, 0.128); chapita.scale.setScalar(1.25);
    const L2 = [], L3 = [];
    for (let j = 0; j < 5; j++) for (let i = -3; i <= 3; i++) { const an = i * 0.36 + (j % 2) * 0.18, y = 0.1 - j * 0.055, rr = 0.135 - Math.abs(j - 1.5) * 0.008; (j % 2 ? L2 : L3).push([rr * Math.sin(an) * 0.98, y, 0.345 + 0.105 * Math.cos(an) + 0.012 * j, Math.sin(an) * 0.5, -0.9, 0.35, 0.034, 0.07 + 0.008 * ((i + 9) % 3), 0.65]); }
    torso.add(mechones(L2, M.pelo), mechones(L3, M.claro));
  }
  if (c.peludo) collar.visible = false;   // (vete-la-pastilla r1) enterrado en el pelo asomaban un arco navy y motas verdes
  const panuelo = new THREE.Group(); collar.add(panuelo);
  { const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.quadraticCurveTo(0.08, -0.12, 0, -0.14); s.quadraticCurveTo(-0.08, -0.12, -0.11, 0);   // (r3) punta redonda: ya no parece una flecha
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 1 });
    const p = mesh(g, M.panuelo, 0, -0.01, 0.108, 1.45, 1.5, 1); p.rotation.x = -0.4; panuelo.add(p);   // (r3) más grande
    const nudo = mesh(G.esfL, M.panuelo, 0, -0.005, -0.1, 0.03, 0.025, 0.02); panuelo.add(nudo); }
  panuelo.visible = false;

  // ---- poner ----
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
  const BASE = { x: 0, y: 0, z: 0, giro: 0, sentado: 0, erguido: 0, echado: 0, paso: 0, pasoVel: 10, cola: 0.4, colaAlta: 0.6, orejas: 0.6, cejas: 0, pata: 0, jadeo: 0, bostezo: 0, t: 0,
    cabeza: { giro: 0, asiente: 0, ladea: 0 }, ojos: { x: 0, y: 0, abiertos: 1 } };
  const estado = { hombro: V(0, 0, 0), cabeza: V(0, 0, 0), pataD: V(0, 0, 0) };
  function poner(pIn = {}) {
    const p = { ...BASE, ...pIn, cabeza: { ...BASE.cabeza, ...(pIn.cabeza || {}) }, ojos: { ...BASE.ojos, ...(pIn.ojos || {}) } };
    const t = p.t;
    raiz.position.set(p.x, p.y, p.z); raiz.rotation.set(0, p.giro, 0);
    // la inclinación del torso y la altura de la cadera según el modo
    let a = (c.peludo ? 0.6 : 0.82) * p.sentado, hy = lerp(0.36, c.peludo ? 0.155 : 0.17, p.sentado), hz = -0.22;
    a = lerp(a, 1.28, p.erguido); hy = lerp(hy, 0.42, p.erguido); hz = lerp(hz, -0.12, p.erguido);
    a = lerp(a, 0.04, p.echado); hy = lerp(hy, 0.15, p.echado);
    const resp = Math.sin(t * (2.2 + p.jadeo * 6)) * (0.004 + p.jadeo * 0.006);
    hy += resp * 0.5;
    torso.scale.set(1 + 0.62 * (p.panza || 0), 1 + 0.2 * (p.panza || 0), 1); torso.position.set(0, hy, hz); torso.rotation.set(-a, 0, 0);
    const P = (y, z) => { const [ry, rz] = rotX(y, z, a); return V(0, hy + ry, hz + rz); };
    const hombro = P(0.0, 0.4 * tc), nucaB = P(0.1, 0.44 * tc);
    estado.hombro.copy(hombro);
    // la cabeza: arriba y adelante del cuello, derecha (no hereda la inclinación del torso)
    const cc = V(0, nucaB.y + 0.19 + resp, nucaB.z + 0.06 + 0.04 * p.sentado);
    // (vete-racion r1) baja: 0..1 la cabeza baja al piso (comer del plato, empujarlo con el hocico); el cuello la sigue
    const bj = p.baja || 0; cc.y -= 0.3 * bj; cc.z += 0.1 * bj;
    if (p.cabOff) { cc.x += p.cabOff[0]; cc.y += p.cabOff[1]; cc.z += p.cabOff[2]; }   // (vete-se-la-comio) la cabeza corrida: el cuello la sigue
    cabeza.position.copy(cc);
    cabeza.rotation.set(p.cabeza.asiente, p.cabeza.giro, p.cabeza.ladea, "YXZ");
    // el cuello: de la nuca del torso a la base de la cabeza (un cilindro grueso, el frente crema)
    const baseCab = cc.clone().add(V(0, -0.1, -0.02));
    entre(cuello, P(0.04, 0.36 * tc), baseCab, 0.088 * tc);
    entre(cuelloCr, P(-0.02, 0.41 * tc), baseCab.clone().add(V(0, -0.01, 0.045)), 0.062 * tc);
    // el collar: en el medio del cuello, perpendicular a él
    _a.copy(P(0.04, 0.36 * tc)).lerp(baseCab, 0.55); collar.position.copy(_a);
    _b.copy(baseCab).sub(P(0.04, 0.36 * tc)).normalize(); collar.quaternion.setFromUnitVectors(_up, _b);
    // la cola: bate de lado a lado; la altura según colaAlta (compensa la inclinación del torso)
    const amp = 0.12 + 0.55 * p.cola, fr = 5 + 13 * p.cola;
    const bate = Math.sin(t * fr) * amp;
    cola.forEach((g, i) => {
      if (i === 0) { g.rotation.set(-lerp(2.6, 1.15, p.colaAlta) + a * 0.9 - p.echado * 0.9, 0, 0); g.rotation.z = bate; }
      else { g.rotation.set(lerp(-0.05, 0.22, p.colaAlta) * (i < 3 ? 1 : 0.6), 0, bate * 0.35); }
    });
    // las patas de adelante
    const fase = t * p.pasoVel;
    for (const L of patasD) {
      const s = L.s;
      const h = V(s * 0.085, hombro.y - 0.03, hombro.z);
      let pie = V(s * 0.09, 0.035, hombro.z + 0.03);
      if (p.erguido > 0) {
        const colg = V(s * 0.1, hombro.y - 0.2, hombro.z + 0.12);
        const ap = s > 0 && p.apoyo ? V(...p.apoyo) : colg;
        pie.lerp(ap, p.erguido);
      }
      if (p.echado > 0) pie.lerp(V(s * 0.09, 0.035, hombro.z + 0.26), p.echado);
      if (p.paso > 0) { const w = Math.sin(fase + (s > 0 ? 0 : Math.PI)); pie.z += w * 0.07 * p.paso; pie.y += Math.max(0, w) * 0.05 * p.paso; }
      if (s < 0 && p.pata > 0) {
        // dar la pata: la pata derecha sube hacia adelante (o a pataA)
        const arriba = p.pataA ? V(...p.pataA) : V(s * 0.06, hombro.y - 0.03, hombro.z + 0.3);
        const u = p.pata, mid = pie.clone().lerp(arriba, u); mid.y += Math.sin(u * Math.PI) * 0.06;
        pie = mid;
      }
      if (s < 0) estado.pataD.copy(pie);
      if (s < 0) { const d = pie.clone().sub(h); VEN.forEach((v, i) => { v.visible = !!p.venda; const a0 = 0.5 + i * 0.105; entre(v, h.clone().addScaledVector(d, a0), h.clone().addScaledVector(d, a0 + 0.118), (i % 2 ? 0.0625 : 0.066) * tc); }); }
      // la caña (caramelo) hasta la mitad de abajo, la media crema y la pata
      const dir = _c.copy(pie).sub(h); const Lt = dir.length(); dir.normalize();
      const corte = h.clone().addScaledVector(dir, Lt * 0.74);   // (r2) media crema más corta: no quedan columnas blancas
      const gr = c.peludo ? 1.22 : 1; entre(L.caña, h, corte.clone().addScaledVector(dir, 0.02), 0.045 * tc * gr);
      entre(L.media, corte, pie, (c.peludo ? 0.0452 : 0.04) * tc * gr);
      L.pie.position.copy(pie);
      // la pata mira hacia donde apunta la caña (en el piso, plana; levantada, de frente)
      const lev = cl((pie.y - 0.06) / 0.2);
      L.pie.rotation.set(-lev * 1.2, 0, 0);
      L.deditos.forEach(([d, k]) => { d.position.set(pie.x + k * 0.025, pie.y + 0.005 + lev * 0.04, pie.z + 0.055 - lev * 0.03); });
    }
    // las patas de atrás: el muslo grande al costado de la cadera; la caña hasta la pata
    const cad = P(0.0, 0.0);
    for (const L of patasT) {
      const s = L.s;
      // parado: muslo arriba, pata abajo; sentado/echado: el muslo acostado al costado (el anca) y la pata adelante
      const ach = Math.max(p.sentado * (1 - p.erguido), p.echado);
      const mc = V(s * 0.12, lerp(cad.y - 0.05, 0.1, ach), lerp(cad.z + 0.0, cad.z + 0.08, ach));
      L.muslo.position.copy(mc); L.muslo.scale.set(0.075 * tc, lerp(0.13, 0.095, ach) * tc, lerp(0.1, 0.14, ach) * tc);
      L.muslo.rotation.set(lerp(0.25, -0.2, ach), 0, 0);
      let pie = V(s * 0.1, 0.035, lerp(cad.z - 0.04, cad.z + 0.2, ach));
      if (p.paso > 0) { const w = Math.sin(fase + (s > 0 ? Math.PI : 0)); pie.z += w * 0.07 * p.paso; pie.y += Math.max(0, w) * 0.05 * p.paso; }
      const rod = V(s * 0.11, lerp(mc.y - 0.1, 0.06, ach), lerp(mc.z - 0.04, mc.z + 0.06, ach));
      entre(L.caña, rod, pie, 0.04 * tc);
      L.pie.position.copy(pie);
    }
    // la cara
    const or = p.orejas;
    for (const O of orejas) {
      if (O.tipo === "parada") O.piv.rotation.set(lerp(c.peludo ? -0.6 : -1.25, c.peludo ? 0.05 : -0.05, or), 0, c.peludo ? -O.s * lerp(1.0, 0.2, or) : O.s * lerp(1.0, 0.32, or));   // gachas: para atrás y abiertas
      else O.piv.rotation.set(lerp(-0.25, 0.15, or) + Math.sin(t * 3.1) * 0.03 * p.cola, 0, O.s * lerp(-0.05, 0.42, or));
    }
    for (const C of cejas) { C.piv.position.y = 0.088 + p.cejas * 0.012 + Math.max(0, -p.cejas) * 0.004; C.piv.rotation.z = C.s * -p.cejas * -0.45 + (p.cejas < 0 ? C.s * 0.35 * -p.cejas : 0); }
    for (const O of ojos) {
      O.g.scale.set(1, Math.max(0.12, p.ojos.abiertos), 1);
      if (O.iris) O.iris.position.set(p.ojos.x * 0.0145, p.ojos.y * 0.012, -0.004 * Math.abs(p.ojos.x)); else
      O.g.children[0].position.set(p.ojos.x * 0.004, p.ojos.y * 0.004, 0);
    }
    mandi.rotation.x = p.jadeo * 0.42; lengua.visible = p.jadeo > 0.05; lengua.scale.set(0.032, 0.012, 0.055 + p.jadeo * 0.03); lengua.position.set(0, -0.012 - p.jadeo * 0.02, 0.085 + p.jadeo * 0.02);
    lengua.rotation.x = c.peludo ? 0.75 : 0; if (c.peludo) lengua.position.set(0, -0.026 - p.jadeo * 0.012, 0.072);   // (vete-se-la-comio) la lengua cuelga
    bocaIn.visible = p.jadeo > 0.05;
    // (vete-cohetes) bostezo 0..1: la mandíbula baja del todo, la boca oscura grande, la lengua que se arquea (los ojos y la cabeza los pone la pose)
    if (p.bostezo > 0.01) { const b = p.bostezo; mandi.rotation.x = 0.5 * b; mandi.position.set(0, -0.03 - 0.052 * b, 0.02); bocaIn.visible = true; bocaIn.position.set(0, -0.02 - 0.042 * b, 0.055 + 0.012 * b); bocaIn.scale.set(0.05 + 0.002 * b, 0.016 + 0.045 * b, 0.05 + 0.008 * b); lengua.visible = b > 0.42; lengua.scale.set(0.036, 0.012, 0.055); lengua.position.set(0, 0.018, 0.06); }
    else { const q = 1 - cl(p.jadeo / 0.2); mandi.position.set(0, -0.03 - 0.006 * q, 0.02 - 0.014 * q); /* con la boca cerrada la mandíbula no tapa la sonrisa */ bocaIn.position.set(0, 0.012, 0.05); bocaIn.scale.set(0.05, 0.016, 0.05); }
    // (vete-la-pastilla) masticar con la boca cerrada, soltar algo, relamerse
    if (p.masca > 0) { const f = t * 15, m = p.masca, q = 0.5 + 0.5 * Math.sin(f); mandi.rotation.x = 0.16 * m * q; mandi.position.set(0.008 * m * Math.sin(f * 0.5), -0.036 - 0.012 * m * q, 0.008); hoc.scale.set(1 + 0.05 * m * (1 - q), 1 - 0.03 * m * (1 - q), 1); bocaIn.visible = false; }
    else { mandi.position.x = 0; hoc.scale.setScalar(1); }
    bochas.forEach((b, i) => { b.visible = p.masca > 0; const q = 0.5 + 0.5 * Math.sin(t * 7.5 + i * Math.PI); b.scale.setScalar(1).multiply(new THREE.Vector3(0.045, 0.042, 0.055)).multiplyScalar(0.8 + 0.42 * q * (p.masca || 0)); });
    if (p.labio > 0) { const b = p.labio; mandi.rotation.x = 0.3 * b; mandi.position.set(0, -0.036 - 0.03 * b, 0.006 - 0.02 * b); bocaIn.visible = b > 0.15; bocaIn.position.set(0, -0.036, 0.05); bocaIn.scale.set(0.052, 0.02 + 0.012 * b, 0.05); }
    lamePiv.visible = p.lame !== undefined && p.lame !== null && (p.lameK ?? 1) > 0.4;
    if (lamePiv.visible) { const k = p.lameK ?? 1; lamePiv.rotation.set(0, 0, -p.lame * 1.25); lamePiv.scale.set(1, Math.max(0.05, k), 1); lamePiv.position.set(p.lame * 0.026, -0.014, 0.098 - 0.02 * Math.abs(p.lame)); }
    for (const a of curvasB) a.visible = !p.sinCurvas && !(p.muerde > 0) && !(p.labio > 0.3);   // de perfil y pegado a algo, la curva de la boca asomaba como una astilla
    if (p.muerde > 0) { const b = p.muerde; mandi.rotation.x = 0.34 * b; mandi.position.set(0, -0.03 - 0.055 * b, 0.02 - 0.06 * b); bocaIn.visible = true; bocaIn.position.set(0, -0.045, 0.045); bocaIn.scale.set(0.062, 0.036, 0.05); }   // (vete-se-la-comio) algo entre los dientes
    return p;
  }
  poner({});
  return {
    raiz, cabeza, torso, collar, hk, hoc, narizM: nariz, panuelo, curita, poner, estado, cfg: c, chapitaM: chapita,
    chapita: (color) => chapita.material.color.set(color),
    // el punto de la nariz en el mundo (para la cola de las burbujas y para apuntar)
    nariz: (out = new THREE.Vector3()) => { raiz.updateMatrixWorld(true); return nariz.getWorldPosition(out); },
    pataD: (out = new THREE.Vector3()) => { raiz.updateMatrixWorld(true); return patasD[0].pie.getWorldPosition(out); },
  };
}

// La gata Luna asomada (solo la cabeza): gris, orejas triangulares, ojos verde-amarillos con pupila vertical.
export function crearCaraGato(color = 0x8d8c8c) {
  const g = new THREE.Group();
  const pm = mat(color, 0.8), cr = mat(0xd9d7c9, 0.8);
  const m = (geo, mt, x, y, z, sx, sy = sx, sz = sx) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; g.add(o); return o; };
  m(G.esf, pm, 0, 0, 0, 0.11, 0.095, 0.1);
  m(G.esf, cr, 0, -0.035, 0.07, 0.05, 0.035, 0.04);
  m(G.esfL, mat(0xd98a8a, 0.4), 0, -0.012, 0.105, 0.012, 0.009, 0.008);
  for (const s of [-1, 1]) {
    const o = m(new THREE.ConeGeometry(0.045, 0.08, 4), pm, s * 0.06, 0.09, -0.005, 1, 1, 0.55); o.rotation.set(0, Math.PI / 4, s * -0.3);
    const ojo = m(G.esf, mat(0xc9d64a, 0.2), s * 0.042, 0.015, 0.082, 0.024, 0.022, 0.016);
    m(G.esf, mat(0x111111, 0.2), s * 0.042, 0.015, 0.094, 0.006, 0.018, 0.006);
    m(G.esfL, new THREE.MeshBasicMaterial({ color: 0xffffff }), s * 0.042 - 0.007, 0.024, 0.097, 0.004);
  }
  return g;
}
