"""Build ../wordlists.js: the 1000 most-used German words + 10 categories of 1000 words each.

Sources (download, then pass paths):
  frequency : https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/de/de_full.txt
              (word counts from German film/TV subtitles, OpenSubtitles 2018, CC-BY-SA)
  dictionary: https://kaikki.org/dictionary/German/kaikki.org-dictionary-German.jsonl.gz
              (English Wiktionary via wiktextract, CC-BY-SA) -> compacted by extract.py into dict.json
  WordNet (nltk, ~/nltk_data/corpora/wordnet.zip) sorts nouns and verbs into topics.

Usage: python3 extract.py kaikki_de.jsonl.gz dict.json
       python3 build_wordlists.py de_full.txt dict.json ../wordlists.js

How it works
  * Counts in the subtitle list are for word forms (ist, war, bin). Each form's count goes to its
    dictionary base word(s) (sein); a form shared by several base words is split, weighted by how
    many meanings each has (squared), so the common reading gets most of it.
  * The list is all lower case, so a capitalised noun that only shadows a lower-case word
    (das Ich / ich) gets almost nothing.
  * Categories are filled in frequency order. Nouns are sorted by the WordNet topic of their English
    meaning (person/body, place/nature, object, food, time). A word can be in more than one category
    if it has more than one part of speech (sein = to be / his).
"""
import json, sys, re
from collections import defaultdict
from nltk.corpus import wordnet as wn
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pron import respell_ipa, respell_spelling

freq_path, dict_path, out_path = sys.argv[1:4]
D = json.load(open(dict_path))
entries = defaultdict(list)
for e in D['lem']: entries[e['w']].append(e)
lower2lemmas = defaultdict(set)
for w in entries:
    if ' ' not in w: lower2lemmas[w.lower()].add(w)
for f, ls in D['forms'].items():
    for l in ls:
        if l in entries and ' ' not in l: lower2lemmas[f.lower()].add(l)

def nsenses(l): return sum(len(e['en']) for e in entries[l])

# ── frequency of each base word ──
lf = defaultdict(float); wcount = {}
for line in open(freq_path, encoding='utf-8'):
    parts = line.split()
    if len(parts) != 2: continue
    w, c = parts[0], int(parts[1]); wcount[w] = c
    ls = lower2lemmas.get(w)
    if not ls: continue
    has_lower = w in ls
    wt = {}
    for l in ls:
        x = (1 + nsenses(l)) ** 2
        if l != w and has_lower and all(e['p'] == 'noun' for e in entries[l]): x *= 0.02
        wt[l] = x
    tot = sum(wt.values())
    for l in ls: lf[l] += c * wt[l] / tot

# ── meanings ──
GRAMMAR_NOTE = re.compile(r'\b(forms? the|refers? to|denotes|indicat|used (to|with|as|for|in)|nominative|accusative|genitive|dative|'
                          r'singular of|plural of|inflection of|tense|copulative|expresses|introduc|particle|clipping|'
                          r'alternative|obsolete|nonstandard|archaic|misspelling|abbreviation|initialism|diminutive)', re.I)
def clean(g):
    g = re.sub(r'\s*\([^)]*\)', '', g)
    g = re.sub(r'\s*\[[^\]]*\]', '', g)
    g = g.replace(')', '').replace('(', '')
    if g.rstrip().endswith(':'): return ''
    return g.strip(' ;,.')[:60]
def entry_gloss(e, n=2):
    gs = [clean(g) for g in e['en']]
    good = [g for g in gs if g and not GRAMMAR_NOTE.search(g)]
    pick = good if good else [g for g in gs if g]
    out = []
    for g in pick:
        if g not in out: out.append(g)
        if len(out) >= n: break
    parts = []
    for x in re.split(r'\s*[;,]\s*', '; '.join(out)):
        if x and x.lower() not in [y.lower() for y in parts]: parts.append(x)
    return ', '.join(parts)

POS_PRI = ['article','pron','det','prep','conj','verb','noun','adj','adv','num','particle','intj','phrase','contraction','postp','proverb']
def entries_sorted(w):
    return sorted(entries[w], key=lambda e: (POS_PRI.index(e['p']) if e['p'] in POS_PRI else 99, -len(e['en'])))
ART = {'m': 'der', 'f': 'die', 'n': 'das'}
def show(w, e):
    return (ART[e['g']] + ' ' + w) if e['p'] == 'noun' and e['g'] in ART else w

ranked = sorted([w for w in lf if lf[w] > 0 and ' ' not in w and entries[w] and entry_gloss(entries_sorted(w)[0])],
                key=lambda w: -lf[w])
rank = {w: i + 1 for i, w in enumerate(ranked)}

