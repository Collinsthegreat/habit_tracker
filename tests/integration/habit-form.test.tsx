import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HabitList from '../../src/components/habits/HabitList';
import { getHabits } from '../../src/lib/storage';

describe('habit form', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'user1', email: 'test@example.com' }));
  });

  it('shows a validation error when habit name is empty', async () => {
    render(<HabitList />);
    const user = userEvent.setup();
    
    await user.click(screen.getByTestId('create-habit-button'));
    await user.click(screen.getByTestId('habit-save-button'));
    
    expect(screen.getByText('Habit name is required')).toBeInTheDocument();
  });

  it('creates a new habit and renders it in the list', async () => {
    render(<HabitList />);
    const user = userEvent.setup();
    
    await user.click(screen.getByTestId('create-habit-button'));
    await user.type(screen.getByTestId('habit-name-input'), 'Drink Water');
    await user.click(screen.getByTestId('habit-save-button'));
    
    expect(screen.getByTestId('habit-card-drink-water')).toBeInTheDocument();
    expect(getHabits().length).toBe(1);
    expect(getHabits()[0].name).toBe('Drink Water');
  });

  it('edits an existing habit and preserves immutable fields', async () => {
    const habitId = 'habit1';
    localStorage.setItem('habit-tracker-habits', JSON.stringify([{
      id: habitId,
      userId: 'user1',
      name: 'Read',
      description: 'Books',
      frequency: 'daily',
      createdAt: '2023-01-01T00:00:00.000Z',
      completions: ['2023-10-10']
    }]));
    
    render(<HabitList />);
    const user = userEvent.setup();
    
    await user.click(screen.getByTestId('habit-edit-read'));
    const input = screen.getByTestId('habit-name-input');
    await user.clear(input);
    await user.type(input, 'Read Books');
    await user.click(screen.getByTestId('habit-save-button'));
    
    expect(screen.getByTestId('habit-card-read-books')).toBeInTheDocument();
    const habits = getHabits();
    expect(habits[0].name).toBe('Read Books');
    expect(habits[0].id).toBe(habitId);
    expect(habits[0].createdAt).toBe('2023-01-01T00:00:00.000Z');
    expect(habits[0].completions).toEqual(['2023-10-10']);
  });

  it('deletes a habit only after explicit confirmation', async () => {
    localStorage.setItem('habit-tracker-habits', JSON.stringify([{
      id: 'h1', userId: 'user1', name: 'Code', description: '', frequency: 'daily', createdAt: '2023-01-01', completions: []
    }]));
    
    render(<HabitList />);
    const user = userEvent.setup();
    
    await user.click(screen.getByTestId('habit-delete-code'));
    expect(screen.getByTestId('confirm-delete-button')).toBeInTheDocument();
    
    await user.click(screen.getByText('No'));
    expect(screen.queryByTestId('confirm-delete-button')).not.toBeInTheDocument();
    expect(getHabits().length).toBe(1);
    
    await user.click(screen.getByTestId('habit-delete-code'));
    await user.click(screen.getByTestId('confirm-delete-button'));
    
    expect(screen.queryByTestId('habit-card-code')).not.toBeInTheDocument();
    expect(getHabits().length).toBe(0);
  });

  it('toggles completion and updates the streak display', async () => {
    localStorage.setItem('habit-tracker-habits', JSON.stringify([{
      id: 'h1', userId: 'user1', name: 'Run', description: '', frequency: 'daily', createdAt: '2023-01-01', completions: []
    }]));
    
    render(<HabitList />);
    const user = userEvent.setup();
    
    const toggleBtn = screen.getByTestId('habit-complete-run');
    expect(screen.getByTestId('habit-streak-run')).toHaveTextContent('0 Days');
    
    await user.click(toggleBtn);
    expect(screen.getByTestId('habit-streak-run')).toHaveTextContent('1 Day');
    
    await user.click(toggleBtn);
    expect(screen.getByTestId('habit-streak-run')).toHaveTextContent('0 Days');
  });
});
