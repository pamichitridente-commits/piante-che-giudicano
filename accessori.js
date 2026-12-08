/* ---------- accessori: disegni e colore dei vasi ---------- */
const GEO = {"felce-boston":[155,262,205,262,118,242,214,304,174,62],"capelvenere":[155,262,205,262,120,240,218,304,186,62],"echinocactus":[155,262,205,262,118,242,214,304,177,112],"opuntia":[155,262,205,262,118,242,214,304,195,62],"ficus-lyrata":[155,262,205,262,120,240,218,304,180,62],"ficus-elastica":[155,262,205,262,120,240,218,304,180,62],"phalaenopsis":[155,268,205,268,142,218,233,309,177,62],"basilico":[155,262,205,262,118,242,214,304,180,62],"pilea":[155,262,205,262,120,240,218,304,189,62],"calathea":[155,262,205,262,120,240,218,304,186,62],"venere":[155,262,205,262,118,242,214,304,186,62],"sansevieria":[155,262,205,262,118,242,214,304,174,62],"bonsai":[155,273,205,273,119,241,245,309,180,94],"aloe":[155,262,205,262,118,242,214,304,177,62],"mimosa":[155,262,205,262,118,242,214,304,183,62],"monstera":[155,262,205,262,118,242,214,304,186,62],"orchidea-nera":[155,264,205,264,135,225,213,306,141,62],"pothos":[155,262,205,262,118,242,214,304,180,106],"poinsettia":[155,262,205,262,118,242,214,304,177,62],"lavanda":[155,262,205,262,120,240,218,304,192,62],"peperoncino":[155,256,205,256,118,242,214,298,180,62],"nepenthes":[155,262,205,262,120,240,218,304,165,62],"lithops":[155,266,205,266,128,232,231,308,180,181],"girasole":[155,262,205,262,118,242,214,304,180,62],"edera":[155,262,205,262,118,242,214,304,186,103],"quadrifoglio":[155,238,205,238,104,256,297,280,192,62],"zamioculcas":[155,262,205,262,118,242,214,304,177,62],"cactus-natale":[155,262,205,262,120,240,218,304,183,62],"begonia-rex":[155,262,205,262,118,242,214,304,195,62],"bambu":[155,268,205,268,142,218,233,309,183,62],"ortensia":[155,262,205,262,120,240,218,304,183,62],"calla":[155,262,205,262,118,242,214,304,183,62],"alocasia":[155,262,205,262,118,242,214,304,183,62],"anthurium":[155,262,205,262,120,240,218,304,171,62],"strelitzia":[155,262,205,262,118,242,214,304,195,62],"echeveria":[155,262,205,262,118,242,214,304,183,96],"haworthia":[155,262,205,262,120,240,218,304,177,109],"crassula":[155,262,205,262,118,242,214,304,183,62],"drosera":[155,262,205,262,120,240,218,304,190,70],"sarracenia":[155,262,205,262,118,242,214,304,189,62],"tillandsia":[155,262,205,262,120,240,218,304,171,112],"rosmarino":[155,262,205,262,118,242,214,304,177,62],"menta":[155,262,205,262,120,240,218,304,177,62],"salvia":[155,262,205,262,118,242,214,304,183,62],"geranio":[155,262,205,262,118,242,214,304,186,62],"violetta":[155,262,205,262,120,240,218,304,177,62],"ciclamino":[155,262,205,262,118,242,214,304,177,62],"origano":[155,262,205,262,120,240,218,304,183,62],"alloro":[155,262,205,262,118,242,214,304,177,62],"oleandro":[155,262,205,262,120,240,218,304,180,62],"giglio":[155,262,205,262,118,242,214,304,180,62],"rosa":[155,262,205,262,120,240,218,304,186,62],"tulipano":[155,262,205,262,118,242,214,304,177,62],"limone":[155,262,205,262,118,242,214,304,177,62],"fragola":[155,262,205,262,120,240,218,304,180,70],"pomodoro":[155,262,205,262,118,242,214,304,183,62],"ibisco":[155,262,205,262,120,240,218,304,195,62],"palma":[155,268,205,268,142,218,233,309,171,62],"clorofito":[155,262,205,262,118,242,214,304,183,76]};         /* [occhio sx x, y, occhio dx x, y, lucine x1, x2, y, y del papillon] */
/* ---------- accessori: vasi a fantasia, cappelli, oggetti delle feste ---------- */
const COLORI_VASO = {blu:["Blu","#4a72c4"], rosa:["Rosa","#d95a96"], giallo:["Giallo","#e8c23c"], viola:["Viola","#8b66c2"], acqua:["Verde acqua","#3fa59a"], nero:["Nero","#4a4a52"], bianco:["Bianco","#e6e1d6"]};

/* ---- le feste: quando i loro oggetti si vedono in gioco ---- */
function pasqua(anno){
  const a = anno % 19, b = Math.floor(anno / 100), c = anno % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mese = Math.floor((h + l - 7 * m + 114) / 31), giorno = (h + l - 7 * m + 114) % 31 + 1;
  return new Date(anno, mese - 1, giorno);
}
const giorniPrima = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/* per provare le feste fuori stagione: aggiungi ?data=2026-10-31 all'indirizzo */
const oggi = () => { try { const m = /[?&]data=(\d{4})-(\d\d)-(\d\d)/.exec(location.search); if (m) return new Date(+m[1], m[2] - 1, +m[3]); } catch (e) {} return new Date(); };
const FESTE = {
  natale:{nome:"Natale", ico:"🎄", periodo:anno => [new Date(anno, 10, 25), new Date(anno + 1, 0, 6)], anche:anno => [new Date(anno - 1, 10, 25), new Date(anno, 0, 6)]},
  halloween:{nome:"Halloween", ico:"🎃", periodo:anno => [new Date(anno, 9, 15), new Date(anno, 10, 2)]},
  carnevale:{nome:"Carnevale", ico:"🎭", periodo:anno => [giorniPrima(pasqua(anno), -68), giorniPrima(pasqua(anno), -47)]},
  pasqua:{nome:"Pasqua", ico:"🐣", periodo:anno => [giorniPrima(pasqua(anno), -14), giorniPrima(pasqua(anno), 1)]},
  sanvalentino:{nome:"San Valentino", ico:"💘", periodo:anno => [new Date(anno, 1, 7), new Date(anno, 1, 14)]}
};
function inFesta(k, d = oggi()){
  const t = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), F = FESTE[k];
  return [F.periodo(d.getFullYear()), (F.anche || F.periodo)(d.getFullYear())].some(([a, b]) => t >= a.getTime() && t <= b.getTime());
}
const festeAttive = () => Object.keys(FESTE).filter(k => inFesta(k));
const natale = (d) => inFesta("natale", d);
function quandoFesta(k){
  const d = oggi(), anno = d.getFullYear(), t = new Date(anno, d.getMonth(), d.getDate()).getTime();
  let [a, b] = FESTE[k].periodo(anno);
  if (b.getTime() < t) [a, b] = FESTE[k].periodo(anno + 1);
  const f = x => x.toLocaleDateString("it-IT", {day:"numeric", month:"long"});
  return `dal ${f(a)} al ${f(b)}`;
}

