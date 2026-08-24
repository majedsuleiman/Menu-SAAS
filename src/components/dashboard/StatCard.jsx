import { TrendingUp } from 'lucide-react';
import { cn } from '../../utils/cn.js';

const toneMap = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  ink: 'bg-ink-100 text-ink-700 ring-ink-200',
  rose: 'bg-rose-50 text-rose-700 ring-rose-100'
};

export default function StatCard({ label, value, delta, icon: Icon, tone = 'brand', className }) {
  return (
    <div className={cn('card p-5', className)}>
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-sm text-ink-500 truncate">{label}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold text-ink-900 tracking-tight">
            {value}
          </p>
        </div>
        {Icon && (
          <span className={cn('inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 shrink-0', toneMap[tone])}>
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      {delta != null && (
        <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700 border border-brand-100">
          <TrendingUp className="h-3 w-3" /> {delta}
        </div>
      )}
    </div>
  );
}
