export interface BmiResult {
  bmi: number;
  category: string;
}

export function calculateBmi(weightKg: number, heightCm: number): BmiResult {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const rounded = Math.round(bmi * 10) / 10;

  let category: string;
  if (bmi < 16) category = 'Dénutrition sévère';
  else if (bmi < 17) category = 'Dénutrition modérée';
  else if (bmi < 18.5) category = 'Maigreur';
  else if (bmi < 25) category = 'Corpulence normale';
  else if (bmi < 30) category = 'Surpoids';
  else if (bmi < 35) category = 'Obésité modérée (classe I)';
  else if (bmi < 40) category = 'Obésité sévère (classe II)';
  else category = 'Obésité morbide (classe III)';

  return { bmi: rounded, category };
}
