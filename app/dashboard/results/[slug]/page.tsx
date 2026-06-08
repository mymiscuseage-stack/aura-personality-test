"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function DashboardResultDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";

  return (
    <main className="pt-24 md:pt-30 min-h-screen">
      <section className="pb-12">
        <div className="container-aura">
          <Link href="/dashboard/results" className="text-sm text-accent-gold hover:underline mb-4 inline-block">
            ← Back to Results
          </Link>
          <h1 className="text-display-md font-display font-bold text-text-primary mb-2">
            {slug.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
          </h1>
          <p className="text-text-muted mb-8">Result details for {slug}.</p>

          <div className="card-elevated p-8">
            <p className="text-text-muted">
              Detailed result view coming soon. This page will show the full assessment result with interpretation,
              scores, and downloadable PDF.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
