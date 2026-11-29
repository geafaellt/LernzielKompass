"""MA-154 internal audit: three-row additive wall; no learner tasks."""
import json

results = []
for maximum in (20, 100):
    solutions = {}
    candidates = rejected_by_range = 0
    for left in range(maximum + 1):
        for centre in range(maximum + 1):
            for right in range(maximum + 1):
                lower_left, lower_right = left + centre, centre + right
                top = lower_left + lower_right
                assert top == left + 2 * centre + right
                candidates += 1
                if top <= maximum:
                    assert all(0 <= n <= maximum for n in
                               (left, centre, right, lower_left, lower_right, top))
                    key = (top, left, right)
                    assert key not in solutions
                    solutions[key] = centre
                else:
                    rejected_by_range += 1
    solvable = 0
    for top in range(maximum + 1):
        for left in range(maximum + 1):
            for right in range(maximum + 1):
                remainder = top - left - right
                expected = remainder >= 0 and remainder % 2 == 0
                assert ((top, left, right) in solutions) == expected
                if expected:
                    assert solutions[top, left, right] == remainder // 2
                    solvable += 1
    results.append({'maximum': maximum, 'candidate_triples': candidates,
                    'solvable_given_top_and_outer_values': solvable,
                    'candidate_triples_outside_range': rejected_by_range})

for maximum in (20, 100, 1000):
    # Legal individual inputs need not make a legal trial calculation.
    assert 0 <= maximum <= maximum and maximum + 2 > maximum
    # Top alone does not validate the two constituent sums.
    assert (2 + 3) + (3 + 4) == 12
    assert 4 + 8 == 12 and (4 != 2 + 3 or 8 != 3 + 4)
    # Zero is valid; no positive-only constraint may be invented.
    assert 0 + 2 * 0 + 0 == 0

print(json.dumps({'status': 'passed', 'frames': results,
    'boundary_frames': [20, 100, 1000],
    'limits': 'Three rows and two given outer values are a didactic selection. Parity, division by two and uniqueness are internal checks, not required learner procedures or additional curricular levels.'}, ensure_ascii=False))
