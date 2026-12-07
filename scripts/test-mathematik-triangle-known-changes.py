"""Internal invariant audit, not a prescribed learner method."""
from itertools import product
import json

def sums(v):return (v[0]+v[1],v[1]+v[2],v[2]+v[0])
def valid(v,m):return min(v)>=0 and max(v)<=m and max(sums(v))<=m
reports=[]
for m in (6,20,100,1000):
    domain=range(m+1) if m==6 else sorted({0,1,2,m//2-1,m//2,m//2+1,m-2,m-1,m})
    triples=[v for v in product(domain,repeat=3) if valid(v,m)]
    count=0
    for start in triples:
        for end in triples:
            if start==end:continue
            v=list(start)
            # Witness in at most six coordinate segments. Each segment is monotone.
            for i in range(3):
                v[i]=min(start[i],end[i]);assert valid(v,m)
            for i in range(3):
                v[i]=end[i];assert valid(v,m)
            assert tuple(v)==end
            # Independent signed difference identity; used only internally.
            delta=[end[i]-start[i] for i in range(3)]
            assert tuple(sums(end)[i]-sums(start)[i] for i in range(3))==sums(delta)
            count+=1
    reports.append(dict(maximum=m,coverage='exhaustive' if m==6 else 'boundary sample',pairs=count))
print(json.dumps({'status':'PASS','reports':reports,'limit':'Only M6 exhaustive; other frames sampled. Internal invariant proof supplements samples, no learner formula or method mandated.'}))
