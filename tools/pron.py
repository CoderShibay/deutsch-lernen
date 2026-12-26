"""German pronunciation as an easy English-style respelling (same style as the flashcards: HAH-ben, geh-DEKHT-nis).
respell_ipa(ipa)   -> from Wiktionary IPA (exact source)
respell_spelling(w)-> rough rules from the written word, used only when there is no IPA (shown with ≈)
Stressed syllable in CAPITALS.
"""
import re

V_MAP = [  # longest first
    ('aɪ̯', 'eye'), ('aɪ', 'eye'), ('aʊ̯', 'ow'), ('aʊ', 'ow'), ('ɔʏ̯', 'oy'), ('ɔʏ', 'oy'), ('ɔɪ̯', 'oy'), ('ɔɪ', 'oy'),
    ('ɑ̃ː', 'ahn'), ('ɑ̃', 'ahn'), ('ãː', 'ahn'), ('ã', 'ahn'), ('ɛ̃ː', 'enn'), ('ɛ̃', 'enn'), ('ɔ̃ː', 'onn'), ('ɔ̃', 'onn'), ('œ̃', 'önn'),
    ('aː', 'ah'), ('eː', 'ay'), ('ɛː', 'eh'), ('iː', 'ee'), ('oː', 'oh'), ('uː', 'oo'), ('yː', 'ü'), ('øː', 'ö'),
    ('ɐ̯', 'r'), ('ɐ', 'er'), ('ə', 'ə'), ('a', 'a'), ('e', 'ay'), ('ɛ', 'e'), ('i', 'ee'), ('ɪ', 'i'), ('o', 'oh'), ('ɔ', 'o'),
    ('u', 'oo'), ('ʊ', 'oo'), ('y', 'ü'), ('ʏ', 'ü'), ('ø', 'ö'), ('œ', 'ö'), ('ɑ', 'ah'), ('æ', 'a'), ('ʌ', 'u'),
]
C_MAP = [
    ('t͡s', 'ts'), ('ts', 'ts'), ('t͡ʃ', 'ch'), ('d͡ʒ', 'j'), ('dʒ', 'j'), ('p͡f', 'pf'), ('pf', 'pf'),
    ('n̩', 'en'), ('l̩', 'el'), ('m̩', 'em'), ('ŋ̍', 'eng'),
    ('ʃ', 'sh'), ('ʒ', 'zh'), ('ç', 'kh'), ('x', 'kh'), ('χ', 'kh'), ('ʁ', 'r'), ('ʀ', 'r'), ('r', 'r'), ('ɾ', 'r'),
    ('ŋ', 'ng'), ('j', 'y'), ('ɡ', 'g'), ('g', 'g'), ('v', 'v'), ('w', 'w'), ('f', 'f'), ('z', 'z'), ('s', 's'),
    ('b', 'b'), ('d', 'd'), ('k', 'k'), ('l', 'l'), ('m', 'm'), ('n', 'n'), ('p', 'p'), ('t', 't'), ('h', 'h'), ('θ', 'th'), ('ð', 'th'),
]
SYLLABIC = {'n̩', 'l̩', 'm̩', 'ŋ̍'}
ONSETS2 = {('sh', 't'), ('sh', 'p'), ('sh', 'l'), ('sh', 'm'), ('sh', 'n'), ('sh', 'v'), ('sh', 'r'), ('t', 'r'), ('p', 'r'), ('k', 'r'),
           ('b', 'r'), ('d', 'r'), ('g', 'r'), ('f', 'r'), ('p', 'l'), ('k', 'l'), ('b', 'l'), ('g', 'l'), ('f', 'l'), ('k', 'v'),
           ('ts', 'v'), ('k', 'n'), ('g', 'n'), ('s', 't'), ('s', 'p')}

