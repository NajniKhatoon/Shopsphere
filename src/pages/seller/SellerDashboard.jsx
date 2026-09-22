import { useEffect, useState } from 'react';
import { LogOut, Plus, Clock, XCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import DashboardSidebar from '../../components/DashboardSidebar';
import StatCard from '../../components/StatCard';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { SELLER_NAV, SELLER_SETTINGS_ITEM } from '../../config/navConfig';

export default function SellerDashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get('/sellers/me/stats').then((res) => setStats(res.data)).catch(() => {});
    api.get('/sellers/me').then((res) => setProfile(res.data)).catch(() => {});
  }, []);

  const chartData = stats
    ? Object.entries(stats.salesByDay).map(([day, value]) => ({ day: day.slice(5), value }))
    : [];

  const isPending = profile?.approvalStatus === 'pending';
  const isRejected = profile?.approvalStatus === 'rejected';
  const isApproved = profile?.approvalStatus === 'approved';

  return (
    <div className="flex">
      <DashboardSidebar
        title={user?.name || 'Seller'}
        subtitle={isApproved ? 'Verified seller' : isRejected ? 'Application rejected' : 'Pending approval'}
        items={SELLER_NAV}
        footerItems={[SELLER_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        {isPending && (
          <div className="card p-4 mb-6 flex items-center gap-3 bg-amber-50 border-amber-200 text-amber-800">
            <Clock className="w-5 h-5 shrink-0" />
            <div>
              <p className="text-sm font-semibold">Your seller account is pending approval</p>
              <p className="text-xs">An admin needs to review "{profile.storeName}" before you can list products or receive orders.</p>
            </div>
          </div>
        )}
        {isRejected && (
          <div className="card p-4 mb-6 flex items-center gap-3 bg-red-50 border-red-200 text-red-700">
            <XCircle className="w-5 h-5 shrink-0" />
            <div>
              <p className="text-sm font-semibold">Your seller application was rejected</p>
              <p className="text-xs">Contact support or update your store details and reapply.</p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-bold text-xl">Welcome back, {user?.name}</h1>
            <p className="text-sm text-slate-500">Here's how your store is performing</p>
          </div>
          {/* <div className="flex items-center gap-2">
            {isApproved ? (
              <Link to="/seller/products/new" className="btn-primary flex items-center gap-1.5 text-sm"><Plus className="w-4 h-4" /> Add new product</Link>
            ) : (
              <button disabled className="btn-primary flex items-center gap-1.5 text-sm opacity-40 cursor-not-allowed">
                <Plus className="w-4 h-4" /> Add new product
              </button>
            )}
          </div> */}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <StatCard label="Total sales" value={`Rs. ${(stats?.totalSales || 0).toLocaleString()}`} hint="+13.5% this month" />
          <StatCard label="Total orders" value={stats?.totalOrders ?? 0} hint="+8.3% this month" />
          <StatCard label="Total products" value={stats?.totalProducts ?? 0} hint="+2.1% this month" />
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-sm mb-4">Sales overview</h2>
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
      </main>
    </div>
  );
}