# Le piante che giudicano

Per giocare: apri `index.html` (funziona anche senza server). Da pubblicare: tutta la cartella.

| Cosa vuoi cambiare | File in `js/` |
|---|---|
| Schede delle piante | `piante.js` |
| Disegni | `immagini.js` |
| Frasi normali e dei toni | `frasi-base.js`, `frasi-telefono.js`, `frasi-extra.js` |
| Frasi esplicite e dialoghi tra piante | `frasi-extra.js` (cerca `ESPLICITE_2` e `DIALOGHI`) |
| Frasi da sbloccare (pungente, 18+) | `frasi-sbloccabili.js` |
| Occhiali, papillon, lucine, colori e prezzi | `accessori.js` (cerca `ACCESSORI`, `COLORI_VASO`, `natale`) |
| Missioni del giorno e premi | `missioni.js` (cerca `TIPI_MISSIONE`) |
| Prezzo delle frasi | `frasario-e-stile.js` (`PREZZO_FRASE`) |
| Battute di drenaggio, potatura, risveglio | `azioni.js` |
| Costi, drenaggio, potatura, negozio | `stato.js` (`COSTO`, `DRENAGGIO`, `POTATURA`, `NEGOZIO`) |
| Trofei | `trofei.js` |
| Aspetto | `css/stile.css` |

I file in `js/` vanno caricati nell'ordine scritto in `index.html`.

## I disegni e i tre stili
Con il selettore accanto alla velocità si sceglie fra **Disegno**, **Pixel** e **Acquerello**;
la scelta resta salvata nel browser. Non c'è la cartella `img/`: tutto sta in `js/immagini.js`.
- Disegno: strati vettoriali (vaso, chioma, faccia, dettagli).
- Pixel: gli stessi strati già convertiti in piccole immagini per ogni stato e colore del vaso.
- Acquerello: il browser lo ricava al momento dal disegno vettoriale.

Stato, facce, colore del vaso e accessori valgono per tutti e tre. Piega della chioma (`APPASSITA`)
e colori degli stati (`TINTE`, per disegno e acquerello) sono in `immagini.js`; gli accessori in
`accessori.js`, quelli a pixel in `immagini.js` (`addobbiPixel`).

## Personalizza, feste e anteprima
Ogni scheda ha il pulsante Personalizza. Gli oggetti non ancora comprati si **provano** sulla pianta
(riquadro giallo con «Compra e indossa») e si paga solo alla conferma. Chiudendo la finestra la prova sparisce.
- Vasi: 10 fantasie e 7 tinte unite. Cappelli, occhiali, viso, collo, "sulla pianta" e "accanto al vaso".
- Le feste (Natale, Halloween, Carnevale, Pasqua, San Valentino) mostrano i loro oggetti solo nel periodo
  giusto; si possono provare e comprare in ogni momento. Date in `oggetti.js` (`FESTE`).
- Per vedere una festa fuori stagione: aggiungi `?data=2026-10-31` all'indirizzo della pagina.
- Nuovo oggetto: aggiungilo in `ACCESSORI` e disegnalo in `OGGETTI` (`oggetti.js`); a pixel serve la sagoma in `PIXOGG`.

## Aggiungere una pianta
Oltre a scheda e frasi servono il disegno (`DISEGNI`) e gli strati pixel (`PIXEL`) in `immagini.js`, i punti d'aggancio degli accessori in
`accessori.js` (`GEO`) e due frasi in `frasi-sbloccabili.js`.
