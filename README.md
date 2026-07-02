# ❤️ SCORES — Calculateurs de risque cardiovasculaire

Application web (React + TypeScript + Vite + Tailwind CSS) regroupant les principaux calculateurs de risque
cardiovasculaire et métabolique utilisés en pratique clinique, basés sur les recommandations de la Société
Européenne de Cardiologie (ESC).

## Calculateurs disponibles

- **SCORE2 / SCORE2-OP** — risque cardiovasculaire à 10 ans (sélection automatique du modèle selon l'âge)
- **SCORE2-Diabetes** — risque cardiovasculaire à 10 ans chez le diabétique de type 2
- **Prévention secondaire** — orientation pour les patients hors du champ de SCORE2 (maladie cardiovasculaire
  établie, IRC sévère, diabète avec atteinte d'organe cible...), avec renvoi vers SMART2/QRISK3
- **Objectifs LDL-cholestérol** — affichés automatiquement selon la catégorie de risque calculée
- **Non-HDL cholestérol**
- **Clairance rénale (CKD-EPI 2021)**
- **IMC**
- **Risque de diabète de type 2 (FINDRISC)**
- **CHA₂DS₂-VASc**
- **HAS-BLED**

Chaque calculateur est accompagné de rappels synthétiques des recommandations ESC/EAS/KDIGO correspondantes.

## Sources des algorithmes

- SCORE2 Working Group & ESC CVD Risk Collaboration, *Eur Heart J* 2021;42:2439-2454 (SCORE2) et
  2021;42:2455-2467 (SCORE2-OP)
- SCORE2-Diabetes Working Group, *Eur Heart J* 2023;44:2544-2556
- ESC/EAS 2019 Guidelines for the management of dyslipidaemias
- Inker LA et al., *N Engl J Med* 2021;385:1737-1749 (CKD-EPI 2021)
- Lindström J, Tuomilehto J., *Diabetes Care* 2003;26:725-731 (FINDRISC)
- ESC 2020 Guidelines for the diagnosis and management of atrial fibrillation (CHA₂DS₂-VASc, HAS-BLED)

## Avertissement

Cet outil est une aide à la décision clinique et ne remplace ni le jugement médical, ni les calculateurs officiels
(score2.org, u-prevent.com).

## Développement

```bash
npm install
npm run dev      # serveur de développement
npm run build    # build de production
npm run lint      # analyse statique (oxlint)
```
