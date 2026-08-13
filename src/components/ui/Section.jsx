import { cn } from '../../utils/cn.js';

export default function Section({ id, className, containerClassName, children }) {
  return (
    <section id={id} className={cn('section', className)}>
      <div className={cn('container-app', containerClassName)}>{children}</div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'center', className }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-start';
  return (
    <div className={cn('max-w-2xl', alignCls, className)}>
      {eyebrow && <div className="mb-4 flex justify-center">{align === 'center' ? <span className="eyebrow">{eyebrow}</span> : null}</div>}
      {eyebrow && align !== 'center' && <span className="eyebrow mb-4 inline-flex">{eyebrow}</span>}
      <h2 className="heading-2">{title}</h2>
      {subtitle && <p className="lead mt-4">{subtitle}</p>}
    </div>
  );
}
