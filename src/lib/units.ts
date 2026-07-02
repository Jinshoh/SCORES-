// Conversions d'unités biologiques usuelles

// Cholestérol : mg/dL <-> mmol/L (facteur 38.67)
export const cholMgdlToMmol = (mgdl: number): number => mgdl / 38.67;
export const cholMmolToMgdl = (mmol: number): number => mmol * 38.67;

// Créatinine : mg/dL <-> µmol/L (facteur 88.4)
export const creatMgdlToUmol = (mgdl: number): number => mgdl * 88.4;
export const creatUmolToMgdl = (umol: number): number => umol / 88.4;

export type CholUnit = 'mmol' | 'mgdl';
export type CreatUnit = 'mgdl' | 'umol';

export const toMmol = (value: number, unit: CholUnit): number =>
  unit === 'mmol' ? value : cholMgdlToMmol(value);

export const toMgdlCreat = (value: number, unit: CreatUnit): number =>
  unit === 'mgdl' ? value : creatUmolToMgdl(value);
