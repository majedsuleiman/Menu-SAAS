import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn.js';

export default function Logo({ to = '/', className, showWordmark = true }) {
  return (
    <Link to={to} className={cn('inline-flex items-center gap-2 group', className)}>
      <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-xl bg-ink-900 text-cream-50 shadow-soft">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 7h16" />
          <path d="M4 12h10" />
          <path d="M4 17h16" />
        </svg>
        <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full bg-brand-500 ring-2 ring-white" />
      </span>
      {showWordmark && (
        <span className="text-[15px] font-semibold tracking-tight text-ink-900">YourBrand</span>
      )}
    </Link>
  );
}
