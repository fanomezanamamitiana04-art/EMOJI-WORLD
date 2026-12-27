const data = [
/* FITIAVANA */
{e:"❤️",n:"Fitiavana",d:"Maneho fitiavana",c:"Fitiavana"},
{e:"😍🥰",n:"Tena tia",d:"Adaladala aminao ny foko",c:"Fitiavana"},
{e:"😘💋",n:"Oroka mamy",d:"Te hanoroka anao aho",c:"Fitiavana"},
{e:"😘🙈🥹",n:"Oroka menatra",d:"Te hanoroka anao aho nefa menatra",c:"Fitiavana"},
{e:"🥰💕",n:"Fitiavana malefaka",d:"Fitiavana feno halemem-panahy",c:"Fitiavana"},
{e:"💗♾️",n:"Fitiavana tsy manam-petra",d:"Tsy misy fetra ny fitiavako anao",c:"Fitiavana"},
{e:"❤️♾️🥰",n:"Fitiavana mandrakizay",d:"Ho tia anao mandrakizay aho",c:"Fitiavana"},
{e:"💞",n:"Fo mifankatia",d:"Fitiavana ifampizarana",c:"Fitiavana"},
{e:"💓",n:"Fo mitempo",d:"Mitempo ho anao ny foko",c:"Fitiavana"},
{e:"💘",n:"Fitia tampoka",d:"Voasariky ny fonao aho",c:"Fitiavana"},
{e:"💝",n:"Fanomezam-pitiavana",d:"Ianao no fanomezana sarobidy amiko",c:"Fitiavana"},
{e:"💋",n:"Oroka",d:"Oroka kely ho anao",c:"Fitiavana"},
{e:"💏",n:"Oroka mpifankatia",d:"Fotoana mamy iarahana",c:"Fitiavana"},
{e:"🫶❤️",n:"Tiako ianao",d:"Avy ao am-poko ny fitiavako",c:"Fitiavana"},
{e:"🌹❤️",n:"Voninkazo fitiavana",d:"Fitiavana maharitra",c:"Fitiavana"},
{e:"❤️‍🔥",n:"Fitiavana mirehitra",d:"Fitiavana lalina sy mafana",c:"Fitiavana"},
{e:"🥹❤️",n:"Fitiavana mampihetsi-po",d:"Sarobidy amiko ianao",c:"Fitiavana"},
{e:"💍❤️",n:"Fanoloran-tena",d:"Fitiavana sy fahatokiana",c:"Fitiavana"},
{e:"🧸💕",n:"Fitiavana mahafatifaty",d:"Halemem-panahy sy fitia",c:"Fitiavana"},
{e:"👑❤️",n:"Mpanjakako",d:"Ianao no tokana amiko",c:"Fitiavana"},

/* HAFALIANA */
{e:"😊",n:"Tsiky",d:"Faly sy sambatra aho",c:"Hafaliana"},
{e:"😄✨",n:"Fifaliana lehibe",d:"Tena faly aho",c:"Hafaliana"},
{e:"😍",n:"Fiderana",d:"Mahafinaritra ahy ianao",c:"Hafaliana"},
{e:"😂🤣",n:"Hehy tsy tana",d:"Mihomehy miaraka",c:"Hafaliana"},
{e:"🥳🎉",n:"Fety",d:"Fankalazana sy hafaliana",c:"Hafaliana"},
{e:"🤩🌟",n:"Gaga sy talanjona",d:"Mahatalanjona ianao",c:"Hafaliana"},
{e:"☀️🥰",n:"Masoandron'ny fiainako",d:"Manazava ny fiainako ianao",c:"Hafaliana"},
{e:"🌈💖",n:"Fahasambarana",d:"Mahafinaritra ny fiainana",c:"Hafaliana"},
{e:"😁💕",n:"Tsiky mamy",d:"Tsiky feno fitiavana",c:"Hafaliana"},
{e:"💃🕺🎶",n:"Dihy sy hira",d:"Andao hiara-handihy",c:"Hafaliana"},
{e:"🥰🌸",n:"Hafaliana mamy",d:"Fahasambarana malefaka",c:"Hafaliana"},

/* ALAHELO SY MANINA */
{e:"🥺",n:"Manina",d:"Manina anao aho",c:"Alahelo"},
{e:"🥺💔",n:"Fo malahelo",d:"Malahelo ny foko rehefa tsy eo ianao",c:"Alahelo"},
{e:"😭",n:"Mitomany",d:"Tena malahelo aho",c:"Alahelo"},
{e:"😢💔",n:"Fo torotoro",d:"Marary ny foko",c:"Alahelo"},
{e:"🥹😢",n:"Mampihetsi-po",d:"Feno ranomaso ny masoko",c:"Alahelo"},
{e:"😔",n:"Ory",d:"Misy zavatra mampalahelo ahy",c:"Alahelo"},
{e:"😞💭",n:"Diso fanantenana",d:"Tsy araka ny nantenaiko",c:"Alahelo"},
{e:"💔🥀",n:"Fitiavana maratra",d:"Mijaly ny foko",c:"Alahelo"},
{e:"😿",n:"Alahelo mangina",d:"Malahelo aho rehefa tsy eo ianao",c:"Alahelo"},
{e:"🥺🫂",n:"Mila fampiononana",d:"Mila famihinana avy aminao aho",c:"Alahelo"},
{e:"😩💭",n:"Mieritreritra anao",d:"Ao an-tsaiko foana ianao",c:"Alahelo"},
{e:"🌧️😢",n:"Andro mampalahelo",d:"Andro sarotra amiko androany",c:"Alahelo"},
{e:"😪💔",n:"Reraka ara-po",d:"Reraka ny foko",c:"Alahelo"},
{e:"🫥",n:"Mahatsiaro ho irery",d:"Mahatsiaro ho manirery aho",c:"Alahelo"},

/* HAFATRA MAMY */
{e:"💌💕",n:"Hafatra mamy",d:"Hafatra feno fitiavana",c:"Hafatra mamy"},
{e:"💑❤️",n:"Fahatokiana",d:"Hiaraka mandrakariva isika",c:"Hafatra mamy"},
{e:"🫂❤️",n:"Famihinana lehibe",d:"Te hamihina anao aho",c:"Hafatra mamy"},
{e:"🤗💕",n:"Famihinana mamy",d:"Mandefa famihinana ho anao aho",c:"Hafatra mamy"},
{e:"🥰🫂",n:"Famihinana feno fitia",d:"Famihinana feno halemem-panahy",c:"Hafatra mamy"},
{e:"🎁💝",n:"Fanomezana",d:"Sarobidy amiko ianao",c:"Hafatra mamy"},
{e:"🌹💋",n:"Voninkazo sy oroka",d:"Omeko oroka sy voninkazo ianao",c:"Hafatra mamy"},
{e:"💐❤️",n:"Fehezam-boninkazo",d:"Fanomezana feno fitia",c:"Hafatra mamy"},
{e:"🧸🥰",n:"Mahafatifaty",d:"Tena mahafinaritra ianao",c:"Hafatra mamy"},
{e:"💖🫶",n:"Halemem-panahy",d:"Fitiavana avy amin'ny foko",c:"Hafatra mamy"},
{e:"😘🌷",n:"Oroka mamy",d:"Oroka kely ho anao",c:"Hafatra mamy"},

/* SANGISANGY SY FIFANAKAZARANA */
{e:"😉",n:"Fampikipiana maso",d:"Famantarana miafina",c:"Sangisangy"},
{e:"😜",n:"Sangisangy",d:"Manao vazivazy aminao aho",c:"Sangisangy"},
{e:"😏❤️",n:"Fijery feno fitia",d:"Fijery misy hafetsena",c:"Sangisangy"},
{e:"🤭💕",n:"Hehy miafina",d:"Mihomehy mangingina aho",c:"Sangisangy"},
{e:"🙈🥰",n:"Menatra am-pitiavana",d:"Mampangorakoraka ahy ianao",c:"Sangisangy"},
{e:"😝",n:"Filalaovana",d:"Manao vazivazy fotsiny aho",c:"Sangisangy"},
{e:"😎❤️",n:"Mifanaraka tsara",d:"Ekipa mahafinaritra isika",c:"Sangisangy"},
{e:"🤪",n:"Hadalana mahafinaritra",d:"Mifalifaly miaraka",c:"Sangisangy"},
{e:"🥴😘",n:"Very saina aminao",d:"Mampikorontana ny saiko ianao",c:"Sangisangy"},
{e:"🫣❤️",n:"Menatra",d:"Menatra eo anatrehanao aho",c:"Sangisangy"},
{e:"👀💕",n:"Fijery mangina",d:"Mijery anao mangingina aho",c:"Sangisangy"},

/* FANOHANANA */
{e:"💪",n:"Herim-po",d:"Mahery ianao",c:"Fanohanana"},
{e:"👍❤️",n:"Arahabaina",d:"Mirehareha aminao aho",c:"Fanohanana"},
{e:"🫂💗",n:"Fanohanana",d:"Eto foana aho ho anao",c:"Fanohanana"},
{e:"🙏❤️",n:"Vavaka",d:"Mivavaka ho anao aho",c:"Fanohanana"},
{e:"🌈",n:"Fanantenana",d:"Ho avy ny andro tsara",c:"Fanohanana"},
{e:"💯❤️",n:"Finoana anao",d:"Matoky anao tanteraka aho",c:"Fanohanana"},
{e:"🤝💕",n:"Firaisankina",d:"Miaraka isika",c:"Fanohanana"},
{e:"✨💪",n:"Fampaherezana",d:"Vitanao izany",c:"Fanohanana"},
{e:"❤️‍🩹",n:"Fahasitranana",d:"Tandremo ny fonao",c:"Fanohanana"},
{e:"🌻🥰",n:"Fampaherezana mamy",d:"Aza very tsiky mihitsy",c:"Fanohanana"},
{e:"🫶",n:"Eto ho anao aho",d:"Afaka miantehitra amiko ianao",c:"Fanohanana"},

/* FOTOANA */
{e:"🌙😘",n:"Tafandria mandry",d:"Mirary torimaso mamy ho anao",c:"Fotoana"},
{e:"🌙❤️💤",n:"Tafandria mandry ry tiako",d:"Matoria am-piadanana",c:"Fotoana"},
{e:"😴💋",n:"Nofy mamy",d:"Manonofy zavatra tsara",c:"Fotoana"},
{e:"🌞🥰",n:"Mirary tontolo andro finaritra",d:"Ho tsara anie ny andronao",c:"Fotoana"},
{e:"☀️❤️",n:"Masoandroko",d:"Manazava ny androko ianao",c:"Fotoana"},
{e:"🌅💕",n:"Maraina finaritra",d:"Andro vaovao feno fitiavana",c:"Fotoana"},
{e:"🎂🎁❤️",n:"Tratry ny tsingerintaona",d:"Mirary soa amin'ny andro nahaterahanao",c:"Fotoana"},
{e:"🎄❤️",n:"Fety sambatra",d:"Mirary fety sambatra",c:"Fotoana"},
{e:"🎆🥳",n:"Taom-baovao",d:"Mirary soa amin'ny taona vaovao",c:"Fotoana"},
{e:"❤️🌙✨",n:"Mahatsiaro anao alina",d:"Mieritreritra anao alohan'ny hatory",c:"Fotoana"},
{e:"☕🌸",n:"Maraina mahafinaritra",d:"Atombohy amin'ny tsiky ny andronao",c:"Fotoana"},
{e:"🌻☀️",n:"Faran'ny herinandro",d:"Ankafizo ny faran'ny herinandro",c:"Fotoana"},

/* FIFANDRAISANA */
{e:"💬❤️",n:"Resaka",d:"Te hiresaka aminao aho",c:"Fifandraisana"},
{e:"📱😘",n:"Antso",d:"Antsoy aho",c:"Fifandraisana"},
{e:"📸💕",n:"Sary",d:"Mandefasa sary ho ahy",c:"Fifandraisana"},
{e:"🎵🥰",n:"Mozika",d:"Andao hihaino mozika miaraka",c:"Fifandraisana"},
{e:"🎮❤️",n:"Lalao miaraka",d:"Andao hiara-hilalao",c:"Fifandraisana"},
{e:"💭❤️",n:"Mieritreritra anao",d:"Ao an-tsaiko ianao",c:"Fifandraisana"},
{e:"👂💕",n:"Mihaino anao",d:"Vonona hihaino anao aho",c:"Fifandraisana"},
{e:"🗣️🫂",n:"Andao hiresaka",d:"Afaka miresaka ny zavatra rehetra isika",c:"Fifandraisana"},
{e:"🤫❤️",n:"Tsiambaratelo",d:"Tsiambaratelo ho antsika roa",c:"Fifandraisana"},
{e:"📝💌",n:"Taratasy mamy",d:"Teny mamy ho anao",c:"Fifandraisana"},

/* HAFA */
{e:"🔥❤️",n:"Fitiavana mirehitra",d:"Ianao no firehetam-poko",c:"Hafa"},
{e:"🌍💕",n:"Izao tontoloko",d:"Ianao no tontoloko",c:"Hafa"},
{e:"🔒❤️",n:"Ho mandrakizay",d:"Anao ny foko",c:"Hafa"},
{e:"🥰💘",n:"Tiako loatra ianao",d:"Lehibe tsy hay refesina ny fitiavako anao",c:"Hafa"},
{e:"💞♾️",n:"Fitiavana mandrakizay",d:"Ho anao mandrakizay ny fitiavako",c:"Hafa"},
{e:"🧿❤️",n:"Fiarovana",d:"Maniry ny hiaro anao aho",c:"Hafa"},
{e:"🦋💗",n:"Lolo ao an-kibo",d:"Mampientanentana ahy ianao",c:"Hafa"},
{e:"🏡❤️",n:"Tokantranontsika",d:"Hanorina hoavy miaraka aminao aho",c:"Hafa"},
{e:"🫀❤️",n:"Avy ao am-po",d:"Fitiavana tena izy",c:"Hafa"},
{e:"♾️💖",n:"Tsy misy fetra",d:"Tsy manam-pahataperana ny fitiavako",c:"Hafa"}
];

