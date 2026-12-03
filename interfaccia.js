/* ---------- battute senza ripetizioni ---------- */
const mazzi = {}, ultime = {};
function pesca(id, cat){
  const t = S.tono || "normale", reg = TONI[t] && TONI[t][id];
  const extra = esplicitoAttivo() && ESPLICITE[id][cat];
  const usaExtra = extra && Math.random() < .5;   /* circa una battuta su due */
  const lista = usaExtra ? extra : reg && reg[cat] != null ? reg[cat] : VOCI[id][cat];
  if (typeof lista === "string") return lista;
  const k = (usaExtra ? "x" : t) + ":" + id + ":" + cat;
  if (!mazzi[k] || !mazzi[k].length){
    const m = lista.map((_, i) => i);
    for (let i = m.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [m[i], m[j]] = [m[j], m[i]]; }
    if (m[m.length - 1] === ultime[k] && m.length > 1) [m[0], m[m.length - 1]] = [m[m.length - 1], m[0]];
    mazzi[k] = m;
  }
  const i = mazzi[k].pop(); ultime[k] = i;
  return lista[i];
}
const categoriaDi = st => ({equilibrio:"base", sete:"sete", assetata:"assetata", umido:"troppo"})[st];

/* ---------- interfaccia delle card ---------- */
const scaffale = document.getElementById("scaffale");
const annuncio = document.getElementById("annuncio");
const tilt = [-.8,.6,-.4,.9,-.6,.5,-.9,.4,-.5,.8];
const goccia = n => Array.from({length:n}, (_, i) => `<i style="--x:${18 + i * 64 / (n - 1)}%;--d:${(i % 3) * .12}s"></i>`).join("");
scaffale.innerHTML = PIANTE.map((p, i) => {
  const w = ACQUA[p.id];
  return `<article class="card" data-id="${p.id}" data-cat="${p.cat}" style="--tint:${p.tint};--accent:${p.accent};--r:${tilt[i % tilt.length]}deg">
    <div class="vetro" data-apri>
      ${disegno(p)}
      <div class="gocce" aria-hidden="true">${goccia(7)}</div>
      <div class="allaga" aria-hidden="true"></div>
      <div class="secche" aria-hidden="true">${[[30,-14,.0,120],[44,10,.25,140],[58,-8,.5,110],[66,16,.15,135],[38,6,.65,125],[52,-18,.8,130]].map(([x,dx,d,h]) => `<i style="--x:${x}%;--dx:${dx}px;--d:${d}s;--h:${h}"></i>`).join("")}</div>
      <p class="lapide" aria-hidden="true"></p>
    </div>
    <button class="gelo" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M5.8 5.8l12.4 12.4" stroke="currentColor" stroke-width="2.6"/></svg></button>
    <p class="fumetto" aria-hidden="true"></p>
    <div class="cartellino">
      <button class="apri" type="button" aria-haspopup="dialog"><span class="nome">${p.nome}</span><span class="carattere">${p.carattere}</span><span class="ritratto-card">${p.ritratto}</span></button>
      <div class="acqua">
        <div class="barra" role="progressbar" aria-label="Acqua nel terriccio: ${p.nome}" aria-valuemin="0" aria-valuemax="100">
          <i class="ideale" style="left:${w.lo}%;width:${w.hi - w.lo}%"></i><b class="livello"></b>
        </div>
        <div class="riga"><span class="stato"></span><span class="conta"></span></div>
      </div>
      <div class="azioni"><button class="annaffia" type="button">Annaffia</button><button class="scheda-btn" type="button" aria-haspopup="dialog" aria-label="Apri la scheda: ${p.nome}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 10.8v6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="7.4" r="1.4" fill="currentColor"/></svg><span>Scheda</span></button><div class="altre"><button class="drena" type="button">Drena · ${COSTO.drena} 🪙</button><button class="stile-btn" type="button" aria-haspopup="dialog">Personalizza</button><button class="pota" type="button" hidden>✂ Pota · ${COSTO.pota} 🪙 (ora rende la metà)</button></div></div>
    </div>
  </article>`;
}).join("");
const card = id => scaffale.querySelector(`.card[data-id="${id}"]`);

