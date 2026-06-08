"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";

type Voucher = {
  id: string;
  code: string;
  accessType: string;
  status: string;
  maxUsage: number;
  usedCount: number;
  validUntil: string;
};

export default function AdminVouchersPage() {
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/vouchers")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setVouchers(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
      <div className="container-aura">
        <h1 className="text-display-md font-display font-bold text-text-primary mb-2">Vouchers</h1>
        <p className="text-text-muted mb-8">Manage discount and access vouchers.</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1"><AdminNav /></div>
          <div className="lg:col-span-3">
            <div className="card overflow-x-auto">
              {loading ? (
                <p className="text-text-muted">Loading vouchers...</p>
              ) : vouchers.length === 0 ? (
                <p className="text-text-muted">No vouchers yet.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Code</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Type</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Status</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Usage</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Expires</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vouchers.map((v) => (
                      <tr key={v.id} className="border-b border-border/50 hover:bg-white/5">
                        <td className="py-3 px-4 font-mono text-text-primary">{v.code}</td>
                        <td className="py-3 px-4 text-text-muted">{v.accessType}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            v.status === "ACTIVE"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-red-500/20 text-red-400"
                          }`}>
                            {v.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-text-muted">{v.usedCount}/{v.maxUsage}</td>
                        <td className="py-3 px-4 text-text-muted">
                          {new Date(v.validUntil).toLocaleDateString("id-ID")}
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