const cats = [
"Rehetra","Fitiavana","Hafaliana","Alahelo","Hafatra mamy",
"Sangisangy","Fanohanana","Fotoana","Fifandraisana","Hafa"
];

let category = "Rehetra";
let favorites = JSON.parse(localStorage.getItem("emojiFav") || "[]");
let onlyFavorites = false;

const categories = document.getElementById("categories");

function renderCategories() {
 categories.innerHTML = "";
 cats.forEach(c => {
  const b = document.createElement("button");
  b.className = "cat" + (category === c ? " active" : "");
  const icons = {
   "Rehetra":"✨ Rehetra",
   "Fitiavana":"❤️ Fitiavana",
   "Hafaliana":"😊 Hafaliana",
   "Alahelo":"🥺 Alahelo",
   "Hafatra mamy":"💌 Hafatra mamy",
   "Sangisangy":"😏 Sangisangy",
   "Fanohanana":"💪 Fanohanana",
   "Fotoana":"🌙 Fotoana",
   "Fifandraisana":"💬 Fifandraisana",
   "Hafa":"✨ Hafa"
  };
  b.textContent = icons[c];
  b.onclick = () => {
   category = c;
   onlyFavorites = false;
   document.getElementById("search").value = "";
   renderCategories();
   renderEmojis();
  };
  categories.appendChild(b);
 });
}


