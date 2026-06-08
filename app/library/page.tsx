import Link from "next/link";

const libraryCategories = [
  {
    slug: "personality",
    title: "Personality",
    description: "Understand your core personality traits and patterns.",
    icon: "🧠",
    articles: ["Understanding MBTI Types", "Big Five Explained", "Enneagram Guide"],
  },
  {
    slug: "career",
    title: "Career",
    description: "Discover career paths that align with who you are.",
    icon: "💼",
    articles: ["Career Alignment Guide", "Finding Your Ikigai", "Strengths at Work"],
  },
  {
    slug: "relationships",
    title: "Relationships",
    description: "Improve your relationships through self-awareness.",
    icon: "❤️",
    articles: ["Communication Styles", "Type Compatibility", "Emotional Intelligence"],
  },
  {
    slug: "growth",
    title: "Personal Growth",
    description: "Practical tools for continuous self-improvement.",
    icon: "🌱",
    articles: ["Building Self-Awareness", "Overcoming Blind Spots", "Growth Mindset"],
  },
];

export default function LibraryPage() {
  return (
    <main className="pt-24 md:pt-30">
      <section className="section-spacing">
        <div className="container-aura text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-4 font-medium">Knowledge Base</p>
          <h1 className="text-display-lg font-display font-bold text-text-primary mb-4">Library</h1>
          <p className="text-body-lg text-text-secondary max-w-xl mx-auto">
            Explore articles, guides, and resources to deepen your self-understanding.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-aura">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {libraryCategories.map((cat) => (
              <Link key={cat.slug} href={`/library/${cat.slug}`} className="card-hover group">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{cat.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-heading-lg font-display font-semibold text-text-primary mb-2 group-hover:text-accent-gold transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-body-md text-text-muted mb-4">{cat.description}</p>
                    <div className="space-y-2">
                      {cat.articles.map((article) => (
                        <div key={article} className="flex items-center gap-2 text-sm text-text-secondary">
                          <span className="text-accent-gold">→</span>
                          {article}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
