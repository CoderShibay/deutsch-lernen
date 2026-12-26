// Letters & Numbers tab. Respellings in the same style as the rest of the app (CAPITALS = stressed).

const LN_ALPHA = [
{l:"A",name:"ah",say:"AH",snd:"ah (long) or a (short)",ex:"Apfel",exs:"AP-fel",en:"apple"},
{l:"B",name:"beh",say:"BAY",snd:"b; p at the end of a word",ex:"Ball",exs:"BAL",en:"ball"},
{l:"C",name:"tseh",say:"TSAY",snd:"mostly in foreign words: k, or ts before e/i",ex:"Café",exs:"ka-FAY",en:"café"},
{l:"D",name:"deh",say:"DAY",snd:"d; t at the end of a word",ex:"Dach",exs:"DAKH",en:"roof"},
{l:"E",name:"eh",say:"AY",snd:"ay (long), e as in 'bed' (short), weak 'eh' at the end",ex:"Esel",exs:"AY-zel",en:"donkey"},
{l:"F",name:"eff",say:"EF",snd:"f",ex:"Fisch",exs:"FISH",en:"fish"},
{l:"G",name:"geh",say:"GAY",snd:"always hard g as in 'go'; k at the end; -ig = ikh",ex:"Garten",exs:"GAR-ten",en:"garden"},
{l:"H",name:"hah",say:"HAH",snd:"h at the start; silent after a vowel (makes the vowel long)",ex:"Haus",exs:"HOWS",en:"house"},
{l:"I",name:"ih",say:"EE",snd:"ee (long) or i as in 'sit' (short)",ex:"Igel",exs:"EE-gel",en:"hedgehog"},
{l:"J",name:"jott",say:"YOT",snd:"y as in 'yes'",ex:"Jahr",exs:"YAHR",en:"year"},
{l:"K",name:"kah",say:"KAH",snd:"k",ex:"Katze",exs:"KAT-seh",en:"cat"},
{l:"L",name:"ell",say:"EL",snd:"l (clear, tongue at the top)",ex:"Lampe",exs:"LAM-peh",en:"lamp"},
{l:"M",name:"emm",say:"EM",snd:"m",ex:"Maus",exs:"MOWS",en:"mouse"},
{l:"N",name:"enn",say:"EN",snd:"n",ex:"Nase",exs:"NAH-zeh",en:"nose"},
{l:"O",name:"oh",say:"OH",snd:"oh (long) or o as in 'pot' (short)",ex:"Ofen",exs:"OH-fen",en:"oven"},
{l:"P",name:"peh",say:"PAY",snd:"p",ex:"Post",exs:"POST",en:"post, mail"},
{l:"Q",name:"kuh",say:"KOO",snd:"always qu = kv",ex:"Quelle",exs:"KVEL-leh",en:"spring, source"},
{l:"R",name:"err",say:"ER",snd:"in the throat (a soft gargle); at the end of a word often like 'uh'",ex:"Rose",exs:"ROH-zeh",en:"rose"},
{l:"S",name:"ess",say:"ES",snd:"z before a vowel; s otherwise; sp/st at the start = shp/sht",ex:"Sonne",exs:"ZON-neh",en:"sun"},
{l:"T",name:"teh",say:"TAY",snd:"t",ex:"Tisch",exs:"TISH",en:"table"},
{l:"U",name:"uh",say:"OO",snd:"oo (long or short)",ex:"Uhr",exs:"OOR",en:"clock"},
{l:"V",name:"fau",say:"FOW",snd:"f in German words; v in foreign words",ex:"Vogel",exs:"FOH-gel",en:"bird"},
{l:"W",name:"weh",say:"VAY",snd:"v as in 'van'",ex:"Wasser",exs:"VAS-ser",en:"water"},
{l:"X",name:"iks",say:"IKS",snd:"ks",ex:"Taxi",exs:"TAK-see",en:"taxi"},
{l:"Y",name:"üpsilon",say:"ÜP-see-lon",snd:"ü (in Greek words); y in English words",ex:"Typ",exs:"TÜP",en:"guy, type"},
{l:"Z",name:"tsett",say:"TSET",snd:"ts as in 'cats' — never z",ex:"Zug",exs:"TSOOK",en:"train"},
{l:"Ä",name:"äh",say:"EH",snd:"e as in 'bed' (or long 'eh')",ex:"Äpfel",exs:"EP-fel",en:"apples"},
{l:"Ö",name:"öh",say:"Ö",snd:"say 'ay' and round your lips",ex:"Öl",exs:"ÖL",en:"oil"},
{l:"Ü",name:"üh",say:"Ü",snd:"say 'ee' and round your lips",ex:"Tür",exs:"TÜR",en:"door"},
{l:"ß",name:"Eszett",say:"es-TSET",snd:"sharp s (after a long vowel or ei/au)",ex:"Straße",exs:"SHTRAH-seh",en:"street"}
];

