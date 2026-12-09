# Attivare gli account (Firebase)

Il sito è già pronto: manca solo il "posto" online dove salvare le serre. Si fa una volta, gratis, con il tuo profilo Google. Servono circa 15 minuti.

1. **Crea il progetto.** Vai su https://console.firebase.google.com, premi «Crea un progetto» (o «Aggiungi progetto»), chiamalo per esempio `piante-che-giudicano`. Google Analytics non serve: puoi disattivarlo.
2. **Accendi gli accessi.** Nel menu a sinistra: Build → Authentication → Inizia. Nella scheda «Metodo di accesso» attiva **Google** e **Email/password**.
3. **Autorizza il sito.** Sempre in Authentication → Impostazioni → Domini autorizzati, aggiungi `pamichitridente-commits.github.io`.
4. **Crea il database.** Build → Firestore Database → Crea database. Scegli una località europea (per esempio `eur3`) e la **modalità di produzione**.
5. **Metti le regole anti-trucco.** In Firestore → scheda «Regole», cancella tutto, incolla il contenuto del file `firestore.rules` e premi «Pubblica».
6. **Collega il sito.** Ingranaggio in alto a sinistra → Impostazioni progetto → in basso «Le tue app» → icona Web `</>`. Dai un nome all'app (non serve Hosting) e Firebase ti mostra un blocco `firebaseConfig`. Copia i valori dentro `account-config.js`, al posto di `null`, come nell'esempio scritto nel file.
7. **Carica su GitHub** il file `account-config.js` modificato.

Da quel momento in Impostazioni → 👤 Account si entra con Google o con email e password.

## Cosa fa il server
Le regole in `firestore.rules` fanno sì che ognuno legga e scriva solo la propria serra, e rifiutano progressi impossibili: punti, monete e giorni non possono crescere più in fretta di quanto permetta il gioco, misurato sull'orologio del server. Il codice di salvataggio dentro l'account deve dire le stesse cose dei numeri controllati, altrimenti viene ignorato. Le partite giocate da un browser pilotato da un programma (Selenium, Puppeteer e simili) non vengono salvate nell'account.

## Costi
Il piano gratuito di Firebase (Spark) basta ampiamente per una classe o un corso: ogni giocatore scrive una volta al minuto mentre gioca.

## Classifica online
Il pulsante «🌍 Classifica», accanto a «Record», apre la classifica online: soprannome, punti totali e immagine dei giocatori con l'account (mai l'email). L'immagine è una pianta del gioco vestita con i cosmetici posseduti: si sceglie in Impostazioni → Account e online si salva solo come testo corto (`avatar.js`), quindi niente foto caricate. Il soprannome si cambia in Impostazioni → Account. Le regole di `firestore.rules` accettano in classifica solo i punti della serra salvata nello stesso momento.
**Ogni volta che `firestore.rules` cambia va ripubblicato** in Firestore → Regole (cancella, incolla, Pubblica). Finché restano le regole vecchie la serra si salva lo stesso, ma la classifica resta vuota.
