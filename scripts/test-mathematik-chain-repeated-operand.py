"""Internal check: one common unknown across a fixed chain, not a learner algorithm."""
from itertools import product
import json
cases=0
m=3
for n in (2,3,4):
 for signs in product((1,-1),repeat=n):
  prefix=[0]
  for sign in signs:prefix.append(prefix[-1]+sign)
  for s in range(m+1):
   actual=[]
   for x in range(m+1):
    v=[s]
    for sign in signs:v.append(v[-1]+sign*x)
    if all(0<=y<=m for y in v):actual.append((x,v))
   for mask in range(2**(n-1)):
    idx=tuple(i for i in range(1,n) if mask&(1<<(i-1)))+(n,)
    for known in product(range(m+1),repeat=len(idx)):
     direct={x for x,v in actual if tuple(v[i] for i in idx)==known}
     # Independent intersection of each prefix constraint, preserving all intermediate bounds.
     candidate=set(range(m+1))
     for i in range(1,n+1):candidate&={x for x in range(m+1) if 0<=s+prefix[i]*x<=m}
     for i,y in zip(idx,known):candidate&={x for x in range(m+1) if s+prefix[i]*x==y}
     assert direct==candidate,(signs,s,idx,known)
     cases+=1
assert not any(0+x==1 and 1+x==3 for x in range(4))
assert {x for x in range(4) if 0<=3+x<=3 and 3+x-x==3}=={0}
print(json.dumps({"status":"PASS","cases":cases,"maximum":m,"lengths":[2,3,4],"limit":"Exhaustive only in stated finite frame; general prefix identity proved by induction. Internal calculation only."}))
