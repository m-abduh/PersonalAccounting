export type PublicPlan = {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  price: number;
  currency: string;
  durationDays: number;
  durationLabel: string;
  features: string[];
  active: boolean;
  popular: boolean;
  badge?: string | null;
  sortOrder: number;
  paddleProductId?: string | null;
  paddlePriceId?: string | null;
};
