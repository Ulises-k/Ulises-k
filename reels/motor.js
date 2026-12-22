// Motor común: fondo, partículas, subtítulos, transiciones y piezas de dibujo.
const W = 1080, H = 1920, CX = 540, CY = 980;
const cv = document.getElementById("c"), g = cv.getContext("2d");
const F = (px, w = 800) => `${w} ${px}px Figtree`;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const sale = (x) => 1 - Math.pow(1 - cl(x), 3);                       // desacelera
const pop = (x) => { x = cl(x); return x === 0 ? 0 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); }; // rebote
const azar = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const limpio = (p) => p.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const ESCENAS = {}, IMG = {};

function con(o, fn) { // dibuja con posición, giro, escala y opacidad
  g.save(); g.translate(o.x || 0, o.y || 0); g.rotate(o.r || 0); const s = o.s === undefined ? 1 : o.s;
  g.scale(s * (o.sx || 1), s * (o.sy || 1)); g.globalAlpha *= o.a === undefined ? 1 : cl(o.a);
  if (s > 0.001) fn(); g.restore();
}
function caja(x, y, w, h, r, fill, stroke, lw = 4) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
function grad(x0, y0, x1, y1, ...cs) { const q = g.createLinearGradient(x0, y0, x1, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; }
function luz(x, y, r, c, a = 1) {
  g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha *= cl(a);
  const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
}
function texto(s, x, y, px, color = "#fff", w = 800, al = "center") { g.font = F(px, w); g.fillStyle = color; g.textAlign = al; g.textBaseline = "middle"; g.fillText(s, x, y); }
function etiqueta(s, x, y, color, k = 1, px = 38) {
  con({ x, y, s: pop(k), a: k * 3 }, () => { g.font = F(px); const w = g.measureText(s).width + 48; caja(-w / 2, -px * .85, w, px * 1.7, 16, "rgba(8,10,16,.88)", color); texto(s, 0, 2, px); });
}
function sello(s, x, y, color, t, px = 84) { // cae grande y golpea
  if (t < 0) return; const k = sale(t / .16);
  con({ x, y, r: -.09, s: lerp(2.3, 1, k), a: k }, () => { g.font = F(px, 900); const w = g.measureText(s).width + 70; caja(-w / 2, -px * .8, w, px * 1.6, 18, "rgba(8,10,16,.72)", color, 9); texto(s, 0, 4, px, color, 900); });
}
function contador(s, sub, x, y, k = 1) {
  con({ x, y, s: pop(k), a: k * 3 }, () => {
    g.font = F(130, 900); const a = g.measureText(s).width; g.font = F(56); const b = sub ? g.measureText(sub).width + 18 : 0, w = a + b;
    caja(-w / 2 - 44, -95, w + 88, 190, 34, "rgba(8,10,16,.82)"); g.shadowColor = "rgba(255,255,255,.55)"; g.shadowBlur = 28;
    texto(s, -w / 2, 6, 130, "#fff", 900, "left"); g.shadowBlur = 0; if (sub) texto(sub, -w / 2 + a + 18, 26, 56, "#fff", 800, "left");
  });
}
function onda(x, y, t, c = "255,255,255", R = 420) { if (t < 0 || t > .6) return; const k = sale(t / .6); g.beginPath(); g.arc(x, y, R * k, 0, 7); g.strokeStyle = `rgba(${c},${.8 * (1 - k)})`; g.lineWidth = 10 * (1 - k) + 1; g.stroke(); }
function equis(x, y, r, t) { if (t < 0) return; const a = cl(t / .12), b = cl((t - .1) / .12); g.strokeStyle = "#ff3b30"; g.lineWidth = r * .3; g.lineCap = "round"; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { g.moveTo(x + r, y - r); g.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } g.stroke(); }
function visto(x, y, r, t) { if (t < 0) return; const a = cl(t / .1), b = cl((t - .1) / .15); g.strokeStyle = "#35d07f"; g.lineWidth = r * .32; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r + r * .7 * a, y + r * .7 * a); if (b > 0) g.lineTo(x - r * .3 + r * 1.4 * b, y + r * .7 - r * 1.6 * b); g.stroke(); }