const LN_COMBOS = [
{c:"sch",snd:"sh",ex:"Schule",exs:"SHOO-leh",en:"school"},
{c:"ch",snd:"kh — throaty, after a, o, u, au (like Scottish 'loch')",ex:"Buch",exs:"BOOKH",en:"book"},
{c:"ch",snd:"kh — soft hiss, after e, i, ä, ö, ü, ei, eu (like 'h' in 'huge')",ex:"ich",exs:"IKH",en:"I"},
{c:"chs",snd:"ks",ex:"sechs",exs:"ZEKS",en:"six"},
{c:"ei / ai",snd:"eye (as in 'my')",ex:"mein",exs:"MINE",en:"my"},
{c:"ie",snd:"ee",ex:"Liebe",exs:"LEE-beh",en:"love"},
{c:"eu / äu",snd:"oy",ex:"neu",exs:"NOY",en:"new"},
{c:"au",snd:"ow (as in 'how')",ex:"Haus",exs:"HOWS",en:"house"},
{c:"sp- (start)",snd:"shp",ex:"spielen",exs:"SHPEE-len",en:"to play"},
{c:"st- (start)",snd:"sht",ex:"Stadt",exs:"SHTAT",en:"city"},
{c:"z / tz",snd:"ts",ex:"Katze",exs:"KAT-seh",en:"cat"},
{c:"v",snd:"f",ex:"Vater",exs:"FAH-ter",en:"father"},
{c:"w",snd:"v",ex:"Wein",exs:"VINE",en:"wine"},
{c:"j",snd:"y",ex:"ja",exs:"YAH",en:"yes"},
{c:"qu",snd:"kv",ex:"Quatsch",exs:"KVATCH",en:"nonsense"},
{c:"pf",snd:"pf — say both letters",ex:"Apfel",exs:"AP-fel",en:"apple"},
{c:"tsch",snd:"ch (as in 'church')",ex:"Deutsch",exs:"DOYTCH",en:"German"},
{c:"ng",snd:"ng as in 'singer' (never n-g)",ex:"singen",exs:"ZING-en",en:"to sing"},
{c:"ck",snd:"k (vowel before is short)",ex:"Ecke",exs:"EK-keh",en:"corner"},
{c:"th / ph",snd:"t / f",ex:"Theater",exs:"tay-AH-ter",en:"theatre"},
{c:"-ig (end)",snd:"ikh",ex:"König",exs:"KÖ-nikh",en:"king"},
{c:"-er (end)",snd:"a soft 'uh'",ex:"Vater",exs:"FAH-tuh",en:"father"},
{c:"-e (end)",snd:"weak 'eh' — never silent",ex:"Name",exs:"NAH-meh",en:"name"},
{c:"vowel + h",snd:"h is silent; vowel is long",ex:"Sohn",exs:"ZOHN",en:"son"},
{c:"aa ee oo",snd:"long vowel",ex:"Boot",exs:"BOHT",en:"boat"},
{c:"double consonant",snd:"vowel before is short",ex:"Bett",exs:"BET",en:"bed"},
{c:"b d g (end)",snd:"p t k",ex:"Hund",exs:"HOONT",en:"dog"}
];

