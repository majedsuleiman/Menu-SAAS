import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  BookOpen,
  Building2,
  Users,
  QrCode,
  BarChart3,
  CreditCard,
  Settings,
  Menu as MenuIcon,
  X,
  Search,
  Bell,
  ChevronDown,
  LogOut,
  Sparkles
} from 'lucide-react';
import Logo from '../components/ui/Logo.jsx';
import LanguageSwitcher from '../components/ui/LanguageSwitcher.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';
import { currentUser } from '../data/mockData.js';
import { cn } from '../utils/cn.js';

export default function DashboardLayout() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const items = [
    { to: '/dashboard', label: t('dashboard.nav.overview'), icon: LayoutGrid, end: true },
    { to: '/dashboard/menus', label: t('dashboard.nav.menus'), icon: BookOpen },
    { to: '/dashboard/branches', label: t('dashboard.nav.branches'), icon: Building2 },
    { to: '/dashboard/staff', label: t('dashboard.nav.staff'), icon: Users },
    { to: '/dashboard/qr', label: t('dashboard.nav.qr'), icon: QrCode },
    { to: '/dashboard/analytics', label: t('dashboard.nav.analytics'), icon: BarChart3 },
    { to: '/dashboard/subscription', label: t('dashboard.nav.subscription'), icon: CreditCard },
    { to: '/dashboard/settings', label: t('dashboard.nav.settings'), icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink-950/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 start-0 w-72 bg-white shadow-soft-lg">
            <SidebarContent items={items} onNav={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:w-64 lg:flex-col bg-white border-e border-ink-100">
        <SidebarContent items={items} />
      </aside>

      {/* Main */}
      <div className="lg:ps-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-ink-100 bg-cream-100/85 backdrop-blur px-4 sm:px-6">
          <button
            className="lg:hidden rounded-lg p-2 text-ink-700 hover:bg-ink-100"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto h-4 w-4 text-ink-400" />
              <input
                type="text"
                placeholder="Search…"
                className="w-full rounded-xl border border-ink-100 bg-white/80 ps-10 pe-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100"
              />
            </div>
          </div>

          <div className="ms-auto flex items-center gap-2">
            <LanguageSwitcher compact />
            <button className="rounded-lg p-2 text-ink-700 hover:bg-ink-100 relative" aria-label="Notifications">
              <Bell className="h-4.5 w-4.5 h-4 w-4" />
              <span className="absolute top-1.5 end-1.5 h-1.5 w-1.5 rounded-full bg-brand-500" />
            </button>
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-ink-100"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-cream-50 text-xs font-semibold">
                  {currentUser.avatar}
                </span>
                <span className="hidden sm:inline text-sm font-medium text-ink-800">{currentUser.name}</span>
                <ChevronDown className="h-4 w-4 text-ink-400" />
              </button>
              {userMenuOpen && (
                <div className="absolute end-0 top-full mt-2 w-56 rounded-xl border border-ink-100 bg-white shadow-soft-md p-1">
                  <div className="px-3 py-2 border-b border-ink-100">
                    <p className="text-sm font-medium text-ink-900">{currentUser.name}</p>
                    <p className="text-xs text-ink-500">{currentUser.email}</p>
                  </div>
                  <button
                    onClick={() => { setUserMenuOpen(false); navigate('/'); }}
                    className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
                  >
                    <LogOut className="h-4 w-4" />
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function SidebarContent({ items, onNav }) {
  const { t } = useI18n();
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5 border-b border-ink-100">
        <Logo />
        {onNav && (
          <button onClick={onNav} className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-100 lg:hidden">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNav}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                isActive
                  ? 'bg-ink-900 text-cream-50 shadow-soft'
                  : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
              )
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-3">
        <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-white p-4 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-medium text-brand-100">
            <Sparkles className="h-3.5 w-3.5" /> {t('dashboard.currentPlan')}
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <p className="text-lg font-semibold">Pro</p>
            <button className="text-xs font-medium text-brand-100 hover:text-white">
              {t('dashboard.upgrade')} →
            </button>
          </div>
          <div className="mt-3 h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
            <div className="h-full w-2/3 rounded-full bg-white/90" />
          </div>
        </div>
      </div>
    </div>
  );
}
