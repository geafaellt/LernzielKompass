"""Internal arithmetic audit; never generates learning tasks or teacher drafts."""
from itertools import product

def sums(values):
    a, b, c = values
    return (a + b, b + c, c + a)

total = 0
for maximum in (20, 100):
    accepted = 0
    for values in product(range(maximum + 1), repeat=3):
        before = sums(values)
        if max(before) > maximum:
            continue
        for position, affected in enumerate(((0, 2), (0, 1), (1, 2))):
            for change in (-1, 1):
                updated = list(values)
                updated[position] += change
                after = sums(updated)
                valid = min(updated) >= 0 and max(updated + list(after)) <= maximum
                boundary = (values[position] >= 1 if change == -1 else
                            all(before[i] <= maximum - 1 for i in affected))
                assert valid == boundary, (maximum, values, position, change)
                assert all(after[i] == before[i] + (change if i in affected else 0)
                           for i in range(3))
                if valid:
                    accepted += 1
    total += accepted
    # Unaffected sum may equal the maximum while both affected sums can rise.
    v = (0, maximum // 2, maximum - maximum // 2)
    assert sums(v)[1] == maximum
    assert max(sums((1, v[1], v[2]))) <= maximum
    # A changed inner value within the range does not ensure valid outer sums.
    assert max(sums((maximum, 1, 0))) > maximum
    print(f'PASS M={maximum}: {accepted} valid changes, all three positions and both directions')
assert total == 3 * 517060
print(f'PASS: {total} valid changes; exact admissibility and unchanged third sum verified')
