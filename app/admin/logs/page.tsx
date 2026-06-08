"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";

type AiLog = {
  id: string;
  type: string;
  model: string;
  provider: string;
  status: string;
  createdAt: string;
  user?: { name: string | null; email: string };
};

export default function AdminLogsPage() {
  const [logs, setLogs] = useState<AiLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/logs")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setLogs(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
      <div className="container-aura">
        <h1 className="text-display-md font-display font-bold text-text-primary mb-2">AI Logs</h1>
        <p className="text-text-muted mb-8">Monitor AI interpretation requests.</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1"><AdminNav /></div>
          <div className="lg:col-span-3">
            <div className="card overflow-x-auto">
              {loading ? (
                <p className="text-text-muted">Loading logs...</p>
              ) : logs.length === 0 ? (
                <p className="text-text-muted">No AI logs yet.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-text-muted font-medium">User</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Type</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Model</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Status</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((l) => (
                      <tr key={l.id} className="border-b border-border/50 hover:bg-white/5">
                        <td className="py-3 px-4 text-text-primary">
                          {l.user?.name ?? l.user?.email ?? "—"}
                        </td>
                        <td className="py-3 px-4 text-text-muted">{l.type}</td>
                        <td className="py-3 px-4 text-text-muted font-mono text-xs">{l.model}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            l.status === "success"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-red-500/20 text-red-400"
                          }`}>
                            {l.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-text-muted">
                          {new Date(l.createdAt).toLocaleDateString("id-ID")}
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
