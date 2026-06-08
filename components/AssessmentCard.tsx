"use client";

import Link from "next/link";
import { useLang } from "./LanguageProvider";

interface AssessmentCardProps {
  slug: string;
  title: string;
  description: string;
  icon?: string;
  color?: string;
  questionCount?: number;
  duration?: string;
  status?: "active" | "coming_soon";
  cta?: "start" | "login" | "buy" | "result";
}

export default function AssessmentCard({
  slug,
  title,
  description,
  icon = "✦",
  color = "gold",
  questionCount,
  duration,
  status = "active",
  cta = "start",
}: AssessmentCardProps) {
  const { t } = useLang();

  const colorMap: Record<string, string> = {
    gold: "from-accent-gold/20 to-accent-gold/5 border-accent-gold/20",
    violet: "from-accent-violet/20 to-accent-violet/5 border-accent-violet/20",
    aurora: "from-accent-aurora/20 to-accent-aurora/5 border-accent-aurora/20",
    teal: "from-accent-teal/20 to-accent-teal/5 border-accent-teal/20",
  };

  const iconColorMap: Record<string, string> = {
    gold: "text-accent-gold",
    violet: "text-accent-violet",
    aurora: "text-accent-aurora",
    teal: "text-accent-teal",
  };

  const ctaLabels: Record<string, string> = {
    start: t("card.start"),
    login: t("card.login"),
    buy: t("card.buy"),
    result: t("card.result"),
  };

  return (
    <div className={`card-hover group relative overflow-hidden bg-gradient-to-br ${colorMap[color] || colorMap.gold} border`}>
      {/* Icon */}
      <div className={`text-3xl mb-4 ${iconColorMap[color] || iconColorMap.gold}`}>
        {icon}
      </div>

      {/* Content */}
      <h3 className="text-lg font-display font-semibold text-text-primary mb-2">
        {title}
      </h3>
      <p className="text-sm text-text-muted leading-relaxed mb-4">
        {description}
      </p>

      {/* Meta */}
      {(questionCount || duration) && (
        <div className="flex items-center gap-4 mb-5 text-xs text-text-muted">
          {questionCount && (
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {questionCount} questions
            </span>
          )}
          {duration && (
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              {duration}
            </span>
          )}
        </div>
      )}

      {/* CTA */}
      {status === "coming_soon" ? (
        <span className="inline-flex items-center px-4 py-2 rounded-xl bg-bg-elevated border border-border-subtle text-text-muted text-sm">
          {t("card.soon")}
        </span>
      ) : (
        <Link
          href={cta === "result" ? `/dashboard/results/${slug}` : `/tests/${slug}`}
          className="btn-secondary text-sm !px-4 !py-2 w-full"
        >
          {ctaLabels[cta]}
        </Link>
      )}
    </div>
  );
}
