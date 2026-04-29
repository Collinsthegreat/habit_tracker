import { describe, it, expect } from 'vitest';
import { toggleHabitCompletion } from '../../src/lib/habits';
import { Habit } from '../../src/types/habit';

describe('toggleHabitCompletion', () => {
  const baseHabit: Habit = {
    id: '1',
    userId: 'u1',
    name: 'Read',
    description: '',
    frequency: 'daily',
    createdAt: '2023-10-01',
    completions: []
  };

  it('adds a completion date when the date is not present', () => {
    const result = toggleHabitCompletion(baseHabit, '2023-10-10');
    expect(result.completions).toContain('2023-10-10');
  });

  it('removes a completion date when the date already exists', () => {
    const habitWithCompletion = { ...baseHabit, completions: ['2023-10-10'] };
    const result = toggleHabitCompletion(habitWithCompletion, '2023-10-10');
    expect(result.completions).not.toContain('2023-10-10');
  });

  it('does not mutate the original habit object', () => {
    const originalCompletions = [...baseHabit.completions];
    const result = toggleHabitCompletion(baseHabit, '2023-10-10');
    expect(result).not.toBe(baseHabit);
    expect(baseHabit.completions).toEqual(originalCompletions);
  });

  it('does not return duplicate completion dates', () => {
    const habitWithCompletion = { ...baseHabit, completions: ['2023-10-10', '2023-10-10'] };
    const result = toggleHabitCompletion(habitWithCompletion, '2023-10-11');
    expect(result.completions.filter(d => d === '2023-10-10').length).toBe(1);
    expect(result.completions.includes('2023-10-11')).toBe(true);
  });
});
