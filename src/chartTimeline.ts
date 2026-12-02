export interface ChartPoint {
  date: string;
  anomaly: number | null;
}

/** Keep a monthly chart on the full calendar axis without inventing future data. */
export function monthChartTimeline(points: { date: string; anomaly: number }[], start: string, end: string): ChartPoint[] {
  const byDate = new Map(points.map(point => [point.date, point.anomaly]));
  const month = start.slice(0, 7);
  return Array.from({ length: Number(end.slice(8, 10)) }, (_, index) => {
    const date = `${month}-${String(index + 1).padStart(2, '0')}`;
    return { date, anomaly: byDate.get(date) ?? null };
  });
}

export function monthChartTicks(start: string, end: string): string[] {
  const month = start.slice(0, 7);
  return [1, 10, 20, Number(end.slice(8, 10))].map(day =>
    `${month}-${String(day).padStart(2, '0')}`);
}
