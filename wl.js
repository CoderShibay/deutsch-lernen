// Top 1000 + Word Lists tabs. Data in wordlists.js (TOP1000, WORD_CATS), built by tools/build_wordlists.py
const WL_POS = {noun:'noun',verb:'verb',adj:'adjective',adv:'adverb',pron:'pronoun',det:'determiner',article:'article',prep:'preposition',
    conj:'conjunction',num:'number',intj:'interjection',phrase:'phrase',proverb:'proverb',particle:'particle',contraction:'contraction',postp:'postposition'};
const wlEsc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const wl = {
    top:  {order:'most', q:''},
    cats: {cat:Object.keys(WORD_CATS)[0], order:'most', show:'all', q:''}
};
function wlSpeak(t, btn) {
    const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = 0.8;
    if (btn) { btn.classList.add('playing'); u.onend = () => btn.classList.remove('playing'); }
    speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function wlPron(resp, ipa) {
    if (!resp) return '';
    return ipa ? `<b>${wlEsc(resp)}</b><div class="wl-ipa">${wlEsc(ipa)}</div>`
               : `<b>≈ ${wlEsc(resp)}</b><div class="wl-ipa">guessed from spelling</div>`;
}
function wlMatch(r, q) { if (!q) return true; q = q.toLowerCase(); return r[0].toLowerCase().includes(q) || r[2].toLowerCase().includes(q); }
function wlRow(r, i, star) {
    const inTop = r[3] > 0 && r[3] <= 1000;
    return `<tr class="${star && inTop ? 'wl-in' : ''}">
        <td class="wl-n">${i}</td>
        ${star ? `<td class="wl-star">${inTop ? '★ <span>#' + r[3] + '</span>' : ''}</td>` : ''}
        <td><button class="wl-say" onclick="wlSpeak(this.dataset.t,this)" data-t="${wlEsc(r[0])}">🔊</button></td>
        <td class="wl-de">${wlEsc(r[0])}</td>
        <td class="wl-sayit">${wlPron(r[4], r[5])}</td>
        <td class="wl-pos">${WL_POS[r[1]] || r[1]}</td>
        <td class="wl-en">${wlEsc(r[2])}</td></tr>`;
}
function wlSeg(group, val) {   // one-tap segmented buttons
    document.querySelectorAll(`[data-wlg="${group}"]`).forEach(b => b.classList.toggle('active', b.dataset.v === val));
}
function wlChip(id, q, clearFn) {
    document.getElementById(id).innerHTML = q ? `<span class="wl-chip">“${wlEsc(q)}” <button onclick="${clearFn}()">×</button></span>` : '';
}

// ── Top 1000 ──
function wlTopSet(k, v) { wl.top[k] = v; wlSeg('top-' + k, v); wlRenderTop(); }
function wlTopSearch() { wl.top.q = document.getElementById('wlTopQ').value.trim(); wlRenderTop(); }
function wlTopClear() { wl.top.q = ''; document.getElementById('wlTopQ').value = ''; wlRenderTop(); }
function wlRenderTop() {
    let rows = TOP1000.map(r => r);
    if (wl.top.order === 'least') rows.reverse();
    rows = rows.filter(r => wlMatch(r, wl.top.q));
    document.getElementById('wlTopBody').innerHTML = rows.map(r => wlRow(r, r[3], false)).join('');
    document.getElementById('wlTopCount').textContent = rows.length + ' of 1000';
    wlChip('wlTopChip', wl.top.q, 'wlTopClear');
}

// ── Word Lists ──
function wlCatSet(k, v) { wl.cats[k] = v; wlSeg('cat-' + k, v); wlRenderCats(); }
function wlCatSearch() { wl.cats.q = document.getElementById('wlCatQ').value.trim(); wlRenderCats(); }
function wlCatClear() { wl.cats.q = ''; document.getElementById('wlCatQ').value = ''; wlRenderCats(); }
function wlRenderCats() {
    const all = WORD_CATS[wl.cats.cat];
    let rows = all.map((r, i) => [r, i + 1]);
    if (wl.cats.order === 'least') rows.reverse();
    const inTop = r => r[3] > 0 && r[3] <= 1000;
    if (wl.cats.show === 'top') rows = rows.filter(x => inTop(x[0]));
    if (wl.cats.show === 'rest') rows = rows.filter(x => !inTop(x[0]));
    rows = rows.filter(x => wlMatch(x[0], wl.cats.q));
    document.getElementById('wlCatBody').innerHTML = rows.map(x => wlRow(x[0], x[1], true)).join('');
    const nTop = all.filter(inTop).length;
    document.getElementById('wlCatCount').textContent = `${rows.length} shown · ${all.length} words · ★ ${nTop} in the top 1000`;
    wlChip('wlCatChip', wl.cats.q, 'wlCatClear');
}

function buildWordListPages() {
    document.getElementById('wlCatRow').innerHTML = Object.keys(WORD_CATS).map(k =>
        `<button class="set-btn" data-wlg="cat-cat" data-v="${wlEsc(k)}" onclick="wlCatSet('cat',this.dataset.v)">${wlEsc(k)}</button>`).join('');
    wlSeg('cat-cat', wl.cats.cat);
    wlRenderTop(); wlRenderCats();
}
