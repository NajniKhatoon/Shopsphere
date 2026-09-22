import { useEffect, useMemo, useState } from 'react';
import { LogOut, Trash2 } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ADMIN_NAV, ADMIN_SETTINGS_ITEM } from '../../config/navConfig';

const ROLE_ORDER = { admin: 0, seller: 1, customer: 2 };

export default function AdminUsers() {
  const { logout, user: currentUser } = useAuth();
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [deletingId, setDeletingId] = useState(null);

  const load = () => api.get('/admin/users').then((res) => setUsers(res.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const sortedUsers = useMemo(
    () => [...users].sort((a, b) => (ROLE_ORDER[a.role] ?? 3) - (ROLE_ORDER[b.role] ?? 3)),
    [users]
  );

  const toggleStatus = async (id, isActive) => {
    await api.put(`/admin/users/${id}/status`, { isActive: !isActive });
    load();
  };

  const handleDelete = async (u) => {
    if (!window.confirm(`Delete "${u.name}"? This can't be undone.`)) return;
    setDeletingId(u._id);
    try {
      await api.delete(`/users/${u._id}`);
      setUsers((prev) => prev.filter((x) => x._id !== u._id));
      showToast('User deleted', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not delete user', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex">
      <DashboardSidebar
        title="Admin"
        subtitle="Users"
        items={ADMIN_NAV}
        footerItems={[ADMIN_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <h1 className="font-bold text-xl mb-4">Users</h1>
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.map((u) => (
                <tr key={u._id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">{u.name}</td>
                  <td className="px-4 py-3 text-slate-500">{u.email}</td>
                  <td className="px-4 py-3 capitalize">{u.role}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${u.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                      {u.isActive ? 'Active' : 'Deactivated'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                    <button onClick={() => toggleStatus(u._id, u.isActive)} className="text-xs text-brand-600 font-medium">
                      {u.isActive ? 'Deactivate' : 'Reactivate'}
                    </button>
                    {u.role !== 'admin' && u._id !== currentUser?._id && (
                      <button
                        onClick={() => handleDelete(u)}
                        disabled={deletingId === u._id}
                        className="inline-flex items-center gap-1 text-xs text-red-500 font-medium hover:text-red-700 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Trash2 className={`w-3.5 h-3.5 ${deletingId === u._id ? 'animate-pulse' : ''}`} /> Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}