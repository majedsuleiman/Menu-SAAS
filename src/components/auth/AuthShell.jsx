import { Link } from 'react-router-dom';
import Logo from '../ui/Logo.jsx';
import LanguageSwitcher from '../ui/LanguageSwitcher.jsx';

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-cream-100">
      <div className="flex flex-col p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <Logo />
          <LanguageSwitcher />
        </div>

        <div className="flex-1 flex items-center justify-center py-10">
          <div className="w-full max-w-md">
            <h1 className="heading-3 text-3xl">{title}</h1>
            {subtitle && <p className="mt-2 text-ink-500">{subtitle}</p>}
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-sm text-ink-500">{footer}</div>}
          </div>
        </div>

        <div className="text-xs text-ink-400">
          © {new Date().getFullYear()} YourBrand
        </div>
      </div>

      <aside className="relative hidden lg:block overflow-hidden bg-ink-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.4),transparent_60%)]" />
        <div className="absolute -bottom-24 -end-24 h-72 w-72 rounded-full bg-brand-500/40 blur-3xl" />
        <div className="absolute inset-0 grid-bg opacity-10" />

        <div className="relative h-full flex flex-col justify-between p-10 text-cream-50">
          <div className="max-w-md">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-300">Coffee House</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight">Menus that feel as good as your coffee.</h2>
            <p className="mt-3 text-ink-100/80">Build, publish, and share beautiful digital menus that guests actually enjoy.</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5">
            <p className="text-sm text-ink-100/80">
              "We rebuilt our entire menu in an afternoon. Our guests noticed immediately."
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white text-xs font-semibold">LR</span>
              <div>
                <p className="text-sm font-semibold">Layla Al-Rashid</p>
                <p className="text-xs text-ink-100/60">Owner, Bloom Coffee</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
