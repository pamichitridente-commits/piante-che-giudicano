/* ---------- trofei e record (restano anche dopo "Ricomincia") ---------- */
try { localStorage.removeItem("serra-piante-giudicano-online"); } catch (e) {}
const CHIAVE_PROG = "serra-piante-giudicano-progressi";
let PROG = {versione:0, trofei:{}, record:{lenta:0, normale:0, veloce:0}, c:{}, date:[], punti:0, classifica:[]};
try { const v = JSON.parse(localStorage.getItem(CHIAVE_PROG)); if (v) PROG = Object.assign(PROG, v); } catch (e) {}
PROG.acc = PROG.acc || {}; PROG.frasi = PROG.frasi || {};
/* i trofei sono cambiati: si riparte da zero, i record restano */
if (PROG.versione !== 2) Object.assign(PROG, {versione:2, trofei:{}, c:{}});
const salvaProg = () => { try { localStorage.setItem(CHIAVE_PROG, JSON.stringify(PROG)); } catch (e) {} };
/* [id, icona, nome, descrizione, traguardo, valore attuale] */
const conta = k => PROG.c[k] || 0;
const TROFEI = [
 ["collezione","🏛️","★ SUPER TROFEO: Il Giardino Completo","Possiedi tutte le piante del gioco nella stessa serra: le 10 di base e tutte quelle extra, bundle compresi.",PIANTE.length,() => inSerra().length],
 ["g50","🌿","Non è fortuna","50 giorni di fila senza lutti.",50,() => S.serie],
 ["g150","🌳","Patriarca del pianerottolo","150 giorni di fila senza lutti.",150,() => S.serie],
 ["g365","🎂","Un anno senza funerali","365 giorni di fila senza lutti.",365,() => S.serie],
 ["g1000","🗿","Fossile vivente","1000 giorni di fila senza lutti.",1000,() => S.serie],
 ["v100","⚡","Caffè in endovena","100 giorni senza lutti in Veloce.",100,() => S.serieRitmo === "veloce" ? S.serie : 0],
 ["armonia","🧘","Setta del sottovaso","Tutte in equilibrio per 3 giorni di fila.",3,() => S.armonia],
 ["acqua750","🪣","Idraulico ad honorem","750 annaffiature in totale.",750,() => conta("acqua")],
 ["acqua5000","🌊","Ministero delle Acque","5000 annaffiature in totale.",5000,() => conta("acqua")],
 ["salva40","🚑","Rianimatore seriale","Salva 40 piante con il terriccio quasi a zero.",40,() => conta("salvate")],
 ["preferito","💍","Relazione ufficiale","80 annaffiature alla stessa pianta senza che muoia.",80,() => Math.max(...inSerra().map(x => S.piante[x.id].conta))],
 ["deserto","🏜️","Nemico del deserto","Fai seccare 12 cactus.",12,() => conta("echinocactus:secco") + conta("opuntia:secco")],
 ["sub","🤿","Acquario di spine","Fai annegare 25 cactus.",25,() => conta("echinocactus:annegata") + conta("opuntia:annegata")],
 ["pesto","🍝","Strage del pesto","Il basilico muore 30 volte.",30,() => conta("basilico:secco") + conta("basilico:annegata")],
 ["pettegolo","🤐","Testimone eliminato","Il ficus pettegolo muore 15 volte.",15,() => conta("ficus-elastica:secco") + conta("ficus-elastica:annegata")],
 ["autopsia","🔬","Autopsia completa","Ogni specie: almeno una seccata e una annegata.",20,() => BASE.reduce((n, x) => n + !!conta(x.id + ":secco") + !!conta(x.id + ":annegata"), 0)],
 ["compost","⚰️","Compostiera comunale","250 piante morte in totale.",250,() => conta("morti")],
 ["gameover","🏚️","Agenzia immobiliare","10 serre rimaste deserte.",10,() => conta("gameover")],
 ["ripianta","♻️","Accanimento botanico","Ripianta 100 volte.",100,() => conta("ripiantate")],
 ["segreteria","📵","Visualizzato mai","50 messaggi non letti insieme.",50,() => S.nonLette],
 ["insonne","🦉","Insonnia botanica","Annaffia tra le 3 e le 4 del mattino.",1,() => conta("notte")],
 ["fedele","📅","Ormai ci vivi","Gioca in 14 giorni diversi.",14,() => PROG.date.length],
 ["taccagno","🪙","Braccino corto","Tieni 600 monete in tasca.",600,() => Math.floor(S.monete)],
 ["verde","🕳️","Bancarotta idrica","Resta senza monete 20 volte.",20,() => conta("bancarotta")],
 ["punti","👑","Barone della serra","Accumula 250.000 punti in totale.",250000,() => Math.floor(PROG.punti)],
 ["orto","🏕️","Orto botanico abusivo","Compra tutte le piante extra in una sola partita.",Object.keys(NEGOZIO).length,() => (S.extra || []).length],
 ["mani","🛍️","Mani bucate","Compra 60 piante in totale.",60,() => conta("acquisti")],
 ["giungla","🦜","Giungla condominiale","Tutte le piante vive insieme per 30 giorni di fila.",30,() => (S.extra || []).length === Object.keys(NEGOZIO).length ? S.serie : 0],
 ["ficcanaso","👂","Ficcanaso","Assisti a 100 battibecchi tra piante.",100,() => conta("dialoghi")],
 ["orecchie","🌶️","Orecchie da lavare","Senti 400 frasi senza filtri.",400,() => conta("spinte")],
 ["tregua","🕊️","Tregua familiare","Suocera e coinquilina vive entrambe per 100 giorni.",100,() => Math.min(eta("sansevieria"), eta("monstera"))],
 ["carnivori","🪤","Mensa carnivora","Venere e nepente vive entrambe per 60 giorni.",60,() => Math.min(eta("venere"), eta("nepenthes"))],
 ["sasso","🪨","Amico di un sasso","Tieni in vita un lithops per 200 giorni.",200,() => eta("lithops")],
 ["natale","🎄","Natale tutto l'anno","Tieni la stella di Natale per 365 giorni.",365,() => eta("poinsettia")],
 ["nonno","👴","Eredità di famiglia","Tieni un bonsai per 500 giorni.",500,() => eta("bonsai")],
 ["indistruttibile","🔨","Indistruttibile, dicevano","Fai morire il pothos 10 volte.",10,() => conta("pothos:secco") + conta("pothos:annegata")],
 ["pessimismo","🌻","Fine dell'ottimismo","Fai annegare 15 girasoli.",15,() => conta("girasole:annegata")],
 ["sfortuna","🐈‍⬛","Sette anni di guai","Il quadrifoglio muore 7 volte.",7,() => conta("quadrifoglio:secco") + conta("quadrifoglio:annegata")],
 ["permalosa","🙈","Non ti parlo più","La sensitiva muore 20 volte.",20,() => conta("mimosa:secco") + conta("mimosa:annegata")],
 ["suocera","💔","Divorzio in vista","La suocera muore 12 volte.",12,() => conta("sansevieria:secco") + conta("sansevieria:annegata")],
 ["autopsia2","🧪","Medico legale","Ognuna delle 59 piante è morta almeno una volta.",59,() => PIANTE.filter(x => conta(x.id + ":secco") + conta(x.id + ":annegata")).length]
];
/* giorni di vita della pianta in questa serra */
function eta(id){
  const p = S.piante[id];
  if (!p || p.morta || !inSerra().some(x => x.id === id)) return 0;
  if (p.nato == null || p.nato > S.giorno) p.nato = S.giorno;
  return Math.floor(S.giorno - p.nato);
}
function piu(k){ PROG.c[k] = conta(k) + 1; }
function verifica(){ TROFEI.forEach(t => { if (!PROG.trofei[t[0]] && t[5]() >= t[4]) premia(t[0]); }); if (typeof verificaMissioni === "function") verificaMissioni(); }
const codaPremi = []; let premioOcc = false;
function mostraPremio(){
  const el = document.getElementById("premio"), t = codaPremi.shift();
  if (!t){ premioOcc = false; el.hidden = true; return; }
  premioOcc = true; el.hidden = false; el.textContent = t.testo || `${t[1]} Trofeo sbloccato: ${t[2]}`;
  setTimeout(mostraPremio, 3000);
}
let timerAvviso = null;
function avvisa(testo){
  if (premioOcc) return;
  const el = document.getElementById("premio"); el.hidden = false; el.textContent = testo;
  clearTimeout(timerAvviso); timerAvviso = setTimeout(() => { if (!premioOcc) el.hidden = true; }, 2200);
}
function premia(id){
  if (PROG.trofei[id]) return;
  PROG.trofei[id] = Date.now(); salvaProg(); aggiornaPrimato();
  codaPremi.push(TROFEI.find(t => t[0] === id));
  if (!premioOcc) mostraPremio();
}
const NOMI_RITMO = {lenta:"Lenta", normale:"Normale", veloce:"Veloce"};
const ORDINE_RITMO = ["lenta","normale","veloce"];
function aggiornaPrimato(){
  const v = S.serie > 0 && S.serieRitmo || S.velocita || "normale";
  const testo = `Senza lutti: ${Math.floor(S.serie || 0)} · Record ${NOMI_RITMO[v]}: ${Math.floor(PROG.record[v])}`;
  const el = document.getElementById("primato"); if (el.textContent !== testo) el.textContent = testo;
  const borsa = `⭐ ${numero(S.punti)} punti (×${bonusSerie().toLocaleString("it-IT")}) · 🪙 ${numero(S.monete)} monete`;
  const bs = document.getElementById("borsa"); if (bs.textContent !== borsa) bs.textContent = borsa;
  const n = TROFEI.filter(t => PROG.trofei[t[0]]).length, b = `Trofei ${n}/${TROFEI.length}`;
  const bt = document.getElementById("trofei-apri"); if (bt.textContent !== b) bt.textContent = b;
}
const bonusSerie = () => 1 + Math.min(10, Math.floor((S.serie || 0) / 10)) / 10;
function guadagna(giorni){
  const ids = inSerra().map(x => x.id).filter(id => !S.piante[id].gelo), stati = ids.map(statoDi);
  const base = stati.reduce((n, st, i) => n + (NEGOZIO[ids[i]]?.punti || 10) * (daPotare(ids[i]) ? POTATURA.resa : 1) * (st === "equilibrio" ? 1 : st === "sete" || st === "umido" ? .5 : 0), 0);
  const punti = base * MOLTIPLICA[S.ritmo] * bonusSerie() * giorni;
  S.punti += punti; PROG.punti += punti;
  /* una monetina arriva sempre, così nessuno resta bloccato */
  const incasso = (1 + stati.reduce((n, s, i) => n + (s === "secco" || s === "annegata" ? 0 : NEGOZIO[ids[i]] ? .5 : .3), 0)) * giorni;
  S.monete += incasso; mAgg("monete", incasso);
  const ferme = bloccate(), pari = !ferme && stati.every(s => s === "equilibrio");
  S.armonia = pari ? (S.armonia || 0) + giorni : 0;
  mAgg("punti", punti); if (ferme >= 3) mAgg("gelo", punti); mTratto("armonia", giorni, pari);
  ids.forEach((id, i) => { if (oggiMissioni().lista.some(m => m.k === "eq" && m.id === id)) mTratto("eq:" + id, giorni, stati[i] === "equilibrio"); });
}
const numero = n => Math.floor(n).toLocaleString("it-IT");
const voceAttuale = () => ({punti:Math.floor(S.punti), giorni:Math.floor(S.giorno) + 1, piante:inSerra().length, data:new Date().toLocaleDateString("it-IT")});
function archivia(){
  if (S.archiviata || Math.floor(S.punti) < 1) return;
  S.archiviata = true;
  PROG.classifica = PROG.classifica.concat(voceAttuale()).sort((a, b) => b.punti - a.punti).slice(0, 10);
  salvaProg();
}
/* chiamata a ogni passo del tempo */
function contaSerie(giorni){
  const tutte = inSerra().every(x => !S.piante[x.id].morta), ferma = bloccate() > 0;
  mTratto("serie", giorni, tutte && !ferma); mTratto("veloce", giorni, tutte && !ferma && S.ritmo === "veloce");
  if (!tutte){ S.serie = 0; aggiornaPrimato(); return; }
  if (ferma){ aggiornaPrimato(); return; }
  if (!S.serie || ORDINE_RITMO.indexOf(S.ritmo) < ORDINE_RITMO.indexOf(S.serieRitmo)) S.serieRitmo = S.ritmo;
  S.serie = (S.serie || 0) + giorni;
  const v = S.serieRitmo;
  if (S.serie > PROG.record[v]){ const nuovoGiorno = Math.floor(S.serie) > Math.floor(PROG.record[v]); PROG.record[v] = S.serie; if (nuovoGiorno) salvaProg(); }
  aggiornaPrimato();
}
