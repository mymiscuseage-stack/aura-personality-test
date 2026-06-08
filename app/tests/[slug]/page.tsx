"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

const assessmentData: Record<string, { title: string; description: string; longDesc: string; icon: string; color: string; questionCount: number; duration: string; whatYouLearn: string[]; sections: string[] }> = {
  mbti: {
    title: "MBTI",
    description: "Discover your personality type across 16 distinct types.",
    longDesc: "The Myers-Briggs Type Indicator (MBTI) is one of the most widely used personality assessments in the world. It helps you understand how you perceive the world, make decisions, and interact with others. Your result is a four-letter type that captures your natural preferences.",
    icon: "🧠",
    color: "violet",
    questionCount: 60,
    duration: "10-15 min",
    whatYouLearn: [
      "Your 4-letter personality type (e.g., INFJ, ENTP)",
      "Your dominant cognitive functions",
      "How you process information and make decisions",
      "Your natural communication style",
      "Career paths that align with your type",
    ],
    sections: ["Energy Orientation", "Information Processing", "Decision Making", "Lifestyle Approach"],
  },
  big5: {
    title: "Big Five",
    description: "Measure your personality across five core dimensions.",
    longDesc: "The Big Five (OCEAN) is the most scientifically validated personality model. It measures five fundamental dimensions that capture the broad spectrum of human personality. Unlike type-based models, the Big Five uses spectrums — showing where you fall on each dimension.",
    icon: "🌟",
    color: "gold",
    questionCount: 120,
    duration: "15-20 min",
    whatYouLearn: [
      "Your Openness to Experience score",
      "Your Conscientiousness level",
      "Your Extraversion spectrum position",
      "Your Agreeableness profile",
      "Your Emotional Stability (Neuroticism) score",
    ],
    sections: ["Openness", "Conscientiousness", "Extraversion", "Agreeableness", "Neuroticism"],
  },
  enneagram: {
    title: "Enneagram",
    description: "Explore your core motivations, fears, and desires.",
    longDesc: "The Enneagram is a powerful personality system that goes beyond behavior to explore the core motivations, fears, and desires that drive each type. It reveals not just who you are, but why you are the way you are — and how you can grow.",
    icon: "🔮",
    color: "aurora",
    questionCount: 144,
    duration: "15-20 min",
    whatYouLearn: [
      "Your core Enneagram type (1-9)",
      "Your wing type that adds nuance",
      "Your core fear and core desire",
      "Your growth and stress paths",
      "Your interpersonal dynamics",
    ],
    sections: ["Type Identification", "Wing Analysis", "Motivation Patterns", "Growth Paths"],
  },
  strengths: {
    title: "Strengths Assessment",
    description: "Identify your top natural strengths.",
    longDesc: "This assessment helps you identify your natural strengths — the things you do effortlessly and energize you. Understanding your strengths allows you to focus on what you do best and build a life around your natural talents.",
    icon: "⚡",
    color: "teal",
    questionCount: 80,
    duration: "10-15 min",
    whatYouLearn: [
      "Your top 5 signature strengths",
      "How to apply your strengths in daily life",
      "Strengths that may be overused or underused",
      "How your strengths complement others",
      "Career roles that leverage your strengths",
    ],
    sections: ["Strength Identification", "Strength Application", "Balance Analysis"],
  },
};

const defaultAssessment = {
  title: "Assessment",
  description: "Discover more about yourself.",
  longDesc: "This assessment helps you understand yourself better through a series of carefully designed questions. Take your time and answer honestly for the most accurate results.",
  icon: "✦",
  color: "gold",
  questionCount: 60,
  duration: "10-15 min",
  whatYouLearn: ["Key personality insights", "Personal growth areas", "Actionable recommendations"],
  sections: ["Part 1", "Part 2", "Part 3"],
};

export default function AssessmentDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const data = assessmentData[slug] || { ...defaultAssessment, title: slug };

  return (
    <main className="pt-24 md:pt-30">
      {/* Hero */}
      <section className="section-spacing">
        <div className="container-aura">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-5xl mb-6 block">{data.icon}</span>
            <h1 className="text-display-lg font-display font-bold text-text-primary mb-4">
              {data.title}
            </h1>
            <p className="text-body-lg text-text-secondary mb-8 leading-relaxed">
              {data.longDesc}
            </p>

            {/* Meta */}
            <div className="flex items-center justify-center gap-6 mb-10 text-sm text-text-muted">
              <span className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {data.questionCount} questions
              </span>
              <span className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                {data.duration}
              </span>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={`/tests/${slug}/start`} className="btn-primary text-base !px-10 !py-4">
                Start Assessment
              </Link>
              <Link href="/tests" className="btn-ghost text-base">
                ← Back to All Tests
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="section-spacing bg-bg-secondary/50">
        <div className="container-aura">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-heading-xl font-display font-semibold text-text-primary mb-8 text-center">
              What You&apos;ll Learn
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.whatYouLearn.map((item, i) => (
                <div key={i} className="flex items-start gap-3 card">
                  <span className="text-accent-gold mt-0.5">✦</span>
                  <p className="text-body-md text-text-secondary">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sections */}
      <section className="section-spacing">
        <div className="container-aura">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-heading-xl font-display font-semibold text-text-primary mb-8 text-center">
              Assessment Sections
            </h2>
            <div className="space-y-4">
              {data.sections.map((section, i) => (
                <div key={i} className="card flex items-center gap-4">
                  <span className="w-10 h-10 rounded-xl bg-gradient-aurora flex items-center justify-center text-sm font-bold text-text-inverse">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-body-md text-text-primary font-medium">{section}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
