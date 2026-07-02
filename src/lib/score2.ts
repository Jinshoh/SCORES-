// SCORE2 / SCORE2-OP
// Source : SCORE2 Working Group & ESC CVD Risk Collaboration,
// "SCORE2 risk prediction algorithms: new models to estimate 10-year risk
// of cardiovascular disease in Europe", Eur Heart J 2021;42:2439-2454
// et "SCORE2-OP risk prediction algorithms...", Eur Heart J 2021;42:2455-2467.
// Coefficients vérifiés à partir de l'implémentation open-source du package R
// RiskScorescvd (dvicencio/RiskScorescvd), fidèle au matériel supplémentaire original.

export type Sex = 'male' | 'female';
export type RiskRegion = 'low' | 'moderate' | 'high' | 'very-high';

export interface Score2Input {
  age: number; // 40-89
  sex: Sex;
  smoker: boolean;
  sbp: number; // mmHg
  totalChol: number; // mmol/L
  hdl: number; // mmol/L
  region: RiskRegion;
}

export interface Score2Result {
  risk: number; // % à 10 ans
  ageBand: '<50' | '50-69' | '>=70';
  category: 'low-moderate' | 'high' | 'very-high';
  model: 'SCORE2' | 'SCORE2-OP';
}

const SCALES: Record<RiskRegion, Record<Sex, { under70: [number, number]; over70: [number, number] }>> = {
  low: {
    male: { under70: [-0.5699, 0.7476], over70: [-0.34, 1.19] },
    female: { under70: [-0.738, 0.7019], over70: [-0.52, 1.01] },
  },
  moderate: {
    male: { under70: [-0.1565, 0.8009], over70: [0.01, 1.25] },
    female: { under70: [-0.3143, 0.7701], over70: [-0.1, 1.1] },
  },
  high: {
    male: { under70: [0.3207, 0.936], over70: [0.08, 1.15] },
    female: { under70: [0.571, 0.9369], over70: [0.38, 1.09] },
  },
  'very-high': {
    male: { under70: [0.5836, 0.8294], over70: [0.05, 0.7] },
    female: { under70: [0.9412, 0.8329], over70: [0.38, 0.69] },
  },
};

function classify(age: number, risk: number): { ageBand: Score2Result['ageBand']; category: Score2Result['category'] } {
  if (age < 50) {
    if (risk < 2.5) return { ageBand: '<50', category: 'low-moderate' };
    if (risk < 7.5) return { ageBand: '<50', category: 'high' };
    return { ageBand: '<50', category: 'very-high' };
  }
  if (age < 70) {
    if (risk < 5) return { ageBand: '50-69', category: 'low-moderate' };
    if (risk < 10) return { ageBand: '50-69', category: 'high' };
    return { ageBand: '50-69', category: 'very-high' };
  }
  if (risk < 7.5) return { ageBand: '>=70', category: 'low-moderate' };
  if (risk < 15) return { ageBand: '>=70', category: 'high' };
  return { ageBand: '>=70', category: 'very-high' };
}

