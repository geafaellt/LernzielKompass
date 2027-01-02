"""Validate the deduplicated completion register; content decisions remain human/source reviews."""
import json
from pathlib import Path
from collections import Counter
import csv

root = Path(__file__).resolve().parents[1]
folder = root / 'curriculum/mathematik'
inventory = json.loads((folder / 'individual_review_inventory.json').read_text())
progress = json.loads((folder / 'review_progress.json').read_text())
rows = inventory['rows']
by_id = {r['gs_id']: r for r in rows}
assert len(by_id) == len(rows), 'Duplicate source row'
allowed = {'not_individually_audited', 'open_connection_decision',
           'closure_review_required', 'decided_with_limits'}
assert all(r['status'] in allowed and r['reason'] and r['target'] for r in rows)
assert all(r['url'].endswith('#' + r['gs_id']) for r in rows)
with (folder / 'row_audit.csv').open(newline='') as f:
    audit = {r['Ziel-ID']: r for r in csv.DictReader(f)}
assert set(audit) <= set(by_id), 'Audited source rows missing from full inventory'
for r in rows:
    assert r['audit_present'] == (r['gs_id'] in audit)
    if not r['audit_present']:
        assert r['status'] == 'not_individually_audited', 'Inventoried is not reviewed'
questions = {q['gs_id'] for q in progress['open_questions']}
assert questions == {r['gs_id'] for r in rows if r['status'] == 'open_connection_decision'}
if progress['complete']:
    assert progress['next_id'] is None and not questions
else:
    assert by_id[progress['next_id']]['status'] != 'decided_with_limits'
counts = dict(Counter(r['status'] for r in rows))
for status in allowed:
    counts.setdefault(status, 0)  # Keep the explicit zero when the register is empty.
expected = {'total': len(rows), **counts,
            'pending_row_decisions': len(rows) - counts.get('decided_with_limits', 0),
            'by_grade': {g: dict(Counter(r['status'] for r in rows if r['grade'] == g))
                         for g in ['1/2', '3', '4']}}
assert inventory['counts'] == expected
assert progress['individual_review_inventory']['counts'] == expected
assert progress['complete'] is False or expected['pending_row_decisions'] == 0
print(f"PASS: {len(rows)} unique GS rows; {expected['pending_row_decisions']} pending row decisions; "
      f"{len(questions)} concrete register questions; inventory and review kept separate.")
