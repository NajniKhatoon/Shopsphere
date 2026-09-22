import Navbar from './Navbar';
import Footer from './Footer';

export default function StaticPageLayout({ eyebrow, title, subtitle, children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 relative overflow-hidden">
        <div className="bg-navy-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-mesh opacity-70" />
          <div className="relative max-w-3xl mx-auto px-4 py-14 text-center animate-fade-in-up">
            {eyebrow && (
              <span className="badge bg-white/10 text-brand-200 border border-white/10 mb-4">{eyebrow}</span>
            )}
            <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white">{title}</h1>
            {subtitle && <p className="text-slate-400 mt-3 max-w-xl mx-auto">{subtitle}</p>}
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 py-12">
          <div className="card p-6 md:p-10 animate-fade-in-up prose-content">
            {children}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
