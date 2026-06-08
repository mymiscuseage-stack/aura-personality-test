import Link from "next/link";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/vouchers", label: "Vouchers" },
  { href: "/admin/results", label: "Results" },
  { href: "/admin/payments", label: "Payments" },
  { href: "/admin/logs", label: "AI Logs" },
] as const;

export function AdminNav() {
  return (
    <aside className="card space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Admin Panel
      </h2>
      <nav className="grid gap-2 text-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl px-3 py-2 text-slate-700 transition hover:bg-slate-50"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
