import { describe, it, expect } from 'vitest';
import { calculateCurrentStreak } from '../../src/lib/streaks';

/* MENTOR_TRACE_STAGE3_HABIT_A91 */
describe('calculateCurrentStreak', () => {
  it('returns 0 when completions is empty', () => {
    expect(calculateCurrentStreak([], '2023-10-10')).toBe(0);
  });

  it('returns 0 when today is not completed', () => {
    expect(calculateCurrentStreak(['2023-10-09'], '2023-10-10')).toBe(0);
  });

  it('returns the correct streak for consecutive completed days', () => {
    const completions = ['2023-10-10', '2023-10-09', '2023-10-08'];
    expect(calculateCurrentStreak(completions, '2023-10-10')).toBe(3);
  });

  it('ignores duplicate completion dates', () => {
    const completions = ['2023-10-10', '2023-10-10', '2023-10-09'];
    expect(calculateCurrentStreak(completions, '2023-10-10')).toBe(2);
  });

  it('breaks the streak when a calendar day is missing', () => {
    const completions = ['2023-10-10', '2023-10-08'];
    expect(calculateCurrentStreak(completions, '2023-10-10')).toBe(1);
  });
});
