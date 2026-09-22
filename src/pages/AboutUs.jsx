import { Link } from 'react-router-dom';
import { Users, ShieldCheck, Truck, Heart, ArrowRight, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const STATS = [
  { label: 'Trusted sellers', value: '2,000+' },
  { label: 'Products listed', value: '50,000+' },
  { label: 'Districts served', value: '77' },
  { label: 'Happy customers', value: '100,000+' },
];

const VALUES = [
  { icon: ShieldCheck, title: 'Trust & safety', desc: 'Every seller is verified before they can list, and every order is backed by buyer protection.' },
  { icon: Truck, title: 'Reliable delivery', desc: 'We partner with couriers across all 77 districts so your order gets there, wherever "there" is.' },
  { icon: Users, title: 'Built for local sellers', desc: 'From home-based makers to growing brands, we give every seller the same tools to reach customers.' },
  { icon: Heart, title: 'Customer first', desc: 'Easy returns, responsive support, and honest pricing — every decision starts with the shopper.' },
];

export default function AboutUs() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="relative overflow-hidden bg-navy-900">
        <div className="absolute inset-0 bg-mesh animate-gradient opacity-90" />
        <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-brand-500/20 blur-3xl animate-float-slow" />
        <div className="relative max-w-4xl mx-auto px-4 py-20 text-center animate-fade-in-up">
          <span className="badge bg-white/10 text-brand-200 border border-white/10 mb-5">
            <Sparkles className="w-3 h-3" /> About ShopSphere
          </span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white leading-tight">
            One marketplace, thousands of sellers, endless finds
          </h1>
          <p className="text-slate-300 mt-5 max-w-xl mx-auto">
            ShopSphere connects shoppers across Nepal with trusted local sellers — from electronics
            to handmade goods — all in one simple, secure place.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <div key={s.label} className="card card-hover p-5 text-center animate-fade-in-up" style={{ animationDelay: `${i * 70}ms` }}>
              <p className="font-display font-extrabold text-2xl text-brand-600">{s.value}</p>
              <p className="text-xs text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="section-heading text-center mb-3">Our story</h2>
        <p className="text-sm text-slate-600 leading-relaxed text-center max-w-2xl mx-auto">
          ShopSphere started with a simple idea: buying and selling online in Nepal shouldn't require
          juggling five different apps and unreliable delivery promises. We built a single marketplace
          where sellers of every size — from a one-person home business to an established retailer —
          can reach customers nationwide, backed by secure payments and dependable logistics.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="section-heading mb-6 text-center">What we care about</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {VALUES.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="card card-hover p-5 flex gap-4 animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">{title}</p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-20 text-center">
        <div className="card p-10 bg-gradient-to-br from-brand-50 to-fuchsia-50 border-brand-100">
          <h2 className="font-display font-bold text-xl text-slate-900">Want to sell on ShopSphere?</h2>
          <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
            Join thousands of sellers already reaching customers across Nepal.
          </p>
          <Link to="/become-seller" className="btn-primary inline-flex mt-5 group">
            Become a seller
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
