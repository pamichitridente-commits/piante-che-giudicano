/* ---------- avvio della serra ---------- */
if (S.ritmo !== "pausa"){ if (!S.velocita) S.velocita = S.ritmo; S.ritmo = "pausa"; }
PIANTE.forEach(({id}) => disegnaCard(id));
mostraSerra(); mostraStile(); mostraMinimale(); aggiornaPrimato();
disegnaTel(); tel.pannello.inert = true;
mostraRitmo(); mostraTono();
requestAnimationFrame(t => { ultimo = t; requestAnimationFrame(ciclo); });
if (inSerra().every(x => S.piante[x.id].morta)) setTimeout(gameOver, 600);
