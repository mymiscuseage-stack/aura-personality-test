"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type TestResult = {
  id: string;
  executiveSummary: string | null;
  createdAt: string;
  resultProfile?: { title: string; code: string };
  session?: { test?: { title: string; slug: string } };
};

export default function DashboardResultsPage() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/result/list")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setResults(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const icons: Record<string, string> = {
    mbti: "🧠", big5: "🌟", enneagram: "🔮", strengths: "⚡",
    ikigai_career_map: "🗺️", default: "📊",
  };

  return (
    <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
      <section className="pb-12">
        <div className="container-aura">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-sm text-text-muted mb-1">Welcome back</p>
              <h1 className="text-display-md font-display font-bold text-text-primary">All Results</h1>
            </div>
            <Link href="/choose-assessment" className="btn-primary text-sm !px-5 !py-2.5">
              + Take New Assessment
            </Link>
          </div>

          {loading ? (
            <p className="text-text-muted">Loading results...</p>
          ) : results.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-text-muted mb-4">You haven&apos;t taken any assessments yet.</p>
              <Link href="/choose-assessment" className="btn-primary">Take Your First Assessment</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((r) => {
                const slug = r.session?.test?.slug ?? "default";
                return (
                  <Link key={r.id} href={`/dashboard/results/${r.id}`} className="card-hover group">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{icons[slug] ?? icons.default}</span>
                      <div>
                        <h3 className="text-body-md font-semibold text-text-primary group-hover:text-accent-gold transition-colors">
                          {r.resultProfile?.title ?? r.session?.test?.title ?? "Result"}
                        </h3>
                        {r.resultProfile?.code && (
                          <p className="text-sm text-accent-gold font-medium">{r.resultProfile.code}</p>
                        )}
                        <p className="text-xs text-text-muted">
                          {new Date(r.createdAt).toLocaleDateString("id-ID")}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
