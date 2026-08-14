/**
 * Payments stub — intentionally unimplemented until Phase 3
 * or an experiment brief that requires monetization.
 */

export type PaymentStatus =
  | "pending"
  | "completed"
  | "failed"
  | "refunded";

export interface CreateCheckoutInput {
  productId: string;
  amount: number;
  currency: string;
  userId?: string;
  experimentId?: string;
}

export interface CheckoutSession {
  id: string;
  status: PaymentStatus;
  checkoutUrl?: string;
}

export interface PaymentProvider {
  createCheckout(input: CreateCheckoutInput): Promise<CheckoutSession>;
  getStatus(providerReference: string): Promise<PaymentStatus>;
}

export class PaymentsNotEnabledError extends Error {
  constructor() {
    super(
      "Payments are deferred until Phase 3. See ADR-004 and PROJECT-LAB.md §37.",
    );
    this.name = "PaymentsNotEnabledError";
  }
}

export class StubPaymentProvider implements PaymentProvider {
  async createCheckout(_input: CreateCheckoutInput): Promise<CheckoutSession> {
    throw new PaymentsNotEnabledError();
  }

  async getStatus(_providerReference: string): Promise<PaymentStatus> {
    throw new PaymentsNotEnabledError();
  }
}

export function getPaymentProvider(): PaymentProvider {
  return new StubPaymentProvider();
}
