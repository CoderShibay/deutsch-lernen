// Story Method — the Heisig method (from Lady Writer's video, youtu.be/2YGqEruaERM) applied to German.
// Kanji are built from small parts; German compound words are too.
// Learn the parts, then build each compound from parts you already know with a strange little story.
// Compounds 1–20: story given · 21–40: keywords only · 41–60: you write the story.

const SM_PARTS = {
"Hand":{de:"die Hand",en:"hand"}, "Schuh":{de:"der Schuh",en:"shoe"}, "krank":{de:"krank",en:"sick"},
"Haus":{de:"das Haus",en:"house"}, "Kind":{de:"das Kind",en:"child"}, "Garten":{de:"der Garten",en:"garden"},
"Zahn":{de:"der Zahn",en:"tooth"}, "Bürste":{de:"die Bürste",en:"brush"}, "Arzt":{de:"der Arzt",en:"doctor"},
"Tag":{de:"der Tag",en:"day"}, "Buch":{de:"das Buch",en:"book"}, "Fuß":{de:"der Fuß",en:"foot"},
"Ball":{de:"der Ball",en:"ball"}, "Wasser":{de:"das Wasser",en:"water"}, "Fall":{de:"der Fall",en:"fall"},
"Feuer":{de:"das Feuer",en:"fire"}, "Wehr":{de:"die Wehr",en:"defence"}, "Kopf":{de:"der Kopf",en:"head"},
"Tuch":{de:"das Tuch",en:"cloth"}, "Schmerz":{de:"der Schmerz",en:"pain"}, "Tasche":{de:"die Tasche",en:"bag / pocket"},
"Licht":{de:"das Licht",en:"light"}, "Bild":{de:"das Bild",en:"picture"}, "Stern":{de:"der Stern",en:"star"},
"kühl":{de:"kühl",en:"cool"}, "Schrank":{de:"der Schrank",en:"cupboard"}, "Flug":{de:"der Flug",en:"flight"},
"Zeug":{de:"das Zeug",en:"stuff"}, "Spiel":{de:"das Spiel",en:"game / play"}, "Platz":{de:"der Platz",en:"place / square"},
"Hafen":{de:"der Hafen",en:"harbour"}, "Baum":{de:"der Baum",en:"tree"}, "Tier":{de:"das Tier",en:"animal"},
"schreiben":{de:"schreiben",en:"to write"}, "Tisch":{de:"der Tisch",en:"table"}, "Nacht":{de:"die Nacht",en:"night"},
"Lampe":{de:"die Lampe",en:"lamp"}, "Flasche":{de:"die Flasche",en:"bottle"}, "Schnee":{de:"der Schnee",en:"snow"},
"Mann":{de:"der Mann",en:"man"}, "gehen":{de:"gehen",en:"to walk / go"}, "Bahn":{de:"die Bahn",en:"track / railway"},
"Hof":{de:"der Hof",en:"yard / court"}, "Bauer":{de:"der Bauer",en:"farmer"}, "Straße":{de:"die Straße",en:"street"},
"Schrift":{de:"die Schrift",en:"writing / script"}, "Schalter":{de:"der Schalter",en:"switch / counter"},
"Arm":{de:"der Arm",en:"arm"}, "Band":{de:"das Band",en:"band / ribbon"}, "Uhr":{de:"die Uhr",en:"clock / watch"},
"Wand":{de:"die Wand",en:"wall"}, "Hahn":{de:"der Hahn",en:"rooster"}, "Zug":{de:"der Zug",en:"train"},
"Kissen":{de:"das Kissen",en:"cushion"}, "Weg":{de:"der Weg",en:"way / path"}, "Rad":{de:"das Rad",en:"wheel"},
"fahren":{de:"fahren",en:"to ride / drive"}, "Fach":{de:"das Fach",en:"compartment"}
};

