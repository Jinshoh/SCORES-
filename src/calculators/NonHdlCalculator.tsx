import { useMemo, useState } from 'react';
import { Card, Grid, GuidelinePanel, NumberField, ResultStat, SectionTitle, UnitToggle } from '../components/ui';
import { calculateNonHdl } from '../lib/nonHdl';
import { toMmol, type CholUnit } from '../lib/units';
import { LDL_GUIDELINES } from '../lib/escGuidelines';

export default function NonHdlCalculator() {
  const [cholUnit, setCholUnit] = useState<CholUnit>('mmol');
  const [totalChol, setTotalChol] = useState(5.5);
  const [hdl, setHdl] = useState(1.3);

  const result = useMemo(() => {
    if (totalChol <= 0 || hdl <= 0) return null;
    return calculateNonHdl(toMmol(totalChol, cholUnit), toMmol(hdl, cholUnit));
  }, [totalChol, hdl, cholUnit]);

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <SectionTitle>Non-HDL cholestérol</SectionTitle>
        </div>
        <p className="text-sm text-stone-500">
          Non-HDL = Cholestérol total − HDL. Utilisable à jeun ou non à jeun ; objectif secondaire recommandé en cas
          d'hypertriglycéridémie ou de diabète.
        </p>
      </div>

      <Card>
        <div className="mb-4 flex justify-end">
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

      {result && (
        <Card>
          <Grid>
            <ResultStat label="Non-HDL" value={`${result.nonHdlMmol} mmol/L`} tone="stone" big />
            <ResultStat label="Non-HDL" value={`${result.nonHdlMgdl} mg/dL`} tone="stone" big />
          </Grid>
        </Card>
      )}

      <GuidelinePanel {...LDL_GUIDELINES} />
    </div>
  );
}
