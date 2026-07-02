import { useMemo, useState } from 'react';
import { Card, Grid, GuidelinePanel, ResultStat, SectionTitle, ToggleField } from '../components/ui';
import { calculateHasBled } from '../lib/hasbled';
import { AF_GUIDELINES } from '../lib/escGuidelines';

export default function HasBledCalculator() {
  const [hypertension, setHypertension] = useState(false);
  const [renal, setRenal] = useState(false);
  const [liver, setLiver] = useState(false);
  const [stroke, setStroke] = useState(false);
  const [bleeding, setBleeding] = useState(false);
  const [labileInr, setLabileInr] = useState(false);
  const [elderly, setElderly] = useState(false);
  const [drugs, setDrugs] = useState(false);
  const [alcohol, setAlcohol] = useState(false);

  const result = useMemo(
    () =>
      calculateHasBled({
        hypertension,
        abnormalRenalFunction: renal,
        abnormalLiverFunction: liver,
        strokeHistory: stroke,
        bleedingHistory: bleeding,
        labileInr,
        elderly,
        drugs,
        alcohol,
      }),
    [hypertension, renal, liver, stroke, bleeding, labileInr, elderly, drugs, alcohol],
  );

  const tone = result.score <= 2 ? ('green' as const) : ('red' as const);

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <SectionTitle>HAS-BLED</SectionTitle>
        </div>
        <p className="text-sm text-stone-500">
          Évaluation du risque hémorragique sous anticoagulation, destinée à identifier les facteurs de risque
          modifiables — ne contre-indique pas l'anticoagulation à elle seule.
        </p>
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ToggleField label="Hypertension non contrôlée" hint="PAS > 160 mmHg" value={hypertension} onChange={setHypertension} />
          <ToggleField label="Fonction rénale anormale" hint="dialyse, transplantation, créat. > 200 µmol/L" value={renal} onChange={setRenal} />
          <ToggleField label="Fonction hépatique anormale" hint="cirrhose, bilirubine/transaminases élevées" value={liver} onChange={setLiver} />
          <ToggleField label="Antécédent d'AVC" value={stroke} onChange={setStroke} />
          <ToggleField label="Antécédent hémorragique / prédisposition" value={bleeding} onChange={setBleeding} />
          <ToggleField label="INR instable" hint="TTR < 60 % sous AVK" value={labileInr} onChange={setLabileInr} />
          <ToggleField label="Âge > 65 ans" value={elderly} onChange={setElderly} />
          <ToggleField label="Médicaments à risque" hint="antiagrégants, AINS" value={drugs} onChange={setDrugs} />
          <ToggleField label="Consommation d'alcool" hint="≥ 8 unités/semaine" value={alcohol} onChange={setAlcohol} />
        </div>
      </Card>

      <Card>
        <Grid cols={3}>
          <ResultStat label="Score HAS-BLED" value={`${result.score} / 9`} tone={tone} big />
          <ResultStat label="Risque hémorragique" value={result.riskLevel} tone={tone} />
        </Grid>
        <p className="mt-3 text-sm font-medium text-stone-700">{result.recommendation}</p>
      </Card>

      <GuidelinePanel {...AF_GUIDELINES} />
    </div>
  );
}
