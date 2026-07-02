import { useMemo, useState } from 'react';
import { Badge, Card, Grid, GuidelinePanel, NumberField, ResultStat, SectionTitle, SelectField, ToggleField, UnitToggle } from '../components/ui';
import { RISK_REGION_LABELS, type RiskRegion, type Sex } from '../lib/score2';
import { calculateScore2Diabetes } from '../lib/score2Diabetes';
import { LDL_TARGETS } from '../lib/ldlTargets';
import { toMmol, type CholUnit } from '../lib/units';
import { DIABETES_GUIDELINES, LDL_GUIDELINES } from '../lib/escGuidelines';

const CATEGORY_TONE = {
  low: 'green',
  moderate: 'yellow',
  high: 'orange',
  'very-high': 'red',
} as const;

export default function Score2DiabetesCalculator() {
  const [age, setAge] = useState(60);
  const [sex, setSex] = useState<Sex>('male');
  const [smoker, setSmoker] = useState(false);
  const [sbp, setSbp] = useState(140);
  const [cholUnit, setCholUnit] = useState<CholUnit>('mmol');
  const [totalChol, setTotalChol] = useState(5.5);
  const [hdl, setHdl] = useState(1.3);
  const [region, setRegion] = useState<RiskRegion>('low');
  const [diagAge, setDiagAge] = useState(55);
  const [hba1c, setHba1c] = useState(53);
  const [egfr, setEgfr] = useState(90);

  const valid = age >= 40 && age <= 69 && sbp > 0 && totalChol > 0 && hdl > 0 && egfr > 0 && diagAge <= age;

  const result = useMemo(() => {
    if (!valid) return null;
    return calculateScore2Diabetes({
      age,
      sex,
      smoker,
      sbp,
      totalChol: toMmol(totalChol, cholUnit),
      hdl: toMmol(hdl, cholUnit),
      region,
      ageAtDiabetesDiagnosis: diagAge,
      hba1c,
      egfr,
    });
  }, [age, sex, smoker, sbp, totalChol, hdl, cholUnit, region, diagAge, hba1c, egfr, valid]);

  const ldl = result ? LDL_TARGETS[result.category] : null;

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <SectionTitle>SCORE2-Diabetes</SectionTitle>
        </div>
        <p className="text-sm text-stone-500">
          Risque à 10 ans d'événement cardiovasculaire chez un patient diabétique de type 2, âgé de 40 à 69 ans, sans
          maladie cardiovasculaire ni atteinte sévère d'organe cible (auquel cas le risque est déjà très élevé).
        </p>
      </div>

      {!valid && age > 0 && (diagAge > age) && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">
          L'âge au diagnostic du diabète doit être inférieur ou égal à l'âge actuel.
        </p>
      )}

      <Card>
        <Grid>
          <NumberField label="Âge" hint="40 à 69 ans" value={age} min={40} max={69} onChange={setAge} suffix="ans" />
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
          <NumberField label="Âge au diagnostic du diabète" value={diagAge} min={0} max={age} onChange={setDiagAge} suffix="ans" />
          <NumberField label="HbA1c" value={hba1c} min={20} max={130} onChange={setHba1c} suffix="mmol/mol" />
          <NumberField label="DFGe (CKD-EPI)" value={egfr} min={5} max={150} onChange={setEgfr} suffix="mL/min/1,73m²" />
          <div>
            <ToggleField label="Fumeur actuel" value={smoker} onChange={setSmoker} />
          </div>
        </Grid>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm font-semibold text-stone-600">Bilan lipidique</div>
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
        <p className="mt-2 text-xs text-stone-400">
          Conversion HbA1c : 53 mmol/mol ≈ 7,0 % · 48 mmol/mol ≈ 6,5 % · 64 mmol/mol ≈ 8,0 %.
        </p>
      </Card>

      {result && ldl && (
        <Card>
          <div className="mb-3 flex flex-wrap items-center gap-2">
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
        </Card>
      )}

      <GuidelinePanel {...DIABETES_GUIDELINES} />
      <GuidelinePanel {...LDL_GUIDELINES} />
    </div>
  );
}
