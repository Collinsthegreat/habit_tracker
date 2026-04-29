'use client';
import { useState } from 'react';
import { validateHabitName } from '@/lib/validators';
import { Habit } from '@/types/habit';
import { getSession } from '@/lib/storage';

interface HabitFormProps {
  initialHabit?: Habit;
  onSave: (habit: Habit) => void;
  onCancel: () => void;
}

export default function HabitForm({ initialHabit, onSave, onCancel }: HabitFormProps) {
  const [name, setName] = useState(initialHabit?.name || '');
  const [description, setDescription] = useState(initialHabit?.description || '');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateHabitName(name);
    if (!validation.valid) {
      setError(validation.error || 'Invalid name');
      return;
    }
    
    const session = getSession();
    if (!session) return;
    
    if (initialHabit) {
      onSave({
        ...initialHabit,
        name: validation.value,
        description
      });
    } else {
      onSave({
        id: crypto.randomUUID(),
        userId: session.userId,
        name: validation.value,
        description,
        frequency: 'daily',
        createdAt: new Date().toISOString(),
        completions: []
      });
    }
  };

  return (
    <form data-testid="habit-form" onSubmit={handleSubmit} className="flex flex-col gap-4 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 w-full animate-in fade-in zoom-in duration-200">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{initialHabit ? 'Edit Habit' : 'Create New Habit'}</h3>
      {error && <p className="text-red-500 bg-red-50 dark:bg-red-900/20 p-2 text-sm rounded-lg border border-red-100 dark:border-red-900">{error}</p>}
      
      <div className="flex flex-col gap-1.5">
        <label htmlFor="habit-name" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Name</label>
        <input id="habit-name" data-testid="habit-name-input" value={name} onChange={e => setName(e.target.value)} className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition" />
      </div>
      
      <div className="flex flex-col gap-1.5">
        <label htmlFor="habit-description" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Description</label>
        <textarea id="habit-description" data-testid="habit-description-input" value={description} onChange={e => setDescription(e.target.value)} className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition" rows={3} />
      </div>
      
      <div className="flex flex-col gap-1.5">
        <label htmlFor="habit-frequency" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Frequency</label>
        <select id="habit-frequency" data-testid="habit-frequency-select" value="daily" disabled className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 opacity-70 text-gray-900 dark:text-white px-4 py-2.5 rounded-xl focus:outline-none cursor-not-allowed">
          <option value="daily">Daily</option>
        </select>
      </div>
      
      <div className="flex justify-end gap-3 mt-4">
        <button type="button" onClick={onCancel} className="px-5 py-2.5 rounded-xl font-medium border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition transform active:scale-95">Cancel</button>
        <button type="submit" data-testid="habit-save-button" className="px-5 py-2.5 rounded-xl font-medium bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg transition transform active:scale-95">Save Habit</button>
      </div>
    </form>
  );
}
