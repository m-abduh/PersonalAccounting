import { api } from "@/lib/api";
import type { PublicPlan } from "./types";

export type PublicPromotion = {
  id: string;
  name: string;
  description?: string | null;
  discount: string;
  status: string;
  startsAt?: string;
  endsAt?: string;
};

export type MyOrder = {
  id: string;
  orderNo: string;
  plan: string;
  amount: number;
  currency: string;
  status: string;
  method: string;
  createdAt: string;
  paidAt: string | null;
  invoiceUrl?: string | null;
};

export const billingApi = {
  plans: () => api.get<PublicPlan[]>("/billing/plans"),
  promotions: () => api.get<PublicPromotion[]>("/billing/promotions"),
  myOrders: () => api.get<MyOrder[]>("/billing/my-orders"),
};
