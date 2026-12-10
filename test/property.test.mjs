import test from 'node:test';
import assert from 'node:assert/strict';
import {auditMacroBudget,allocateMacros} from '../src/index.mjs';
test('10000 seeded macro arithmetic cases',()=>{
 let seed=127;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<10000;i++){
  const p=Math.floor(rand()*300),c=Math.floor(rand()*500),f=Math.floor(rand()*180),k=4*p+4*c+9*f;
  if(k<21)continue;
  const target=k+(i%2?20:-20);
  const r=auditMacroBudget({targetKcal:target,macros:{proteinG:p,carbsG:c,fatG:f},toleranceKcal:20});
  assert.equal(r.actualKcal,k);assert.equal(r.deltaKcal,k-target);assert.equal(r.withinTolerance,true);
  assert.equal(allocateMacros({energyKcal:k,proteinG:p,fatG:f}).carbsG,c);
 }
});