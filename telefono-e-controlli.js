const esplicitoAttivo = () => !!S.esplicito && S.tono !== "tranquillo";
const eEsplicita = testo => TUTTE_ESPLICITE.some(f => { const [a, b = ""] = f.split("{nome}"); return f.includes("{nome}") ? testo.startsWith(a) && testo.endsWith(b) : testo === f; });

const tel = {
  pannello: document.getElementById("telefono"), lista: document.getElementById("tel-lista"),
  badge: document.getElementById("tel-badge"), fab: document.getElementById("tel-apri"),
  ora: document.getElementById("tel-ora"), dnd: document.getElementById("tel-dnd"),
  chiudi: document.getElementById("tel-chiudi"), banner: document.getElementById("tel-banner"), letti: document.getElementById("tel-letti")
};
let telAperto = false, telOcc = false, timerBanner = null;
const codaTel = [];
const pianta = id => PIANTE.find(x => x.id === id);
const due = n => String(n).padStart(2, "0");
const oraSerra = g => { const m = Math.floor((g % 1) * 1440); return `Giorno ${Math.floor(g) + 1}, ${due(Math.floor(m / 60))}:${due(m % 60)}`; };

function notifica(da, testo){
  if (codaTel.length >= 4) codaTel.shift();          /* moderazione: niente valanghe */
  codaTel.push({da, testo});
  if (!telOcc) consegna();
}
function consegna(){
  const x = codaTel.shift();
  if (!x){ telOcc = false; return; }
  telOcc = true;
  const m = {da:x.da, testo:x.testo, g:S.giorno, letta:telAperto};
  S.notifiche.unshift(m);
  if (S.notifiche.length > 50) S.notifiche.length = 50;
  if (!telAperto) S.nonLette++;
  disegnaTel(); salva();
  if (!telAperto && !S.dnd && !S.minimale){
    mostraBanner(m);
    tel.fab.classList.remove("squilla"); void tel.fab.offsetWidth; tel.fab.classList.add("squilla");
  }
  setTimeout(consegna, 2600);
}
const avatar = id => { const p = pianta(id); return `<span class="avatar" style="--tint:${p.tint};background-image:url(${IMG(id)})"></span>`; };
function disegnaTel(){
  tel.badge.hidden = !S.nonLette;
  tel.badge.textContent = S.nonLette;
  tel.fab.setAttribute("aria-label", "Telefono" + (S.nonLette ? `, ${S.nonLette} messaggi non letti` : ""));
  tel.dnd.setAttribute("aria-pressed", !!S.dnd);
  tel.letti.hidden = !S.notifiche.length;
  tel.lista.innerHTML = S.notifiche.length
    ? S.notifiche.map(m => `<li class="msg${m.letta ? "" : " nuovo"}">${avatar(m.da)}<div><p class="msg-testa"><b>${pianta(m.da).nome}</b><time>${oraSerra(m.g)}</time></p><p>${m.testo}</p></div></li>`).join("")
    : `<li class="vuoto">Nessun messaggio. Per ora stanno tutte bene, oppure tacciono.</li>`;
}
function mostraBanner(m){
  tel.banner.innerHTML = `${avatar(m.da)}<div><b>${pianta(m.da).nome}</b><p>${m.testo}</p></div>`;
  tel.banner.hidden = false;
  requestAnimationFrame(() => tel.banner.classList.add("su"));
  clearTimeout(timerBanner);
  timerBanner = setTimeout(nascondiBanner, 6000 + m.testo.length * 80);
}
function nascondiBanner(){ tel.banner.classList.remove("su"); setTimeout(() => { if (!tel.banner.classList.contains("su")) tel.banner.hidden = true; }, 260); }
function telefono(apri){
  telAperto = apri;
  tel.pannello.dataset.aperto = apri;
  tel.pannello.inert = !apri;
  tel.fab.setAttribute("aria-expanded", apri);
  if (apri){
    nascondiBanner();
    S.notifiche.forEach(m => m.letta = true); S.nonLette = 0;
    disegnaTel(); salva();
    tel.lista.scrollTop = 0;
    tel.chiudi.focus();
  } else tel.fab.focus();
}
tel.fab.addEventListener("click", () => telefono(!telAperto));
tel.chiudi.addEventListener("click", () => telefono(false));
tel.banner.addEventListener("click", () => telefono(true));
tel.dnd.addEventListener("click", () => { S.dnd = !S.dnd; if (S.dnd) nascondiBanner(); disegnaTel(); salva(); });
tel.letti.addEventListener("click", () => { S.notifiche = []; S.nonLette = 0; disegnaTel(); salva(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && telAperto && !dlgAperto()) telefono(false); });
const dlgAperto = () => ["come","scheda","avviso18","trofei","classifica","negozio","missioni","frasario","stile"].some(i => document.getElementById(i).open);
const orologio = () => { const d = new Date(); tel.ora.textContent = d.getHours() + ":" + due(d.getMinutes()); };
orologio(); setInterval(orologio, 15000);

