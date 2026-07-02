import { useMemo, useState } from 'react';
import { Card, Grid, GuidelinePanel, NumberField, ResultStat, SectionTitle } from '../components/ui';
import { calculateBmi } from '../lib/bmi';
import { BMI_GUIDELINES } from '../lib/escGuidelines';

export default function BmiCalculator() {
  const [weight, setWeight] = useState(75);
  const [height, setHeight] = useState(175);

  const result = useMemo(() => {
    if (weight <= 0 || height <= 0) return null;
    return calculateBmi(weight, height);
  }, [weight, height]);

  const tone = useMemo(() => {
    if (!result) return 'stone' as const;
    if (result.bmi < 18.5) return 'yellow' as const;
    if (result.bmi < 25) return 'green' as const;
    if (result.bmi < 30) return 'yellow' as const;
    return 'red' as const;
  }, [result]);

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <SectionTitle>Indice de masse corporelle (IMC)</SectionTitle>
        </div>
        <p className="text-sm text-stone-500">Poids (kg) / Taille² (m²).</p>
      </div>

      <Card>
        <Grid>
          <NumberField label="Poids" value={weight} min={1} max={400} onChange={setWeight} suffix="kg" />
          <NumberField label="Taille" value={height} min={50} max={250} onChange={setHeight} suffix="cm" />
        </Grid>
      </Card>

      {result && (
        <Card>
          <Grid>
            <ResultStat label="IMC" value={`${result.bmi} kg/m²`} tone={tone} big />
            <ResultStat label="Catégorie" value={result.category} tone={tone} />
          </Grid>
        </Card>
      )}

      <GuidelinePanel {...BMI_GUIDELINES} />
    </div>
  );
}
