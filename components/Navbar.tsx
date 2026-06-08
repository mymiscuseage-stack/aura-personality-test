"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLang } from "./LanguageProvider";

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLang = () => setLang(lang === "en" ? "id" : "en");

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-bg-primary/90 backdrop-blur-xl border-b border-border-subtle shadow-card"
          : "bg-transparent"
      }`}
    >
      <div className="container-aura">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-display font-bold text-gradient">AURA</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/tests" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">
              {t("nav.tests")}
            </Link>
            <Link href="/library" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">
              {t("nav.library")}
            </Link>
            <Link href="/choose-assessment" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">
              {t("nav.choose")}
            </Link>
            <Link href="/business" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">
              {t("nav.teams")}
            </Link>
            <Link href="/assistance" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">
              {t("nav.assistance")}
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Dashboard */}
            <Link href="/dashboard" className="hidden md:block text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">
              {t("nav.dashboard")}
            </Link>

            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-surface border border-border-subtle hover:border-border-hover transition-all duration-300 text-sm"
              aria-label="Toggle language"
            >
              <span className="text-base">{lang === "en" ? "🇬🇧" : "🇮🇩"}</span>
              <span className="text-text-secondary text-xs uppercase">{lang}</span>
            </button>

            {/* Login */}
            <Link href="/login" className="hidden md:block text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">
              {t("nav.login")}
            </Link>

            {/* CTA */}
            <Link href="/tests" className="btn-primary text-sm !px-4 !py-2">
              {t("hero.cta")}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Toggle menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden bg-bg-surface/95 backdrop-blur-xl border border-border-subtle rounded-2xl mt-2 p-4 shadow-elevated animate-fade-in">
            <div className="flex flex-col gap-3">
              <Link href="/tests" className="text-sm text-text-secondary hover:text-text-primary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
                {t("nav.tests")}
              </Link>
              <Link href="/library" className="text-sm text-text-secondary hover:text-text-primary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
                {t("nav.library")}
              </Link>
              <Link href="/choose-assessment" className="text-sm text-text-secondary hover:text-text-primary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
                {t("nav.choose")}
              </Link>
              <Link href="/business" className="text-sm text-text-secondary hover:text-text-primary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
                {t("nav.teams")}
              </Link>
              <Link href="/assistance" className="text-sm text-text-secondary hover:text-text-primary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
                {t("nav.assistance")}
              </Link>
              <Link href="/dashboard" className="text-sm text-text-secondary hover:text-text-primary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
                {t("nav.dashboard")}
              </Link>
              <Link href="/login" className="text-sm text-text-secondary hover:text-text-primary py-2 transition-colors" onClick={() => setMobileOpen(false)}>
                {t("nav.login")}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
