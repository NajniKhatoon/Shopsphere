import { useEffect, useState } from 'react';
import { LogOut, Wallet } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import DashboardSidebar from '../../components/DashboardSidebar';
import StatCard from '../../components/StatCard';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { SELLER_NAV, SELLER_SETTINGS_ITEM } from '../../config/navConfig';

export default function SellerEarnings() {
  const { logout } = useAuth();
  const [earnings, setEarnings] = useState(null);

  useEffect(() => {
    api.get('/sellers/me/earnings').then((res) => setEarnings(res.data)).catch(() => {});
  }, []);

  const chartData = earnings
    ? Object.entries(earnings.salesByDay).map(([day, value]) => ({ day: day.slice(5), value }))
    : [];

  return (
    <div className="flex">
      <DashboardSidebar
        title="Seller"
        subtitle="Earnings"
        items={SELLER_NAV}
        footerItems={[SELLER_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <h1 className="font-bold text-xl mb-6">Earnings</h1>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <StatCard label="Total earnings" value={`Rs. ${(earnings?.totalEarnings || 0).toLocaleString()}`} hint="All-time" />
          <StatCard label="Available to withdraw" value={`Rs. ${(earnings?.withdrawn || 0).toLocaleString()}`} />
          <StatCard label="Pending clearance" value={`Rs. ${(earnings?.pending || 0).toLocaleString()}`} />
        </div>

        <div className="card p-5 mb-6">
          <h2 className="font-semibold text-sm mb-4">Earnings overview</h2>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#4338ca" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
            <Wallet className="w-4 h-4 text-brand-600" />
            <h2 className="font-semibold text-sm">Earnings by product</h2>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">Product</th>
                <th className="text-right px-4 py-3">Earned</th>
              </tr>
            </thead>
            <tbody>
              {(earnings?.byProduct || []).map((p) => (
                <tr key={p.name} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-right">Rs. {p.amount.toLocaleString()}</td>
                </tr>
              ))}
              {(!earnings || earnings.byProduct.length === 0) && (
                <tr><td colSpan={2} className="px-4 py-8 text-center text-slate-400">No earnings yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
