// =====================================================================================================
// EL ENTRECOT (es el reel): medio entrecot grueso con el corte plano hacia +z. La malla es una sola; cambian las texturas por nivel:
// 0 crudo · 1 jugoso · 2 rosado · 3 apenas rosado · 4 bien cocido · 5 pasado (el de Walter que volvió al fuego)
// =====================================================================================================
const EN_ = { W: 0.42, H: 0.175, D: 0.2 };
const enBorde = (a) => { // el canto, irregular: una punta más alta, el lomo apenas hundido
  const c = Math.cos(a), s = Math.sin(a), n = 2 / 3.1, x = (EN_.W / 2) * Math.sign(c) * Math.pow(Math.abs(c), n), y = (EN_.H / 2) * Math.sign(s) * Math.pow(Math.abs(s), n), u = x / (EN_.W / 2);
  const k = 1 - 0.1 * u + 0.05 * Math.sin(u * 4.2 + 0.7) + (s > 0 ? 0.05 * Math.sin(u * 6 + 2) - 0.07 * Math.exp(-((u - 0.45) ** 2) / 0.03) : 0);
  return [x * (1 + 0.02 * Math.sin(3 * a + 1)), y * k];
};
const enRuido = (() => { semilla = 77; const G = Array.from({ length: 4096 }, () => az()); const g = (i, j) => G[((i & 63) + (j & 63) * 64) & 4095]; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(g(i, j), g(i + 1, j), a), lerp(g(i, j + 1), g(i + 1, j + 1), a), b); }; })();
const enFbm = (x, y) => 0.55 * enRuido(x, y) + 0.3 * enRuido(x * 2.1 + 7, y * 2.1 + 3) + 0.15 * enRuido(x * 4.3 + 1, y * 4.3 + 9);
const EN_TW = 768, EN_TH = 352, EN_MX = 1.06;   // el lienzo cubre W·1,06 x H·1,2
const enCampo = (() => { // la distancia de cada píxel al canto, una sola vez para todos los niveles
  const P = Array.from({ length: 121 }, (_, i) => enBorde((i / 120) * Math.PI * 2)), D = new Float32Array(EN_TW * EN_TH);
  for (let j = 0; j < EN_TH; j += 2) for (let i = 0; i < EN_TW; i += 2) {
    const x = (i / EN_TW - 0.5) * EN_.W * EN_MX, y = (0.5 - j / EN_TH) * EN_.H * 1.25; let m = 1, dentro = false;
    for (let k = 0; k < 120; k++) { const [ax, ay] = P[k], [bx, by] = P[k + 1], dx = bx - ax, dy = by - ay, u = cl(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); m = Math.min(m, (x - ax - u * dx) ** 2 + (y - ay - u * dy) ** 2); if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) dentro = !dentro; }
    const d = Math.sqrt(m) * (dentro ? 1 : -1); for (const [p, q] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (j + q < EN_TH) D[(j + q) * EN_TW + i + p] = d;
  }
  return D;
})();
const hexRGB = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const EN_N = [
  { cr: "#6e3a2c", cr2: "#8a4a3a", ban: "#a83c34", cen: "#9a2422", e0: 0.004, e1: 0.02, gr: "#efd9b8" },
  { cr: "#3a1c0e", cr2: "#6f3c1e", ban: "#a8664e", cen: "#c43a40", e0: 0.011, e1: 0.036, gr: "#f0d9a4" },
  { cr: "#371a0d", cr2: "#6f3c1e", ban: "#a87558", cen: "#ec8c88", e0: 0.015, e1: 0.05, gr: "#efd69c" },
  { cr: "#33180c", cr2: "#6a3a1d", ban: "#a97f63", cen: "#e2a096", e0: 0.052, e1: 0.074, gr: "#ecd096" },
  { cr: "#2c150b", cr2: "#5d341b", ban: "#86695a", cen: "#8a6e60", e0: 0.02, e1: 0.06, gr: "#e2c284" },
  { cr: "#120a07", cr2: "#2a1710", ban: "#5a4032", cen: "#654a3a", e0: 0.02, e1: 0.06, gr: "#a8844c" },
].map((n) => Object.fromEntries(Object.entries(n).map(([k, v]) => [k, typeof v === "string" ? hexRGB(v) : v])));
function pintarCorte(x, nivel) {
  const N = EN_N[nivel], im = x.createImageData(EN_TW, EN_TH), px = im.data, mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)], ss = (a, b, v) => { const u = cl((v - a) / (b - a)); return u * u * (3 - 2 * u); };
  const costra = nivel === 0 ? 0.45 : nivel === 5 ? 1.9 : 1;
  for (let j = 0; j < EN_TH; j++) for (let i = 0; i < EN_TW; i++) {
    const X = (i / EN_TW - 0.5) * EN_.W * EN_MX, Y = (0.5 - j / EN_TH) * EN_.H * 1.25, d0 = enCampo[j * EN_TW + i], w = enFbm(X * 26 + 5, Y * 26 + 5) - 0.5, d = d0 + w * 0.02, dc = d0 + (enFbm(X * 90, Y * 90) - 0.5) * 0.006;
    let c = mix(N.ban, N.cen, ss(N.e0, N.e1, d));
    // la fibra: vetas finas en diagonal, y manchas suaves de tono
    const fx = X * 0.94 + Y * 0.34, fy = Y * 0.94 - X * 0.34, f = enRuido(fx * 60, fy * 420 + 3) * 0.6 + enRuido(fx * 130 + 9, fy * 800) * 0.4 - 0.5, br = 1 + f * (nivel === 5 ? 0.34 : 0.2) + w * 0.16; c = c.map((v) => v * br);
    // el marmolado: tres vetas de grasa que se ramifican
    for (const [x0, y0, k, a, g] of [[-0.1, 0.012, 22, 0.02, 0.0026], [0.015, -0.03, 17, 0.022, 0.0022], [0.03, 0.035, 25, 0.014, 0.002]]) { const dx = X - x0; if (Math.abs(dx) < 0.075) { const yv = y0 + a * Math.sin(dx * k + x0 * 40) + (enRuido(X * 34 + k, 2.5) - 0.5) * 0.024, gr = g * (1 - (dx / 0.075) ** 2) * (0.5 + enRuido(X * 80, k)); const u = 1 - ss(gr * 0.5, gr * 1.6, Math.abs(Y - yv)); c = mix(c, N.gr, u * 0.5); } }
    // la tira de grasa en la punta derecha
    { const bx = 0.147 + 0.014 * Math.sin(Y * 38 + 0.5) + (enRuido(Y * 30 + 4, 1.5) - 0.5) * 0.012, u = ss(bx - 0.004, bx + 0.004, X); if (u > 0) { const gg = N.gr.map((v) => v * (0.9 + 0.2 * enFbm(X * 120, Y * 40))); c = mix(c, mix(gg, N.cr2, 0.55 * ss(0.02, 0.004, d0)), u); } const lin = Math.exp(-((X - bx + 0.004) ** 2) / 0.000012); c = mix(c, N.cr2, lin * 0.35); }
    // la costra: 1 cm tostado, con un hilo dorado del lado de adentro
    { const a = 0.0095 * costra; c = mix(c, N.cr2, ss(a * 1.7, a * 0.75, dc)); c = mix(c, N.cr, ss(a * 0.95, a * 0.25, dc)); }
    const o = (j * EN_TW + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  if (nivel >= 1 && nivel <= 3) { // el jugo: brillos cortos y suaves que siguen la fibra
    semilla = 91; x.save(); x.filter = "blur(3px)"; for (let i = 0; i < 16; i++) { const X = 110 + az() * 440, Y = 100 + az() * 150, L = 14 + az() * 26; x.fillStyle = `rgba(255,232,214,${0.2 + az() * 0.22})`; x.beginPath(); x.ellipse(X, Y, L, 3 + az() * 3.5, -0.35, 0, 7); x.fill(); } x.restore();
  }
}
function pintarCostra(x, w, h, nivel) { // la tapa: tostada, con las marcas de la parrilla en diagonal, sal gruesa y la grasa en una punta
  const N = EN_N[nivel], b = nivel === 0 ? [150, 92, 76] : nivel === 5 ? [44, 26, 18] : nivel === 4 ? [104, 58, 30] : [126, 70, 36]; const im = x.createImageData(w, h), px = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = i / w, Y = j / h, n = enFbm(X * 16, Y * 9), m = enFbm(X * 46 + 8, Y * 26); let k = 0.62 + n * 0.55 + (m - 0.5) * 0.5, c = [b[0] * k, b[1] * k, b[2] * k];
    const g = cl((X - 0.86 - 0.03 * Math.sin(Y * 9)) / 0.02); c = c.map((v, q) => lerp(v, N.gr[q] * (0.62 + m * 0.5), g * 0.85));
    const f = ((X * 5.2 + Y * 1.5) % 1 + 1) % 1, bar = cl((0.17 - Math.abs(f - 0.5) + (m - 0.5) * 0.06) / 0.05) * (nivel === 0 ? 0.25 : 0.86); c = c.map((v, q) => lerp(v, [24, 11, 6][q], bar));
    const o = (j * w + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); if (nivel > 0 && nivel < 5) { semilla = 33; for (let i = 0; i < 46; i++) { x.fillStyle = `rgba(255,250,238,${0.5 + az() * 0.4})`; const s = 3 + az() * 4; x.save(); x.translate(az() * w * 0.84, az() * h * 0.8); x.rotate(az() * 3); x.fillRect(-s / 2, -s / 2, s, s * 0.8); x.restore(); } }
}
const enGeo = (() => {
  const M_ = 72, J = 14, cor = [], uvC = [], idx = [], tap = [0, 0, 0.004], uvT = [0.5, 0.5], it = [];
  for (let j = 0; j <= J; j++) { const u = j / J, sw = Math.pow(1 - Math.pow(u, 2.3), 0.5), sh = Math.pow(1 - Math.pow(u, 3.4), 0.5) * (1 - 0.1 * u); for (let i = 0; i <= M_; i++) { const [x, y] = enBorde((i / M_) * Math.PI * 2), r = 1 + 0.025 * (enRuido(x * 40 + 3, y * 40 + u * 7) - 0.5); const X = x * sw * r, Y = y * sh * r, Z = -EN_.D * u; cor.push(X, Y, Z); uvC.push(X / EN_.W + 0.5, 0.06 + 0.9 * u + (y < 0 ? 0.0 : 0) + 0.12 * (0.5 - Y / EN_.H)); } }
  for (let j = 0; j < J; j++) for (let i = 0; i < M_; i++) { const a = j * (M_ + 1) + i, b = a + 1, c = a + M_ + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  for (let i = 0; i <= M_; i++) { const [x, y] = enBorde((i / M_) * Math.PI * 2); tap.push(x, y, 0); uvT.push(x / (EN_.W * EN_MX) + 0.5, y / (EN_.H * 1.25) + 0.5); if (i) it.push(0, i, i + 1); }
  const mk = (p, uv, ix) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  return { cuerpo: mk(cor, uvC, idx), tapa: mk(tap, uvT, it) };
})();
const EN_MAT = EN_N.map((_, n) => { const t = lienzo(EN_TW, EN_TH, (x) => pintarCorte(x, n)), c = lienzo(512, 256, (x, w, h) => pintarCostra(x, w, h, n)); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping;
  return { tapa: new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.4, color: 0xc4c4c4, roughness: n > 3 ? 0.85 : n === 0 ? 0.72 : 0.5 }), costra: new THREE.MeshStandardMaterial({ map: c, roughness: n === 5 ? 0.95 : 0.6, side: THREE.DoubleSide }), t }; });
function crearEntrecot(nivel, espejo = false) { // el origen, en el centro del corte
  const g = new THREE.Group(), a = new THREE.Mesh(enGeo.cuerpo, EN_MAT[nivel].costra), b = new THREE.Mesh(enGeo.tapa, EN_MAT[nivel].tapa); g.add(a, b); sombras(g); b.castShadow = false; if (espejo) g.scale.x = -1; const G = new THREE.Group(); G.add(g); G.userData = { a, b }; return G;
}
const nivelDe = (e, n) => { e.userData.a.material = EN_MAT[n].costra; e.userData.b.material = EN_MAT[n].tapa; };
