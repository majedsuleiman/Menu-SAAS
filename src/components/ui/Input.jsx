import { forwardRef } from 'react';
import { cn } from '../../utils/cn.js';

export const Input = forwardRef(function Input(
  { label, id, error, hint, className, leftIcon, rightIcon, ...props },
  ref
) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3 text-ink-400">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          ref={ref}
          className={cn(
            'input',
            leftIcon && 'ps-10',
            rightIcon && 'pe-10',
            error && 'border-red-300 focus:border-red-500 focus:ring-red-100',
            className
          )}
          {...props}
        />
        {rightIcon && (
          <span className="absolute inset-y-0 end-0 flex items-center pe-3 text-ink-400">
            {rightIcon}
          </span>
        )}
      </div>
      {hint && !error && <p className="text-xs text-ink-400">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
});

export function Select({ label, id, hint, error, className, children, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      <select
        id={id}
        className={cn('input appearance-none pe-10 bg-white', error && 'border-red-300', className)}
        {...props}
      >
        {children}
      </select>
      {hint && !error && <p className="text-xs text-ink-400">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
