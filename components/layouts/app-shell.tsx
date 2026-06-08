import Link from "next/link";
import { ReactNode } from "react";

export function AppShell({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="app-shell space-y-8">
      <header className="flex flex-col gap-4 rounded-3xl bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold text-accent">
            Personality Test Hub
          </Link>
          <nav className="flex gap-4 text-sm text-slate-600">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/test">Tests</Link>
            <Link href="/admin">Admin</Link>
          </nav>
        </div>
        <div>
          <h1 className="text-3xl font-semibold">{title}</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">{description}</p>
        </div>
      </header>
      {children}
    </main>
  );
}
