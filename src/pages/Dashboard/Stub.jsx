import { Wrench } from 'lucide-react';

export default function Stub({ title }) {
  return (
    <div className="card p-14 text-center">
      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
        <Wrench className="h-5 w-5" />
      </div>
      <h1 className="mt-4 text-xl font-semibold text-ink-900">{title}</h1>
      <p className="mt-1 text-ink-500 max-w-md mx-auto">
        This section is coming soon. Focus for now is the menu builder and public menu experience.
      </p>
    </div>
  );
}
