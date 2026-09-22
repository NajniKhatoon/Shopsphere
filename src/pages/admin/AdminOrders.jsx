import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { ADMIN_NAV, ADMIN_SETTINGS_ITEM } from '../../config/navConfig';

const TABS = ['All', 'Placed', 'Confirmed', 'Shipped', 'Delivered'];
const STATUS_COLORS = {
  placed: 'bg-amber-50 text-amber-600',
  confirmed: 'bg-blue-50 text-blue-600',
  shipped: 'bg-indigo-50 text-indigo-600',
  out_for_delivery: 'bg-purple-50 text-purple-600',
  delivered: 'bg-emerald-50 text-emerald-600',
  cancelled: 'bg-red-50 text-red-500',
};

export default function AdminOrders() {
  const { logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState('All');

  useEffect(() => {
    api.get('/orders').then((res) => setOrders(res.data)).catch(() => {});
  }, []);

  const filtered = tab === 'All' ? orders : orders.filter((o) => o.orderStatus === tab.toLowerCase());

  return (
    <div className="flex">
      <DashboardSidebar
        title="Admin"
        subtitle="Orders"
        items={ADMIN_NAV}
        footerItems={[ADMIN_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <h1 className="font-bold text-xl mb-4">All orders</h1>
        <div className="flex gap-2 mb-4">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-full text-xs font-medium ${tab === t ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-500'}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">Order ID</th>
                <th className="text-left px-4 py-3">Customer</th>
                <th className="text-left px-4 py-3">Items</th>
                <th className="text-left px-4 py-3">Amount</th>
                <th className="text-left px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order._id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">#{order._id.slice(-6).toUpperCase()}</td>
                  <td className="px-4 py-3">{order.customer?.name}</td>
                  <td className="px-4 py-3">{order.items.length}</td>
                  <td className="px-4 py-3">Rs. {order.totalAmount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${STATUS_COLORS[order.orderStatus] || ''}`}>
                      {order.orderStatus.replace(/_/g, ' ')}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No orders in this category.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
