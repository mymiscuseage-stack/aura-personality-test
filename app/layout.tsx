import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AURA — Premium Self-Discovery Platform",
  description: "Discover who you are, understand what drives you, reveal your natural strengths, and align your path toward a purposeful life.",
  keywords: ["personality test", "self-discovery", "MBTI", "Big Five", "Enneagram", "strengths", "career assessment"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-bg-primary text-text-primary font-sans antialiased min-h-screen">
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