/* trascuratezza: avviso dopo un giorno e mezzo di sete grave, soffiata del pettegolo un giorno dopo, ultimatum a terriccio vuoto */
function controllaTrascuratezza(id, stato){
  const p = S.piante[id];
  p.trasc = p.trasc || 0; p.avv = p.avv || 0;
  if (p.gelo) return;
  if (stato !== "assetata"){ p.trasc = 0; p.avv = 0; return; }
  if (p.trasc >= 1.5 && !(p.avv & 1)){ p.avv |= 1; notifica(id, pesca(id, "avviso")); }
  if (p.trasc >= 2.5 && !(p.avv & 2) && id !== "ficus-elastica" && sveglia("ficus-elastica")){
    p.avv |= 2; notifica("ficus-elastica", pesca("ficus-elastica", "spia").replace(/\{nome\}/g, pianta(id).nome));
  }
  if (p.livello === 0 && !(p.avv & 4)){ p.avv |= 4; notifica(id, pesca(id, "ultimatum")); }
}

/* ---------- il tempo della serra ---------- */
let ultimo = performance.now(), ultimaVoce = Date.now(), accumulo = 0;
const giornoEl = document.getElementById("giorno");
function passaTempo(giorni){
  if (S.finita) return;
  S.giorno += giorni;
  inSerra().forEach(({id}) => {
    const p = S.piante[id], w = ACQUA[id];
    if (p.morta) return;
    if (p.gelo){ if (p.nato != null) p.nato += giorni; return; }   /* bloccata: il tempo per lei non passa */
    const prima = statoDi(id), cresc = p.cresc || 0;
    p.cresc = cresc + giorni;
    if (cresc < POTATURA.giorni && p.cresc >= POTATURA.giorni){ avvisa(`✂ ${nomeDiPianta(id)} va potata: rende la metà.`); disegnaCard(id); }
    p.livello = Math.max(0, p.livello - w.consumo * giorni);
    if (p.livello <= w.hi && p.ecc > 0){ p.eccT += giorni; if (p.eccT >= 3){ p.ecc--; p.eccT = 0; } }
    if (p.livello === 0){ p.secco += giorni; if (p.secco >= w.secco){ muori(id, "secco"); return; } }
    else p.secco = 0;
    const dopo = statoDi(id);
    if (dopo !== prima && (dopo === "sete" || dopo === "assetata")) mormora(id, categoriaDi(dopo));
    if (dopo === "assetata") p.trasc = (p.trasc || 0) + giorni;
    controllaTrascuratezza(id, dopo);
    disegnaCard(id);
  });
  if (S.finita){ aggiornaGiorno(); return; }
  guadagna(giorni); contaSerie(giorni); verifica();
  aggiornaGiorno();
}
function ciclo(t){
  const dt = t - ultimo; ultimo = t;
  const ms = RITMI[S.ritmo];
  if (ms && !document.hidden && dt < 2000){
    passaTempo(dt / ms);
    accumulo += dt;
    /* chiacchiere ogni tanto, una pianta alla volta */
    if (Date.now() - ultimaVoce > Math.max(ms * 1.3, 7000) && Math.random() < .02){
      const vive = inSerra().filter(x => sveglia(x.id));
      if (vive.length){ const x = vive[Math.floor(Math.random() * vive.length)]; mormora(x.id, categoriaDi(statoDi(x.id))); }
    }
    if (accumulo > 2000){ accumulo = 0; salva(); }
  }
  requestAnimationFrame(ciclo);
}

