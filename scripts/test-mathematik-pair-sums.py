"""Internal MA-157 arithmetic audit, never a learner task generator."""
from itertools import product
import json


def outer(a, b, c):
    return a + b, b + c, c + a


def bounded_trial(p, q, r, a, maximum):
    # Independent bounded search oracle: no addition of outer values is needed.
    if not 0 <= a <= min(p, r, maximum):
        return None
    b, c = p - a, r - a
    if b + c > maximum or b + c != q:
        return None
    return a, b, c


results = []
for maximum in (20, 100):
    solutions = {}
    for a, b, c in product(range(maximum + 1), repeat=3):
        key = outer(a, b, c)
        if max(key) <= maximum:
            assert key not in solutions
            solutions[key] = (a, b, c)
    invalid = 0
    for p, q, r in product(range(maximum + 1), repeat=3):
        numerators = (p + r - q, p + q - r, q + r - p)
        possible = all(n >= 0 and n % 2 == 0 for n in numerators)
        assert possible == ((p, q, r) in solutions)
        if possible:
            a, b, c = solutions[p, q, r]
            assert (a, b, c) == tuple(n // 2 for n in numerators)
            assert bounded_trial(p, q, r, a, maximum) == (a, b, c)
        else:
            invalid += 1
    results.append({'maximum': maximum, 'valid_outer_triples': len(solutions),
                    'invalid_outer_triples': invalid})

for maximum in (20, 100, 1000):
    # Valid pair sums do not license summing outer values outside the scope.
    half = maximum // 2
    assert outer(half, half, half) == (maximum,) * 3
    assert bounded_trial(maximum, maximum, maximum, half, maximum) == (half,) * 3
    assert 2 * maximum > maximum
    assert outer(0, 0, maximum) == (0, maximum, maximum)
assert bounded_trial(1, 1, 1, 0, 100) is None
assert bounded_trial(1, 1, 3, 0, 100) is None
print(json.dumps({'status': 'passed', 'frames': results,
                  'limits': 'Parity, triangle inequalities, half-sum formulas and '
                  'uniqueness are internal checks, not learner goals or procedures. '
                  'All learner intermediate and rejected-trial values remain bounded.'}))

# MA-171: selected inner/outer givens. Internal finite audit, not lesson content.
# Layout: (a,b,c,a+b,b+c,c+a). Compare relational filtering to a search
# that derives b/c from adjacent known sums when available.
def completions(given, maximum):
    found = set()
    for a in ([given[0]] if 0 in given else range(maximum + 1)):
        bs = [given[1]] if 1 in given else ([given[3] - a] if 3 in given else range(maximum + 1))
        cs = [given[2]] if 2 in given else ([given[5] - a] if 5 in given else range(maximum + 1))
        for b, c in product(bs, cs):
            if not all(0 <= v <= maximum for v in (a, b, c)):
                continue
            values = (a, b, c) + outer(a, b, c)
            if max(values) <= maximum and all(values[i] == v for i, v in given.items()):
                found.add(values)
    return found

maximum = 8
valid = {(a,b,c)+outer(a,b,c) for a,b,c in product(range(maximum+1),repeat=3)
         if max(outer(a,b,c)) <= maximum}
patterns = set(); cases = 0
for mask in range(1,63):
    positions = [i for i in range(6) if mask & (1 << i)]
    patterns.add((sum(i<3 for i in positions),sum(i>=3 for i in positions)))
    for values in [(2,3,4,5,7,6),(0,0,8,0,8,8),(4,4,4,8,8,8),(8,8,0,8,8,8),(0,0,0,1,1,3)]:
        givens = {i:values[i] for i in positions}
        expected = {v for v in valid if all(v[i] == n for i,n in givens.items())}
        assert completions(givens, maximum) == expected, (mask,givens)
        cases += 1
assert len(patterns) == 14
assert len(completions({3:5,4:7},8)) > 1
assert completions({3:5,4:7,5:6},8) == {(2,3,4,5,7,6)}
assert not completions({3:1,4:1,5:3},100)
assert not completions({0:100,1:100},100)  # Newly formed outer sum exceeds bound.
assert not completions({0:2,1:3,3:6},100)  # Conflicting individually allowed givens.
assert completions({3:100,4:100,5:100},100) == {(50,50,50,100,100,100)}
print(json.dumps({'status':'passed','mixed_givens_masks':62,'count_patterns':len(patterns),
                  'small_frame_comparisons':cases,'boundary_cases':6,
                  'limits':'Finite arithmetic audit, not a curriculum proof or all-pattern learner requirement. Search rejection of out-of-range candidates does not license out-of-range learner calculations.'}))
