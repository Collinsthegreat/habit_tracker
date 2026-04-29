'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getUsers, saveUsers, saveSession } from '@/lib/storage';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      setError('User already exists');
      return;
    }
    const newUser = {
      id: crypto.randomUUID(),
      email,
      password,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);
    saveSession({ userId: newUser.id, email: newUser.email });
    router.push('/dashboard');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full max-w-sm mx-auto p-8 bg-white/80 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
      <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white text-center">Create Account</h2>
      {error && <p className="text-red-500 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg text-sm font-medium border border-red-200 dark:border-red-800 text-center">{error}</p>}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="signup-email" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Email Address</label>
        <input id="signup-email" type="email" data-testid="auth-signup-email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-all" placeholder="you@example.com" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="signup-password" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Password</label>
        <input id="signup-password" type="password" data-testid="auth-signup-password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-all" placeholder="••••••••" />
      </div>
      <button type="submit" data-testid="auth-signup-submit" className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl focus:ring-4 focus:ring-indigo-500/50 transition-all transform active:scale-[0.98] shadow-md hover:shadow-lg">
        Sign Up
      </button>
    </form>
  );
}