const LN_NUM = [
[0,"null","NOOL"],[1,"eins","EYENS"],[2,"zwei","TSVY"],[3,"drei","DRY"],[4,"vier","FEER"],[5,"fünf","FÜNF"],
[6,"sechs","ZEKS"],[7,"sieben","ZEE-ben"],[8,"acht","AKHT"],[9,"neun","NOYN"],[10,"zehn","TSAYN"],
[11,"elf","ELF"],[12,"zwölf","TSVÖLF"],[13,"dreizehn","DRY-tsayn"],[14,"vierzehn","FEER-tsayn"],[15,"fünfzehn","FÜNF-tsayn"],
[16,"sechzehn","ZEKH-tsayn"],[17,"siebzehn","ZEEP-tsayn"],[18,"achtzehn","AKHT-tsayn"],[19,"neunzehn","NOYN-tsayn"],[20,"zwanzig","TSVAN-tsikh"]
];
const LN_TENS = [
[30,"dreißig","DRY-sikh"],[40,"vierzig","FEER-tsikh"],[50,"fünfzig","FÜNF-tsikh"],[60,"sechzig","ZEKH-tsikh"],
[70,"siebzig","ZEEP-tsikh"],[80,"achtzig","AKHT-tsikh"],[90,"neunzig","NOYN-tsikh"],[100,"hundert","HOON-dert"],
[1000,"tausend","TOW-zent"],[1000000,"eine Million","EYE-neh mil-YOHN"],[1000000000,"eine Milliarde","EYE-neh mil-YAR-deh"]
];
const LN_ORD = [
["1.","erste","AYR-steh","first"],["2.","zweite","TSVY-teh","second"],["3.","dritte","DRIT-teh","third"],["4.","vierte","FEER-teh","fourth"],
["5.","fünfte","FÜNF-teh","fifth"],["6.","sechste","ZEKS-teh","sixth"],["7.","siebte","ZEEP-teh","seventh"],["8.","achte","AKH-teh","eighth"],
["9.","neunte","NOYN-teh","ninth"],["10.","zehnte","TSAYN-teh","tenth"],["19.","neunzehnte","NOYN-tsayn-teh","nineteenth"],
["20.","zwanzigste","TSVAN-tsikh-steh","twentieth"],["21.","einundzwanzigste","EYEN-oont-tsvan-tsikh-steh","twenty-first"],["100.","hundertste","HOON-dert-steh","hundredth"]
];
const LN_RULES = [
"21 = <b>einundzwanzig</b> — “one-and-twenty”: the unit comes first, then <b>und</b>, then the ten.",
"<b>eins</b> becomes <b>ein</b> inside bigger numbers: einundzwanzig, einhundert, eintausend.",
"Watch the spelling: sech<b>zehn</b> / sech<b>zig</b> (no s), sieb<b>zehn</b> / sieb<b>zig</b> (no en), drei<b>ß</b>ig (ß, not z).",
"Everything under a million is one long word: 3 456 = dreitausendvierhundertsechsundfünfzig.",
"Million and Milliarde are separate words: zwei Millionen. A <b>Milliarde</b> is the English billion.",
"Commas and dots swap: 1.000 = one thousand, 2,5 = two point five (“zwei Komma fünf”).",
"On the phone people often say <b>zwo</b> instead of zwei, so it isn't confused with drei.",
"Ordinals: 1–19 add <b>-te</b> (zweite, vierte; but erste, dritte, siebte, achte), 20 and up add <b>-ste</b>. Written with a dot: der 3. Mai."
];

// ── number → German, with pieces for the pronunciation ──
const LN_PIECE = {null:"NOOL",eins:"EYENS",ein:"EYEN",eine:"EYE-neh",zwei:"TSVY",drei:"DRY",vier:"FEER","fünf":"FÜNF",sechs:"ZEKS",sieben:"ZEE-ben",
    acht:"AKHT",neun:"NOYN",zehn:"TSAYN",elf:"ELF","zwölf":"TSVÖLF",sech:"ZEKH",sieb:"ZEEP",und:"oont",zwanzig:"TSVAN-tsikh","dreißig":"DRY-sikh",
    vierzig:"FEER-tsikh","fünfzig":"FÜNF-tsikh",sechzig:"ZEKH-tsikh",siebzig:"ZEEP-tsikh",achtzig:"AKHT-tsikh",neunzig:"NOYN-tsikh",
    hundert:"HOON-dert",tausend:"TOW-zent",Million:"mil-YOHN",Millionen:"mil-YOH-nen"};
