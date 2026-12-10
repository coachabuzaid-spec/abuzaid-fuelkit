export type EquationVariant = 'male' | 'female';
export interface RestingEnergyInput { weightKg:number; heightCm:number; ageYears:number; equationVariant:EquationVariant }
export interface Macros { proteinG:number; carbsG:number; fatG:number }
export function estimateRestingEnergy(input:RestingEnergyInput): {kcal:number;method:string;estimated:true};
export function estimateDailyEnergy(restingKcal:number,activityFactor:number): {kcal:number;estimated:true;activityFactor:number};
export function macroEnergy(input:Macros):number;
export function allocateMacros(input:{energyKcal:number;proteinG:number;fatG:number}):Macros & {energyKcal:number};

export function auditMacroBudget(input:{targetKcal:number;macros:Macros;toleranceKcal?:number}):{targetKcal:number;actualKcal:number;deltaKcal:number;withinTolerance:boolean;toleranceKcal:number;method:string};
