// 12-week plan to B1 + Grammar tab + Tests tab.  Data: GRAMMAR (grammar.js), TESTS (tests.js), TOP2500 (wordlists.js).
// Progress is saved in this browser (localStorage 'deutsch_b1plan').

const PL_RES = {
  nicos:   {name:"DW Nicos Weg (A1 → A2 → B1 video course)", url:"https://learngerman.dw.com/en/overview", note:"Free. Short episodes with exercises; one level per phase."},
  easy:    {name:"Easy German (YouTube)", url:"https://www.youtube.com/@EasyGerman", note:"Street interviews; start with the 'Super Easy German' episodes."},
  nl:      {name:"nachrichtenleicht.de", url:"https://www.nachrichtenleicht.de", note:"News in easy German (A2–B1), new texts every week, with audio."},
  dwnews:  {name:"DW slow news (Langsam gesprochene Nachrichten)", url:"https://learngerman.dw.com/en/overview", note:"Daily news read slowly, with the text. B1 listening."},
  slow:    {name:"Slow German podcast", url:"https://slowgerman.com", note:"Everyday topics spoken slowly, with transcripts."},
  goethe:  {name:"Goethe-Institut exam practice", url:"https://www.goethe.de/en/spr/kup/prf.html", note:"Official free practice tests for Goethe-Zertifikat A1, A2, B1."},
  tandem:  {name:"Tandem / HelloTalk apps", url:"https://www.tandem.net", note:"Free speaking partners: you help with English, they help with German."}
};

const PL_ROUTINE = [
  {k:"words",   t:"Words · 30 min",     d:"This week's words: say each one aloud, tick the ones you know."},
  {k:"grammar", t:"Grammar · 40 min",   d:"Today's lesson + check, then write 5 sentences of your own."},
  {k:"listen",  t:"Listening · 45 min", d:"The week's listening: once with subtitles, once without."},
  {k:"read",    t:"Read aloud · 20 min",d:"Read a short text aloud (the week's reading or a lesson's examples)."},
  {k:"output",  t:"Write / speak · 30 min", d:"The week's writing or speaking task. Record yourself."},
  {k:"review",  t:"Review · 15 min",    d:"Yesterday's words and mistakes."}
];

