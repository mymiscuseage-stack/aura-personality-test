import Link from "next/link";

const libraryContent: Record<string, { title: string; description: string; articles: string[] }> = {
  personality: {
    title: "Personality",
    description: "Understand your core personality traits and patterns.",
    articles: ["Understanding MBTI Types", "Big Five Explained", "Enneagram Guide"],
  },
  career: {
    title: "Career",
    description: "Discover career paths that align with who you are.",
    articles: ["Career Alignment Guide", "Finding Your Ikigai", "Strengths at Work"],
  },
  relationships: {
    title: "Relationships",
    description: "Improve your relationships through self-awareness.",
    articles: ["Communication Styles", "Type Compatibility", "Emotional Intelligence"],
  },
  growth: {
    title: "Personal Growth",
    description: "Practical tools for continuous self-improvement.",
    articles: ["Building Self-Awareness", "Overcoming Blind Spots", "Growth Mindset"],
  },
};

export default function LibraryCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  // Note: In Next.js 15, server component params are Promise
  // But since we need sync access, we use the type assertion pattern
  return <LibraryCategoryInner params={params} />;
}

async function LibraryCategoryInner({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = libraryContent[slug];

  if (!content) {
    return (
      <main className="pt-24 md:pt-30 min-h-screen">
        <div className="container-aura text-center">
          <h1 className="text-display-md font-display font-bold text-text-primary mb-4">Not Found</h1>
          <Link href="/library" className="text-accent-gold hover:underline">← Back to Library</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 md:pt-30 min-h-screen">
      <section className="pb-12">
        <div className="container-aura">
          <Link href="/library" className="text-sm text-accent-gold hover:underline mb-4 inline-block">
            ← Back to Library
          </Link>
          <h1 className="text-display-md font-display font-bold text-text-primary mb-2">{content.title}</h1>
          <p className="text-text-muted mb-8">{content.description}</p>
          <div className="space-y-4">
            {content.articles.map((article) => (
              <div key={article} className="card-hover p-4">
                <h3 className="text-body-md font-semibold text-text-primary">{article}</h3>
                <p className="text-sm text-text-muted mt-1">Article content coming soon.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
