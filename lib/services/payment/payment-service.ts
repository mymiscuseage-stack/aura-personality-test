import * as crypto from "node:crypto";
import {
  AccessType,
  PaymentProductType,
  PaymentProvider,
  PaymentStatus,
} from "@prisma/client";

export type PaymentCatalogItem = {
  productType: PaymentProductType;
  amount: number;
  accessType: AccessType;
  durationDays?: number;
  remainingUses?: number;
};

export type PaymentCreationResult = {
  externalReference: string;
  checkoutUrl?: string;
  qrPayload?: string;
  expiresAt: Date;
  provider: PaymentProvider;
  status: PaymentStatus;
  rawResponse: unknown;
};

export interface PaymentProviderAdapter {
  createPayment(input: {
    userId: string;
    item: PaymentCatalogItem;
  }): Promise<PaymentCreationResult>;
  handleWebhook(payload: unknown): Promise<{
    externalReference: string;
    status: PaymentStatus;
    rawWebhook: unknown;
  }>;
}

// ── Payment Catalog ──────────────────────────────────────────────
export const paymentCatalog: Record<PaymentProductType, PaymentCatalogItem> = {
  SINGLE_TEST: {
    productType: PaymentProductType.SINGLE_TEST,
    amount: 25000,
    accessType: AccessType.SINGLE_TEST,
    remainingUses: 1,
  },
  MONTHLY_SUBSCRIPTION: {
    productType: PaymentProductType.MONTHLY_SUBSCRIPTION,
    amount: 100000,
    accessType: AccessType.MONTHLY,
    durationDays: 30,
  },
};

// ── Midtrans Adapter ─────────────────────────────────────────────
export class MidtransAdapter implements PaymentProviderAdapter {
  private readonly serverKey: string;
  private readonly clientKey: string;
  private readonly baseUrl: string;
  private readonly isProduction: boolean;

  constructor() {
    this.serverKey = process.env.MIDTRANS_SERVER_KEY ?? "";
    this.clientKey = process.env.MIDTRANS_CLIENT_KEY ?? "";
    this.isProduction = process.env.MIDTRANS_IS_PRODUCTION === "true";
    this.baseUrl = this.isProduction
      ? "https://api.midtrans.com/v2"
      : "https://api.sandbox.midtrans.com/v2";
  }

  async createPayment(input: {
    userId: string;
    item: PaymentCatalogItem;
  }): Promise<PaymentCreationResult> {
    const orderId = `AURA-${input.userId.slice(0, 8)}-${Date.now()}`;
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

    const payload = {
      transaction_details: {
        order_id: orderId,
        gross_amount: input.item.amount,
      },
      item_details: [
        {
          id: input.item.productType,
          name: this.itemName(input.item.productType),
          price: input.item.amount,
          quantity: 1,
        },
      ],
      customer_details: {
        user_id: input.userId,
      },
      expiry: {
        start_time: new Date().toISOString().replace("T", " ").slice(0, 19) + " +0700",
        unit: "hours",
        duration: 24,
      },
      callbacks: {
        finish: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/dashboard`,
      },
    };

    try {
      const response = await fetch(`${this.baseUrl}/charge`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Basic ${Buffer.from(this.serverKey + ":").toString("base64")}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          `Midtrans error: ${JSON.stringify(data.status_message ?? data)}`
        );
      }

      return {
        externalReference: orderId,
        checkoutUrl: data.redirect_url,
        qrPayload: data.actions?.find(
          (a: { name: string }) => a.name === "generate-qr-code"
        )?.url,
        expiresAt,
        provider: PaymentProvider.QRIS,
        status: PaymentStatus.PENDING,
        rawResponse: data,
      };
    } catch (error) {
      // Fallback to stub if Midtrans not configured
      if (!this.serverKey) {
        return this.createStubPayment(input, orderId, expiresAt);
      }
      throw error;
    }
  }

  async handleWebhook(payload: unknown): Promise<{
    externalReference: string;
    status: PaymentStatus;
    rawWebhook: unknown;
  }> {
    const data = payload as {
      order_id?: string;
      transaction_status?: string;
      status_code?: string;
      signature_key?: string;
    };

    // Verify signature
    if (this.serverKey && data.signature_key) {
      const expectedSig = crypto
        .createHash("sha512")
        .update(
          `${data.order_id}${data.status_code}${data.transaction_status}${this.serverKey}`
        )
        .digest("hex");

      if (expectedSig !== data.signature_key) {
        throw new Error("Invalid webhook signature");
      }
    }

    const status = this.mapMidtransStatus(data.transaction_status ?? "");

    return {
      externalReference: data.order_id ?? "",
      status,
      rawWebhook: payload,
    };
  }

  private mapMidtransStatus(mtStatus: string): PaymentStatus {
    switch (mtStatus) {
      case "capture":
      case "settlement":
        return PaymentStatus.PAID;
      case "deny":
      case "cancel":
      case "expire":
        return PaymentStatus.FAILED;
      case "pending":
      default:
        return PaymentStatus.PENDING;
    }
  }

  private itemName(productType: PaymentProductType): string {
    switch (productType) {
      case PaymentProductType.SINGLE_TEST:
        return "Single Assessment Access";
      case PaymentProductType.MONTHLY_SUBSCRIPTION:
        return "Monthly Subscription";
      default:
        return "Assessment Access";
    }
  }

  private createStubPayment(
    input: { userId: string; item: PaymentCatalogItem },
    orderId: string,
    expiresAt: Date
  ): PaymentCreationResult {
    return {
      externalReference: orderId,
      qrPayload: `QRIS-STUB:${orderId}:${input.item.amount}`,
      expiresAt,
      provider: PaymentProvider.STUB,
      status: PaymentStatus.PENDING,
      rawResponse: { stub: true, reason: "Midtrans not configured" },
    };
  }
}

// ── Stub Adapter (fallback) ──────────────────────────────────────
export class StubPaymentProviderAdapter implements PaymentProviderAdapter {
  async createPayment(input: {
    userId: string;
    item: PaymentCatalogItem;
  }): Promise<PaymentCreationResult> {
    const externalReference = `stub_${input.userId}_${Date.now()}`;
    const expiresAt = new Date(Date.now() + 1000 * 60 * 30);

    return {
      externalReference,
      qrPayload: `QRIS-STUB:${externalReference}:${input.item.amount}`,
      expiresAt,
      provider: PaymentProvider.STUB,
      status: PaymentStatus.PENDING,
      rawResponse: input,
    };
  }

  async handleWebhook(payload: unknown) {
    const data = payload as { externalReference: string; status?: PaymentStatus };
    return {
      externalReference: data.externalReference,
      status: data.status ?? PaymentStatus.PAID,
      rawWebhook: payload,
    };
  }
}

// ── Payment Service ──────────────────────────────────────────────
export class PaymentService {
  constructor(private readonly provider: PaymentProviderAdapter) {}

  getCatalog(productType: PaymentProductType) {
    return paymentCatalog[productType];
  }

  createPayment(input: { userId: string; productType: PaymentProductType }) {
    const item = this.getCatalog(input.productType);
    return this.provider.createPayment({ userId: input.userId, item });
  }

  handleWebhook(payload: unknown) {
    return this.provider.handleWebhook(payload);
  }
}

// Default: use Midtrans (falls back to stub if not configured)
export const paymentService = new PaymentService(new MidtransAdapter());
