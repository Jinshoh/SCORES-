// SCORE2-Diabetes
// Source : SCORE2-Diabetes Working Group & ESC CVD Risk Collaboration,
// "SCORE2-Diabetes: 10-year cardiovascular risk estimation in type 2 diabetes
// in Europe", Eur Heart J 2023;44:2544-2556.
// Coefficients vérifiés à partir de l'implémentation open-source du package R
// RiskScorescvd (dvicencio/RiskScorescvd).
// Population cible : diabète de type 2, 40-69 ans, sans maladie cardiovasculaire
// athéroscléreuse ni atteinte sévère d'organe cible.

import type { RiskRegion, Sex } from './score2';

export interface Score2DiabetesInput {
  age: number; // 40-69
  sex: Sex;
  smoker: boolean;
  sbp: number; // mmHg
  totalChol: number; // mmol/L
  hdl: number; // mmol/L
  region: RiskRegion;
  ageAtDiabetesDiagnosis: number;
  hba1c: number; // mmol/mol
  egfr: number; // mL/min/1.73m2
}

export interface Score2DiabetesResult {
  risk: number; // % à 10 ans
  category: 'low' | 'moderate' | 'high' | 'very-high';
}

const SCALES: Record<RiskRegion, Record<Sex, [number, number]>> = {
  low: { male: [-0.5699, 0.7476], female: [-0.738, 0.7019] },
  moderate: { male: [-0.1565, 0.8009], female: [-0.3143, 0.7701] },
  high: { male: [0.3207, 0.936], female: [0.571, 0.9369] },
  'very-high': { male: [0.5836, 0.8294], female: [0.9412, 0.8329] },
};

export function calculateScore2Diabetes(input: Score2DiabetesInput): Score2DiabetesResult {
  const { age, sex, region, egfr, hba1c } = input;
  const smoker = input.smoker ? 1 : 0;
  const diabetes = 1;
  const cage = (age - 60) / 5;
  const csbp = (input.sbp - 120) / 20;
  const ctchol = (input.totalChol - 6) / 1;
  const chdl = (input.hdl - 1.3) / 0.5;
  const cDiabAge = (input.ageAtDiabetesDiagnosis - 50) / 5;
  const cHba1c = (hba1c - 31) / 9.34;
  const cLogEgfr = (Math.log(egfr) - 4.5) / 0.15;

  const [scale1, scale2] = SCALES[region][sex];

  let x: number;
  let baseline: number;
  if (sex === 'male') {
    x =
      0.5368 * cage +
      0.4774 * smoker +
      0.1322 * csbp +
      0.6457 * diabetes +
      0.1102 * ctchol +
      -0.1087 * chdl +
      -0.0672 * cage * smoker +
      -0.0268 * cage * csbp +
      -0.0983 * cage * diabetes +
      -0.0181 * cage * ctchol +
      0.0095 * cage * chdl +
      -0.0998 * diabetes * cDiabAge +
      0.0955 * cHba1c +
      -0.0591 * cLogEgfr +
      0.0058 * cLogEgfr * cLogEgfr +
      -0.0134 * cHba1c * cage +
      0.0115 * cLogEgfr * cage;
    baseline = 0.9605;
  } else {
    x =
      0.6624 * cage +
      0.6139 * smoker +
      0.1421 * csbp +
      0.8096 * diabetes +
      0.1127 * ctchol +
      -0.1568 * chdl +
      -0.1122 * cage * smoker +
      -0.0167 * cage * csbp +
      -0.1272 * cage * diabetes +
      -0.02 * cage * ctchol +
      0.0186 * cage * chdl +
      -0.118 * diabetes * cDiabAge +
      0.1173 * cHba1c +
      -0.064 * cLogEgfr +
      0.0062 * cLogEgfr * cLogEgfr +
      -0.0196 * cHba1c * cage +
      0.0169 * cLogEgfr * cage;
    baseline = 0.9776;
  }

  const uncalibrated = 1 - Math.pow(baseline, Math.exp(x));
  const riskFraction = 1 - Math.exp(-Math.exp(scale1 + scale2 * Math.log(-Math.log(1 - uncalibrated))));
  const risk = Math.round(riskFraction * 1000) / 10;

  let category: Score2DiabetesResult['category'];
  if (risk < 5) category = 'low';
  else if (risk < 10) category = 'moderate';
  else if (risk < 20) category = 'high';
  else category = 'very-high';

  return { risk, category };
}
