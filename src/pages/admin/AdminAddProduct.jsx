import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ImagePlus, LogOut } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ADMIN_NAV, ADMIN_SETTINGS_ITEM } from '../../config/navConfig';
import { uploadImageToCloudinary } from '../../config/cloudinary';

// A small red asterisk shown after the label of every required field.
function Required() {
  return <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>;
}

export default function AdminAddProduct() {
  const { logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: '', category: '', price: '', stock: '', description: '', imageUrl: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleImageSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const url = await uploadImageToCloudinary(file);
      setForm((f) => ({ ...f, imageUrl: url }));
    } catch {
      setError('Image upload failed. Please try again or paste a URL instead.');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.category || !form.price || !form.stock || !form.description.trim()) {
      setError('Please fill in every field marked with * before saving.');
      return;
    }

    setSaving(true);
    try {
      await api.post('/products', {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        images: form.imageUrl ? [form.imageUrl] : [],
      });
      showToast('Product added successfully', 'success');
      navigate('/admin/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add product');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex">
      <DashboardSidebar
        title="Admin"
        subtitle="Add product"
        items={ADMIN_NAV}
        footerItems={[ADMIN_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <h1 className="font-bold text-xl mb-1">Add new product</h1>
        <p className="text-xs text-slate-400 mb-6">Fields marked with <span className="text-red-500">*</span> are required.</p>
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

          <div className="col-span-2">
            <label className="text-xs font-medium text-slate-500">Product image</label>
            <label
              htmlFor="admin-image-upload"
              className="mt-1 col-span-2 border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center text-slate-400 text-xs cursor-pointer hover:border-purple-300 hover:text-slate-500 transition"
            >
              {form.imageUrl ? (
                <img src={form.imageUrl} alt="Preview" className="h-24 mb-2 rounded object-cover" />
              ) : (
                <ImagePlus className="w-6 h-6 mb-2" />
              )}
              {uploading ? 'Uploading...' : form.imageUrl ? 'Click to replace image' : 'Click to upload a product image'}
              <input
                id="admin-image-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageSelect}
                disabled={uploading}
              />
            </label>
          </div>

          {error && <p className="col-span-2 text-xs text-red-500">{error}</p>}
          <button disabled={saving} className="btn-primary col-span-2">{saving ? 'Adding product...' : 'Add product'}</button>
        </form>
      </main>
    </div>
  );
}