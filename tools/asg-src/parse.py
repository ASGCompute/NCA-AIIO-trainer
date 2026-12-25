import re, glob, sys, os, collections
KEYS = ['Q','O','R','QE','OE','E','QS','OS','ES']
def parse(path):
    Qs, Gs = [], []
    for b in open(path).read().strip().split('\n\n'):
        lines = [l for l in b.strip().split('\n') if l.strip()]
        if not lines: continue
        if lines[0].startswith('G '):
            for l in lines:
                m = re.match(r'G (\d+\.\d+): (.*)$', l); assert m, (path, l)
                p = [x.strip() for x in m.group(2).split(' | ')]; assert len(p) == 4, (path, l)
                Gs.append(dict(t=m.group(1), term=p[0], ru=p[1], en=p[2], es=p[3]))
            continue
        assert lines[0].startswith('@'), (path, lines[0])
        d = {'t': lines[0][1:].strip()}
        for l in lines[1:]:
            k, v = l.split(': ', 1); assert k in KEYS, (path, k, l[:50]); d[k] = v.strip()
        for k in KEYS: assert k in d, (path, k, d.get('Q'))
        for k in ('O', 'OE', 'OS'):
            d[k] = [x.strip() for x in d[k].split(' | ')]; assert len(d[k]) == 4, (path, k, d['Q'])
        Qs.append(d)
    return Qs, Gs
def load(course):
    Q, G = [], []
    for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), course, 'd*.txt'))):
        a, b = parse(f); Q += a; G += b
    return Q, G
if __name__ == '__main__':
    Q, G = load(sys.argv[1])
    print(len(Q), 'Q', len(G), 'G')
    c = collections.Counter(q['t'] for q in Q); print(sorted(c.items(), key=lambda x: [int(p) for p in x[0].split('.')]))
    for k in ('O', 'OE', 'OS'):
        n = [q for q in Q if len(q[k][0]) > max(len(o) for o in q[k][1:])]
        sh = [q for q in Q if len(q[k][0]) < min(len(o) for o in q[k][1:])]
        print(k, 'correct strictly longest %.0f%%  shortest %.0f%%' % (100 * len(n) / len(Q), 100 * len(sh) / len(Q)))
    print('dups', [k for k, v in collections.Counter(q['Q'] for q in Q).items() if v > 1])
    for q in Q:
        for k in ('O','OE','OS'):
            if len(set(q[k])) < 4: print('dup opt', q['Q'][:50])
