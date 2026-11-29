"""Internal MA-153 arithmetic audit; no learner tasks or generated app content."""
from math import comb
import json


def fib(n):
    return 0 if n == 0 else sum(comb(n - 1 - k, k) for k in range((n - 1) // 2 + 1))


def sequence(a, b, count):
    values = [a, b]
    for _ in range(count):
        values.append(values[-2] + values[-1])
    return values


cases = valid = escaping = 0
maximum = 20
for a in range(maximum + 1):
    for b in range(maximum + 1):
        for da, db in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            if not (0 <= a + da <= maximum and 0 <= b + db <= maximum):
                continue
            original = sequence(a, b, 8)
            changed = sequence(a + da, b + db, 8)
            for n in range(2, 10):
                difference = changed[n] - original[n]
                # Independent binomial coefficients, rather than a second copy
                # of the recurrence used to generate the two sequences.
                assert difference == fib(n - 1) * da + fib(n) * db
            for count in range(2, 9):
                x, y = original[:count + 2], changed[:count + 2]
                original_fits = all(0 <= n <= maximum for n in x)
                changed_fits = all(0 <= n <= maximum for n in y)
                cases += 1
                valid += original_fits and changed_fits
                escaping += original_fits and not changed_fits
                if original_fits and changed_fits:
                    # Difference magnitudes fit, but signed negative values are
                    # not automatically authorised as learner number domains.
                    assert all(abs(v - u) <= maximum for u, v in zip(x, y))

for limit in (20, 100, 1000):
    original = sequence(limit, 0, 2)
    changed = sequence(limit, 1, 2)
    assert max(original) == limit
    assert max(changed[:2]) <= limit and max(changed) > limit
    first = [y - x for x, y in zip(sequence(0, 0, 5), sequence(1, 0, 5))]
    second = [y - x for x, y in zip(sequence(0, 0, 5), sequence(0, 1, 5))]
    assert first == [1, 0, 1, 1, 2, 3, 5]
    assert second == [0, 1, 1, 2, 3, 5, 8]
    # Local +1 in one start cannot become a constant +1 at every later term.
    assert len(set(first[2:])) > 1 and len(set(second[2:])) > 1

print(json.dumps({
    'status': 'passed', 'exhaustive_frame': maximum,
    'finite_prefix_cases': cases, 'both_prefixes_valid': valid,
    'original_valid_changed_outside': escaping,
    'additional_boundary_frames': [20, 100, 1000],
    'interpretation': 'One changed start propagates with position-dependent additive coefficients. Both complete finite prefixes must fit; legal starts alone do not suffice.',
    'limits': 'Internal proof checks only. Signed differences, binomial coefficients and lengths2..8 are not learner goals, source evidence or curricular bounds.'
}, ensure_ascii=False))
