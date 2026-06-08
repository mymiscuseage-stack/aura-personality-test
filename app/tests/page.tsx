import AssessmentCard from "@/components/AssessmentCard";
import Link from "next/link";

const allAssessments = [
  { slug: "mbti", title: "MBTI", description: "Discover your personality type across 16 distinct types.", icon: "🧠", color: "violet" as const, questionCount: 60, duration: "10-15 min" },
  { slug: "big5", title: "Big Five", description: "Measure your personality across five core dimensions.", icon: "🌟", color: "gold" as const, questionCount: 120, duration: "15-20 min" },
  { slug: "enneagram", title: "Enneagram", description: "Explore your core motivations, fears, and desires.", icon: "🔮", color: "aurora" as const, questionCount: 144, duration: "15-20 min" },
  { slug: "strengths", title: "Strengths", description: "Identify your top natural strengths.", icon: "⚡", color: "teal" as const, questionCount: 80, duration: "10-15 min" },
  { slug: "contribution_gifts", title: "Contribution Gifts", description: "Discover your unique gifts.", icon: "🎁", color: "gold" as const, questionCount: 70, duration: "10-15 min" },
  { slug: "contribution_role", title: "Role Profile", description: "Understand your natural role in teams.", icon: "👥", color: "violet" as const, questionCount: 90, duration: "12-18 min" },
  { slug: "ikigai_career_map", title: "Ikigai Career Map", description: "Find the intersection of passion, mission, vocation, and profession.", icon: "🗺️", color: "aurora" as const, questionCount: 54, duration: "10-15 min" },
  { slug: "find_my_major", title: "Find My Major", description: "Discover which field of study aligns with you.", icon: "🎓", color: "teal" as const, questionCount: 60, duration: "10-12 min" },
  { slug: "mmpi", title: "MMPI", description: "Comprehensive personality assessment for deeper self-understanding.", icon: "🔬", color: "violet" as const, questionCount: 180, duration: "25-35 min", status: "coming_soon" as const },
  { slug: "karunia_jawatan", title: "Karunia Jawatan", description: "Temukan karunia pelayananmu.", icon: "🙏", color: "gold" as const, questionCount: 60, duration: "10-15 min", status: "coming_soon" as const },
  { slug: "karunia_rohani", title: "Karunia Rohani", description: "Temukan karunia rohanimu.", icon: "✨", color: "aurora" as const, questionCount: 70, duration: "10-15 min", status: "coming_soon" as const },
  { slug: "final_project_assessment", title: "Final Project Assessment", description: "Comprehensive assessment combining all modules.", icon: "🏆", color: "teal" as const, questionCount: 200, duration: "30-45 min", status: "coming_soon" as const },
];

export default function TestsPage() {

  return (
    <main className="pt-24 md:pt-30">
      {/* Header */}
      <section className="section-spacing">
        <div className="container-aura text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-4 font-medium">Assessment Ecosystem</p>
          <h1 className="text-display-lg font-display font-bold text-text-primary mb-4">
            All Assessments
          </h1>
          <p className="text-body-lg text-text-secondary max-w-xl mx-auto">
            Start anywhere. Each assessment adds a new dimension to your Aura Spectrum.
          </p>
        </div>
      </section>

      {/* Active Assessments */}
      <section className="pb-16">
        <div className="container-aura">
          <h2 className="text-heading-xl font-display font-semibold text-text-primary mb-8">Available Now</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allAssessments.filter(a => a.status !== "coming_soon").map((a) => (
              <AssessmentCard key={a.slug} {...a} />
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="pb-20">
        <div className="container-aura">
          <h2 className="text-heading-xl font-display font-semibold text-text-primary mb-8">Coming Soon</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allAssessments.filter(a => a.status === "coming_soon").map((a) => (
              <AssessmentCard key={a.slug} {...a} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
