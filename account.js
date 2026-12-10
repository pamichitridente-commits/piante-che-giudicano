/* ---------- account: accesso e salvataggio online con Firebase ----------
   Accesso con Google o con email e password. I progressi vanno nel documento giocatori/{uid}
   di Firestore: il codice di salvataggio completo più alcuni numeri in chiaro (punti, monete, giorno)
   che le regole del server controllano a ogni scrittura (vedi firestore.rules). */
const ACCOUNT = (function(){
  const V = "10.12.2", URL = n => `https://www.gstatic.com/firebasejs/${V}/firebase-${n}.js`;
  let fb = null, utente = null, ultimoInvio = 0, inCorso = null;
  const attivo = () => !!FIREBASE_CONFIG;
  async function carica(){
    if (fb) return fb;
    if (!attivo()) throw new Error("Gli account non sono ancora attivi su questo sito.");
    const [app, auth, db] = await Promise.all([import(URL("app")), import(URL("auth")), import(URL("firestore"))]);
    const a = app.initializeApp(FIREBASE_CONFIG);
    fb = {auth, db, A:auth.getAuth(a), D:db.getFirestore(a)};
    auth.onAuthStateChanged(fb.A, u => { utente = u; aggiornaUI(); if (u) primoAccesso(u); });
    return fb;
  }
  /* il nome che compare in classifica: mai l'email */
  function soprannome(){
    if (PROG.soprannome) return PROG.soprannome;
    const base = utente && utente.displayName ? utente.displayName.split(" ")[0] : "Giardiniere";
    return (base + " " + (utente ? utente.uid.slice(-3).toUpperCase() : "")).trim().slice(0, 24);
  }
  async function classifica(){
    const {db, D} = await carica();
    const q = db.query(db.collection(D, "classifica"), db.orderBy("punti", "desc"), db.limit(20));
    const r = await db.getDocs(q);
    return r.docs.map(d => Object.assign({id: d.id, mio: !!utente && d.id === utente.uid}, d.data()));
  }
  const numeri = () => ({punti:Math.floor(PROG.punti || 0), monete:Math.floor(S.monete || 0), giorno:Math.floor(S.giorno || 0)});
  async function invia(forza){
    if (!fb || !utente || AUTOMATIZZATO) return;
    if (!forza && Date.now() - ultimoInvio < 55000) return;
    if (inCorso) return inCorso;
    inCorso = (async () => {
      const {db, D} = fb;
      try {
        const n = numeri(), codice = await SALVA.crea();
        const serra = () => Object.assign({}, n, {codice, nome: soprannome(), sospetti: S.sospetti || 0, aggiornato: db.serverTimestamp(), versione: 1});
        /* in classifica: soprannome, punti e avatar. Il server controlla che i punti siano quelli della serra */
        const riga = (conAvatar, conPiante = true) => Object.assign({nome: soprannome(), punti: n.punti, aggiornato: db.serverTimestamp()}, conAvatar ? {avatar: AVATAR.codice()} : {}, conPiante ? {piante: inSerra().length} : {});
        const prova = async righe => { const l = db.writeBatch(D); l.set(db.doc(D, "giocatori", utente.uid), serra()); if (righe) l.set(db.doc(D, "classifica", utente.uid), righe); await l.commit(); };
        /* se sul server ci sono ancora regole più vecchie, si scende di un gradino invece di perdere il salvataggio */
        const tentativi = [() => prova(riga(true)), () => prova(riga(true, false)), () => prova(riga(false, false)), () => prova(null)];
        for (let t = 0; t < tentativi.length; t++) {
          try { await tentativi[t](); break; }
          catch (e) { if (e.code !== "permission-denied" || t === tentativi.length - 1) throw e; }
        }
        ultimoInvio = Date.now(); stato(`Salvato online alle ${new Date().toLocaleTimeString("it-IT", {hour:"2-digit", minute:"2-digit"})}.`);
      } catch (e) {
        stato(e.code === "permission-denied" ? "Il server ha rifiutato il salvataggio: i progressi non sembrano plausibili." : "Salvataggio online non riuscito: riprovo più tardi.", true);
      } finally { inCorso = null; }
    })();
    return inCorso;
  }
  async function primoAccesso(u){
    const {db, D} = fb;
    try {
      const snap = await db.getDoc(db.doc(D, "giocatori", u.uid));
      if (!snap.exists()) { await invia(true); return; }
      const d = snap.data(), dati = await SALVA.leggi(d.codice);
      /* il codice deve dire le stesse cose dei numeri controllati dal server */
      if (Math.floor(dati.PROG.punti || 0) !== d.punti || Math.floor(dati.S.monete || 0) !== d.monete) { stato("Il salvataggio online non torna: lo ignoro.", true); return; }
      const qui = numeri();
      if (d.punti > qui.punti || d.giorno > qui.giorno){
        if (confirm(`Nel tuo account c'è una serra più avanti (giorno ${d.giorno}, ${d.punti} punti). Vuoi caricarla su questo dispositivo?`)) {
          S = Object.assign(nuovoStato(), dati.S); S.ritmo = "pausa";
          for (const k of Object.keys(PROG)) delete PROG[k]; Object.assign(PROG, dati.PROG);
          salva(); salvaProg(); location.reload(); return;
        }
      }
      await invia(true);
    } catch (e) { stato("Non riesco a leggere il salvataggio online.", true); }
  }
  /* interfaccia */
  const $ = id => document.getElementById(id);
  function stato(t, errore){ const el = $("account-stato"); if (el){ el.textContent = t; el.classList.toggle("salva-errore", !!errore); } }
  function aggiornaUI(){
    const entra = $("account-entra"), dentro = $("account-dentro"), apri = $("account-apri");
    if (!attivo()){ entra.hidden = true; dentro.hidden = true; $("account-spento").hidden = false; apri.textContent = "👤 Account"; return; }
    $("account-spento").hidden = true; entra.hidden = !!utente; dentro.hidden = !utente;
    if (utente){ $("account-chi").textContent = utente.displayName || utente.email; $("account-nome").value = soprannome(); AVATAR.mostra(); apri.textContent = "👤 " + (utente.displayName || utente.email).split(" ")[0]; }
    else apri.textContent = "👤 Accedi";
    if (AUTOMATIZZATO) stato("Questo browser è pilotato da un programma: la partita non viene salvata nell'account.", true);
  }
  function errore(e){
    const m = {"auth/invalid-credential":"Email o password sbagliate.", "auth/email-already-in-use":"Esiste già un account con questa email: usa «Entra».", "auth/weak-password":"La password deve avere almeno 6 caratteri.", "auth/invalid-email":"L'email non è scritta bene.", "auth/popup-closed-by-user":"Hai chiuso la finestra di Google prima di finire.", "auth/too-many-requests":"Troppi tentativi: riprova tra qualche minuto."};
    stato(m[e.code] || e.message || "Qualcosa non ha funzionato.", true);
  }
  function avvia(){
    const dlg = $("account"); if (!dlg) return;
    $("account-apri").addEventListener("click", async () => {
      const imp = document.getElementById("impostazioni"); if (imp) imp.open = false;
      stato(""); dlg.showModal(); aggiornaUI();
      if (attivo()) { try { await carica(); } catch (e) { stato("Non riesco a raggiungere il servizio degli account. Controlla la connessione.", true); } }
    });
    $("account-chiudi").addEventListener("click", () => dlg.close());
    $("account-google").addEventListener("click", async () => { try { const {auth, A} = await carica(); await auth.signInWithPopup(A, new auth.GoogleAuthProvider()); stato("Accesso fatto."); } catch (e) { errore(e); } });
    const credenziali = () => [$("account-email").value.trim(), $("account-password").value];
    $("account-login").addEventListener("click", async () => { try { const {auth, A} = await carica(); await auth.signInWithEmailAndPassword(A, ...credenziali()); stato("Accesso fatto."); } catch (e) { errore(e); } });
    $("account-nuovo").addEventListener("click", async () => { try { const {auth, A} = await carica(); await auth.createUserWithEmailAndPassword(A, ...credenziali()); stato("Account creato: la tua serra ora si salva anche online."); } catch (e) { errore(e); } });
    $("account-salva").addEventListener("click", () => invia(true));
    AVATAR.collega(() => invia(true));
    $("account-nome-salva").addEventListener("click", () => {
      const v = $("account-nome").value.replace(/[<>&"]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
      if (v.length < 2) { stato("Il nome in classifica deve avere almeno 2 caratteri.", true); return; }
      PROG.soprannome = v; salvaProg(); invia(true); stato(`In classifica comparirai come «${v}».`);
    });
    $("account-esci").addEventListener("click", async () => { await invia(true); await fb.auth.signOut(fb.A); stato("Sei uscito. La serra resta salvata anche in questo browser."); });
    aggiornaUI();
    if (attivo()) carica().catch(() => {});        /* ricorda chi era entrato l'ultima volta */
    setInterval(() => invia(false), 60000);
    addEventListener("pagehide", () => invia(true));
    document.addEventListener("visibilitychange", () => { if (document.hidden) invia(true); });
  }
  return {avvia, invia, attivo, classifica, dentro: () => !!utente, carica};
})();
ACCOUNT.avvia();
