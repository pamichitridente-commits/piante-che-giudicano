/* ---------- frasario: frasi da sbloccare e far dire ---------- */
const PREZZO_FRASE = 25;
Object.values(FRASI_EXTRA).forEach(f => TUTTE_ESPLICITE.push(f[1]));
const haFrase = (id, i) => !!PROG.frasi[id + ":" + i];
/* ne sblocca una a caso tra le piante in serra; restituisce il nome della pianta */
function sbloccaFrase(){
  const libere = inSerra().flatMap(p => [0, 1].filter(i => !haFrase(p.id, i) && (i === 0 || esplicitoAttivo())).map(i => [p, i]));
  if (!libere.length) return "";
  const [p, i] = libere[Math.floor(Math.random() * libere.length)];
  PROG.frasi[p.id + ":" + i] = 1; return p.nome;
}
const dlgFrasario = document.getElementById("frasario");
function disegnaFrasario(){
  const e18 = esplicitoAttivo(), tot = inSerra().length * (e18 ? 2 : 1);
  const mie = inSerra().reduce((n, p) => n + haFrase(p.id, 0) + (e18 && haFrase(p.id, 1)), 0);
  document.getElementById("frasario-conta").textContent = `${mie} su ${tot} sbloccate · hai 🪙 ${numero(S.monete)}`;
  document.getElementById("frasario-nota").textContent = (e18 ? "" : "Le frasi senza filtri compaiono attivando «Senza filtri 18+». ") + "Si sbloccano con le missioni o con le monete.";
  document.getElementById("frasario-lista").innerHTML = inSerra().map(p => {
    const stato = S.piante[p.id], muta = stato.morta ? "Non può parlare: va ripiantata" : stato.gelo ? "Bloccata" : "";
    return `<li><span class="vetrina" style="background-color:${p.tint};background-image:url(${IMG(p.id)})"></span><div><b>${p.nome}</b>${[0, 1].filter(i => i === 0 || e18).map(i => haFrase(p.id, i)
      ? `<p class="battuta">«${FRASI_EXTRA[p.id][i]}»</p><button type="button" class="dilla" data-id="${p.id}" data-i="${i}" ${muta ? "disabled" : ""}>${muta || "Fai dire"}</button>`
      : `<button type="button" class="sblocca" data-id="${p.id}" data-i="${i}" ${S.monete < PREZZO_FRASE ? "disabled" : ""}>🔒 Frase ${i ? "senza filtri" : "pungente"} · ${PREZZO_FRASE} 🪙</button>`).join("")}</div></li>`;
  }).join("");
}
document.getElementById("frasario-apri").addEventListener("click", () => { disegnaFrasario(); dlgFrasario.showModal(); dlgFrasario.scrollTop = 0; });
document.getElementById("frasario-chiudi").addEventListener("click", () => dlgFrasario.close());
document.getElementById("frasario-lista").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const id = b.dataset.id, i = +b.dataset.i;
  if (b.classList.contains("sblocca")){
    if (haFrase(id, i) || S.monete < PREZZO_FRASE) return;
    S.monete -= PREZZO_FRASE; PROG.frasi[id + ":" + i] = 1; salvaProg(); salva(); aggiornaPrimato();
    const y = dlgFrasario.scrollTop; disegnaFrasario(); dlgFrasario.scrollTop = y; return;
  }
  if (S.piante[id].morta || S.piante[id].gelo || !haFrase(id, i) || (i && !esplicitoAttivo())) return;
  dlgFrasario.close();
  if (S.minimale){ S.minimale = false; mostraMinimale(); salva(); }
  if (card(id).hidden) filtri.querySelector('[data-cat="Tutte"]').click();
  card(id).scrollIntoView({block:"center", behavior:"smooth"});
  for (let j = coda.length - 1; j >= 0; j--) if (coda[j].id === id) coda.splice(j, 1);
  riservata[id] = Date.now() + 9000; parla(id, FRASI_EXTRA[id][i], 9000); verifica();
});

