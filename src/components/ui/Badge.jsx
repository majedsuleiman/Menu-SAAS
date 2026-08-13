import { cn } from '../../utils/cn.js';

const map = {
  success: 'badge-success',
  neutral: 'badge-neutral',
  warn: 'badge-warn'
};

export default function Badge({ variant = 'neutral', className, children, dot = false, ...props }) {
  return (
    <span className={cn(map[variant] || map.neutral, className)} {...props}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  );
}
