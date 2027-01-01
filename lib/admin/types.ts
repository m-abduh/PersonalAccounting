export type AdminStatus = "active" | "inactive" | "pending" | "paid" | "failed" | "refunded";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  plan: string;
  status: "active" | "inactive";
  joinedAt: string;
  country: string;
  spend: number;
};

export type AdminPlan = {
  id: string;
  name: string;
  slug?: string;
  price: number;
  durationDays: number;
  durationLabel: string;
  active: boolean;
  description: string;
  features: string[];
  recommended?: boolean;
  popular?: boolean;
  badge?: string | null;
  sortOrder?: number;
  currency?: string;
  paddleProductId?: string | null;
  paddlePriceId?: string | null;
};

export type AdminOrder = {
  id: string;
  orderNo: string;
  customer: string;
  email: string;
  plan: string;
  amount: number;
  status: "paid" | "pending" | "failed" | "refunded";
  method: string;
  createdAt: string;
};

export type AdminSubscription = {
  id: string;
  customer: string;
  email: string;
  plan: string;
  status: "active" | "inactive";
  startDate: string;
  endDate: string;
  autoRenew: boolean;
};

export type AdminCoupon = {
  id: string;
  code: string;
  type: "percent" | "fixed";
  value: number;
  uses: number;
  maxUses: number;
  status: "active" | "inactive";
  expiresAt: string;
};

export type AdminPromotion = {
  id: string;
  name: string;
  description: string;
  discount: string;
  status: "active" | "scheduled" | "ended";
  startsAt: string;
  endsAt: string;
};
