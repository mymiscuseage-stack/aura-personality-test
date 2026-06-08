"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";

type User = {
  id: string;
  name: string | null;
  email: string;
  role: string;
  createdAt: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/users")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setUsers(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
      <div className="container-aura">
        <h1 className="text-display-md font-display font-bold text-text-primary mb-2">Users</h1>
        <p className="text-text-muted mb-8">Manage registered users.</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1"><AdminNav /></div>
          <div className="lg:col-span-3">
            <div className="card overflow-x-auto">
              {loading ? (
                <p className="text-text-muted">Loading users...</p>
              ) : users.length === 0 ? (
                <p className="text-text-muted">No users found.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Name</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Email</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Role</th>
                      <th className="text-left py-3 px-4 text-text-muted font-medium">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-border/50 hover:bg-white/5">
                        <td className="py-3 px-4 text-text-primary">{u.name ?? "—"}</td>
                        <td className="py-3 px-4 text-text-muted">{u.email}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 rounded-full text-xs bg-amber-500/20 text-amber-400">
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-text-muted">
                          {new Date(u.createdAt).toLocaleDateString("id-ID")}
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
