// CKD-EPI 2021 (équation créatinine, sans variable ethnique)
// Source : Inker LA et al., "New Creatinine- and Cystatin C-Based Equations
// to Estimate GFR without Race", N Engl J Med 2021;385:1737-1749.

import type { Sex } from './score2';

export interface CkdEpiResult {
  egfr: number; // mL/min/1.73m²
  stage: string;
  stageLabel: string;
}

export function calculateCkdEpi2021(creatinineMgdl: number, age: number, sex: Sex): CkdEpiResult {
  const kappa = sex === 'female' ? 0.7 : 0.9;
  const alpha = sex === 'female' ? -0.241 : -0.302;
  const sexFactor = sex === 'female' ? 1.012 : 1;

  const scrOverK = creatinineMgdl / kappa;
  const minTerm = Math.pow(Math.min(scrOverK, 1), alpha);
  const maxTerm = Math.pow(Math.max(scrOverK, 1), -1.2);

  const egfrRaw = 142 * minTerm * maxTerm * Math.pow(0.9938, age) * sexFactor;
  const egfr = Math.round(egfrRaw * 10) / 10;

  let stage: string;
  let stageLabel: string;
  if (egfr >= 90) {
    stage = 'G1';
    stageLabel = 'Fonction rénale normale (G1)';
  } else if (egfr >= 60) {
    stage = 'G2';
    stageLabel = 'Légèrement diminuée (G2)';
  } else if (egfr >= 45) {
    stage = 'G3a';
    stageLabel = 'Insuffisance rénale modérée (G3a)';
  } else if (egfr >= 30) {
    stage = 'G3b';
    stageLabel = 'Insuffisance rénale modérée à sévère (G3b)';
  } else if (egfr >= 15) {
    stage = 'G4';
    stageLabel = 'Insuffisance rénale sévère (G4)';
  } else {
    stage = 'G5';
    stageLabel = 'Insuffisance rénale terminale (G5)';
  }

  return { egfr, stage, stageLabel };
}
