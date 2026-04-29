import { describe, it, expect, beforeEach } from 'vitest';
import { loginUser, logoutUser, createUser } from '../../src/lib/auth';
import { getSession, getUsers } from '../../src/lib/storage';

describe('auth utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('loginUser writes session and returns it', () => {
    const session = loginUser('user@example.com', 'user-123');
    expect(session.email).toBe('user@example.com');
    expect(session.userId).toBe('user-123');
    expect(getSession()).toEqual({ email: 'user@example.com', userId: 'user-123' });
  });

  it('logoutUser clears session from localStorage', () => {
    loginUser('user@example.com', 'user-123');
    expect(getSession()).not.toBeNull();
    logoutUser();
    expect(getSession()).toBeNull();
  });

  it('createUser adds user to storage and creates session', () => {
    const user = { id: 'u1', email: 'new@example.com', password: 'pass', createdAt: '2023-01-01' };
    const session = createUser(user);
    
    expect(getUsers().length).toBe(1);
    expect(getUsers()[0].email).toBe('new@example.com');
    expect(session.email).toBe('new@example.com');
    expect(session.userId).toBe('u1');
  });
});
