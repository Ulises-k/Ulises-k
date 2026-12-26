// Mismos dibujos que como-cotizar. Aquí solo se dice qué palabra del guion corto dispara cada movimiento.
const usa = (id, m) => { const f = ESCENAS[id]; ESCENAS[id] = (p, at, dur) => f(p, (w) => (m[w] ? m[w](at, p) : at(w)), dur); };
usa("escribes", { cuentas: (at) => at("tu") });
usa("acuerdo", { hora: (at) => at("dia") - .25 });
usa("visita", { casa: (at, p) => p - .2, veo: (at) => at("casa") + .1, tomo: (at) => at("casa") - .1, medidas: (at) => at("medir") });
usa("cotiza", { mando: (at, p) => p - .1, escrito: (at) => at("cotizacion") - .4 });