/* ---------- regia: ritmo e ricomincia ---------- */
const regia = document.getElementById("ritmo");
const tastoPausa = document.getElementById("pausa");
const inPausa = () => S.ritmo === "pausa";
function mostraRitmo(){
  if (!S.velocita) S.velocita = inPausa() ? "normale" : S.ritmo;
  regia.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.ritmo === S.velocita));
  regia.classList.toggle("fermo", inPausa());
  tastoPausa.setAttribute("aria-pressed", inPausa());
  const t = inPausa() ? "Riprendi" : "Metti in pausa";
  tastoPausa.setAttribute("aria-label", t); tastoPausa.title = t;
  document.body.classList.toggle("in-pausa", inPausa());
  aggiornaGiorno();
}
const tono = document.getElementById("tono");
const dlgCome = document.getElementById("come");
document.getElementById("come-apri").addEventListener("click", () => { dlgCome.showModal(); dlgCome.scrollTop = 0; });
document.getElementById("come-chiudi").addEventListener("click", () => dlgCome.close());
/* un clic sullo sfondo scuro, fuori dal riquadro, chiude qualunque finestra */
document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", e => {
  if (e.target !== d) return;
  const r = d.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
}));
const tasto18 = document.getElementById("esplicito"), avviso18 = document.getElementById("avviso18");
const mostraTono = () => {
  tono.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.tono === (S.tono || "normale")));
  tasto18.disabled = S.tono === "tranquillo";
  tasto18.setAttribute("aria-pressed", esplicitoAttivo());
  tasto18.title = tasto18.disabled ? "Disponibile con Normale o Pungente" : "Parolacce e doppi sensi, solo per maggiorenni";
};
/* spegnendo l'opzione spariscono anche le frasi esplicite già a schermo e sul telefono */
function pulisciEsplicite(){
  S.notifiche = S.notifiche.filter(m => !eEsplicita(m.testo));
  S.nonLette = S.notifiche.filter(m => !m.letta).length;
  for (let i = codaTel.length - 1; i >= 0; i--) if (eEsplicita(codaTel[i].testo)) codaTel.splice(i, 1);
  scaffale.querySelectorAll(".fumetto").forEach(f => { if (eEsplicita(f.textContent)) { f.classList.remove("su"); f.textContent = ""; } });
  annuncio.textContent = ""; nascondiBanner(); disegnaTel();
}
tasto18.addEventListener("click", () => {
  if (S.esplicito){ S.esplicito = false; pulisciEsplicite(); mostraTono(); salva(); }
  else avviso18.showModal();
});
document.getElementById("avviso18-no").addEventListener("click", () => avviso18.close());
document.getElementById("avviso18-si").addEventListener("click", () => {
  S.esplicito = true; avviso18.close(); mostraTono(); salva();
  const vive = inSerra().filter(x => sveglia(x.id));
  if (vive.length){
    const x = vive[Math.floor(Math.random() * vive.length)], l = ESPLICITE[x.id][categoriaDi(statoDi(x.id))];
    parla(x.id, l[Math.floor(Math.random() * l.length)]);
  }
});
tono.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  S.tono = b.dataset.tono; if (S.tono === "tranquillo") pulisciEsplicite(); mostraTono(); salva();
  /* una pianta a caso dà subito un assaggio del nuovo tono */
  const vive = inSerra().filter(x => sveglia(x.id));
  if (vive.length){ const x = vive[Math.floor(Math.random() * vive.length)]; parla(x.id, pesca(x.id, categoriaDi(statoDi(x.id)))); }
});
function aggiornaGiorno(){ giornoEl.textContent = "Giorno " + (Math.floor(S.giorno) + 1) + (inPausa() ? ", in pausa" : ""); }
tastoPausa.addEventListener("click", () => { S.ritmo = inPausa() ? (S.velocita || "normale") : "pausa"; mostraRitmo(); salva(); });
regia.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; S.velocita = b.dataset.ritmo; S.ritmo = b.dataset.ritmo; mostraRitmo(); salva(); });
const reset = document.getElementById("ricomincia");
let conferma = null;
function ricomincia(){
  archivia();
  const r = S.velocita || "normale", tn = S.tono || "normale", ex = !!S.esplicito; const mn = !!S.minimale; S = nuovoStato(); S.esplicito = ex; S.minimale = mn; S.ritmo = "pausa"; S.velocita = r; S.tono = tn;
  PIANTE.forEach(({id}) => { disegnaCard(id); const c = card(id); c.classList.remove("si-secca"); c.querySelector(".fumetto").classList.remove("su"); });
  codaTel.length = 0; mostraSerra(); disegnaTel(); mostraRitmo(); aggiornaPrimato(); salvaProg(); salva();
}
reset.addEventListener("click", () => {
  if (!conferma){ reset.textContent = "Tocca ancora per confermare"; conferma = setTimeout(() => { reset.textContent = "Ricomincia"; conferma = null; }, 3500); return; }
  clearTimeout(conferma); conferma = null; reset.textContent = "Ricomincia";
  ricomincia();
});

