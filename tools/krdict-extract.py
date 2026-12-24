# krdict XML -> compact JSON of the graded entries
import sys, json, html, re, xml.etree.ElementTree as ET
from concurrent.futures import ProcessPoolExecutor
import glob
U = lambda s: html.unescape(html.unescape(s or '')).replace('\u200b','').strip()
def feats(e):
    d = {}
    for f in e.findall('feat'):
        d.setdefault(f.get('att'), U(f.get('val')))
    return d
def one(path):
    out = []
    raw = open(path, encoding='utf-8', errors='replace').read()
    raw = re.sub('[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]', '', raw)
    raw = re.sub(r'val="([^"\n]*)"', lambda m: 'val="' + m[1].replace('<', '&lt;') + '"', raw)
    import io
    for ev, e in ET.iterparse(io.BytesIO(raw.encode('utf-8'))):
        if e.tag != 'LexicalEntry': continue
        d = feats(e)
        lv = d.get('vocabularyLevel')
        lem = e.find('Lemma')
        w = {'id': e.get('val'), 'w': feats(lem).get('writtenForm') if lem is not None else '', 'hn': d.get('homonym_number'), 'u': d.get('lexicalUnit'), 'pos': d.get('partOfSpeech'),
             'lv': lv, 'or': d.get('origin'), 'sc': d.get('semanticCategory'), 'sj': [U(f.get('val')) for f in e.findall('feat') if f.get('att') == 'subjectCategiory']}
        if lv != '없음' or True:
            fs = []
            for x in e.findall('WordForm'):
                q = feats(x); r = [feats(y) for y in x.findall('FormRepresentation')]
                fs.append([q.get('type'), q.get('writtenForm'), q.get('pronunciation')] + ([r] if r else []))
            w['f'] = fs
            w['rel'] = [[feats(x).get('type'), feats(x).get('writtenForm')] for x in e.findall('RelatedForm')]
            ss = []
            for s in e.findall('Sense'):
                q = feats(s); t = {'d': q.get('definition'), 'p': [U(f.get('val')) for f in s.findall('feat') if f.get('att') == 'syntacticPattern'], 'a': q.get('annotation')}
                for x in s.findall('Equivalent'):
                    y = feats(x)
                    if y.get('language') == '영어': t['en'] = y.get('lemma'); t['end'] = y.get('definition')
                    if y.get('language') == '인도네시아어': t['id'] = y.get('lemma'); t['idd'] = y.get('definition')
                t['x'] = [[feats(x).get('type')] + [U(f.get('val')) for f in x.findall('feat') if f.get('att') == 'example'] for x in s.findall('SenseExample')]
                ss.append(t)
            w['s'] = ss
        out.append(w); e.clear()
    return out
if __name__ == '__main__':
    files = sorted(glob.glob(sys.argv[1] + '/*.xml'))
    with ProcessPoolExecutor(4) as ex:
        allw = [w for part in ex.map(one, files) for w in part]
    json.dump([w for w in allw if w['lv'] != '없음'], open('graded.json', 'w'), ensure_ascii=False)
    json.dump([w for w in allw if w['lv'] == '없음'], open('rest.json', 'w'), ensure_ascii=False)
    print(len(allw), sum(w['lv'] != '없음' for w in allw))
