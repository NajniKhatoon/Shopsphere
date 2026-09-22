import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer', storeName: '', storeDescription: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.role === 'seller' && !form.storeName.trim()) {
      setError('Store name is required to register as a seller.');
      return;
    }
    setLoading(true);
    try {
      const data = await register(form.name, form.email, form.password, form.role, form.storeName, form.storeDescription);
      navigate(data.role === 'seller' ? '/seller' : '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="card p-8 w-full max-w-sm">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold">S</div>
          <span className="font-extrabold text-lg">ShopSphere</span>
        </div>
        <h1 className="font-bold text-xl mb-1">Create an account</h1>
        <p className="text-sm text-slate-500 mb-6">Join ShopSphere as a customer or seller</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input required placeholder="Full name" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required type="email" placeholder="Email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input required type="password" placeholder="Password (min 8 characters)" minLength={8} className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />

          <div className="flex gap-3 text-sm">
            <label className="flex items-center gap-2"><input type="radio" checked={form.role === 'customer'} onChange={() => setForm({ ...form, role: 'customer' })} /> Customer</label>
            <label className="flex items-center gap-2"><input type="radio" checked={form.role === 'seller'} onChange={() => setForm({ ...form, role: 'seller' })} /> Seller</label>
          </div>

          {form.role === 'seller' && (
            <div className="space-y-3 border border-slate-200 rounded-lg p-3 bg-slate-50">
              <input
                required
                placeholder="Store name"
                className="input"
                value={form.storeName}
                onChange={(e) => setForm({ ...form, storeName: e.target.value })}
              />
              <textarea
                placeholder="Store description (optional)"
                rows={2}
                className="input"
                value={form.storeDescription}
                onChange={(e) => setForm({ ...form, storeDescription: e.target.value })}
              />
              <p className="text-xs text-amber-600">
                Your store will be reviewed by an admin before you can list products.
              </p>
            </div>
          )}

          {error && <p className="text-xs text-red-500">{error}</p>}
          <button disabled={loading} className="btn-primary w-full">{loading ? 'Creating account...' : 'Create account'}</button>
        </form>
        <p className="text-sm text-slate-500 mt-4 text-center">
          Already have an account? <Link to="/login" className="text-brand-600 font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}