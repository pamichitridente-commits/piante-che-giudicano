/* filtri dei nuovi stili, accanto a quello "adesivo" */
{ const d = document.querySelector("#adesivo"); if (d) d.parentNode.insertAdjacentHTML("beforeend", Object.values(FILTRI_STILE).join("")); }
/* ---------- avvio della serra ---------- */
if (S.ritmo !== "pausa"){ if (!S.velocita) S.velocita = S.ritmo; S.ritmo = "pausa"; }
mostraSerra(); mostraStile(); mostraMinimale(); aggiornaPrimato();
disegnaTel(); tel.pannello.inert = true;
mostraRitmo(); mostraTono();
requestAnimationFrame(t => { ultimo = t; requestAnimationFrame(ciclo); });
if (inSerra().every(x => S.piante[x.id].morta)) setTimeout(gameOver, 600);

/* impostazioni: si chiudono cliccando fuori o con Esc */
(function(){
  const imp = document.getElementById("impostazioni"); if (!imp) return;
  document.addEventListener("pointerdown", e => { if (imp.open && !imp.contains(e.target)) imp.open = false; });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && imp.open){ imp.open = false; imp.querySelector("summary").focus(); } });
})();

/* ---------- guardia contro autoclicker e clic finti ----------
   Tutto qui è lato browser: scoraggia gli strumenti più comuni, ma non è una protezione assoluta.
   Con gli account si aggiungerà un controllo anche sul server. */
(function(){
  const zone = "#scaffale, #minima", tempi = [], FINESTRA = 30;
  let fermoFino = 0, avvisato = 0;
  let ultimoPunto = "", stessoPunto = 0;
  const sospetto = (t, e) => {
    /* una mano non clicca mai trenta volte sullo stesso identico pixel */
    const punto = e.clientX + "," + e.clientY;
    stessoPunto = e.detail > 0 && punto === ultimoPunto ? stessoPunto + 1 : 0; ultimoPunto = punto;
    if (stessoPunto >= 25) return "clic sempre sullo stesso identico punto";
    tempi.push(t); if (tempi.length > FINESTRA) tempi.shift();
    const ultimoSecondo = tempi.filter(x => t - x < 1000).length;
    if (ultimoSecondo > 12) return "troppi clic al secondo";
    if (tempi.length >= 20){
      const d = tempi.slice(1).map((x, i) => x - tempi[i]), m = d.reduce((a, b) => a + b, 0) / d.length;
      const sd = Math.sqrt(d.reduce((a, b) => a + (b - m) ** 2, 0) / d.length);
      if (m < 400 && sd < 6) return "ritmo troppo regolare per una mano";
    }
    return "";
  };
  document.addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest(zone) || !e.target.closest("button, .mini")) return;
    const blocca = motivo => { e.stopImmediatePropagation(); e.preventDefault();
      if (performance.now() - avvisato > 4000){ avvisato = performance.now(); avvisa(`🤖 Clic ignorati: ${motivo}. Riprova tra poco, con calma.`); } };
    if (!e.isTrusted) return blocca("non vengono da una persona");
    const t = performance.now();
    if (t < fermoFino) return blocca("pausa di sicurezza in corso");
    const m = sospetto(t, e);
    if (m){ fermoFino = t + 15000; tempi.length = 0; stessoPunto = 0; S.sospetti = (S.sospetti || 0) + 1; blocca(m); }
  }, true);
})();

/* browser pilotato da un programma (Selenium, Puppeteer…): si gioca, ma la partita non va nell'account */
const AUTOMATIZZATO = navigator.webdriver === true;

/* ---------- benvenuto: solo la prima volta, a partita nuova ---------- */
(function(){
  const dlg = document.getElementById("benvenuto"); if (!dlg) return;
  const chiudi = () => { PROG.benvenuto = 1; salvaProg(); dlg.close(); };
  document.getElementById("benvenuto-gioca").addEventListener("click", () => { chiudi(); S.ritmo = S.velocita || "normale"; mostraRitmo(); salva(); });
  document.getElementById("benvenuto-regole").addEventListener("click", () => { chiudi(); document.getElementById("come").showModal(); });
  dlg.addEventListener("cancel", () => { PROG.benvenuto = 1; salvaProg(); });
  if (!PROG.benvenuto && !S.giorno && !S.finita && !AUTOMATIZZATO) setTimeout(() => { if (!document.querySelector("dialog[open]")) dlg.showModal(); }, 500);
})();
