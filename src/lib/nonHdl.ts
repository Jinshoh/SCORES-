export interface NonHdlResult {
  nonHdlMmol: number;
  nonHdlMgdl: number;
}

// non-HDL = Cholestérol total - HDL (valable dans les deux unités, non à jeun)
export function calculateNonHdl(totalCholMmol: number, hdlMmol: number): NonHdlResult {
  const nonHdlMmol = Math.round((totalCholMmol - hdlMmol) * 100) / 100;
  const nonHdlMgdl = Math.round(nonHdlMmol * 38.67);
  return { nonHdlMmol, nonHdlMgdl };
}
