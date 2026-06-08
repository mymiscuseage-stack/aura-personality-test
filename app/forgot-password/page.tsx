"use client";

import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen flex items-center justify-center pt-20">
      <div className="w-full max-w-md px-4">
        <div className="card-elevated p-8">
          <div className="text-center mb-8">
            <span className="text-3xl font-display font-bold text-gradient">AURA</span>
            <h1 className="text-heading-xl font-display font-semibold text-text-primary mt-4">Reset Password</h1>
            <p className="text-body-md text-text-muted mt-2">Enter your email to receive a reset link</p>
          </div>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm text-text-secondary mb-2">Email</label>
              <input type="email" className="input-field" placeholder="your@email.com" />
            </div>
            <button type="submit" className="btn-primary w-full !py-3">Send Reset Link</button>
          </form>
          <div className="text-center mt-6">
            <Link href="/login" className="text-sm text-accent-gold hover:underline">← Back to Login</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
