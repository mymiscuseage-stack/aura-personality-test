import Link from "next/link";

export default function BusinessPage() {
  return (
    <main className="pt-24 md:pt-30">
      <section className="section-spacing">
        <div className="container-aura text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-4 font-medium">For Organizations</p>
          <h1 className="text-display-lg font-display font-bold text-text-primary mb-4">Teams & Organizations</h1>
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto mb-10">
            Empower your team with deep self-understanding. AURA helps organizations build stronger teams through personality awareness and strengths-based development.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/assistance" className="btn-primary text-base !px-8 !py-4">Contact Sales</Link>
            <Link href="/tests" className="btn-secondary text-base !px-8 !py-4">Explore Assessments</Link>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-bg-secondary/50">
        <div className="container-aura">
          <h2 className="text-heading-xl font-display font-semibold text-text-primary mb-10 text-center">Why Organizations Choose AURA</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Team Alignment", desc: "Understand team dynamics and improve collaboration through personality awareness.", icon: "🤝" },
              { title: "Leadership Development", desc: "Identify leadership strengths and growth areas with comprehensive assessments.", icon: "👑" },
              { title: "Hiring & Placement", desc: "Make better hiring decisions and place people in roles that fit their strengths.", icon: "🎯" },
              { title: "Conflict Resolution", desc: "Reduce workplace friction by understanding different communication styles.", icon: "🕊️" },
              { title: "Culture Building", desc: "Build a culture of self-awareness and mutual understanding.", icon: "🏗️" },
              { title: "Scalable Plans", desc: "Flexible pricing for teams of all sizes, from startups to enterprises.", icon: "📈" },
            ].map((item) => (
              <div key={item.title} className="card text-center">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="text-heading-md font-display font-semibold text-text-primary mb-2">{item.title}</h3>
                <p className="text-body-md text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
