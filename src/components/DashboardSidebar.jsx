import { NavLink } from 'react-router-dom';


export default function DashboardSidebar({ title, subtitle, items, footerItems }) {
  const renderLink = ({ to, label, icon: Icon, end, onClick }, i) => {
    if (onClick) {
      return (
        <button
          key={label}
          onClick={onClick}
          className="sidebar-link animate-fade-in-up w-full text-left"
          style={{ animationDelay: `${i * 40}ms` }}
        >
          <Icon className="w-4 h-4" /> {label}
        </button>
      );
    }
    return (
      <NavLink
        key={to}
        to={to}
        end={end}
        className={({ isActive }) => `sidebar-link animate-fade-in-up ${isActive ? 'sidebar-link-active' : ''}`}
        style={{ animationDelay: `${i * 40}ms` }}
      >
        <Icon className="w-4 h-4" /> {label}
      </NavLink>
    );
  };

  return (
    <aside className="w-64 shrink-0 bg-navy-900 min-h-screen p-4 flex flex-col relative overflow-hidden">
      <div className="absolute -top-16 -left-16 w-52 h-52 rounded-full bg-brand-500/10 blur-3xl pointer-events-none" />
      <div className="flex items-center gap-2 px-2 py-3 mb-4 relative">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-fuchsia-500 flex items-center justify-center text-white font-bold shadow-[var(--shadow-brand)]">S</div>
        <div>
          <p className="text-white font-semibold text-sm leading-tight">{title}</p>
          {subtitle && <p className="text-slate-400 text-xs leading-tight">{subtitle}</p>}
        </div>
      </div>
      <nav className="flex flex-col gap-1 relative">
        {items.map((item, i) => renderLink(item, i))}
      </nav>
      {footerItems?.length > 0 && (
        <nav className="flex flex-col gap-1 relative mt-auto pt-3 border-t border-white/10">
          {footerItems.map((item, i) => renderLink(item, items.length + i))}
        </nav>
      )}
    </aside>
  );
}
