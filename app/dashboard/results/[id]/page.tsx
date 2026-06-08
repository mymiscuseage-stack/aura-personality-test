"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";

type ResultDetail = {
  id: string;
  executiveSummary: string | null;
  strengths: string | null;
  growthAreas: string | null;
  careerInsight: string | null;
  leadershipInsight: string | null;
  teamworkInsight: string | null;
  createdAt: string;
  resultProfile?: { title: string; code: string; summary: string };
  session?: { test?: { title: string; slug: string } };
};

function FollowUpChat({ resultId, contextSummary }: { resultId: string; contextSummary: string }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!question.trim() || loading) return;
    const userMsg = question.trim();
    setQuestion("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);
    try {
      const res = await fetch("/api/ai/follow-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: resultId, question: userMsg }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.data.answer }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: data.error ?? "Sorry, I couldn't process your question." }]);
      }
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Connection error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!contextSummary) return null;

  return (
    <div className="card mt-6">
      <h2 className="text-lg font-semibold text-text-primary mb-4">Ask About Your Results</h2>
      <div className="space-y-3 mb-4 max-h-80 overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i} className={`p-3 rounded-lg text-sm ${m.role === "user" ? "bg-accent-gold/10 text-text-primary ml-8" : "bg-bg-surface text-text-muted mr-8"}`}>
            {m.content}
          </div>
        ))}
        {loading && <p className="text-text-muted text-sm">Thinking...</p>}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Ask a question about your results..."
          className="input-field flex-1"
        />
        <button onClick={handleSubmit} disabled={loading} className="btn-primary whitespace-nowrap">
          Send
        </button>
      </div>
    </div>
  );
}

function ResultDetailView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [result, setResult] = useState<ResultDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/result/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setResult(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
        <div className="container-aura max-w-3xl">
          <p className="text-text-muted">Loading result...</p>
        </div>
      </main>
    );
  }

  if (!result) {
    return (
      <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
        <div className="container-aura max-w-3xl">
          <div className="card text-center py-12">
            <p className="text-text-muted mb-4">Result not found.</p>
            <Link href="/dashboard/results" className="btn-primary">Back to Results</Link>
          </div>
        </div>
      </main>
    );
  }

  const sections = [
    { title: "Executive Summary", content: result.executiveSummary },
    { title: "Strengths", content: result.strengths },
    { title: "Growth Areas", content: result.growthAreas },
    { title: "Career Insight", content: result.careerInsight },
    { title: "Leadership", content: result.leadershipInsight },
    { title: "Teamwork", content: result.teamworkInsight },
  ].filter((s) => s.content);

  return (
    <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
      <section className="pb-12">
        <div className="container-aura max-w-3xl">
          <Link href="/dashboard/results" className="text-sm text-accent-gold hover:underline mb-4 inline-block">
            ← Back to Results
          </Link>

          <div className="card-elevated p-8 mb-6">
            <p className="text-sm text-text-muted mb-1">{result.session?.test?.title ?? "Assessment"}</p>
            <h1 className="text-display-md font-display font-bold text-text-primary mb-2">
              {result.resultProfile?.title ?? "Your Result"}
            </h1>
            {result.resultProfile?.code && (
              <span className="inline-block px-3 py-1 rounded-full text-sm bg-accent-gold/20 text-accent-gold font-medium mb-4">
                {result.resultProfile.code}
              </span>
            )}
            {result.resultProfile?.summary && (
              <p className="text-text-muted">{result.resultProfile.summary}</p>
            )}
          </div>

          {sections.length > 0 ? (
            <div className="space-y-4">
              {sections.map((s) => (
                <div key={s.title} className="card">
                  <h2 className="text-lg font-semibold text-text-primary mb-2">{s.title}</h2>
                  <p className="text-text-muted whitespace-pre-wrap">{s.content}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-8">
              <p className="text-text-muted">Detailed interpretation is being generated. Check back soon.</p>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <Link href={`/result/${id}/pdf`} className="btn-secondary">Download PDF</Link>
            <Link href="/choose-assessment" className="btn-primary">Take Another Test</Link>
          </div>

          <FollowUpChat resultId={id} contextSummary={result.executiveSummary ?? result.resultProfile?.summary ?? ""} />
        </div>
      </section>
    </main>
  );
}

export default function DashboardResultDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ResultDetailView params={params} />;
}
