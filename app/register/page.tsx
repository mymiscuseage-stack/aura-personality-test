"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function RegisterPage() {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="min-h-screen flex items-center justify-center pt-20">
      <div className="w-full max-w-md px-4">
        <div className="card-elevated p-8">
          <div className="text-center mb-8">
            <span className="text-3xl font-display font-bold text-gradient">AURA</span>
            <h1 className="text-heading-xl font-display font-semibold text-text-primary mt-4">Create Account</h1>
            <p className="text-body-md text-text-muted mt-2">Start your self-discovery journey</p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm text-text-secondary mb-2">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="Min. 8 characters"
              />
            </div>
            <button type="submit" className="btn-primary w-full !py-3">
              {t("nav.signup")}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-text-muted">
            Already have an account?{" "}
            <Link href="/login" className="text-accent-gold hover:underline font-medium">Log In</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
