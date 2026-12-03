/* ---------- stato del gioco ---------- */
const CHIAVE = "serra-piante-giudicano-v2";
const RITMI = {pausa:0, lenta:30000, normale:12000, veloce:4000};   /* millisecondi per un giorno di serra */
const NEGOZIO = {aloe:{prezzo:40, punti:15, nota:"Facile"}, sansevieria:{prezzo:40, punti:15, nota:"Facile, ma si annega presto"}, monstera:{prezzo:70, punti:20, nota:"Media"}, venere:{prezzo:100, punti:30, nota:"Difficile: sempre assetata"}, mimosa:{prezzo:100, punti:28, nota:"Difficile"}, bonsai:{prezzo:150, punti:35, nota:"Molto difficile: margine stretto"}};
NEGOZIO["pothos"] = {prezzo:30, punti:12, nota:"Facilissimo"};
NEGOZIO["edera"] = {prezzo:35, punti:13, nota:"Facile"};
NEGOZIO["lavanda"] = {prezzo:50, punti:18, nota:"Media: poca acqua"};
NEGOZIO["quadrifoglio"] = {prezzo:60, punti:19, nota:"Media"};
NEGOZIO["poinsettia"] = {prezzo:80, punti:22, nota:"Delicata"};
NEGOZIO["girasole"] = {prezzo:80, punti:24, nota:"Beve moltissimo"};
NEGOZIO["peperoncino"] = {prezzo:90, punti:25, nota:"Impegnativo"};
NEGOZIO["orchidea-nera"] = {prezzo:120, punti:30, nota:"Difficile"};
NEGOZIO["nepenthes"] = {prezzo:140, punti:33, nota:"Difficile: sempre assetata"};
NEGOZIO["lithops"] = {prezzo:180, punti:38, nota:"Estrema: basta una goccia in più"};
const BASE = PIANTE.filter(x => !x.extra);
const inSerra = () => PIANTE.filter(x => !x.extra || (S.extra || []).includes(x.id));
const nuovaPianta = id => { const w = ACQUA[id]; return {livello: Math.round(w.lo + (w.hi - w.lo) * .3), conta:0, ecc:0, eccT:0, secco:0, morta:null, trasc:0, avv:0, cresc:0, gelo:false}; };
const COSTO = {acqua:1, ripianta:10, drena:15, pota:3, gelo:20};
const DRENAGGIO = 30;
const POTATURA = {giorni:50, resa:.5};   /* oltre questi giorni senza potare rende la metà */
const daPotare = id => { const p = S.piante[id]; return !p.morta && (p.cresc || 0) >= POTATURA.giorni; };
const sveglia = id => !S.piante[id].morta && !S.piante[id].gelo;
const bloccate = () => inSerra().filter(x => S.piante[x.id].gelo && !S.piante[x.id].morta).length;
const MOLTIPLICA = {lenta:1.5, normale:1, veloce:.5};
function nuovoStato(){ const p = {}; PIANTE.forEach(x => p[x.id] = nuovaPianta(x.id)); return {extra:[], sbloccate:[], punti:0, monete:30, serie:0, armonia:0, finita:false, giorno:0, ritmo:"normale", piante:p, notifiche:[], nonLette:0, dnd:false, tono:"normale", tot:{acqua:0, secche:0, annegate:0}}; }
let S = nuovoStato();
try {
  const raw = localStorage.getItem(CHIAVE);
  if (raw) { const v = JSON.parse(raw); if (v && v.piante) { S = Object.assign(nuovoStato(), v); PIANTE.forEach(x => { if (!S.piante[x.id]) S.piante[x.id] = nuovaPianta(x.id); }); } }
} catch (e) {}
const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(S)); } catch (e) {} };

function statoDi(id){
  const p = S.piante[id], w = ACQUA[id];
  if (p.morta) return p.morta;                 /* "secco" o "annegata" */
  if (p.livello > w.hi) return "umido";
  if (p.livello >= w.lo) return "equilibrio";
  if (p.livello >= w.lo * .45) return "sete";
  return "assetata";
}
const ETICHETTE = {equilibrio:"In equilibrio", sete:"Inizia ad avere sete", assetata:"Ha sete", umido:"Terriccio molto umido", secco:"Seccata: va ripiantata", annegata:"Annegata: va ripiantata"};
const ETICHETTE_M = {secco:"Seccato: va ripiantato", annegata:"Annegato: va ripiantato"};
const MASCHILI = new Set(["pothos","peperoncino","nepenthes","lithops","girasole","quadrifoglio","bonsai","echinocactus","ficus-elastica","basilico"]);   /* il cuscino, l'albero, il basilico */
