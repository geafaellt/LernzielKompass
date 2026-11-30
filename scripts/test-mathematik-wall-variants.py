"""Internal MA-155 boundary audit; no learner tasks or curricular demands."""
from itertools import product
from math import comb
import json


def wall(base):
    rows = [tuple(base)]
    while len(rows[-1]) > 1:
        rows.append(tuple(a + b for a, b in zip(rows[-1], rows[-1][1:])))
    return rows


counts = []
for maximum in (20, 100):
    by_top = [0] * (maximum + 1)
    by_top_outer = {}
    for a, b, c in product(range(maximum + 1), repeat=3):
        rows = wall((a, b, c))
        top = rows[-1][0]
        assert wall((c, b, a)) == [tuple(reversed(row)) for row in rows]
        if top <= maximum:
            assert all(0 <= x <= maximum for row in rows for x in row)
            by_top[top] += 1
            by_top_outer[top, a] = by_top_outer.get((top, a), 0) + 1
    for top in range(maximum + 1):
        # Independent count of solutions of a+2b+c=T; not a learner formula.
        assert by_top[top] == (top // 2 + 1) * ((top + 1) // 2 + 1)
        for outer in range(maximum + 1):
            expected = (top - outer) // 2 + 1 if outer <= top else 0
            assert by_top_outer.get((top, outer), 0) == expected
    counts.append({'maximum': maximum, 'valid_bases': sum(by_top),
                   'solutions_at_upper_top': by_top[maximum]})

height_checks = 0
for width in range(2, 7):
    for base in product(range(5), repeat=width):
        rows = wall(base)
        top = rows[-1][0]
        assert top == sum(comb(width-1, i) * x for i, x in enumerate(base))
        for maximum in (20, 100, 1000):
            assert (top <= maximum) == all(x <= maximum for row in rows for x in row)
        for position in range(width):
            changed = list(base)
            changed[position] += 1
            assert wall(changed)[-1][0] - top == comb(width-1, position)
        height_checks += 1

assert wall((0, 1, 0))[-1][0] == 2  # Not the constant +1 of a linear chain.
assert wall((0, 0, 0))[-1][0] == 0
assert wall((1, 0, 0))[-1][0] == wall((0, 0, 1))[-1][0]
for maximum in (20, 100, 1000):
    assert wall((maximum, 0, 0))[-1][0] == maximum
    assert wall((maximum, 1, 0))[-1][0] > maximum
    # Zero padding permits different heights; no official height limit follows.
    assert wall((maximum,) + (0,) * 19)[-1][0] == maximum
print(json.dumps({'status': 'passed', 'three_row_counts': counts,
                  'height_and_variation_cases': height_checks,
                  'limits': 'Finite internal checks, not a curricular height bound, '
                  'learner formula, exhaustive-solution requirement or generated task.'}))
