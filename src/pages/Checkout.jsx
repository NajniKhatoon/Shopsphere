import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Zap, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const PAYMENT_METHODS = [
  { value: 'cod', label: 'Cash on Delivery' },
  { value: 'esewa', label: 'eSewa' },
  { value: 'khalti', label: 'Khalti' },
  { value: 'card', label: 'Credit / Debit Card' },
];

const FIELDS = [
  { key: 'fullName', label: 'Full name', placeholder: 'e.g. Sita Gurung', span: 'col-span-2' },
  { key: 'phone', label: 'Phone number', placeholder: 'e.g. 9811157637', span: 'col-span-2' },
  { key: 'street', label: 'Street address', placeholder: 'e.g. 7, Ramkot', span: 'col-span-2' },
  { key: 'city', label: 'City', placeholder: 'e.g. Kathmandu', span: '' },
  { key: 'district', label: 'District', placeholder: 'e.g. Bagmati', span: '' },
];

function validateForm(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required';
  if (!form.phone.trim()) errors.phone = 'Phone number is required';
  else if (!/^[0-9]{7,15}$/.test(form.phone.trim())) errors.phone = 'Enter a valid phone number (7–15 digits)';
  if (!form.street.trim()) errors.street = 'Street address is required';
  if (!form.city.trim()) errors.city = 'City is required';
  if (!form.district.trim()) errors.district = 'District is required';
  return errors;
}

export default function Checkout() {
  const { items: cartItems, clearCart, buyNowItem, clearBuyNowItem } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // If a "buy now" item is set, checkout is a single-item purchase that
  // completely bypasses the cart. Otherwise it's the regular cart checkout.
  const isBuyNow = !!buyNowItem;
  const items = isBuyNow ? [buyNowItem] : cartItems;

  const itemsPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shippingPrice = itemsPrice > 5000 || itemsPrice === 0 ? 0 : 150;
  const taxPrice = Math.round(itemsPrice * 0.13);
  const totalAmount = itemsPrice + shippingPrice + taxPrice;

  const [form, setForm] = useState({ fullName: user?.name || '', phone: '', street: '', city: '', district: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');

  const updateField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (submitAttempted) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        const errs = validateForm({ ...form, [key]: value });
        if (errs[key]) next[key] = errs[key];
        else delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitAttempted(true);

    const errs = validateForm(form);
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setError('Please fill in all required delivery details before placing your order.');
      return;
    }
    if (items.length === 0) return;

    setPlacing(true);
    try {
      const { data } = await api.post('/orders', {
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        shippingAddress: form,
        paymentMethod,
      });
      if (isBuyNow) clearBuyNowItem();
      else clearCart();
      showToast('Order placed successfully!', 'success');
      navigate(`/order-success/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div>
      <Navbar />
      <form onSubmit={handleSubmit} noValidate>
        <div className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-[1fr_320px] gap-6">
          <div className="space-y-6">
            {isBuyNow && (
              <div className="badge-brand !py-1.5 !px-3 w-fit animate-fade-in-down">
                <Zap className="w-3.5 h-3.5" /> Buy now — single item checkout
              </div>
            )}

            <div className="card p-5">
              <h2 className="font-semibold mb-4">Delivery address</h2>
              <div className="grid grid-cols-2 gap-3">
                {FIELDS.map((f) => (
                  <div key={f.key} className={f.span}>
                    <label htmlFor={f.key} className="label !mb-1 flex items-center gap-0.5">
                      {f.label} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id={f.key}
                      className={`input ${fieldErrors[f.key] ? '!border-rose-400 !ring-4 !ring-rose-500/10 !bg-rose-50/40' : ''}`}
                      placeholder={f.placeholder}
                      value={form[f.key]}
                      onChange={(e) => updateField(f.key, e.target.value)}
                      aria-invalid={!!fieldErrors[f.key]}
                      aria-required="true"
                    />
                    {fieldErrors[f.key] && (
                      <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 animate-fade-in-down">
                        <AlertCircle className="w-3 h-3" /> {fieldErrors[f.key]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <h2 className="font-semibold mb-4">Payment method</h2>
              <div className="space-y-2">
                {PAYMENT_METHODS.map((m) => (
                  <label key={m.value} className="flex items-center gap-3 border border-slate-200 rounded-lg px-3 py-2.5 cursor-pointer has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50">
                    <input type="radio" name="payment" value={m.value} checked={paymentMethod === m.value} onChange={() => setPaymentMethod(m.value)} />
                    <span className="text-sm">{m.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-5 h-fit">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-slate-400" /> Order summary
            </h2>

            <div className="space-y-3 mb-4 max-h-56 overflow-y-auto">
              {items.map((i) => (
                <div key={i.productId} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                    {i.image ? <img src={i.image} alt={i.name} className="w-full h-full object-cover" /> : null}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{i.name}</p>
                    <p className="text-xs text-slate-500">Qty {i.quantity} × Rs. {i.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm border-t border-slate-100 pt-3">
              <div className="flex justify-between"><span className="text-slate-500">Items ({items.length})</span><span>Rs. {itemsPrice.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span>{shippingPrice === 0 ? 'Free' : `Rs. ${shippingPrice}`}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Tax</span><span>Rs. {taxPrice.toLocaleString()}</span></div>
              <div className="border-t border-slate-200 pt-2 flex justify-between font-bold"><span>Total</span><span>Rs. {totalAmount.toLocaleString()}</span></div>
            </div>
            {error && (
              <p className="text-xs text-rose-500 mt-3 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {error}
              </p>
            )}
            <button type="submit" disabled={placing || items.length === 0} className="btn-primary w-full mt-4">
              {placing ? 'Placing order...' : 'Place order'}
            </button>
          </div>
        </div>
      </form>
      <Footer />
    </div>
  );
}
