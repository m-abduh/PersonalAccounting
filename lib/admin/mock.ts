import type { AdminUser, AdminPlan, AdminOrder, AdminSubscription, AdminCoupon, AdminPromotion } from "./types";

export const adminUsers: AdminUser[] = [
  { id: "u1", name: "Muhammad Abduh", email: "imuhammadabduh@gmail.com", plan: "1 Year", status: "active", joinedAt: "2026-10-02", country: "ID", spend: 60 },
  { id: "u2", name: "Sarah Wijaya", email: "sarah.wijaya@example.com", plan: "6 Months", status: "active", joinedAt: "2026-10-10", country: "ID", spend: 36 },
  { id: "u3", name: "Dimas Pratama", email: "dimas.p@example.com", plan: "Free Trial", status: "active", joinedAt: "2026-12-20", country: "ID", spend: 0 },
  { id: "u4", name: "Alya Rahma", email: "alya.rahma@example.com", plan: "3 Months", status: "active", joinedAt: "2026-11-04", country: "ID", spend: 21 },
  { id: "u5", name: "John Carter", email: "john.carter@example.com", plan: "1 Month", status: "inactive", joinedAt: "2026-09-14", country: "US", spend: 8 },
  { id: "u6", name: "Nadia Putri", email: "nadia.putri@example.com", plan: "1 Year", status: "active", joinedAt: "2026-08-01", country: "ID", spend: 60 },
  { id: "u7", name: "Rizky Ananda", email: "rizky.ananda@example.com", plan: "Free Trial", status: "active", joinedAt: "2026-12-24", country: "ID", spend: 0 },
  { id: "u8", name: "Lina Hartono", email: "lina.h@example.com", plan: "6 Months", status: "inactive", joinedAt: "2026-07-22", country: "SG", spend: 36 },
];

export const adminPlans: AdminPlan[] = [
  { id: "p-trial", name: "Free Trial", price: 0, durationDays: 15, durationLabel: "15 days", active: true, description: "Try all features free for 15 days.", features: ["All features", "No credit card", "15 days access"] },
  { id: "p-1m", name: "1 Month", price: 8, durationDays: 30, durationLabel: "1 month", active: true, description: "Flexible monthly plan.", features: ["All features", "Monthly billing", "Cancel anytime"] },
  { id: "p-3m", name: "3 Months", price: 21, durationDays: 90, durationLabel: "3 months", active: true, description: "Build a consistent habit.", features: ["All features", "Quarterly billing", "Save vs monthly"] },
  { id: "p-6m", name: "6 Months", price: 36, durationDays: 180, durationLabel: "6 months", active: true, description: "More time to see real progress.", features: ["All features", "6-month billing", "Popular choice"], recommended: true },
  { id: "p-1y", name: "1 Year", price: 60, durationDays: 365, durationLabel: "12 months", active: true, description: "Best value for committed tracking.", features: ["All features", "Yearly billing", "Best value"] },
];

export const adminOrders: AdminOrder[] = [
  { id: "o1", orderNo: "ORD-20261226-001", customer: "Muhammad Abduh", email: "imuhammadabduh@gmail.com", plan: "1 Year", amount: 60, status: "paid", method: "Credit Card", createdAt: "2026-12-26 09:10" },
  { id: "o2", orderNo: "ORD-20261225-014", customer: "Sarah Wijaya", email: "sarah.wijaya@example.com", plan: "6 Months", amount: 36, status: "paid", method: "Bank Transfer", createdAt: "2026-12-25 14:22" },
  { id: "o3", orderNo: "ORD-20261224-008", customer: "Alya Rahma", email: "alya.rahma@example.com", plan: "3 Months", amount: 21, status: "pending", method: "E-Wallet", createdAt: "2026-12-24 18:03" },
  { id: "o4", orderNo: "ORD-20261222-003", customer: "John Carter", email: "john.carter@example.com", plan: "1 Month", amount: 8, status: "failed", method: "Credit Card", createdAt: "2026-12-22 08:45" },
  { id: "o5", orderNo: "ORD-20261220-011", customer: "Nadia Putri", email: "nadia.putri@example.com", plan: "1 Year", amount: 60, status: "refunded", method: "Credit Card", createdAt: "2026-12-20 11:30" },
];


export const adminSubscriptions: AdminSubscription[] = [
  { id: "s1", customer: "Muhammad Abduh", email: "imuhammadabduh@gmail.com", plan: "1 Year", status: "active", startDate: "2026-12-26", endDate: "2027-12-26", autoRenew: true },
  { id: "s2", customer: "Sarah Wijaya", email: "sarah.wijaya@example.com", plan: "6 Months", status: "active", startDate: "2026-10-10", endDate: "2027-04-10", autoRenew: true },
  { id: "s3", customer: "Dimas Pratama", email: "dimas.p@example.com", plan: "Free Trial", status: "active", startDate: "2026-12-20", endDate: "2027-01-04", autoRenew: false },
  { id: "s4", customer: "Alya Rahma", email: "alya.rahma@example.com", plan: "3 Months", status: "active", startDate: "2026-11-04", endDate: "2027-02-04", autoRenew: false },
  { id: "s5", customer: "John Carter", email: "john.carter@example.com", plan: "1 Month", status: "inactive", startDate: "2026-11-14", endDate: "2026-12-14", autoRenew: false },
  { id: "s6", customer: "Rizky Ananda", email: "rizky.ananda@example.com", plan: "Free Trial", status: "active", startDate: "2026-12-24", endDate: "2027-01-08", autoRenew: false },
];

export const adminCoupons: AdminCoupon[] = [
  { id: "c1", code: "WELCOME10", type: "percent", value: 10, uses: 42, maxUses: 200, status: "active", expiresAt: "2027-01-31" },
  { id: "c2", code: "NEWYEAR5", type: "fixed", value: 5, uses: 18, maxUses: 100, status: "active", expiresAt: "2027-01-10" },
  { id: "c3", code: "BLACKFRIDAY", type: "percent", value: 25, uses: 300, maxUses: 300, status: "inactive", expiresAt: "2026-11-30" },
];

export const adminPromotions: AdminPromotion[] = [
  { id: "pr1", name: "Year-End Offer", description: "Discount for yearly plan during year-end campaign.", discount: "20% off 1 Year", status: "active", startsAt: "2026-12-01", endsAt: "2026-12-31" },
  { id: "pr2", name: "New User Welcome", description: "Welcome offer for new sign-ups.", discount: "$5 off first purchase", status: "scheduled", startsAt: "2027-01-01", endsAt: "2027-01-31" },
  { id: "pr3", name: "Launch Promo", description: "Initial launch promotion.", discount: "15% off", status: "ended", startsAt: "2026-09-01", endsAt: "2026-09-30" },
];


export const revenueByMonth = [
  { month: "Jul", revenue: 120, orders: 14 },
  { month: "Aug", revenue: 180, orders: 20 },
  { month: "Sep", revenue: 240, orders: 26 },
  { month: "Oct", revenue: 320, orders: 34 },
  { month: "Nov", revenue: 410, orders: 41 },
  { month: "Dec", revenue: 520, orders: 52 },
];

export const usersByMonth = [
  { month: "Jul", users: 18 },
  { month: "Aug", users: 26 },
  { month: "Sep", users: 35 },
  { month: "Oct", users: 48 },
  { month: "Nov", users: 61 },
  { month: "Dec", users: 84 },
];

export const planDistribution = [
  { name: "Free Trial", value: 18 },
  { name: "1 Month", value: 12 },
  { name: "3 Months", value: 16 },
  { name: "6 Months", value: 22 },
  { name: "1 Year", value: 32 },
];