def pron_word(w, e=None):
    """[respelling, ipa]; ipa '' means the respelling is a rough guess from the spelling"""
    cands = ([e] if e else []) + entries.get(w, []) + entries.get(w.lower(), []) + entries.get(w[:1].upper() + w[1:], [])
    for x in cands:
        if x and x.get('ipa'):
            r = respell_ipa(x['ipa'])
            if r: return [r, x['ipa']]
    return [respell_spelling(w), '']
def pron(w, e=None):
    if ' ' not in w: return pron_word(w, e)
    rs, ips, exact = [], [], True
    for t in w.split():
        t = t.strip('.,!?;:')
        if not t: continue
        r, i = pron_word(t)
        rs.append(r); ips.append(i.strip('/[]') if i else '?'); exact = exact and bool(i)
    return [' '.join(rs), ('/' + ' '.join(ips) + '/') if exact else '']

OVERRIDE = {
 'der': 'the (masculine); who, that', 'die': 'the (feminine, plural); who, that', 'das': 'the (neuter); that, this',
 'ein': 'a, an; one', 'sein': 'to be · his, its', 'ich': 'I', 'du': 'you (informal)', 'er': 'he; it', 'es': 'it',
 'sie': 'she; they; her, them', 'Sie': 'you (formal)', 'ihr': 'you (plural) · her, their', 'wir': 'we',
 'und': 'and', 'so': 'so, like this; such', 'für': 'for', 'ja': 'yes; indeed', 'hier': 'here', 'was': 'what; something',
 'nicht': 'not', 'dieser': 'this, this one', 'kein': 'no, not a, not any', 'man': 'one, you, people (in general)',
 'mein': 'my', 'dein': 'your (informal)', 'unser': 'our', 'euer': 'your (plural)', 'den': 'the; whom (masc. accusative)',
 'dem': 'the; whom (dative)', 'des': 'of the (genitive)', 'einer': 'one; a, an (feminine dative/genitive)'}
def row(w, e=None):
    es = entries_sorted(w)
    if w in OVERRIDE:
        e0 = e or es[0]
        return [show(w, e0), e0['p'], OVERRIDE[w], rank.get(w, 0)] + pron(w, e0)
    if e is None:          # top-1000 row: main reading, plus a second part of speech if it has one
        e = es[0]
        g = entry_gloss(e, 2)
        other = [x for x in es[1:] if x['p'] != e['p']]
        if other and len(g) < 40:
            g2 = entry_gloss(other[0], 1)
            if g2 and g2 not in g: g += ' · ' + g2
        return [show(w, e), e['p'], g, rank.get(w, 0)] + pron(w, e)
    return [show(w, e), e['p'], entry_gloss(e, 2), rank.get(w, 0)] + pron(w, e)

# ── WordNet topic of the English meaning ──
STOP = re.compile(r'\b(who|which|that|of|for|with|in|on|at|used|from|by|to|or|and)\b')
def head(g):
    g = clean(g).lower()
    g = re.split(r'[,;:]', g)[0]
    g = re.sub(r'^(a|an|the|any|some|one)\s+', '', g.strip())
    g = STOP.split(g)[0].strip()
    toks = re.findall(r"[a-z\-]+", g)
    return toks[-1] if toks else ''
def lexes(e, n=3):
    for g in e['en'][:2]:
        h = head(g)
        if h:
            ss = wn.synsets(h, wn.NOUN)
            if ss: return [s.lexname() for s in ss[:n]]
    return []
def verb_lex(e):
    for g in e['en'][:3]:
        g = clean(g).lower()
        if GRAMMAR_NOTE.search(g): continue
        m = re.match(r'(?:to\s+)?([a-z\-]+)', g)
        if m:
            ss = wn.synsets(m.group(1), wn.VERB)
            if ss: return ss[0].lexname()
    return ''

C = ['G1 — Core Phrases', 'G2 — Core Verbs', 'G3 — Daily Life Verbs', 'G4 — People & Body', 'G5 — Places & Environment',
     'G6 — Objects & Things', 'G7 — Numbers & Time', 'G8 — Adjectives & Colors', 'G9 — Food & Drink', 'G10 — Grammar Words']
FOODWORD = re.compile(r'\b(food|drink|dish|meal|dessert|cake|sauce|soup|fruit|vegetable|meat|sausage|cheese|bread|beverage|'
                      r'wine|beer|liquor|juice|tea|coffee|spice|herb|pastry|biscuit|cookie|sweet|candy)\b', re.I)
