import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Check, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '../../utils/cn.js';

const ToastContext = createContext({ toast: () => {} });

let idCounter = 0;

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);

  const remove = useCallback((id) => {
    setItems((list) => list.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message, opts = {}) => {
      const id = ++idCounter;
      const item = { id, message, type: opts.type || 'success', title: opts.title };
      setItems((list) => [...list, item]);
      setTimeout(() => remove(id), opts.duration || 3800);
    },
    [remove]
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed z-[60] bottom-4 end-4 flex flex-col gap-2 items-end">
        {items.map((t) => (
          <ToastItem key={t.id} toast={t} onClose={() => remove(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onClose }) {
  const Icon = toast.type === 'error' ? AlertCircle : toast.type === 'info' ? Info : Check;
  const color = toast.type === 'error' ? 'text-red-600' : toast.type === 'info' ? 'text-ink-700' : 'text-brand-700';
  return (
    <div className="w-80 rounded-xl border border-ink-100 bg-white shadow-soft-md animate-fade-in">
      <div className="flex items-start gap-3 p-3">
        <span className={cn('mt-0.5 rounded-lg bg-brand-50 p-1.5', color)}>
          <Icon className="h-4 w-4" />
        </span>
        <div className="flex-1">
          {toast.title && <p className="text-sm font-semibold text-ink-900">{toast.title}</p>}
          <p className="text-sm text-ink-600">{toast.message}</p>
        </div>
        <button onClick={onClose} className="rounded p-1 text-ink-400 hover:bg-ink-100">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
