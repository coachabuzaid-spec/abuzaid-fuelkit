import test from 'node:test';import assert from 'node:assert/strict';import {estimateRestingEnergy,estimateDailyEnergy,macroEnergy,allocateMacros} from '../src/index.mjs';
test('Mifflin male example',()=>assert.equal(estimateRestingEnergy({weightKg:80,heightCm:180,ageYears:30,equationVariant:'male'}).kcal,1780));
test('Mifflin female example',()=>assert.equal(estimateRestingEnergy({weightKg:80,heightCm:180,ageYears:30,equationVariant:'female'}).kcal,1614));
test('rejects minor and missing variant',()=>{assert.throws(()=>estimateRestingEnergy({weightKg:80,heightCm:180,ageYears:17,equationVariant:'male'}));assert.throws(()=>estimateRestingEnergy({weightKg:80,heightCm:180,ageYears:30}));});
test('daily energy multiplier',()=>assert.equal(estimateDailyEnergy(1600,1.5).kcal,2400));
test('macro energy',()=>assert.equal(macroEnergy({proteinG:150,carbsG:200,fatG:60}),1940));
test('macro budget round trip',()=>{const p=allocateMacros({energyKcal:2200,proteinG:150,fatG:60});assert.equal(macroEnergy(p),2200);});
test('rejects impossible budget and nonfinite values',()=>{assert.throws(()=>allocateMacros({energyKcal:100,proteinG:100,fatG:50}));assert.throws(()=>macroEnergy({proteinG:Infinity,carbsG:100,fatG:10}));});
