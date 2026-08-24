import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Users,
  CreditCard,
  BadgeDollarSign,
  Building2,
  BarChart3,
  Settings,
  Menu as MenuIcon,
  X,
  ChevronDown,
  LogOut,
  Sparkles,
  HelpCircle,
  UserCircle2,
  ShieldCheck,
  Search
} from 'lucide-react';
import Logo from '../components/ui/Logo.jsx';
import LanguageSwitcher from '../components/ui/LanguageSwitcher.jsx';
import NotificationsPopover from '../components/dashboard/NotificationsPopover.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';
import { currentUser, platform, platformAnalytics } from '../data/mockData.js';
import { cn } from '../utils/cn.js';

export default function DashboardLayout() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const sections = [
    {
      label: t('admin.sections.overview'),
      items: [{ to: '/dashboard', label: t('admin.nav.overview'), icon: LayoutGrid, end: true }]
    },
    {
      label: t('admin.sections.customerBase'),
      items: [
        { to: '/dashboard/customers', label: t('admin.nav.customers'), icon: Users },
        { to: '/dashboard/organizations', label: t('admin.nav.organizations'), icon: Building2 }
      ]
    },
    {
      label: t('admin.sections.revenue'),
      items: [
        { to: '/dashboard/subscriptions', label: t('admin.nav.subscriptions'), icon: CreditCard },
        { to: '/dashboard/plans', label: t('admin.nav.plans'), icon: BadgeDollarSign }
      ]
    },
    {
      label: t('admin.sections.system'),
      items: [
        { to: '/dashboard/analytics', label: t('admin.nav.analytics'), icon: BarChart3 },
        { to: '/dashboard/settings', label: t('admin.nav.settings'), icon: Settings }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Mobile drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink-950/50 animate-fade-in" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 start-0 w-72 max-w-[85vw] bg-white shadow-soft-lg animate-fade-in">
            <SidebarContent sections={sections} onNav={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:w-64 lg:flex-col bg-white border-e border-ink-100">
        <SidebarContent sections={sections} />
      </aside>

      <div className="lg:ps-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 sm:gap-3 border-b border-ink-100 bg-cream-100/85 backdrop-blur px-3 sm:px-6">
          <button
            className="lg:hidden rounded-lg p-2 text-ink-700 hover:bg-ink-100"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <WorkspaceBadge />

          <div className="flex-1 max-w-md hidden md:block ms-4">
            <div className="relative">
              <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto h-4 w-4 text-ink-400" />
              <input
                type="text"
                placeholder={t('admin.search')}
                className="w-full rounded-xl border border-ink-100 bg-white/80 ps-10 pe-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100"
              />
            </div>
          </div>

          <div className="ms-auto flex items-center gap-1 sm:gap-2">
            <LanguageSwitcher compact />
            <button
              className="hidden sm:inline-flex rounded-lg p-2 text-ink-700 hover:bg-ink-100"
              aria-label={t('admin.help')}
            >
              <HelpCircle className="h-4 w-4" />
            </button>
            <NotificationsPopover />
            <UserMenu onNavigate={navigate} />
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ sections, onNav }) {
  const { t } = useI18n();
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5 border-b border-ink-100">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-brand-100 bg-brand-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-brand-700">
            <ShieldCheck className="h-3 w-3" /> Admin
          </span>
        </div>
        {onNav && (
          <button onClick={onNav} className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-100 lg:hidden" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-4">
        {sections.map((section) => (
          <div key={section.label}>
            <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-ink-400">
              {section.label}
            </p>
            <div className="space-y-0.5">
              {section.items.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={onNav}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition',
                      isActive
                        ? 'bg-ink-900 text-cream-50 shadow-soft'
                        : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3">
        <div className="rounded-2xl bg-gradient-to-br from-ink-900 to-ink-800 text-white p-4 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-medium text-brand-300">
            <Sparkles className="h-3.5 w-3.5" /> MRR
          </div>
          <p className="mt-1 text-lg font-semibold">${platformAnalytics.totals.mrr.toLocaleString()}</p>
          <p className="text-[11px] text-ink-100/70">{platformAnalytics.totals.activeCustomers} active customers</p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-3/4 rounded-full bg-brand-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkspaceBadge() {
  const { t } = useI18n();
  return (
    <div className="inline-flex items-center gap-2 rounded-xl border border-ink-100 bg-white/70 px-2.5 py-1.5 text-sm text-ink-800">
      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-cream-50 text-[10px] font-semibold">
        {platform.logoInitials}
      </span>
      <div className="min-w-0 text-start hidden sm:block">
        <p className="text-xs font-semibold text-ink-900 truncate leading-tight">{platform.name}</p>
        <p className="text-[10px] text-ink-500 truncate leading-tight">{t('admin.workspace')}</p>
      </div>
    </div>
  );
}

function UserMenu({ onNavigate }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const items = [
    { label: t('admin.userMenu.profile'), icon: UserCircle2, to: '/dashboard/settings' },
    { label: t('admin.userMenu.team'), icon: Users, to: '/dashboard/settings' }
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-xl px-1.5 py-1 hover:bg-ink-100"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-cream-50 text-xs font-semibold">
          {currentUser.avatar}
        </span>
        <span className="hidden md:inline text-sm font-medium text-ink-800">
          {currentUser.name.split(' ')[0]}
        </span>
        <ChevronDown className="h-4 w-4 text-ink-400 hidden md:inline" />
      </button>

      {open && (
        <div className="absolute end-0 top-full mt-2 w-64 rounded-2xl border border-ink-100 bg-white shadow-soft-lg p-1 z-50 animate-fade-in overflow-hidden">
          <div className="px-3 py-3 border-b border-ink-100">
            <p className="text-sm font-medium text-ink-900">{currentUser.name}</p>
            <p className="text-xs text-ink-500 truncate">{currentUser.email}</p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-brand-100 bg-brand-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-brand-700">
              <ShieldCheck className="h-3 w-3" /> {currentUser.role}
            </span>
          </div>
          <div className="py-1">
            {items.map((it) => (
              <button
                key={it.label}
                onClick={() => {
                  setOpen(false);
                  onNavigate(it.to);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
              >
                <it.icon className="h-4 w-4 text-ink-500" />
                {it.label}
              </button>
            ))}
          </div>
          <div className="pt-1 border-t border-ink-100">
            <button
              onClick={() => {
                setOpen(false);
                onNavigate('/');
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
            >
              <LogOut className="h-4 w-4 text-ink-500" />
              {t('admin.userMenu.logout')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
