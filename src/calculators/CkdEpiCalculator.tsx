import { useMemo, useState } from 'react';
import { Card, Grid, GuidelinePanel, NumberField, ResultStat, SectionTitle, SelectField, UnitToggle } from '../components/ui';
import { calculateCkdEpi2021 } from '../lib/ckdEpi';
import type { Sex } from '../lib/score2';
import { toMgdlCreat, type CreatUnit } from '../lib/units';
import { CKD_GUIDELINES } from '../lib/escGuidelines';

export default function CkdEpiCalculator() {
  const [age, setAge] = useState(60);
  const [sex, setSex] = useState<Sex>('male');
  const [creatUnit, setCreatUnit] = useState<CreatUnit>('umol');
  const [creatinine, setCreatinine] = useState(80);

  const result = useMemo(() => {
    if (age <= 0 || creatinine <= 0) return null;
    return calculateCkdEpi2021(toMgdlCreat(creatinine, creatUnit), age, sex);
  }, [age, sex, creatinine, creatUnit]);

  const tone = useMemo(() => {
    if (!result) return 'stone' as const;
    if (result.egfr >= 60) return 'green' as const;
    if (result.egfr >= 30) return 'yellow' as const;
    return 'red' as const;
  }, [result]);

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <SectionTitle>Clairance rénale — CKD-EPI 2021</SectionTitle>
        </div>
        <p className="text-sm text-stone-500">
          Estimation du débit de filtration glomérulaire (DFGe) à partir de la créatininémie, sans variable
          ethnique (équation CKD-EPI 2021).
        </p>
      </div>

      <Card>
        <Grid>
          <NumberField label="Âge" value={age} min={18} max={110} onChange={setAge} suffix="ans" />
          <SelectField
            label="Sexe"
            value={sex}
            onChange={setSex}
            options={[
              { value: 'male', label: 'Homme' },
              { value: 'female', label: 'Femme' },
            ]}
          />
        </Grid>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm font-semibold text-stone-600">Créatininémie</div>
          <UnitToggle
            value={creatUnit}
            onChange={setCreatUnit}
            options={[
              { value: 'umol', label: 'µmol/L' },
              { value: 'mgdl', label: 'mg/dL' },
            ]}
          />
        </div>
        <Grid>
          <NumberField
            label="Créatinine sérique"
            value={creatinine}
            step={creatUnit === 'mgdl' ? 0.01 : 1}
            onChange={setCreatinine}
            suffix={creatUnit === 'mgdl' ? 'mg/dL' : 'µmol/L'}
          />
        </Grid>
      </Card>

      {result && (
        <Card>
          <Grid>
            <ResultStat label="DFGe (CKD-EPI 2021)" value={`${result.egfr} mL/min/1,73m²`} tone={tone} big />
            <ResultStat label="Stade KDIGO" value={result.stageLabel} tone={tone} />
          </Grid>
        </Card>
      )}

      <GuidelinePanel {...CKD_GUIDELINES} />
    </div>
  );
}
