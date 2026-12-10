# FuelKit — Coach Abuzaid Open Source Labs
Stable calculation API within the documented scope. Deterministic calculation helpers, not a diet prescription or medical advice. The Mifflin–St Jeor equation estimates resting energy expenditure in adults; it does not measure expenditure, account for all individual conditions, or support universal calorie targets. Activity factors are explicitly provided by the caller. Macro energy uses conventional 4/4/9 kcal/g factors, which are approximations and exclude alcohol/fiber-specific treatment. Human review remains required for individualized nutrition decisions.

Node 20+, no runtime dependencies. Run `npm test`.
## API
- `estimateRestingEnergy({weightKg,heightCm,ageYears,equationVariant})`
- `estimateDailyEnergy(restingKcal,activityFactor)`
- `macroEnergy({proteinG,carbsG,fatG})`
- `allocateMacros({energyKcal,proteinG,fatG})` returns remaining carbs, not a recommendation.
Do not use for children, pregnancy, clinical nutrition, or an eating disorder without qualified guidance. No prescription targets generated.

## Release status

Stable deterministic adult resting-energy estimation and 4/4/9 macro arithmetic API. Mifflin-St Jeor is a population-derived estimate, not measured expenditure; activity multipliers and macro targets are caller inputs. No dietary prescription, clinical use, or independent scientific validation. Reference: https://pubmed.ncbi.nlm.nih.gov/2305711/

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser checks on Chrome, Edge, Firefox and WebKit; no claim of native device or email-client support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-fuelkit/releases/download/v1.0.0/abuzaid-fuelkit-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Rejects non-finite resting energy calculations and includes TypeScript declarations. No new nutrition prescriptions or validated physiological ranges are implied.

### Installation
`npm install https://github.com/coachabuzaid-spec/abuzaid-fuelkit/releases/download/v1.0.0/abuzaid-fuelkit-1.0.0.tgz`

Registry publication is separate.

```js
import { estimateRestingEnergy, estimateDailyEnergy } from 'abuzaid-fuelkit';
const estimate = estimateRestingEnergy({weightKg:80,heightCm:180,ageYears:30,equationVariant:'male'});
console.log(estimateDailyEnergy(estimate.kcal,1.5)); // illustrative adult calculation
```

## 1.1.0-beta.1: macro budget audit. Compare caller-provided kcal target with 4/4/9 macro arithmetic, signed difference and explicit tolerance. This is a consistency check, not a dietary prescription or measured food energy; fiber, alcohol, labeling and other factors can differ.

## Practical example: nutrition-plan consistency

Import auditMacroBudget from the released package. For a target of 2,000 kcal with 150 g protein, 200 g carbohydrate and 60 g fat, the 4/4/9 arithmetic totals 1,940 kcal. The result reports a -60 kcal difference rather than silently changing the meal plan. This is an arithmetic QA tool, not nutritional advice, measured food energy or a clinical validation.
## Release candidate 1.1.0-rc.1
Adds reproducible seeded property tests. Runtime implementation unchanged from beta. Prior stable release remains available. No production or clinical certification.

## Scoped 1.1.0 release preparation
Tested on Node 22 and 24. Stable means the documented API scope only; not clinical, accessibility or production-site certification. Release is distributed as a GitHub archive, not an npm registry publication. Existing v1.0.0 remains available for rollback.
