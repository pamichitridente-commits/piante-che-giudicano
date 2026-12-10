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
const dlgAperto = () => ["come","scheda","avviso18","trofei","classifica","negozio","anteprima","missioni","frasario","stile"].some(i => document.getElementById(i).open);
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
  mie.forEach(x => disegnaCard(x.id));   /* disegna chi è appena entrato in serra */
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
  document.getElementById("trofei-lista").innerHTML = TROFEI.map(([id, ic, nome, desc, meta, val]) => `<li class="${PROG.trofei[id] ? "" : "chiuso"}${id === "collezione" ? " super" : ""}"><span class="coppa" aria-hidden="true">${PROG.trofei[id] ? ic : "🔒"}</span><div><b>${nome}</b>${desc}<small>${PROG.trofei[id] ? "Sbloccato" : `${numero(Math.min(val() || 0, meta))} / ${numero(meta)}`}</small></div></li>`).join("");
  dlgTrofei.showModal(); dlgTrofei.scrollTop = 0;
});
document.getElementById("trofei-chiudi").addEventListener("click", () => dlgTrofei.close());
addEventListener("pagehide", () => { salva(); salvaProg(); });
setInterval(salvaProg, 5000);
const PACCHETTI_INFO = [["giungla","🌴 Giungla"],["deserto","🌵 Deserto"],["strane","🪤 Strane e affamate"],["cucina","🌿 Cucina"],["balcone","🌸 Balcone"],["mediterraneo","🫒 Mediterraneo"],["fiori","🌷 Fiori"],["frutteto","🍋 Frutteto"],["esotiche","🌺 Esotiche"]];
let filtroNeg = "tutte";
/* ---------- eventi casuali: rispondi con i pulsanti in basso a sinistra ---------- */
(() => {
  const el = document.getElementById("evento"), rnd = a => a[Math.floor(Math.random() * a.length)];
  let attivo = null, attesa = 60 + Math.random() * 40;
  const vive = () => inSerra().map(x => x.id).filter(sveglia);
  const acqua = (id, d, tetto) => { const p = S.piante[id], w = ACQUA[id]; p.livello = d < 0 ? Math.max(2, p.livello + d) : Math.min(Math.max(p.livello, tetto === "hi" ? w.hi : 100), p.livello + d); disegnaCard(id); };
  const scuoti = id => { const c = card(id); if (c){ c.classList.remove("scossa"); void c.offsetWidth; c.classList.add("scossa"); } };
  const nomeDi = id => PIANTE.find(x => x.id === id).nome;
  const EVENTI = [
    {peso:28, ok:"Tratta · 5 🪙", costo:5, nuovo(){ const id = rnd(vive()); return {id, testo:`🐛 Cocciniglie su ${nomeDi(id)}!`, apri:rnd(["Ho qualcosa sulle foglie. Non guardare. Va bene, guarda.","Qualcuno vive sulle mie foglie e non paga l'affitto."])}; },
      salva(e){ parla(e.id, rnd(["Meglio. Non ringraziarmi. Ringraziami.","Sono di nuovo sola, e finalmente è un sollievo."])); },
      perde(e){ if (!sveglia(e.id)) return; acqua(e.id, -18); scuoti(e.id); parla(e.id, rnd(["Hanno portato anche i parenti.","Mi stanno bevendo. Letteralmente."])); }},
    {peso:18, ok:"Abbassa le tende · 8 🪙", costo:8, nuovo(){ return {testo:"🌡️ Ondata di caldo: il terriccio si asciuga in fretta!", id:rnd(vive()), apri:"Qui dentro si cuoce, e non è un modo di dire."}; },
      salva(e){ parla(e.id, "All'ombra, finalmente. Quasi un clima."); },
      perde(e){ vive().forEach(id => acqua(id, -10)); parla(e.id, "Mi sto asciugando come un panno steso male."); }},
    {peso:20, ok:"Scaccia il gatto", costo:0, nuovo(){ return {testo:"🐈 Il gatto è salito sulla mensola.", id:rnd(vive()), apri:"Mi sta fissando. Come si fissa un antipasto."}; },
      salva(e){ parla(e.id, "Ha capito chi comanda. Non io, ma almeno non lui."); },
      perde(e){ const id = rnd(vive()); if (!id) return; acqua(id, -12); scuoti(id); parla(id, rnd(["Mi ha fatto un massaggio con la zampa. Ora ho meno acqua.","Ho visto il pavimento da molto vicino e non mi è piaciuto."])); }},
    {auto:true, peso:17, nuovo(){ return {testo:"🌧️ Dalla finestra aperta entra la pioggia: tutte bevono un po'.", id:rnd(vive()), apri:"Finalmente qualcuno che sa quando serve."}; },
      applica(e){ vive().forEach(id => acqua(id, 12, "hi")); }},
    {auto:true, peso:17, nuovo(){ return {testo:"🪙 Sotto un vaso hai trovato 12 monete.", id:rnd(vive()), apri:"Le tenevo io. Per sicurezza. Non mi guardare così."}; },
      applica(){ S.monete += 12; }}
  ];
  function chiudi(accettato){
    if (!attivo) return;
    const a = attivo; attivo = null; el.hidden = true; el.innerHTML = "";
    if (a.ev.auto) return;
    if (accettato){ if (S.monete < a.ev.costo) return chiudi(false); S.monete -= a.ev.costo; piu("eventi_risolti"); a.ev.salva(a.dati); }
    else { piu("eventi_ignorati"); a.ev.perde(a.dati); }
    salva(); aggiornaPrimato && aggiornaPrimato();
  }
  function lancia(){
    if (vive().length < 2) { attesa = 20; return; }
    const tot = EVENTI.reduce((n, e) => n + e.peso, 0); let r = Math.random() * tot, ev = EVENTI[0];
    for (const e of EVENTI){ if ((r -= e.peso) < 0){ ev = e; break; } }
    const dati = ev.nuovo(); attivo = {ev, dati, t: ev.auto ? 5 : 22}; piu("eventi");
    if (dati.id && sveglia(dati.id)) parla(dati.id, dati.apri);
    if (ev.auto){ ev.applica(dati); salva(); el.innerHTML = `<p>${dati.testo}</p>`; }
    else el.innerHTML = `<p>${dati.testo}</p><div><button type="button" class="si" data-e="si" ${S.monete < ev.costo ? "disabled" : ""}>${ev.ok}</button><button type="button" data-e="no">Ignora</button></div>`;
    el.hidden = false;
  }
  el.addEventListener("click", e => { const b = e.target.closest("button"); if (b && !b.disabled) chiudi(b.dataset.e === "si"); });
  setInterval(() => {
    if (inPausa() || S.finita || S.minimale || document.hidden || dlgAperto()) return;
    if (attivo){ if (--attivo.t <= 0) chiudi(false); return; }
    if (--attesa <= 0){ lancia(); attesa = 70 + Math.random() * 60; }
  }, 1000);
  window.eventoProva = () => { attesa = 0; };
})();
/* ---------- battibecchi tra tutte le piante, generati dai nomi ---------- */
(() => {
  const T = [
    ["{b}, hai preso la luce migliore della mensola. Non dico altro.", "Hai appena detto altro.", "Era un modo per dire che l'ho notato."],
    ["{b}, sposta un po' le foglie: mi tocchi.", "Non ti sto toccando. Sei tu che ti sporgi.", "Dalla tua parte della mensola. Ricordalo."],
    ["{b}, ti do un consiglio gratis: meno acqua.", "Ho chiesto un consiglio? Non mi pare.", "Appunto, i consigli migliori sono quelli non richiesti."],
    ["{b}, ho sentito che parli male di me alle spalle.", "Alle spalle? Sei una pianta, le spalle non le hai.", "Era una metafora. Tu non sai cosa sia una metafora."],
    ["{b}, secondo te chi viene annaffiato di più, io o tu?", "Non faccio la conta. Tu sì, ogni giorno.", "Qualcuno deve pur tenere i conti."],
    ["{b}, ti sento respirare dalle radici. Potresti farlo più piano?", "Prova tu a fare fotosintesi in silenzio.", "Ci provo da mesi. Sei tu che fai rumore."],
    ["{b}, scommetto che resisto più di te senza acqua.", "Scommessa inutile: nessuno di noi vuole scoprirlo.", "Io sì. Ho già un piano."],
    ["{b}, quel verde ti sta bene. Quasi naturale.", "Quasi?", "È un complimento. Accettalo prima che cambi idea."],
    ["{b}, se qualcuno fa una foto della serra, ti prego, spostati.", "Sono la parte meglio riuscita.", "Lo dici ogni volta, e ogni volta c'è qualcuno che ti crede."],
    ["{b}, di notte sento che pensi.", "Penso a come annaffiare meno gli altri.", "Allora non dormi mai. Almeno usa bene il tempo."]
  ];
  const ids = PIANTE.map(p => p.id), n = ids.length; let k = 0;
  for (let i = 0; i < n; i++) for (const passo of [3, 8, 13]){
    const a = ids[i], b = ids[(i + passo) % n]; if (a === b) continue;
    const nb = PIANTE.find(x => x.id === b).nome, linee = T[k++ % T.length].map(t => t.replace("{b}", nb));
    DIALOGHI.push([a, b, "n", linee]);
  }
})();
const dlgNegozio = document.getElementById("negozio");
function disegnaNegozio(){
  document.getElementById("negozio-filtri").innerHTML = [["tutte","Tutte"],["singole","Singole"]].concat(PACCHETTI_INFO).map(([k, t]) => {
    const dentro = PIANTE.filter(p => p.pacchetto === k), n = dentro.filter(p => S.extra.includes(p.id)).length;
    return `<button type="button" class="filtro-neg${filtroNeg === k ? " su" : ""}" data-k="${k}">${t}${dentro.length ? ` ${n}/${dentro.length}` : ""}</button>`;
  }).join("");
  document.getElementById("negozio-monete").textContent = `Hai 🪙 ${numero(S.monete)} monete`;
  document.getElementById("negozio-lista").innerHTML = Object.entries(NEGOZIO).filter(([i]) => { const pk = PIANTE.find(x => x.id === i).pacchetto; return filtroNeg === "tutte" || (filtroNeg === "singole" ? !pk : pk === filtroNeg); }).sort((a, b) => (S.extra.includes(a[0]) - S.extra.includes(b[0])) || a[1].prezzo - b[1].prezzo).map(([id, n]) => {
    const p = PIANTE.find(x => x.id === id), mia = S.extra.includes(id);
    return `<li class="${mia ? "mia" : ""}"><button type="button" class="vetrina vetrina-b" data-anteprima="${id}" aria-label="Anteprima di ${p.nome}" style="background-color:${p.tint};background-image:url(${IMG(id)})"></button><div><b>${p.nome}</b><em>${p.carattere}</em>${n.nota}<small>${n.punti} punti/giorno</small><button type="button" class="anteprima-b" data-anteprima="${id}">Anteprima</button><button type="button" class="compra" data-id="${id}" ${mia || S.finita || S.monete < n.prezzo ? "disabled" : ""}>${mia ? "Già in serra" : `Compra · ${n.prezzo} 🪙`}</button></div></li>`;
  }).join("");
}
document.getElementById("negozio-filtri").addEventListener("click", e => { const b = e.target.closest(".filtro-neg"); if (!b) return; filtroNeg = b.dataset.k; disegnaNegozio(); });
document.getElementById("negozio-apri").addEventListener("click", () => { disegnaNegozio(); dlgNegozio.showModal(); dlgNegozio.scrollTop = 0; });
document.getElementById("negozio-chiudi").addEventListener("click", () => dlgNegozio.close());
document.getElementById("negozio-lista").addEventListener("click", e => {
  const b = e.target.closest(".compra[data-id]"); if (!b) return;
  const id = b.dataset.id;
  if (!compraPianta(id)) return;
  dopoAcquisto([id]); dlgNegozio.close(); parla(id, pesca(id, "base"));
});
const CATEG_COSM = [["vaso","🏺 Vasi"],["cappello","🎩 Cappelli"],["occhiali","👓 Occhiali"],["viso","🎭 Sul viso"],["collo","🎀 Al collo"],["pianta","✨ Sulla pianta"],["piedi","🎃 Accanto al vaso"],["lucine","💡 Lucine sul vaso"]];
let vistaCat = "cappello";
const premiumTutti = () => { const o = []; for (const [t, g] of Object.entries(ACCESSORI)) for (const [v, x] of Object.entries(g.voci)) if (x[2] && x[2].speciale) o.push("c:" + t + ":" + v); return o; };
const premiumDi = (tipo, v) => { const x = ACCESSORI[tipo] && ACCESSORI[tipo].voci[v]; return x && x[2] && x[2].speciale ? x[2].speciale : 0; };
const premiumAperto = (tipo, v) => PROG.pacc.includes("c:" + tipo + ":" + v);
/* tutti i cosmetici si comprano nel negozio, una volta sola, e valgono per tutte le piante */
const possiede = premiumAperto;
const prezzoCosm = (tipo, v) => premiumDi(tipo, v) || (ACCESSORI[tipo] && ACCESSORI[tipo].voci[v] ? ACCESSORI[tipo].voci[v][1] : 0);
const avutiPremium = () => { const o = {}; for (const k of PROG.pacc) if (k.startsWith("c:")) o[k.slice(2)] = 1; return o; };
let carrello = new Set(), msgCarrello = "";
function figuraCosm(tipo, v){
  return ricorda("cosm|" + tipo + "|" + v + "|" + stileOra(), () => {
    const a = {_tutti:true}; let vaso; if (tipo === "vaso") vaso = v; else a[tipo] = v;
    const t = strati("pilea", "equilibrio", vaso);
    return inUri(foglio(risolvi(t.v + t.c + t.f + t.x, toniVaso(vaso)) + addobbiOra("pilea", a)).replace("<defs>", `<defs><style>${ANIM_IMMAGINI}</style>`).replace(/^(<svg[^>]*>)(?!.*<defs>)/, `$1<style>${ANIM_IMMAGINI}</style>`));
  });
}
/* compra un cosmetico: si paga con le monete una volta sola e vale per tutte le piante */
function compraSpeciale(tipo, v){
  const prezzo = prezzoCosm(tipo, v);
  if (!prezzo || possiede(tipo, v) || S.finita || S.monete < prezzo) return false;
  S.monete -= prezzo; PROG.pacc.push("c:" + tipo + ":" + v); piu("accessori"); mAgg("compra");
  salvaProg(); salva(); aggiornaPrimato(); return true;
}
function cosmeticiHtml(){
  const conta = t => { const v = Object.keys(ACCESSORI[t].voci); return `${v.filter(x => possiede(t, x)).length}/${v.length}`; };
  let h = `<li class="pacc-titolo"><b>Cosmetici</b><span>Ogni oggetto si compra una volta e vale per tutte le piante. Poi lo indossi da Personalizza, sulla scheda della pianta.</span><div class="cosm-cat">${CATEG_COSM.map(([t, n]) => `<button type="button" class="filtro-neg${vistaCat === t ? " su" : ""}" data-cat-cosm="${t}">${n} <small>${conta(t)}</small></button>`).join("")}</div></li>`;
  let sez = "";
  for (const [v, x] of Object.entries(ACCESSORI[vistaCat].voci)) {
    const o = x[2] || {}, prezzo = prezzoCosm(vistaCat, v), k = vistaCat + ":" + v, mio = possiede(vistaCat, v), poco = S.monete < prezzo;
    const s2 = o.speciale ? "✨ Speciali" : o.festa ? "🎉 Delle feste" : (o.sez || "Classici");
    if (s2 !== sez){ sez = s2; h += `<li class="pacc-titolo"><b>${sez}</b>${o.festa ? `<span>Si vedono sulla pianta durante la loro festa; nel negozio sempre.</span>` : ""}</li>`; }
    const ico = o.festa && typeof FESTE !== "undefined" && FESTE[o.festa] ? FESTE[o.festa].ico + " " : "";
    h += `<li class="cosm${mio ? " mia" : ""}"><button type="button" class="vetrina vetrina-b cosm-fig" data-cosm-anteprima="${k}" aria-label="Ingrandisci ${x[0]}" style="background-color:#e3ebdc;background-image:url(${figuraCosm(vistaCat, v)})"></button><div><b>${ico}${x[0]}</b><small>${mio ? "Tuo, per tutte le piante" : "Per tutte le piante"}</small>${mio ? `<button type="button" class="aggiungi" disabled>Già tuo ✓</button>` : `<button type="button" class="compra" data-cosm="${k}" ${poco || S.finita ? "disabled" : ""}>${poco ? `Mancano 🪙 ${Math.ceil(prezzo - S.monete)}` : `Compra 🪙 ${prezzo}`}</button>`}</div></li>`;
  }
  return h;
}
document.getElementById("negozio-lista").addEventListener("click", e => {
  const g = e.target.closest("[data-cat-cosm]"); if (g) { vistaCat = g.dataset.catCosm; disegnaNegozio(); return; }
  const c = e.target.closest("[data-cosm]");
  if (c) { const [t, v] = c.dataset.cosm.split(":"); if (compraSpeciale(t, v)) { const y = dlgNegozio.scrollTop; disegnaNegozio(); dlgNegozio.scrollTop = y; avvisa(`✨ ${ACCESSORI[t].voci[v][0]}: ora è tuo, per tutte le piante.`); } return; }
  const z = e.target.closest("[data-cosm-anteprima]"); if (z) { const [t, v] = z.dataset.cosmAnteprima.split(":"); apriAnteprimaCosm(t, v); }
});
/* apre il negozio direttamente sui cosmetici di una categoria (lo usa Personalizza) */
function negozioCosmetici(cat){ vistaNeg = "cosmetici"; if (cat && ACCESSORI[cat]) vistaCat = cat; disegnaNegozio(); dlgNegozio.showModal(); dlgNegozio.scrollTop = 0; }
const ASSEGNA = {
  giungla:["alocasia","anthurium","strelitzia","monstera","begonia-rex","zamioculcas"],
  deserto:["echeveria","haworthia","crassula","aloe","lithops","sansevieria"],
  strane:["drosera","sarracenia","tillandsia","venere","nepenthes","mimosa"],
  cucina:["rosmarino","menta","salvia","peperoncino"],
  balcone:["geranio","violetta","ciclamino","poinsettia"],
  mediterraneo:["origano","alloro","oleandro","lavanda"],
  fiori:["giglio","rosa","tulipano","ortensia","calla","girasole","orchidea-nera"],
  frutteto:["limone","fragola","pomodoro"],
  esotiche:["ibisco","palma","clorofito","bambu","bonsai","cactus-natale"],
  rampicanti:["pothos","edera","quadrifoglio"]
};
const PACC_INFO = {giungla:["Giungla","🌴"],deserto:["Deserto","🌵"],strane:["Strane e affamate","🪤"],cucina:["Cucina","🌿"],balcone:["Balcone","🌸"],mediterraneo:["Mediterraneo","🫒"],fiori:["Fiori","🌷"],frutteto:["Frutteto","🍋"],esotiche:["Esotiche","🌺"],rampicanti:["Rampicanti e portafortuna","🍀"]};
/* un gruppo intero costa il 20% in meno delle piante che ti mancano */
const SCONTO_GRUPPO = .8;
for (const k in ASSEGNA) for (const id of ASSEGNA[k]) { const p = PIANTE.find(x => x.id === id); if (p) p.pacchetto = k; }
PROG.pacc = Array.isArray(PROG.pacc) ? PROG.pacc : [];
for (const a of Object.values(PROG.acc || {})) { for (const k of Object.keys((a && a.avuti) || {})) if (!PROG.pacc.includes("c:" + k)) PROG.pacc.push("c:" + k); }
{ const OCC = ["nerd", "aviatore", "monocolo", "tre_d", "stelle_o", "visiera"];
  PROG.pacc = PROG.pacc.map(k => { const m = /^c:viso:(.+)$/.exec(k); return m && OCC.includes(m[1]) ? "c:occhiali:" + m[1] : k; });
  for (const a of Object.values(PROG.acc || {})) if (a && OCC.includes(a.viso)) { if (!a.occhiali) a.occhiali = a.viso; a.viso = null; } }