function fondo(color, t) {
  // en bucle, cada movimiento completa vueltas enteras para que el final empalme con el inicio
  const B = D.bucle, V2 = Math.PI * 2, vel = (v) => B ? V2 * Math.max(1, Math.round(v * D.dur / V2)) / D.dur : v, sube = (v) => B ? H * Math.max(1, Math.round(v * D.dur / H)) / D.dur : v;
  g.fillStyle = "#04060b"; g.fillRect(0, 0, W, H);
  const q = g.createRadialGradient(CX, CY, 60, CX, CY, 1150); q.addColorStop(0, color); q.addColorStop(1, "rgba(4,6,11,0)");
  g.globalAlpha = .62 + .05 * Math.sin(t * vel(2)); g.fillStyle = q; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
  for (let i = 0; i < 46; i++) {
    const x = (azar(i) * W + (B ? Math.sin(t * vel(.17)) * 6 : t) * (azar(i + 90) - .5) * 50 + W) % W, y = (azar(i + 50) * H - t * sube(12 + 30 * azar(i + 7)) + H * 9) % H;
    luz(x, y, 6 + 13 * azar(i + 20), "#fff", .2 + .4 * Math.abs(Math.sin(t * vel(1.3) + i)));
  }
}

// Subtítulos: palabra actual blanca y gruesa, anteriores grises, clave con marco.
function subtitulos(e, p) {
  const PX = 74, max = 860, ps = e.palabras; let bloques = [[]], ancho = 0, lineas = 1;
  g.font = F(PX); const esp = 18;
  ps.forEach((q, i) => {
    const w = g.measureText(q.t).width + (q.clave ? 22 : 0); let salto = false;
    if (ancho && ancho + esp + w > max) { if (lineas === 2) { bloques.push([]); lineas = 1; ancho = 0; } else { lineas++; ancho = 0; salto = true; } }
    bloques.at(-1).push({ ...q, w, salto }); ancho += (ancho ? esp : 0) + w;
    if (/[?:.]$/.test(q.t) && i < ps.length - 1) { bloques.push([]); lineas = 1; ancho = 0; }
  });
  bloques = bloques.filter((b) => b.length);
  const b = bloques.filter((x) => x[0].ini <= p + .001).at(-1) || bloques[0];
  const ls = [[]]; b.forEach((q) => { if (q.salto) ls.push([]); ls.at(-1).push(q); });
  const ult = b.filter((q) => q.ini <= p + .001).at(-1);
  ls.forEach((l, n) => {
    let x = CX - (l.reduce((s, q) => s + q.w, 0) + esp * (l.length - 1)) / 2; const y = 330 + n * 96;
    l.forEach((q) => {
      const k = e.ini + q.ini === 0 ? 1 : cl((p - q.ini) / .1);
      if (p >= q.ini) con({ x: x + q.w / 2, y, a: k, s: lerp(.86, 1, sale(k)) }, () => {
        g.shadowColor = "rgba(0,0,0,.85)"; g.shadowBlur = 18;
        if (q.clave) { caja(-q.w / 2 - 3, -46, q.w + 6, 90, 6, "rgba(224,165,38,.24)", "#e0a526", 4); g.shadowBlur = 0; for (const sx of [-1, 1]) for (const sy of [-1, 1]) if (sx === sy) { g.beginPath(); g.arc(sx * (q.w / 2 + 3), sy * 45 - 1, 9, 0, 7); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#e0a526"; g.stroke(); } }
        texto(q.t, 0, 2, PX, q === ult || q.clave ? "#fff" : "rgba(255,255,255,.55)");
      });
      x += q.w + esp;
    });
  });
}

let D;
function pintar(t) {
  let i = D.escenas.findLastIndex((e) => e.ini <= t); if (i < 0) i = 0;
  const e = D.escenas[i], p = t - e.ini, TR = .22;
  const capa = (e, p, o) => con({ x: CX, y: CY, ...o }, () => { g.translate(-CX, -CY); const at = (w) => { const q = e.palabras.find((z) => limpio(z.t) === limpio(w)); if (!q) throw Error(e.id + ": falta " + w); return p - q.ini; }; ESCENAS[e.id](p, at, e.dur); });
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; fondo(e.color, t);
  const k = i ? cl(p / TR) : 1;
  if (k < 1) { const a = D.escenas[i - 1]; capa(a, a.dur + p, { s: 1 + .35 * sale(k), a: 1 - k }); }
  capa(e, p, { s: lerp(.82, 1, sale(k)) * (1 + .035 * (D.bucle && i && i === D.escenas.length - 1 ? 1 - p / e.dur : p / e.dur)), a: k });
  // sombra arriba para que el texto siempre se lea
  g.fillStyle = grad(0, 0, 0, 560, "rgba(3,5,9,.75)", "rgba(3,5,9,0)"); g.fillRect(0, 0, W, 560);
  subtitulos(e, p);
}