const LN_U = ["","ein","zwei","drei","vier","fünf","sechs","sieben","acht","neun"];
const LN_TEEN = {10:["zehn"],11:["elf"],12:["zwölf"],13:["drei","zehn"],14:["vier","zehn"],15:["fünf","zehn"],16:["sech","zehn"],17:["sieb","zehn"],18:["acht","zehn"],19:["neun","zehn"]};
const LN_T = ["","","zwanzig","dreißig","vierzig","fünfzig","sechzig","siebzig","achtzig","neunzig"];
function lnUnder1000(n) {   // returns pieces
    const p = [];
    const h = Math.floor(n / 100), r = n % 100;
    if (h) p.push(LN_U[h], "hundert");
    if (r >= 10 && r < 20) p.push(...LN_TEEN[r]);
    else if (r >= 20) { const u = r % 10, t = Math.floor(r / 10); if (u) p.push(LN_U[u], "und"); p.push(LN_T[t]); }
    else if (r > 0) p.push(r === 1 ? "eins" : LN_U[r]);
    return p;
}
function lnPieces(n) {      // returns array of words, each an array of pieces
    if (n === 0) return [["null"]];
    const words = [];
    const mil = Math.floor(n / 1e6), th = Math.floor((n % 1e6) / 1000), rest = n % 1000;
    if (mil) {
        if (mil === 1) words.push(["eine"], ["Million"]);
        else { const mp = lnUnder1000(mil); if (mp[mp.length - 1] === "eins") mp[mp.length - 1] = "ein"; words.push(mp, ["Millionen"]); }
    }
    const one = [];
    if (th) { const tp = lnUnder1000(th); if (tp[tp.length - 1] === "eins") tp[tp.length - 1] = "ein"; one.push(...tp, "tausend"); }
    if (rest) one.push(...lnUnder1000(rest));
    if (one.length) words.push(one);
    return words;
}
function lnToGerman(n) { return lnPieces(n).map(w => w.join('')).join(' '); }
function lnToSay(n) { return lnPieces(n).map(w => w.map(p => LN_PIECE[p] || p).join('·')).join('  '); }