/* ---------- personalizza: si indossano gli oggetti comprati nel negozio ---------- */
const dlgStile = document.getElementById("stile");
let stileDi = null, scheda = "vaso";
const NOMI_SCHEDA = {vaso:"Vaso", cappello:"Cappelli", occhiali:"Occhiali", viso:"Viso", collo:"Collo", pianta:"Pianta", piedi:"Accanto", lucine:"Lucine"};
const accDi = id => PROG.acc[id] || {};
const sceltoDi = (a, tipo) => tipo === "lucine" ? (a.lucine ? "natale" : null) : a[tipo] || null;
const miniVaso = k => { const f = FANTASIE[k], hex = coloreVaso(k);
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs>${f ? f.vec("m") : ""}</defs><rect width="48" height="48" fill="${hex}"/>${f ? '<rect width="48" height="48" fill="url(#m)"/>' : ""}</svg>`); };
function disegnaStile(){
  const id = stileDi, p = PIANTE.find(x => x.id === id), a = accDi(id);
  dlgStile.style.setProperty("--tint", p.tint);
  document.getElementById("stile-titolo").textContent = p.nome;
  const tot = PROG.pacc.filter(k => k.startsWith("c:")).length;
  document.getElementById("stile-monete").textContent = tot ? `${tot} ${tot === 1 ? "oggetto tuo" : "oggetti tuoi"}, validi per tutte le piante` : "Non hai ancora oggetti";
  decora(dlgStile.querySelector(".pianta"), id, Object.assign({}, a, {_tutti:true}));
  const barra = document.getElementById("stile-prova"); barra.hidden = true; barra.innerHTML = "";
  document.getElementById("stile-tab").innerHTML = Object.keys(ACCESSORI).map(tipo => {
    const n = Object.keys(ACCESSORI[tipo].voci).filter(v => possiede(tipo, v)).length;
    return `<button type="button" role="tab" data-scheda="${tipo}" aria-selected="${tipo === scheda}">${NOMI_SCHEDA[tipo]}${n ? `<b>${n}</b>` : ""}</button>`;
  }).join("");
  const g = ACCESSORI[scheda], scelto = sceltoDi(a, scheda);
  const miei = Object.entries(g.voci).filter(([v]) => possiede(scheda, v));
  const bottoni = miei.map(([v, [nome, , o = {}]]) => {
    const ico = o.festa ? FESTE[o.festa].ico + " " : "", mini = scheda === "vaso" ? `<i style="background-image:url('${miniVaso(v)}')"></i>` : "";
    const nota = o.festa && !inFesta(o.festa) ? ` <small>(si vede ${quandoFesta(o.festa)})</small>` : "";
    return `<button type="button" data-tipo="${scheda}" data-v="${v}" aria-pressed="${scelto === v}">${mini}${ico}${nome}${nota}</button>`;
  }).join("");
  const base = `<button type="button" data-tipo="${scheda}" data-v="" aria-pressed="${!scelto}">${scheda === "vaso" ? "Originale" : "Niente"}</button>`;
  const mancano = Object.keys(g.voci).length - miei.length;
  const info = `<p class="stile-info">${miei.length ? "" : "Non hai ancora oggetti di questo tipo. "}${mancano ? `Ne trovi altri ${mancano} nel negozio.` : "Li hai tutti!"} ${mancano ? `<button type="button" class="vai-negozio" data-negozio="${scheda}">🛒 Vai al negozio</button>` : ""}</p>`;
  document.getElementById("stile-scelte").innerHTML = `<fieldset><legend>${g.titolo}</legend>${base}${bottoni}</fieldset>${info}`;
}
function personalizza(id){
  stileDi = id; scheda = "vaso";
  const p = PIANTE.find(x => x.id === id);
  dlgStile.querySelector(".vetro").innerHTML = disegno(p);
  disegnaStile(); dlgStile.showModal(); dlgStile.scrollTop = 0;
}
const ridisegnaStile = () => { const y = dlgStile.scrollTop; disegnaStile(); dlgStile.scrollTop = y; };
function mettiOggetto(id, tipo, v){
  const a = PROG.acc[id] || (PROG.acc[id] = {});
  a[tipo] = tipo === "lucine" ? !!v : v || null;
  salvaProg(); salva(); aggiornaPrimato(); disegnaCard(id);
}
document.getElementById("stile-scelte").addEventListener("click", e => {
  const n = e.target.closest("[data-negozio]"); if (n) { dlgStile.close(); negozioCosmetici(n.dataset.negozio); return; }
  const b = e.target.closest("button[data-tipo]"); if (!b) return;
  const {tipo, v} = b.dataset;
  if (v && !possiede(tipo, v)) return;
  mettiOggetto(stileDi, tipo, v); ridisegnaStile();
});
document.getElementById("stile-tab").addEventListener("click", e => {
  const b = e.target.closest("button[data-scheda]"); if (!b) return;
  scheda = b.dataset.scheda; ridisegnaStile();
});
document.getElementById("stile-chiudi").addEventListener("click", () => dlgStile.close());
