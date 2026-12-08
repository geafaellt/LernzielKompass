"""Internal audit of fixed checkpoints and otherwise free nonnegative operands."""
from itertools import product,combinations
import json
cases=0
m=3
for n in (2,3,4):
 for signs in product((1,-1),repeat=n):
  paths=[v for v in product(range(m+1),repeat=n+1) if all((v[i+1]-v[i])*signs[i]>=0 for i in range(n))]
  for mask in range(1,2**(n-1)):
   idx=(0,)+tuple(i for i in range(1,n) if mask&(1<<(i-1)))+(n,)
   actual={tuple(v[i] for i in idx) for v in paths}
   for known in product(range(m+1),repeat=len(idx)):
    predicted=all(a==b or (b>a and 1 in signs[i:j]) or (b<a and -1 in signs[i:j]) for i,j,a,b in zip(idx,idx[1:],known,known[1:]))
    assert (known in actual)==predicted,(signs,idx,known)
    cases+=1
# Endpoints alone can be reachable while a fixed interior value is inconsistent.
assert not (1<=0) # 0 --minus--> 1 is impossible, even if a later plus returns a valid endpoint.
print(json.dumps({"status":"PASS","cases":cases,"maximum":m,"lengths":[2,3,4],"limit":"Exhaustive only in stated finite frame; general criterion justified by independent segments. No learner procedure."}))
