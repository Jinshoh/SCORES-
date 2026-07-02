import { useMemo, useState, type ReactNode } from 'react';
import { Badge, Card, Grid, GuidelinePanel, NumberField, ResultStat, SectionTitle, SelectField, ToggleField, UnitToggle } from '../components/ui';
import { calculateScore2, RISK_REGION_LABELS, type RiskRegion, type Sex } from '../lib/score2';
import { LDL_TARGETS } from '../lib/ldlTargets';
import { toMmol, type CholUnit } from '../lib/units';
import { SCORE2_GUIDELINES, LDL_GUIDELINES } from '../lib/escGuidelines';

const CATEGORY_TONE = {
  'low-moderate': 'green',
  high: 'orange',
  'very-high': 'red',
} as const;

export default function Score2Calculator() {
  const [age, setAge] = useState(60);
  const [sex, setSex] = useState<Sex>('male');
  const [smoker, setSmoker] = useState(false);
  const [sbp, setSbp] = useState(140);
  const [cholUnit, setCholUnit] = useState<CholUnit>('mmol');
  const [totalChol, setTotalChol] = useState(5.5);
  const [hdl, setHdl] = useState(1.3);
  const [region, setRegion] = useState<RiskRegion>('low');

  const valid = age >= 40 && age <= 89 && sbp > 0 && totalChol > 0 && hdl > 0;

  const result = useMemo(() => {
    if (!valid) return null;
    return calculateScore2({
      age,
      sex,
      smoker,
      sbp,
      totalChol: toMmol(totalChol, cholUnit),
      hdl: toMmol(hdl, cholUnit),
      region,
    });
  }, [age, sex, smoker, sbp, totalChol, hdl, cholUnit, region, valid]);

  const ldl = result ? LDL_TARGETS[result.category] : null;

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <SectionTitle>SCORE2 / SCORE2-OP</SectionTitle>
        </div>
        <p className="text-sm text-stone-500">
          Risque à 10 ans d'événement cardiovasculaire (fatal ou non fatal) chez une personne apparemment en bonne
          santé, sans maladie cardiovasculaire, diabète ni IRC sévère. Le modèle SCORE2 (40-69 ans) ou SCORE2-OP
          (≥ 70 ans) est sélectionné automatiquement selon l'âge.
        </p>
      </div>

      <Card>
        <Grid>
          <NumberField label="Âge" hint="40 à 89 ans" value={age} min={40} max={89} onChange={setAge} suffix="ans" />
          <SelectField
            label="Sexe"
            value={sex}
            onChange={setSex}
            options={[
              { value: 'male', label: 'Homme' },
              { value: 'female', label: 'Femme' },
            ]}
          />
          <NumberField label="Pression artérielle systolique" value={sbp} min={80} max={240} onChange={setSbp} suffix="mmHg" />
          <SelectField
            label="Région à risque cardiovasculaire"
            value={region}
            onChange={setRegion}
            options={Object.entries(RISK_REGION_LABELS).map(([value, label]) => ({ value: value as RiskRegion, label }))}
          />
          <div className="sm:col-span-2">
            <ToggleField label="Fumeur actuel" value={smoker} onChange={setSmoker} />
          </div>
        </Grid>

        <div className="mt-4 flex items-center justify-between">
          <FieldGroupTitle>Bilan lipidique</FieldGroupTitle>
          <UnitToggle
            value={cholUnit}
            onChange={setCholUnit}
            options={[
              { value: 'mmol', label: 'mmol/L' },
              { value: 'mgdl', label: 'mg/dL' },
            ]}
          />
        </div>
        <Grid>
          <NumberField
            label="Cholestérol total"
            value={totalChol}
            step={cholUnit === 'mmol' ? 0.1 : 1}
            onChange={setTotalChol}
            suffix={cholUnit === 'mmol' ? 'mmol/L' : 'mg/dL'}
          />
          <NumberField
            label="HDL-cholestérol"
            value={hdl}
            step={cholUnit === 'mmol' ? 0.1 : 1}
            onChange={setHdl}
            suffix={cholUnit === 'mmol' ? 'mmol/L' : 'mg/dL'}
          />
        </Grid>
      </Card>

      {result && ldl && (
        <Card>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-sm text-stone-500">{result.model} —</span>
            <Badge tone={CATEGORY_TONE[result.category]}>{ldl.label}</Badge>
          </div>
          <Grid cols={3}>
            <ResultStat label="Risque à 10 ans" value={`${result.risk} %`} tone={CATEGORY_TONE[result.category]} big />
            <ResultStat label="Objectif LDL-cholestérol" value={ldl.ldlTargetLabel} tone="stone" />
            <ResultStat
              label="Non-HDL (approx.)"
              value={`${(toMmol(totalChol, cholUnit) - toMmol(hdl, cholUnit)).toFixed(2)} mmol/L`}
              tone="stone"
            />
          </Grid>
          <p className="mt-3 text-sm text-stone-600">{ldl.description}</p>
          {ldl.reductionAdvice && (
            <p className="mt-1 text-sm font-medium text-stone-700">Objectif : {ldl.ldlTargetLabel} {ldl.reductionAdvice}.</p>
          )}
        </Card>
      )}

      <GuidelinePanel {...SCORE2_GUIDELINES} />
      <GuidelinePanel {...LDL_GUIDELINES} />
    </div>
  );
}

function FieldGroupTitle({ children }: { children: ReactNode }) {
  return <div className="text-sm font-semibold text-stone-600">{children}</div>;
}
