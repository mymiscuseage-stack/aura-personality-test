"use client";

import { AdminNav } from "@/components/admin/admin-nav";

const stats = [
  { label: "Total Users", value: "—", color: "text-blue-400" },
  { label: "Assessments Taken", value: "—", color: "text-emerald-400" },
  { label: "Revenue (IDR)", value: "—", color: "text-amber-400" },
  { label: "Active Vouchers", value: "—", color: "text-purple-400" },
];

export default function AdminPage() {
  return (
    <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
      <div className="container-aura">
        <h1 className="text-display-md font-display font-bold text-text-primary mb-2">
          Admin Dashboard
        </h1>
        <p className="text-text-muted mb-8">Overview of your platform.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="card">
              <p className="text-sm text-text-muted">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <AdminNav />
          </div>
          <div className="lg:col-span-3">
            <div className="card">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href="/admin/users" className="btn-secondary">Manage Users</a>
                <a href="/admin/vouchers" className="btn-secondary">Create Voucher</a>
                <a href="/admin/results" className="btn-secondary">View Results</a>
                <a href="/admin/payments" className="btn-secondary">Payment History</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