const PLAN = [
 {n:1, lvl:"A1", title:"Sounds, me and my day", goal:"Read any German word aloud. Introduce yourself.", words:[1,160], g:["g1","g2","g3"],
  listen:["nicos","easy"], read:"Letters & Numbers → Alphabet and Letter combos (read every example aloud).",
  write:"10 sentences about yourself: name, country, city, languages, job, hobbies.", speak:"Introduce yourself in 1 minute, every day. Record day 1 and day 7 and compare.",
  app:"Letters & Numbers tab: Alphabet + Letter combos + numbers 0–20."},
 {n:2, lvl:"A1", title:"Things, family, saying no", goal:"Name things with der/die/das, talk about family, say what you have and don't have.", words:[161,325], g:["g4","g5","g6"],
  listen:["nicos"], read:"Nicos Weg episode texts; Flashcards set G4 (People & Body).",
  write:"Describe your family and your room (8–10 sentences, use ein/kein and accusative).", speak:"Describe 3 photos on your phone: Das ist… Ich sehe einen/eine/ein…",
  app:"Flashcards G4 and G6; Story Method Part 1."},
 {n:3, lvl:"A1", title:"Can, must, want · daily routine", goal:"Talk about your daily routine and what you can / must / want to do.", words:[326,490], g:["g7","g8","g9"],
  listen:["nicos","easy"], read:"A Nicos Weg episode transcript, read aloud twice.",
  write:"Your daily routine with times and separable verbs (aufstehen, anfangen, einkaufen…).", speak:"Explain your week: Am Montag muss ich… Am Wochenende will ich…",
  app:"Letters & Numbers → Numbers: practise clock times; Practice 0–100."},
 {n:4, lvl:"A1", title:"Time, places, requests → A1 test", goal:"Make appointments, order, ask for things politely. Pass the A1 test.", words:[491,650], g:["g10","g11","g12"],
  listen:["nicos"], read:"Goethe A1 practice test: reading part.",
  write:"Short messages: cancel an appointment, invite a friend, ask for information (30–40 words each).", speak:"Role-play: bakery, train ticket, doctor's appointment.",
  app:"Sunday: A1 test in the Tests tab.", test:"A1"},
 {n:5, lvl:"A2", title:"To whom? and the past", goal:"Use the dative and tell what you did (Perfekt).", words:[651,815], g:["g13","g14","g15"],
  listen:["nicos","easy"], read:"nachrichtenleicht: 1 short article every two days.",
  write:"What did you do last weekend? (8–10 sentences, Perfekt).", speak:"Tell a friend about your last trip, 1–2 minutes.",
  app:"Word Lists → G3 Daily Life Verbs (★ words)."},
 {n:6, lvl:"A2", title:"Because, that, if", goal:"Join sentences with weil / dass / wenn / ob and tell longer stories in the past.", words:[816,980], g:["g16","g17"],
  listen:["nicos","slow"], read:"nachrichtenleicht: 1 article every day, note 5 new words.",
  write:"Email to a friend: why you are learning German, what is hard, what you will do next (weil / dass).", speak:"Give reasons: Ich lerne Deutsch, weil…  Ich glaube, dass…",
  app:"Grammar checks for g15–g17 until all correct."},
 {n:7, lvl:"A2", title:"Describing and comparing", goal:"Describe people, things and places; compare options.", words:[981,1140], g:["g18","g19","g20"],
  listen:["easy","slow"], read:"nachrichtenleicht + one Easy German transcript.",
  write:"Compare two cities (or phones, jobs): which is better and why (comparative + adjective endings).", speak:"Shopping role-play: ask about size, colour, price; compare two items.",
  app:"Word Lists → G8 Adjectives & Colors (★ words)."},
 {n:8, lvl:"A2", title:"Polite and past → A2 test", goal:"Handle everyday situations politely. Pass the A2 test.", words:[1141,1300], g:["g21","g22"],
  listen:["nicos","easy"], read:"Goethe A2 practice test: reading part.",
  write:"Formal email (60–80 words): sick note, complaint, or request for information.", speak:"Plan an event with a partner (suggest, agree, disagree).",
  app:"Sunday: A2 test in the Tests tab. Start one tandem conversation per week from now on.", test:"A2"},
 {n:9, lvl:"B1", title:"Stories and descriptions", goal:"Understand and write stories (Präteritum); describe with relative clauses.", words:[1301,1600], g:["g23","g24"],
  listen:["nicos","dwnews"], read:"A short story or fairy tale (Märchen) in German, 2 pages a day.",
  write:"Write a story about a day you will never forget (Präteritum, 120 words).", speak:"Tandem: tell your life story in 3 minutes.",
  app:"Tandem / HelloTalk: 2 conversations this week."},
 {n:10, lvl:"B1", title:"Processes, plans, purpose", goal:"Explain how things are done (passive) and why (um … zu, damit).", words:[1601,1900], g:["g25","g26"],
  listen:["dwnews","slow"], read:"nachrichtenleicht + DW slow news text every day.",
  write:"Explain a process from your field (how something is made / tested) using the passive, 100 words.", speak:"Describe your job or studies and your plans: Ich habe vor, … um … zu …",
  app:"Grammar checks g23–g26 until all correct."},
 {n:11, lvl:"B1", title:"Opinions and arguments", goal:"Give and defend an opinion; talk about wishes and hypotheses.", words:[1901,2200], g:["g27","g28"],
  listen:["dwnews","easy"], read:"Read 3 forum posts or comments per day on a topic you like (e.g. on nachrichtenleicht topics).",
  write:"Forum post: opinion, two reasons, counter-argument, conclusion (100 words) — 3 different topics this week.", speak:"3-minute presentation on 'Social media' or 'Living abroad', record and time it.",
  app:"Goethe B1 practice test: Sprechen part with a tandem partner."},
 {n:12, lvl:"B1", title:"Polish → B1 test", goal:"Fix remaining gaps. Pass the B1 test, then book the real exam.", words:[2201,2500], g:["g29","g30","g31"],
  listen:["dwnews","goethe"], read:"Goethe B1 practice test: all reading parts under time.",
  write:"Two B1 writing tasks under time (informal email + forum opinion).", speak:"Full B1 speaking mock: plan together + presentation + questions.",
  app:"Sunday: B1 test in the Tests tab. If you pass, book the Goethe/telc B1 exam.", test:"B1"}
];