def tokens(ipa):
    s = ipa.strip().strip('/[]')
    s = s.split(',')[0].split('~')[0]
    s = s.replace('(', '').replace(')', '').replace('ʔ', '').replace('‿', '').replace('-', '.').replace(' ', '.')
    s = s.replace('ä', 'a').replace('\u0308', '').replace('ɑ̈', 'a')
    s = s.replace('ˑ', '').replace('̝', '').replace('̞', '').replace('̥', '').replace('̊', '').replace('ʰ', '').replace('ʲ', '')
    out = []  # (kind, text) kind: V, C, '.', 'S'
    i = 0
    while i < len(s):
        ch = s[i]
        if ch == 'ˈ': out.append(('S', '')); i += 1; continue
        if ch == 'ˌ': out.append(('.', '')); i += 1; continue
        if ch == '.': out.append(('.', '')); i += 1; continue
        for src, dst in V_MAP:
            if s.startswith(src, i):
                out.append(('V', dst)); i += len(src); break
        else:
            for src, dst in C_MAP:
                if s.startswith(src, i):
                    out.append(('V' if src in SYLLABIC else 'C', dst)); i += len(src); break
            else:
                i += 1  # unknown mark (diacritic etc.)
    # 'ɐ̯' after a vowel = r-colouring: attach as consonant
    fixed = []
    for k, t in out:
        if k == 'V' and t == 'r': fixed.append(('C', 'r'))
        else: fixed.append((k, t))
    return fixed

def syllabify(toks):
    """returns list of (stressed, [texts])"""
    groups, cur, stress_next = [], [], False
    sylls = []
    # first split on explicit boundaries
    segs, seg, marks = [], [], []
    stressed_seg = False
    for k, t in toks:
        if k in ('S', '.'):
            if seg: segs.append((stressed_seg, seg))
            seg = []; stressed_seg = (k == 'S')
        else:
            seg.append((k, t))
    if seg: segs.append((stressed_seg, seg))
    for st, seg in segs:
        vidx = [i for i, (k, _) in enumerate(seg) if k == 'V']
        if not vidx:
            if sylls: sylls[-1][1].extend(t for _, t in seg)
            else: sylls.append([st, [t for _, t in seg]])
            continue
        cuts = []
        for a, b in zip(vidx, vidx[1:]):
            cons = list(range(a + 1, b))
            if not cons: cuts.append(b)
            elif len(cons) == 1: cuts.append(cons[0])
            else:
                last2 = (seg[cons[-2]][1], seg[cons[-1]][1])
                cuts.append(cons[-2] if last2 in ONSETS2 else cons[-1])
        start = 0
        for j, cpos in enumerate(cuts + [len(seg)]):
            sylls.append([st and j == 0, [t for _, t in seg[start:cpos]]])
            start = cpos
    return sylls

def render(sylls):
    if not sylls: return ''
    if not any(s for s, _ in sylls):                      # no stress mark: first syllable, unless it is a weak ge-/be-
        k = 1 if len(sylls) > 1 and ''.join(sylls[0][1]).endswith('ə') else 0
        sylls[k][0] = True
    parts = []
    for i, (st, ts) in enumerate(sylls):
        if 'eye' in ts:                                   # ei / ai sound
            k = ts.index('eye'); onset, coda = ts[:k], ts[k + 1:]
            if not onset: pass                            # EYE-…  (Eiche, Eis)
            elif not coda: ts = onset + ['y']             # TSVY, TSY-khen
            elif len(coda) == 1 and len(coda[0]) == 1: ts = onset + ['i'] + coda + ['e']   # TSITE, MINE, KLINE
            else: ts = onset + ['y'] + coda               # FLYSH
        txt = ''.join(ts)
        if txt.endswith('ə'): txt = txt[:-1] + 'eh'       # open weak -e: geh-, -seh
        txt = txt.replace('ə', 'e')
        parts.append(txt.upper() if st else txt)
    return '-'.join(p for p in parts if p)

