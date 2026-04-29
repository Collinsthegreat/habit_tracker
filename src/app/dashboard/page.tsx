'use client';
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import HabitList from "@/components/habits/HabitList";
import { logoutUser } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  
  const handleLogout = () => {
    logoutUser();
    router.push('/login');
  };

  return (
    <ProtectedRoute>
      <div data-testid="dashboard-page" className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
        <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none">H</span>
              </div>
              <h1 className="text-xl font-black text-gray-900 dark:text-white tracking-tight hidden sm:block">Habit Tracker</h1>
            </div>
            <button 
              data-testid="auth-logout-button" 
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 bg-gray-50 dark:bg-gray-700/50 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-2 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              Log out
            </button>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <HabitList />
        </main>
      </div>
    </ProtectedRoute>
  );
}
