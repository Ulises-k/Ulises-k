// Un dibujo por escena. p = segundos en la escena; at("palabra") = segundos desde que se dice.
function tubo(x, y, w, h, o = {}) { // tubo pulido centrado; oxido de 0 a 1
  con({ x, y, r: o.r || 0, s: o.s ?? 1, a: o.a ?? 1 }, () => {
    const e = w * .17, cuerpo = () => { g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(-w / 2, h / 2); g.ellipse(0, h / 2, w / 2, e, 0, Math.PI, 0, true); g.lineTo(w / 2, -h / 2); g.closePath(); };
    g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 40; g.shadowOffsetY = 18; cuerpo(); g.fillStyle = grad(-w / 2, 0, w / 2, 0, "#4d5862", "#aab6c0", "#ffffff", "#c3cdd6", "#75818c", "#a7b2bc", "#444e57"); g.fill(); g.shadowColor = "transparent";
    g.save(); cuerpo(); g.clip();
    if (o.oxido > 0) for (let i = 0; i < 30; i++) {
      const k = cl(o.oxido * 1.7 - azar(i + 3) * .8), px = (azar(i + 40) - .5) * w, py = (azar(i + 70) - .5) * h, R = (18 + 50 * azar(i + 11)) * sale(k); if (R < 1) continue;
      g.fillStyle = ["rgba(150,66,20,.8)", "rgba(196,98,34,.72)", "rgba(104,42,14,.8)"][i % 3]; g.beginPath();
      const P = Array.from({ length: 11 }, (_, a) => { const q = R * (.68 + .45 * azar(i * 13 + a)), t = a / 11 * 6.283; return [px + Math.cos(t) * q, py + Math.sin(t) * q * 1.15]; }), M = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      g.moveTo(...M(P[10], P[0])); P.forEach((q, a) => g.quadraticCurveTo(...q, ...M(q, P[(a + 1) % 11]))); g.fill();
      if (i % 4 === 0) { g.fillStyle = "rgba(150,66,20,.5)"; g.fillRect(px - 5, py, 10, R * 2.4); }
    }
    if (o.barrido > 0 && o.barrido < 1) { const q = lerp(-h * .7, h * .7, o.barrido); g.fillStyle = "rgba(255,255,255,.75)"; g.beginPath(); g.moveTo(-w / 2, q); g.lineTo(w / 2, q - 90); g.lineTo(w / 2, q - 20); g.lineTo(-w / 2, q + 70); g.fill(); }
    g.restore();
    g.beginPath(); g.ellipse(0, -h / 2, w / 2, e, 0, 0, 7); g.fillStyle = "#e9eff4"; g.fill(); g.beginPath(); g.ellipse(0, -h / 2, w * .4, e * .74, 0, 0, 7); g.fillStyle = grad(0, -h / 2 - e, 0, -h / 2 + e, "#0f151b", "#4a545e"); g.fill();
  });
}
const TX = [230, 540, 850];
ESCENAS.gancho = (p, at) => {
  const t = at("oxidar"), foco = t < 0 ? Math.floor(p * 5) % 3 : 0;
  TX.forEach((x, i) => { const y = 1020, m = i === 0 && t > 0 ? Math.sin(t * 60) * 9 * Math.exp(-t * 7) : 0; if (i === foco) luz(x, 1020, 420, t < 0 ? "rgba(255,190,90,.65)" : "rgba(255,90,30,.8)"); tubo(x + m, y, 190, 640, { oxido: i === 0 ? cl(t / .9) : 0 }); if (t < 0) texto("?", x, y, 170, "#17212b", 900); });
  onda(TX[0], 1020, t, "255,140,70", 420); sello("ÓXIDO", 250, 1480, "#ff7a3d", t - .2, 76);
};
ESCENAS.iguales = (p, at) => { luz(CX, 1000, 700, "rgba(120,170,220,.5)"); TX.forEach((x, i) => tubo(x, 1000, 190, 640, { barrido: (p - .15 - i * .16) / .6 })); if (at("iguales") > 0) [385, 695].forEach((x) => con({ x, y: 1000, s: pop((at("iguales")) / .3) }, () => { caja(-46, -46, 92, 92, 46, "#0b1119", "#fff", 5); texto("=", 0, 0, 78); })); sello("INOXIDABLE", CX, 1470, "#9fd0ff", at("inoxidable"), 110); };
function ficha(n, color, p, at) { // número enorme a la izquierda
  const t = at(n), k = sale(t / .18); if (t > 0) { luz(330, 760, 420, color, .5); con({ x: 330, y: 760, s: lerp(2, 1, k), a: k }, () => { g.shadowColor = color; g.shadowBlur = 50; texto(n, 0, 0, 230, "#fff", 900); g.shadowBlur = 0; texto("AISI", 0, -150, 52, color, 900); }); onda(330, 760, t); }
}
function barra(nom, val, max, y, color, k) { if (k <= 0) return; const L = 470; g.globalAlpha = cl(k * 4); texto(nom, 100, y - 58, 44, "#fff", 800, "left"); caja(100, y - 26, L, 52, 26, "rgba(255,255,255,.13)"); caja(100, y - 26, Math.max(52, L * val / max * sale(k)), 52, 26, color); g.globalAlpha = 1; }
ESCENAS.g201 = (p, at) => {
  ficha("201", "#ff8a4a", p, at); luz(800, 1050, 480, "rgba(255,110,40,.5)"); tubo(800, 1050, 250, 800, { oxido: cl((at("mancha") + .5) / 1.2) });
  const b = at("barato"); if (b > 0) for (let i = 0; i < 3; i++) con({ x: 215 + i * 115, y: 1000, s: pop((b - i * .06) / .3), a: i ? .25 : 1 }, () => { g.beginPath(); g.arc(0, 0, 48, 0, 7); g.fillStyle = grad(0, -48, 0, 48, "#ffe08a", "#c98a12"); g.fill(); texto("$", 0, 3, 62, "#6b4600", 900); });
  barra("NÍQUEL", 4, 8, 1220, "#ff8a4a", (at("poco")) / .5); sello("SE MANCHA", 350, 1440, "#ff5a4f", at("mancha"), 80);
};
ESCENAS.g304 = (p, at) => {
  ficha("304", "#5cc4ff", p, at); luz(800, 1050, 480, "rgba(80,180,255,.55)"); tubo(800, 1050, 250, 800, { barrido: (at("bueno")) / .7 });
  barra("NÍQUEL", 8, 8, 1120, "#5cc4ff", (at("mas")) / .8);
  const t = at("casa"); con({ x: 330, y: 1360, s: pop((at("bueno")) / .35) }, () => { g.fillStyle = "#e0a526"; g.beginPath(); g.moveTo(-150, -10); g.lineTo(0, -130); g.lineTo(150, -10); g.fill(); caja(-112, -12, 224, 140, 8, "#f4ead2"); caja(-30, 40, 60, 88, 6, "#17363a"); visto(125, 90, 52, t); });
};
function ola(y, a, v, c, p) { g.fillStyle = c; g.beginPath(); g.moveTo(-200, 2100); for (let x = -200; x <= 1280; x += 20) g.lineTo(x, y + Math.sin(x / 115 + p * v) * a + Math.sin(x / 47 + p * v * 1.6) * a * .25); g.lineTo(1280, 2100); g.fill(); }
ESCENAS.g316 = (p, at) => {
  ficha("316", "#4fe3d0", p, at); luz(800, 1000, 480, "rgba(60,230,210,.5)"); const t = at("resiste"), s = 1 - sale((t + .5) / 1);
  ola(1330 + s * 700, 34, 2.2, "rgba(20,110,140,.9)", p); tubo(800, 1050, 250, 800, { barrido: (at("mar")) / .7 });
  barra("MOLIBDENO", 1, 1, 1060, "#4fe3d0", (at("molibdeno")) / .8);
  if (t > 0) for (let i = 0; i < 26; i++) { const f = (t * .9 + azar(i)) % 1, a = Math.PI * (.75 + .9 * azar(i + 5)), R = 150 + 300 * f; const x = 700 + Math.cos(a) * R * .8, y = 1330 + Math.sin(a) * R + 420 * f * f; g.fillStyle = `rgba(225,250,255,${.9 * (1 - f)})`; g.beginPath(); g.arc(x, y, 5 + 9 * azar(i + 8), 0, 7); g.fill(); }
  ola(1420 + s * 700, 30, 3, "rgba(45,165,190,.85)", p); ola(1500 + s * 700, 26, -2.6, "rgba(110,215,225,.75)", p);
  sello("RESISTE MEJOR", 340, 1270, "#4fe3d0", at("sal"), 58);
};
ESCENAS.iman = (p, at) => {
  const t = at("tampoco"), y = 760 + 34 * Math.sin(p * 5) - 330 * (1 - sale((p + .1) / .4));
  luz(CX, 800, 560, "rgba(255,70,70,.45)");
  [["201", 270], ["304", 810]].forEach(([n, x]) => { tubo(x, 1220, 230, 440, {}); etiqueta(n, x, 1500, "#fff", p / .3, 58); });
  con({ x: CX, y, r: Math.sin(p * 2.6) * .12 }, () => { // herradura hacia abajo
    const arco = (c, w, a0, a1) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "butt"; g.beginPath(); g.arc(0, 0, 135, a0, a1); g.stroke(); };
    g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 40; arco("#d92b2b", 90, Math.PI, 0); g.shadowBlur = 0; for (const x of [-180, 90]) { caja(x, -2, 90, 100, 0, "#d92b2b"); caja(x, 98, 90, 62, 0, grad(x, 0, x + 90, 0, "#aab4bd", "#fff", "#8a95a0")); } g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 155, Math.PI * 1.1, Math.PI * 1.6); g.stroke();
  });
  if (t < 0) for (let i = 0; i < 3; i++) { const f = (p * 1.6 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${.6 * (1 - f)})`; g.lineWidth = 6; for (const s of [-1, 1]) { g.beginPath(); g.arc(CX + s * 135, y + 165, 30 + 90 * f, .3, Math.PI - .3); g.stroke(); } }
  equis(CX, 800, 165, t); if (at("distingue") > 0) con({ x: CX, y: 1220, s: pop(at("distingue") / .3) }, () => texto("¿?", 0, 0, 150, "#ffc93c", 900));
};
ESCENAS.papel = (p, at) => {
  const t = at("escrito"), k = pop((p + .05) / .4); luz(CX, 1020, 640, "rgba(150,90,255,.5)");
  con({ x: CX, y: 1040 + (1 - k) * 500, r: -.035 }, () => {
    g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 60; caja(-340, -430, 680, 860, 22, "#fbf7ec"); g.shadowBlur = 0; caja(-340, -430, 680, 130, [22, 22, 0, 0], "#3a4658"); texto("COTIZACIÓN", 0, -362, 64, "#fff", 900);
    for (let i = 0; i < 3; i++) caja(-280, -240 + i * 56, [520, 440, 480][i], 20, 10, "#cfd3cf");
    texto("Material:", -280, -48, 46, "#5d6a6a", 800, "left"); texto("Acero AISI 304", -280, 82, 78, "#17363a", 900, "left"); for (let i = 0; i < 3; i++) caja(-280, 220 + i * 56, [500, 380, 260][i], 20, 10, "#cfd3cf");
    if (t > -.1) { g.strokeStyle = "#ff3b30"; g.lineWidth = 13; g.lineCap = "round"; g.beginPath(); g.ellipse(-5, 82, 322, 84, -.03, -2.4, -2.4 + 6.6 * sale((t + .1) / .5)); g.stroke(); } visto(250, 330, 56, t - .3);
  });
};
const gradasBase = ESCENAS.gradas; ESCENAS.gradas = (p, at) => { gradasBase(p * 1.25); sello("304", 330, 780, "#ffc93c", at("304"), 120); };
ESCENAS.vuelta = (p, at, dur) => { // se tapan los números, se barajan y termina igual que el primer cuadro
  const t = at("casa"), tapa = sale(t / .3), fin = dur - p, giros = [[0, 1], [1, 2], [0, 2], [0, 1]], T0 = .25, paso = Math.max(.12, (dur - (p - t) - T0 - .12) / giros.length);
  const lugar = [0, 1, 2], pos = TX.map((x) => ({ x, y: 1020, z: 0 }));
  giros.forEach(([a, b], n) => { const k = cl((t - T0 - n * paso) / (paso * .92)); if (k <= 0) return; const e = k * k * (3 - 2 * k), ia = lugar.indexOf(a), ib = lugar.indexOf(b), h = Math.sin(Math.PI * e);
    pos[ia] = { x: lerp(TX[a], TX[b], e), y: 1020 + 90 * h, z: h }; pos[ib] = { x: lerp(TX[b], TX[a], e), y: 1020 - 90 * h, z: -h }; lugar[ia] = b; lugar[ib] = a; });
  luz(lerp(CX, TX[0], cl(1 - fin / .3)), 1020, lerp(620, 420, cl(1 - fin / .3)), "rgba(255,190,90,.65)");
  pos.map((q, i) => ({ ...q, i })).sort((a, b) => a.z - b.z).forEach(({ x, y, z, i }) => {
    con({ x, y, s: 1 + .07 * z }, () => { tubo(0, 0, 190, 640, { oxido: i ? 0 : .8 * (1 - tapa) }); con({ s: pop((t - .05) / .3) }, () => texto("?", 0, 0, 170, "#17212b", 900)); });
    if (tapa < 1) con({ x, y: 1440, a: 1 - tapa }, () => etiqueta(["201", "304", "316"][i], 0, 0, ["#ff8a4a", "#5cc4ff", "#4fe3d0"][i], p / .3, 58));
  });
};
