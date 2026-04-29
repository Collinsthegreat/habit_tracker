import { Habit } from '../types/habit';

export function toggleHabitCompletion(habit: Habit, date: string): Habit {
  const isCompleted = habit.completions.includes(date);
  
  let newCompletions;
  if (isCompleted) {
    newCompletions = habit.completions.filter(d => d !== date);
  } else {
    newCompletions = [...habit.completions, date];
  }
  
  newCompletions = Array.from(new Set(newCompletions));

  return {
    ...habit,
    completions: newCompletions
  };
}