def respell_ipa(ipa):
    try: return render(syllabify(tokens(ipa)))
    except Exception: return ''

# ── fallback from spelling ──
G_RULES = [('sch', 'ʃ'), ('tsch', 'tʃ'), ('chs', 'ks'), ('ch', 'ç'), ('ck', 'k'), ('tz', 'ts'), ('qu', 'kv'), ('ph', 'f'), ('th', 't'),
           ('ng', 'ŋ'), ('ie', 'iː'), ('ei', 'aɪ'), ('ai', 'aɪ'), ('eu', 'ɔʏ'), ('äu', 'ɔʏ'), ('au', 'aʊ'), ('ah', 'aː'), ('eh', 'eː'),
           ('ih', 'iː'), ('oh', 'oː'), ('uh', 'uː'), ('äh', 'ɛː'), ('öh', 'øː'), ('üh', 'yː'), ('aa', 'aː'), ('ee', 'eː'), ('oo', 'oː'),
           ('ß', 's'), ('z', 'ts'), ('w', 'v'), ('v', 'f'), ('j', 'j'), ('ä', 'ɛ'), ('ö', 'œ'), ('ü', 'ʏ'), ('y', 'ʏ'),
           ('a', 'a'), ('e', 'ɛ'), ('i', 'ɪ'), ('o', 'ɔ'), ('u', 'ʊ'), ('r', 'ʁ'), ('g', 'ɡ'), ('c', 'k'), ('x', 'ks')]
PREFIX = ('be', 'ge', 'er', 'ver', 'zer', 'ent', 'emp', 'miss')
def respell_spelling(w):
    s = w.lower()
    s = re.sub(r'^s([tp])', r'sch\1', s)                    # st/sp at start -> scht/schp
    s = re.sub(r'(?<=[^aeiouäöü])e(?=n?$)|(?<=[^aeiouäöü])e(?=[lr]?$)', 'ə', s)  # unstressed -e/-en/-el/-er
    s = re.sub(r'([bdfgklmnprt])\1', r'\1', s)               # double consonants
    out = ''; i = 0
    while i < len(s):
        for g, p in G_RULES:
            if s.startswith(g, i): out += p; i += len(g); break
        else: out += s[i]; i += 1
    out = re.sub(r'^s(?=[aɛɪɔʊiːeː])', 'z', out)
    out = re.sub(r'[bdg]$', lambda m: {'b': 'p', 'd': 't', 'g': 'k', 'ɡ': 'k'}.get(m.group(0), m.group(0)), out)
    stress = 'ˈ' + out
    for pre in PREFIX:
        if s.startswith(pre) and len(s) > len(pre) + 2:
            pi = respell_ipa_len(pre)
            stress = out[:pi] + 'ˈ' + out[pi:]
            break
    return respell_ipa(stress)
def respell_ipa_len(pre):
    return {'be': 2, 'ge': 2, 'er': 2, 'ver': 3, 'zer': 4, 'ent': 3, 'emp': 3, 'miss': 3}[pre]

if __name__ == '__main__':
    for ipa in ['[haʊ̯s]', '/t͡svaɪ̯/', '/uːr/', '/ɪç/', '/ˈʃtʁaːsə/', '[t͡saɪ̯t]', '/ˈɡeːən/', '/ˈʃprɛçən/', '/ˈmɛːtçən/',
                '/ˈfaːtər/', '/rɛs.toˈrãː/', '/ˈhaːbən/', '/ˈaɪ̯çˌhœʁnçən/', '/ɡəˈdɛç(t).nɪs/', '/ˈhaːbn̩/', '/fɛɐ̯ˈʃteːən/']:
        print(ipa, '→', respell_ipa(ipa))
    for w in ['Handschuhfach', 'Kühlschrank', 'verstehen', 'Straßenbahn', 'Zwischenmahlzeit', 'Feierabendbier']:
        print(w, '≈', respell_spelling(w))
