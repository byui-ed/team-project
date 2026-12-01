// components/sign-out-button.tsx
import { signOut } from '@/auth';

export function SignOutButton() {
  return (
    <form
      action={async () => {
        'use server';
        await signOut({ redirectTo: '/' });
      }}
    >
      <button
        type="submit"
        className="rounded-md border px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
      >
        Sign Out
      </button>
    </form>
  );
}