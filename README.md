# FuelKit — Coach Abuzaid Open Source Labs
Private alpha engineering draft. Deterministic calculation helpers, not a diet prescription or medical advice. The Mifflin–St Jeor equation estimates resting energy expenditure in adults; it does not measure expenditure, account for all individual conditions, or support universal calorie targets. Activity factors are explicitly provided by the caller. Macro energy uses conventional 4/4/9 kcal/g factors, which are approximations and exclude alcohol/fiber-specific treatment. Human review and source verification are required before public release.

Node 20+, no runtime dependencies. Run `npm test`.
## API
- `estimateRestingEnergy({weightKg,heightCm,ageYears,equationVariant})`
- `estimateDailyEnergy(restingKcal,activityFactor)`
- `macroEnergy({proteinG,carbsG,fatG})`
- `allocateMacros({energyKcal,proteinG,fatG})` returns remaining carbs, not a recommendation.
Do not use for children, pregnancy, clinical nutrition, or an eating disorder without qualified guidance. No prescription targets generated.
