import { useMemo, useState } from 'react';
import { Badge, Card, GuidelinePanel, SectionTitle, ToggleField } from '../components/ui';
import { LDL_TARGETS } from '../lib/ldlTargets';
import { SCORE2_GUIDELINES } from '../lib/escGuidelines';

export default function SecondaryPreventionCalculator() {
  const [ascvd, setAscvd] = useState(false);
  const [diabetesTod, setDiabetesTod] = useState(false);
  const [severeCkd, setSevereCkd] = useState(false);
  const [fh, setFh] = useState(false);

  const veryHigh = ascvd || diabetesTod || severeCkd || fh;
  const ldl = LDL_TARGETS['very-high'];

  const reasons = useMemo(() => {
    const r: string[] = [];
    if (ascvd) r.push('maladie cardiovasculaire athéroscléreuse documentée (coronaropathie, AVC ischémique, AOMI...)');
    if (diabetesTod) r.push("diabète avec atteinte sévère d'organe cible");
    if (severeCkd) r.push('insuffisance rénale chronique sévère (DFGe < 30 mL/min/1,73 m²)');
    if (fh) r.push('hypercholestérolémie familiale avec un autre facteur de risque majeur');
    return r;
  }, [ascvd, diabetesTod, severeCkd, fh]);

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <SectionTitle>Prévention secondaire — au-delà de SCORE2</SectionTitle>
        </div>
        <p className="text-sm text-stone-500">
          SCORE2/SCORE2-OP/SCORE2-Diabetes ne s'appliquent pas aux patients déjà à risque très élevé par définition.
          Cet outil identifie ces situations et oriente vers les calculateurs quantitatifs dédiés (SMART2, QRISK3)
          lorsqu'une estimation chiffrée est nécessaire.
        </p>
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-3">
          <ToggleField
            label="Maladie cardiovasculaire athéroscléreuse documentée"
            hint="IDM, SCA, revascularisation, AVC/AIT ischémique, AOMI"
            value={ascvd}
            onChange={setAscvd}
          />
          <ToggleField
            label="Diabète avec atteinte sévère d'organe cible"
            hint="protéinurie, DFGe < 45, rétinopathie proliférative, neuropathie..."
            value={diabetesTod}
            onChange={setDiabetesTod}
          />
          <ToggleField label="Insuffisance rénale chronique sévère" hint="DFGe < 30 mL/min/1,73 m²" value={severeCkd} onChange={setSevereCkd} />
          <ToggleField
            label="Hypercholestérolémie familiale + autre FDR majeur"
            value={fh}
            onChange={setFh}
          />
        </div>
      </Card>

      <Card>
        {veryHigh ? (
          <>
            <div className="mb-3 flex items-center gap-2">
              <Badge tone="red">{ldl.label}</Badge>
            </div>
            <p className="text-sm text-stone-600">
              Patient classé d'emblée à risque cardiovasculaire très élevé en raison de : {reasons.join(' ; ')}.
            </p>
            <p className="mt-2 text-sm font-medium text-stone-700">
              Objectif LDL-cholestérol : {ldl.ldlTargetLabel} {ldl.reductionAdvice}.
            </p>
            <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm text-stone-600">
              <p className="font-semibold text-stone-700">Pour une estimation chiffrée du risque résiduel :</p>
              <ul className="mt-2 space-y-1">
                <li>
                  • <span className="font-medium">SMART2</span> (prévention secondaire, maladie vasculaire établie) —
                  calculateur validé disponible sur{' '}
                  <a className="text-rose-600 underline" href="https://u-prevent.com" target="_blank" rel="noreferrer">
                    u-prevent.com
                  </a>
                  .
                </li>
                <li>
                  • <span className="font-medium">QRISK3</span> (population britannique, prévention primaire avec
                  facteurs additionnels : ethnicité, polykystose rénale, pathologies auto-immunes...) — disponible sur{' '}
                  <a className="text-rose-600 underline" href="https://qrisk.org" target="_blank" rel="noreferrer">
                    qrisk.org
                  </a>
                  .
                </li>
              </ul>
              <p className="mt-2 text-xs text-stone-400">
                Ces algorithmes reposent sur des modèles statistiques complexes (Weibull/Cox multi-variables) ; par
                souci de fiabilité clinique, cette application ne les recalcule pas en interne et renvoie vers les
                calculateurs officiels.
              </p>
            </div>
          </>
        ) : (
          <p className="text-sm text-stone-600">
            Aucun critère de risque très élevé automatique coché. Utilisez SCORE2, SCORE2-OP ou SCORE2-Diabetes selon
            le profil du patient.
          </p>
        )}
      </Card>

      <GuidelinePanel {...SCORE2_GUIDELINES} />
    </div>
  );
}
