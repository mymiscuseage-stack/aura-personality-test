"use client";

import { useState, useEffect, createContext, useContext, ReactNode } from "react";

// ===== Language Context =====
type Lang = "en" | "id";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("aura-lang") as Lang;
    if (saved) setLang(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("aura-lang", lang);
  }, [lang]);

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

// ===== Translations =====
const translations: Record<string, Record<Lang, string>> = {
  "nav.tests": { en: "Tests", id: "Tes" },
  "nav.library": { en: "Library", id: "Pustaka" },
  "nav.choose": { en: "Choose Assessment", id: "Pilih Asesmen" },
  "nav.teams": { en: "Teams & Organizations", id: "Tim & Organisasi" },
  "nav.assistance": { en: "Need Assistance", id: "Butuh Bantuan" },
  "nav.dashboard": { en: "My Dashboard", id: "Dashboard Saya" },
  "nav.login": { en: "Log In", id: "Masuk" },
  "nav.signup": { en: "Sign Up", id: "Daftar" },
  "hero.title": { en: "Discover Who You Truly Are", id: "Temukan Siapa Dirimu Sebenarnya" },
  "hero.subtitle": {
    en: "A premium self-discovery platform that reveals your identity, motivation, strengths, and purpose — all in one reflective assessment experience.",
    id: "Platform penemuan diri premium yang mengungkap identitas, motivasi, kekuatan, dan tujuanmu — semua dalam satu pengalaman asesmen reflektif.",
  },
  "hero.cta": { en: "Begin Your Journey", id: "Mulai Perjalananmu" },
  "hero.cta_secondary": { en: "Explore Assessments", id: "Jelajahi Asesmen" },
  "section.spectrum": { en: "Your Aura Spectrum", id: "Spektrum Aura Kamu" },
  "section.spectrum_desc": {
    en: "Start anywhere. Your Aura Spectrum becomes richer as you complete more assessments.",
    id: "Mulai dari mana saja. Spektrum Aura kamu menjadi lebih lengkap seiring kamu menyelesaikan lebih banyak asesmen.",
  },
  "section.how": { en: "How It Works", id: "Cara Kerja" },
  "section.assessments": { en: "Assessment Ecosystem", id: "Ekosistem Asesmen" },
  "card.start": { en: "Start Assessment", id: "Mulai Asesmen" },
  "card.login": { en: "Login to Start", id: "Login untuk Mulai" },
  "card.buy": { en: "Buy Access", id: "Beli Akses" },
  "card.result": { en: "View Result", id: "Lihat Hasil" },
  "card.soon": { en: "Coming Soon", id: "Segera Hadir" },
  "dashboard.welcome": { en: "Welcome back", id: "Selamat datang kembali" },
  "dashboard.progress": { en: "Aura Spectrum Progress", id: "Progres Spektrum Aura" },
  "dashboard.completed": { en: "Completed Assessments", id: "Asesmen Selesai" },
  "dashboard.recommended": { en: "Recommended Next", id: "Rekomendasi Selanjutnya" },
  "dashboard.downloads": { en: "Downloadable Reports", id: "Laporan Diunduh" },
  "common.loading": { en: "Loading...", id: "Memuat..." },
  "common.error": { en: "Something went wrong", id: "Terjadi kesalahan" },
  "common.retry": { en: "Try Again", id: "Coba Lagi" },
};
