import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export function evaluate(candidate, test, asOf) {
  if (!test.observedBuild || test.observedBuild !== candidate) return {rule:'R01',decision:'HOLD'};
  if (test.status === 'FAILED' && test.critical) return {rule:'R02',decision:'HOLD'};
  if (test.status !== 'PASS' && test.status !== 'FAILED') return {rule:'R03',decision:'HOLD'};
  if (test.status === 'FAILED') {
    const w=test.waiver;
    const valid=w && [w.id,w.owner,w.risk].every(x=>typeof x==='string' && x.trim()) && w.build===candidate && /^\d{4}-\d{2}-\d{2}$/.test(w.expiry) && Number.isFinite(Date.parse(w.expiry)) && new Date(w.expiry).toISOString().slice(0,10)===w.expiry && w.expiry>asOf;
    return {rule:'R04',decision:valid?'CONDITIONAL':'HOLD'};
  }
  return {rule:'R05',decision:'QA_READY'};
}
export function summary(rows) {
  return !rows.length || rows.some(r=>r.decision==='HOLD')?'HOLD':rows.some(r=>r.decision==='CONDITIONAL')?'CONDITIONAL':'QA_READY';
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
 const f=JSON.parse(readFileSync(new URL('./fixture.json',import.meta.url),'utf8'));
 const results=f.tests.map(({expected,...t})=>{
  const actual=evaluate(f.candidate,t,f.asOf);
  assert.deepEqual(actual,expected,t.id);
  return {id:t.id,...actual};
 });
 assert.equal(summary(results),'HOLD');
 console.log(JSON.stringify({results,releaseDecision:summary(results)},null,2));
}
