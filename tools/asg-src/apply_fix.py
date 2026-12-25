# Applies option rewrites from <course>/fix*.txt (blocks of Q/O/OE/OS lines) to the d*.txt sources, then deletes nothing.
import glob, os, sys
c = sys.argv[1]; base = os.path.join(os.path.dirname(os.path.abspath(__file__)), c)
fx = {}
for f in sorted(glob.glob(os.path.join(base, 'fix*.txt'))):
    for b in open(f).read().strip().split('\n\n'):
        d = dict(l.split(': ', 1) for l in b.strip().split('\n'))
        for k in ('O', 'OE', 'OS'): assert len(d[k].split(' | ')) == 4, (f, d['Q'], k)
        fx[d['Q']] = d
used = set()
for f in sorted(glob.glob(os.path.join(base, 'd*.txt'))):
    out, q = [], None
    for l in open(f).read().split('\n'):
        if l.startswith('Q: '): q = l[3:]
        k = l.split(': ', 1)[0]
        if q in fx and k in ('O', 'OE', 'OS'): l = k + ': ' + fx[q][k]; used.add(q)
        out.append(l)
    open(f, 'w').write('\n'.join(out))
miss = set(fx) - used
print('applied', len(used), 'missing', miss)
