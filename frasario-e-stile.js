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

/* ---------- personalizza: occhiali, vaso, papillon, lucine ---------- */
const dlgStile = document.getElementById("stile");
let stileDi = null;
function disegnaStile(){
  const id = stileDi, p = PIANTE.find(x => x.id === id), a = PROG.acc[id] || {}, avuti = a.avuti || {};
  dlgStile.style.setProperty("--tint", p.tint);
  document.getElementById("stile-titolo").textContent = p.nome;
  document.getElementById("stile-monete").textContent = `Hai 🪙 ${numero(S.monete)} monete`;
  decora(dlgStile.querySelector(".pianta"), id);
  document.getElementById("stile-scelte").innerHTML = Object.entries(ACCESSORI).map(([tipo, g]) => {
    if (tipo === "lucine" && !natale()) return `<fieldset><legend>${g.titolo}</legend><p>Tornano dal 25 novembre al 6 gennaio.</p></fieldset>`;
    const scelto = tipo === "lucine" ? (a.lucine ? "natale" : null) : a[tipo] || null;
    return `<fieldset><legend>${g.titolo}</legend><button type="button" data-tipo="${tipo}" data-v="" aria-pressed="${!scelto}">${tipo === "vaso" ? "Originale" : "Niente"}</button>${Object.entries(g.voci).map(([v, [nome, prezzo]]) => {
      const mio = avuti[tipo + ":" + v];
      return `<button type="button" data-tipo="${tipo}" data-v="${v}" aria-pressed="${scelto === v}" ${!mio && S.monete < prezzo ? "disabled" : ""}>${tipo === "vaso" ? `<i style="background:${COLORI_VASO[v][1]}"></i>` : ""}${nome}${mio ? "" : ` · ${prezzo} 🪙`}</button>`;
    }).join("")}</fieldset>`;
  }).join("");
}
function personalizza(id){
  stileDi = id;
  const p = PIANTE.find(x => x.id === id);
  dlgStile.querySelector(".vetro").innerHTML = disegno(p);
  disegnaStile(); dlgStile.showModal(); dlgStile.scrollTop = 0;
}
document.getElementById("stile-scelte").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const {tipo, v} = b.dataset, id = stileDi, a = PROG.acc[id] || (PROG.acc[id] = {});
  a.avuti = a.avuti || {};
  if (v && !a.avuti[tipo + ":" + v]){
    const prezzo = ACCESSORI[tipo].voci[v][1];
    if (S.monete < prezzo) return;
    S.monete -= prezzo; a.avuti[tipo + ":" + v] = 1; piu("accessori");
  }
  a[tipo] = tipo === "lucine" ? !!v : v || null;
  salvaProg(); salva(); aggiornaPrimato(); disegnaCard(id);
  const y = dlgStile.scrollTop; disegnaStile(); dlgStile.scrollTop = y;
});
document.getElementById("stile-chiudi").addEventListener("click", () => dlgStile.close());
