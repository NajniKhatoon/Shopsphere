import { useEffect, useState } from 'react';
import { LogOut, Plus, Trash2, Tag } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { ADMIN_NAV, ADMIN_SETTINGS_ITEM } from '../../config/navConfig';

export default function AdminCategories() {
  const { logout } = useAuth();
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const load = () => api.get('/categories').then((res) => setCategories(res.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setError('');
    try {
      await api.post('/categories', { name: name.trim() });
      setName('');
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add category');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await api.delete(`/categories/${id}`);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete category');
    }
  };

  return (
    <div className="flex">
      <DashboardSidebar
        title="Admin"
        subtitle="Categories"
        items={ADMIN_NAV}
        footerItems={[ADMIN_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <h1 className="font-bold text-xl mb-6">Categories</h1>

        <form onSubmit={handleAdd} className="card p-4 mb-6 flex items-end gap-3 max-w-lg">
          <div className="flex-1">
            <label className="text-xs font-medium text-slate-500">New category name</label>
            <input className="input mt-1" placeholder="e.g. Sports & Outdoors" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <button className="btn-primary flex items-center gap-1.5 text-sm"><Plus className="w-4 h-4" /> Add</button>
        </form>
        {error && <p className="text-xs text-red-500 mb-4">{error}</p>}

        <div className="grid grid-cols-3 gap-4">
          {categories.map((c) => (
            <div key={c._id} className="card p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
                  <Tag className="w-4 h-4 text-brand-600" />
                </div>
                <p className="text-sm font-medium">{c.name}</p>
              </div>
              <button onClick={() => handleDelete(c._id)} className="text-slate-400 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          {categories.length === 0 && (
            <p className="text-sm text-slate-400 col-span-3">No categories yet.</p>
          )}
        </div>
      </main>
    </div>
  );
}
