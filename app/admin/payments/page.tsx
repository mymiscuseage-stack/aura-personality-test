"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";

type Payment = {
  id: string;
  amount: number;
  status: string;
  provider: string;
  productType: string;
  createdAt: string;
  externalReference: string;
  user?: { name: string | null; email: string };
};

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/payments")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setPayments(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
      <div className="container-aura">
        <h1 className="text-display-md font-display font-bold text-text-primary mb-2">Payments</h1>
        <p className="text-text-muted mb-8">Track all payment transactions.</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1"><AdminNav /></div>
          <div className="lg:col-span-3">
            <div className="card overflow-x-auto">
              {loading ? (
                <p className="text-text-muted">Loading payments...</p>
              ) : payments.length === 0 ? (
                <p className="text-text-muted">No payments yet.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-text-muted font-medium">User</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Amount</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Status</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Provider</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Ref</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr key={p.id} className="border-b border-border/50 hover:bg-white/5">
                        <td className="py-3 px-4 text-text-primary">
                          {p.user?.name ?? p.user?.email ?? "—"}
                        </td>
                        <td className="py-3 px-4 text-text-primary font-mono">
                          Rp {p.amount.toLocaleString("id-ID")}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            p.status === "PAID"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : p.status === "PENDING"
                              ? "bg-amber-500/20 text-amber-400"
                              : "bg-red-500/20 text-red-400"
                          }`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-text-muted">{p.provider}</td>
                        <td className="py-3 px-4 text-text-muted font-mono text-xs">
                          {p.externalReference.slice(0, 16)}...
                        </td>
                        <td className="py-3 px-4 text-text-muted">
                          {new Date(p.createdAt).toLocaleDateString("id-ID")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
