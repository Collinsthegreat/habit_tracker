import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SignupPage from '../../src/app/signup/page';
import LoginPage from '../../src/app/login/page';
import { getSession, getUsers } from '../../src/lib/storage';

const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
  }),
}));

describe('auth flow', () => {
  beforeEach(() => {
    localStorage.clear();
    mockPush.mockClear();
  });

  it('submits the signup form and creates a session', async () => {
    render(<SignupPage />);
    const user = userEvent.setup();
    
    await user.type(screen.getByTestId('auth-signup-email'), 'test@example.com');
    await user.type(screen.getByTestId('auth-signup-password'), 'password123');
    await user.click(screen.getByTestId('auth-signup-submit'));
    
    expect(getUsers().length).toBe(1);
    expect(getSession()?.email).toBe('test@example.com');
    expect(mockPush).toHaveBeenCalledWith('/dashboard');
  });

  it('shows an error for duplicate signup email', async () => {
    localStorage.setItem('habit-tracker-users', JSON.stringify([{ id: '1', email: 'test@example.com', password: 'pwd', createdAt: '2023-01-01' }]));
    
    render(<SignupPage />);
    const user = userEvent.setup();
    
    await user.type(screen.getByTestId('auth-signup-email'), 'test@example.com');
    await user.type(screen.getByTestId('auth-signup-password'), 'password123');
    await user.click(screen.getByTestId('auth-signup-submit'));
    
    expect(screen.getByText('User already exists')).toBeInTheDocument();
  });

  it('submits the login form and stores the active session', async () => {
    localStorage.setItem('habit-tracker-users', JSON.stringify([{ id: '1', email: 'login@example.com', password: 'password123', createdAt: '2023-01-01' }]));
    
    render(<LoginPage />);
    const user = userEvent.setup();
    
    await user.type(screen.getByTestId('auth-login-email'), 'login@example.com');
    await user.type(screen.getByTestId('auth-login-password'), 'password123');
    await user.click(screen.getByTestId('auth-login-submit'));
    
    expect(getSession()?.email).toBe('login@example.com');
    expect(mockPush).toHaveBeenCalledWith('/dashboard');
  });

  it('shows an error for invalid login credentials', async () => {
    render(<LoginPage />);
    const user = userEvent.setup();
    
    await user.type(screen.getByTestId('auth-login-email'), 'wrong@example.com');
    await user.type(screen.getByTestId('auth-login-password'), 'wrong');
    await user.click(screen.getByTestId('auth-login-submit'));
    
    expect(screen.getByText('Invalid email or password')).toBeInTheDocument();
  });
});
