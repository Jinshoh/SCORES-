// FINDRISC (Finnish Diabetes Risk Score)
// Source : Lindström J, Tuomilehto J. "The diabetes risk score: a practical
// tool to predict type 2 diabetes risk", Diabetes Care 2003;26:725-731.

export interface FindriscInput {
  age: number;
  bmi: number;
  waistCm: number;
  sex: 'male' | 'female';
  dailyPhysicalActivity: boolean; // ≥ 30 min/jour
  dailyFruitVeg: boolean; // consommation quotidienne
  antihypertensiveTreatment: boolean;
  historyHighGlucose: boolean;
  familyHistoryDiabetes: 'none' | 'second-degree' | 'first-degree';
}

export interface FindriscResult {
  score: number;
  riskLevel: string;
  tenYearRisk: string;
}

export function calculateFindrisc(input: FindriscInput): FindriscResult {
  let score = 0;

  if (input.age >= 65) score += 4;
  else if (input.age >= 55) score += 3;
  else if (input.age >= 45) score += 2;

  if (input.bmi > 30) score += 3;
  else if (input.bmi >= 25) score += 1;

  if (input.sex === 'male') {
    if (input.waistCm > 102) score += 4;
    else if (input.waistCm >= 94) score += 3;
  } else {
    if (input.waistCm > 88) score += 4;
    else if (input.waistCm >= 80) score += 3;
  }

  if (!input.dailyPhysicalActivity) score += 2;
  if (!input.dailyFruitVeg) score += 1;
  if (input.antihypertensiveTreatment) score += 2;
  if (input.historyHighGlucose) score += 5;

  if (input.familyHistoryDiabetes === 'first-degree') score += 5;
  else if (input.familyHistoryDiabetes === 'second-degree') score += 3;

  let riskLevel: string;
  let tenYearRisk: string;
  if (score < 7) {
    riskLevel = 'Faible';
    tenYearRisk = 'environ 1 %';
  } else if (score <= 11) {
    riskLevel = 'Légèrement élevé';
    tenYearRisk = 'environ 4 %';
  } else if (score <= 14) {
    riskLevel = 'Modéré';
    tenYearRisk = 'environ 17 %';
  } else if (score <= 20) {
    riskLevel = 'Élevé';
    tenYearRisk = 'environ 33 %';
  } else {
    riskLevel = 'Très élevé';
    tenYearRisk = 'environ 50 %';
  }

  return { score, riskLevel, tenYearRisk };
}