// ── state ──
const PL_KEY = 'deutsch_b1plan';
let pl = Object.assign({start:'2026-12-28', days:{}, known:{}, lessons:{}, tests:{}, wtests:{}, week:null}, JSON.parse(localStorage.getItem(PL_KEY) || '{}'));
const plSave = () => localStorage.setItem(PL_KEY, JSON.stringify(pl));
const plEsc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const PL_DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function plToday() {   // [week 1..12 or 0/13, day 0..6]
    const s = new Date(pl.start + 'T00:00:00'), now = new Date(); now.setHours(0,0,0,0);
    const d = Math.floor((now - s) / 86400000);
    if (d < 0) return [0, 0];
    return [Math.min(13, Math.floor(d / 7) + 1), d % 7];
}
function plWeekDate(n, day) {
    const d = new Date(pl.start + 'T00:00:00'); d.setDate(d.getDate() + (n - 1) * 7 + (day || 0));
    return d.toLocaleDateString('en-GB', {day:'numeric', month:'short'});
}
function plWords(w) { return TOP2500.slice(w.words[0] - 1, w.words[1]); }
function plSay(t) { return `<button class="wl-say" onclick="event.stopPropagation();wlSpeak(this.dataset.t,this)" data-t="${plEsc(t)}">🔊</button>`; }
function plWeekDone(w) {
    let n = 0; for (let d = 0; d < 7; d++) for (const r of PL_ROUTINE) if (pl.days[`w${w.n}d${d}${r.k}`]) n++;
    return n / (7 * PL_ROUTINE.length);
}

// ── Plan tab ──
function plSetStart() {
    const v = document.getElementById('plStart').value;
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) { pl.start = v; plSave(); renderPlan(); }
}
function plPick(n) { pl.week = n; plSave(); renderPlan(); }
function plTick(key, el) { if (el.checked) pl.days[key] = 1; else delete pl.days[key]; plSave(); renderPlanSide(); renderPlanChips(); }
function plKnow(de, el) { if (el.checked) pl.known[de] = 1; else delete pl.known[de]; plSave(); plWordCount(); renderPlanSide(); }
let plWordView = {show:'all', en:false, open:false};
function plWordSet(k, v) { plWordView[k] = v; renderPlanWords(); }

