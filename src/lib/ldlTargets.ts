// Objectifs de LDL-cholestérol selon les recommandations ESC/EAS 2019 sur les
// dyslipidémies et ESC 2021 sur la prévention cardiovasculaire (Table 7).

export type CvRiskCategory = 'low' | 'low-moderate' | 'moderate' | 'high' | 'very-high';

export interface LdlTarget {
  category: CvRiskCategory;
  label: string;
  ldlTargetMmol: number;
  ldlTargetMgdl: number;
  ldlTargetLabel: string;
  reductionAdvice: string;
  description: string;
}

export const LDL_TARGETS: Record<CvRiskCategory, LdlTarget> = {
  low: {
    category: 'low',
    label: 'Risque faible',
    ldlTargetMmol: 3.0,
    ldlTargetMgdl: 116,
    ldlTargetLabel: '< 3,0 mmol/L (< 116 mg/dL)',
    reductionAdvice: '',
    description: 'Mesures hygiéno-diététiques ; traitement médicamenteux rarement indiqué.',
  },
  'low-moderate': {
    category: 'low-moderate',
    label: 'Risque faible à modéré',
    ldlTargetMmol: 3.0,
    ldlTargetMgdl: 116,
    ldlTargetLabel: '< 3,0 mmol/L (< 116 mg/dL), à rapprocher de < 2,6 mmol/L (< 100 mg/dL) si le risque se rapproche du seuil de risque élevé',
    reductionAdvice: '',
    description:
      "SCORE2/SCORE2-OP ne distingue pas faible/modéré : objectif à individualiser selon la position du risque dans l'intervalle. Privilégier les mesures hygiéno-diététiques.",
  },
  moderate: {
    category: 'moderate',
    label: 'Risque modéré',
    ldlTargetMmol: 2.6,
    ldlTargetMgdl: 100,
    ldlTargetLabel: '< 2,6 mmol/L (< 100 mg/dL)',
    reductionAdvice: '',
    description: "Envisager un traitement si le risque persiste après optimisation du mode de vie.",
  },
  high: {
    category: 'high',
    label: 'Risque élevé',
    ldlTargetMmol: 1.8,
    ldlTargetMgdl: 70,
    ldlTargetLabel: '< 1,8 mmol/L (< 70 mg/dL)',
    reductionAdvice: 'et réduction ≥ 50 % par rapport à la valeur de base',
    description: 'Statine recommandée, associée si besoin à ézétimibe ± anti-PCSK9.',
  },
  'very-high': {
    category: 'very-high',
    label: 'Risque très élevé',
    ldlTargetMmol: 1.4,
    ldlTargetMgdl: 55,
    ldlTargetLabel: '< 1,4 mmol/L (< 55 mg/dL)',
    reductionAdvice: 'et réduction ≥ 50 % par rapport à la valeur de base',
    description:
      "Statine de forte intensité d'emblée, associée à ézétimibe ± anti-PCSK9 si objectif non atteint. Cible < 1,0 mmol/L (< 40 mg/dL) si récidive d'événement dans les 2 ans sous statine maximale tolérée (ESC/EAS 2019).",
  },
};

export function mapScore2CategoryToRisk(category: 'low-moderate' | 'high' | 'very-high'): CvRiskCategory {
  return category;
}

export function mapScore2DiabetesCategoryToRisk(
  category: 'low' | 'moderate' | 'high' | 'very-high',
): CvRiskCategory {
  return category;
}
