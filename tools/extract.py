import gzip, json, sys, re
src, out = sys.argv[1], sys.argv[2]
GRAMTAGS = {'plural','singular','genitive','dative','accusative','nominative','past','present','participle','imperative',
            'subjunctive','subjunctive-i','subjunctive-ii','comparative','superlative','first-person','second-person','third-person','preterite','strong','weak','mixed'}
BADTAGS = {'alternative','diminutive','abbreviation','misspelling','obsolete','archaic','dated','romanization','synonym','feminine-counterpart',
           'masculine-counterpart','nonstandard','rare','colloquial','dialectal','Austrian','Swiss'}
def ok_form(form, lemma, pos):
    if len(lemma) < 2 or len(form) < 2: return False
    if pos == 'verb': return True           # ist/war/bin -> sein
    if form[0].lower() != lemma[0].lower(): return False
    if pos == 'noun' and len(form) < len(lemma) - 2: return False
    return True
lem = {}      # lemma entries
form2lem = {} # inflected form -> set(lemma)
SKIPPOS = {'name','character','symbol','suffix','prefix','infix','affix','abbrev','circumfix','romanization'}
with gzip.open(src,'rt') as f:
    for line in f:
        e = json.loads(line); w = e.get('word',''); pos = e.get('pos','')
        if pos in SKIPPOS or len(w) < 2: continue
        senses = e.get('senses',[])
        glosses=[]; topics=set(); isform=False
        for s in senses:
            if 'form_of' in s or 'alt_of' in s:
                if 'form_of' in s and not (set(s.get('tags',[])) & BADTAGS):
                    for fo in s['form_of']:
                        l = fo.get('word','')
                        if ok_form(w, l, pos): form2lem.setdefault(w,set()).add(l)
                isform=True; continue
            tags=set(s.get('tags',[]))
            if tags & {'obsolete','archaic','dated','historical'}: continue
            g = s.get('glosses') or []
            if g and g[0] not in glosses: glosses.append(g[0])
            for t in s.get('topics',[]): topics.add(t)
            for c in s.get('categories',[]):
                n = c.get('name','') if isinstance(c,dict) else c
                if n.startswith('de:'): topics.add(n[3:])
        if not glosses: continue
        gender=''
        for ht in e.get('head_templates',[]):
            a=ht.get('args',{}); g1=str(a.get('1',''))
            m=re.match(r'^(m|f|n)\b', g1)
            if pos=='noun' and m: gender=m.group(1); break
        ipa=''
        for snd in e.get('sounds',[]):
            if snd.get('ipa') and not (set(snd.get('tags',[])) & {'Austrian','Swiss','Austria','Switzerland','Bavarian','dialectal'}):
                ipa=snd['ipa']; break
        k=(w,pos)
        d=lem.setdefault(k,{'w':w,'p':pos,'g':gender,'en':[],'t':set(),'ipa':''})
        if ipa and not d['ipa']: d['ipa']=ipa
        if gender and not d['g']: d['g']=gender
        d['en'] += [x for x in glosses if x not in d['en']]
        d['t'] |= topics
        for fo in e.get('forms',[]):
            fw=fo.get('form',''); tags=set(fo.get('tags',[]))
            if not fw or ' ' in fw or fw==w or not (tags & GRAMTAGS) or (tags & BADTAGS): continue
            if ok_form(fw, w, pos): form2lem.setdefault(fw,set()).add(w)
res={'lem':[dict(v,t=sorted(v['t'])[:12],en=v['en'][:4]) for v in lem.values()],
     'forms':{k:sorted(v) for k,v in form2lem.items()}}
json.dump(res,open(out,'w'),ensure_ascii=False)
print(len(res['lem']),'lemma entries',len(res['forms']),'forms')
