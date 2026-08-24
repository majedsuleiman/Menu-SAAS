export default function EmptyState({ icon: Icon, title, subtitle, action, className = '' }) {
  return (
    <div className={`card p-10 sm:p-14 text-center ${className}`}>
      {Icon && (
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
          <Icon className="h-5 w-5" />
        </div>
      )}
      <p className="mt-4 text-lg font-semibold text-ink-900">{title}</p>
      {subtitle && <p className="mt-1 text-ink-500 max-w-md mx-auto">{subtitle}</p>}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
