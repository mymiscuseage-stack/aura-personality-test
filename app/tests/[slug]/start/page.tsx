"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const sampleQuestions = [
  "I enjoy being the center of attention at social gatherings.",
  "I prefer to have a detailed plan before starting a project.",
  "I often think about the deeper meaning of life.",
  "I find it easy to empathize with others' feelings.",
  "I prefer to work independently rather than in a group.",
];

const likertOptions = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" },
];

export default function AssessmentStartPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [started, setStarted] = useState(false);

  const progress = started ? Math.round(((currentQ + 1) / sampleQuestions.length) * 100) : 0;

  const handleAnswer = (value: number) => {
    setAnswers({ ...answers, [currentQ]: value });
    if (currentQ < sampleQuestions.length - 1) {
      setTimeout(() => setCurrentQ(currentQ + 1), 300);
    }
  };

  if (!started) {
    return (
      <main className="min-h-screen flex items-center justify-center pt-20">
        <div className="container-aura max-w-lg text-center">
          <div className="card-elevated p-10">
            <span className="text-5xl mb-6 block">🧠</span>
            <h1 className="text-heading-xl font-display font-semibold text-text-primary mb-4">
              Ready to Begin?
            </h1>
            <p className="text-body-md text-text-secondary mb-6">
              This assessment contains {sampleQuestions.length} questions. Take your time and answer honestly — there are no right or wrong answers.
            </p>
            <ul className="text-left text-sm text-text-muted space-y-2 mb-8">
              <li className="flex items-center gap-2">✓ Find a quiet place</li>
              <li className="flex items-center gap-2">✓ Answer based on your first instinct</li>
              <li className="flex items-center gap-2">✓ There is no time limit</li>
              <li className="flex items-center gap-2">✓ You can pause and resume later</li>
            </ul>
            <button onClick={() => setStarted(true)} className="btn-primary w-full !py-4 text-base">
              Start Assessment
            </button>
            <Link href={`/tests/${params.slug}`} className="mt-4 inline-block text-sm text-text-muted hover:text-text-secondary">
              ← Go Back
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="container-aura max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-text-muted mb-2">
            <span>Question {currentQ + 1} of {sampleQuestions.length}</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2 bg-bg-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-aurora rounded-full transition-all duration-400"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="card-elevated p-8 md:p-12 text-center">
          <h2 className="text-heading-lg md:text-heading-xl font-display font-semibold text-text-primary mb-10">
            {sampleQuestions[currentQ]}
          </h2>

          {/* Likert Scale */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {likertOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleAnswer(opt.value)}
                className={`w-full sm:w-auto px-6 py-3 rounded-xl border transition-all duration-300 text-sm font-medium ${
                  answers[currentQ] === opt.value
                    ? "border-accent-gold bg-accent-gold/10 text-accent-gold"
                    : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-hover hover:bg-bg-elevated"
                }`}
              >
                <span className="block text-lg mb-1">{opt.value}</span>
                <span className="block text-xs">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
            disabled={currentQ === 0}
            className="btn-ghost text-sm disabled:opacity-30"
          >
            ← Previous
          </button>
          {currentQ === sampleQuestions.length - 1 && answers[currentQ] && (
            <Link href={`/dashboard/results/${params.slug}`} className="btn-primary text-sm">
              Submit & View Results
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