const SM_WORDS = [
// ── Part 1: story given ──
{de:"der Handschuh",p:["Hand","Schuh"],en:"glove",story:"You pull a huge shoe over your hand and try to play the piano with it."},
{de:"das Krankenhaus",p:["krank","Haus"],en:"hospital",story:"A whole house coughs and sneezes; even the windows wear plasters."},
{de:"der Kindergarten",p:["Kind","Garten"],en:"kindergarten",story:"Children are planted in rows in a garden and you water them until they grow."},
{de:"die Zahnbürste",p:["Zahn","Bürste"],en:"toothbrush",story:"A giant tooth walks around brushing its own hair with a brush."},
{de:"der Zahnarzt",p:["Zahn","Arzt"],en:"dentist",story:"The doctor's head is one enormous tooth that smiles at you."},
{de:"der Kinderarzt",p:["Kind","Arzt"],en:"paediatrician",story:"A tiny child in a white coat listens to your heart and gives you a lollipop."},
{de:"das Tagebuch",p:["Tag","Buch"],en:"diary",story:"Each day jumps into a book and stays there, sleeping between the pages."},
{de:"der Fußball",p:["Fuß","Ball"],en:"football",story:"A ball grows feet and kicks the players around the pitch."},
{de:"der Handball",p:["Hand","Ball"],en:"handball",story:"The ball has hands and throws itself into the goal."},
{de:"der Wasserfall",p:["Wasser","Fall"],en:"waterfall",story:"Water slips on a banana peel and falls down the cliff, screaming."},
{de:"die Feuerwehr",p:["Feuer","Wehr"],en:"fire brigade",story:"Knights build a defence wall around the fire and fight it with shields."},
{de:"das Kopftuch",p:["Kopf","Tuch"],en:"headscarf",story:"A tablecloth lands on your head at dinner, and you wear it proudly."},
{de:"die Kopfschmerzen",p:["Kopf","Schmerz"],en:"headache",story:"Little men with hammers live inside your head and build a house all day."},
{de:"die Zahnschmerzen",p:["Zahn","Schmerz"],en:"toothache",story:"Your tooth plays the drums at 3 a.m. and you can't sleep."},
{de:"das Handtuch",p:["Hand","Tuch"],en:"towel",story:"A cloth with a hundred little hands rubs you dry after the shower."},
{de:"das Taschentuch",p:["Tasche","Tuch"],en:"handkerchief",story:"You pull a cloth from your pocket, and it keeps coming, metres and metres of it."},
{de:"die Handtasche",p:["Hand","Tasche"],en:"handbag",story:"A bag that grows a hand and grabs your money before you can pay."},
{de:"das Tageslicht",p:["Tag","Licht"],en:"daylight",story:"The day switches on like a lamp when the sun presses the button."},
{de:"das Sternbild",p:["Stern","Bild"],en:"constellation",story:"Stars hold hands in the sky and pose for a picture."},
{de:"das Bilderbuch",p:["Bild","Buch"],en:"picture book",story:"The pictures jump out of the book and run around your room."},
// ── Part 2: keywords only ──
{de:"der Kühlschrank",p:["kühl","Schrank"],en:"fridge",keys:"wardrobe · jumpers frozen to ice"},
{de:"der Bücherschrank",p:["Buch","Schrank"],en:"bookcase",keys:"cupboard · books shouting to get out"},
{de:"das Flugzeug",p:["Flug","Zeug"],en:"aeroplane",keys:"all your stuff · flying to Berlin"},
{de:"das Spielzeug",p:["Spiel","Zeug"],en:"toy",keys:"your stuff · starts playing by itself"},
{de:"der Spielplatz",p:["Spiel","Platz"],en:"playground",keys:"town square · grandparents on the slide"},
{de:"das Feuerzeug",p:["Feuer","Zeug"],en:"lighter",keys:"stuff · tiny fire living in your pocket"},
{de:"der Flughafen",p:["Flug","Hafen"],en:"airport",keys:"harbour · ships trying to fly"},
{de:"das Baumhaus",p:["Baum","Haus"],en:"treehouse",keys:"tree · wearing a house as a hat"},
{de:"das Haustier",p:["Haus","Tier"],en:"pet",keys:"animal · paying rent to live in your house"},
{de:"der Tiergarten",p:["Tier","Garten"],en:"zoo (old word)",keys:"garden · animals growing like flowers"},
{de:"der Schreibtisch",p:["schreiben","Tisch"],en:"desk",keys:"table · writing your homework for you"},
{de:"der Nachttisch",p:["Nacht","Tisch"],en:"bedside table",keys:"table · only awake at night"},
{de:"das Nachtlicht",p:["Nacht","Licht"],en:"night light",keys:"tiny light · fighting the whole night"},
{de:"die Taschenlampe",p:["Tasche","Lampe"],en:"torch",keys:"lamp · hiding in your pocket"},
{de:"die Wasserflasche",p:["Wasser","Flasche"],en:"water bottle",keys:"bottle · drinking a lake"},
{de:"der Schneeball",p:["Schnee","Ball"],en:"snowball",keys:"ball · made of snow, rolling into a giant"},
{de:"der Schneemann",p:["Schnee","Mann"],en:"snowman",keys:"man · melting in a sauna"},
{de:"der Feuerwehrmann",p:["Feuer","Wehr","Mann"],en:"firefighter",keys:"the fire-defence knights · one man"},
{de:"der Hausschuh",p:["Haus","Schuh"],en:"slipper",keys:"shoe · with a tiny house on top"},
{de:"der Fußgänger",p:["Fuß","gehen"],en:"pedestrian",keys:"giant foot · walking alone down the street"},
// ── Part 3: write your own story ──
{de:"der Bahnhof",p:["Bahn","Hof"],en:"train station",keys:"railway · courtyard"},
{de:"der Bauernhof",p:["Bauer","Hof"],en:"farm",keys:"farmer · courtyard"},
{de:"die Straßenbahn",p:["Straße","Bahn"],en:"tram",keys:"street · railway"},
{de:"das Kinderbuch",p:["Kind","Buch"],en:"children's book",keys:"child · book"},
{de:"die Handschrift",p:["Hand","Schrift"],en:"handwriting",keys:"hand · writing"},
{de:"der Lichtschalter",p:["Licht","Schalter"],en:"light switch",keys:"light · switch"},
{de:"die Armbanduhr",p:["Arm","Band","Uhr"],en:"wristwatch",keys:"arm · ribbon · clock"},
{de:"die Wanduhr",p:["Wand","Uhr"],en:"wall clock",keys:"wall · clock"},
{de:"der Wasserhahn",p:["Wasser","Hahn"],en:"tap (faucet)",keys:"water · rooster"},
{de:"der Nachtzug",p:["Nacht","Zug"],en:"night train",keys:"night · train"},
{de:"das Kopfkissen",p:["Kopf","Kissen"],en:"pillow",keys:"head · cushion"},
{de:"die Schreibtischlampe",p:["schreiben","Tisch","Lampe"],en:"desk lamp",keys:"desk · lamp"},
{de:"der Schneeschuh",p:["Schnee","Schuh"],en:"snowshoe",keys:"snow · shoe"},
{de:"der Tierarzt",p:["Tier","Arzt"],en:"vet",keys:"animal · doctor"},
{de:"der Hausarzt",p:["Haus","Arzt"],en:"family doctor (GP)",keys:"house · doctor"},
{de:"das Gartenhaus",p:["Garten","Haus"],en:"summerhouse / shed",keys:"garden · house"},
{de:"der Fußweg",p:["Fuß","Weg"],en:"footpath",keys:"foot · path"},
{de:"der Radweg",p:["Rad","Weg"],en:"cycle path",keys:"wheel · path"},
{de:"das Fahrrad",p:["fahren","Rad"],en:"bicycle",keys:"to ride · wheel"},
{de:"das Handschuhfach",p:["Hand","Schuh","Fach"],en:"glovebox",keys:"glove · compartment"}
];