/* ---- fantasie del vaso: base = colore di partenza, vec = tessera vettoriale, px = tessera a pixel ---- */
const TESS = (i, w, h, corpo, extra = "") => `<pattern id="${i}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"${extra}>${corpo}</pattern>`;
const FANTASIE = {
  pois:{nome:"A pois", base:"bianco", vec:i => TESS(i, 26, 26, '<circle cx="7" cy="7" r="4.6" fill="#d95a96"/><circle cx="20" cy="20" r="4.6" fill="#d95a96"/>'),
    px:{r:[".xx....","xxxx...",".xx....",".......","....xx.","...xxxx","....xx."], c:{x:"#d95a96"}}},
  righe:{nome:"A righe", base:"blu", vec:i => TESS(i, 20, 16, '<rect y="9" width="20" height="5" fill="#f6f2e8"/>'),
    px:{r:["....","....","....","xxxx","xxxx","...."], c:{x:"#f6f2e8"}}},
  scacchi:{nome:"A scacchi", base:"nero", vec:i => TESS(i, 24, 24, '<rect width="12" height="12" fill="#f2efe6"/><rect x="12" y="12" width="12" height="12" fill="#f2efe6"/>'),
    px:{r:["xxx...","xxx...","xxx...","...xxx","...xxx","...xxx"], c:{x:"#f2efe6"}}},
  oblique:{nome:"Righe oblique", base:"giallo", vec:i => TESS(i, 16, 16, '<rect width="6" height="16" fill="#c8791f"/>', ' patternTransform="rotate(45)"'),
    px:{r:["xx....",".xx...","..xx..","...xx.","....xx","x....x"], c:{x:"#c8791f"}}},
  cuori:{nome:"A cuori", base:"bianco", vec:i => TESS(i, 28, 26, '<path d="M14 21C5 14 7 6 14 10C21 6 23 14 14 21Z" fill="#d93a4a"/>'),
    px:{r:[".x.x....","xxxxx...","xxxxx...",".xxx....","..x.....","........","........"], c:{x:"#d93a4a"}}},
  stelle:{nome:"A stelle", base:"viola", vec:i => TESS(i, 30, 30, '<polygon points="15,6 17.6,12 24,12.5 19,17 20.5,23.5 15,20 9.5,23.5 11,17 6,12.5 12.4,12" fill="#ffd21f"/>'),
    px:{r:["..x.....",".xxx....","..x.....","........","....x...","...xxx..","....x...","........"], c:{x:"#ffd21f"}}},
  onde:{nome:"A onde", base:"acqua", vec:i => TESS(i, 30, 16, '<path d="M0 9Q7.5 1 15 9T30 9" fill="none" stroke="#f6f2e8" stroke-width="2.6"/>'),
    px:{r:["xx....","..xx..","....xx","..xx..","......","......"], c:{x:"#f6f2e8"}}},
  fiori:{nome:"A fiori", base:"bianco", vec:i => TESS(i, 34, 34, [0, 1, 2, 3, 4].map(k => `<circle cx="${(17 + 5.6 * Math.cos(k * 1.2566 - 1.57)).toFixed(1)}" cy="${(17 + 5.6 * Math.sin(k * 1.2566 - 1.57)).toFixed(1)}" r="4" fill="#e8789f"/>`).join("") + '<circle cx="17" cy="17" r="3" fill="#ffd21f"/>'),
    px:{r:[".x.....","xyx....",".x.....","........","....x...","...xyx..","....x...","........"], c:{x:"#e8789f", y:"#ffd21f"}}},
  rombi:{nome:"A rombi", base:"nero", vec:i => TESS(i, 22, 22, '<path d="M11 4L18 11L11 18L4 11Z" fill="#ffd21f"/>'),
    px:{r:["...x....","..xxx...",".xxxxx..","..xxx...","...x....","........","........","........"], c:{x:"#ffd21f"}}},
  coriandoli:{nome:"Coriandoli", base:"bianco", vec:i => TESS(i, 40, 40, '<rect x="5" y="6" width="9" height="4" rx="1" fill="#d95a96" transform="rotate(30 9 8)"/><circle cx="27" cy="9" r="3" fill="#3a86d1"/><rect x="29" y="24" width="9" height="4" rx="1" fill="#f2b705" transform="rotate(-25 33 26)"/><circle cx="10" cy="29" r="3" fill="#3aa05a"/><rect x="18" y="17" width="8" height="3.6" rx="1" fill="#8b4fc2" transform="rotate(70 22 19)"/>'),
    px:{r:["x...y.....","..........",".....z....","w.........","......x...","..y.......","..........","...w...z.."], c:{x:"#d95a96", y:"#3a86d1", z:"#f2b705", w:"#3aa05a"}}},
  oro:{nome:"Oro", speciale:120, base:"giallo", vec:i => TESS(i, 26, 26, '<rect width="26" height="26" fill="#e8b92f"/><path d="M0 26L26 0" stroke="#fff0a8" stroke-width="5" opacity=".75"/><path d="M-6 20L20 -6" stroke="#b98a14" stroke-width="2" opacity=".6"/><circle cx="19" cy="19" r="1.6" fill="#fff"/>'),
    px:{r:["..xx....",".xx..y..","xx......","x....y..","....xx..","...xx..."], c:{x:"#fff0a8", y:"#b98a14"}}},
  galassia:{nome:"Galassia", speciale:120, base:"nero", vec:i => TESS(i, 40, 40, '<rect width="40" height="40" fill="#1d1b4a"/><circle cx="8" cy="9" r="1.6" fill="#fff"/><circle cx="29" cy="22" r="1.2" fill="#fff"/><circle cx="18" cy="33" r="2.2" fill="#b57bff"/><circle cx="33" cy="6" r="2.6" fill="#5aa9ff" opacity=".85"/><circle cx="6" cy="27" r="1" fill="#fff"/><circle cx="25" cy="8" r="1" fill="#ffd84a"/>'),
    px:{r:["a...b...","......c.","..c.....","......a.",".b......","....a..c"], c:{a:"#ffffff", b:"#b57bff", c:"#5aa9ff"}}},
  mattoncini:{nome:"Mattoncini", speciale:120, base:"giallo", vec:i => TESS(i, 32, 20, '<rect width="32" height="20" fill="#e8d9c0"/><rect x="1" y="1" width="14" height="8" fill="#c4572f"/><rect x="17" y="1" width="14" height="8" fill="#b84e29"/><rect x="-7" y="11" width="14" height="8" fill="#b84e29"/><rect x="9" y="11" width="14" height="8" fill="#c4572f"/><rect x="25" y="11" width="14" height="8" fill="#b84e29"/>'),
    px:{r:["mmmmmmmm","aaaamaaa","aaaamaaa","mmmmmmmm","aamaaaam","aamaaaam"], c:{a:"#c4572f", m:"#e8d9c0"}}},
  marmo:{nome:"Marmo", speciale:120, base:"bianco", vec:i => TESS(i, 44, 44, '<rect width="44" height="44" fill="#f1efec"/><path d="M0 12Q12 8 18 20T44 26" fill="none" stroke="#a9a6b3" stroke-width="1.6"/><path d="M10 0Q16 18 30 22T44 40" fill="none" stroke="#c9c6d0" stroke-width="1.2"/><path d="M0 38Q10 34 20 40" fill="none" stroke="#b9b6c2" stroke-width="1"/>'),
    px:{r:["....x...","...x....","x.xx....","xxx..y..","....yy.x",".....y.x"], c:{x:"#a9a6b3", y:"#c9c6d0"}}},
  zebrato:{nome:"Zebrato", speciale:120, base:"bianco", vec:i => TESS(i, 24, 30, '<rect width="24" height="30" fill="#f6f4ef"/><path d="M-2 4Q10 0 14 10T26 14L26 22Q12 18 8 12T-2 12Z" fill="#26262c"/><path d="M-2 22Q8 20 12 26T26 28L26 34L-2 34Z" fill="#26262c"/>'),
    px:{r:["xx..xxx.","xxx.xxxx","..xxx...","....xxx.","xxx..xxx","xx...xx."], c:{x:"#26262c"}}},
  tartan:{nome:"Tartan", speciale:120, base:"rosa", vec:i => TESS(i, 28, 28, '<rect width="28" height="28" fill="#b3263a"/><rect x="6" width="6" height="28" fill="#1f3d7a" opacity=".85"/><rect y="6" width="28" height="6" fill="#1f3d7a" opacity=".85"/><rect x="18" width="2" height="28" fill="#f2c230"/><rect y="18" width="28" height="2" fill="#f2c230"/>'),
    px:{r:["rrbbrrry","rrbbrrry","bbbbbbby","rrbbrrry","rrbbrrry","yyyyyyyy"], c:{r:"#b3263a", b:"#1f3d7a", y:"#f2c230"}}}
};
const baseVaso = s => FANTASIE[s] ? FANTASIE[s].base : s;
const coloreVaso = s => { const b = baseVaso(s); return b && COLORI_VASO[b] ? COLORI_VASO[b][1] : null; };

