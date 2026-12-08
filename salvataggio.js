/* ---------- codice di salvataggio ----------
   Impacchetta partita (S) e progressi (PROG) in un codice di testo: PCG1-<dati>.<controllo>.
   I dati sono compressi quando il browser lo permette. Il controllo serve a scoprire codici
   copiati male o ritoccati a mano: non è crittografia. */
const SALVA = (function(){
  const PREF = "PCG1-", SALE = "piante-che-giudicano";
  const b64 = u8 => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const deb64 = t => { t = t.replace(/-/g, "+").replace(/_/g, "/"); while (t.length % 4) t += "="; const s = atob(t); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
  const firma = t => { let h1 = 0x811c9dc5, h2 = 0x1b873593; const x = SALE + t;
    for (let i = 0; i < x.length; i++){ const c = x.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619); h2 = Math.imul(h2 ^ c, 2246822519); }
    return ((h1 >>> 0).toString(36) + (h2 >>> 0).toString(36)); };
  const flusso = async (u8, Tipo) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new Tipo("gzip"))).arrayBuffer());
  async function crea(){
    const json = JSON.stringify({v:1, quando:Date.now(), S, PROG});
    let byte = new TextEncoder().encode(json), z = "n";
    if (typeof CompressionStream === "function"){ try { byte = await flusso(byte, CompressionStream); z = "z"; } catch (e) {} }
    const corpo = z + b64(byte);
    return PREF + corpo + "." + firma(corpo);
  }
  async function leggi(codice){
    codice = (codice || "").replace(/\s+/g, "");
    if (!codice.startsWith(PREF)) throw new Error("Il codice deve iniziare con PCG1-.");
    const [corpo, f] = codice.slice(PREF.length).split(".");
    if (!corpo || !f || firma(corpo) !== f) throw new Error("Il codice è incompleto o è stato modificato. Copialo di nuovo per intero.");
    let byte = deb64(corpo.slice(1));
    if (corpo[0] === "z"){
      if (typeof DecompressionStream !== "function") throw new Error("Questo browser è troppo vecchio per leggere il codice.");
      byte = await flusso(byte, DecompressionStream);
    }
    const d = JSON.parse(new TextDecoder().decode(byte));
    if (!d || d.v !== 1 || typeof d.S !== "object" || typeof d.PROG !== "object" || !d.S.piante) throw new Error("Il codice non contiene una serra valida.");
    return d;
  }
  return {crea, leggi};
})();

(function(){
  const dlg = document.getElementById("salvataggio"); if (!dlg) return;
  const $ = id => document.getElementById(id), mio = $("codice-mio"), nuovo = $("codice-nuovo"), esito = $("codice-esito");
  let ultimo = "";
  async function apri(){
    const imp = document.getElementById("impostazioni"); if (imp) imp.open = false;
    salva(); salvaProg();
    esito.textContent = ""; nuovo.value = ""; mio.value = "Preparo il codice…";
    dlg.showModal();
    ultimo = await SALVA.crea(); mio.value = ultimo;
    const piante = inSerra().length;
    $("codice-info").textContent = `Contiene: giorno ${Math.floor(S.giorno)}, ${piante} piante in serra, ${numero(S.monete)} monete, ${numero(Math.round(PROG.punti || 0))} punti totali.`;
  }
  $("salvataggio-apri").addEventListener("click", apri);
  $("salvataggio-chiudi").addEventListener("click", () => dlg.close());
  $("codice-copia").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(ultimo); $("codice-copia").textContent = "Copiato ✓"; }
    catch (e) { mio.select(); document.execCommand && document.execCommand("copy"); $("codice-copia").textContent = "Selezionato: copia con Ctrl+C"; }
    setTimeout(() => { $("codice-copia").textContent = "Copia il codice"; }, 2500);
  });
  $("codice-scarica").addEventListener("click", () => {
    const a = document.createElement("a"), d = new Date();
    a.href = URL.createObjectURL(new Blob([ultimo], {type:"text/plain"}));
    a.download = `serra-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.txt`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $("codice-file").addEventListener("change", async e => { const f = e.target.files[0]; if (f) nuovo.value = (await f.text()).trim(); e.target.value = ""; });
  $("codice-carica").addEventListener("click", async () => {
    esito.className = "salva-nota";
    try {
      const d = await SALVA.leggi(nuovo.value);
      const quando = d.quando ? new Date(d.quando).toLocaleString("it-IT", {dateStyle:"medium", timeStyle:"short"}) : "data sconosciuta";
      if (!confirm(`Caricare la serra salvata il ${quando}? I progressi di questo dispositivo verranno sostituiti.`)) return;
      d.S.ritmo = "pausa";
      /* si sostituisce anche lo stato in memoria: all'uscita la pagina salva ciò che ha in memoria */
      S = Object.assign(nuovoStato(), d.S);
      for (const k of Object.keys(PROG)) delete PROG[k];
      Object.assign(PROG, d.PROG);
      salva(); salvaProg();
      esito.textContent = "Progressi caricati. Ricarico la pagina…";
      setTimeout(() => location.reload(), 600);
    } catch (e) { esito.className = "salva-nota salva-errore"; esito.textContent = e.message || "Codice non valido."; }
  });
})();
