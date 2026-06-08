import Link from "next/link";
import AssessmentCard from "@/components/AssessmentCard";

const assessments = [
  {
    slug: "mbti",
    title: "MBTI",
    description: "Discover your personality type across 16 distinct types. Understand how you perceive the world and make decisions.",
    icon: "🧠",
    color: "violet",
    questionCount: 60,
    duration: "10-15 min",
  },
  {
    slug: "big5",
    title: "Big Five",
    description: "Measure your personality across five core dimensions: Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism.",
    icon: "🌟",
    color: "gold",
    questionCount: 120,
    duration: "15-20 min",
  },
  {
    slug: "enneagram",
    title: "Enneagram",
    description: "Explore your core motivations, fears, and desires through nine interconnected personality types.",
    icon: "🔮",
    color: "aurora",
    questionCount: 144,
    duration: "15-20 min",
  },
  {
    slug: "strengths",
    title: "Strengths Assessment",
    description: "Identify your top natural strengths and learn how to leverage them in work and life.",
    icon: "⚡",
    color: "teal",
    questionCount: 80,
    duration: "10-15 min",
  },
  {
    slug: "contribution_gifts",
    title: "Contribution Gifts",
    description: "Discover your unique gifts and how you naturally contribute to the people around you.",
    icon: "🎁",
    color: "gold",
    questionCount: 70,
    duration: "10-15 min",
  },
  {
    slug: "contribution_role",
    title: "Role Profile",
    description: "Understand your natural role in teams and organizations. How you lead, support, and create impact.",
    icon: "👥",
    color: "violet",
    questionCount: 90,
    duration: "12-18 min",
  },
  {
    slug: "ikigai_career_map",
    title: "Ikigai Career Map",
    description: "Find the intersection of what you love, what you're good at, what the world needs, and what you can be paid for.",
    icon: "🗺️",
    color: "aurora",
    questionCount: 54,
    duration: "10-15 min",
  },
  {
    slug: "find_my_major",
    title: "Find My Major",
    description: "Discover which field of study aligns with your personality, interests, and natural strengths.",
    icon: "🎓",
    color: "teal",
    questionCount: 60,
    duration: "10-12 min",
  },
];

export default function HomePage() {

  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-accent-violet/8 via-bg-primary to-bg-primary" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-gold/5 rounded-full blur-[120px]" />

        <div className="container-aura relative z-10 text-center py-30">
          <div className="animate-fade-up">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-6 font-medium">
              Premium Self-Discovery Platform
            </p>
            <h1 className="text-display-xl md:text-display-xl font-display font-bold text-text-primary mb-6 max-w-4xl mx-auto leading-tight">
              Discover Your True Self
            </h1>
            <p className="text-body-lg md:text-body-lg text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
              Take a journey through seven unique assessments to uncover the patterns, strengths, and truths that define who you really are.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/tests" className="btn-primary text-base !px-8 !py-4">
                Explore Assessments
              </Link>
              <Link href="/choose-assessment" className="btn-secondary text-base !px-8 !py-4">
                View Packages
              </Link>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-pulse-soft">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </div>
      </section>

      {/* ===== AURA SPECTRUM ===== */}
      <section className="section-spacing relative">
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary/50 to-bg-primary" />
        <div className="container-aura relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-display-md font-display font-bold text-text-primary mb-4">
              The Aura Spectrum
            </h2>
            <p className="text-body-lg text-text-secondary max-w-xl mx-auto">
              Each assessment reveals a different facet of who you are. Together, they form your complete Aura Spectrum.
            </p>
          </div>

          {/* Spectrum visual */}
          <div className="flex items-center justify-center gap-2 mb-16">
            {["Identity", "Motivation", "Strength", "Purpose", "Match", "Integration"].map((stage, i) => (
              <div key={stage} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gradient-aurora opacity-60" />
                {i < 5 && <div className="w-8 md:w-16 h-px bg-border-default" />}
              </div>
            ))}
          </div>

          {/* Assessment Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {assessments.map((a) => (
              <AssessmentCard key={a.slug} {...a} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section-spacing">
        <div className="container-aura">
          <div className="text-center mb-16">
            <h2 className="text-display-md font-display font-bold text-text-primary mb-4">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Choose Your Assessment",
                desc: "Start with any assessment that resonates with you. No required order — explore at your own pace.",
              },
              {
                step: "02",
                title: "Reflect & Answer",
                desc: "Take your time with each question. There are no right or wrong answers — only honest ones.",
              },
              {
                step: "03",
                title: "Discover Your Spectrum",
                desc: "Receive detailed insights and watch your Aura Spectrum grow as you complete more assessments.",
              },
            ].map((item) => (
              <div key={item.step} className="card text-center">
                <span className="text-5xl font-display font-bold text-gradient mb-4 block">{item.step}</span>
                <h3 className="text-heading-lg font-display font-semibold text-text-primary mb-3">{item.title}</h3>
                <p className="text-body-md text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section-spacing">
        <div className="container-aura">
          <div className="card-elevated text-center py-16 px-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-aurora opacity-5" />
            <div className="relative z-10">
              <h2 className="text-display-md font-display font-bold text-text-primary mb-4">
                Ready to Discover Yourself?
              </h2>
              <p className="text-body-lg text-text-secondary max-w-lg mx-auto mb-8">
                Join thousands who have unlocked their potential through AURA&apos;s premium assessments.
              </p>
              <Link href="/tests" className="btn-primary text-base !px-10 !py-4">
                Explore Assessments
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
