# Le piante che giudicano

Per giocare: apri `index.html` (funziona anche senza server). Da pubblicare su GitHub Pages: tutti i file di questa cartella, così come sono (stanno tutti allo stesso livello, non ci sono sottocartelle).

Gli script vanno caricati nell'ordine scritto in `index.html`: da `avvio.js` a `inizio.js`.

| Cosa vuoi cambiare | File |
|---|---|
| Schede delle piante | `piante.js`, `stato.js` (le piante aggiunte dopo) |
| Disegni e stili | `immagini.js` |
| Frasi normali e dei toni | `frasi-base.js`, `frasi-telefono.js`, `frasi-extra.js` |
| Frasi esplicite e dialoghi tra piante | `frasi-extra.js` (cerca `ESPLICITE_2` e `DIALOGHI`) |
| Frasi da sbloccare (pungente, 18+) | `frasi-sbloccabili.js` |
| Cosmetici, feste e prezzi in monete | `accessori.js` (cerca `ACCESSORI`, `OGGETTI`, `FESTE`, `PREM`) |
| Negozio, gruppi di piante, anteprima | `telefono-e-controlli.js` (cerca `ASSEGNA`, `PACC_INFO`, `SCONTO_GRUPPO`) |
| Missioni del giorno e premi | `missioni.js` (cerca `TIPI_MISSIONE`) |
| Eventi casuali | `missioni.js` e `telefono-e-controlli.js` (cerca `EVENTI`) |
| Prezzo delle frasi | `frasario-e-stile.js` (`PREZZO_FRASE`) |
| Battute di drenaggio, potatura, risveglio | `azioni.js` |
| Costi, drenaggio, potatura, prezzi delle piante | `stato.js` (`COSTO`, `DRENAGGIO`, `POTATURA`, `NEGOZIO`) |
| Trofei e battibecchi | `trofei.js` |
| Guardia contro autoclicker, chiusura delle impostazioni | `inizio.js` |
| Codice di salvataggio (esporta e importa i progressi) | `salvataggio.js` |
| Immagine del giocatore (pianta vestita) | `avatar.js` |
| Account online, classifica (Firebase) e regole del server | `account.js`, `account-config.js`, `firestore.rules`, guida in `ACCOUNT.md` |
| Aspetto | `stile.css` |

## Gli stili dei disegni
Dal pulsante ⚙️ Impostazioni si sceglie fra **Disegno**, **Pixel**, **Vintage botanico**, **Neon cyberpunk** e **Kawaii**; la scelta resta salvata nel browser. Non c'è una cartella di immagini: tutto sta in `immagini.js`.
- Disegno: strati vettoriali (vaso, chioma, faccia, dettagli) con il bordo da adesivo.
- Pixel: gli stessi strati già convertiti in piccole immagini per ogni stato e colore del vaso.
- Vintage, Neon e Kawaii: il browser li ricava dal disegno vettoriale ricolorandolo (`ricolora`) e applicando un filtro (`FILTRI_STILE`). Kawaii aggiunge le guance (`guanciotte`). Gli sfondi delle teche sono in fondo a `stile.css`.

## Negozio, tutto a monete
Non ci sono pagamenti in euro. Le piante si comprano una per una con le monete, divise in dieci gruppi (Giungla, Deserto, Strane e affamate, Cucina, Balcone, Mediterraneo, Fiori, Frutteto, Esotiche, Rampicanti e portafortuna). Un gruppo intero costa il 20% in meno delle piante che ti mancano.
Tutti i cosmetici si comprano nel negozio (scheda «Cosmetici», divisa per categoria), una volta sola, e valgono per tutte le piante. In Personalizza si scelgono solo quelli già comprati; per gli altri c'è il pulsante «Vai al negozio». Gli oggetti comprati con le versioni precedenti per una sola pianta passano automaticamente a tutte.

## Personalizza e feste
Ogni scheda ha il pulsante Personalizza, dove si indossano gli oggetti comprati. Nel negozio ogni oggetto ha un'anteprima ingrandita.
- I cappelli si adattano all'altezza della pianta (`ALTEZZA_CAPPELLO` in `accessori.js`) per non uscire dalla teca.
- La «Collezione stili» (fiocco kawaii, cuffie al neon, visiera cyber, cartellino da erbario col nome latino della pianta) è in `accessori.js` (cerca `STILI_SEZ`); in Pixel questi oggetti usano il disegno vettoriale.
- Gli effetti «sulla pianta» si centrano sulla chioma e si adattano alla sua altezza.
- Farfalle, lucciole, brillantini, bolle, petali, coriandoli, cuoricini, palline e uova sono animati (CSS in fondo a `stile.css`); si fermano se il sistema chiede meno movimento. In Pixel si muovono a scatti (`PIX_ANIM` in `immagini.js`), e si muovono anche nelle figurine del negozio (`ANIM_IMMAGINI`).
- Le feste mostrano i loro oggetti solo nel periodo giusto. Per vedere una festa fuori stagione: aggiungi `?data=2026-10-31` all'indirizzo.
- Nuovo oggetto: aggiungilo in `ACCESSORI` e disegnalo in `OGGETTI` (`accessori.js`); in pixel serve la sagoma in `PIXOGG` (`immagini.js`).

## Aggiungere una pianta
Oltre a scheda e frasi servono il disegno (`DISEGNI`) e gli strati pixel (`PIXEL`) in `immagini.js`, i punti d'aggancio degli accessori in `accessori.js` (`GEO`), il prezzo in `NEGOZIO` (`stato.js`), il gruppo in `ASSEGNA` e due frasi in `frasi-sbloccabili.js`.

## Salvataggio su un altro dispositivo
In ⚙️ Impostazioni → Salvataggio si copia (o si scarica come file .txt) un codice che inizia con `PCG1-`: contiene partita, monete, trofei e cosmetici. Sull'altro dispositivo lo si incolla e si preme «Carica i progressi». Il codice ha un controllo che rifiuta quelli copiati male o ritoccati a mano; non è un account.

## Benvenuto
Al primo avvio una finestra spiega il gioco in tre punti (`#benvenuto` in `index.html`, logica in fondo a `inizio.js`). Non ricompare dopo la prima volta.

## Prestazioni
Le schede si ridisegnano solo quando un valore cambia davvero, e le piante non ancora in serra non vengono disegnate finché non le compri.

## Sicurezza
La guardia in `inizio.js` ignora i clic generati da script, le raffiche oltre 12 clic al secondo, i ritmi troppo regolari per una mano e i clic ripetuti sullo stesso identico pixel (15 secondi di pausa). Riconosce anche i browser pilotati da un programma, le cui partite non vanno nell'account. Sul server, quando gli account sono attivi, le regole di `firestore.rules` rifiutano progressi impossibili (vedi `ACCOUNT.md`).
