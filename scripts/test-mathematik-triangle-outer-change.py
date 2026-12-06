"""Internal audit of changed outer givens, not a prescribed learner method."""
from itertools import product
import json

def sums(v):
    a, b, c = v
    return (a+b, b+c, c+a)

reports = []
for maximum in (20, 100):
    assignments = {sums(v): v for v in product(range(maximum+1), repeat=3)
                   if max(sums(v)) <= maximum}
    odd_rejected = even_valid = even_invalid = 0
    for outer, inner in assignments.items():
        for position, (left, right, opposite) in enumerate(((0,1,2),(1,2,0),(2,0,1))):
            for step in (-1, 1):
                changed = list(outer)
                changed[position] += step
                if 0 <= changed[position] <= maximum:
                    assert tuple(changed) not in assignments
                    assert sum(changed) % 2 == 1
                    odd_rejected += 1
            for step in (-2, 2):
                changed = list(outer)
                changed[position] += step
                predicted = list(inner)
                half = step // 2
                predicted[left] += half
                predicted[right] += half
                predicted[opposite] -= half
                assert sums(predicted) == tuple(changed)
                boundary = (inner[opposite] >= 1 and outer[position] <= maximum-2
                            if step == 2 else inner[left] >= 1 and inner[right] >= 1)
                valid = tuple(changed) in assignments
                assert valid == boundary
                assert valid == (min(predicted + changed) >= 0 and
                                 max(predicted + changed) <= maximum)
                if valid:
                    assert assignments[tuple(changed)] == tuple(predicted)
                    even_valid += 1
                else:
                    even_invalid += 1
    reports.append(dict(maximum=maximum,starting_triangles=len(assignments),
                        isolated_unit_changes_rejected=odd_rejected,
                        isolated_two_changes_valid=even_valid,
                        isolated_two_changes_invalid=even_invalid))
print(json.dumps(dict(status='PASS',frames=reports,
    limits='Finite internal checks. No parity proof, half-sum formula or out-of-range intermediate calculation is prescribed to learners.')))
