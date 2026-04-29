export function calculateCurrentStreak(completions: string[], today?: string): number {
  if (!completions || completions.length === 0) return 0;

  const currentDateStr = today || new Date().toISOString().split('T')[0];
  
  const uniqueDates = Array.from(new Set(completions));
  uniqueDates.sort((a, b) => b.localeCompare(a)); // sort descending

  if (!uniqueDates.includes(currentDateStr)) {
    return 0;
  }

  let streak = 0;
  const current = new Date(currentDateStr);

  for (const dateStr of uniqueDates) {
    if (dateStr > currentDateStr) continue;

    const expectedStr = current.toISOString().split('T')[0];
    
    if (dateStr === expectedStr) {
      streak++;
      current.setDate(current.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}
