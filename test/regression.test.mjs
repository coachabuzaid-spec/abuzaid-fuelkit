import test from 'node:test';import assert from 'node:assert/strict';import {estimateRestingEnergy,estimateDailyEnergy,macroEnergy,allocateMacros} from '../src/index.mjs';
test('overflow cannot produce infinite resting energy',()=>assert.throws(()=>estimateRestingEnergy({weightKg:Number.MAX_VALUE,heightCm:180,ageYears:30,equationVariant:'male'})));
test('daily energy overflow is rejected',()=>assert.throws(()=>estimateDailyEnergy(Number.MAX_VALUE,2)));
test('zero remaining carbohydrate is valid arithmetic',()=>assert.deepEqual(allocateMacros({energyKcal:400,proteinG:100,fatG:0}),{energyKcal:400,proteinG:100,fatG:0,carbsG:0}));
test('decimal amounts preserve arithmetic within floating point tolerance',()=>assert.ok(Math.abs(macroEnergy({proteinG:0.1,carbsG:0.2,fatG:0.3})-3.9)<1e-12));
