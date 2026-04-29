'use client';
import { useState } from 'react';
import { Habit } from '@/types/habit';
import { getHabitSlug } from '@/lib/slug';
import { calculateCurrentStreak } from '@/lib/streaks';
import { CheckCircle2, Circle, Pencil, Trash2 } from 'lucide-react';

interface HabitCardProps {
  habit: Habit;
  onToggle: (habit: Habit) => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function HabitCard({ habit, onToggle, onEdit, onDelete }: HabitCardProps) {
  const slug = getHabitSlug(habit.name);
  const today = new Date().toISOString().split('T')[0];
  const isCompletedToday = habit.completions.includes(today);
  const streak = calculateCurrentStreak(habit.completions, today);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  
  return (
    <div data-testid={`habit-card-${slug}`} className={`p-5 rounded-2xl border transition-all duration-300 ${isCompletedToday ? 'bg-indigo-50/50 border-indigo-200 dark:bg-indigo-900/20 dark:border-indigo-800' : 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700'} shadow-sm hover:shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden group`}>
      <div className="flex items-center gap-4 flex-1">
        <button 
          data-testid={`habit-complete-${slug}`}
          onClick={() => onToggle(habit)}
          className={`shrink-0 rounded-full transition-transform active:scale-90 ${isCompletedToday ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-300 hover:text-indigo-500 dark:text-gray-600 dark:hover:text-indigo-400'}`}
        >
          {isCompletedToday ? <CheckCircle2 className="w-8 h-8" /> : <Circle className="w-8 h-8" />}
        </button>
        <div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1">{habit.name}</h4>
          {habit.description && <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mt-0.5">{habit.description}</p>}
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3 sm:gap-6">
        <div className="flex flex-col items-end sm:items-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Streak</span>
          <span data-testid={`habit-streak-${slug}`} className={`text-xl font-black ${streak > 0 ? 'text-orange-500 dark:text-orange-400' : 'text-gray-400 dark:text-gray-500'}`}>
            {streak} {streak === 1 ? 'Day' : 'Days'}
          </span>
        </div>
        
        <div className="flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <button data-testid={`habit-edit-${slug}`} onClick={onEdit} className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors">
            <Pencil className="w-5 h-5" />
          </button>
          
          {showConfirmDelete ? (
            <div className="absolute right-4 bg-white dark:bg-gray-800 p-2 shadow-xl border border-gray-200 dark:border-gray-700 rounded-xl flex gap-2 z-10 animate-in fade-in duration-200">
              <span className="self-center text-sm font-medium mr-2 text-red-600 dark:text-red-400">Delete?</span>
              <button data-testid="confirm-delete-button" onClick={onDelete} className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-red-700 transition">Yes</button>
              <button onClick={() => setShowConfirmDelete(false)} className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-600 transition">No</button>
            </div>
          ) : (
            <button data-testid={`habit-delete-${slug}`} onClick={() => setShowConfirmDelete(true)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors">
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
