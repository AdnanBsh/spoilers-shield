const PRESETS = {
  core: "marvel, doomsday, avengers doomsday, avengers: doomsday, avengers 5, doomsday spoiler, doomsday spoilers, doomsday leak, doomsday leaks, doomsday ending, doomsday ending explained, doomsday post credit, doomsday post-credit, doomsday mid-credit, doomsday credits scene, doomsday plot, doomsday twist, doomsday death, doomsday cameo, doomsday cameos, doomsday review, doomsday reaction, doomsday reactions, doomsday explained, doomsday breakdown, doomsday theory, doomsday theories, doomsday no spoilers, doomsday scene, doomsday leaked, doomsday full movie, doomsday recap, doomsday easter eggs, avengers doomsday ending, secret wars spoiler, secret wars leak, #avengersdoomsday, #doomsday, #doomsdayspoilers, #doomsdayleaks, #doomsdayending, #doomsdaycameo, #marvelspoilers, #mcuspoilers, marvel spoilers, mcu spoilers, doctor doom, doctor doom reveal, doom reveal, victor von doom, rdj doom, robert downey jr doom, infinity vision",
  characters: "fantastic four, reed richards, sue storm, invisible woman, johnny storm, human torch, ben grimm, thunderbolts, yelena, red guardian, us agent, wakanda, namor, shuri, black panther, x-men, professor x, magneto, cyclops, wolverine, beast, mystique, nightcrawler, gambit, sam wilson, captain america, winter soldier, bucky, steve rogers, tony stark, iron man, scarlet witch, wanda, doctor strange, spider-man, kang, multiverse, incursion, incursions, battleworld, latveria, doombots, doombot, secret wars, russo brothers, avengers assemble",
  actors: "robert downey jr, chris hemsworth, chris evans, anthony mackie, sebastian stan, letitia wright, pedro pascal, vanessa kirby, joseph quinn, ebon moss-bachrach, patrick stewart, ian mckellen, alan cumming, kelsey grammer, james marsden, rebecca romijn, tom hiddleston, paul rudd, florence pugh, david harbour, hannah john-kamen, simu liu, lewis pullman"
};

const $ = (id) => document.getElementById(id);
let state = { enabled: true, mode: 'blur', keywords: [] };

function save() { chrome.storage.sync.set(state); render(); }
function parse(t) { return t.split(/[,\n]/).map((s) => s.trim()).filter(Boolean); }

function addMany(list) {
  const have = new Set(state.keywords.map((k) => k.toLowerCase()));
  list.forEach((w) => {
    if (!have.has(w.toLowerCase())) { state.keywords.push(w); have.add(w.toLowerCase()); }
  });
  save();
}

function render() {
  $('enabled').checked = state.enabled;
  $('hide').checked = state.mode === 'hide';
  $('chips').innerHTML = '';
  state.keywords.forEach((k, i) => {
    const c = document.createElement('span');
    c.className = 'chip';
    c.textContent = k;
    const x = document.createElement('button');
    x.textContent = '×';
    x.onclick = () => { state.keywords.splice(i, 1); save(); };
    c.appendChild(x);
    $('chips').appendChild(c);
  });
}

$('add').onclick = () => { addMany(parse($('kw').value)); $('kw').value = ''; };
$('kw').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('add').click(); });
$('presetCore').onclick = () => addMany(parse(PRESETS.core));
$('presetMore').onclick = () => addMany(parse(PRESETS.characters + ',' + PRESETS.actors));
$('clear').onclick = () => { state.keywords = []; save(); };
$('enabled').onchange = () => { state.enabled = $('enabled').checked; save(); };
$('hide').onchange = () => { state.mode = $('hide').checked ? 'hide' : 'blur'; save(); };

chrome.storage.sync.get({ enabled: true, mode: 'blur', keywords: [] }, (s) => { state = s; render(); });