// Build the learning sequence: before each word, any part not yet seen (as in Heisig: parts come first).
const SM_SEQ = (() => {
    const seen = new Set(), seq = [];
    SM_WORDS.forEach((w, i) => {
        w.p.forEach(k => { if (!seen.has(k)) { seen.add(k); seq.push({type:'part', key:k}); } });
        seq.push({type:'word', i, stage: i < 20 ? 1 : i < 40 ? 2 : 3});
    });
    return seq;
})();

const SM_STAGE_NAME = {1:'Part 1 · story given', 2:'Part 2 · keywords only', 3:'Part 3 · your own story'};
const smStoreKey = 'deutsch_story_method';
let smState = JSON.parse(localStorage.getItem(smStoreKey) || '{"pos":0,"stories":{},"known":{}}');
const smSave = () => localStorage.setItem(smStoreKey, JSON.stringify(smState));
const smEsc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const smBare = s => s.replace(/^(der|die|das)\s+/i, '').trim().toLowerCase();

function smSpeak(t, btn) {
    const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = 0.8;
    if (btn) { btn.classList.add('playing'); u.onend = () => btn.classList.remove('playing'); }
    speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function smSay(t) { return `<button class="sm-say" title="Hear it" onclick="smSpeak(this.dataset.t,this)" data-t="${smEsc(t)}">🔊</button>`; }
function smPron(de) {
    const bare = de.replace(/^(der|die|das)\s+/i, '');
    const p = (typeof STORY_PRON !== 'undefined') && STORY_PRON[bare];
    if (!p) return '';
    return `<div class="sm-pron">${p[1] ? '' : '≈ '}${smEsc(p[0])}<span>${p[1] ? smEsc(p[1]) : 'guessed from spelling'}</span></div>`;
}
function smPartChip(k) { const p = SM_PARTS[k]; return `<span class="sm-chip"><b>${smEsc(p.de)}</b> ${smEsc(p.en)}</span>`; }

// ── view switch (Learn / Parts / Review) ──
function smView(v, btn) {
    document.querySelectorAll('.sm-tab').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.sm-view').forEach(el => el.classList.toggle('active', el.id === 'sm-' + v));
    if (v === 'parts') smRenderParts();
    if (v === 'review') smNewQ();
}

// ── Learn ──
function smGo(d) { smState.pos = Math.max(0, Math.min(SM_SEQ.length - 1, smState.pos + d)); smSave(); smRender(); }
function smJump(stage) { smState.pos = SM_SEQ.findIndex(s => s.type === 'word' && s.stage === stage); smSave(); smRender(); }

function smRender() {
    const it = SM_SEQ[smState.pos];
    const body = document.getElementById('smCard');
    let html;
    if (it.type === 'part') {
        const p = SM_PARTS[it.key];
        const used = SM_WORDS.filter(w => w.p.includes(it.key)).length;
        html = `<div class="sm-tag">New part</div>
            <div class="sm-word">${smEsc(p.de)} ${smSay(p.de)}</div>
            ${smPron(p.de)}
            <div class="sm-mean">${smEsc(p.en)}</div>
            <div class="sm-note">This part comes back in ${used} word${used > 1 ? 's' : ''}. Picture it clearly before you go on.</div>`;
    } else {
        const w = SM_WORDS[it.i];
        const mine = smState.stories[w.de] || '';
        let help;
        if (it.stage === 1) help = `<div class="sm-story">${smEsc(w.story)}</div>`;
        else if (it.stage === 2) help = `<div class="sm-keys">Keywords: ${smEsc(w.keys)}</div>`;
        else help = `<div class="sm-keys">No help now: use the parts above and make your own picture.</div>`;
        html = `<div class="sm-tag">${SM_STAGE_NAME[it.stage]} · word ${it.i + 1} of ${SM_WORDS.length}</div>
            <div class="sm-word">${smEsc(w.de)} ${smSay(w.de)}</div>
            ${smPron(w.de)}
            <div class="sm-mean">${smEsc(w.en)}</div>
            <div class="sm-parts">${w.p.map(smPartChip).join('<span class="sm-plus">+</span>')}</div>
            ${help}
            <textarea class="sm-mine" placeholder="${it.stage === 1 ? 'Optional: write the story in your own words' : 'Write your story using the meaning of each part. Make it strange.'}"
                oninput="smState.stories['${smEsc(w.de)}']=this.value;smSave()">${smEsc(mine)}</textarea>
            <div class="sm-write">
                <input id="smType" placeholder="Now write the German word from memory" onkeydown="if(event.key==='Enter')smCheckWrite()">
                <button class="sm-btn" onclick="smCheckWrite()">Check</button>
                <span id="smWriteRes"></span>
            </div>`;
    }
    body.innerHTML = html;
    document.getElementById('smPos').textContent = (smState.pos + 1) + ' / ' + SM_SEQ.length;
    document.getElementById('smFill').style.width = ((smState.pos + 1) / SM_SEQ.length * 100) + '%';
    document.getElementById('smPrev').disabled = smState.pos === 0;
    document.getElementById('smNext').disabled = smState.pos === SM_SEQ.length - 1;
    const stage = it.type === 'word' ? it.stage : (SM_SEQ.slice(smState.pos).find(s => s.type === 'word') || {stage:3}).stage;
    document.querySelectorAll('.sm-stage').forEach(b => b.classList.toggle('active', +b.dataset.s === stage));
}

function smCheckWrite() {
    const w = SM_WORDS[SM_SEQ[smState.pos].i];
    const typed = document.getElementById('smType').value;
    const ok = smBare(typed) === smBare(w.de);
    const res = document.getElementById('smWriteRes');
    res.className = ok ? 'sm-ok' : 'sm-no';
    res.textContent = ok ? '✓ Richtig!' : '✗ ' + w.de;
    if (ok) { smState.known[w.de] = (smState.known[w.de] || 0) + 1; smSave(); }
}

// ── Parts list ──
function smRenderParts() {
    const order = [];
    SM_SEQ.forEach(s => { if (s.type === 'part') order.push(s.key); });
    document.getElementById('sm-parts').innerHTML = `<div class="sm-note" style="margin-bottom:14px">All ${order.length} parts, in the order you meet them. The number is how many words use it.</div>
        <div class="sm-partgrid">${order.map(k => {
            const n = SM_WORDS.filter(w => w.p.includes(k));
            return `<div class="sm-part">${smSay(SM_PARTS[k].de)}<div><b>${smEsc(SM_PARTS[k].de)}</b> <span class="sm-n">${n.length}</span>${smPron(SM_PARTS[k].de)}<div class="sm-small">${smEsc(SM_PARTS[k].en)}</div>
                <div class="sm-small sm-in">${n.map(w => smEsc(smBare(w.de).replace(/^./, c => c.toUpperCase()))).join(', ')}</div></div></div>`;
        }).join('')}</div>`;
}

// ── Review: see the parts' meanings, write the German word ──
let smQ = null, smScore = {ok:0, n:0};
function smNewQ() {
    const reached = SM_SEQ.slice(0, smState.pos + 1).filter(s => s.type === 'word').map(s => s.i);
    const pool = reached.length >= 4 ? reached : SM_WORDS.slice(0, 10).map((_, i) => i);
    smQ = SM_WORDS[pool[Math.floor(Math.random() * pool.length)]];
    document.getElementById('sm-review').innerHTML = `
        <div class="sm-note">Words up to where you are in Learn (${pool.length}). Score: ${smScore.ok} / ${smScore.n}</div>
        <div class="sm-card sm-qcard">
            <div class="sm-tag">What is the German word?</div>
            <div class="sm-mean" style="font-size:1.5rem">${smEsc(smQ.en)}</div>
            <div class="sm-parts">${smQ.p.map(k => `<span class="sm-chip">${smEsc(SM_PARTS[k].en)}</span>`).join('<span class="sm-plus">+</span>')}</div>
            <div class="sm-story sm-hidden" id="smQStory" onclick="this.classList.remove('sm-hidden')">${smEsc(smState.stories[smQ.de] || smQ.story || smQ.keys)}</div>
            <div class="sm-write">
                <input id="smQType" placeholder="Type the German word" onkeydown="if(event.key==='Enter')smCheckQ()">
                <button class="sm-btn" onclick="smCheckQ()">Check</button>
                <button class="sm-btn" onclick="smNewQ()">Next →</button>
                <span id="smQRes"></span>
            </div>
            <div class="sm-small">Tap the blurred line to see your story.</div>
        </div>`;
    document.getElementById('smQType').focus();
}
function smCheckQ() {
    const ok = smBare(document.getElementById('smQType').value) === smBare(smQ.de);
    const r = document.getElementById('smQRes');
    if (!r.dataset.done) { smScore.n++; if (ok) smScore.ok++; r.dataset.done = 1; }
    r.className = ok ? 'sm-ok' : 'sm-no';
    r.innerHTML = (ok ? '✓ ' : '✗ ') + smEsc(smQ.de) + ' ' + smSay(smQ.de) + smPron(smQ.de);
}

function buildStoryPage() { smRender(); }
