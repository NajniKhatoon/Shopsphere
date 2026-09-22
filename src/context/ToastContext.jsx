import { createContext, useContext, useCallback, useState } from 'react';
import { CheckCircle2, Heart, HeartCrack, XCircle, Info } from 'lucide-react';

const ToastContext = createContext(null);

const ICONS = {
  success: CheckCircle2,
  wishlist_add: Heart,
  wishlist_remove: HeartCrack,
  error: XCircle,
  info: Info,
};

const ACCENTS = {
  success: 'border-emerald-200 text-emerald-600',
  wishlist_add: 'border-rose-200 text-rose-500',
  wishlist_remove: 'border-slate-200 text-slate-400',
  error: 'border-red-200 text-red-500',
  info: 'border-brand-200 text-brand-600',
};

let idCounter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = ++idCounter;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => dismiss(id), 2600);
  }, [dismiss]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-5 right-5 z-[100] flex flex-col gap-2 items-end pointer-events-none">
        {toasts.map((t) => {
          const Icon = ICONS[t.type] || CheckCircle2;
          return (
            <div
              key={t.id}
              className={`pointer-events-auto card !rounded-lg border-l-4 ${ACCENTS[t.type] || ACCENTS.success} bg-white shadow-lg px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-slate-800 animate-fade-in-up min-w-[220px] max-w-xs`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${(ACCENTS[t.type] || ACCENTS.success).split(' ').pop()}`} />
              {t.message}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
