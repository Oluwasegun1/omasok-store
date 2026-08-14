import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import type { ToastMessage } from '../store/useCartStore';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useCartStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50 space-y-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast: ToastMessage) => {
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-2xl shadow-xl border backdrop-blur-md animate-slide-up text-xs font-bold ${
              toast.type === 'success'
                ? 'bg-slate-900/95 text-white border-emerald-500/50'
                : toast.type === 'warning'
                ? 'bg-amber-900/95 text-amber-100 border-amber-500/50'
                : 'bg-slate-800/95 text-slate-100 border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
              {toast.type === 'warning' && <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />}
              {toast.type === 'info' && <Info className="w-4 h-4 text-sky-400 shrink-0" />}
              <span>{toast.message}</span>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