/* ---------- game over ---------- */
const fine = document.getElementById("fine");
document.querySelector(".fine-vasi").style.backgroundImage = ["basilico","felce-boston","echinocactus"].map(i => `url(${IMG(i)})`).join(",");
function gameOver(){
  if (fine.open || !inSerra().every(x => S.piante[x.id].morta)) return;
  if (telAperto) telefono(false);
  if (dlg.open) dlg.close();
  const g = Math.floor(S.giorno) + 1, t = S.tot;
  document.getElementById("fine-testo").textContent =
    `Punteggio: ${numero(S.punti)}. Hai resistito ${g} ${g === 1 ? "giorno" : "giorni"} di serra e annaffiato ${t.acqua} ${t.acqua === 1 ? "volta" : "volte"}. ` +
    `Seccate: ${t.secche}. Annegate: ${t.annegate}. Le piante, dall'aldilà, continuano a giudicarti.`;
  fine.showModal();
  document.getElementById("fine-ricomincia").focus();
}
document.getElementById("fine-ricomincia").addEventListener("click", () => { fine.close(); ricomincia(); });
document.getElementById("fine-guarda").addEventListener("click", () => fine.close());

/* ---------- filtri e scheda ---------- */
const filtri = document.getElementById("filtri");
/* mostra solo le piante possedute e ricostruisce i filtri */
function mostraSerra(){
  const mie = inSerra(), ids = new Set(mie.map(x => x.id));
  const cats = ["Tutte", ...new Set(mie.map(p => p.cat))];
  filtri.innerHTML = cats.map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-cat="${c}">${c}<span>${c === "Tutte" ? mie.length : mie.filter(p => p.cat === c).length}</span></button>`).join("");
  scaffale.querySelectorAll(".card").forEach(c => { c.hidden = false; c.classList.toggle("assente", !ids.has(c.dataset.id)); });
  document.querySelectorAll(".mini").forEach(m => m.classList.toggle("assente", !ids.has(m.dataset.id)));
}
filtri.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  filtri.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
  scaffale.querySelectorAll(".card").forEach(c => c.hidden = !(b.dataset.cat === "Tutte" || c.dataset.cat === b.dataset.cat));
});

const dlg = document.getElementById("scheda");
let daRidare = null;
function apri(id){
  const p = PIANTE.find(x => x.id === id); if (!p) return;
  const w = ACQUA[id];
  dlg.style.setProperty("--tint", p.tint); dlg.style.setProperty("--accent", p.accent);
  dlg.innerHTML = `<div class="scheda">
    <div class="lato"><div class="vetro">${disegno(p)}</div><div class="ritratto"><b>${p.carattere}</b>${p.ritratto}</div></div>
    <div class="testo">
      <button class="chiudi" type="button" data-chiudi>Chiudi</button>
      <h2 id="scheda-nome">${p.nome}</h2>
      <p class="latino" style="font-size:16px;margin-bottom:0">${p.latino}</p>
      <dl class="breve breve-scheda"><dt>Luce</dt><dd>${p.breve.luce}</dd><dt>Acqua</dt><dd>${p.breve.acqua}</dd><dt>Origine</dt><dd>${p.breve.origine}</dd><dt>Animali</dt><dd>${p.breve.animali}</dd></dl>
      <h3>In natura</h3><p>${p.origine}</p>
      <h3>Come sta bene</h3>
      <dl class="cura"><dt>Luce</dt><dd>${p.luce}</dd><dt>Acqua</dt><dd>${p.acqua}</dd><dt>Temperatura</dt><dd>${p.temp}</dd><dt>Difficoltà</dt><dd>${p.diff}</dd><dt>Animali</dt><dd>${p.tox}</dd></dl>
      <h3>Curiosità</h3><p>${p.curiosita}</p>
      <h3>Consigli di coltivazione</h3><p>${p.cura}</p>
      <h3>Nel gioco</h3><p>Beve ${w.consumo >= 9 ? "molto" : w.consumo >= 6 ? "con regolarità" : "poco"}: resta in equilibrio tra il ${w.lo}% e il ${w.hi}% d'acqua. ${w.eccesso <= 2 ? "Tollera pochissimo le annaffiature di troppo." : "Sopporta qualche annaffiatura di troppo, ma non all'infinito."} La barra è un indicatore del gioco, non una misura reale del terriccio.</p>
      <h3>Fonti</h3><ul class="fonti">${p.fonti.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join("")}</ul><p class="nota-fonti">Dati verificati nel novembre 2026. La barra dell'acqua e i caratteri appartengono al gioco, non alla botanica.</p>
    </div></div>`;
  decora(dlg.querySelector(".pianta"), id);
  dlg.showModal();
  dlg.querySelector(".testo").scrollTop = 0;
  dlg.querySelector("[data-chiudi]").focus();
}
scaffale.addEventListener("click", e => {
  const c = e.target.closest(".card"); if (!c) return;
  if (e.target.closest(".annaffia")){ annaffia(c.dataset.id); return; }
  if (e.target.closest(".gelo")){ blocca(c.dataset.id); return; }
  if (e.target.closest(".drena")){ drena(c.dataset.id); return; }
  if (e.target.closest(".pota")){ pota(c.dataset.id); return; }
  if (e.target.closest(".stile-btn")){ personalizza(c.dataset.id); return; }
  if (e.target.closest(".apri") || e.target.closest(".scheda-btn") || e.target.closest("[data-apri]")){ daRidare = e.target.closest("button") || c.querySelector(".scheda-btn"); apri(c.dataset.id); }
});
dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-chiudi]")) dlg.close(); });
dlg.addEventListener("close", () => { if (daRidare) daRidare.focus(); });

const fineVasi = () => { document.querySelector(".fine-vasi").style.backgroundImage = ["basilico","felce-boston","echinocactus"].map(i => `url(${IMG(i)})`).join(","); };
document.getElementById("stili").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.dataset.stile === stileOra()) return;
  PROG.stile = b.dataset.stile; salvaProg(); mostraStile(); fineVasi();
  PIANTE.forEach(p => { if (card(p.id)) disegnaCard(p.id); });
});
const minima = document.getElementById("minima"), tastoMini = document.getElementById("minimale");
minima.innerHTML = PIANTE.map(({id, tint}) => { const w = ACQUA[id]; return `<button type="button" class="mini" data-id="${id}" style="--tint:${tint}"><span class="foto"></span><span class="acq"><i style="left:${w.lo}%;width:${w.hi - w.lo}%"></i><b></b></span><span class="segno" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8C9 7 5.8 10.700 5.800 14.600a6.200 6.200 0 0 0 12.400 0C18.200 10.700 15 7 12 2.800z"/></svg><em>♻</em><u>✂</u><s>🚫</s></span></button>`; }).join("");
minima.addEventListener("click", e => { const m = e.target.closest(".mini"); if (!m) return; const id = m.dataset.id; if (m.classList.contains("gelata")) blocca(id); else if (m.classList.contains("da-potare")) pota(id); else annaffia(id); });
function mostraMinimale(){
  document.body.classList.toggle("minimale", !!S.minimale);
  tastoMini.setAttribute("aria-pressed", !!S.minimale);
  tastoMini.textContent = S.minimale ? "Vista completa" : "Vista minimal";
  if (S.minimale){ nascondiBanner(); if (telAperto) telefono(false); }
}
tastoMini.addEventListener("click", () => { S.minimale = !S.minimale; mostraMinimale(); salva(); scrollTo(0, 0); });
const dlgTrofei = document.getElementById("trofei");
document.getElementById("trofei-apri").addEventListener("click", () => {
  document.getElementById("trofei-conta").textContent = `${TROFEI.filter(t => PROG.trofei[t[0]]).length} su ${TROFEI.length} sbloccati`;
  document.getElementById("trofei-record").textContent = "Record senza lutti. " + ORDINE_RITMO.map(v => `${NOMI_RITMO[v]}: ${Math.floor(PROG.record[v])}`).join(" · ");
  document.getElementById("trofei-lista").innerHTML = TROFEI.map(([id, ic, nome, desc, meta, val]) => `<li class="${PROG.trofei[id] ? "" : "chiuso"}"><span class="coppa" aria-hidden="true">${PROG.trofei[id] ? ic : "🔒"}</span><div><b>${nome}</b>${desc}<small>${PROG.trofei[id] ? "Sbloccato" : `${numero(Math.min(val() || 0, meta))} / ${numero(meta)}`}</small></div></li>`).join("");
  dlgTrofei.showModal(); dlgTrofei.scrollTop = 0;
});
document.getElementById("trofei-chiudi").addEventListener("click", () => dlgTrofei.close());
addEventListener("pagehide", () => { salva(); salvaProg(); });
setInterval(salvaProg, 5000);
const dlgNegozio = document.getElementById("negozio");
function disegnaNegozio(){
  document.getElementById("negozio-monete").textContent = `Hai 🪙 ${numero(S.monete)} monete`;
  document.getElementById("negozio-lista").innerHTML = Object.entries(NEGOZIO).sort((a, b) => a[1].prezzo - b[1].prezzo).map(([id, n]) => {
    const p = PIANTE.find(x => x.id === id), mia = S.extra.includes(id);
    return `<li><span class="vetrina" style="background-color:${p.tint};background-image:url(${IMG(id)})"></span><div><b>${p.nome}</b>${p.carattere}. ${n.nota}.<small>${n.punti} punti al giorno (una base ne dà 10)</small><button type="button" class="compra" data-id="${id}" ${mia || S.finita || S.monete < n.prezzo ? "disabled" : ""}>${mia ? "Già in serra" : `Compra · ${n.prezzo} 🪙`}</button></div></li>`;
  }).join("");
}
document.getElementById("negozio-apri").addEventListener("click", () => { disegnaNegozio(); dlgNegozio.showModal(); dlgNegozio.scrollTop = 0; });
document.getElementById("negozio-chiudi").addEventListener("click", () => dlgNegozio.close());
document.getElementById("negozio-lista").addEventListener("click", e => {
  const b = e.target.closest(".compra"); if (!b) return;
  const id = b.dataset.id, n = NEGOZIO[id];
  if (S.finita || S.extra.includes(id) || S.monete < n.prezzo) return;
  S.monete -= n.prezzo; S.extra.push(id); S.piante[id] = nuovaPianta(id);
  piu("acquisti"); mAgg("compra"); verifica(); salvaProg(); mostraSerra(); disegnaCard(id); aggiornaPrimato(); salva();
  dlgNegozio.close(); parla(id, pesca(id, "base"));
});
const dlgClassifica = document.getElementById("classifica");
document.getElementById("classifica-apri").addEventListener("click", () => {
  const ora = S.archiviata ? null : Object.assign(voceAttuale(), {ora:true});
  const righe = PROG.classifica.concat(ora || []).sort((a, b) => b.punti - a.punti).slice(0, 10);
  document.getElementById("classifica-totale").textContent = `Punti accumulati in tutto: ${numero(PROG.punti)}`;
  document.getElementById("classifica-lista").innerHTML = righe.map((r, i) => `<li><span>${i + 1}.</span><div><b>${numero(r.punti)} punti</b>${r.giorni} giorni · ${r.ora ? "partita in corso" : r.data}</div></li>`).join("");
  dlgClassifica.showModal();
});
document.getElementById("classifica-chiudi").addEventListener("click", () => dlgClassifica.close());