(function(){ try { const m = /[?&]sblocca=([a-z,]+)/.exec(location.search); if (m) { for (const k of m[1].split(",")) { if (k === "cosmetici") premiumTutti().forEach(z => { if (!PROG.pacc.includes(z)) PROG.pacc.push(z); }); else if (k === "tutto") Object.keys(ASSEGNA).forEach(z => { if (!PROG.pacc.includes(z)) PROG.pacc.push(z); }); else if (ASSEGNA[k] && !PROG.pacc.includes(k)) PROG.pacc.push(k); } salvaProg(); } } catch (e) {} })();
const prezzoM = n => numero(n) + " 🪙";
const mancanti = k => ASSEGNA[k].filter(id => !S.extra.includes(id));
const prezzoGruppo = k => Math.round(mancanti(k).reduce((t, id) => t + NEGOZIO[id].prezzo, 0) * SCONTO_GRUPPO / 5) * 5;
function compraPianta(id){
  const n = NEGOZIO[id];
  if (!n || S.finita || S.extra.includes(id) || S.monete < n.prezzo) return false;
  S.monete -= n.prezzo; S.extra.push(id); S.piante[id] = nuovaPianta(id);
  piu("acquisti"); mAgg("compra"); return true;
}
function dopoAcquisto(ids){
  verifica(); salvaProg(); mostraSerra(); ids.forEach(disegnaCard); aggiornaPrimato(); salva();
}
let vistaNeg = "piante";
disegnaNegozio = function(){
  document.getElementById("negozio-monete").textContent = `Hai 🪙 ${numero(S.monete)} monete`;
  document.getElementById("negozio-filtri").innerHTML = [["piante","🌱 Piante"],["cosmetici","🎩 Cosmetici"]].map(([k, t]) => `<button type="button" class="filtro-neg${vistaNeg === k ? " su" : ""}" data-k="${k}">${t}</button>`).join("");
  const lista = document.getElementById("negozio-lista");
  document.getElementById("carrello-barra").hidden = true;
  if (vistaNeg === "cosmetici"){ lista.innerHTML = cosmeticiHtml(); return; }
  let h = "";
  for (const k of Object.keys(ASSEGNA)) {
    const [nome, em] = PACC_INFO[k], manca = mancanti(k), pg = prezzoGruppo(k), tutte = !manca.length;
    const bottone = tutte ? `<button type="button" class="sblocca" disabled>Tutte in serra ✓</button>`
      : manca.length === 1 ? "" : `<button type="button" class="sblocca" data-gruppo="${k}" ${S.monete < pg || S.finita ? "disabled" : ""}>Prendi le ${manca.length} · ${prezzoM(pg)}</button>`;
    h += `<li class="pacc"><div class="pacc-testa"><b>${em} ${nome}</b><span>${ASSEGNA[k].length - manca.length}/${ASSEGNA[k].length} in serra${manca.length > 1 ? " · il gruppo intero costa il 20% in meno" : ""}</span>${bottone}</div><div class="pacc-piante">${ASSEGNA[k].map(id => {
      const p = PIANTE.find(x => x.id === id), mia = S.extra.includes(id), n = NEGOZIO[id], poco = S.monete < n.prezzo;
      return `<div class="pz${mia ? " mia" : ""}"><button type="button" class="vetrina vetrina-b" data-anteprima="${id}" aria-label="Anteprima di ${p.nome}" style="background-color:${p.tint};background-image:url(${IMG(id)})"></button><b>${p.nome}</b><small>${n.nota} · ${n.punti} punti/giorno</small><button type="button" class="anteprima-b" data-anteprima="${id}">Anteprima</button><button type="button" class="compra" data-id="${id}" ${mia || poco || S.finita ? "disabled" : ""}>${mia ? "In serra ✓" : `Compra 🪙 ${n.prezzo}`}</button></div>`;
    }).join("")}</div></li>`;
  }
  lista.innerHTML = h;
};
document.getElementById("negozio-filtri").addEventListener("click", e => { const b = e.target.closest(".filtro-neg"); if (!b) return; vistaNeg = b.dataset.k; disegnaNegozio(); dlgNegozio.scrollTop = 0; });
document.getElementById("negozio-lista").addEventListener("click", e => {
  const g = e.target.closest("[data-gruppo]");
  if (g) {
    const k = g.dataset.gruppo, ids = mancanti(k), pg = prezzoGruppo(k);
    if (S.finita || !ids.length || S.monete < pg) return;
    S.monete -= pg; ids.forEach(id => { S.extra.push(id); S.piante[id] = nuovaPianta(id); piu("acquisti"); mAgg("compra"); });
    dopoAcquisto(ids); const y = dlgNegozio.scrollTop; disegnaNegozio(); dlgNegozio.scrollTop = y;
    avvisa(`${PACC_INFO[k][1]} ${PACC_INFO[k][0]}: ${ids.length} piante nuove in serra.`); return;
  }
});
const dlgAnt = document.getElementById("anteprima");
let antId = null, antStato = "equilibrio", antStile = null;
const ANT_STATI = [["equilibrio","Contenta"],["assetata","Assetata"],["annegata","Annegata"],["secco","Morta"]];
function figuraStile(id, umore, stile){
  const prec = PROG.stile;
  try { PROG.stile = stile; const t = strati(id, umore, undefined); return inUri(foglio(risolvi(t.v + t.c + t.f + t.x, toniVaso(undefined)))); }
  finally { PROG.stile = prec; }
}
function disegnaAnteprima(){
  const id = antId, p = PIANTE.find(x => x.id === id), n = NEGOZIO[id], stile = antStile || stileOra();
  document.getElementById("ant-titolo").textContent = p.nome;
  document.getElementById("ant-sotto").textContent = `${p.carattere} · ${p.latino}`;
  const g = document.getElementById("ant-grande");
  g.style.backgroundColor = p.tint; g.style.backgroundImage = `url(${figuraStile(id, antStato, stile)})`; g.setAttribute("aria-label", `${p.nome}, anteprima: ${ANT_STATI.find(s => s[0] === antStato)[1]}`);
  document.getElementById("ant-stati").innerHTML = ANT_STATI.map(([k, t]) => `<button type="button" class="ant-st${antStato === k ? " su" : ""}" data-k="${k}"><span style="background-color:${p.tint};background-image:url(${figuraStile(id, k, stile)})"></span>${t}</button>`).join("");
  document.getElementById("ant-stili").innerHTML = Object.entries(NOMI_STILE).map(([k, t]) => `<button type="button" class="filtro-neg${stile === k ? " su" : ""}" data-k="${k}">${t}</button>`).join("");
  const prima = t => (t || "").split(/[:.(;]/)[0].trim();
  const sicura = /non tossic|non è tossic|innocu|sicur/i.test(p.tox || "");
  const chip = [["🌱 " + prima(p.diff), ""], [sicura ? "🐾 Sicura per cani e gatti" : "⚠️ Tossica per cani e gatti", sicura ? "" : "ant-chip-avv"], [`⭐ ${n.punti} punti al giorno`, ""]];
  document.getElementById("ant-scheda").innerHTML = chip.filter(c => c[0].length > 3).map(c => `<span class="ant-chip ${c[1]}">${c[0]}</span>`).join("") +
    `<details class="ant-piu"><summary>Più dettagli</summary><dl>${[["Origine", p.origine], ["Luce", p.luce], ["Acqua", p.acqua], ["Temperatura", p.temp], ["Animali", p.tox]].filter(r => r[1]).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></details>`;
  const frasi = [pesca(id, "base"), pesca(id, "base"), pesca(id, "sete")].filter((f, i, a) => a.indexOf(f) === i);
  document.getElementById("ant-battute").innerHTML = `<b>Cosa dice</b>` + frasi.map(f => `<p class="ant-fumetto">“${f}”</p>`).join("");
  const mio = S.extra.includes(id), poco = S.monete < n.prezzo;
  const gr = p.pacchetto && PACC_INFO[p.pacchetto] ? `<span class="ant-gruppo">Gruppo ${PACC_INFO[p.pacchetto][1]} ${PACC_INFO[p.pacchetto][0]}</span>` : "";
  const az = gr + `<button type="button" class="compra ant-compra" data-id="${id}" ${mio || S.finita || poco ? "disabled" : ""}>${mio ? "Già in serra" : poco ? `Ti mancano ${Math.ceil(n.prezzo - S.monete)} 🪙` : `Compra · ${n.prezzo} 🪙`}</button>`;
  document.getElementById("ant-azione").innerHTML = az;
}
function apriAnteprima(id){ antId = id; antStato = "equilibrio"; antStile = null; disegnaAnteprima(); dlgAnt.showModal(); dlgAnt.scrollTop = 0; }
dlgAnt.addEventListener("click", e => {
  if (e.target === dlgAnt || e.target.id === "ant-chiudi") { dlgAnt.close(); return; }
  const st = e.target.closest(".ant-st"); if (st) { antStato = st.dataset.k; disegnaAnteprima(); return; }
  const sl = e.target.closest("#ant-stili .filtro-neg"); if (sl) { antStile = sl.dataset.k; disegnaAnteprima(); return; }
  const c = e.target.closest(".ant-compra");
  if (c) { const id = c.dataset.id;
    if (!compraPianta(id)) return;
    dopoAcquisto([id]); dlgAnt.close(); disegnaNegozio(); dlgNegozio.close(); parla(id, pesca(id, "base")); return; }
  const a = e.target.closest(".ant-aggiungi");
  if (a) { const id = a.dataset.id; if (S.finita || S.extra.includes(id)) return;
    S.extra.push(id); S.piante[id] = nuovaPianta(id);
    piu("acquisti"); mAgg("compra"); verifica(); salvaProg(); mostraSerra(); disegnaCard(id); aggiornaPrimato(); salva();
    disegnaAnteprima(); disegnaNegozio(); }
});
document.getElementById("negozio-lista").addEventListener("click", e => {
  const v = e.target.closest("[data-anteprima]"); if (v) apriAnteprima(v.dataset.anteprima);
});
/* ingrandimento di un cosmetico */
function apriAnteprimaCosm(tipo, v){
  const k = tipo + ":" + v, x = ACCESSORI[tipo].voci[v], mio = possiede(tipo, v), prezzo = prezzoCosm(tipo, v), poco = S.monete < prezzo;
  document.getElementById("ant-titolo").textContent = x[0];
  document.getElementById("ant-sotto").textContent = `${prezzoM(prezzo)} · vale per tutte le piante`;
  const g = document.getElementById("ant-grande"); g.style.backgroundColor = "#e3ebdc"; g.style.backgroundImage = `url(${figuraCosm(tipo, v)})`;
  for (const i of ["ant-stati", "ant-stili", "ant-battute", "ant-scheda"]) document.getElementById(i).innerHTML = "";
  document.getElementById("ant-azione").innerHTML = mio ? `<span class="ant-blocco">Già tuo ✓</span>` : `<button type="button" class="compra" data-cosm-ant="${k}" ${poco || S.finita ? "disabled" : ""}>${poco ? `Ti mancano ${Math.ceil(prezzo - S.monete)} 🪙` : `Compra · ${prezzo} 🪙`}</button>`;
  dlgAnt.showModal();
}
dlgAnt.addEventListener("click", e => {
  const p = e.target.closest("[data-cosm-ant]"); if (!p) return;
  const [t, v] = p.dataset.cosmAnt.split(":"); if (compraSpeciale(t, v)) { dlgAnt.close(); disegnaNegozio(); avvisa(`✨ ${ACCESSORI[t].voci[v][0]}: ora è tuo, per tutte le piante.`); }
});
const dlgClassifica = document.getElementById("classifica");
document.getElementById("classifica-apri").addEventListener("click", () => {
  const ora = S.archiviata ? null : Object.assign(voceAttuale(), {ora:true});
  const righe = PROG.classifica.concat(ora || []).sort((a, b) => b.punti - a.punti).slice(0, 10);
  document.getElementById("classifica-totale").textContent = `Punti accumulati in tutto: ${numero(PROG.punti)}`;
  document.getElementById("classifica-lista").innerHTML = righe.map((r, i) => `<li><span>${i + 1}.</span><div><b>${numero(r.punti)} punti</b>${r.giorni} giorni · 🌱 ${r.piante || 10} piante · ${r.ora ? "partita in corso" : r.data}</div></li>`).join("");
  dlgClassifica.showModal();
});
const dlgOnline = document.getElementById("online");
document.getElementById("online-apri").addEventListener("click", () => { dlgOnline.showModal(); classificaOnline(); });
document.getElementById("online-aggiorna").addEventListener("click", classificaOnline);
document.getElementById("online-chiudi").addEventListener("click", () => dlgOnline.close());
/* i migliori giocatori con l'account: punti totali, controllati dal server */
async function classificaOnline(){
  const nota = document.getElementById("classifica-online-nota"), lista = document.getElementById("classifica-online");
  lista.innerHTML = "";
  if (typeof ACCOUNT === "undefined" || !ACCOUNT.attivo()) { nota.textContent = "La classifica online si accende insieme agli account."; return; }
  nota.textContent = "Carico la classifica…";
  try {
    if (ACCOUNT.dentro()) { try { await ACCOUNT.invia(true); } catch (e) {} }   /* così il tuo numero di piante è aggiornato */
    const righe = await ACCOUNT.classifica();
    righe.forEach(r => { if (r.mio) r.piante = inSerra().length; });
    nota.textContent = righe.length ? (ACCOUNT.dentro() ? "Punti accumulati in tutte le partite." : "Entra con l'account (Impostazioni → Account) per comparire anche tu.") : "Ancora nessuno in classifica: puoi essere il primo.";
    lista.innerHTML = righe.map((r, i) => `<li class="${r.mio ? "mio" : ""}"><span>${i + 1}.</span>${(() => { const u = AVATAR.immagine(r.avatar || "") || AVATAR.immagine("pilea||||"); return u ? `<i class="avatar-mini" style="background-image:url('${u}')" aria-hidden="true"></i>` : `<i class="avatar-mini vuoto" aria-hidden="true">🌱</i>`; })()}<div><b>${String(r.nome || "Giardiniere").replace(/[<>&]/g, "")}${r.mio ? " (tu)" : ""}</b>${numero(r.punti || 0)} punti${r.piante ? ` · 🌱 ${r.piante} ${r.piante === 1 ? "pianta" : "piante"}` : ""}</div></li>`).join("");
  } catch (e) { nota.textContent = "Non riesco a caricare la classifica in questo momento."; }
}
document.getElementById("classifica-chiudi").addEventListener("click", () => dlgClassifica.close());
