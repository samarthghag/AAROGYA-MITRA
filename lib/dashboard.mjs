export function addDays(date, offset) {
  const day = new Date(date + 'T00:00:00Z');
  day.setUTCDate(day.getUTCDate() + offset);
  return day.toISOString().slice(0, 10);
}

export function weeklyProgress(entries, today) {
  const end = today;
  const start = addDays(end, -6);
  const scores = new Map(entries.filter(entry => entry.date >= start && entry.date <= end).map(entry => [entry.date, entry.energy]));
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(start, index);
    return { date, energy: scores.get(date) ?? null };
  });
  const values = [...scores.values()];
  return {
    days,
    completed: values.length,
    average: values.length ? Math.round(values.reduce((sum, score) => sum + score, 0) / values.length * 10) / 10 : null,
  };
}