function renderEmojis() {
 const q = document.getElementById("search").value.toLowerCase();

 const list = data.filter(x =>
  (category === "Rehetra" || x.c === category) &&
  (x.n.toLowerCase().includes(q) ||
   x.d.toLowerCase().includes(q) || x.e.includes(q)) &&
  (!onlyFavorites || favorites.includes(x.e))
 );

 document.getElementById("listTitle").textContent =
  onlyFavorites ? "Ireo tiako indrindra ♡" :
  category === "Rehetra" ? "Emojis rehetra" : category;

 document.getElementById("count").textContent = list.length + " emojis";

 const area = document.getElementById("emojiList");
 area.innerHTML = "";

 if (!list.length) {
  const empty = document.createElement("p");
  empty.textContent = "Tsy nahitana emoji 💗";
  area.appendChild(empty);
  return;
 }

 list.forEach(x => {
  const card = document.createElement("div");
  card.className = "emoji-card";

  const top = document.createElement("div");
  top.className = "card-top";

  const emoji = document.createElement("span");
  emoji.className = "emoji";
  emoji.textContent = x.e;

  const heart = document.createElement("button");
  heart.className = "heart" + (favorites.includes(x.e) ? " saved" : "");
  heart.textContent = favorites.includes(x.e) ? "♥" : "♡";
  heart.onclick = () => toggleFavorite(x.e);

  const copy = document.createElement("button");
  copy.className = "copy";
  copy.innerHTML = copyIcon();
  copy.setAttribute("aria-label", "Copier");
  copy.onclick = () => copyEmoji(x.e, copy);

  top.append(emoji, heart, copy);

  const title = document.createElement("h4");
  title.textContent = x.n;

  const desc = document.createElement("p");
  desc.textContent = x.d;

  card.append(top, title, desc);
  area.appendChild(card);
 });
}

