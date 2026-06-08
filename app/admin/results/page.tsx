"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";

type TestResult = {
  id: string;
  sessionId: string;
  executiveSummary: string | null;
  createdAt: string;
  session?: {
    user?: { name: string | null; email: string };
    test?: { title: string };
  };
};

export default function AdminResultsPage() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/results")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setResults(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
      <div className="container-aura">
        <h1 className="text-display-md font-display font-bold text-text-primary mb-2">Results</h1>
        <p className="text-text-muted mb-8">View all assessment results.</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1"><AdminNav /></div>
          <div className="lg:col-span-3">
            <div className="card overflow-x-auto">
              {loading ? (
                <p className="text-text-muted">Loading results...</p>
              ) : results.length === 0 ? (
                <p className="text-text-muted">No results yet.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-text-muted font-medium">User</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Assessment</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Summary</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((r) => (
                      <tr key={r.id} className="border-b border-border/50 hover:bg-white/5">
                        <td className="py-3 px-4 text-text-primary">
                          {r.session?.user?.name ?? r.session?.user?.email ?? "—"}
                        </td>
                        <td className="py-3 px-4 text-text-muted">{r.session?.test?.title ?? "—"}</td>
                        <td className="py-3 px-4 text-text-muted max-w-xs truncate">
                          {r.executiveSummary ?? "—"}
                        </td>
                        <td className="py-3 px-4 text-text-muted">
                          {new Date(r.createdAt).toLocaleDateString("id-ID")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