function renderPlanChips() {
    const [tw] = plToday();
    document.getElementById('plChips').innerHTML = PLAN.map(w => {
        const done = plWeekDone(w);
        return `<button class="pl-chip pl-${w.lvl} ${w.n === pl.week ? 'active' : ''} ${w.n === tw ? 'today' : ''}" onclick="plPick(${w.n})">
            <b>W${w.n}</b><span>${w.lvl}${w.test ? ' · test' : ''}</span><i style="width:${Math.round(done * 100)}%"></i></button>`;
    }).join('');
}
function renderPlanSide() {
    const [tw, td] = plToday();
    const totalTicks = PLAN.length * 7 * PL_ROUTINE.length;
    const ticks = Object.keys(pl.days).length;
    const known = Object.keys(pl.known).length;
    const lessons = Object.keys(pl.lessons).length;
    const t = lvl => pl.tests[lvl] ? `${pl.tests[lvl].pct}% ${pl.tests[lvl].pct >= 60 ? '✓' : '✗'}` : '—';
    const bar = (v, max) => `<div class="pl-bar"><i style="width:${Math.min(100, Math.round(v / max * 100))}%"></i></div>`;
    let today = '';
    if (tw >= 1 && tw <= 12) {
        today = `<div class="pl-side-h">Today · week ${tw}, ${PL_DAYS[td]}</div>` + PL_ROUTINE.map(r => {
            const key = `w${tw}d${td}${r.k}`;
            return `<label class="pl-today"><input type="checkbox" ${pl.days[key] ? 'checked' : ''} onchange="plTick('${key}',this)"> ${plEsc(r.t)}</label>`;
        }).join('');
    } else today = `<div class="pl-side-h">${tw === 0 ? 'Plan starts ' + plWeekDate(1) : 'Plan finished — book your exam!'}</div>`;
    document.getElementById('plSide').innerHTML = today + `
        <div class="pl-side-h" style="margin-top:16px">Progress</div>
        <div class="pl-stat">Daily tasks <b>${ticks} / ${totalTicks}</b>${bar(ticks, totalTicks)}</div>
        <div class="pl-stat">Words known <b>${known} / 2500</b>${bar(known, 2500)}</div>
        <div class="pl-stat">Grammar lessons <b>${lessons} / ${GRAMMAR.length}</b>${bar(lessons, GRAMMAR.length)}</div>
        <div class="pl-stat">Level tests <b>A1 ${t('A1')} · A2 ${t('A2')} · B1 ${t('B1')}</b></div>
        <div class="pl-side-h" style="margin-top:16px">Start date</div>
        <div class="wl-bar"><input id="plStart" type="date" value="${pl.start}" style="width:150px"><button class="wl-go" onclick="plSetStart()">Apply</button></div>
        <div class="sm-small">Week 1 starts on this day. 12 weeks · about 3 hours a day.</div>`;
}
function plWordCount() {
    const w = PLAN[pl.week - 1], ws = plWords(w);
    const k = ws.filter(r => pl.known[r[0]]).length;
    const el = document.getElementById('plWordCount'); if (el) el.textContent = `${k} / ${ws.length} known`;
}
function renderPlanWords() {
    const box = document.getElementById('plWordBox'); if (!box) return;
    if (!plWordView.open) { box.innerHTML = ''; return; }
    const w = PLAN[pl.week - 1];
    let ws = plWords(w);
    if (plWordView.show === 'todo') ws = ws.filter(r => !pl.known[r[0]]);
    box.innerHTML = `<div class="wl-bar">
            <div class="wl-seg"><button class="${plWordView.show === 'all' ? 'active' : ''}" onclick="plWordSet('show','all')">All</button><button class="${plWordView.show === 'todo' ? 'active' : ''}" onclick="plWordSet('show','todo')">Not known yet</button></div>
            <div class="wl-seg"><button class="${!plWordView.en ? 'active' : ''}" onclick="plWordSet('en',false)">English hidden</button><button class="${plWordView.en ? 'active' : ''}" onclick="plWordSet('en',true)">English shown</button></div>
            <span class="wl-count">${ws.length} words · tap a blurred meaning to check</span></div>
        <div class="wl-box" style="height:420px"><table class="wl-table"><thead><tr><th>Rank</th><th>Known</th><th></th><th>German</th><th>Say it</th><th>English</th></tr></thead><tbody>
        ${ws.map(r => `<tr><td class="wl-n">${r[3]}</td><td><input type="checkbox" ${pl.known[r[0]] ? 'checked' : ''} onchange="plKnow(this.dataset.w,this)" data-w="${plEsc(r[0])}"></td>
            <td>${plSay(r[0])}</td><td class="wl-de">${plEsc(r[0])}</td><td class="wl-sayit">${wlPron(r[4], r[5])}</td>
            <td class="wl-en ${plWordView.en ? '' : 'pl-blur'}" onclick="this.classList.remove('pl-blur')">${plEsc(r[2])}</td></tr>`).join('')}
        </tbody></table></div>`;
}
function plToggleWords() { plWordView.open = !plWordView.open; document.getElementById('plWordBtn').textContent = plWordView.open ? 'Hide words' : 'Study the words'; renderPlanWords(); }