export function calculateScore2(input: Score2Input): Score2Result {
  const { age, sex, region } = input;
  const smoker = input.smoker ? 1 : 0;
  const under70 = age < 70;
  const [scale1, scale2] = SCALES[region][sex][under70 ? 'under70' : 'over70'];

  let riskFraction: number;

  if (under70) {
    const cage = (age - 60) / 5;
    const csbp = (input.sbp - 120) / 20;
    const ctchol = (input.totalChol - 6) / 1;
    const chdl = (input.hdl - 1.3) / 0.5;

    let x: number;
    let baseline: number;
    if (sex === 'male') {
      x =
        0.3742 * cage +
        0.6012 * smoker +
        0.2777 * csbp +
        0.1458 * ctchol +
        -0.2698 * chdl +
        -0.0755 * cage * smoker +
        -0.0255 * cage * csbp +
        -0.0281 * cage * ctchol +
        0.0426 * cage * chdl;
      baseline = 0.9605;
    } else {
      x =
        0.4648 * cage +
        0.7744 * smoker +
        0.3131 * csbp +
        0.1002 * ctchol +
        -0.2606 * chdl +
        -0.1088 * cage * smoker +
        -0.0277 * cage * csbp +
        -0.0226 * cage * ctchol +
        0.0613 * cage * chdl;
      baseline = 0.9776;
    }
    const uncalibrated = 1 - Math.pow(baseline, Math.exp(x));
    riskFraction = 1 - Math.exp(-Math.exp(scale1 + scale2 * Math.log(-Math.log(1 - uncalibrated))));
  } else {
    // SCORE2-OP
    let x: number;
    let baseline: number;
    let offset: number;
    const cage = age - 73;
    const csbp = input.sbp - 150;
    const ctchol = input.totalChol - 6;
    const chdl = input.hdl - 1.4;

    if (sex === 'male') {
      x =
        0.0634 * cage +
        0.3524 * smoker +
        0.0094 * csbp +
        0.085 * ctchol +
        -0.3564 * chdl +
        -0.0247 * cage * smoker +
        -0.0005 * cage * csbp +
        0.0073 * cage * ctchol +
        0.0091 * cage * chdl;
      baseline = 0.7576;
      offset = 0.0929;
    } else {
      x =
        0.0789 * cage +
        0.4921 * smoker +
        0.0102 * csbp +
        0.0605 * ctchol +
        -0.304 * chdl +
        -0.0255 * cage * smoker +
        -0.0004 * cage * csbp +
        -0.0009 * cage * ctchol +
        0.0154 * cage * chdl;
      baseline = 0.8082;
      offset = 0.229;
    }
    const uncalibrated = 1 - Math.pow(baseline, Math.exp(x - offset));
    riskFraction = 1 - Math.exp(-Math.exp(scale1 + scale2 * Math.log(-Math.log(1 - uncalibrated))));
  }

  const risk = Math.round(riskFraction * 1000) / 10;
  const { ageBand, category } = classify(age, risk);

  return {
    risk,
    ageBand,
    category,
    model: under70 ? 'SCORE2' : 'SCORE2-OP',
  };
}

export const RISK_REGION_LABELS: Record<RiskRegion, string> = {
  low: 'Risque faible',
  moderate: 'Risque modéré',
  high: 'Risque élevé',
  'very-high': 'Risque très élevé',
};

// Classification indicative des pays par région de risque SCORE2 (ESC 2021).
// Liste non exhaustive fournie à titre d'aide ; en cas de doute se référer
// aux recommandations ESC 2021 sur la prévention cardiovasculaire.
export const COUNTRY_RISK_REGION: Record<string, RiskRegion> = {
  France: 'low',
  Belgique: 'low',
  Espagne: 'low',
  Luxembourg: 'low',
  'Pays-Bas': 'low',
  Norvège: 'low',
  Suisse: 'low',
  Israël: 'low',
  Danemark: 'low',
  Andorre: 'low',
  'Royaume-Uni': 'moderate',
  Allemagne: 'moderate',
  Italie: 'moderate',
  Portugal: 'moderate',
  Suède: 'moderate',
  Finlande: 'moderate',
  Grèce: 'moderate',
  Irlande: 'moderate',
  Islande: 'moderate',
  Malte: 'moderate',
  Autriche: 'moderate',
  Slovénie: 'moderate',
  'République tchèque': 'moderate',
  Pologne: 'high',
  Hongrie: 'high',
  Croatie: 'high',
  Roumanie: 'high',
  Estonie: 'high',
  Lettonie: 'high',
  Lituanie: 'high',
  Slovaquie: 'high',
  Serbie: 'high',
  Tunisie: 'high',
  Maroc: 'high',
  Algérie: 'high',
  Bulgarie: 'very-high',
  Biélorussie: 'very-high',
  Russie: 'very-high',
  Ukraine: 'very-high',
  Géorgie: 'very-high',
  'Autre / Non listé': 'moderate',
};
