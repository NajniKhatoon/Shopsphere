import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Package, CreditCard, RotateCcw, Store, LifeBuoy, Mail, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const TOPICS = [
  { icon: Package, label: 'Orders & delivery' },
  { icon: CreditCard, label: 'Payments' },
  { icon: RotateCcw, label: 'Returns & refunds' },
  { icon: Store, label: 'Selling on ShopSphere' },
];

const FAQS = [
  {
    q: 'How do I track my order?',
    a: "Go to My Orders from your profile menu and select the order you want to track. You'll see live status updates from placed through delivered.",
  },
  {
    q: 'What payment methods are supported?',
    a: 'We support Cash on Delivery, eSewa, Khalti, and credit/debit cards at checkout. Choose whichever works best for you.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Delivery times vary by seller and location, typically 2–7 business days. Orders over Rs. 5,000 qualify for free shipping.',
  },
  {
    q: 'Can I return or exchange an item?',
    a: 'Most items can be returned within 7 days of delivery if unused and in original packaging. Check the product page for seller-specific return policies.',
  },
  {
    q: 'How do I become a seller?',
    a: "Visit the Become a Seller page and submit your application. Once approved, you'll get access to your seller dashboard to list products and manage orders.",
  },
  {
    q: 'Is it safe to shop on ShopSphere?',
    a: 'Yes — all sellers are verified, and every order is covered by buyer protection. Payments are processed securely and never shared with sellers directly.',
  },
];

function FaqItem({ q, a, open, onToggle }) {
  return (
    <div className="card overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-medium text-sm text-slate-800">{q}</span>
        <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-brand-600' : ''}`} />
      </button>
      <div
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-4 text-sm text-slate-500 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function HelpCenter() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="relative overflow-hidden bg-navy-900">
        <div className="absolute inset-0 bg-mesh opacity-70" />
        <div className="relative max-w-3xl mx-auto px-4 py-16 text-center animate-fade-in-up">
          <span className="badge bg-white/10 text-brand-200 border border-white/10 mb-4">
            <LifeBuoy className="w-3 h-3" /> Help center
          </span>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white">How can we help?</h1>
          <p className="text-slate-400 mt-3 max-w-lg mx-auto">
            Answers to common questions about orders, payments, returns, and selling on ShopSphere.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TOPICS.map(({ icon: Icon, label }, i) => (
            <div key={label} className="card card-hover p-4 text-center animate-fade-in-up" style={{ animationDelay: `${i * 70}ms` }}>
              <Icon className="w-5 h-5 text-brand-600 mx-auto mb-2" />
              <p className="text-xs font-medium text-slate-700">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-14 w-full">
        <h2 className="section-heading mb-4">Frequently asked questions</h2>
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <FaqItem
              key={f.q}
              q={f.q}
              a={f.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>

        <div className="card p-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-br from-brand-50 to-fuchsia-50 border-brand-100">
          <div className="text-center sm:text-left">
            <p className="font-semibold text-slate-900 text-sm">Still need help?</p>
            <p className="text-xs text-slate-500 mt-1">Our support team usually replies within a day.</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="mailto:support@shopsphere.com" className="btn-outline !py-2 text-sm">
              <Mail className="w-4 h-4" /> Email us
            </a>
            <Link to="/messages" className="btn-primary !py-2 text-sm">
              <MessageCircle className="w-4 h-4" /> Chat with us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