// weekly word test: 20 questions from this week's words
let plWT = null;
function plStartWT() {
    const ws = plWords(PLAN[pl.week - 1]);
    const pick = [...ws].sort(() => Math.random() - 0.5).slice(0, 20);
    plWT = pick.map(r => {
        const others = ws.filter(x => x[2] !== r[2]).sort(() => Math.random() - 0.5).slice(0, 3).map(x => x[2]);
        return {r, opts:[...others, r[2]].sort(() => Math.random() - 0.5), ans:null};
    });
    renderWT();
}
function plWTAnswer(i, j) { if (plWT[i].ans !== null) return; plWT[i].ans = j; renderWT(); }
function renderWT() {
    const box = document.getElementById('plWTBox');
    if (!plWT) { box.innerHTML = ''; return; }
    const done = plWT.filter(q => q.ans !== null).length, ok = plWT.filter(q => q.ans !== null && q.opts[q.ans] === q.r[2]).length;
    if (done === plWT.length) {
        const pct = Math.round(ok / plWT.length * 100);
        if (!pl.wtests[pl.week] || pct > pl.wtests[pl.week]) { pl.wtests[pl.week] = pct; plSave(); }
    }
    box.innerHTML = `<div class="pl-wt-head">Word test: ${ok} / ${done} correct${done === plWT.length ? ` — ${Math.round(ok / plWT.length * 100)}% ${ok / plWT.length >= 0.8 ? '✓ great' : '· aim for 80%'}` : ''}
        <button class="sm-btn" onclick="plStartWT()">New test</button></div>
        <div class="pl-wt">${plWT.map((q, i) => `<div class="pl-wtq"><div><b>${i + 1}. ${plEsc(q.r[0])}</b> ${plSay(q.r[0])}</div>
        ${q.opts.map((o, j) => {
            let cls = '';
            if (q.ans !== null) { if (o === q.r[2]) cls = 'ok'; else if (j === q.ans) cls = 'no'; }
            return `<button class="pl-opt ${cls}" onclick="plWTAnswer(${i},${j})">${plEsc(o)}</button>`;
        }).join('')}</div>`).join('')}</div>`;
}

function renderPlan() {
    const [tw] = plToday();
    if (!pl.week) pl.week = tw >= 1 && tw <= 12 ? tw : 1;
    plWT = null;
    renderPlanChips(); renderPlanSide();
    const w = PLAN[pl.week - 1];
    const lessons = w.g.map(id => GRAMMAR.find(x => x.id === id));
    const res = k => `<a class="pl-res" href="${PL_RES[k].url}" target="_blank"><b>${plEsc(PL_RES[k].name)}</b><span>${plEsc(PL_RES[k].note)}</span></a>`;
    const grid = PL_ROUTINE.map(r => `<tr><td class="pl-rt">${plEsc(r.t)}<div class="sm-small">${plEsc(r.d)}</div></td>${PL_DAYS.map((d, i) => {
        const key = `w${w.n}d${i}${r.k}`;
        return `<td><input type="checkbox" ${pl.days[key] ? 'checked' : ''} onchange="plTick('${key}',this)"></td>`;
    }).join('')}</tr>`).join('');
    document.getElementById('plMain').innerHTML = `
        <div class="pl-week-h"><span class="pl-lvl pl-${w.lvl}">${w.lvl}</span> Week ${w.n} · ${plEsc(w.title)}
            <span class="sm-small" style="margin-left:auto">${plWeekDate(w.n)} – ${plWeekDate(w.n, 6)}</span></div>
        <div class="pl-goal">Goal: ${plEsc(w.goal)}</div>

        <div class="pl-sec"><div class="section-label">Grammar</div>
            ${lessons.map(l => `<div class="pl-row">${pl.lessons[l.id] ? '✅' : '⬜'} <a href="#" onclick="grOpen('${l.id}');return false">${plEsc(l.title)}</a></div>`).join('')}</div>

        <div class="pl-sec"><div class="section-label">Words · rank ${w.words[0]}–${w.words[1]} (${w.words[1] - w.words[0] + 1} words, about ${Math.ceil((w.words[1] - w.words[0] + 1) / 6)} a day)</div>
            <div class="wl-bar"><button class="wl-go" id="plWordBtn" onclick="plToggleWords()">${plWordView.open ? 'Hide words' : 'Study the words'}</button>
                <button class="sm-btn" onclick="plStartWT()">Weekly word test (20)</button>
                <span class="wl-count" id="plWordCount"></span>${pl.wtests[w.n] ? `<span class="sm-small">best test: ${pl.wtests[w.n]}%</span>` : ''}</div>
            <div id="plWordBox"></div><div id="plWTBox"></div></div>

        <div class="pl-sec"><div class="section-label">Listening</div><div class="pl-resrow">${w.listen.map(res).join('')}</div>
            <div class="pl-row"><b>Reading:</b> ${plEsc(w.read)}</div></div>

        <div class="pl-sec pl-two"><div><div class="section-label">Writing task</div><div class="pl-row">${plEsc(w.write)}</div></div>
            <div><div class="section-label">Speaking task</div><div class="pl-row">${plEsc(w.speak)}</div></div></div>

        <div class="pl-sec"><div class="section-label">In this app</div><div class="pl-row">${plEsc(w.app)}</div>
            ${w.test ? `<button class="wl-go" style="margin-top:8px" onclick="tsOpen('${w.test}')">Take the ${w.test} test →</button>` : ''}</div>

        <div class="pl-sec"><div class="section-label">Daily checklist</div>
            <table class="pl-grid"><thead><tr><th></th>${PL_DAYS.map((d, i) => `<th>${d}<div class="sm-small">${plWeekDate(w.n, i)}</div></th>`).join('')}</tr></thead><tbody>${grid}</tbody></table>
            <div class="sm-small">Sunday: lighter day — weekly word test, a film or series in German, rest.</div></div>`;
    plWordCount(); renderPlanWords();
}

