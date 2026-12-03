/* ---------- drenare, potare, bloccare ---------- */
const BATTUTE_AZIONI = {
  drena:{t:["Va già meglio, grazie."], n:["Finalmente. Stavo per chiedere i braccioli.","Mi stai togliendo l'acqua che mi hai versato tu. Geniale.","Prima mi anneghi, poi mi svuoti. Deciditi.","Il drenaggio: l'unica cosa che esce bene da questa relazione."], e:["Succhia via tutto, dai, che con quella cannuccia sei l'unica volta utile.","Prima mi allaghi e poi mi prosciughi, cazzo, ma sei bipolare con l'annaffiatoio?","Piano con quel tubo, almeno offrimi da bere. Ah, no."]},
  pota:{t:["Che bello, mi sento leggera."], n:["Una spuntatina. Spero che tu abbia più mano delle tue forbici.","Hai tagliato il meglio, vero? Lo sapevo.","Torno a rendere. Il capitalismo ti ringrazia.","Cinquanta giorni per ricordarti che esistono le forbici."], e:["Occhio con quelle forbici: se mi tagli il ramo sbagliato ti taglio il tuo.","Potami pure, tanto tra noi due quello che avrebbe bisogno di una spuntatina sotto sei tu.","Cazzo, che sforbiciata. Almeno prima dimmi che mi ami."]},
  sveglia:{t:["Eccomi, mi sono riposata."], n:["Ah, siamo tornati utili? Che onore.","Scongelata. Come le tue cene.","Mi hai messa in pausa. Come la palestra.","Non ho sentito niente. Come quando parli."], e:["Mi hai messa nel congelatore finché non ti servivo, stronzo.","Bentornato anche a te, faccia da cazzo. Ho tenuto il posto.","Mi sblocchi solo quando hai voglia: complimenti, sei ufficialmente un ex."]}
};
["drena","pota","sveglia"].forEach(k => TUTTE_ESPLICITE.push(...BATTUTE_AZIONI[k].e));
function battutaAzione(id, k){
  const v = BATTUTE_AZIONI[k], l = S.tono === "tranquillo" ? v.t : esplicitoAttivo() && Math.random() < .5 ? v.e : v.n;
  parla(id, l[Math.floor(Math.random() * l.length)]);
}
function pagabile(costo){
  if (S.finita){ gameOver(); return false; }
  if (S.monete < costo){ avvisa(`🪙 Servono ${costo} monete. Arrivano col passare dei giorni.`); return false; }
  return true;
}
function drena(id){
  const p = S.piante[id];
  if (p.morta || p.gelo || !pagabile(COSTO.drena)) return;
  const asciutta = p.livello === 0, prima = statoDi(id);
  S.monete -= COSTO.drena; piu("drenate");
  if (asciutta){ muori(id, "secco"); disegnaCard(id); return; }
  p.livello = Math.max(0, p.livello - DRENAGGIO); if (p.ecc > 0) p.ecc--;
  if (prima === "umido") mAgg("drena");
  disegnaCard(id); battutaAzione(id, "drena"); verifica(); salvaProg(); salva(); aggiornaPrimato();
}
function pota(id){
  const p = S.piante[id];
  if (p.morta || p.gelo || !daPotare(id) || !pagabile(COSTO.pota)) return;
  S.monete -= COSTO.pota; p.cresc = 0; piu("potate"); mAgg("pota");
  disegnaCard(id); battutaAzione(id, "pota"); verifica(); salvaProg(); salva(); aggiornaPrimato();
}
let attesaGelo = null;
function blocca(id){
  const p = S.piante[id];
  if (S.finita || p.morta) return;
  const primaVolta = !S.sbloccate.includes(id);
  if (!p.gelo){
    if (!inSerra().some(x => x.id !== id && sveglia(x.id))){ avvisa("🚫 Almeno una pianta viva deve restare attiva."); return; }
    if (primaVolta){
      if (!pagabile(COSTO.gelo)) return;
      if (!attesaGelo || attesaGelo.id !== id){
        annullaAttesaGelo(); attesaGelo = {id, t:setTimeout(annullaAttesaGelo, 4000)};
        avvisa(`🚫 Tocca ancora: ${COSTO.gelo} monete la prima volta, poi blocchi e sblocchi gratis.`); return;
      }
    }
  }
  annullaAttesaGelo();
  if (!p.gelo && primaVolta){ S.monete -= COSTO.gelo; S.sbloccate.push(id); }
  p.gelo = !p.gelo;
  if (p.gelo){
    const f = card(id).querySelector(".fumetto"); f.classList.remove("su"); f.textContent = ""; occupata[id] = 0;
    for (let i = codaTel.length - 1; i >= 0; i--) if (codaTel[i].da === id) codaTel.splice(i, 1);
  }
  disegnaCard(id); if (!p.gelo) battutaAzione(id, "sveglia");
  salva(); aggiornaPrimato();
}
function annullaAttesaGelo(){ if (attesaGelo){ clearTimeout(attesaGelo.t); attesaGelo = null; } }
verificaMissioni();
setInterval(verificaMissioni, 1000);
