"""Internal boundary audit only; does not prescribe learner activities or methods."""
from itertools import product
import json

def sums(v):
    a,b,c=v
    return (a+b,b+c,c+a)

def valid(v,m):
    return min(v)>=0 and max(v)<=m and max(sums(v))<=m

reports=[]
for m in (20,100,1000):
    values=range(m+1) if m<=100 else (0,1,2,3,498,499,500,501,997,998,999,1000)
    checked=unsafe_orders=0
    for v in product(values,repeat=3):
        if not valid(v,m):continue
        for i,j,k in ((0,1,2),(1,2,0),(2,0,1)):
            for d in (-1,1):
                end=list(v);end[i]+=d;end[j]+=d;end[k]-=d
                if not valid(end,m):continue
                # Internal witness: decreases precede increases. All states bounded.
                changes=((k,-1),(i,1),(j,1)) if d==1 else ((i,-1),(j,-1),(k,1))
                state=list(v)
                for pos,step in changes:
                    state[pos]+=step
                    assert valid(state,m),(m,v,changes,state)
                assert state==end
                old=list(sums(v));old[((0,1),(1,2),(2,0)).index((i,j))]+=2*d
                assert sums(end)==tuple(old)
                state=list(v)
                for pos,step in reversed(changes):
                    state[pos]+=step
                    if not valid(state,m):unsafe_orders+=1;break
                checked+=1
    reports.append(dict(maximum=m,coverage='exhaustive' if m<=100 else 'boundary sample',valid_changes=checked,reverse_order_violations=unsafe_orders))
assert all(r['reverse_order_violations'] for r in reports)
print(json.dumps({'status':'PASS','reports':reports}))
