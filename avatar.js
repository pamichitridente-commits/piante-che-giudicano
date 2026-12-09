/* ---------- avatar: una pianta del gioco, vestita con i cosmetici che possiedi ----------
   Online si salva solo una descrizione corta, "pianta|cappello|occhiali|viso|vaso";
   il disegno lo fa il browser di chi guarda, nel suo stile. */
const AVATAR = (function(){
  const PARTI = ["cappello", "occhiali", "viso", "vaso"];
  const valido = (tipo, v) => !!v && !!ACCESSORI[tipo] && !!ACCESSORI[tipo].voci[v];
  function scelta(){
    const a = PROG.avatar && PIANTE.some(p => p.id === PROG.avatar.p) ? PROG.avatar : {p: (inSerra()[0] || PIANTE[0]).id};
    const r = {p: a.p};
    for (const t of PARTI) if (valido(t, a[t]) && possiede(t, a[t])) r[t] = a[t];      /* solo oggetti tuoi */
    return r;
  }
  const codice = () => { const s = scelta(); return [s.p, ...PARTI.map(t => s[t] || "")].join("|"); };
  const leggi = c => { const [p, ...r] = String(c || "").split("|"); const s = {p: PIANTE.some(x => x.id === p) ? p : null};
    PARTI.forEach((t, i) => { if (valido(t, r[i])) s[t] = r[i]; }); return s; };
  const cache = new Map();
  function immagine(c){
    const s = typeof c === "string" ? leggi(c) : c; if (!s.p) return "";
    const k = stileOra() + "|" + [s.p, ...PARTI.map(t => s[t] || "")].join("|");
    if (!cache.has(k)) {
      const t = strati(s.p, "equilibrio", s.vaso);
      const a = {_tutti: true, cappello: s.cappello, occhiali: s.occhiali, viso: s.viso};
      cache.set(k, inUri(foglio(risolvi(t.v + t.c + t.f + t.x, toniVaso(s.vaso)) + addobbiOra(s.p, a))));
    }
    return cache.get(k);
  }
  /* interfaccia in Impostazioni → Account */
  const $ = id => document.getElementById(id);
  function opzioni(tipo, sel){
    const miei = Object.entries(ACCESSORI[tipo].voci).filter(([v]) => possiede(tipo, v));
    return `<option value="">${tipo === "vaso" ? "Vaso originale" : "Nessuno"}</option>` + miei.map(([v, x]) => `<option value="${v}"${v === sel ? " selected" : ""}>${x[0]}</option>`).join("");
  }
  function mostra(){
    if (!$("avatar-pianta")) return;
    const s = scelta();
    $("avatar-pianta").innerHTML = [...PIANTE].sort((a, b) => a.nome.localeCompare(b.nome, "it")).map(p => `<option value="${p.id}"${p.id === s.p ? " selected" : ""}>${p.nome}</option>`).join("");
    for (const t of PARTI) $("avatar-" + t).innerHTML = opzioni(t, s[t]);
    const nessuno = PARTI.every(t => !Object.keys(ACCESSORI[t].voci).some(v => possiede(t, v)));
    $("avatar-nota").textContent = nessuno ? "Compra cosmetici nel negozio per vestire la tua pianta." : "Puoi usare solo gli oggetti che possiedi.";
    anteprima();
  }
  function letti(){ const s = {p: $("avatar-pianta").value}; for (const t of PARTI) if ($("avatar-" + t).value) s[t] = $("avatar-" + t).value; return s; }
  function anteprima(){ const s = letti(); $("avatar-anteprima").style.backgroundImage = `url("${immagine(s)}")`; }
  function collega(salvato){
    if (!$("avatar-pianta")) return;
    ["pianta", ...PARTI].forEach(t => $("avatar-" + t).addEventListener("change", anteprima));
    $("avatar-salva").addEventListener("click", () => {
      PROG.avatar = letti(); salvaProg(); salvato && salvato();
      $("avatar-nota").textContent = "Fatto: in classifica comparirai così.";
    });
  }
  return {codice, leggi, immagine, mostra, collega};
})();