function toggleFavorite(e) {
 favorites = favorites.includes(e)
  ? favorites.filter(x => x !== e)
  : [...favorites,e];
 localStorage.setItem("emojiFav",JSON.stringify(favorites));
 renderEmojis();
}


function copyIcon() {
 return `<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>`;
}

function checkIcon() {
 return `<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>`;
}

async function copyEmoji(e, button) {
 try {
  await navigator.clipboard.writeText(e);
 } catch {
  const t = document.createElement("textarea");
  t.value = e;
  document.body.appendChild(t);
  t.select();
  document.execCommand("copy");
  t.remove();
 }

 button.innerHTML = checkIcon();
 button.classList.add("copied");

 setTimeout(() => {
  button.innerHTML = copyIcon();
  button.classList.remove("copied");
 }, 1200);
}

function toast(msg) {
 const t = document.getElementById("toast");
 t.textContent = msg;
 t.classList.add("show");
 setTimeout(() => t.classList.remove("show"),1600);
}

function showFavorites(btn) {
 onlyFavorites = true;
 category = "Rehetra";
 document.getElementById("search").value = "";
 renderCategories();
 renderEmojis();
 document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
 if(btn) btn.classList.add("active");
 else document.querySelectorAll("nav button")[1].classList.add("active");
}

function showAll(btn) {
 onlyFavorites = false;
 category = "Rehetra";
 document.getElementById("search").value = "";
 renderCategories();
 renderEmojis();
 document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
 btn.classList.add("active");
}

renderCategories();
renderEmojis();