const nomeDiPianta = id => PIANTE.find(x => x.id === id).nome;
function disegnaMini(id){
  const m = document.querySelector(`.mini[data-id="${id}"]`), p = S.piante[id], st = statoDi(id);
  m.dataset.stato = st;
  const foto = m.querySelector(".foto"), aspetto = chiaveFigura(id);
  if (foto.dataset.aspetto !== aspetto){ foto.dataset.aspetto = aspetto; foto.style.backgroundImage = `url(${IMG(id)})`; }
  m.querySelector("b").style.width = Math.min(p.livello, 100) + "%";
  const taglia = daPotare(id) && st !== "sete" && st !== "assetata";
  m.classList.toggle("gelata", !!p.gelo); m.classList.toggle("da-potare", taglia && !p.gelo);
  const testo = p.gelo ? `Riattiva ${nomeDiPianta(id)}: bloccata` : `${p.morta ? "Ripianta" : taglia ? "Pota" : "Annaffia"} ${nomeDiPianta(id)}: ${ETICHETTE[st]}`;
  if (m.title !== testo){ m.title = testo; m.setAttribute("aria-label", testo); }
}
function disegnaCard(id){
  disegnaMini(id);
  const c = card(id), p = S.piante[id], st = statoDi(id);
  c.dataset.stato = st;
  decora(c.querySelector(".pianta"), id);
  const gelata = !!p.gelo && !p.morta, potare = daPotare(id) && !gelata;
  c.classList.toggle("gelata", gelata);
  const g = c.querySelector(".gelo");
  g.hidden = !!p.morta; g.setAttribute("aria-pressed", gelata);
  const tg = gelata ? `Riattiva ${nomeDiPianta(id)}` : `Blocca ${nomeDiPianta(id)}${S.sbloccate.includes(id) ? "" : ` (${COSTO.gelo} monete la prima volta)`}`;
  if (g.title !== tg){ g.title = tg; g.setAttribute("aria-label", tg); }
  const dr = c.querySelector(".drena");
  dr.disabled = !!p.morta || gelata;
  const td = !p.morta && p.livello === 0 ? `Secca del tutto · ${COSTO.drena} 🪙` : `Drena · ${COSTO.drena} 🪙`;
  if (dr.textContent !== td) dr.textContent = td;
  c.querySelector(".pota").hidden = !potare;
  c.querySelector(".lapide").textContent = p.morta === "secco" ? (MASCHILI.has(id) ? "Seccato" : "Seccata") : p.morta ? (MASCHILI.has(id) ? "Annegato" : "Annegata") : "";
  const b = c.querySelector(".barra"), lv = Math.round(Math.min(p.livello, 100));
  b.querySelector(".livello").style.width = lv + "%";
  b.setAttribute("aria-valuenow", lv);
  b.setAttribute("aria-valuetext", ETICHETTE[st]);
  c.querySelector(".stato").textContent = gelata ? (MASCHILI.has(id) ? "Bloccato" : "Bloccata") : (p.morta && MASCHILI.has(id)) ? ETICHETTE_M[st] : ETICHETTE[st] + (potare ? " · da potare" : "");
  c.querySelector(".conta").textContent = p.conta === 1 ? "1 annaffiatura" : p.conta + " annaffiature";
  const btn = c.querySelector(".annaffia");
  btn.disabled = gelata;
  btn.textContent = p.morta ? `Ripianta · ${COSTO.ripianta} 🪙` : `Annaffia · ${COSTO.acqua} 🪙`;
  btn.setAttribute("aria-label", (p.morta ? "Ripianta " : "Annaffia ") + PIANTE.find(x => x.id === id).nome);
}

const timerFumetto = {}, occupata = {}, riservata = {};
function parla(id, testo, ms = 6500){
  const c = card(id); if (!c) return;
  const f = c.querySelector(".fumetto");
  f.textContent = testo;
  f.classList.remove("su"); void f.offsetWidth; f.classList.add("su");
  clearTimeout(timerFumetto[id]);
  const durata = Math.max(ms, 6000 + testo.length * 90);   /* più la frase è lunga, più resta */
  timerFumetto[id] = setTimeout(() => f.classList.remove("su"), durata);
  occupata[id] = Date.now() + durata;
  if (esplicitoAttivo() && eEsplicita(testo)){ piu("spinte"); }
  annuncio.textContent = PIANTE.find(x => x.id === id).nome + ": " + testo;
  ultimaVoce = Date.now();
}

/* battute spontanee in coda: una alla volta, mai più di tre in attesa */
const coda = [];
let codaAttiva = false;
function mormora(id, cat){
  if (S.piante[id].gelo || dialogoInCorso || occupata[id] > Date.now() || coda.some(x => x.id === id)) return;
  if (coda.length >= 3) coda.shift();
  coda.push({id, cat});
  if (!codaAttiva) scorri();
}
function scorri(){
  const x = coda.shift();
  if (!x){ codaAttiva = false; return; }
  codaAttiva = true;
  if (sveglia(x.id)) parla(x.id, pesca(x.id, x.cat));
  setTimeout(scorri, 1600);
}
