import test from 'node:test';
import assert from 'node:assert/strict';
import {measure,criteria,baseline,outline} from '../src/pages/evidence.mjs';
test('scores are derived from evidence IDs, not user input',()=>{
  assert.equal(measure(baseline).score,75);
  assert.equal(measure(['ui','ui','unknown']).score,25);
  assert.equal(measure([]).score,0);
  assert.equal(measure(criteria.map(x=>x.id)).score,100);
});
test('report and screen use the same model',()=>{
  assert.equal(measure(baseline).gaps[0].id,'server');
  assert.match(outline(baseline),/75 \/ 100/);
  assert.match(outline([]),/未选 · React/);
});
