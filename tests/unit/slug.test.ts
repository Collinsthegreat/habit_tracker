import { describe, it, expect } from 'vitest';
import { getHabitSlug } from '../../src/lib/slug';

describe('getHabitSlug', () => {
  it('returns lowercase hyphenated slug for a basic habit name', () => {
    expect(getHabitSlug('Drink Water')).toBe('drink-water');
  });

  it('trims outer spaces and collapses repeated internal spaces', () => {
    expect(getHabitSlug('  Morning   Walk  ')).toBe('morning-walk');
  });

  it('removes non alphanumeric characters except hyphens', () => {
    expect(getHabitSlug('Read 10+ Books!')).toBe('read-10-books');
    expect(getHabitSlug('Code-Review (PRs)')).toBe('code-review-prs');
  });
});
