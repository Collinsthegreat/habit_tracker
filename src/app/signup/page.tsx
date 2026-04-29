import SignupForm from "@/components/auth/SignupForm";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight">Habit Tracker</h1>
      </div>
      <SignupForm />
      <p className="mt-8 text-gray-600 dark:text-gray-400">
        Already have an account? <Link href="/login" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline transition-all">Log in</Link>
      </p>
    </div>
  );
}
