'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/storage';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      const session = getSession();
      const target = session ? '/dashboard' : '/login';
      
      // If offline, force a hard navigation to trigger the Service Worker's navigate fallback
      if (typeof window !== 'undefined' && !navigator.onLine) {
        window.location.href = target;
      } else {
        router.replace(target);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div data-testid="splash-screen" className="fixed inset-0 flex flex-col items-center justify-center bg-indigo-600 dark:bg-indigo-950 text-white z-50">
      <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
        <h1 className="text-5xl font-black mb-6 tracking-tight">Habit Tracker</h1>
        <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
      </div>
    </div>
  );
}
