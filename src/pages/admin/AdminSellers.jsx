import { useEffect, useState } from 'react';
import { Search, LogOut } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { ADMIN_NAV, ADMIN_SETTINGS_ITEM } from '../../config/navConfig';

const TABS = ['All sellers', 'Pending', 'Approved', 'Rejected'];
const STATUS_COLORS = { pending: 'bg-amber-50 text-amber-600', approved: 'bg-emerald-50 text-emerald-600', rejected: 'bg-red-50 text-red-500' };

export default function AdminSellers() {
  const { logout } = useAuth();
  const [sellers, setSellers] = useState([]);
  const [tab, setTab] = useState('All sellers');
  const [query, setQuery] = useState('');
  const [pendingId, setPendingId] = useState(null);

  const load = () => api.get('/admin/sellers').then((res) => setSellers(res.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const setStatus = async (id, approvalStatus) => {
    if (pendingId) return; // ignore clicks while a request is already in flight
    setPendingId(id);
    try {
      await api.put(`/admin/sellers/${id}/status`, { approvalStatus });
      await load();
    } catch (err) {
      console.error('Failed to update seller status:', err);
    } finally {
      setPendingId(null);
    }
  };

  const filtered = sellers
    .filter((s) => tab === 'All sellers' || s.approvalStatus === tab.toLowerCase())
    .filter((s) => s.storeName.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="flex">
      <DashboardSidebar
        title="Admin"
        subtitle="Sellers"
        items={ADMIN_NAV}
        footerItems={[ADMIN_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-bold text-xl">Sellers</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input placeholder="Search sellers..." className="input pl-9 !w-64" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>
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
                <th className="text-left px-4 py-3">Store name</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s._id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">{s.storeName}</td>
                  <td className="px-4 py-3 text-slate-500">{s.user?.email}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${STATUS_COLORS[s.approvalStatus]}`}>{s.approvalStatus}</span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    {s.approvalStatus !== 'approved' && (
                      <button
                        onClick={() => setStatus(s._id, 'approved')}
                        disabled={pendingId === s._id}
                        className="text-xs text-emerald-600 font-medium disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Approve
                      </button>
                    )}
                    {s.approvalStatus !== 'rejected' && (
                      <button
                        onClick={() => setStatus(s._id, 'rejected')}
                        disabled={pendingId === s._id}
                        className="text-xs text-red-500 font-medium disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Reject
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-400">No sellers found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
