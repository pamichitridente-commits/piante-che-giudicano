/* ---------- interazioni tra piante ---------- */
let prossimoDialogo = Date.now() + 15000, dialogoInCorso = false;
const dialoghiVisti = [];
function dialogo(){
  if (dialogoInCorso || S.minimale || S.finita || document.hidden) return false;
  const e18 = esplicitoAttivo(), tono = S.tono || "normale";
  const libere = id => inSerra().some(x => x.id === id) && sveglia(id) && card(id).offsetParent !== null;
  const toni = tono === "tranquillo" ? [] : (tono === "pungente" ? ["n","p"] : ["n"]).concat(e18 ? ["e"] : []);
  let scelte = DIALOGHI.filter(d => toni.includes(d[2]) && libere(d[0]) && libere(d[1]));
  const nuove = scelte.filter(d => !dialoghiVisti.includes(d));
  if (nuove.length) scelte = nuove; else dialoghiVisti.length = 0;
  if (!scelte.length) return false;
  const visibili = scelte.filter(d => [d[0], d[1]].some(id => { const r = card(id).getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }));
  if (visibili.length) scelte = visibili;
  const d = scelte[Math.floor(Math.random() * scelte.length)], partita = S;
  dialoghiVisti.push(d); dialogoInCorso = true; coda.length = 0;
  d[3].forEach((testo, i) => setTimeout(() => {
    const id = d[i % 2];
    if (S !== partita || !sveglia(id) || riservata[id] > Date.now() || (d[2] === "e" && !esplicitoAttivo()) || S.tono === "tranquillo") return;
    parla(id, testo, 9000);
  }, i * 3500));
  setTimeout(() => { dialogoInCorso = false; piu("dialoghi"); mAgg("dialoghi"); verifica(); salvaProg(); }, d[3].length * 3500 + 4000);
  return true;
}
setInterval(() => {
  if (Date.now() < prossimoDialogo || S.ritmo === "pausa") return;
  prossimoDialogo = Date.now() + (dialogo() ? 25000 + Math.random() * 20000 : 5000);
}, 1000);

/* ---------- annaffiare, morire, ripiantare ---------- */
function annaffia(id){
  const p = S.piante[id], w = ACQUA[id], c = card(id);
  if (S.finita){ gameOver(); return; }
  if (p.gelo){ avvisa("🚫 È bloccata: tocca il divieto per riattivarla."); return; }
  const costo = p.morta ? COSTO.ripianta : COSTO.acqua;
  if (S.monete < costo){ avvisa(`🪙 Servono ${costo} monete. Arrivano col passare dei giorni.`); return; }
  S.monete -= costo;
  if (S.monete < 1) piu("bancarotta");
  if (p.morta){ S.piante[id] = nuovaPianta(id); disegnaCard(id); parla(id, pesca(id, "base")); piu("ripiantate"); mAgg("ripiante"); verifica(); salva(); salvaProg(); aggiornaPrimato(); return; }
  const prima = statoDi(id), eraUmido = p.livello > w.hi;
  const quasiSecca = p.livello < w.lo * .15;
  p.livello += w.dose; p.conta++; S.tot.acqua++;
  piu("acqua"); mAgg("acqua"); if (quasiSecca){ piu("salvate"); mAgg("salvate"); mAgg("salva:" + id); } if (new Date().getHours() === 3) piu("notte");
  const oggi = new Date().toDateString(); if (!PROG.date.includes(oggi)) PROG.date.push(oggi);
  verifica(); salvaProg(); aggiornaPrimato();
  c.classList.remove("acqua-in"); void c.offsetWidth; c.classList.add("acqua-in");
  if (eraUmido || p.livello > 100){
    p.ecc++; p.eccT = 0;
    if (p.ecc >= w.eccesso){ p.livello = Math.min(p.livello, 120); muori(id, "annegata"); return; }
    parla(id, pesca(id, "troppo"));
  } else {
    parla(id, prima === "equilibrio" && Math.random() < .35 ? pesca(id, "base") : pesca(id, "grazie"));
  }
  disegnaCard(id); salva();
}

function muori(id, causa){
  const p = S.piante[id];
  p.morta = causa;
  S.tot[causa === "secco" ? "secche" : "annegate"]++;
  S.serie = 0; S.armonia = 0; piu("morti"); piu(id + ":" + causa); mAgg((causa === "secco" ? "secca:" : "annega:") + id);
  if (inSerra().every(x => S.piante[x.id].morta)){ piu("gameover"); S.finita = true; archivia(); }
  verifica(); salvaProg(); aggiornaPrimato();
  disegnaCard(id);
  if (causa === "secco"){ const c = card(id); c.classList.remove("si-secca"); void c.offsetWidth; c.classList.add("si-secca"); }
  if (inSerra().every(x => S.piante[x.id].morta)){ salva(); setTimeout(gameOver, 3200); }
  parla(id, pesca(id, causa), 9000);
  /* due o tre vicine reagiscono, a tempi diversi */
  const nome = PIANTE.find(x => x.id === id).nome;
  const vive = inSerra().map(x => x.id).filter(x => x !== id && sveglia(x)).sort(() => Math.random() - .5).slice(0, Math.min(3, 2 + (Math.random() < .4)));
  vive.forEach((v, i) => setTimeout(() => { if (sveglia(v) && !(riservata[v] > Date.now())) parla(v, pesca(v, "lutto").replace(/\{nome\}/g, nome), 7500); }, 1800 + i * 2300));
  /* sul telefono scrivono altre due piante, non quelle che hanno già parlato */
  const altre = inSerra().map(x => x.id).filter(x => x !== id && sveglia(x) && !vive.includes(x)).sort(() => Math.random() - .5);
  const mittenti = (altre.length >= 2 ? altre : altre.concat(vive)).slice(0, 2);
  mittenti.forEach((v, i) => setTimeout(() => { if (sveglia(v)) notifica(v, pesca(v, "msgLutto").replace(/\{nome\}/g, nome)); }, 3000 + i * 1500));
  salva();
}
