'use client';
import { useState, useEffect } from 'react';
import { Habit } from '@/types/habit';
import { getHabits, saveHabits, getSession } from '@/lib/storage';
import { toggleHabitCompletion } from '@/lib/habits';
import HabitCard from './HabitCard';
import HabitForm from './HabitForm';
import { Plus } from 'lucide-react';

export default function HabitList() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | undefined>(undefined);
  
  useEffect(() => {
    const session = getSession();
    if (!session) return;
    
    const allHabits = getHabits();
    setHabits(allHabits.filter(h => h.userId === session.userId));
  }, []);

  const saveToStorage = (updatedHabitsForUser: Habit[]) => {
    const session = getSession();
    if (!session) return;
    
    const allHabits = getHabits();
    const otherHabits = allHabits.filter(h => h.userId !== session.userId);
    saveHabits([...otherHabits, ...updatedHabitsForUser]);
    setHabits(updatedHabitsForUser);
  };

  const handleToggle = (habit: Habit) => {
    const today = new Date().toISOString().split('T')[0];
    const updatedHabit = toggleHabitCompletion(habit, today);
    const updatedHabits = habits.map(h => h.id === updatedHabit.id ? updatedHabit : h);
    saveToStorage(updatedHabits);
  };

  const handleSave = (habit: Habit) => {
    let updatedHabits;
    if (editingHabit || habits.find(h => h.id === habit.id)) {
      updatedHabits = habits.map(h => h.id === habit.id ? habit : h);
    } else {
      updatedHabits = [...habits, habit];
    }
    saveToStorage(updatedHabits);
    setIsFormOpen(false);
    setEditingHabit(undefined);
  };

  const handleDelete = (habitId: string) => {
    const updatedHabits = habits.filter(h => h.id !== habitId);
    saveToStorage(updatedHabits);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Habits</h2>
        {!isFormOpen && (
          <button 
            data-testid="create-habit-button" 
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-indigo-700 transition"
          >
            <Plus className="w-5 h-5" />
            New Habit
          </button>
        )}
      </div>

      {isFormOpen && (
        <div className="mb-6">
          <HabitForm 
            initialHabit={editingHabit} 
            onSave={handleSave} 
            onCancel={() => { setIsFormOpen(false); setEditingHabit(undefined); }} 
          />
        </div>
      )}

      {habits.length === 0 ? (
        <div data-testid="empty-state" className="flex flex-col items-center justify-center p-12 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm text-center mt-4">
          <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mb-6">
            <Plus className="w-12 h-12 text-indigo-500 opacity-50" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No habits yet</h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-sm">Create your first habit to start tracking your daily progress and building streaks!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {habits.map(habit => (
            <HabitCard 
              key={habit.id} 
              habit={habit} 
              onToggle={handleToggle}
              onEdit={() => { setEditingHabit(habit); setIsFormOpen(true); }}
              onDelete={() => handleDelete(habit.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
