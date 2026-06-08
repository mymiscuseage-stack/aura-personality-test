import { ReactNode } from "react";

import { AdminNav } from "@/components/admin/admin-nav";
import { AppShell } from "@/components/layouts/app-shell";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell title="Admin Dashboard" description="Operational portal for users, vouchers, payments, results, AI logs, and test management.">
      <div className="grid gap-6 md:grid-cols-[260px_1fr]">
        <AdminNav />
        <div className="space-y-6">{children}</div>
      </div>
    </AppShell>
  );
}
