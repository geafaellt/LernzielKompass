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
