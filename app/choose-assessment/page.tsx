import Link from "next/link";

const bundles = [
  {
    slug: "single",
    title: "Single Assessment",
    description: "Choose any individual assessment.",
    price: "Rp 149.000",
    features: ["1 Assessment of Choice", "Detailed Results", "AI Interpretation", "PDF Report"],
    color: "gold" as const,
  },
  {
    slug: "bundle-3",
    title: "Bundle of 3",
    description: "Best value for comprehensive insight.",
    price: "Rp 349.000",
    originalPrice: "Rp 447.000",
    features: ["3 Assessments of Choice", "Cross-Analysis Report", "AI Interpretation", "PDF Reports", "Priority Support"],
    color: "violet" as const,
    popular: true,
  },
  {
    slug: "full-spectrum",
    title: "Full Spectrum",
    description: "Complete all assessments for the full picture.",
    price: "Rp 599.000",
    originalPrice: "Rp 1.192.000",
    features: ["All Assessments", "Master Report", "AI Interpretation", "All PDF Reports", "1-on-1 Coaching Session", "Lifetime Access"],
    color: "aurora" as const,
  },
  {
    slug: "consultation",
    title: "Consultation Package",
    description: "Assessments + professional consultation.",
    price: "Rp 1.499.000",
    features: ["Full Spectrum Access", "2x Consultation Sessions", "Personalized Action Plan", "Follow-up Report", "Priority Support"],
    color: "teal" as const,
  },
];

export default function ChooseAssessmentPage() {

  return (
    <main className="pt-24 md:pt-30">
      <section className="section-spacing">
        <div className="container-aura text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-4 font-medium">Choose Your Path</p>
          <h1 className="text-display-lg font-display font-bold text-text-primary mb-4">
            Choose Your Package
          </h1>
          <p className="text-body-lg text-text-secondary max-w-xl mx-auto">
            Start from anywhere. The more assessments you complete, the clearer your Aura Spectrum becomes.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-aura">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bundles.map((bundle) => (
              <div
                key={bundle.slug}
                className={`card-hover relative flex flex-col ${bundle.popular ? "ring-2 ring-accent-gold/30" : ""}`}
              >
                {bundle.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-aurora text-text-inverse text-xs font-semibold rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-heading-lg font-display font-semibold text-text-primary mb-2">{bundle.title}</h3>
                <p className="text-body-sm text-text-muted mb-4">{bundle.description}</p>
                <div className="mb-6">
                  <span className="text-2xl font-bold text-text-primary">{bundle.price}</span>
                  {bundle.originalPrice && (
                    <span className="ml-2 text-sm text-text-muted line-through">{bundle.originalPrice}</span>
                  )}
                </div>
                <ul className="space-y-2 mb-8 flex-1">
                  {bundle.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                      <span className="text-accent-gold">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link href={{ pathname: "/checkout", query: { package: bundle.slug } }} className="btn-secondary w-full text-center">
                  Choose This Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
