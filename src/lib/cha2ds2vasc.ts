// CHA2DS2-VASc — Recommandations ESC 2020 sur la fibrillation atriale

export interface Cha2ds2VascInput {
  chf: boolean; // Insuffisance cardiaque congestive / dysfonction VG
  hypertension: boolean;
  age: number;
  diabetes: boolean;
  strokeHistory: boolean; // AVC / AIT / thromboembolie antérieure
  vascularDisease: boolean; // IDM, AOMI, plaque aortique
  sex: 'male' | 'female';
}

export interface Cha2ds2VascResult {
  score: number;
  annualStrokeRisk: string;
  recommendation: string;
}

const RISK_BY_SCORE: Record<number, string> = {
  0: '0 %',
  1: '1,3 %',
  2: '2,2 %',
  3: '3,2 %',
  4: '4,0 %',
  5: '6,7 %',
  6: '9,8 %',
  7: '9,6 %',
  8: '6,7 %',
  9: '15,2 %',
};

export function calculateCha2ds2Vasc(input: Cha2ds2VascInput): Cha2ds2VascResult {
  let score = 0;
  if (input.chf) score += 1;
  if (input.hypertension) score += 1;
  if (input.age >= 75) score += 2;
  else if (input.age >= 65) score += 1;
  if (input.diabetes) score += 1;
  if (input.strokeHistory) score += 2;
  if (input.vascularDisease) score += 1;
  if (input.sex === 'female') score += 1;

  const annualStrokeRisk = RISK_BY_SCORE[Math.min(score, 9)] ?? RISK_BY_SCORE[9];

  let recommendation: string;
  const nonSexScore = input.sex === 'female' ? score - 1 : score;
  if (nonSexScore === 0) {
    recommendation = "Anticoagulation non recommandée (risque thromboembolique faible).";
  } else if (nonSexScore === 1) {
    recommendation =
      'Anticoagulation orale à envisager selon le profil individuel (risque hémorragique, préférence du patient).';
  } else {
    recommendation = 'Anticoagulation orale recommandée (AOD en première intention, sauf contre-indication).';
  }

  return { score, annualStrokeRisk, recommendation };
}
