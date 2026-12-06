"""Internal check: two fixed inner values and all three outer sums.
No method or exercise is inserted into the app.
"""
from itertools import product

def bounded_check(a,b,x,y,z,m):
    # Guard each subtraction/addition before it is performed.
    if b > m-a:
        return False
    if x != a+b or z < a:
        return False
    c=z-a
    if b > m-c:
        return False
    return y == b+c

for m in (6,20):
    feasible={(a,b,a+b,b+c,c+a) for a,b,c in product(range(m+1),repeat=3)
              if max(a+b,b+c,c+a)<=m}
    count=0
    for v in product(range(m+1),repeat=5):
        assert bounded_check(*v,m)==(v in feasible),v
        count+=1
    print(f'PASS M={m}: {count} given combinations, {len(feasible)} feasible')
for m in (100,1000):
    boundary=(0,1,2,m//2,m-2,m-1,m)
    count=0
    for a,b,x,y,z in product(boundary,repeat=5):
        # Independent oracle enumerates the remaining unknown.
        expected=any(x==a+b and y==b+c and z==c+a
                     for c in range(m+1))
        assert bounded_check(a,b,x,y,z,m)==expected
        count+=1
    print(f'PASS M={m}: {count} boundary combinations')
print('PASS: no negative or above-bound intermediate needed in the internal checker')
