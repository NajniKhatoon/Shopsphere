import {
  LayoutGrid,
  Package,
  ShoppingBag,
  TrendingUp,
  Star,
  MessageSquare,
  Settings,
  Users,
  Store,
  ListOrdered,
  Tag,
  BarChart3,
} from 'lucide-react';

export const SELLER_NAV = [
  { to: '/seller', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/seller/products', label: 'Products', icon: Package },
  { to: '/seller/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/seller/earnings', label: 'Earnings', icon: TrendingUp },
  { to: '/seller/reviews', label: 'Reviews', icon: Star },
  { to: '/seller/messages', label: 'Messages', icon: MessageSquare },
];

export const SELLER_SETTINGS_ITEM = { to: '/seller/settings', label: 'Settings', icon: Settings };

export const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/sellers', label: 'Sellers', icon: Store },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/orders', label: 'Orders', icon: ListOrdered },
  { to: '/admin/categories', label: 'Categories', icon: Tag },
  { to: '/admin/reviews', label: 'Reviews', icon: Star },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
];

export const ADMIN_SETTINGS_ITEM = { to: '/admin/settings', label: 'Settings', icon: Settings };
