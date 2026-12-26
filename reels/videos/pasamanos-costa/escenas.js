// Un dibujo por escena. p = segundos en la escena; at("palabra") = segundos desde que se dice.
function ola(y, a, v, c, p, x1 = 1280, x0 = -200) { g.fillStyle = c; g.beginPath(); g.moveTo(x0, 2200); for (let x = x0; x <= x1; x += 15) g.lineTo(x, y + Math.sin(x / 95 + p * v) * a); g.lineTo(x1, 2200); g.fill(); }
function barandal(x, y, w, h, n, k, o = {}) { // barandal recto de vidrio y acero; y es el piso; k de 0 a 1
  const e = o.e || 1, d = w / n;
  for (let i = 0; i < n; i++) { const q = sale((k - .3 - i * .08) / .3); if (q <= 0) continue; g.globalAlpha *= q; caja(x + i * d + 16 * e, y - h * .86, d - 32 * e, h * .76, 5 * e, grad(x + i * d, y - h, x + (i + 1) * d, y, "rgba(200,248,255,.65)", "rgba(70,170,185,.4)"), "#d7fbff", 4 * e); g.fillStyle = "rgba(255,255,255,.3)"; g.beginPath(); g.moveTo(x + i * d + d * .5, y - h * .86); g.lineTo(x + i * d + d * .68, y - h * .86); g.lineTo(x + i * d + d * .42, y - h * .1); g.lineTo(x + i * d + d * .24, y - h * .1); g.fill(); g.globalAlpha /= q; }
  for (let i = 0; i <= n; i++) { const q = sale((k - i * .06) / .3); if (q > 0) caja(x + i * d - 9 * e, y - h * q, 18 * e, h * q, 5 * e, grad(x + i * d - 9 * e, 0, x + i * d + 9 * e, 0, "#6d7985", "#fff", "#7d8995")); }
  const q = sale((k - .65) / .35); if (q > 0) caja(x - 16 * e, y - h - 14 * e, (w + 32 * e) * q, 30 * e, 15 * e, grad(0, y - h - 14 * e, 0, y - h + 16 * e, "#fff", "#b9c4cd", "#66727e"));
}
function manchas(x, y, w, h, n, k, R0 = 26) { for (let i = 0; i < n; i++) { const q = cl(k * 1.6 - azar(i + 3) * .6), R = R0 * (.45 + azar(i + 11)) * sale(q); if (R < 1) continue; g.fillStyle = ["rgba(168,84,30,.8)", "rgba(204,120,48,.72)", "rgba(120,56,20,.75)"][i % 3]; g.beginPath(); g.ellipse(x + w * azar(i + 40), y + h * azar(i + 70), R * 1.2, R * .8, azar(i) * 3, 0, 7); g.fill(); } }
function casaPlaya(x, k) { // casa con terraza; x = borde izquierdo
  caja(x, 1010, 420, 390, 10, "#f4ead2"); caja(x + 60, 1100, 110, 110, 8, "#9fe0ee", "#fff", 7); caja(x + 250, 1090, 110, 310, 8, "#6b4329");
  caja(x + 150, 740, 270, 262, 8, "#e9dcbd"); caja(x + 225, 810, 120, 100, 8, "#9fe0ee", "#fff", 7); caja(x + 125, 712, 325, 38, 8, "#c9552f"); caja(x - 30, 990, 480, 30, 6, "#b98f5f");
  barandal(x - 12, 990, 150, 130, 2, k, { e: .62 });
}
function costa(p, x, k, T = p) {
  luz(860, 700, 420, "rgba(255,214,120,.35)"); g.fillStyle = grad(0, 1390, 0, 2050, "#d9b678", "#6b532d", "#15110a"); g.beginPath(); g.moveTo(140, 1500); g.quadraticCurveTo(300, 1396, 420, 1396); g.lineTo(1300, 1396); g.lineTo(1300, 2100); g.lineTo(-200, 2100); g.lineTo(-200, 1500); g.fill();
  casaPlaya(x, k);
  for (const [y, a, v, c, b] of [[1440, 14, 2, "rgba(20,110,140,.95)", 300], [1490, 12, 2.7, "rgba(45,165,190,.9)", 260], [1550, 10, 2.3, "rgba(110,215,225,.8)", 215]]) { g.save(); g.beginPath(); const xb = b + 18 * Math.sin(T * 1.6); g.moveTo(-200, 0); g.lineTo(xb - 40, 0); g.quadraticCurveTo(xb + 10, 1520, xb - 170, 2100); g.lineTo(-200, 2100); g.clip(); g.fillStyle = c; g.beginPath(); g.moveTo(-200, 2100); for (let q = -200; q <= 420; q += 12) g.lineTo(q, y + Math.sin(q / 60 + T * v) * a); g.lineTo(420, 2100); g.fill(); g.restore(); }
}
const X0 = 590;
ESCENAS.gancho = (p, at) => { costa(p, X0, cl(at("pasamanos") / .9)); const c = at("condicion"); sello("¿CUÁL?", 285, 800, "#ffc93c", c, 100); visto(300, 850, 100, c < 0 ? at("pasamanos") - .5 : -1); };
ESCENAS.lugares = (p, at) => {
  const t = at("o"), k = sale(t / .3);
  if (k < 1) con({ x: -1080 * k, a: 1 - k }, () => { luz(CX, 1050, 620, "rgba(60,190,200,.45)"); caja(40, 1260, 1000, 60, 10, "#d9b98f"); g.fillStyle = grad(0, 1320, 0, 1600, "#8d6e4f", "#2d2118"); g.fillRect(70, 1320, 940, 230); barandal(100, 1260, 880, 420, 4, cl((p + .1) / .7), { e: 1.5 }); etiqueta("TERRAZA", CX, 1440, "#5cc4ff", at("terraza") / .25, 64); });
  if (k > 0) con({ x: 1080 * (1 - k), a: k }, () => { dibujaGradas(9, .45 + Math.max(0, t) * 2.4); etiqueta("GRADAS", 330, 780, "#ffc93c", at("gradas") / .25, 64); });
};
ESCENAS.distancia = (p, at) => {
  const t = at("minimo"), k = sale(t / 1.1), x = lerp(300, 620, k), ok = at("metros") > .1; costa(p, x, 1);
  const c = ok ? "#35d07f" : "#ff5a4f", a = 262, b = x - 6, y = 1610; g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 10; g.lineCap = "round";
  if (t > -.2) { g.setLineDash([22, 18]); g.beginPath(); g.moveTo(a, 1420); g.lineTo(a, y + 40); g.moveTo(b, 1420); g.lineTo(b, y + 40); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(a + 24, y); g.lineTo(b - 24, y); g.stroke(); for (const [q, s] of [[a, 1], [b, -1]]) { g.beginPath(); g.moveTo(q + s * 6, y); g.lineTo(q + s * 40, y - 24); g.lineTo(q + s * 40, y + 24); g.fill(); } }
  contador(String(Math.round(50 * k)), "metros", 330, 760, (t + .2) / .3); sello("MÍNIMO", 330, 930, "#35d07f", at("metros"), 78);
};
ESCENAS.sal = (p, at) => {
  const b = at("brisa"), m = at("mancha"); luz(CX, 1050, 640, "rgba(255,170,90,.35)"); caja(20, 1400, 1040, 50, 8, "#d9b98f"); barandal(110, 1400, 860, 660, 2, 1, { e: 2.6 });
  g.save(); g.beginPath(); g.roundRect(70, 704, 944, 78, 39); for (const x of [110, 540, 970]) g.rect(x - 23, 740, 46, 660); g.clip(); manchas(70, 704, 944, 78, 30, m / .7, 34); for (const x of [110, 540, 970]) manchas(x - 23, 780, 46, 600, 13, (m - .1) / .7, 26); g.restore();
  if (b > 0) for (let i = 0; i < 60; i++) { // brisa con cristales de sal
    const f = (b * (.55 + .5 * azar(i)) + azar(i + 31)) % 1, x = -80 + 1240 * f, y = 640 + 780 * azar(i + 60) + 46 * Math.sin(f * 9 + i), q = cl(b / .3) * Math.sin(Math.PI * f);
    if (i % 5 === 0) { g.strokeStyle = `rgba(200,238,255,${.45 * q})`; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(x - 150, y); g.quadraticCurveTo(x - 60, y - 28, x, y); g.stroke(); } else con({ x, y, r: f * 8 + i, a: q }, () => { const z = 8 + 9 * azar(i + 9); caja(-z, -z, z * 2, z * 2, 3, "#fff", "#9fd8ee", 2); });
  }
  sello("SAL", 250, 1545, "#bfeaff", at("sal"), 100); sello("MANCHAS", 720, 1545, "#ff8a4a", m, 88);
};
ESCENAS.frecuencia = (p, at) => {
  luz(CX, 1050, 660, "rgba(255,90,90,.35)"); const t = at("mantenimiento");
  [["LEJOS DEL MAR", 820, [0, 6], "#5cc4ff", 0], ["CERCA DEL MAR", 1270, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], "#ff5a4f", .15]].forEach(([n, y, ms, c, r], z) => con({ x: CX, y, s: pop((p + .06 - r) / .35) }, () => {
    g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = 40; caja(-420, -200, 840, 390, 30, "#fbf7ec"); g.shadowBlur = 0; caja(-420, -200, 840, 96, [30, 30, 0, 0], c); texto(n, 0, -150, 56, "#fff", 900);
    "ENE FEB MAR ABR MAY JUN JUL AGO SEP OCT NOV DIC".split(" ").forEach((m, i) => { const x = -345 + (i % 6) * 138, yy = -36 + Math.floor(i / 6) * 136, j = ms.indexOf(i); caja(x - 58, yy - 56, 116, 118, 14, "#e3e6e0"); texto(m, x, yy - 32, 28, "#7a8583", 800);
      if (j >= 0) con({ x, y: yy + 24, s: pop((t - j * .07) / .25) }, () => { g.beginPath(); g.moveTo(0, -34); g.bezierCurveTo(10, -14, 26, -4, 26, 10); g.arc(0, 10, 26, 0, Math.PI); g.bezierCurveTo(-26, -4, -10, -14, 0, -34); g.fillStyle = z ? "#e2473c" : "#2f9fe0"; g.fill(); }); });
  })); sello("MÁS SEGUIDO", CX, 1585, "#ffc93c", at("frecuente"), 88);
};
ESCENAS.lavado = (p, at, dur) => { // mitad izquierda con limpia acero y franela, mitad derecha con agua
  const r = at("limpia"), f = at("franela"), w = at("lavalo"), fin = at("dulce") - .2, PX = [110, 540, 970]; luz(CX, 1050, 640, "rgba(80,180,255,.45)"); caja(20, 1400, 1040, 50, 8, "#d9b98f"); barandal(110, 1400, 860, 660, 2, 1, { e: 2.6 });
  const a = cl((f + .15) / .75), b = cl((w - .1) / .8), x1 = 70 + 500 * a, y2 = lerp(690, 1410, b);
  g.save(); g.beginPath(); g.rect(x1, 600, Math.max(0, 570 - x1), 900); g.rect(570, y2, 520, Math.max(0, 1410 - y2)); g.clip(); g.beginPath(); g.roundRect(70, 704, 944, 78, 39); for (const x of PX) g.rect(x - 23, 740, 46, 660); g.clip(); manchas(70, 704, 944, 78, 30, 1, 34); for (const x of PX) manchas(x - 23, 780, 46, 600, 13, 1, 26); g.restore();
  // bote con atomizador
  const sale1 = sale((w - .05) / .25); con({ x: 330 - 500 * sale1, y: 1130, r: -.1, s: pop((p + .05) / .35), a: 1 - sale1 }, () => {
    g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = 40; caja(-125, -130, 250, 370, 44, grad(-125, 0, 125, 0, "#b8c4ce", "#fff", "#9aa7b2")); g.shadowBlur = 0; caja(-125, -30, 250, 170, 0, "#1f6fb5"); texto("LIMPIA", 0, 22, 54, "#fff", 900); texto("ACERO", 0, 84, 58, "#ffc93c", 900);
    caja(-42, -190, 84, 70, 10, "#e2473c"); caja(-60, -262, 190, 78, 20, "#e2473c"); caja(126, -246, 34, 40, 8, "#2b333c"); g.strokeStyle = "#2b333c"; g.lineWidth = 18; g.lineCap = "round"; g.beginPath(); g.moveTo(74, -180); g.quadraticCurveTo(98, -150, 80, -116); g.stroke();
  });
  if (r > 0 && w < 0) for (let i = 0; i < 44; i++) { const q = (r * 1.7 + azar(i)) % 1, an = -.95 + .75 * (azar(i + 7) - .5), R = 40 + 300 * q; g.fillStyle = `rgba(215,242,255,${.85 * (1 - q)})`; g.beginPath(); g.arc(462 + Math.cos(an) * R, 868 + Math.sin(an) * R * .75, 4 + 9 * azar(i + 9) * (.5 + q), 0, 7); g.fill(); }
  // franela
  if (f > -.25 && w < .2) con({ x: x1 - 10, y: 742 + 16 * Math.sin(p * 24), r: .12 * Math.sin(p * 24), s: pop((f + .25) / .2) * (1 - sale((w) / .2)) }, () => { g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = 24; g.beginPath(); g.moveTo(-105, -62); g.quadraticCurveTo(0, -92, 105, -58); g.quadraticCurveTo(84, 20, 118, 96); g.quadraticCurveTo(50, 70, 8, 112); g.quadraticCurveTo(-50, 74, -116, 100); g.quadraticCurveTo(-86, 10, -105, -62); g.fillStyle = grad(-105, -60, 105, 110, "#ff9f4a", "#f07a24"); g.fill(); g.shadowBlur = 0; g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 6; for (const k of [-40, 30]) { g.beginPath(); g.moveTo(k, -66); g.quadraticCurveTo(k - 16, 20, k + 4, 78); g.stroke(); } });
  // agua
  if (w > -.1 && fin < .5) for (let i = 0; i < 90; i++) { const q = (w * (1.5 + azar(i)) + azar(i + 5) + 2) % 1, x = 590 + 420 * azar(i + 20) + 20 * q, y = 600 + 800 * q; g.strokeStyle = `rgba(120,215,255,${.9 * cl(w / .2) * cl((.5 - fin) / .3) * (1 - .5 * q)})`; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y + 46); g.stroke(); if (q > .92) { g.beginPath(); g.arc(x, 1400, 16, Math.PI, 0); g.stroke(); } }
  etiqueta("CON FRANELA", 290, 1545, "#ff9f4a", f / .25, 50); etiqueta("CON AGUA DULCE", 760, 1545, "#5cc4ff", at("agua") / .25, 50);
  visto(330, 1080, 100, fin); visto(760, 1080, 100, fin - .1);
  if (fin > 0) for (let i = 0; i < 5; i++) { const z = (18 + 22 * azar(i)) * pop((fin - i * .04) / .25); con({ x: 180 + i * 180, y: 700 + 60 * (azar(i + 4) - .5), r: p }, () => { g.fillStyle = "#fff"; g.beginPath(); for (let k = 0; k < 8; k++) { const R = k % 2 ? z * .3 : z; g[k ? "lineTo" : "moveTo"](Math.cos(k * Math.PI / 4) * R, Math.sin(k * Math.PI / 4) * R); } g.fill(); }); }
};
ESCENAS.vuelta = (p, at, dur) => { // una ola cruza la pantalla y deja el mismo dibujo del primer cuadro
  const t = at("entonces"), T = Math.max(.7, dur - (p - t) - .1), k = cl(t / T), lleno = k > .5; costa(p, X0, lleno ? 0 : 1, p - dur);
  con({ x: 330, y: 830, s: pop(at("cerca") / .3) * (1 - sale(t / .2)) }, () => { texto("¿?", 0, 0, 200, "#ffc93c", 900); });
  if (k > 0 && k < 1) for (const [d, c] of [[0, "#0e5a78"], [90, "#1f8aa8"], [190, "#5cc8d8"], [260, "#c9f4fa"]]) { const x = lerp(-300, 2700, k); g.fillStyle = c; g.beginPath(); g.moveTo(x - 1500 + d, -100); for (let y = -100; y <= 2100; y += 40) g.lineTo(x - d + 60 * Math.sin(y / 130 + p * 5) - 300 * Math.pow(y / 1920 - .6, 2), y); g.lineTo(x - 1500 + d, 2100); for (let y = 2100; y >= -100; y -= 40) g.lineTo(x - 1500 + d + 60 * Math.sin(y / 150 + p * 4), y); g.fill(); }
};
