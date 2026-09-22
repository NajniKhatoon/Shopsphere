import { TrendingUp } from 'lucide-react';

export default function StatCard({ label, value, hint }) {
  return (
    <div className="card card-hover p-4 animate-fade-in-up">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-2xl font-display font-bold text-slate-900 mt-1">{value}</p>
      {hint && (
        <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> {hint}
        </p>
      )}
    </div>
  );
}