const ACCESSORI = {
  vaso:{titolo:"Vaso", voci:{...Object.fromEntries(Object.entries(FANTASIE).filter(([k, v]) => !v.speciale).map(([k, v]) => [k, [v.nome, 30, {sez:"Fantasie"}]])), ...Object.fromEntries(Object.entries(COLORI_VASO).map(([k, v]) => [k, [v[0], 20, {sez:"Tinta unita"}]])), ...Object.fromEntries(Object.entries(FANTASIE).filter(([k, v]) => v.speciale).map(([k, v]) => [k, [v.nome, 0, {sez:"✨ Speciali", speciale:v.speciale}]]))}},
  cappello:{titolo:"Cappelli", voci:{cilindro:["Cilindro",40], corona:["Corona",60], festa:["Cappellino da festa",30], babbo:["Berretto di Natale",35,{festa:"natale"}], strega:["Cappello da strega",35,{festa:"halloween"}], giullare:["Cappello da giullare",35,{festa:"carnevale"}], coniglio:["Orecchie da coniglio",35,{festa:"pasqua"}]}},
  occhiali:{titolo:"Occhiali", voci:{tondi:["Tondi",25], sole:["Da sole",40], cuori:["A cuore",40]}},
  viso:{titolo:"Sul viso", voci:{baffi:["Baffi",25], naso:["Naso da clown",25], maschera:["Maschera",45,{festa:"carnevale"}], dentini:["Dentini da vampiro",30,{festa:"halloween"}]}},
  collo:{titolo:"Al collo", voci:{papillon:["Papillon",30], cravatta:["Cravatta",30], sciarpa:["Sciarpa",35], collana:["Collana di fiori",35]}},
  pianta:{titolo:"Sulla pianta", voci:{lucine:["Lucine",50,{festa:"natale"}], palline:["Palline",40,{festa:"natale"}], ragnatela:["Ragnatela",35,{festa:"halloween"}], coriandoli:["Coriandoli",35,{festa:"carnevale"}], uova:["Uova appese",40,{festa:"pasqua"}], cuoricini:["Cuoricini",35,{festa:"sanvalentino"}]}},
  piedi:{titolo:"Accanto al vaso", voci:{zucca:["Zucca",45,{festa:"halloween"}], fantasma:["Fantasmino",40,{festa:"halloween"}], regalo:["Pacco regalo",40,{festa:"natale"}], cestino:["Cestino di uova",40,{festa:"pasqua"}], palloncino:["Palloncino",30]}},
  lucine:{titolo:"Lucine sul vaso", voci:{natale:["Lucine",50,{festa:"natale"}]}}
};
const PREM = (n, e) => [n, 0, {sez:"✨ Speciali", speciale:{.79:120, .99:150, 1.29:200}[e] || 150}];
Object.assign(ACCESSORI.cappello.voci, {cuoco:PREM("Cappello da cuoco", .99), mago:PREM("Cappello da mago", .99), pirata:PREM("Tricorno da pirata", .99), astronauta:PREM("Casco da astronauta", 1.29), cowboy:PREM("Cappello da cowboy", .99), aureola:PREM("Aureola", .79)});
Object.assign(ACCESSORI.occhiali.voci, {nerd:PREM("Occhiali da nerd", .79), aviatore:PREM("Occhiali da aviatore", .79), monocolo:PREM("Monocolo con catenella", .79), tre_d:PREM("Occhiali 3D", .79), stelle_o:PREM("Occhiali a stella", .79)});
Object.assign(ACCESSORI.viso.voci, {supereroe:PREM("Maschera da supereroe", .99)});
/* collezione pensata per gli stili Kawaii, Neon e Vintage (ma stanno bene ovunque) */
const STILI_SEZ = {sez:"🎨 Collezione stili"};
Object.assign(ACCESSORI.cappello.voci, {fiocco:["Fiocco kawaii", 90, STILI_SEZ], cuffie:["Cuffie al neon", 110, STILI_SEZ]});
Object.assign(ACCESSORI.occhiali.voci, {visiera:["Visiera cyber", 100, STILI_SEZ]});
Object.assign(ACCESSORI.piedi.voci, {cartellino:["Cartellino da erbario", 70, STILI_SEZ]});
Object.assign(ACCESSORI.pianta.voci, {farfalle:PREM("Farfalle", .99), lucciole:PREM("Lucciole", .99), petali:PREM("Petali di ciliegio", .99), brillantini:PREM("Brillantini", .99), bolle:PREM("Bolle di sapone", .79)});
const festaDi = (tipo, v) => { const x = ACCESSORI[tipo] && ACCESSORI[tipo].voci[v]; return x && x[2] && x[2].festa; };
/* un oggetto si vede se non è di una festa, se la festa è in corso, o se lo si sta provando */
const vedi = (a, tipo) => { const v = tipo === "lucine" ? (a.lucine ? "natale" : null) : a[tipo]; if (!v) return null; const f = festaDi(tipo, v); return !f || a._tutti || inFesta(f) ? v : null; };

/* ---- disegno degli oggetti: coordinate locali, occhi in (±25, 0), bocca a +22 ---- */
const INKO = "#2a1a10", TR = (extra = "") => `stroke="${INKO}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"${extra}`;
const cuoreD = (k = 1) => `M0 ${5 * k}C${-9 * k} ${-2 * k} ${-8 * k} ${-10 * k} 0 ${-5 * k}C${8 * k} ${-10 * k} ${9 * k} ${-2 * k} 0 ${5 * k}Z`;
const lampade = (punti, uno = 0) => punti.map(([x, y], i) => { const c = ["#ff4136","#ffd21f","#2ecc71","#3aa0ff","#ff6fd0"][(i + uno) % 5];
  return `<g class="lucina" style="animation-delay:${(i % 3) * .35}s"><circle cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="7" fill="${c}" opacity=".3"/><ellipse cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" rx="3" ry="4.2" fill="${c}" stroke="#1d1d1d" stroke-width=".8"/></g>`; }).join("");
