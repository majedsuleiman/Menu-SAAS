import Logo from '../ui/Logo.jsx';
import LanguageSwitcher from '../ui/LanguageSwitcher.jsx';
import { ShieldCheck, TrendingUp, Users, Wallet } from 'lucide-react';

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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-700">
              <ShieldCheck className="h-3 w-3" /> Admin
            </span>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900">{title}</h1>
            {subtitle && <p className="mt-2 text-ink-500">{subtitle}</p>}
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-sm text-ink-500">{footer}</div>}
          </div>
        </div>

        <div className="text-xs text-ink-400">
          © {new Date().getFullYear()} YourBrand · Platform admin
        </div>
      </div>

      <aside className="relative hidden lg:block overflow-hidden bg-ink-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.4),transparent_60%)]" />
        <div className="absolute -bottom-24 -end-24 h-72 w-72 rounded-full bg-brand-500/40 blur-3xl" />
        <div className="absolute inset-0 grid-bg opacity-10" />

        <div className="relative h-full flex flex-col justify-between p-10 text-cream-50">
          <div className="max-w-md">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-300">Platform admin</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight">
              Run your SaaS from a single, calm workspace.
            </h2>
            <p className="mt-3 text-ink-100/80">
              Customers, subscriptions, plans, organizations and platform analytics — all in one place.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <MiniStat icon={Wallet} label="MRR" value="$10.8K" />
            <MiniStat icon={Users} label="Customers" value="614" />
            <MiniStat icon={TrendingUp} label="Growth" value="+12%" />
          </div>
        </div>
      </aside>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4">
      <Icon className="h-4 w-4 text-brand-300" />
      <p className="mt-2 text-lg font-semibold">{value}</p>
      <p className="text-[10px] uppercase tracking-widest text-ink-100/60">{label}</p>
    </div>
  );
}
