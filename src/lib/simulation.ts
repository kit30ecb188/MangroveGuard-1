export type Conditions = { temperature: number; salinity: number; moisture: number; depth: number };
export function healthScore(c: Conditions) {
  return Math.max(
    0,
    100 -
      (c.temperature > 34 ? 30 : 0) -
      (c.salinity > 35 ? 35 : 0) -
      (c.moisture < 35 ? 25 : 0) -
      (c.depth > 2 ? 20 : 0),
  );
}
export const presets: Record<string, Conditions> = {
  normal: { temperature: 29, salinity: 18, moisture: 62, depth: 1.45 },
  salinity: { temperature: 29, salinity: 40, moisture: 62, depth: 1.45 },
  heat: { temperature: 37, salinity: 18, moisture: 62, depth: 1.45 },
  dry: { temperature: 29, salinity: 18, moisture: 25, depth: 1.45 },
  water: { temperature: 29, salinity: 18, moisture: 62, depth: 2.5 },
};
