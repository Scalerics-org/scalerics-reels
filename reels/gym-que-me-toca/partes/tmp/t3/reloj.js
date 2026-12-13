// el reloj digital de la pared del fondo (caja navy, dígitos verdes de 7 segmentos)
const relojT = lienzo(640, 240, () => {});
function dibujarReloj(x, W, H, hh, mm) {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, H);
  const seg = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
  const dig = (d, ox) => {
    const w = 110, h = 190, t = 22, y0 = 25;
    const S2 = { a: [ox + t, y0, w - 2 * t, t], b: [ox + w - t, y0 + t, t, h / 2 - t * 1.5], c: [ox + w - t, y0 + h / 2 + t / 2, t, h / 2 - t * 1.5], d: [ox + t, y0 + h - t, w - 2 * t, t], e: [ox, y0 + h / 2 + t / 2, t, h / 2 - t * 1.5], f: [ox, y0 + t, t, h / 2 - t * 1.5], g: [ox + t, y0 + h / 2 - t / 2, w - 2 * t, t] };
    for (const k of "abcdefg") { x.fillStyle = seg[d].includes(k) ? "#5ce611" : "#16243d"; const [a, b, c, e] = S2[k]; x.fillRect(a, b, c, e); }
  };
  const s = String(hh).padStart(2, "0") + String(mm).padStart(2, "0");
  dig(+s[0], 40); dig(+s[1], 170); dig(+s[2], 350); dig(+s[3], 480);
  x.fillStyle = "#5ce611"; x.fillRect(306, 80, 24, 24); x.fillRect(306, 150, 24, 24);
}
