# FuelKit — Coach Abuzaid Open Source Labs
Experimental public alpha. Deterministic calculation helpers, not a diet prescription or medical advice. The Mifflin–St Jeor equation estimates resting energy expenditure in adults; it does not measure expenditure, account for all individual conditions, or support universal calorie targets. Activity factors are explicitly provided by the caller. Macro energy uses conventional 4/4/9 kcal/g factors, which are approximations and exclude alcohol/fiber-specific treatment. Human review and source verification are required before a stable release.

Node 20+, no runtime dependencies. Run `npm test`.
## API
- `estimateRestingEnergy({weightKg,heightCm,ageYears,equationVariant})`
- `estimateDailyEnergy(restingKcal,activityFactor)`
- `macroEnergy({proteinG,carbsG,fatG})`
- `allocateMacros({energyKcal,proteinG,fatG})` returns remaining carbs, not a recommendation.
Do not use for children, pregnancy, clinical nutrition, or an eating disorder without qualified guidance. No prescription targets generated.

## Release status
This repository is an early open-source preview by Coach Abuzaid Open Source Labs. The current functionality is deliberately limited to the documented scope. Passing unit tests is not evidence of clinical safety, security certification, browser compatibility or production readiness. No package has been published to npm. No guarantees are made.

## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Rejects non-finite resting energy calculations and includes TypeScript declarations. No new nutrition prescriptions or validated physiological ranges are implied.

### Installation (after publication)
`npm install abuzaid-fuelkit@0.1.0-alpha.3`

```js
import { estimateRestingEnergy, estimateDailyEnergy } from 'abuzaid-fuelkit';
const estimate = estimateRestingEnergy({weightKg:80,heightCm:180,ageYears:30,equationVariant:'male'});
console.log(estimateDailyEnergy(estimate.kcal,1.5)); // illustrative adult calculation
```