// ── UI ──
const lnEsc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function lnSpeak(t, btn, rate) {
    const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = rate || 0.8;
    if (btn) { btn.classList.add('playing'); u.onend = () => btn.classList.remove('playing'); }
    speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function lnSay(t) { return `<button class="wl-say" onclick="event.stopPropagation();lnSpeak(this.dataset.t,this)" data-t="${lnEsc(t)}">🔊</button>`; }
function lnView(v, btn) {
    document.querySelectorAll('.ln-tab').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.ln-view').forEach(el => el.classList.toggle('active', el.id === 'ln-' + v));
    if (v === 'practice' && lnQ.n === null && !lnQ.word) lnNew();
}
function lnLetter(i) {   // letter name, then the example word
    const a = LN_ALPHA[i];
    speechSynthesis.cancel();
    [a.l === 'ß' ? 'Eszett' : a.l, a.ex].forEach((t, k) => {
        const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = 0.75; speechSynthesis.speak(u);
    });
}
function lnYear(n) {   // 1100–1999 as a year: hundreds, not thousands
    if (n < 1100 || n > 1999) return '';
    const y = lnToGerman(Math.floor(n / 100)) + 'hundert' + (n % 100 ? lnToGerman(n % 100) : '');
    return `<div class="ln-panel" style="margin:10px 0 0;padding:10px 14px;background:#fff7cc;box-shadow:none">
        <b>As a year:</b> ${lnEsc(y)} ${lnSay(y)} <span class="sm-small">(“nineteen hundred …”). Years from 2000 are said normally: zweitausend…</span></div>`;
}
function lnMake() {
    const raw = document.getElementById('lnNumIn').value.replace(/[.\s']/g, '');
    const n = parseInt(raw, 10);
    const out = document.getElementById('lnNumOut');
    if (isNaN(n) || n < 0 || n > 999999999) { out.innerHTML = '<span class="sm-no">Type a whole number from 0 to 999 999 999.</span>'; return; }
    const de = lnToGerman(n);
    out.innerHTML = `<div class="ln-big">${n.toLocaleString('de-DE')}</div>
        <div class="ln-de">${lnEsc(de)} ${lnSay(de)}</div>
        <div class="ln-say">${lnEsc(lnToSay(n))}</div>
        <div class="sm-small">Pieces: ${lnPieces(n).map(w => w.join(' + ')).join('  |  ')}</div>
        ${lnYear(n)}`;
}

// practice: hear a number
let lnQ = {n:null, max:20, ok:0, all:0, mode:'num', word:''};
function lnRange(max, btn) {
    lnQ.max = max;
    document.querySelectorAll('.ln-range').forEach(b => b.classList.toggle('active', b === btn));
    lnNew();
}
function lnPMode(m, btn) {
    lnQ.mode = m;
    document.querySelectorAll('.ln-pmode').forEach(b => b.classList.toggle('active', b === btn));
    document.getElementById('lnRanges').style.visibility = m === 'num' ? 'visible' : 'hidden';
    lnNew();
}
const LN_SPELL = ["Haus","Auto","Buch","Hund","Katze","Brot","Wasser","Tisch","Stadt","Fisch","Vogel","Zug","Jahr","Woche","Zeit","Uhr",
    "Schule","Straße","Freund","Mädchen","König","Tür","Öl","Käse","Milch","Sonne","Regen","Baum","Blume","Apfel","Kaffee","Quelle","Kuchen","Geld"];
function lnNew() {
    const res = document.getElementById('lnPRes'); res.textContent = ''; res.dataset.done = '';
    document.getElementById('lnPIn').value = '';
    if (lnQ.mode === 'num') {
        lnQ.n = Math.floor(Math.random() * (lnQ.max + 1));
        document.getElementById('lnPAsk').textContent = 'Listen, then type the number in digits.';
    } else {
        lnQ.word = LN_SPELL[Math.floor(Math.random() * LN_SPELL.length)];
        document.getElementById('lnPAsk').textContent = 'Listen to the letters, then type the word.';
    }
    document.getElementById('lnPScore').textContent = `Score: ${lnQ.ok} / ${lnQ.all}`;
    document.getElementById('lnPIn').focus();
    lnPlay();
}
function lnPlay() {
    speechSynthesis.cancel();
    if (lnQ.mode === 'num') { lnSpeak(lnToGerman(lnQ.n), null, 0.8); return; }
    [...lnQ.word.toUpperCase()].forEach(ch => {
        const u = new SpeechSynthesisUtterance(ch === 'ß' ? 'Eszett' : ch); u.lang = 'de-DE'; u.rate = 0.7; speechSynthesis.speak(u);
    });
}
function lnCheck() {
    const v = document.getElementById('lnPIn').value.trim();
    const res = document.getElementById('lnPRes');
    const ok = lnQ.mode === 'num' ? parseInt(v.replace(/[.\s]/g, ''), 10) === lnQ.n : v.toLowerCase() === lnQ.word.toLowerCase();
    if (!res.dataset.done) { lnQ.all++; if (ok) lnQ.ok++; res.dataset.done = 1; }
    const ans = lnQ.mode === 'num' ? `${lnQ.n} = ${lnToGerman(lnQ.n)}` : lnQ.word;
    res.className = ok ? 'sm-ok' : 'sm-no';
    res.textContent = (ok ? '✓ Richtig! ' : '✗ ') + ans;
    document.getElementById('lnPScore').textContent = `Score: ${lnQ.ok} / ${lnQ.all}`;
}

function buildLettNumPage() {
    document.getElementById('lnAlpha').innerHTML = LN_ALPHA.map((a, i) =>
        `<div class="ln-card" onclick="lnLetter(${i})" title="Tap to hear the letter and the word">
            <div class="ln-letter">${a.l}${a.l.length === 1 && a.l !== 'ß' ? '<small>' + a.l.toLowerCase() + '</small>' : ''}</div>
            <div class="ln-name">${lnEsc(a.name)} <b>${lnEsc(a.say)}</b></div>
            <div class="ln-snd">${lnEsc(a.snd)}</div>
            <div class="ln-ex"><b>${lnEsc(a.ex)}</b> <span class="ln-exs">${lnEsc(a.exs)}</span> · ${lnEsc(a.en)}</div>
        </div>`).join('');
    document.getElementById('lnCombos').innerHTML = LN_COMBOS.map(c =>
        `<tr><td class="ln-combo">${lnEsc(c.c)}</td><td>${lnEsc(c.snd)}</td><td>${lnSay(c.ex)}</td>
         <td class="wl-de">${lnEsc(c.ex)}</td><td class="wl-sayit"><b>${lnEsc(c.exs)}</b></td><td class="wl-en">${lnEsc(c.en)}</td></tr>`).join('');
    const numRow = r => `<tr><td class="ln-n">${typeof r[0] === 'number' ? r[0].toLocaleString('de-DE') : r[0]}</td><td>${lnSay(r[1])}</td>
        <td class="wl-de">${lnEsc(r[1])}</td><td class="wl-sayit"><b>${lnEsc(r[2])}</b></td>${r[3] ? `<td class="wl-en">${lnEsc(r[3])}</td>` : ''}</tr>`;
    document.getElementById('lnNums').innerHTML = LN_NUM.map(numRow).join('');
    document.getElementById('lnTens').innerHTML = LN_TENS.map(numRow).join('');
    document.getElementById('lnOrd').innerHTML = LN_ORD.map(numRow).join('');
    document.getElementById('lnRules').innerHTML = LN_RULES.map(r => `<li>${r}</li>`).join('');
    document.getElementById('lnNumIn').value = '1987'; lnMake();
}
