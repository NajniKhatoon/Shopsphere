import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function BecomeSeller() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ storeName: '', storeDescription: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/register');
    setError('');
    try {
      await api.post('/sellers/apply', form);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit application');
    }
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-md mx-auto px-4 py-12">
        <h1 className="font-bold text-xl mb-1">Become a seller</h1>
        <p className="text-sm text-slate-500 mb-6">Open your own store on ShopSphere and start selling to thousands of customers.</p>
        {submitted ? (
          <div className="card p-6 text-sm text-emerald-700 bg-emerald-50 border-emerald-200">
            Your application has been submitted. An admin will review and approve your store shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card p-6 space-y-3">
            <input required placeholder="Store name" className="input" value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} />
            <textarea placeholder="Store description" rows={4} className="input" value={form.storeDescription} onChange={(e) => setForm({ ...form, storeDescription: e.target.value })} />
            {error && <p className="text-xs text-red-500">{error}</p>}
            {!user && <p className="text-xs text-amber-600">You'll need to sign in or create an account first.</p>}
            <button className="btn-primary w-full">Submit application</button>
          </form>
        )}
      </div>
      <Footer />
    </div>
  );
}