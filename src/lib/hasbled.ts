// HAS-BLED — Recommandations ESC 2020 sur la fibrillation atriale

export interface HasBledInput {
  hypertension: boolean; // PAS > 160 mmHg non contrôlée
  abnormalRenalFunction: boolean;
  abnormalLiverFunction: boolean;
  strokeHistory: boolean;
  bleedingHistory: boolean; // antécédent hémorragique ou prédisposition
  labileInr: boolean; // INR instable / TTR < 60 %
  elderly: boolean; // âge > 65 ans
  drugs: boolean; // antiagrégants/AINS associés
  alcohol: boolean; // ≥ 8 unités/semaine
}

export interface HasBledResult {
  score: number;
  riskLevel: string;
  recommendation: string;
}

export function calculateHasBled(input: HasBledInput): HasBledResult {
  let score = 0;
  if (input.hypertension) score += 1;
  if (input.abnormalRenalFunction) score += 1;
  if (input.abnormalLiverFunction) score += 1;
  if (input.strokeHistory) score += 1;
  if (input.bleedingHistory) score += 1;
  if (input.labileInr) score += 1;
  if (input.elderly) score += 1;
  if (input.drugs) score += 1;
  if (input.alcohol) score += 1;

  let riskLevel: string;
  let recommendation: string;
  if (score <= 2) {
    riskLevel = 'Faible';
    recommendation = 'Risque hémorragique faible : suivi standard sous anticoagulation.';
  } else {
    riskLevel = 'Élevé';
    recommendation =
      "Score ≥ 3 : ne contre-indique pas l'anticoagulation mais impose d'identifier et corriger les facteurs de risque modifiables (PA, INR, alcool, médicaments associés) et un suivi rapproché.";
  }

  return { score, riskLevel, recommendation };
}
