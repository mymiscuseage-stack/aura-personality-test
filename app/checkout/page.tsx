"use client";

import { useState, Suspense, use } from "react";
import Link from "next/link";

const PACKAGES = [
  { id: "single", name: "Single Assessment", price: 99000, description: "One personality test with full report" },
  { id: "bundle-3", name: "3-Assessment Bundle", price: 249000, description: "Any 3 tests with PDF reports" },
  { id: "all-access", name: "All-Access Pass", price: 499000, description: "Unlimited access to all assessments" },
];

function CheckoutForm({ searchParams }: { searchParams: Promise<{ package?: string }> }) {
  const sp = use(searchParams);
  const pkgParam = sp.package ?? "single";
  const selectedPkg = PACKAGES.find((p) => p.id === pkgParam) ?? PACKAGES[0];

  const [voucherCode, setVoucherCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [voucherError, setVoucherError] = useState("");
  const [loading, setLoading] = useState(false);

  const total = Math.max(selectedPkg.price - discount, 0);

  const handleRedeemVoucher = async () => {
    if (!voucherCode.trim()) return;
    setVoucherError("");
    try {
      const res = await fetch("/api/voucher/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: voucherCode.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        setDiscount(selectedPkg.price);
      } else {
        setVoucherError(data.error ?? "Invalid voucher");
      }
    } catch {
      setVoucherError("Failed to redeem voucher");
    }
  };

  const handlePay = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productType: "ASSESSMENT_ACCESS",
          productId: selectedPkg.id,
          amount: total,
          voucherCode: voucherCode || undefined,
        }),
      });
      const data = await res.json();
      if (data.success && data.data.redirectUrl) {
        window.location.href = data.data.redirectUrl;
      } else {
        alert(data.error ?? "Payment failed");
      }
    } catch {
      alert("Payment request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
      <section className="pb-12">
        <div className="container-aura max-w-2xl">
          <Link href="/choose-assessment" className="text-sm text-accent-gold hover:underline mb-4 inline-block">
            ← Back to Assessments
          </Link>
          <h1 className="text-display-md font-display font-bold text-text-primary mb-2">Checkout</h1>
          <p className="text-text-muted mb-8">Complete your purchase.</p>

          <div className="card-elevated p-8">
            <div className="mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-text-muted mb-3">Package</h2>
              <div className="space-y-2">
                {PACKAGES.map((p) => (
                  <label
                    key={p.id}
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition ${
                      selectedPkg.id === p.id
                        ? "border-accent-gold bg-accent-gold/5"
                        : "border-border hover:border-border/80"
                    }`}
                  >
                    <div>
                      <p className="text-text-primary font-medium">{p.name}</p>
                      <p className="text-text-muted text-sm">{p.description}</p>
                    </div>
                    <p className="text-accent-gold font-bold">Rp {p.price.toLocaleString("id-ID")}</p>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-text-muted mb-3">Voucher Code</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={voucherCode}
                  onChange={(e) => setVoucherCode(e.target.value)}
                  placeholder="Enter voucher code"
                  className="input-field flex-1"
                />
                <button onClick={handleRedeemVoucher} className="btn-secondary whitespace-nowrap">
                  Redeem
                </button>
              </div>
              {voucherError && <p className="text-red-400 text-sm mt-1">{voucherError}</p>}
              {discount > 0 && <p className="text-emerald-400 text-sm mt-1">Voucher applied — free access!</p>}
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Subtotal</span>
                <span className="text-text-primary font-medium">Rp {selectedPkg.price.toLocaleString("id-ID")}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Voucher</span>
                  <span className="text-emerald-400 font-medium">− Rp {discount.toLocaleString("id-ID")}</span>
                </div>
              )}
              <hr className="border-border-subtle" />
              <div className="flex justify-between">
                <span className="text-text-primary font-semibold">Total</span>
                <span className="text-accent-gold font-bold text-lg">Rp {total.toLocaleString("id-ID")}</span>
              </div>
            </div>

            <button onClick={handlePay} disabled={loading} className="btn-primary w-full !py-3">
              {loading ? "Processing..." : total === 0 ? "Get Free Access" : "Pay Now"}
            </button>
            <p className="text-text-muted text-xs text-center mt-3">
              Secure payment powered by Midtrans
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  return (
    <Suspense fallback={
      <main className="pt-24 md:pt-30 min-h-screen bg-[var(--bg-primary)]">
        <div className="container-aura max-w-2xl">
          <div className="card-elevated p-8">
            <p className="text-text-muted">Loading checkout...</p>
          </div>
        </div>
      </main>
    }>
      <CheckoutForm searchParams={searchParams} />
    </Suspense>
  );
}
