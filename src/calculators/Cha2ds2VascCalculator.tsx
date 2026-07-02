import { useMemo, useState } from 'react';
import { Card, Grid, GuidelinePanel, NumberField, ResultStat, SectionTitle, SelectField, ToggleField } from '../components/ui';
import { calculateCha2ds2Vasc } from '../lib/cha2ds2vasc';
import { AF_GUIDELINES } from '../lib/escGuidelines';

export default function Cha2ds2VascCalculator() {
  const [age, setAge] = useState(65);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [chf, setChf] = useState(false);
  const [hypertension, setHypertension] = useState(false);
  const [diabetes, setDiabetes] = useState(false);
  const [stroke, setStroke] = useState(false);
  const [vascular, setVascular] = useState(false);

  const result = useMemo(
    () => calculateCha2ds2Vasc({ chf, hypertension, age, diabetes, strokeHistory: stroke, vascularDisease: vascular, sex }),
    [chf, hypertension, age, diabetes, stroke, vascular, sex],
  );

  const tone = result.score === 0 ? ('green' as const) : result.score === 1 ? ('yellow' as const) : ('red' as const);

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <SectionTitle>CHA₂DS₂-VASc</SectionTitle>
        </div>
        <p className="text-sm text-stone-500">
          Estimation du risque thromboembolique chez les patients en fibrillation atriale, pour guider l'indication
          d'une anticoagulation orale.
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
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ToggleField label="Insuffisance cardiaque / dysfonction VG" value={chf} onChange={setChf} />
          <ToggleField label="Hypertension artérielle" value={hypertension} onChange={setHypertension} />
          <ToggleField label="Diabète" value={diabetes} onChange={setDiabetes} />
          <ToggleField label="AVC / AIT / thromboembolie antérieure" hint="+2 points" value={stroke} onChange={setStroke} />
          <ToggleField label="Maladie vasculaire" hint="IDM, AOMI, plaque aortique" value={vascular} onChange={setVascular} />
        </div>
      </Card>

      <Card>
        <Grid cols={3}>
          <ResultStat label="Score CHA₂DS₂-VASc" value={`${result.score} / 9`} tone={tone} big />
          <ResultStat label="Risque annuel d'AVC" value={result.annualStrokeRisk} tone="stone" />
        </Grid>
        <p className="mt-3 text-sm font-medium text-stone-700">{result.recommendation}</p>
      </Card>

      <GuidelinePanel {...AF_GUIDELINES} />
    </div>
  );
}
