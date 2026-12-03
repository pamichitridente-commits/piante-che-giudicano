/* ---------- missioni del giorno ---------- */
const BONUS_TUTTE = {punti:3000, monete:50};
const nomeDi = id => PIANTE.find(x => x.id === id).nome;
/* tipo: [descrizione, traguardo, punti, monete, riguarda una pianta?] */
const TIPI_MISSIONE = {
  acqua:[() => "Annaffia 60 volte.", 60, 600, 20],
  salvate:[() => "Salva 6 piante con il terriccio quasi a zero.", 6, 900, 25],
  salva:[n => `Porta quasi a zero il terriccio di «${n}» e salvala, 2 volte.`, 2, 700, 20, true],
  punti:[() => "Guadagna 6.000 punti dalle piante.", 6000, 800, 25],
  armonia:[() => "Tieni tutte le piante in equilibrio per 4 giorni di fila.", 4, 1200, 35],
  serie:[() => "Fai 60 giorni di fila senza lutti.", 60, 1000, 30],
  veloce:[() => "In Veloce, fai 50 giorni di fila senza lutti.", 50, 1000, 30],
  eq:[n => `Tieni «${n}» in equilibrio per 20 giorni di fila.`, 20, 900, 25, true],
  secca:[n => `Fai seccare «${n}» 2 volte (il tasto Drena aiuta).`, 2, 800, 25, true],
  annega:[n => `Fai annegare «${n}», 2 volte.`, 2, 700, 25, true],
  drena:[() => "Drena 4 volte un terriccio molto umido.", 4, 800, 30],
  pota:[() => "Pota 3 piante (serve che vivano 50 giorni).", 3, 900, 30],
  compra:[() => "Compra una pianta nuova al Negozio.", 1, 600, 25],
  dialoghi:[() => "Assisti a 6 battibecchi (con Normale o Pungente).", 6, 600, 20],
  ripiante:[() => "Ripianta 8 volte.", 8, 700, 25],
  monete:[() => "Fatti dare 150 monete dalle piante.", 150, 800, 15],
  gelo:[() => "Guadagna 2.500 punti tenendo bloccate almeno 3 piante.", 2500, 900, 25]
};
const dataOggi = (d = new Date()) => `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`;
/* le 5 missioni dipendono dalla data: stesso giorno, stesse missioni */
function oggiMissioni(){
  const data = dataOggi();
  if (PROG.oggi && PROG.oggi.data === data) return PROG.oggi;
  let seme = [...data].reduce((n, c) => Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const caso = () => { seme = (seme + 0x6D2B79F5) >>> 0; let t = Math.imul(seme ^ seme >>> 15, 1 | seme); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mescola = a => { for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(caso() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tutte = (S.extra || []).length === Object.keys(NEGOZIO).length;
  const tipi = mescola(Object.keys(TIPI_MISSIONE).filter(k => !(k === "compra" && tutte))).slice(0, 5);
  const bersagli = mescola(BASE.map(x => x.id));
  PROG.oggi = {data, lista:tipi.map(k => ({k, id:TIPI_MISSIONE[k][4] ? bersagli.pop() : null})), v:{}, corso:{}, fatte:{}, bonus:false};
  salvaProg();
  return PROG.oggi;
}
const chiaveM = (k, id) => id ? k + ":" + id : k;
/* contatori delle missioni */
function mAgg(k, n = 1){ const o = oggiMissioni(); o.v[k] = (o.v[k] || 0) + n; }
function mMax(k, n){ const o = oggiMissioni(); o.v[k] = Math.max(o.v[k] || 0, n); }
/* serie di giorni: si azzera se la condizione salta, vale il tratto migliore */
function mTratto(k, giorni, vale){ const o = oggiMissioni(); o.corso[k] = vale ? (o.corso[k] || 0) + giorni : 0; mMax(k, o.corso[k]); }
function premiaTesto(testo){ codaPremi.push({testo}); if (!premioOcc) mostraPremio(); }
function daiPremio(r){ S.punti += r.punti; PROG.punti += r.punti; S.monete += r.monete; }
let ultimaLista = "";
function verificaMissioni(){
  const o = oggiMissioni(); let nuove = false;
  o.lista.forEach(({k, id}) => {
    const c = chiaveM(k, id), [, meta, punti, monete] = TIPI_MISSIONE[k];
    if (o.fatte[c] || (o.v[c] || 0) < meta - 1e-6) return;
    o.fatte[c] = true; nuove = true; daiPremio({punti, monete});
    const frase = sbloccaFrase();
    premiaTesto(`🎯 Missione compiuta: +${numero(punti)} punti, +${monete} 🪙${frase ? ` e una frase nuova (${frase})` : ""}`);
  });
  if (!o.bonus && o.lista.every(({k, id}) => o.fatte[chiaveM(k, id)])){ o.bonus = true; nuove = true; daiPremio(BONUS_TUTTE); premiaTesto(`🏅 Tutte le missioni di oggi: +${numero(BONUS_TUTTE.punti)} punti, +${BONUS_TUTTE.monete} 🪙`); }
  if (nuove){ salvaProg(); salva(); aggiornaPrimato(); }
  const t = `Missioni ${Object.keys(o.fatte).length}/5`, b = document.getElementById("missioni-apri");
  if (b.textContent !== t) b.textContent = t;
  if (dlgMissioni.open) disegnaMissioni();
}
const dlgMissioni = document.getElementById("missioni");
function disegnaMissioni(){
  const o = oggiMissioni();
  const html = o.lista.map(({k, id}) => {
    const c = chiaveM(k, id), [testo, meta, punti, monete] = TIPI_MISSIONE[k], fatta = o.fatte[c], v = fatta ? meta : Math.min(meta, Math.floor(o.v[c] || 0));
    return `<li class="${fatta ? "fatta" : ""}"><span class="coppa" aria-hidden="true">${fatta ? "✅" : "🎯"}</span><div><b>${testo(id ? nomeDi(id) : "")}</b><progress max="${meta}" value="${v}"></progress><small>${numero(v)} / ${numero(meta)} · premio ${numero(punti)} punti, ${monete} 🪙 e una frase</small></div></li>`;
  }).join("");
  if (html !== ultimaLista){ ultimaLista = html; document.getElementById("missioni-lista").innerHTML = html; }
}
document.getElementById("missioni-apri").addEventListener("click", () => {
  document.getElementById("missioni-nota").textContent = `Cambiano a mezzanotte. Completale tutte per altri ${numero(BONUS_TUTTE.punti)} punti e ${BONUS_TUTTE.monete} monete.`;
  disegnaMissioni(); dlgMissioni.showModal(); dlgMissioni.scrollTop = 0;
});
document.getElementById("missioni-chiudi").addEventListener("click", () => dlgMissioni.close());
