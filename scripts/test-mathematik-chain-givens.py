"""Internal audit: known signs, free nonnegative operands, given endpoints only."""
from itertools import product
import json
count=0
for m in (4,):
 for length in range(1,5):
  for signs in product((-1,1),repeat=length):
   actual=set()
   for path in product(range(m+1),repeat=length+1):
    if all((path[i+1]-path[i])*signs[i]>=0 for i in range(length)):
     actual.add((path[0],path[-1]))
   for a,b in product(range(m+1),repeat=2):
    expected=(a==b or (b>a and 1 in signs) or (b<a and -1 in signs))
    assert ((a,b) in actual)==expected
    if expected:
     operands=[0]*length
     if a!=b:operands[signs.index(1 if b>a else -1)]=abs(b-a)
     v=a
     for sign,operand in zip(signs,operands):
      v+=sign*operand;assert 0<=v<=m and 0<=operand<=m
     assert v==b
    count+=1
print(json.dumps({'status':'PASS','endpoint_cases':count,'maximum':4,'lengths':[1,2,3,4],'limit':'Exhaustive only in stated finite frame. General existence follows from one compatible signed step and zero remaining operands. No learner algorithm or unconstrained-length requirement.'}))
