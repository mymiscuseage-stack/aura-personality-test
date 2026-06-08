"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function LoginPage() {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="min-h-screen flex items-center justify-center pt-20">
      <div className="w-full max-w-md px-4">
        <div className="card-elevated p-8">
          <div className="text-center mb-8">
            <span className="text-3xl font-display font-bold text-gradient">AURA</span>
            <h1 className="text-heading-xl font-display font-semibold text-text-primary mt-4">Welcome Back</h1>
            <p className="text-body-md text-text-muted mt-2">Log in to access your dashboard</p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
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
                placeholder="••••••••"
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-text-muted cursor-pointer">
                <input type="checkbox" className="rounded border-border-default bg-bg-surface" />
                Remember me
              </label>
              <Link href="/forgot-password" className="text-accent-gold hover:underline">Forgot password?</Link>
            </div>
            <button type="submit" className="btn-primary w-full !py-3">
              {t("nav.login")}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-text-muted">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-accent-gold hover:underline font-medium">Sign Up</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
