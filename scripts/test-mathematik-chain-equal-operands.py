"""Internal bounded audit; not an instructional method or learner requirement."""
from itertools import product
import json
cases=0
for m in (20,100):
 for signs in product((1,-1),repeat=2):
  for s in range(m+1):
   actual={e:set() for e in range(m+1)}
   for x in range(m+1):
    z=s+signs[0]*x;e=z+signs[1]*x
    if 0<=z<=m and 0<=e<=m:actual[e].add(x)
   for e in range(m+1):
    if signs==(1,1):expected={(e-s)//2} if e>=s and (e-s)%2==0 else set()
    elif signs==(-1,-1):expected={(s-e)//2} if s>=e and (s-e)%2==0 else set()
    elif signs==(1,-1):expected=set(range(m-s+1)) if e==s else set()
    else:expected=set(range(s+1)) if e==s else set()
    assert actual[e]==expected,(m,signs,s,e)
    cases+=1
assert cases==42568
print(json.dumps({"status":"PASS","endpoint_cases":cases,"exhaustive_maxima":[20,100],"limit":"Finite exhaustive test; general formulas justified separately. Not learner instructions."}))
