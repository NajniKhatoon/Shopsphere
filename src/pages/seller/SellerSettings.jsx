import { useState } from 'react';
import { LogOut, Check } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import { useAuth } from '../../context/AuthContext';
import { SELLER_NAV, SELLER_SETTINGS_ITEM } from '../../config/navConfig';

export default function SellerSettings() {
  const { user, logout, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await updateProfile(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex">
      <DashboardSidebar
        title="Seller"
        subtitle="Settings"
        items={SELLER_NAV}
        footerItems={[SELLER_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <h1 className="font-bold text-xl mb-6">Settings</h1>

        <form onSubmit={handleSubmit} className="card p-6 max-w-xl grid gap-4">
          <h2 className="font-semibold text-sm">Account details</h2>
          <div>
            <label className="text-xs font-medium text-slate-500">Full name</label>
            <input className="input mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">Email</label>
            <input type="email" className="input mt-1" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save changes'}</button>
            {saved && (
              <span className="text-emerald-600 text-xs flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Saved</span>
            )}
          </div>
        </form>

        <div className="card p-6 max-w-xl mt-6">
          <h2 className="font-semibold text-sm mb-1">Notifications</h2>
          <p className="text-xs text-slate-500 mb-4">Choose what you get notified about.</p>
          <div className="space-y-3">
            {['New order alerts', 'Low stock alerts', 'Customer messages', 'Weekly performance summary'].map((label) => (
              <label key={label} className="flex items-center justify-between text-sm">
                {label}
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-brand-600" />
              </label>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
