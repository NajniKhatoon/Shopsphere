import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import DashboardSidebar from '../../components/DashboardSidebar';
import StatCard from '../../components/StatCard';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { ADMIN_NAV, ADMIN_SETTINGS_ITEM } from '../../config/navConfig';

export default function AdminDashboard() {
  const { logout } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/stats').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  const chartData = stats
    ? Object.entries(stats.salesByDay).map(([day, value]) => ({ day: day.slice(5), value }))
    : [];

  return (
    <div className="flex">
      <DashboardSidebar
        title="Admin"
        subtitle="ShopSphere"
        items={ADMIN_NAV}
        footerItems={[ADMIN_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-bold text-xl">Admin dashboard</h1>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard label="Total users" value={(stats?.totalUsers ?? 0).toLocaleString()} hint="+15.2%" />
          <StatCard label="Total sellers" value={stats?.totalSellers ?? 0} hint="+6.8%" />
          <StatCard label="Total products" value={(stats?.totalProducts ?? 0).toLocaleString()} hint="+12.7%" />
          <StatCard label="Total orders" value={(stats?.totalOrders ?? 0).toLocaleString()} hint="+18.4%" />
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-sm mb-4">Sales overview</h2>
          <div style={{ width: '100%', height: 280 }}>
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
      </main>
    </div>
  );
}
