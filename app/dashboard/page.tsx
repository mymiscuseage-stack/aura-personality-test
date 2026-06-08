"use client";

import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";

const mockResults = [
  { slug: "mbti", title: "MBTI", type: "INFJ", date: "2026-06-01", icon: "🧠", color: "violet" },
  { slug: "big5", title: "Big Five", date: "2026-06-03", icon: "🌟", color: "gold" },
  { slug: "enneagram", title: "Enneagram", type: "Type 4", date: "2026-06-05", icon: "🔮", color: "aurora" },
];

const recommended = [
  { slug: "strengths", title: "Strengths Assessment", desc: "Identify your top natural strengths.", icon: "⚡", color: "teal" },
  { slug: "ikigai_career_map", title: "Ikigai Career Map", desc: "Find your career sweet spot.", icon: "🗺️", color: "aurora" },
];

export default function DashboardPage() {
  const { t } = useLang();
  const completedCount = mockResults.length;
  const totalAssessments = 10;
  const progressPercent = Math.round((completedCount / totalAssessments) * 100);

  return (
    <main className="pt-24 md:pt-30 min-h-screen">
      {/* Welcome */}
      <section className="pb-12">
        <div className="container-aura">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-sm text-text-muted mb-1">{t("dashboard.welcome")}</p>
              <h1 className="text-display-md font-display font-bold text-text-primary">Your Dashboard</h1>
            </div>
            <Link href="/choose-assessment" className="btn-primary text-sm !px-5 !py-2.5">
              + Take New Assessment
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card text-center">
              <p className="text-3xl font-bold text-gradient mb-1">{completedCount}</p>
              <p className="text-xs text-text-muted uppercase tracking-wider">{t("dashboard.completed")}</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-gradient mb-1">{progressPercent}%</p>
              <p className="text-xs text-text-muted uppercase tracking-wider">Spectrum Complete</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-gradient mb-1">{completedCount}</p>
              <p className="text-xs text-text-muted uppercase tracking-wider">{t("dashboard.downloads")}</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-gradient mb-1">{recommended.length}</p>
              <p className="text-xs text-text-muted uppercase tracking-wider">{t("dashboard.recommended")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Aura Spectrum Progress */}
      <section className="pb-12">
        <div className="container-aura">
          <div className="card-elevated p-8">
            <h2 className="text-heading-lg font-display font-semibold text-text-primary mb-6">
              {t("dashboard.progress")}
            </h2>
            {/* Progress bar */}
            <div className="w-full h-3 bg-bg-surface rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-aurora rounded-full transition-all duration-600"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-sm text-text-muted">
              <span>{completedCount} of {totalAssessments} assessments completed</span>
              <span>{progressPercent}%</span>
            </div>
            {/* Spectrum stages */}
            <div className="mt-8 grid grid-cols-3 md:grid-cols-6 gap-3">
              {["Identity", "Motivation", "Strength", "Purpose", "Match", "Integration"].map((stage, i) => {
                const isComplete = i < completedCount;
                return (
                  <div key={stage} className={`text-center p-3 rounded-xl border ${isComplete ? "border-accent-gold/30 bg-accent-gold/5" : "border-border-subtle bg-bg-surface"}`}>
                    <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${isComplete ? "bg-accent-gold" : "bg-border-default"}`} />
                    <p className={`text-xs ${isComplete ? "text-accent-gold font-medium" : "text-text-muted"}`}>{stage}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Results */}
      <section className="pb-12">
        <div className="container-aura">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-heading-lg font-display font-semibold text-text-primary">Recent Results</h2>
            <Link href="/dashboard/results" className="text-sm text-accent-gold hover:underline">View All →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mockResults.map((r) => (
              <Link key={r.slug} href={`/dashboard/results/${r.slug}`} className="card-hover group">
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{r.icon}</span>
                  <div>
                    <h3 className="text-body-md font-semibold text-text-primary group-hover:text-accent-gold transition-colors">{r.title}</h3>
                    {r.type && <p className="text-sm text-accent-gold font-medium">{r.type}</p>}
                    <p className="text-xs text-text-muted">{r.date}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended */}
      <section className="pb-20">
        <div className="container-aura">
          <h2 className="text-heading-lg font-display font-semibold text-text-primary mb-6">
            {t("dashboard.recommended")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommended.map((r) => (
              <Link key={r.slug} href={`/tests/${r.slug}`} className="card-hover group flex items-center gap-4">
                <span className="text-3xl">{r.icon}</span>
                <div className="flex-1">
                  <h3 className="text-body-md font-semibold text-text-primary group-hover:text-accent-gold transition-colors">{r.title}</h3>
                  <p className="text-sm text-text-muted">{r.desc}</p>
                </div>
                <span className="text-accent-gold">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
