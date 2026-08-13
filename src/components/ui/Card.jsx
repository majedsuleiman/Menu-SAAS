import { cn } from '../../utils/cn.js';

export default function Card({ className, children, hover = false, ...props }) {
  return (
    <div className={cn('card', hover && 'card-hover', className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children }) {
  return <div className={cn('p-5 sm:p-6 border-b border-ink-100', className)}>{children}</div>;
}

export function CardBody({ className, children }) {
  return <div className={cn('p-5 sm:p-6', className)}>{children}</div>;
}

export function CardFooter({ className, children }) {
  return <div className={cn('p-5 sm:p-6 border-t border-ink-100', className)}>{children}</div>;
}
