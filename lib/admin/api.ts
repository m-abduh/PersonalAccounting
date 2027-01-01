import { api } from "@/lib/api";
import type { AdminCoupon, AdminOrder, AdminPlan, AdminPromotion, AdminSubscription, AdminUser } from "./types";

export type AdminDashboard = {
  kpis: { totalRevenue: number; totalUsers: number; activeSubscriptions: number; totalOrders: number };
  ordersByStatus: { status: string; count: number }[];
  daily: { day: string; revenue: number; orders: number; users: number }[];
  recentOrders: AdminOrder[];
  recentUsers: AdminUser[];
};

export const adminApi = {
  dashboard: () => api.get<AdminDashboard>("/admin/dashboard"),
  plans: () => api.get<AdminPlan[]>("/admin/plans"),
  createPlan: (body: any) => api.post<AdminPlan>("/admin/plans", body),
  updatePlan: (id: string, body: any) => api.patch<AdminPlan>(`/admin/plans/${id}`, body),
  deletePlan: (id: string) => api.del<{ ok: true }>(`/admin/plans/${id}`),
  syncPlansFromPaddle: () => api.post<{ ok: boolean; created: number; updated: number; total: number; message?: string }>("/admin/plans/sync-paddle", {}),

  users: () => api.get<AdminUser[]>("/admin/users"),
  user: (id: string) => api.get<{ user: AdminUser; subscriptions: AdminSubscription[]; orders: AdminOrder[]; notes: { id: string; text: string; at: string }[] }>(`/admin/users/${id}`),
  updateUser: (id: string, body: any) => api.patch(`/admin/users/${id}`, body),
  addUserNote: (id: string, text: string) => api.post(`/admin/users/${id}/notes`, { text }),

  orders: () => api.get<AdminOrder[]>("/admin/orders"),
  createOrder: (body: any) => api.post<AdminOrder>("/admin/orders", body),
  updateOrder: (id: string, body: any) => api.patch<AdminOrder>(`/admin/orders/${id}`, body),

  subscriptions: () => api.get<AdminSubscription[]>("/admin/subscriptions"),
  createSubscription: (body: any) => api.post<AdminSubscription>("/admin/subscriptions", body),
  updateSubscription: (id: string, body: any) => api.patch<AdminSubscription>(`/admin/subscriptions/${id}`, body),

  coupons: () => api.get<AdminCoupon[]>("/admin/coupons"),
  createCoupon: (body: any) => api.post<AdminCoupon>("/admin/coupons", body),
  updateCoupon: (id: string, body: any) => api.patch<AdminCoupon>(`/admin/coupons/${id}`, body),
  deleteCoupon: (id: string) => api.del<{ ok: true }>(`/admin/coupons/${id}`),

  promotions: () => api.get<AdminPromotion[]>("/admin/promotions"),
  createPromotion: (body: any) => api.post<AdminPromotion>("/admin/promotions", body),
  updatePromotion: (id: string, body: any) => api.patch<AdminPromotion>(`/admin/promotions/${id}`, body),
  deletePromotion: (id: string) => api.del<{ ok: true }>(`/admin/promotions/${id}`),

  settings: () => api.get<{ maintenance: boolean }>("/admin/settings"),
  updateSettings: (body: { maintenance?: boolean }) => api.patch<{ maintenance: boolean }>("/admin/settings", body),
};
