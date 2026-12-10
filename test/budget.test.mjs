import test from 'node:test';import assert from 'node:assert/strict';import {auditMacroBudget} from '../src/index.mjs';
const macros={proteinG:150,carbsG:200,fatG:60};
test('exact macro budget',()=>{const r=auditMacroBudget({targetKcal:1940,macros});assert.equal(r.actualKcal,1940);assert.equal(r.withinTolerance,true);});
test('signed mismatch',()=>{const r=auditMacroBudget({targetKcal:2000,macros});assert.equal(r.deltaKcal,-60);assert.equal(r.withinTolerance,false);});
test('tolerance and missing input',()=>{assert.equal(auditMacroBudget({targetKcal:1945,macros,toleranceKcal:5}).withinTolerance,true);assert.throws(()=>auditMacroBudget({targetKcal:1940,macros:{proteinG:150}}),RangeError);assert.throws(()=>auditMacroBudget({targetKcal:1940,macros,toleranceKcal:101}),RangeError);});