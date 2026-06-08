import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border-subtle">
      <div className="container-aura section-spacing">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="text-2xl font-display font-bold text-gradient">AURA</span>
            <p className="mt-4 text-sm text-text-muted leading-relaxed">
              Premium self-discovery platform. Discover who you are, understand what drives you, and align your path toward a purposeful life.
            </p>
          </div>

          {/* Assessments */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">Assessments</h4>
            <ul className="space-y-3">
              <li><Link href="/tests/mbti" className="text-sm text-text-muted hover:text-text-primary transition-colors">MBTI</Link></li>
              <li><Link href="/tests/big5" className="text-sm text-text-muted hover:text-text-primary transition-colors">Big Five</Link></li>
              <li><Link href="/tests/enneagram" className="text-sm text-text-muted hover:text-text-primary transition-colors">Enneagram</Link></li>
              <li><Link href="/tests/strengths" className="text-sm text-text-muted hover:text-text-primary transition-colors">Strengths</Link></li>
              <li><Link href="/tests" className="text-sm text-text-muted hover:text-text-primary transition-colors">View All</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><Link href="/library" className="text-sm text-text-muted hover:text-text-primary transition-colors">Library</Link></li>
              <li><Link href="/choose-assessment" className="text-sm text-text-muted hover:text-text-primary transition-colors">Choose Assessment</Link></li>
              <li><Link href="/business" className="text-sm text-text-muted hover:text-text-primary transition-colors">Teams & Organizations</Link></li>
              <li><Link href="/assistance" className="text-sm text-text-muted hover:text-text-primary transition-colors">Assistance</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-sm text-text-muted hover:text-text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-text-muted hover:text-text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/refund" className="text-sm text-text-muted hover:text-text-primary transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} AURA. All rights reserved.
          </p>
          <p className="text-xs text-text-muted">
            Results are for self-reflection purposes only. Not a clinical diagnosis.
          </p>
        </div>
      </div>
    </footer>
  );
}
