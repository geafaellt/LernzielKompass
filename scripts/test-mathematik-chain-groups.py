"""Internal bounded audit; distinct group labels do not imply unequal values."""
from itertools import product
import json

def partitions(n):
 def extend(p):
  if len(p)==n:
   yield tuple(p);return
  for value in range(max(p)+2):yield from extend(p+[value])
 yield from extend([0])

cases=paths_checked=0;m=3
for n in (2,3,4):
 for signs in product((1,-1),repeat=n):
  for groups in partitions(n):
   if len(set(groups))<2 or len(set(groups))==n:continue
   for start in range(m+1):
    by_operands=set()
    for assignment in product(range(m+1),repeat=max(groups)+1):
     values=[start]
     for sign,group in zip(signs,groups):values.append(values[-1]+sign*assignment[group])
     if all(0<=v<=m for v in values):by_operands.add(tuple(values))
    by_states=set()
    for tail in product(range(m+1),repeat=n):
     values=(start,)+tail;operands=tuple((values[i+1]-values[i])*signs[i] for i in range(n))
     if min(operands)<0:continue
     if all(operands[i]==operands[j] for i in range(n) for j in range(n) if groups[i]==groups[j]):by_states.add(values)
    assert by_operands==by_states,(signs,groups,start)
    paths_checked+=len(by_operands);cases+=1
# Different labels may have equal values; no unstated inequality constraint.
assert (0,1,2,3) in {(0,x,x+y,2*x+y) for x in range(4) for y in range(4) if 2*x+y<=3}
# Separate segments can conflict about the shared group.
assert not any(x==1 and x+y==2 and 2*x+y==4 for x in range(4) for y in range(4))
print(json.dumps({"status":"PASS","structures_and_starts":cases,"valid_paths":paths_checked,"maximum":m,"lengths":[2,3,4],"limit":"Exhaustive only in stated finite frame. Equal valid path sets remain equal after any fixed-checkpoint filter. Not a learner method."}))
