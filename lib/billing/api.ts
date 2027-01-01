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

export const billingApi = {
  plans: () => api.get<PublicPlan[]>("/billing/plans"),
  promotions: () => api.get<PublicPromotion[]>("/billing/promotions"),
};