// ── Grammar tab ──
let grCur = null;
function grOpen(id) {
    grCur = id;
    showPage('grammar', document.querySelector('nav a[data-page="grammar"]'));
    renderGrammar();
    window.scrollTo(0, 0);
}
function grAnswer(i, j) {
    const l = GRAMMAR.find(x => x.id === grCur);
    const box = document.getElementById('grq' + i);
    if (box.dataset.done) return;
    box.dataset.done = 1;
    box.querySelectorAll('.pl-opt').forEach((b, k) => { if (k === l.check[i].a) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
    box.querySelectorAll('.pl-opt')[j].classList.add('picked');
    const right = [...document.querySelectorAll('.gr-q')].filter(q => q.dataset.done && q.querySelector('.pl-opt.picked.ok')).length;
    const done = [...document.querySelectorAll('.gr-q')].filter(q => q.dataset.done).length;
    document.getElementById('grScore').textContent = `${right} / ${done} correct`;
    if (done === l.check.length && right === done) { pl.lessons[l.id] = 1; plSave(); renderGrammarList(); document.getElementById('grScore').textContent += ' — lesson done ✅'; }
}
function grMarkDone() { pl.lessons[grCur] = 1; plSave(); renderGrammarList(); renderGrammar(); }
function renderGrammarList() {
    let html = '';
    ['A1','A2','B1'].forEach(lv => {
        html += `<div class="gr-lvl pl-${lv}">${lv}</div>` + GRAMMAR.filter(l => l.lvl === lv).map(l =>
            `<a href="#" class="gr-item ${l.id === grCur ? 'active' : ''}" onclick="grCur='${l.id}';renderGrammar();return false">
                ${pl.lessons[l.id] ? '✅' : '<span class="gr-dot"></span>'} <span>${plEsc(l.title)}</span><small>W${l.wk}</small></a>`).join('');
    });
    document.getElementById('grList').innerHTML = html;
}
function renderGrammar() {
    if (!grCur) grCur = GRAMMAR[0].id;
    renderGrammarList();
    const l = GRAMMAR.find(x => x.id === grCur), i = GRAMMAR.indexOf(l);
    const table = l.table ? `<table class="gr-table"><thead><tr>${l.table.head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${l.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    document.getElementById('grMain').innerHTML = `
        <div class="pl-week-h"><span class="pl-lvl pl-${l.lvl}">${l.lvl}</span> ${plEsc(l.title)}<span class="sm-small" style="margin-left:auto">plan week ${l.wk}</span></div>
        <ul class="gr-points">${l.points.map(p => `<li>${p}</li>`).join('')}</ul>
        ${table}
        <div class="section-label" style="margin-top:16px">Examples</div>
        ${l.ex.map(e => `<div class="gr-ex">${plSay(e[0])}<div><b>${plEsc(e[0])}</b><div class="sm-small">${plEsc(e[1])}</div></div></div>`).join('')}
        <div class="section-label" style="margin-top:16px">Check <span id="grScore" style="text-transform:none;letter-spacing:0;margin-left:8px"></span></div>
        ${l.check.map((q, qi) => `<div class="gr-q" id="grq${qi}"><div><b>${qi + 1}.</b> ${plEsc(q.q)}</div>
            ${q.o.map((o, j) => `<button class="pl-opt" onclick="grAnswer(${qi},${j})">${plEsc(o)}</button>`).join('')}</div>`).join('')}
        <div class="wl-bar" style="margin-top:14px">
            <button class="sm-btn" ${i === 0 ? 'disabled' : ''} onclick="grCur='${GRAMMAR[Math.max(0, i - 1)].id}';renderGrammar()">← Previous</button>
            <button class="sm-btn" onclick="grMarkDone()">${pl.lessons[l.id] ? 'Done ✅' : 'Mark as done'}</button>
            <button class="sm-btn" ${i === GRAMMAR.length - 1 ? 'disabled' : ''} onclick="grCur='${GRAMMAR[Math.min(GRAMMAR.length - 1, i + 1)].id}';renderGrammar()">Next →</button>
            <span class="sm-small">All 4 checks right marks the lesson done.</span></div>`;
}

// ── Tests tab ──
let tsCur = 'A1', tsAns = {}, tsSubmitted = false, tsSelf = {};
function tsOpen(lvl) { showPage('tests', document.querySelector('nav a[data-page="tests"]')); tsPick(lvl); window.scrollTo(0, 0); }
function tsPick(lvl) {
    tsCur = lvl; tsAns = {}; tsSubmitted = false; tsSelf = {};
    document.querySelectorAll('.ts-lvl').forEach(b => b.classList.toggle('active', b.dataset.v === lvl));
    renderTest();
}
function tsChoose(key, j) { if (tsSubmitted) return; tsAns[key] = j; renderTest(); }
let tsVoices = null;
function tsListen(si) {
    const part = TESTS[tsCur].hoeren[si];
    const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.startsWith('de'));
    speechSynthesis.cancel();
    part.lines.forEach(([who, text]) => {
        const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = tsCur === 'B1' ? 0.95 : 0.85;
        if (vs.length > 1) u.voice = who === 'A' ? vs[0] : vs[1]; else u.pitch = who === 'A' ? 1.15 : 0.8;
        speechSynthesis.speak(u);
    });
}
function tsQs(qs, prefix) {
    return qs.map((q, i) => {
        const key = prefix + i, a = tsAns[key];
        return `<div class="gr-q"><div><b>${i + 1}.</b> ${plEsc(q.q)}</div>${q.o.map((o, j) => {
            let cls = a === j ? 'picked' : '';
            if (tsSubmitted) { if (j === q.a) cls += ' ok'; else if (a === j) cls += ' no'; }
            return `<button class="pl-opt ${cls}" onclick="tsChoose('${key}',${j})">${plEsc(o)}</button>`;
        }).join('')}</div>`;
    }).join('');
}
function tsSelfTick(k, el) { tsSelf[k] = el.checked; renderTestScore(); }
function tsSubmit() { tsSubmitted = true; renderTest(); document.getElementById('tsScore').scrollIntoView({behavior:'smooth', block:'center'}); }
function tsScoreCalc() {
    const T = TESTS[tsCur];
    let auto = 0, autoMax = 0;
    T.lesen.forEach((p, pi) => p.qs.forEach((q, i) => { autoMax++; if (tsAns['L' + pi + '_' + i] === q.a) auto++; }));
    T.hoeren.forEach((p, pi) => p.qs.forEach((q, i) => { autoMax++; if (tsAns['H' + pi + '_' + i] === q.a) auto++; }));
    T.grammatik.forEach((q, i) => { autoMax++; if (tsAns['G' + i] === q.a) auto++; });
    const selfMax = T.schreiben.check.length + T.sprechen.check.length;
    const self = Object.values(tsSelf).filter(Boolean).length;
    return {auto, autoMax, self, selfMax, pct: Math.round((auto + self) / (autoMax + selfMax) * 100)};
}
function renderTestScore() {
    const el = document.getElementById('tsScore'); if (!el) return;
    if (!tsSubmitted) { el.innerHTML = ''; return; }
    const s = tsScoreCalc();
    el.innerHTML = `<div class="ts-score ${s.pct >= 60 ? 'pass' : 'fail'}">
        <div class="ln-big">${s.pct}%</div>
        <div>Reading + listening + grammar: <b>${s.auto} / ${s.autoMax}</b> · Writing + speaking (your checklist): <b>${s.self} / ${s.selfMax}</b></div>
        <div>${s.pct >= 60 ? `✓ Passed ${tsCur} (60% needed).` : `Not yet — 60% needed. Go back over the lessons for the questions you missed.`}</div>
        <button class="wl-go" onclick="tsSave()">Save this result</button> <span class="sm-small">Tick the writing and speaking checklists honestly first.</span></div>`;
}
function tsSave() {
    const s = tsScoreCalc();
    if (!pl.tests[tsCur] || s.pct > pl.tests[tsCur].pct) pl.tests[tsCur] = {pct: s.pct, date: new Date().toISOString().slice(0, 10)};
    plSave(); renderTestScore();
    const el = document.getElementById('tsScore'); el.insertAdjacentHTML('beforeend', '<div class="sm-ok" style="margin-top:6px">Saved. Best result shows on the Plan tab.</div>');
}
function renderTest() {
    const T = TESTS[tsCur];
    const best = pl.tests[tsCur] ? `Best so far: ${pl.tests[tsCur].pct}% (${pl.tests[tsCur].date})` : 'Not taken yet';
    const lesen = T.lesen.map((p, pi) => `<div class="ts-part"><div class="ts-ph">${plEsc(p.title)}</div><div class="ts-text">${plEsc(p.text).replace(/\n/g, '<br>')}</div>${tsQs(p.qs, 'L' + pi + '_')}</div>`).join('');
    const hoeren = T.hoeren.map((p, pi) => `<div class="ts-part"><div class="ts-ph">${plEsc(p.title)}</div>
        <button class="wl-go" onclick="tsListen(${pi})">▶ Play (you may play it twice)</button>
        ${tsSubmitted ? `<div class="ts-text" style="margin-top:8px">${p.lines.map(l => `<b>${l[0]}:</b> ${plEsc(l[1])}`).join('<br>')}</div>` : '<div class="sm-small" style="margin:6px 0">The transcript appears after you check your answers.</div>'}
        ${tsQs(p.qs, 'H' + pi + '_')}</div>`).join('');
    const selfBlock = (k, part, title, isWrite) => `<div class="ts-part"><div class="ts-ph">${title}</div>
        ${isWrite ? `<div class="pl-row"><b>Task:</b> ${plEsc(part.task)}</div><textarea class="sm-mine" style="min-height:140px" placeholder="Write your answer here (saved only while the page is open)"></textarea>`
                  : `<ol class="gr-points">${part.tasks.map(t => `<li>${plEsc(t)}</li>`).join('')}</ol><div class="sm-small">Say your answers aloud and record them on your phone.</div>`}
        <details class="ts-model"><summary>Show model answer</summary><div class="ts-text">${plEsc(part.model).replace(/\n/g, '<br>')} ${plSay(part.model)}</div></details>
        <div class="section-label" style="margin-top:10px">Your checklist (1 point each, tick honestly)</div>
        ${part.check.map((c, i) => `<label class="pl-today"><input type="checkbox" ${tsSelf[k + i] ? 'checked' : ''} onchange="tsSelfTick('${k + i}',this)"> ${plEsc(c)}</label>`).join('')}</div>`;
    document.getElementById('tsMain').innerHTML = `
        <div class="pl-week-h"><span class="pl-lvl pl-${tsCur}">${tsCur}</span> ${plEsc(T.title)}<span class="sm-small" style="margin-left:auto">${best}</span></div>
        <div class="sm-note" style="margin-bottom:12px">Like the real exam: <b>Lesen</b> (reading), <b>Hören</b> (listening), plus grammar &amp; words, <b>Schreiben</b> (writing) and <b>Sprechen</b> (speaking). Pass mark 60%. Take it without help, then check.</div>
        <div class="section-label">1 · Lesen (reading)</div>${lesen}
        <div class="section-label">2 · Hören (listening)</div>${hoeren}
        <div class="section-label">3 · Grammar &amp; words</div><div class="ts-part">${tsQs(T.grammatik, 'G')}</div>
        <div class="section-label">4 · Schreiben (writing)</div>${selfBlock('W', T.schreiben, 'Writing', true)}
        <div class="section-label">5 · Sprechen (speaking)</div>${selfBlock('S', T.sprechen, 'Speaking', false)}
        <div class="wl-bar" style="margin-top:10px"><button class="wl-go" onclick="tsSubmit()">${tsSubmitted ? 'Checked ✓' : 'Check my answers'}</button>
            <button class="sm-btn" onclick="tsPick('${tsCur}')">Start again</button></div>
        <div id="tsScore"></div>`;
    renderTestScore();
}

function buildPlanPages() { renderPlan(); renderGrammar(); renderTest(); }
