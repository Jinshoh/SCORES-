import { useMemo, useState } from 'react';
import { Card, Grid, GuidelinePanel, NumberField, ResultStat, SectionTitle, SelectField, ToggleField } from '../components/ui';
import { calculateFindrisc, type FindriscInput } from '../lib/findrisc';
import { calculateBmi } from '../lib/bmi';
import { DIABETES_GUIDELINES } from '../lib/escGuidelines';

export default function FindriscCalculator() {
  const [age, setAge] = useState(50);
  const [sex, setSex] = useState<FindriscInput['sex']>('male');
  const [weight, setWeight] = useState(75);
  const [height, setHeight] = useState(175);
  const [waist, setWaist] = useState(90);
  const [activity, setActivity] = useState(true);
  const [fruitVeg, setFruitVeg] = useState(true);
  const [antiHtn, setAntiHtn] = useState(false);
  const [highGlucoseHistory, setHighGlucoseHistory] = useState(false);
  const [familyHistory, setFamilyHistory] = useState<FindriscInput['familyHistoryDiabetes']>('none');

  const bmi = useMemo(() => (weight > 0 && height > 0 ? calculateBmi(weight, height).bmi : null), [weight, height]);

  const result = useMemo(() => {
    if (!bmi) return null;
    return calculateFindrisc({
      age,
      bmi,
      waistCm: waist,
      sex,
      dailyPhysicalActivity: activity,
      dailyFruitVeg: fruitVeg,
      antihypertensiveTreatment: antiHtn,
      historyHighGlucose: highGlucoseHistory,
      familyHistoryDiabetes: familyHistory,
    });
  }, [age, bmi, waist, sex, activity, fruitVeg, antiHtn, highGlucoseHistory, familyHistory]);

  const tone = useMemo(() => {
    if (!result) return 'stone' as const;
    if (result.score < 7) return 'green' as const;
    if (result.score <= 11) return 'yellow' as const;
    if (result.score <= 14) return 'orange' as const;
    return 'red' as const;
  }, [result]);

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <SectionTitle>Risque de diabète de type 2 — FINDRISC</SectionTitle>
        </div>
        <p className="text-sm text-stone-500">
          Score finlandais de risque de diabète (FINDRISC), estime la probabilité de développer un diabète de type 2
          dans les 10 ans.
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
          <NumberField label="Poids" value={weight} min={1} max={400} onChange={setWeight} suffix="kg" />
          <NumberField label="Taille" value={height} min={50} max={250} onChange={setHeight} suffix="cm" />
          <NumberField label="Tour de taille" value={waist} min={40} max={200} onChange={setWaist} suffix="cm" />
          <SelectField
            label="Antécédents familiaux de diabète"
            value={familyHistory}
            onChange={setFamilyHistory}
            options={[
              { value: 'none', label: 'Aucun' },
              { value: 'second-degree', label: 'Grand-parent, oncle, tante ou cousin' },
              { value: 'first-degree', label: 'Parent, frère/sœur ou enfant' },
            ]}
          />
        </Grid>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ToggleField
            label="Activité physique quotidienne"
            hint="≥ 30 min/jour, travail ou loisirs"
            value={activity}
            onChange={setActivity}
          />
          <ToggleField
            label="Fruits/légumes tous les jours"
            value={fruitVeg}
            onChange={setFruitVeg}
          />
          <ToggleField
            label="Traitement antihypertenseur"
            value={antiHtn}
            onChange={setAntiHtn}
          />
          <ToggleField
            label="Antécédent de glycémie élevée"
            hint="bilan de santé, maladie, grossesse"
            value={highGlucoseHistory}
            onChange={setHighGlucoseHistory}
          />
        </div>
      </Card>

      {result && bmi && (
        <Card>
          <Grid cols={3}>
            <ResultStat label="Score FINDRISC" value={`${result.score} / 26`} tone={tone} big />
            <ResultStat label="Niveau de risque" value={result.riskLevel} tone={tone} />
            <ResultStat label="Risque estimé à 10 ans" value={result.tenYearRisk} tone="stone" />
          </Grid>
          <p className="mt-3 text-xs text-stone-400">IMC calculé : {bmi} kg/m²</p>
        </Card>
      )}

      <GuidelinePanel {...DIABETES_GUIDELINES} />
    </div>
  );
}
