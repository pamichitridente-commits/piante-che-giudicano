/* ---------- telefono: messaggi per carattere ----------
   avviso: trascuratezza prolungata; ultimatum: terriccio a secco; msgLutto: dopo un decesso;
   spia: solo il pettegolo, che riferisce la sete di un'altra pianta ({nome}) */
const MESSAGGI = {
"felce-boston":{avviso:["Ti scrivo qui, visto che di persona non mi noti. Il terriccio è secco.","Nessuna pressione. Volevo solo dirti che sto seccando. Buona giornata.","Messaggio automatico della Felce: sono passati giorni. Sorrido lo stesso."],
 ultimatum:["Ultimo messaggio, promesso. Poi non disturbo più. Per sempre.","Ho lasciato le mie fronde in eredità al basilico. Così, per informarti."],
 msgLutto:["Ho saputo di {nome}. Ci tenevo a dirti che io, per ora, ci sono ancora.","Fiori per {nome}? Meglio di no: poi ti dimentichi anche di quelli.","Condoglianze. Le mando a te, che sei stato l'ultimo a vedere {nome}."]},
"capelvenere":{avviso:["URGENTE. Ho sete. Non è un'esagerazione. Stavolta no.","Ti scrivo con le ultime forze di una fogliolina.","Se leggi questo messaggio, forse è già tardi. Forse no. Corri."],
 ultimatum:["Addio. Ho scritto un testamento in versi. Lo trovi nel sottovaso.","Vedo il buio. È il buio o il fondo del vaso?"],
 msgLutto:["Non riesco a smettere di piangere per {nome}. Letteralmente: perdo acqua.","{nome}... Ho bisogno di parlarne. Subito. Chiamami.","Hai visto cos'è successo a {nome}? Il mio cuore vegetale è a pezzi."]},
"echinocactus":{avviso:["Acqua. Adesso.","Non ti scrivo mai. Pensa a quanto è grave.","Sono un cactus e ti sto mandando un messaggio. Rifletti."],
 ultimatum:["Ultimo avviso. Poi decidi tu chi ha vinto.","Se non torni, ti tengo il broncio anche da secco."],
 msgLutto:["{nome}. Male.","Saputo di {nome}. Non commento. Va bene, commento: male.","Un altro vaso vuoto. Stai attento a quello che fai."]},
"opuntia":{avviso:["Un pensiero gentile: il mio terriccio è polvere da qualche giorno.","Ti mando acqua col pensiero. Rimandamela vera, quando puoi.","La pazienza è infinita. Le mie riserve no."],
 ultimatum:["Torno al deserto da cui vengo. Senza rancore. Quasi.","Ultimo respiro zen. Ommm. Aiuto."],
 msgLutto:["{nome} ha lasciato la serra. Respira con me, un momento.","Un pensiero per {nome}. E uno per te: impara.","Ogni foglia cade. Alcune, però, potevano aspettare."]},
"ficus-lyrata":{avviso:["Tesoro, ti scrivo dal camerino: sto appassendo.","Il mio ufficio stampa comunica: la diva ha sete.","Non rispondi? Una diva non si ignora."],
 ultimatum:["Annuncio il mio ritiro dalle scene. Per disidratazione.","Ultimo post: foto in bianco e nero, didascalia 'colpa sua'."],
 msgLutto:["Addio {nome}. Ho già pronto un post commemorativo. Con me in primo piano.","Che lutto. Mi serve un selfie triste.","Ciao {nome}, sarai sempre il mio sfondo preferito."]},
"ficus-elastica":{avviso:["Ti scrivo in via riservata: ho sete. Non dirlo a nessuno.","Sai che parlano di te? Dicono che non annaffi. Io ne sono la prova.","Messaggio privato: acqua. Cancella dopo aver letto."],
 ultimatum:["Ultime notizie: il pettegolo sta per diventare la notizia.","Se muoio, raccontalo bene. Con tutti i dettagli."],
 msgLutto:["Notizia fresca: {nome} non c'è più. L'ho saputo per primo.","Ti giro un vocale di condoglianze. Dura dodici minuti.","Tutto il gruppo ne parla. Di {nome}. E di te."],
 spia:["Non l'hai saputo da me, ma {nome} ha sete da giorni.","Pettegolezzo del giorno: {nome} è a secco. Indovina chi è il colpevole?","Ti giro una voce: {nome} sta appassendo. Fonte attendibile: io.","Tra noi: {nome} non sta per niente bene. Fai tu."]},
"phalaenopsis":{avviso:["Un'orchidea come me non dovrebbe scriverti per chiedere acqua.","Le mie radici sono grigie. Il grigio non mi dona. Rimedia.","Ti concedo l'onore di annaffiarmi. Adesso."],
 ultimatum:["Sto per perdere tutti i fiori. Il mondo intero ne soffrirà.","Ultimo messaggio. Conservalo: varrà una fortuna."],
 msgLutto:["Condoglianze per {nome}. Per fortuna resto io.","Triste per {nome}. Se ti serve consolazione, guardami.","{nome} non c'è più. Il palco però è ancora occupato. Da me."]},
"basilico":{avviso:["Ho sete. Ma tanto lo sapevi.","Non ti chiedo niente. Ti informo solo che sto appassendo.","Messaggio dal destino: il basilico è a secco."],
 ultimatum:["Saluta il pesto da parte mia.","Era scritto. Ora è scritto anche in chat."],
 msgLutto:["Prima {nome}. Il prossimo indovina chi è.","Condoglianze. Le ho già scritte anche per me, per sicurezza.","{nome} ci ha preceduti. Ci vediamo nel compost."]},
"pilea":{avviso:["Ciao! Scusa il disturbo, ho un pochino tanta sete.","Ehi! Quando passi in serra, ti aspetto con le foglie aperte.","Ti mando un abbraccio e una piccola richiesta: acqua?"],
 ultimatum:["Ti voglio bene lo stesso. Però, se puoi, corri.","Non è colpa tua. Ma adesso servirebbe proprio l'acqua."],
 msgLutto:["Ho saputo di {nome}. Vuoi che ti tenga compagnia?","Che tristezza per {nome}. Ti mando un pollone, per tirarti su.","Tutto bene? Per {nome} mi dispiace tantissimo."]},
"calathea":{avviso:["Allarme: umidità a livello critico. Non è un'esercitazione.","Ti scrivo perché ho tutti i sintomi della sete. TUTTI.","Bordi secchi in aumento. Allego mentalmente un grafico preoccupante."],
 ultimatum:["Codice rosso. Ripeto: codice rosso.","Ho preparato l'elenco dei miei ultimi desideri. Il primo è l'acqua."],
 msgLutto:["{nome}... Era la sete? Ho la stessa sete?","Notizia terribile su {nome}. Sto controllando tutti i miei parametri.","Non riesco a dormire pensando a {nome}. E a me."]}
};
Object.keys(MESSAGGI).forEach(id => Object.assign(VOCI[id], MESSAGGI[id]));
