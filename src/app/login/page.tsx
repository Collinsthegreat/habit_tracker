import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight">Habit Tracker</h1>
      </div>
      <LoginForm />
      <p className="mt-8 text-gray-600 dark:text-gray-400">
        Don't have an account? <Link href="/signup" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline transition-all">Sign up</Link>
      </p>
    </div>
  );
}
