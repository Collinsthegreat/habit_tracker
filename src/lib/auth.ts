import { User, Session } from '../types/auth';
import { getUsers, saveSession, saveUsers } from './storage';

export function loginUser(email: string, id: string): Session {
  const session: Session = { userId: id, email };
  saveSession(session);
  return session;
}

export function logoutUser(): void {
  saveSession(null);
}

export function createUser(user: User): Session {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
  return loginUser(user.email, user.id);
}