def noun_cat(e):
    lx = lexes(e)
    if not lx: return None
    first = lx[0]
    if 'noun.person' in lx[:2] and first not in ('noun.artifact', 'noun.food'): return 'G4 — People & Body'
    if first == 'noun.food' or (first == 'noun.substance' and 'noun.food' in lexes(e, 6)) \
       or (first == 'noun.plant' and 'noun.food' in lx) \
       or ('noun.food' in lx[:2] and FOODWORD.search(e['en'][0])) or any('Food' in t or 'Beverages' in t for t in e['t']):
        return 'G9 — Food & Drink'
    if first in ('noun.person', 'noun.body'): return 'G4 — People & Body'
    if first in ('noun.time', 'noun.quantity') or 'noun.time' in lx[:2]: return 'G7 — Numbers & Time'
    if first in ('noun.location', 'noun.object', 'noun.plant', 'noun.animal', 'noun.phenomenon'): return 'G5 — Places & Environment'
    if first in ('noun.artifact', 'noun.substance'): return 'G6 — Objects & Things'
    return None
DAILY_VLEX = {'verb.body', 'verb.consumption', 'verb.motion', 'verb.contact', 'verb.social', 'verb.communication',
              'verb.creation', 'verb.perception', 'verb.weather', 'verb.competition'}
GRAMMAR_POS = {'det', 'article', 'pron', 'prep', 'conj', 'particle', 'adv', 'postp', 'contraction'}
CORE_FORCE = {'sein', 'haben', 'werden', 'können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen', 'lassen'}

cats = {k: [] for k in C}
seen = {k: set() for k in C}
def add(k, w, e):
    if len(cats[k]) < 1000 and w not in seen[k]:
        cats[k].append(row(w, e)); seen[k].add(w)
FUNC = {'article', 'pron', 'det', 'prep', 'conj'}
for w in ranked:
    es = [e for e in entries_sorted(w) if entry_gloss(e)]
    if not es: continue
    # main part of speech only; a verb reading is always kept too (sein = his / to be)
    use = [es[0]] + [e for e in es[1:] if e['p'] == 'verb' and es[0]['p'] != 'verb'][:1]
    for e in use:
        p = e['p']
        # a capitalised noun that is just a lower-case function word used as a noun (das Du, das Ich)
        if p == 'noun' and w.lower() != w and any(x['p'] in FUNC for x in entries.get(w.lower(), [])): continue
        if p in ('intj', 'phrase', 'proverb'): add('G1 — Core Phrases', w, e)
        elif p == 'verb':
            k = 'G2 — Core Verbs' if w in CORE_FORCE or verb_lex(e) not in DAILY_VLEX else 'G3 — Daily Life Verbs'
            add(k, w, e)
        elif p == 'adj': add('G8 — Adjectives & Colors', w, e)
        elif p == 'num': add('G7 — Numbers & Time', w, e)
        elif p in GRAMMAR_POS: add('G10 — Grammar Words', w, e)
        elif p == 'noun':
            k = noun_cat(e)
            if k: add(k, w, e)
# phrases: after the one-word ones (hallo, danke…), multi-word phrases ordered by their rarest word
pf = {}
for w in entries:
    if ' ' in w and len(w.split()) <= 5:
        cs = [wcount.get(t.lower().strip('.,!?;:'), 0) for t in w.split()]
        if cs and min(cs) > 0: pf[w] = min(cs) / (3 ** len(cs))
for w in sorted(pf, key=lambda w: -pf[w]):
    e = entries_sorted(w)[0]
    if entry_gloss(e): add('G1 — Core Phrases', w, e)

top = [row(w) for w in ranked[:2500]]   # TOP2500; TOP1000 is its first 1000
# pronunciations for the Story Method words (story.js)
story = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'story.js'), encoding='utf-8').read()
story_pron = {}
for m in re.finditer(r'de:"([^"]+)"', story):
    bare = re.sub(r'^(der|die|das)\s+', '', m.group(1))
    story_pron[bare] = pron(bare)
js = ('// Generated by tools/build_wordlists.py. Word counts: German film/TV subtitles (OpenSubtitles 2018, hermitdave/FrequencyWords).\n'
      '// Meanings: English Wiktionary (kaikki.org). Both CC-BY-SA. Row = [German, part of speech, English, frequency rank (0 = not ranked), respelling, IPA]\n'
      'const TOP2500 = ' + json.dumps(top, ensure_ascii=False) + ';\n'
      'const TOP1000 = TOP2500.slice(0, 1000);\n'
      'const WORD_CATS = ' + json.dumps(cats, ensure_ascii=False) + ';\n'
      '// Row adds [respelling, IPA]; IPA "" = respelling guessed from the spelling (shown with ≈)\n'
      'const STORY_PRON = ' + json.dumps(story_pron, ensure_ascii=False) + ';\n')
open(out_path, 'w').write(js)
allrows = top[:1000] + [r for v in cats.values() for r in v]
print('pronunciation from IPA:', sum(1 for r in allrows if r[5]), 'of', len(allrows), '| story words', len(story_pron),
      'with IPA', sum(1 for v in story_pron.values() if v[1]))
for k, v in cats.items(): print(f'{k}: {len(v)}  in top 1000: {sum(1 for r in v if 0 < r[3] <= 1000)}')
