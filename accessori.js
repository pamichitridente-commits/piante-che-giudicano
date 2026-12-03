/* ---------- accessori: disegni e colore dei vasi ---------- */
const GEO = {"felce-boston":[155,262,205,262,118,242,214,304],"capelvenere":[155,262,205,262,120,240,218,304],"echinocactus":[155,262,205,262,118,242,214,304],"opuntia":[155,262,205,262,118,242,214,304],"ficus-lyrata":[155,262,205,262,120,240,218,304],"ficus-elastica":[155,262,205,262,120,240,218,304],"phalaenopsis":[155,268,205,268,142,218,233,309],"basilico":[155,262,205,262,118,242,214,304],"pilea":[155,262,205,262,120,240,218,304],"calathea":[155,262,205,262,120,240,218,304],"venere":[155,262,205,262,118,242,214,304],"sansevieria":[155,262,205,262,118,242,214,304],"bonsai":[155,273,205,273,119,241,245,309],"aloe":[155,262,205,262,118,242,214,304],"mimosa":[155,262,205,262,118,242,214,304],"monstera":[155,262,205,262,118,242,214,304],"orchidea-nera":[155,264,205,264,135,225,213,306],"pothos":[155,262,205,262,118,242,214,304],"poinsettia":[155,262,205,262,118,242,214,304],"lavanda":[155,262,205,262,120,240,218,304],"peperoncino":[155,256,205,256,118,242,214,298],"nepenthes":[155,262,205,262,120,240,218,304],"lithops":[155,266,205,266,128,232,231,308],"girasole":[155,262,205,262,118,242,214,304],"edera":[155,262,205,262,118,242,214,304],"quadrifoglio":[155,238,205,238,104,256,297,280]};         /* [occhio sx x, y, occhio dx x, y, lucine x1, x2, y, y del papillon] */
const COLORI_VASO = {blu:["Blu","#4a72c4"], rosa:["Rosa","#d95a96"], giallo:["Giallo","#e8c23c"], viola:["Viola","#8b66c2"], acqua:["Verde acqua","#3fa59a"], nero:["Nero","#4a4a52"], bianco:["Bianco","#e6e1d6"]};
const ACCESSORI = {
  occhiali:{titolo:"Occhiali", voci:{tondi:["Tondi",25], sole:["Da sole",40], cuori:["A cuore",40]}},
  vaso:{titolo:"Colore del vaso", voci:Object.fromEntries(Object.entries(COLORI_VASO).map(([k, v]) => [k, [v[0], 20]]))},
  collo:{titolo:"Al collo", voci:{papillon:["Papillon",30]}},
  lucine:{titolo:"Lucine di Natale", voci:{natale:["Lucine",50]}}
};
/* le lucine si vedono dal 25 novembre al 6 gennaio */
const natale = (d = new Date()) => (d.getMonth() === 10 && d.getDate() >= 25) || d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
function addobbi(id, a){
  const [x1, y1, x2, y2, l1, l2, ly, py] = GEO[id], s = x2 - x1, r = s * .37, cx = (x1 + x2) / 2;
  const n = v => Math.round(v * 10) / 10;
  let out = "";
  if (a.lucine && natale()){
    const w = l2 - l1, sotto = 13;
    out += `<path d="M${l1} ${ly}Q${(l1 + l2) / 2} ${ly + sotto * 2} ${l2} ${ly}" fill="none" stroke="#173d24" stroke-width="1.8"/>`;
    const col = ["#ff4136","#ffd21f","#2ecc71","#3aa0ff","#ff6fd0"], quante = Math.max(5, Math.round(w / 18));
    for (let i = 0; i < quante; i++){
      const t = (i + .5) / quante, x = l1 + w * t, y = ly + sotto * 4 * t * (1 - t) + 4.5, c = col[i % col.length];
      out += `<g class="lucina" style="animation-delay:${(i % 3) * .35}s"><circle cx="${n(x)}" cy="${n(y)}" r="7.5" fill="${c}" opacity=".3"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="3.2" ry="4.4" fill="${c}" stroke="#1d1d1d" stroke-width=".8"/></g>`;
    }
  }
  if (a.occhiali){
    const ang = Math.atan2(y2 - y1, s) * 180 / Math.PI, cy = (y1 + y2) / 2;
    const lato = (x, v) => `M${n(x)} ${n(cy - 2)}l${v * 9} -3`;
    out += `<g transform="rotate(${n(ang)} ${n(cx)} ${n(cy)})" stroke-linecap="round" stroke-linejoin="round">`;
    const ponte = (c, sp) => `<path d="M${n(x1 + r)} ${n(cy - 1)}Q${n(cx)} ${n(cy - 6)} ${n(x2 - r)} ${n(cy - 1)}${lato(x1 - r, -1)}${lato(x2 + r, 1)}" fill="none" stroke="${c}" stroke-width="${sp}"/>`;
    if (a.occhiali === "tondi") out += [x1, x2].map(x => `<circle cx="${n(x)}" cy="${n(cy)}" r="${n(r)}" fill="rgba(190,225,255,.22)" stroke="#2a1a10" stroke-width="2.6"/>`).join("") + ponte("#2a1a10", 2.6);
    if (a.occhiali === "sole") out += [x1, x2].map(x => `<path d="M${n(x - r * 1.05)} ${n(cy - r * .7)}H${n(x + r * 1.05)}Q${n(x + r * 1.1)} ${n(cy + r * .95)} ${n(x)} ${n(cy + r * .95)}Q${n(x - r * 1.1)} ${n(cy + r * .95)} ${n(x - r * 1.05)} ${n(cy - r * .7)}Z" fill="#15151c" fill-opacity=".95" stroke="#000" stroke-width="2"/><path d="M${n(x - r * .6)} ${n(cy - r * .35)}l${n(r * .45)} ${n(r * .6)}" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>`).join("") + ponte("#000", 2.8);
    if (a.occhiali === "cuori"){
      const k = r * 1.25;
      out += [x1, x2].map(x => `<path d="M${n(x)} ${n(cy + k * .85)}C${n(x - k * 1.5)} ${n(cy - k * .1)} ${n(x - k * .75)} ${n(cy - k * 1.15)} ${n(x)} ${n(cy - k * .45)}C${n(x + k * .75)} ${n(cy - k * 1.15)} ${n(x + k * 1.5)} ${n(cy - k * .1)} ${n(x)} ${n(cy + k * .85)}Z" fill="rgba(240,60,120,.55)" stroke="#a8104a" stroke-width="2.4"/>`).join("") + ponte("#a8104a", 2.6);
    }
    out += `</g>`;
  }
  if (a.collo === "papillon") out += `<g transform="translate(${n(cx)} ${py})" fill="#c8202f" stroke="#3d070c" stroke-width="1.8" stroke-linejoin="round"><path d="M-3 0L-17 -9Q-20 0 -17 9Z"/><path d="M3 0L17 -9Q20 0 17 9Z"/><rect x="-4.5" y="-5" width="9" height="10" rx="3"/></g>`;
  return out;
}
/* applica stile, stato e accessori a un disegno già in pagina; lavora solo se qualcosa è cambiato */
function decora(el, id){
  if (!el) return;
  const segno = id + "," + chiaveFigura(id);
  if (el.dataset.segno === segno) return;
  el.dataset.segno = segno;
  const a = PROG.acc[id] || {}, umore = umoreDi(id), t = strati(id, umore, a.vaso);
  el.dataset.umore = umore; el.dataset.stile = stileOra();
  /* le variabili di colore servono al disegno vettoriale */
  const toni = toniVaso(a.vaso);
  ["--v","--vs","--vc","--vc2","--faccia"].forEach(k => toni[k] ? el.style.setProperty(k, toni[k]) : el.style.removeProperty(k));
  [["vaso", t.v], ["chioma", t.c], ["faccia", t.f], ["dettagli", t.x]].forEach(([nome, html]) => {
    const g = el.querySelector("." + nome);
    if (g.ultimo !== html){ g.ultimo = html; g.innerHTML = html; }
  });
  el.querySelector(".addobbi").innerHTML = addobbiOra(id, a);
}

/* ---------- scelta dello stile ---------- */
function mostraStile(){
  document.querySelectorAll("#stili button").forEach(b => b.setAttribute("aria-pressed", b.dataset.stile === stileOra()));
  document.body.dataset.stile = stileOra();
}
