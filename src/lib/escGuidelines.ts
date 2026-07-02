// Rappels synthétiques des recommandations ESC utilisés dans l'application.
// Sources : ESC 2021 Prévention CV, ESC/EAS 2019 Dyslipidémies,
// ESC 2023 Diabète, ESC 2020 Fibrillation atriale, KDIGO 2024.

export interface GuidelineNote {
  title: string;
  points: string[];
}

export const SCORE2_GUIDELINES: GuidelineNote = {
  title: 'ESC 2021 — Prévention des maladies cardiovasculaires',
  points: [
    "SCORE2/SCORE2-OP s'adressent aux personnes apparemment en bonne santé, âgées de 40 à 89 ans, sans maladie cardiovasculaire, diabète, insuffisance rénale chronique sévère ni hypercholestérolémie familiale.",
    "Un patient avec une maladie cardiovasculaire athéroscléreuse documentée, un diabète avec atteinte d'organe cible, une IRC sévère (DFGe < 30) ou une hypercholestérolémie familiale est automatiquement classé à risque élevé ou très élevé, sans recours à SCORE2.",
    "La pression artérielle cible est généralement < 130/80 mmHg si tolérée (< 140/80 chez les patients > 70 ans les plus fragiles).",
    "Le sevrage tabagique est la mesure la plus efficace, indépendamment du niveau de risque calculé.",
  ],
};

export const LDL_GUIDELINES: GuidelineNote = {
  title: 'ESC/EAS 2019 — Prise en charge des dyslipidémies',
  points: [
    'Le non-HDL-cholestérol est un objectif secondaire utile, en particulier en cas d’hypertriglycéridémie : cible = objectif LDL + 0,8 mmol/L (≈ 30 mg/dL).',
    "Une statine de forte intensité est recommandée en première intention chez les patients à risque élevé ou très élevé.",
    "En cas d'objectif non atteint sous statine à dose maximale tolérée, associer l'ézétimibe, puis un inhibiteur de PCSK9 si nécessaire.",
    'La réévaluation du bilan lipidique est recommandée 4 à 12 semaines après introduction ou modification du traitement.',
  ],
};

export const DIABETES_GUIDELINES: GuidelineNote = {
  title: 'ESC 2023 — Diabète, prédiabète et maladies cardiovasculaires',
  points: [
    'Chez le diabétique de type 2 sans maladie cardiovasculaire ni atteinte sévère d’organe cible, SCORE2-Diabetes affine l’estimation du risque à 10 ans (population cible : 40-69 ans).',
    'Un diabète avec atteinte d’organe cible (protéinurie, DFGe < 45, rétinopathie proliférative...) ou une maladie cardiovasculaire établie classe d’emblée en risque très élevé.',
    'Un agoniste du GLP-1 ou un inhibiteur du SGLT2 à bénéfice cardiovasculaire démontré est recommandé chez les diabétiques à risque élevé/très élevé, indépendamment de l’HbA1c.',
    'Cible d’HbA1c généralement < 7 % (53 mmol/mol), à individualiser selon l’âge, les comorbidités et le risque d’hypoglycémie.',
  ],
};

export const CKD_GUIDELINES: GuidelineNote = {
  title: 'KDIGO 2024 — Évaluation de la fonction rénale',
  points: [
    "L'équation CKD-EPI 2021 (sans variable ethnique) est recommandée pour l'estimation du DFG à partir de la créatinine.",
    'La maladie rénale chronique est définie par un DFGe < 60 mL/min/1,73 m² et/ou des marqueurs d’atteinte rénale (albuminurie) présents depuis plus de 3 mois.',
    "Un DFGe < 30 mL/min/1,73 m² (stades G4-G5) classe automatiquement le patient à risque cardiovasculaire très élevé selon l'ESC 2021.",
    'Adapter la posologie des traitements à élimination rénale (AOD, metformine, etc.) au DFGe.',
  ],
};

export const AF_GUIDELINES: GuidelineNote = {
  title: 'ESC 2020 — Fibrillation atriale',
  points: [
    'Le score CHA₂DS₂-VASc guide la décision d’anticoagulation ; le score HAS-BLED identifie les facteurs de risque hémorragique modifiables à corriger (il ne contre-indique pas l’anticoagulation à lui seul).',
    'Les anticoagulants oraux directs (AOD) sont recommandés en préférence aux AVK chez les patients éligibles.',
    'Réévaluer les scores régulièrement, notamment après un événement clinique ou un changement de traitement.',
  ],
};

export const BMI_GUIDELINES: GuidelineNote = {
  title: 'OMS / ESC — Poids et risque cardiométabolique',
  points: [
    "L'obésité (IMC ≥ 30) est un facteur de risque cardiovasculaire et de diabète de type 2 ; la répartition abdominale de la graisse (tour de taille) affine l'évaluation du risque.",
    'Une perte de poids de 5 à 10 % améliore significativement le profil tensionnel, lipidique et glycémique.',
  ],
};
