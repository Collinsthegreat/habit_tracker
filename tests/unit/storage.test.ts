import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getUsers, saveUsers, getSession, saveSession, getHabits, saveHabits } from '../../src/lib/storage';

describe('storage.ts SSR checks', () => {
  beforeEach(() => {
    vi.stubGlobal('window', undefined);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('handles undefined window safely', () => {
    expect(getUsers()).toEqual([]);
    expect(getSession()).toBeNull();
    expect(getHabits()).toEqual([]);
    
    // These should not throw
    saveUsers([]);
    saveSession(null);
    saveHabits([]);
  });
});