const lungoQ = (p0, c, p1, n) => Array.from({length:n}, (_, i) => { const t = (i + .5) / n; return [(1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p1[1]]; });
const rnd = seme => () => (seme = (seme * 9301 + 49297) % 233280) / 233280;
const lampadine = (vaga, punti) => punti.map(([x, y], i) => `<g class="${vaga ? "lucciola" : "lucina"}" style="--d:${-i * .9}s;animation-delay:${vaga ? -i * .9 : (i % 3) * .35}s"><circle cx="${x}" cy="${y}" r="9" fill="#fff59a" opacity=".3"/><circle cx="${x}" cy="${y}" r="4" fill="#ffe65a" stroke="#a6891a" stroke-width="1.2"/><circle cx="${x - 1}" cy="${y - 1}" r="1.4" fill="#fff"/></g>`).join("");
const OGGETTI = {
  cappello:{
    cilindro:() => `<path d="M-28 -30V-78Q0 -84 28 -78V-30Z" fill="#3a3430" ${TR()}/><rect x="-28" y="-45" width="56" height="10" fill="#c8202f" stroke="${INKO}" stroke-width="1.6"/><ellipse cx="0" cy="-30" rx="46" ry="8" fill="#2b2724" ${TR()}/>`,
    corona:() => `<path d="M-34 -28L-40 -66L-20 -46L0 -74L20 -46L40 -66L34 -28Z" fill="#f2c230" ${TR()}/><circle cx="0" cy="-38" r="4" fill="#d63a3a" stroke="${INKO}" stroke-width="1.2"/><circle cx="-20" cy="-36" r="3.2" fill="#2f6fbf" stroke="${INKO}" stroke-width="1.2"/><circle cx="20" cy="-36" r="3.2" fill="#3aa05a" stroke="${INKO}" stroke-width="1.2"/><circle cx="-40" cy="-67" r="3.6" fill="#f2c230" ${TR()}/><circle cx="40" cy="-67" r="3.6" fill="#f2c230" ${TR()}/><circle cx="0" cy="-76" r="3.6" fill="#f2c230" ${TR()}/>`,
    festa:() => `<path d="M-24 -28L0 -94L24 -28Z" fill="#e9578f" ${TR()}/><path d="M-16 -50L16 -50L19 -40L-19 -40Z" fill="#ffd21f"/><circle cx="-6" cy="-66" r="3" fill="#fff"/><circle cx="6" cy="-60" r="3" fill="#3a86d1"/><circle cx="0" cy="-94" r="7" fill="#ffd21f" ${TR()}/>`,
    babbo:() => `<path d="M-38 -28Q-36 -82 14 -86Q50 -86 56 -50Q42 -62 32 -50Q42 -36 38 -28Z" fill="#d63a3a" ${TR()}/><rect x="-42" y="-36" width="84" height="12" rx="6" fill="#fff" ${TR()}/><circle cx="55" cy="-47" r="9" fill="#fff" ${TR()}/>`,
    strega:() => `<path d="M-26 -30Q-20 -66 -6 -86Q14 -104 34 -92Q12 -90 10 -70Q16 -50 26 -30Z" fill="#2a2038" ${TR()}/><rect x="-24" y="-44" width="50" height="9" fill="#8b3fb8" stroke="${INKO}" stroke-width="1.6"/><rect x="-5" y="-46" width="10" height="13" rx="2" fill="#f2c230" stroke="${INKO}" stroke-width="1.4"/><ellipse cx="0" cy="-29" rx="52" ry="9" fill="#2a2038" ${TR()}/>`,
    giullare:() => `<path d="M-32 -28L-64 -80L-8 -50Z" fill="#d63a3a" ${TR()}/><path d="M32 -28L64 -80L8 -50Z" fill="#2f6fbf" ${TR()}/><path d="M-32 -28L0 -68L32 -28Z" fill="#f2c230" ${TR()}/><circle cx="-64" cy="-82" r="5.5" fill="#f2c230" ${TR()}/><circle cx="64" cy="-82" r="5.5" fill="#f2c230" ${TR()}/><circle cx="0" cy="-70" r="5.5" fill="#d63a3a" ${TR()}/>`,
    coniglio:() => [-1, 1].map(k => `<g transform="rotate(${k * 12} ${k * 18} -34)"><ellipse cx="${k * 18}" cy="-66" rx="9.5" ry="31" fill="#f3e9e0" ${TR()}/><ellipse cx="${k * 18}" cy="-64" rx="4.6" ry="22" fill="#f2a7b5"/></g>`).join(""),
    cuoco:() => `<path d="M-26 -28V-44Q-46 -50 -38 -68Q-32 -84 -12 -76Q0 -94 14 -78Q36 -84 40 -64Q48 -48 26 -44V-28Z" fill="#fbfbf7" ${TR()}/><path d="M-26 -38H26M-8 -44V-68M8 -44V-70" fill="none" stroke="#d9d6cc" stroke-width="2"/>`,
    mago:() => `<ellipse cy="-28" rx="50" ry="9" fill="#2c2f7a" ${TR()}/><path d="M-27 -30Q-15 -72 8 -112Q6 -78 28 -32Z" fill="#3b3fa8" ${TR()}/><path d="M-26 -38Q0 -30 27 -40L28 -32Q0 -24 -27 -31Z" fill="#f2c230" stroke="${INKO}" stroke-width="1.4"/><polygon points="-4,-64 -1,-57 6,-57 0,-52 2,-45 -4,-49 -10,-45 -8,-52 -14,-57 -7,-57" fill="#ffd21f"/><polygon points="12,-84 13.6,-80 18,-80 14.5,-77 15.8,-73 12,-75.6 8.2,-73 9.5,-77 6,-80 10.4,-80" fill="#ffd21f"/>`,
    pirata:() => `<path d="M-56 -30Q-34 -70 0 -72Q34 -70 56 -30Q30 -42 0 -40Q-30 -42 -56 -30Z" fill="#26262c" ${TR()}/><path d="M-50 -34Q0 -48 50 -34" fill="none" stroke="#c8a02f" stroke-width="3"/><circle cy="-56" r="7.5" fill="#f3f3ee" stroke="${INKO}" stroke-width="1.4"/><circle cx="-2.8" cy="-57" r="1.7" fill="#26262c"/><circle cx="2.8" cy="-57" r="1.7" fill="#26262c"/><path d="M-9 -47L9 -41M9 -47L-9 -41" stroke="#f3f3ee" stroke-width="2.4" stroke-linecap="round"/>`,
    astronauta:() => `<path d="M-42 -28Q-50 -92 0 -94Q50 -92 42 -28Z" fill="#cfe9ff" fill-opacity=".5" ${TR()}/><path d="M-30 -60Q-28 -80 -10 -82" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><rect x="-47" y="-37" width="94" height="12" rx="6" fill="#e9e9ee" ${TR()}/><rect x="-6" y="-35" width="12" height="8" rx="2" fill="#d63a3a"/><path d="M30 -88V-104" stroke="${INKO}" stroke-width="2.4"/><circle cx="30" cy="-106" r="4" fill="#d63a3a" stroke="${INKO}" stroke-width="1.6"/>`,
    cowboy:() => `<path d="M-64 -34Q-44 -20 0 -24Q44 -20 64 -34Q62 -46 50 -42Q42 -54 38 -58L22 -80Q0 -88 -22 -80L-38 -58Q-42 -54 -50 -42Q-62 -46 -64 -34Z" fill="#a8692f" ${TR()}/><path d="M-37 -52Q0 -42 37 -52L36 -44Q0 -34 -36 -44Z" fill="#5a3515" stroke="${INKO}" stroke-width="1.4"/><path d="M-10 -80Q0 -70 10 -80" fill="none" stroke="#7a4a1f" stroke-width="2.4"/>`,
    fiocco:() => [-1, 1].map(k => `<path d="M0 -44C${k * -14} -64 ${k * -50} -72 ${k * -48} -46C${k * -50} -20 ${k * -14} -26 0 -44Z" fill="#ff8fc4" ${TR()}/><circle cx="${k * -30}" cy="-52" r="3.4" fill="#fff" opacity=".9"/><circle cx="${k * -38}" cy="-40" r="2.4" fill="#fff" opacity=".9"/><path d="M${k * -3} -40L${k * -18} -18L${k * -9} -21L${k * -5} -14Z" fill="#ff6fae" ${TR().replace("2.2", "1.8")}/>`).join("") + `<ellipse cx="0" cy="-44" rx="9" ry="8" fill="#ff6fae" ${TR()}/><path d="M-4 -48Q0 -51 4 -48" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    cuffie:() => `<path d="M-58 4Q-62 -50 0 -50Q62 -50 58 4" fill="none" stroke="#2a1f45" stroke-width="10" stroke-linecap="round"/><path d="M-58 4Q-62 -50 0 -50Q62 -50 58 4" fill="none" stroke="#ff3dd8" stroke-width="3.4" stroke-linecap="round"/>` + [-1, 1].map(k => `<rect x="${k < 0 ? -72 : 46}" y="-14" width="26" height="36" rx="11" fill="#2a1f45" ${TR()}/><rect x="${k < 0 ? -67 : 51}" y="-8" width="16" height="24" rx="6" fill="none" stroke="#3dffe0" stroke-width="3"/><circle cx="${k * 59}" cy="4" r="3" fill="#3dffe0"/>`).join(""),
    aureola:() => `<ellipse cy="-52" rx="32" ry="9" fill="none" stroke="${INKO}" stroke-width="10"/><ellipse cy="-52" rx="32" ry="9" fill="none" stroke="#ffd84a" stroke-width="6"/><path d="M-20 -57Q-4 -62 12 -58" fill="none" stroke="#fff6b8" stroke-width="2" stroke-linecap="round"/>`
  },
  viso:{
    baffi:() => `<path d="M0 14Q-8 8 -20 12Q-30 16 -35 9Q-32 25 -14 23Q-4 21 0 17Q4 21 14 23Q32 25 35 9Q30 16 20 12Q8 8 0 14Z" fill="#3a2418" ${TR()}/>`,
    naso:() => `<circle cx="0" cy="11" r="9.5" fill="#e63946" ${TR()}/><circle cx="-3" cy="8" r="2.6" fill="#fff" opacity=".85"/>`,
    maschera:() => `<path fill-rule="evenodd" d="M-46 -10Q-28 -24 -8 -12Q0 -8 8 -12Q28 -24 46 -10Q42 16 22 17Q8 17 0 7Q-8 17 -22 17Q-42 16 -46 -10ZM-36 0a11 9 0 1 0 22 0a11 9 0 1 0 -22 0ZM14 0a11 9 0 1 0 22 0a11 9 0 1 0 -22 0Z" fill="#7b3fa0" stroke="#f2c230" stroke-width="2.6" stroke-linejoin="round"/><circle cx="0" cy="-3" r="2.6" fill="#f2c230"/><path d="M-40 -14L-46 -22M40 -14L46 -22" stroke="#f2c230" stroke-width="2.4" stroke-linecap="round"/>`,
    dentini:() => `<path d="M-10 21L-3.5 21L-6.8 33Z M3.5 21L10 21L6.8 33Z" fill="#fff" stroke="${INKO}" stroke-width="1.4" stroke-linejoin="round"/>`,
    supereroe:() => `<path fill-rule="evenodd" d="M-48 -12Q-28 -28 0 -13Q28 -28 48 -12Q46 16 24 18Q10 18 0 7Q-10 18 -24 18Q-46 16 -48 -12ZM-39 0a14 10 0 1 0 28 0a14 10 0 1 0 -28 0ZM11 0a14 10 0 1 0 28 0a14 10 0 1 0 -28 0Z" fill="#d63a3a" ${TR()}/>`
  },
  occhiali:{    /* stesse coordinate del viso: occhi in (±25, 0) */
    visiera:() => `<path d="M-56 -12Q0 -26 56 -12L52 14Q0 24 -52 14Z" fill="none" stroke="#ff3dd8" stroke-width="9" opacity=".25" stroke-linejoin="round"/><path d="M-56 -12Q0 -26 56 -12L52 14Q0 24 -52 14Z" fill="rgba(20,230,255,.45)" stroke="#ff3dd8" stroke-width="3.2" stroke-linejoin="round"/><path d="M-46 -4Q0 -14 46 -4M-46 4Q0 -6 46 4M-46 12Q0 2 46 12" stroke="#e9fbff" stroke-width="1" opacity=".45" fill="none"/><path d="M-40 -9Q-20 -15 -4 -14" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".9"/>`,
    nerd:() => [-1, 1].map(k => `<rect x="${k < 0 ? -44 : 8}" y="-15" width="36" height="30" rx="7" fill="rgba(190,225,255,.28)" stroke="#1d1d1d" stroke-width="4.4"/>`).join("") + `<path d="M-8 -4H8" stroke="#1d1d1d" stroke-width="4.4"/><rect x="-6" y="-8" width="12" height="9" fill="#f6f2e8" stroke="${INKO}" stroke-width="1.2"/>`,
    aviatore:() => [-1, 1].map(k => `<path d="M${k * 26 - 18} -14Q${k * 26} -20 ${k * 26 + 18} -14Q${k * 26 + 16} 14 ${k * 26} 20Q${k * 26 - 16} 14 ${k * 26 - 18} -14Z" fill="rgba(40,70,50,.62)" stroke="#c8a02f" stroke-width="3.4" stroke-linejoin="round"/><path d="M${k * 26 - 9} -9Q${k * 26 - 3} -12 ${k * 26 + 3} -9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`).join("") + `<path d="M-9 -9Q0 -14 9 -9" fill="none" stroke="#c8a02f" stroke-width="3.2"/>`,
    monocolo:() => `<circle cx="26" cy="0" r="17" fill="rgba(255,255,255,.22)" stroke="#c8a02f" stroke-width="3.6"/><path d="M13 -8Q18 -13 26 -13" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/><path d="M42 8Q56 26 46 56" fill="none" stroke="#c8a02f" stroke-width="1.8" stroke-dasharray="3 2.4"/>`,
    tre_d:() => `<rect x="-46" y="-15" width="40" height="30" rx="3" fill="rgba(231,70,70,.55)" stroke="#f6f2e8" stroke-width="5"/><rect x="6" y="-15" width="40" height="30" rx="3" fill="rgba(60,200,230,.55)" stroke="#f6f2e8" stroke-width="5"/><path d="M-46 -15H46M-46 15H46" stroke="${INKO}" stroke-width="1.2" opacity=".5"/><path d="M-6 -3H6" stroke="#f6f2e8" stroke-width="5"/>`,
    stelle_o:() => [-1, 1].map(k => `<polygon transform="translate(${k * 26} 0)" points="0,-24 6,-8 24,-8 10,3 15,21 0,10 -15,21 -10,3 -24,-8 -6,-8" fill="#ffd21f" fill-opacity=".92" ${TR()}/><circle cx="${k * 26}" cy="0" r="7.5" fill="rgba(190,225,255,.5)"/>`).join("")
  },
  collo:{    /* coordinate: (0,0) = centro, sotto il viso */
    cravatta:() => `<path d="M-7 -4L7 -4L10 7L-10 7Z" fill="#b3263a" ${TR()}/><path d="M-10 7L10 7L15 40L0 49L-15 40Z" fill="#b3263a" ${TR()}/><path d="M-12 22L12 22M-14 32L14 32" stroke="#f6f2e8" stroke-width="3"/>`,
    sciarpa:() => `<g transform="translate(0 -6)"><path d="M-46 -5Q0 13 46 -5L46 12Q0 30 -46 12Z" fill="#d63a3a" ${TR()}/><path d="M17 15L38 15L40 32L19 32Z" fill="#d63a3a" ${TR()}/><path d="M-30 4L-30 20M-10 9L-10 25M10 9L10 25M30 4L30 20M18 24L39 24" stroke="#f6f2e8" stroke-width="3.2"/><path d="M19 32L40 32M23 32V37M29.5 32V37M36 32V37" stroke="#d63a3a" stroke-width="2.6"/></g>`,
    collana:() => Array.from({length:7}, (_, i) => { const x = -42 + i * 14, y = -2 + x * x / 120, c = ["#e8789f","#ffd21f","#f28c28","#fff","#e8789f","#ffd21f","#f28c28"][i];
      return `<g transform="translate(${x} ${y.toFixed(1)})"><circle r="7" fill="${c}" ${TR().replace("2.2", "1.4")}/><circle r="2.4" fill="${c === "#ffd21f" ? "#d63a3a" : "#ffd21f"}"/></g>`; }).join("")
  },
  pianta:{    /* coordinate locali del viso */
    lucine:() => `<path d="M-92 -78Q0 -12 92 -78M-92 -78Q-112 -20 -86 44M92 -78Q112 -20 86 44" fill="none" stroke="#173d24" stroke-width="1.8"/>` + lampade(lungoQ([-92, -78], [0, -12], [92, -78], 9)) + lampade(lungoQ([-92, -78], [-112, -20], [-86, 44], 5), 2) + lampade(lungoQ([92, -78], [112, -20], [86, 44], 5), 4),
    palline:() => [[-72,-58,"#d63a3a"],[66,-68,"#2f6fbf"],[-92,-8,"#f2c230"],[90,-14,"#3aa05a"],[-62,46,"#9b3fb8"],[72,50,"#d63a3a"]].map(([x, y, c], i) => `<g transform="translate(${x} ${y})"><g class="dondola" style="--d:${-i * .45}s"><path d="M0 -17V-10" stroke="#f2c230" stroke-width="1.6"/><rect x="-3.4" y="-11" width="6.8" height="4" fill="#f2c230" stroke="${INKO}" stroke-width="1"/><circle r="9" fill="${c}" ${TR().replace("2.2", "1.6")}/><path d="M-5 -2Q-4 -6 0 -6" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/></g></g>`).join(""),
    ragnatela:() => [-1, 1].map(k => { const ang = j => (j * 22.5) * Math.PI / 180, R = 74, P = (r, j) => `${(k * r * Math.cos(ang(j))).toFixed(1)} ${(r * Math.sin(ang(j))).toFixed(1)}`;
      let d = ""; for (let j = 0; j <= 4; j++) d += `M0 0L${P(R, j)}`;
      for (const r of [20, 38, 56, R]) for (let j = 0; j < 4; j++) d += `M${P(r, j)}Q${(k * r * .86 * Math.cos(ang(j + .5))).toFixed(1)} ${(r * .86 * Math.sin(ang(j + .5))).toFixed(1)} ${P(r, j + 1)}`;
      return `<g transform="translate(${k * 108} -128)"><path d="${d}" fill="none" stroke="#8d8d9c" stroke-width="1.5" stroke-linecap="round"/><g transform="translate(${k * 40} 48)"><path d="M0 -30V0" stroke="#8d8d9c" stroke-width="1.2"/><circle r="5.5" fill="#1d1a22"/><path d="M-4 -3L-11 -8M-4 0L-12 2M-4 3L-10 9M4 -3L11 -8M4 0L12 2M4 3L10 9" stroke="#1d1a22" stroke-width="1.4" stroke-linecap="round"/></g></g>`; }).join(""),
    coriandoli:() => { const r = rnd(7), col = ["#d95a96","#3a86d1","#f2b705","#3aa05a","#8b4fc2","#f26b21"]; let o = "";
      for (let i = 0; i < 30; i++){ const x = -120 + r() * 240, y = -125 + r() * 185, c = col[i % 6];
        o += `<g class="cade" style="--d:${(-r() * 6).toFixed(2)}s">` + (i % 3 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="7" height="3.4" rx="1" fill="${c}" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="${c}"/>`) + `</g>`; }
      return o + `<path d="M-104 -124q22 16 2 34t0 36t-6 30" fill="none" stroke="#d95a96" stroke-width="3.4" stroke-linecap="round"/><path d="M106 -124q-22 16 -2 34t0 36t6 30" fill="none" stroke="#3a86d1" stroke-width="3.4" stroke-linecap="round"/>`; },
    uova:() => [[-72,-52,"#f4a6c0"],[66,-66,"#a8d8ea"],[6,-96,"#ffe08a"]].map(([x, y, c], i) => `<g transform="translate(${x} ${y})"><g class="dondola" style="--d:${-i * .6}s"><path d="M0 -40V-12" stroke="#8a6a3a" stroke-width="1.4"/><ellipse cy="0" rx="9" ry="12" fill="${c}" ${TR().replace("2.2", "1.6")}/><path d="M-8.6 -2Q0 4 8.6 -2" stroke="#fff" stroke-width="2.6" fill="none"/><circle cx="-3" cy="-7" r="1.6" fill="#fff"/></g></g>`).join(""),
    cuoricini:() => [[-76,-62,1.5,"#e0435b"],[70,-72,1.2,"#f27a9a"],[-94,-6,1.1,"#f27a9a"],[92,-16,1.6,"#e0435b"],[-66,46,1.4,"#d6264a"],[76,48,1.1,"#f27a9a"],[2,-100,1.2,"#e0435b"]].map(([x, y, k, c], i) => `<g transform="translate(${x} ${y})"><g class="batte" style="--d:${-i * .3}s"><path d="${cuoreD(k * 1.3)}" fill="${c}" ${TR().replace("2.2", "1.4")}/></g></g>`).join(""),
    farfalle:() => [[-84,-70,1,"#f28c28","#fff2c4"],[78,-92,.8,"#3aa0ff","#d6f0ff"],[-98,20,.7,"#e8789f","#ffe0ec"],[92,18,.9,"#9b5fd0","#efe0ff"]].map(([x, y, k, a, b], i) => `<g transform="translate(${x} ${y}) scale(${k * 1.6})"><g class="vola" style="--d:${-i * 1.7}s;--dx:${i % 2 ? -14 : 14}px"><g class="ala sx" style="--d:${-i * .13}s"><path d="M0 0Q-18 -22 -26 -8Q-26 8 0 4Z" fill="${a}" ${TR().replace("2.2","1.6")}/><path d="M0 4Q-14 6 -16 18Q-4 20 0 6Z" fill="${b}" ${TR().replace("2.2","1.4")}/></g><g class="ala dx" style="--d:${-i * .13}s"><path d="M0 0Q18 -22 26 -8Q26 8 0 4Z" fill="${a}" ${TR().replace("2.2","1.6")}/><path d="M0 4Q14 6 16 18Q4 20 0 6Z" fill="${b}" ${TR().replace("2.2","1.4")}/></g><path d="M0 -6V10M0 -6Q-3 -14 -7 -15M0 -6Q3 -14 7 -15" fill="none" stroke="${INKO}" stroke-width="1.6" stroke-linecap="round"/></g></g>`).join(""),
    lucciole:() => lampadine(true, [[-88,-80],[84,-96],[-102,-12],[100,-30],[-72,52],[78,46],[8,-120],[-40,-108]]),
    petali:() => { const r = rnd(11); let o = ""; for (let i = 0; i < 16; i++){ const x = -118 + r() * 236, y = -130 + r() * 190, a = (r() * 180).toFixed(0), c = i % 3 ? "#f9c6d6" : "#ffe3ec"; o += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="cade" style="--d:${(-r() * 6).toFixed(2)}s"><path transform="rotate(${a}) scale(1.4)" d="M0 -6Q5 -4 4 2Q0 7 -4 2Q-5 -4 0 -6ZM0 -6L0 -3" fill="${c}" stroke="#c97d96" stroke-width="1"/></g></g>`; } return o + [[-96,-84],[94,-70]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0,1,2,3,4].map(k => `<ellipse cx="0" cy="-9" rx="5.6" ry="8" fill="#fbd5e2" stroke="#c97d96" stroke-width="1.2" transform="rotate(${k * 72})"/>`).join("")}<circle r="3.2" fill="#f2c230"/></g>`).join(""); },
    brillantini:() => [[-92,-84,1.2],[96,-80,1],[-104,2,.9],[102,-4,1.3],[-70,56,1],[74,54,.8],[0,-124,1.1],[-44,-112,.7],[48,-110,.8]].map(([x, y, k], i) => `<g transform="translate(${x} ${y}) scale(${k * 1.3})"><g class="scintilla" style="--d:${-i * .37}s"><path d="M0 -12Q2 -2 12 0Q2 2 0 12Q-2 2 -12 0Q-2 -2 0 -12Z" fill="${i % 2 ? "#fff6b8" : "#ffd84a"}" stroke="#c8a02f" stroke-width="1.2" stroke-linejoin="round"/></g></g>`).join(""),
    bolle:() => [[-88,-70,15],[92,-84,11],[-100,10,9],[98,-4,17],[-66,56,12],[72,52,8],[4,-118,10]].map(([x, y, r], i) => `<g transform="translate(${x} ${y})"><g class="bolla" style="--d:${-i * .8}s"><circle r="${r}" fill="rgba(190,230,255,.28)" stroke="#5aa9d8" stroke-width="1.8"/><path d="M${-r * .55} ${-r * .25}Q${-r * .4} ${-r * .6} ${r * .05} ${-r * .62}" fill="none" stroke="#fff" stroke-width="${Math.max(1.6, r * .14)}" stroke-linecap="round"/><circle cx="${r * .4}" cy="${r * .4}" r="${Math.max(1, r * .12)}" fill="#fff" opacity=".8"/></g></g>`).join("")
  },
  piedi:{     /* coordinate: (0,0) = appoggio a terra, in basso a destra */
    cartellino:g => { const p = PIANTE.find(x => x.id === (g && g.id)), nome = ((p && p.latino) || "Planta curiosa").split(/[,(]/)[0].trim().replace(/[&<>"]/g, ""), dim = Math.min(10.5, 132 / Math.max(nome.length, 8));
      return `<g transform="translate(-14 0) scale(1.3)"><path d="M-2 0V-56" stroke="#7a5532" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-6 0 -66)"><rect x="-44" y="-82" width="88" height="30" rx="3" fill="#f3e7c9" stroke="#6b4a2b" stroke-width="2"/><rect x="-40" y="-78" width="80" height="22" fill="none" stroke="#b89a6a" stroke-width="1"/><text x="0" y="${(-67 + dim * .35).toFixed(1)}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="${dim.toFixed(1)}" fill="#3b2a1a">${nome}</text></g></g>`; },
    zucca:() => `<ellipse cy="-18" rx="25" ry="19" fill="#f28c28" ${TR()}/><path d="M-9 -36Q-14 -18 -9 0M9 -36Q14 -18 9 0" fill="none" stroke="#c4620f" stroke-width="2"/><rect x="-3" y="-44" width="6" height="9" rx="2" fill="#3f7a2e" ${TR()}/><path d="M-13 -25L-6 -25L-9.5 -31Z M6 -25L13 -25L9.5 -31Z M-12 -13L-6 -10L0 -13L6 -10L12 -13L10 -7L0 -9L-10 -7Z" fill="#3a1a05"/>`,
    fantasma:() => `<path d="M-17 0V-26Q-17 -48 0 -48Q17 -48 17 -26V0L11 -6L5 0L0 -6L-5 0L-11 -6Z" fill="#f4f4f8" ${TR()}/><ellipse cx="-6" cy="-31" rx="2.6" ry="4" fill="#1d1a22"/><ellipse cx="6" cy="-31" rx="2.6" ry="4" fill="#1d1a22"/><ellipse cy="-21" rx="3" ry="3.6" fill="#1d1a22"/>`,
    regalo:() => `<rect x="-19" y="-32" width="38" height="32" fill="#d63a3a" ${TR()}/><rect x="-4.5" y="-32" width="9" height="32" fill="#f2c230" stroke="${INKO}" stroke-width="1.6"/><rect x="-21" y="-38" width="42" height="9" fill="#e24a4a" ${TR()}/><path d="M0 -38Q-14 -54 -14 -42Q-12 -36 0 -38Q12 -36 14 -42Q14 -54 0 -38Z" fill="#f2c230" ${TR().replace("2.2", "1.8")}/>`,
    cestino:() => `<path d="M-24 -22L24 -22L18 0L-18 0Z" fill="#c8944a" ${TR()}/><path d="M-21 -14H21M-19 -7H19M-8 -22L-10 0M6 -22L8 0" stroke="#8a5f24" stroke-width="1.6" fill="none"/><ellipse cx="-12" cy="-26" rx="7" ry="9" fill="#f4a6c0" ${TR().replace("2.2", "1.6")}/><ellipse cx="2" cy="-30" rx="7" ry="9" fill="#a8d8ea" ${TR().replace("2.2", "1.6")}/><ellipse cx="14" cy="-25" rx="7" ry="9" fill="#ffe08a" ${TR().replace("2.2", "1.6")}/>`,
    palloncino:() => `<path d="M0 -40Q-8 -26 2 -14T-2 0" fill="none" stroke="#6b5a4a" stroke-width="1.4"/><ellipse cx="0" cy="-62" rx="17" ry="21" fill="#e0435b" ${TR()}/><path d="M-3 -41L3 -41L0 -37Z" fill="#e0435b" ${TR().replace("2.2", "1.4")}/><path d="M-9 -72Q-8 -80 -2 -80" stroke="#fff" stroke-width="3" fill="none" opacity=".75" stroke-linecap="round"/>`
  }
};
/* un oggetto nella posizione giusta: sul viso, sotto il viso o per terra */
const ANIM_IMMAGINI = '.vola,.ala,.scintilla,.bolla,.dondola,.batte,.cade,.lucciola{transform-box:fill-box;transform-origin:center}.vola{animation:vola 5.5s ease-in-out var(--d,0s) infinite}.ala{animation:batti .28s ease-in-out var(--d,0s) infinite alternate}.ala.sx{transform-origin:right center}.ala.dx{transform-origin:left center}.scintilla{animation:scintilla 1.6s ease-in-out var(--d,0s) infinite}.bolla{animation:bolla 4.5s ease-in-out var(--d,0s) infinite}.dondola{transform-origin:50% 0;animation:dondola 2.4s ease-in-out var(--d,0s) infinite alternate}.batte{animation:batte 1.1s ease-in-out var(--d,0s) infinite}.cade{animation:cade 6s linear var(--d,0s) infinite}.lucciola{animation:lucciola 4s ease-in-out var(--d,0s) infinite}@keyframes vola{0%,100%{translate:0 0;rotate:-6deg}25%{translate:var(--dx) -10px;rotate:6deg}50%{translate:0 -18px;rotate:-4deg}75%{translate:calc(var(--dx) * -1) -8px;rotate:5deg}}@keyframes batti{from{scale:1 1}to{scale:.35 1}}@keyframes scintilla{0%,100%{scale:.45;rotate:0deg;opacity:.55}50%{scale:1.15;rotate:45deg;opacity:1}}@keyframes bolla{0%{translate:0 10px;opacity:0;scale:.7}15%{opacity:1}70%{opacity:1}100%{translate:8px -34px;opacity:0;scale:1.05}}@keyframes dondola{from{rotate:-9deg}to{rotate:9deg}}@keyframes batte{0%,100%{scale:1}15%{scale:1.22}30%{scale:.96}45%{scale:1.12}}@keyframes cade{0%{translate:-6px -30px;rotate:0deg;opacity:0}10%{opacity:1}50%{translate:8px 10px;rotate:160deg}90%{opacity:1}100%{translate:-4px 46px;rotate:320deg;opacity:0}}@keyframes lucciola{0%,100%{translate:0 0;opacity:.35}25%{translate:7px -9px;opacity:1}50%{translate:-5px -14px;opacity:.5}75%{translate:-9px -3px;opacity:1}}.pix-vola{animation:pixvola 1.2s steps(2,jump-none) infinite alternate}.pix-brilla{animation:pixbrilla .9s steps(3,jump-none) infinite alternate}.pix-cade{animation:pixcade 3s steps(6) infinite}.pix-sale{animation:pixsale 2.4s steps(4) infinite}.pix-batte{animation:pixbatte .8s steps(2,jump-none) infinite alternate}@keyframes pixvola{from{translate:0 0}to{translate:0 -6px}}@keyframes pixbrilla{from{opacity:.35}to{opacity:1}}@keyframes pixcade{from{translate:0 -6px}to{translate:0 12px}}@keyframes pixsale{from{translate:0 6px;opacity:.5}to{translate:0 -12px;opacity:1}}@keyframes pixbatte{from{scale:1}to{scale:1.03}}';
const SCALA_CAPPELLO = 1.25;
/* quanto sale ogni cappello sopra il punto d'appoggio (coordinate locali, bordo a -28) */
const ALTEZZA_CAPPELLO = {fiocco:74, cuffie:90, cilindro:86, corona:76, festa:103, babbo:88, strega:106, giullare:90, coniglio:100, cuoco:96, mago:114, pirata:74, astronauta:96, cowboy:90, aureola:63}; /* i cappelli stanno sulla cima della chioma */
function oggettoSvg(tipo, v, g){
  const f0 = OGGETTI[tipo] && OGGETTI[tipo][v]; if (!f0) return ""; const f = () => f0(g);
  if (tipo === "piedi") return `<g transform="translate(274 ${g.t0})">${f()}</g>`;
  if (tipo === "collo") return `<g transform="translate(${g.cx} ${g.py})">${f()}</g>`;
  if (tipo === "cappello" && v === "cuffie")      /* le cuffie stanno sulla faccia del vaso, non sulla chioma */
    return `<g transform="translate(${g.cx} ${g.ey}) rotate(${g.ang.toFixed(1)})">${f()}</g>`;
  if (tipo === "cappello"){
    /* il cappello è grande, ma non deve uscire dalla teca: sulle piante alte si rimpicciolisce un po' e poi si abbassa tra le foglie */
    const alto = (ALTEZZA_CAPPELLO[v] || 90) - 28, cima = 10;
    const sc = Math.min(SCALA_CAPPELLO, Math.max(.95, (g.hy - cima) / alto));
    const giu = Math.max(0, cima - (g.hy - alto * sc));
    return `<g transform="translate(${g.hx} ${(g.hy + 28 * sc + giu).toFixed(1)}) rotate(-5) scale(${sc.toFixed(3)})">${f()}</g>`;
  }
  if (tipo === "pianta"){
    /* gli effetti stanno sulla chioma, non intorno al vaso: centrati fra la cima e il bordo del vaso, in scala con la pianta */
    const cima = g.hy, bordo = (DISEGNI[g.id] && DISEGNI[g.id].t) || 210, sc = Math.max(.6, Math.min(1.1, (bordo - cima + 60) / 200));
    return `<g transform="translate(${g.cx} ${((cima + bordo) / 2 + 35 * sc).toFixed(1)}) scale(${sc.toFixed(2)})">${f()}</g>`;
  }
  return `<g transform="translate(${g.cx} ${g.ey}) rotate(${g.ang.toFixed(1)})">${f()}</g>`;
}
function geometria(id){
  const [x1, y1, x2, y2, , , , py, hx, hy] = GEO[id];
  return {id, cx:(x1 + x2) / 2, ey:(y1 + y2) / 2, py, ang:Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, t0:314, hx, hy};
}
function addobbiBase(id, a){
  const [x1, y1, x2, y2, l1, l2, ly, py] = GEO[id], s = x2 - x1, r = s * .37, cx = (x1 + x2) / 2;
  const n = v => Math.round(v * 10) / 10;
  let out = "";
  if (a.lucine && (a._tutti || natale())){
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
function addobbi(id, a){
  const g = geometria(id);
  let sotto = "", sopra = "";
  for (const tipo of ["pianta", "piedi", "collo", "viso", "occhiali", "cappello"]){
    const v = vedi(a, tipo); if (!v) continue;
    const s = oggettoSvg(tipo, v, g);
    if (tipo === "pianta" || tipo === "piedi") sotto += s; else sopra += s;
  }
  return sotto + addobbiBase(id, a) + sopra;
}
/* applica stile, stato e accessori a un disegno già in pagina; lavora solo se qualcosa è cambiato */
function decora(el, id, prova){
  if (!el) return;
  const a = prova || PROG.acc[id] || {};
  const segno = id + "," + chiaveFigura(id, a);
  if (el.dataset.segno === segno) return;
  el.dataset.segno = segno;
  const umore = umoreDi(id), t = strati(id, umore, a.vaso);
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
