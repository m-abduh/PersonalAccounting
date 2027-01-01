import {
  IconLayoutDashboard,
  IconUsers,
  IconTags,
  IconShoppingCart,
  IconRepeat,
  IconTicket,
  IconSpeakerphone,
  IconSettings,
} from "@tabler/icons-react";
import type { NavGroup } from "@/components/app/Nav";

export const adminNavGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: IconLayoutDashboard },
    ],
  },
  {
    label: "Customers",
    items: [
      { label: "All Users", href: "/admin/users", icon: IconUsers },
    ],
  },
  {
    label: "Pricing",
    items: [
      { label: "Pricing Plans", href: "/admin/plans", icon: IconTags },
    ],
  },
  {
    label: "Sales",
    items: [
      { label: "Order List", href: "/admin/orders", icon: IconShoppingCart },
    ],
  },
  {
    label: "Subscriptions",
    items: [
      { label: "All Subscriptions", href: "/admin/subscriptions", icon: IconRepeat },
    ],
  },
  {
    label: "Marketing",
    items: [
      { label: "Discount Coupons", href: "/admin/coupons", icon: IconTicket },
      { label: "Promo Campaigns", href: "/admin/promotions", icon: IconSpeakerphone },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Settings", href: "/admin/settings", icon: IconSettings },
    ],
  },
];
