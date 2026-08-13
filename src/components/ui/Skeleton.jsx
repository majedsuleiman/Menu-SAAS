import { cn } from '../../utils/cn.js';

export default function Skeleton({ className }) {
  return (
    <div
      className={cn(
        'rounded-md bg-gradient-to-r from-ink-100 via-ink-50 to-ink-100 bg-[length:200%_100%] animate-shimmer',
        className
      )}
    />
  );
}
