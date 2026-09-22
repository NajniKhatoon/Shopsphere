import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import DashboardSidebar from '../../components/DashboardSidebar';
import StatCard from '../../components/StatCard';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { ADMIN_NAV, ADMIN_SETTINGS_ITEM } from '../../config/navConfig';

export default function AdminReports() {
  const { logout } = useAuth();
  const [report, setReport] = useState(null);

  useEffect(() => {
    api.get('/admin/reports').then((res) => setReport(res.data)).catch(() => {});
  }, []);

  const salesChart = report
    ? Object.entries(report.salesByDay).map(([day, value]) => ({ day: day.slice(5), value }))
    : [];
  const categoryChart = report
    ? Object.entries(report.salesByCategory).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <div className="flex">
      <DashboardSidebar
        title="Admin"
        subtitle="Reports"
        items={ADMIN_NAV}
        footerItems={[ADMIN_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <h1 className="font-bold text-xl mb-6">Reports</h1>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <StatCard label="Total revenue" value={`Rs. ${(report?.totalRevenue || 0).toLocaleString()}`} />
          <StatCard label="Categories tracked" value={categoryChart.length} />
          <StatCard label="Top products tracked" value={report?.topProducts?.length ?? 0} />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="card p-5">
            <h2 className="font-semibold text-sm mb-4">Revenue over time</h2>
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <LineChart data={salesChart}>
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#4338ca" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card p-5">
            <h2 className="font-semibold text-sm mb-4">Revenue by category</h2>
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={categoryChart}>
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={50} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#7c4dff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100">
            <h2 className="font-semibold text-sm">Top selling products</h2>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">Product</th>
                <th className="text-right px-4 py-3">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {(report?.topProducts || []).map((p) => (
                <tr key={p.name} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-right">Rs. {p.sales.toLocaleString()}</td>
                </tr>
              ))}
              {(!report || report.topProducts.length === 0) && (
                <tr><td colSpan={2} className="px-4 py-8 text-center text-slate-400">No sales data yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
