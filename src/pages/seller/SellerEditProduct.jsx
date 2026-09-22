import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SELLER_NAV, SELLER_SETTINGS_ITEM } from '../../config/navConfig';

function Required() {
  return <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>;
}

export default function SellerEditProduct() {
  const { id } = useParams();
  const { logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        const p = res.data;
        setForm({
          name: p.name || '',
          category: p.category?._id || '',
          price: p.price ?? '',
          stock: p.stock ?? '',
          description: p.description || '',
          imageUrl: p.images?.[0] || '',
        });
      })
      .catch(() => setError('Could not load this product'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.category || !form.price || !form.stock || !form.description.trim()) {
      setError('Please fill in every field marked with * before saving.');
      return;
    }

    setSaving(true);
    try {
      await api.put(`/products/${id}`, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        images: form.imageUrl ? [form.imageUrl] : [],
      });
      showToast('Product updated successfully', 'success');
      navigate('/seller/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update product');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex">
      <DashboardSidebar
        title="Seller"
        subtitle="Edit product"
        items={SELLER_NAV}
        footerItems={[SELLER_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <h1 className="font-bold text-xl mb-1">Edit product</h1>
        <p className="text-xs text-slate-400 mb-6">Fields marked with <span className="text-red-500">*</span> are required.</p>

        {loading ? (
          <p className="text-sm text-slate-400">Loading product...</p>
        ) : !form ? (
          <div className="card p-10 text-center text-slate-400 text-sm">{error || 'Product not found.'}</div>
        ) : (
          <form onSubmit={handleSubmit} className="card p-6 max-w-2xl grid grid-cols-2 gap-4" noValidate>
            <div className="col-span-2">
              <label className="text-xs font-medium text-slate-500">Product name<Required /></label>
              <input className="input mt-1" placeholder="Enter product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500">Category<Required /></label>
              <select className="input mt-1" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="">Select category</option>
                {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500">Price (Rs.)<Required /></label>
              <input type="number" min="0" className="input mt-1" placeholder="Enter price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500">Stock<Required /></label>
              <input type="number" min="0" className="input mt-1" placeholder="Enter stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500">Image URL</label>
              <input className="input mt-1" placeholder="https://..." value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
            </div>

            <div className="col-span-2">
              <label className="text-xs font-medium text-slate-500">Description<Required /></label>
              <textarea rows={4} className="input mt-1" placeholder="Enter product description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>

            {error && <p className="col-span-2 text-xs text-red-500">{error}</p>}
            <button disabled={saving} className="btn-primary col-span-2">{saving ? 'Saving...' : 'Save changes'}</button>
          </form>
        )}
      </main>
    </div>
  );
}
