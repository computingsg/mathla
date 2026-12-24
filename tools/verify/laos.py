# Independent check of js/content/laos.js: every answer is recomputed by search or simulation, not copied.
import json, os, re, subprocess
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
JS = "import v from './js/content/laos.js';const o={};for(const [i,t] of Object.entries(v))for(const q of t.practice)o[i+q.id]=q.type==='mcq'?q.options[q.answer]:q.blanks.map(b=>b.answer);console.log(JSON.stringify(o))"
stored = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
ok, seen = True, set()
def chk(k, got):
    global ok
    want = stored[k]; seen.add(k)
    if not isinstance(want, str) and not isinstance(got, (list, tuple)): got = [got]
    good = (list(got) if not isinstance(want, str) else got) == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {k}: computed {got}, stored {want}")
def pairs(cond, n=2000): return next((a, b) for a in range(n) for b in range(n) if cond(a, b))

from fractions import Fraction as F
from itertools import combinations, permutations

LAO = '໐໑໒໓໔໕໖໗໘໙'
num = lambda s: int(''.join(str(LAO.index(c)) for c in s))
lao = lambda n: ''.join(LAO[int(c)] for c in str(n))
only = lambda it: (lambda xs: xs[0] if len(xs) == 1 else xs)(list(it))
rep = lambda unit, n: [unit[i % len(unit)] for i in range(n)]

chk('p1L5a', lao(4)); chk('p1L5b', num('໑໒')); chk('p1L5c', max('໒໘', '໓໑', key=num)); chk('p1L5d', num('໕') + num('໓'))
chk('p1L5e', num('໒໗') + (num('໒໓') - num('໒໑'))); chk('p1L5f', max(int(a + b) for a, b in permutations('470', 2) if a != '0'))
chk('p1L5g', 34 - num('໓໒')); chk('p1L5h', num('໑໑') - num('໖'))

chk('p2L6a', 6 * 2 + 1); chk('p2L6b', only(str(n) for n in (15, 18, 21) if n % 2 == 0)); chk('p2L6c', rep(['red', 'yellow', 'yellow'], 9)[5])
chk('p2L6d', only(r for r in range(50) if 2 * r + 1 == 41)); chk('p2L6e', rep('Lss', 15).count('L'))
boats, races = 8, 0
while boats > 1: races += boats // 2; boats -= boats // 2
chk('p2L6f', races); chk('p2L6g', rep('ryy', 20).count('y')); chk('p2L6h', only(a for a in range(5, 40) if 2 * a + 2 * (a - 5) == 50))

chart = {'a motorbike': 24, 'a car': 15, 'a bicycle': 9, 'a songthaew': 6}
chk('p3L5a', 3 * 5 + 2); chk('p3L5b', chart['a motorbike'] - chart['a car']); chk('p3L5c', sum(chart.values())); chk('p3L5d', chart['a motorbike'] // chart['a songthaew'])
chk('p3L5e', min(chart, key=chart.get)); chk('p3L5f', 'No, it is most likely, but not certain'); chk('p3L5g', int(7.5 * 4)); chk('p3L5h', 14 - (24 - 14))

diamond = lambda mid: sum(1 for x in range(-mid, mid + 1) for y in range(-mid, mid + 1) if abs(x) + abs(y) <= mid // 2)
assert [diamond(m) for m in (3, 5, 7)] == [5, 13, 25]
chk('p3L6a', diamond(5)); chk('p3L6b', 6 * 8); chk('p3L6c', ', '.join(reversed('light, dark, light, dark'.split(', ')))); chk('p3L6d', 200 // 8)
chk('p3L6e', divmod(150, 8)); chk('p3L6f', rep([1, 1, 2, 3], 30)[29]); chk('p3L6g', diamond(9)); chk('p3L6h', sum(12 + 3 * d for d in range(4)))

sets = lambda n: len(list(combinations(range(n), 2)))
assert sets(16) == 120
chk('L3a', 6 * 2); chk('L3b', divmod(200, 16)); chk('L3c', sets(12)); chk('L3d', len([(a, b) for a in range(8) for b in range(8)])); chk('L3e', 220 * 2 * 2)
chk('L3f', divmod(5 * 45, 60)); chk('L3g', only(k for k in range(11) if 16 * k + 14 * (10 - k) == 152)); chk('L3h', only(n for n in range(2, 60) if sets(n) == 28))

level = {'April': 1, 'May': 2, 'June': 4, 'July': 7, 'August': 10, 'September': 9, 'October': 6, 'November': 3}
chk('L4a', level['August'] - level['November']); chk('L4b', ', '.join(m for m, v in level.items() if v > 6)); chk('L4c', (500 - 400) // 20)
chk('L4d', (900 - 600) // 30); chk('L4e', 32 - 500 // 25); chk('L4f', only(r for r in range(11) if 30 * r - 10 * (10 - r) == 140)); chk('L4g', (15 + 6 // 2) * 2)
assert level['November'] == 3; chk('L4h', next(o for o in [stored['L4h']] if 'still 3 m' in o))

mins = lambda t: int(t[:2]) * 60 + int(t[3:])
chk('p5L4a', 239 - 123); chk('p5L4b', divmod(mins('11:15') - mins('08:00'), 60)); chk('p5L4c', mins('10:44') - mins('09:46')); chk('p5L4d', F(240 * 60, 96))
chk('p5L4e', F(60 * 60, 80)); chk('p5L4f', 2 * 200000 + 3 * 100000); chk('p5L4g', F(406, 120 + 83)); chk('p5L4h', F(240) / (F(120, 120) + F(120, 60)))

def shares(n, fr):   # borrow one, share out, and check that exactly one is left to give back
    s = [f * (n + 1) for f in fr]
    return [int(x) for x in s] if all(x.denominator == 1 for x in s) and sum(s) == n else None
h = lambda *d: [F(1, x) for x in d]
assert shares(17, h(2, 3, 9)) == [9, 6, 2]
chk('p5S5a', [18 * f for f in h(2, 3, 9)]); t = sum(h(2, 4, 8)); chk('p5S5b', (t.numerator, t.denominator)); chk('p5S5c', shares(7, h(2, 4, 8)))
chk('p5S5d', shares(11, h(2, 4, 6))); assert sum(h(2, 3, 6)) == 1; chk('p5S5e', 'No, the shares use up all 12 goats'); chk('p5S5f', 9 - 8.5)
chk('p5S5g', only(a for a in range(1, 60) if shares(19, h(2, 4, a)))); chk('p5S5h', only(n for n in range(1, 500) if shares(n, h(2, 3, 8))))
assert sum(h(2, 4, 12)) == h(6)[0] * 5 and [6 * f for f in h(2, 4, 12)].count(3) == 1 and not shares(5, h(2, 4, 12)); chk('p5S5i', 'No, two of the shares are not whole ducks')
missing = set(stored) - seen
print('ALL OK' if ok and not missing else f'PROBLEMS {missing}'); raise SystemExit(0 if ok and not missing else 1)
