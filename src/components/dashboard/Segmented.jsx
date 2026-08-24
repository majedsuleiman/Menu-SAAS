import { cn } from '../../utils/cn.js';

export default function Segmented({ value, onChange, options, size = 'sm' }) {
  const sizeCls = size === 'sm' ? 'text-xs px-2.5 py-1' : 'text-sm px-3 py-1.5';
  return (
    <div className="inline-flex items-center rounded-lg border border-ink-100 bg-white p-0.5">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              'rounded-md font-medium transition',
              sizeCls,
              active ? 'bg-ink-900 text-white shadow-soft' : 'text-ink-600 hover:text-ink-900'
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
